// Bộ định dạng công thức Toán (KaTeX + fallback Unicode khi offline) & Markdown an toàn

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function latexToUnicodeFallback(tex) {
  return tex
    .replace(/\\overrightarrow\{([^}]+)\}/g, '$1⃗')
    .replace(/\\vec\{([^}]+)\}/g, '$1⃗')
    .replace(/\\widehat\{([^}]+)\}/g, '∠$1')
    .replace(/\\overline\{([^}]+)\}/g, '$1̄')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\int_([^ ^]+)\^([^ ]+)/g, '∫[$1→$2]')
    .replace(/\\int/g, '∫')
    .replace(/\\lim_\{([^}]+)\}/g, 'lim($1)')
    .replace(/\\mathbb\{R\}/g, 'ℝ')
    .replace(/\\mathbb\{Z\}/g, 'ℤ')
    .replace(/\\mathbb\{N\}/g, 'ℕ')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\pi/g, 'π')
    .replace(/\\beta/g, 'β')
    .replace(/\\alpha/g, 'α')
    .replace(/\\infty/g, '∞')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\parallel/g, '∥')
    .replace(/\\perp/g, '⊥')
    .replace(/\\subset/g, '⊂')
    .replace(/\\not\\subset/g, '⊄')
    .replace(/\\in/g, '∈')
    .replace(/\\notin/g, '∉')
    .replace(/\\cap/g, '∩')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\pm/g, '±')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\Leftrightarrow/g, '⇔')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\to/g, '→')
    .replace(/\\forall/g, '∀')
    .replace(/\\triangle/g, '△')
    .replace(/\\circ/g, '°')
    .replace(/\\mathrm\{d\}/g, 'd')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, '{ $1 }')
    .replace(/\\\\/g, ' ; ')
    .replace(/\\left|\\right|\\,|\\;|\\ /g, ' ')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderLatexSegment(tex, displayMode) {
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    try {
      return window.katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      // Fallback below
    }
  }
  const clean = escapeHtml(latexToUnicodeFallback(tex));
  return displayMode
    ? `<div class="math-fallback-block">${clean}</div>`
    : `<span class="math-fallback-inline">${clean}</span>`;
}

export function renderRichText(input) {
  if (!input) return '';
  let text = String(input);

  // Extract math blocks before HTML escaping
  const mathTokens = [];
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    const idx = mathTokens.length;
    mathTokens.push({ tex: tex.trim(), display: true });
    return `@@MATH_${idx}@@`;
  });
  text = text.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    const idx = mathTokens.length;
    mathTokens.push({ tex: tex.trim(), display: false });
    return `@@MATH_${idx}@@`;
  });

  // Escape HTML
  let html = escapeHtml(text);

  // Markdown basics: bold, italic, inline code, blockquotes, horizontal rule, bullet lists
  html = html.replace(/^---$/gm, '<hr class="md-hr"/>');
  html = html.replace(/^&gt;\s?(.*)$/gm, '<blockquote class="md-quote">$1</blockquote>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/`([^`]+)`/g, '<code class="md-code">$1</code>');

  // Preserve newlines cleanly
  const lines = html.split('\n');
  const out = [];
  let inList = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^[-•]\s+/.test(trimmed)) {
      if (!inList) {
        out.push('<ul class="md-list">');
        inList = true;
      }
      out.push(`<li>${trimmed.replace(/^[-•]\s+/, '')}</li>`);
    } else {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      if (trimmed === '') {
        out.push('<div class="md-spacer"></div>');
      } else if (trimmed.startsWith('<blockquote') || trimmed.startsWith('<hr')) {
        out.push(trimmed);
      } else {
        out.push(`<p class="md-p">${line}</p>`);
      }
    }
  }
  if (inList) out.push('</ul>');

  html = out.join('');

  // Restore rendered math
  html = html.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
    const token = mathTokens[Number(idxStr)];
    if (!token) return '';
    return renderLatexSegment(token.tex, token.display);
  });

  return html;
}

export function renderInlineMath(input) {
  if (!input) return '';
  let text = String(input);
  const mathTokens = [];
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    const idx = mathTokens.length;
    mathTokens.push({ tex: tex.trim(), display: true });
    return `@@MATH_${idx}@@`;
  });
  text = text.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    const idx = mathTokens.length;
    mathTokens.push({ tex: tex.trim(), display: false });
    return `@@MATH_${idx}@@`;
  });
  let html = escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
  html = html.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
    const token = mathTokens[Number(idxStr)];
    return token ? renderLatexSegment(token.tex, token.display) : '';
  });
  return html;
}
