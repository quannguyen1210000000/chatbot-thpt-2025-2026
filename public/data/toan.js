// Dữ liệu Đề thi Chính thức & Lời giải chi tiết môn TOÁN THPT Quốc gia 2025 – 2026 (Mã đề 0101, CT GDPT 2018)

// ==================== HÌNH VẼ MINH HỌA SVG TOÁN 2025 ====================

const SVG_T25_Q11_GRAPH = `<svg viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="340" height="260" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Grid -->
  <g stroke="#f1f5f9" stroke-width="1">
    <line x1="60" y1="20" x2="60" y2="240"/><line x1="100" y1="20" x2="100" y2="240"/>
    <line x1="140" y1="20" x2="140" y2="240"/><line x1="180" y1="20" x2="180" y2="240"/>
    <line x1="220" y1="20" x2="220" y2="240"/><line x1="260" y1="20" x2="260" y2="240"/>
    <line x1="20" y1="50" x2="320" y2="50"/><line x1="20" y1="90" x2="320" y2="90"/>
    <line x1="20" y1="130" x2="320" y2="130"/><line x1="20" y1="170" x2="320" y2="170"/>
    <line x1="20" y1="210" x2="320" y2="210"/>
  </g>
  <!-- Axes: Origin O at (180, 170), scale 40px = 1 unit -->
  <line x1="22" y1="170" x2="315" y2="170" stroke="#111827" stroke-width="1.6"/>
  <polygon points="315,166 324,170 315,174" fill="#111827"/>
  <line x1="180" y1="242" x2="180" y2="22" stroke="#111827" stroke-width="1.6"/>
  <polygon points="176,22 180,13 184,22" fill="#111827"/>
  <!-- Asymptotes: x = -1 -> X = 140; y = 2 -> Y = 90 -->
  <line x1="140" y1="22" x2="140" y2="240" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,4"/>
  <line x1="25" y1="90" x2="312" y2="90" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5,4"/>
  <!-- Hyperbola y = (2x+1)/(x+1) = 2 - 1/(x+1) -->
  <!-- Left branch (x < -1): (-4, 2.33)->(20,76.7), (-2,3)->(100,50), (-1.5,4)->(120,10) -->
  <path d="M 28 78 C 75 72, 108 58, 128 24" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <!-- Right branch (x > -1): (-0.7,-1.33)->(152,223), (-0.5,0)->(160,170), (0,1)->(180,130), (1,1.5)->(220,110), (3,1.75)->(300,100) -->
  <path d="M 150 236 C 156 190, 165 152, 180 130 C 202 108, 245 101, 308 97" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <!-- Key points -->
  <circle cx="140" cy="90" r="3" fill="#dc2626"/>
  <circle cx="180" cy="130" r="2.8" fill="#111827"/>
  <circle cx="160" cy="170" r="2.8" fill="#111827"/>
  <!-- Labels -->
  <g font-family="'Times New Roman', serif" font-size="13" fill="#111827">
    <text x="315" y="186" font-style="italic">x</text>
    <text x="188" y="25" font-style="italic">y</text>
    <text x="186" y="185" font-style="italic">O</text>
    <text x="122" y="186" fill="#dc2626" font-weight="bold">-1</text>
    <text x="186" y="86" fill="#2563eb" font-weight="bold">2</text>
    <text x="187" y="135">1</text>
    <text x="34" y="84" font-size="11" fill="#2563eb" font-style="italic">y = 2</text>
    <text x="86" y="232" font-size="11" fill="#dc2626" font-style="italic">x = -1</text>
  </g>
</svg>`;

const SVG_T25_P3_Q1_TRI = `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="320" height="250" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Triangle A(160,42), B(56,212), C(264,212) -->
  <polygon points="160,42 56,212 264,212" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <!-- Midpoints M(108,127), N(160,212), P(212,127) -->
  <g fill="#ffffff" stroke="#1d4ed8" stroke-width="2">
    <circle cx="160" cy="42" r="15"/>
    <circle cx="56" cy="212" r="15"/>
    <circle cx="264" cy="212" r="15"/>
    <circle cx="108" cy="127" r="15" stroke="#0f766e"/>
    <circle cx="160" cy="212" r="15" stroke="#0f766e"/>
    <circle cx="212" cy="127" r="15" stroke="#0f766e"/>
  </g>
  <g font-family="'Times New Roman', serif" font-size="14" font-weight="bold" text-anchor="middle">
    <text x="160" y="47" fill="#1d4ed8">A</text>
    <text x="56" y="217" fill="#1d4ed8">B</text>
    <text x="264" y="217" fill="#1d4ed8">C</text>
    <text x="108" y="132" fill="#0f766e">M</text>
    <text x="160" y="217" fill="#0f766e">N</text>
    <text x="212" y="132" fill="#0f766e">P</text>
  </g>
  <text x="160" y="242" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">(A, M, B), (B, N, C), (C, P, A) là các cấp số cộng</text>
</svg>`;

const SVG_T25_P3_Q4_PYRAMID = `<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="340" height="250" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Rhombus ABCD: A(115,155), B(55,212), C(215,212), D(275,155), O(165,183.5) -->
  <!-- Centroid H of ABC: (115+55+215)/3 = 128.3, (155+212+212)/3 = 193 -->
  <!-- Apex S directly above H: S(128, 38) -->
  <!-- Hidden edges (dashed) -->
  <g stroke="#64748b" stroke-width="1.3" stroke-dasharray="5,4">
    <line x1="115" y1="155" x2="275" y2="155"/> <!-- AD -->
    <line x1="115" y1="155" x2="55" y2="212"/>  <!-- AB -->
    <line x1="115" y1="155" x2="215" y2="212"/> <!-- AC -->
    <line x1="55" y1="212" x2="275" y2="155"/>  <!-- BD -->
    <line x1="128" y1="38" x2="115" y2="155"/>  <!-- SA -->
    <line x1="128" y1="38" x2="128" y2="193" stroke="#dc2626" stroke-width="1.6"/> <!-- SH -->
  </g>
  <!-- Visible edges -->
  <g stroke="#0f172a" stroke-width="1.8">
    <line x1="55" y1="212" x2="215" y2="212"/>  <!-- BC -->
    <line x1="215" y1="212" x2="275" y2="155"/> <!-- CD -->
    <line x1="128" y1="38" x2="55" y2="212"/>   <!-- SB -->
    <line x1="128" y1="38" x2="215" y2="212"/>  <!-- SC -->
    <line x1="128" y1="38" x2="275" y2="155"/>  <!-- SD -->
  </g>
  <!-- Highlight distance segment from O to SD -->
  <line x1="165" y1="183.5" x2="232" y2="121" stroke="#2563eb" stroke-width="2"/>
  <circle cx="128" cy="193" r="3" fill="#dc2626"/>
  <circle cx="165" cy="183.5" r="3" fill="#2563eb"/>
  <circle cx="128" cy="38" r="3" fill="#0f172a"/>
  <!-- Right angle symbol at H -->
  <polyline points="128,183 138,180 138,190" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <g font-family="'Times New Roman', serif" font-size="13.5" font-weight="bold" fill="#0f172a">
    <text x="124" y="28">S</text>
    <text x="103" y="150">A</text>
    <text x="41" y="220">B</text>
    <text x="219" y="224">C</text>
    <text x="282" y="158">D</text>
    <text x="115" y="205" fill="#dc2626">H</text>
    <text x="168" y="198" fill="#2563eb">O</text>
  </g>
  <text x="170" y="242" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">SH = √3 ⊥ (ABCD), đáy hình thoi cạnh 2, ∠ABC = 60°</text>
</svg>`;

const SVG_T25_P3_Q6_STAND = `<svg viewBox="0 0 360 245" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="360" height="245" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Frustum 3D wood block -->
  <!-- Bottom square perspective: (45,155)-(225,175)-(315,125)-(135,105) -->
  <!-- Top square perspective: (85,95)-(215,110)-(280,74)-(150,59) -->
  <polygon points="45,155 225,175 215,110 85,95" fill="#e6ccb2" stroke="#7f5539" stroke-width="1.6"/>
  <polygon points="225,175 315,125 280,74 215,110" fill="#ddb892" stroke="#7f5539" stroke-width="1.6"/>
  <polygon points="85,95 215,110 280,74 150,59" fill="#ede0d4" stroke="#7f5539" stroke-width="1.6"/>
  <!-- Hidden back edges -->
  <g stroke="#9c6644" stroke-width="1.1" stroke-dasharray="4,3">
    <line x1="45" y1="155" x2="135" y2="105"/>
    <line x1="135" y1="105" x2="315" y2="125"/>
    <line x1="135" y1="105" x2="150" y2="59"/>
  </g>
  <!-- Carved spherical cap on top -->
  <ellipse cx="182" cy="84" rx="52" ry="17" fill="#d4a373" stroke="#7f5539" stroke-width="1.6"/>
  <!-- Concave bowl curve (dashed inside) -->
  <path d="M 130 84 Q 182 128, 234 84" fill="none" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="4,3"/>
  <!-- Radius line r = 3.5 -->
  <line x1="182" y1="84" x2="234" y2="84" stroke="#1d4ed8" stroke-width="1.4"/>
  <circle cx="182" cy="84" r="2.5" fill="#1d4ed8"/>
  <!-- Labels -->
  <g font-family="sans-serif" font-size="10.5" fill="#1e293b">
    <text x="196" y="79" fill="#1d4ed8" font-weight="bold">r = 3,5 cm</text>
    <text x="115" y="182" font-weight="bold">Đáy dưới: 10,4 cm</text>
    <text x="20" y="65" font-weight="bold">Đáy trên: 7,4 cm</text>
    <text x="285" y="106" font-weight="bold">h = 1,5 cm</text>
    <text x="180" y="218" text-anchor="middle" fill="#b91c1c" font-size="10">Lõm chỏm cầu cắt từ mặt cầu R = 5,8 cm (h_c ≈ 1,175 cm)</text>
    <text x="180" y="234" text-anchor="middle" fill="#475569" font-size="10">V_chân đế = V_chóp cụt − V_chỏm cầu ≈ 96,5 cm³</text>
  </g>
</svg>`;

// ==================== HÌNH VẼ MINH HỌA SVG TOÁN 2026 ====================

const SVG_T26_Q10_BBT = `<svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="360" height="155" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Table lines -->
  <rect x="14" y="14" width="332" height="126" fill="none" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="56" y1="14" x2="56" y2="140" stroke="#1e293b" stroke-width="1.3"/>
  <line x1="14" y1="44" x2="346" y2="44" stroke="#1e293b" stroke-width="1.3"/>
  <line x1="14" y1="74" x2="346" y2="74" stroke="#1e293b" stroke-width="1.3"/>
  <!-- Double vertical bar at x = 2 -->
  <line x1="196" y1="44" x2="196" y2="140" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="201" y1="44" x2="201" y2="140" stroke="#dc2626" stroke-width="1.4"/>
  <!-- Headers -->
  <g font-family="'Times New Roman', serif" font-size="14" text-anchor="middle" fill="#0f172a">
    <text x="35" y="34" font-style="italic">x</text>
    <text x="35" y="64" font-style="italic">y'</text>
    <text x="35" y="112" font-style="italic">y</text>
    <!-- x row -->
    <text x="74" y="34">−∞</text>
    <text x="198" y="34" fill="#dc2626" font-weight="bold">2</text>
    <text x="326" y="34">+∞</text>
    <!-- y' row -->
    <text x="128" y="64" font-weight="bold">+</text>
    <text x="272" y="64" font-weight="bold">+</text>
    <!-- y row -->
    <text x="74" y="130" fill="#2563eb" font-weight="bold">1</text>
    <text x="178" y="92">+∞</text>
    <text x="219" y="130">−∞</text>
    <text x="328" y="92" fill="#2563eb" font-weight="bold">1</text>
  </g>
  <!-- Arrows -->
  <line x1="88" y1="125" x2="162" y2="92" stroke="#0f172a" stroke-width="1.4"/>
  <polygon points="160,89 167,90 163,96" fill="#0f172a"/>
  <line x1="234" y1="125" x2="310" y2="92" stroke="#0f172a" stroke-width="1.4"/>
  <polygon points="308,89 315,90 311,96" fill="#0f172a"/>
</svg>`;

const SVG_T26_P2_Q4_DRONE = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="360" height="250" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Axes Oxyz centered at O(135, 175) -->
  <line x1="135" y1="175" x2="135" y2="28" stroke="#475569" stroke-width="1.4"/> <!-- Oz -->
  <polygon points="131,28 135,19 139,28" fill="#475569"/>
  <line x1="135" y1="175" x2="320" y2="175" stroke="#475569" stroke-width="1.4"/> <!-- Oy -->
  <polygon points="320,171 329,175 320,179" fill="#475569"/>
  <line x1="135" y1="175" x2="55" y2="225" stroke="#475569" stroke-width="1.4"/> <!-- Ox -->
  <polygon points="52,221 48,229 57,227" fill="#475569"/>
  <!-- Protective ring (O; 7) in Oxy plane -->
  <ellipse cx="135" cy="175" rx="74" ry="30" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
  <!-- Projection M'H'N' on Oxy -->
  <line x1="192" y1="132" x2="296" y2="206" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- Drone flight line MN at z = 4 -->
  <line x1="192" y1="68" x2="296" y2="142" stroke="#dc2626" stroke-width="2.2"/>
  <!-- H(8,6,4) -> H'(8,6,0) and K on ring -->
  <line x1="234" y1="98" x2="234" y2="162" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="4,3"/> <!-- HH' = 4 -->
  <line x1="135" y1="175" x2="234" y2="162" stroke="#2563eb" stroke-width="1.6"/> <!-- OH' = 10 -->
  <line x1="206" y1="166" x2="234" y2="98" stroke="#16a34a" stroke-width="2.2"/> <!-- HK = 5 (min dist) -->
  <!-- Points -->
  <circle cx="135" cy="175" r="3" fill="#0f172a"/>
  <circle cx="192" cy="68" r="3.5" fill="#dc2626"/>
  <circle cx="296" cy="142" r="3.5" fill="#dc2626"/>
  <circle cx="234" cy="98" r="4" fill="#16a34a"/>
  <circle cx="234" cy="162" r="3" fill="#0f766e"/>
  <circle cx="206" cy="166" r="3.5" fill="#2563eb"/>
  <g font-family="'Times New Roman', serif" font-size="12.5" font-weight="bold">
    <text x="122" y="172">O</text>
    <text x="142" y="28" font-style="italic">z</text>
    <text x="328" y="170" font-style="italic">y</text>
    <text x="42" y="232" font-style="italic">x</text>
    <text x="172" y="61" fill="#dc2626">M(5;10;4)</text>
    <text x="298" y="138" fill="#dc2626">N(14;-2;4)</text>
    <text x="242" y="96" fill="#16a34a">H(8;6;4)</text>
    <text x="241" y="168" fill="#0f766e">H'(8;6;0)</text>
    <text x="195" y="182" fill="#2563eb">K</text>
    <text x="92" y="198" fill="#2563eb" font-family="sans-serif" font-size="10">R = 7</text>
    <text x="200" y="128" fill="#16a34a" font-family="sans-serif" font-size="10.5">d_min = 5 (50m)</text>
  </g>
</svg>`;

const SVG_T26_P3_Q1_CUBE = `<svg viewBox="0 0 330 245" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="330" height="245" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Cube ABCD.MNPQ: A(105,152), B(55,205), C(200,205), D(250,152) -->
  <!-- Top MNPQ: M(105,42), N(55,95), P(200,95), Q(250,42) -->
  <!-- Midpoint E of AB: (80, 178.5) -->
  <!-- Shaded plane (MED) -->
  <polygon points="105,42 80,178.5 250,152" fill="#bfdbfe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.6"/>
  <!-- Dashed hidden edges -->
  <g stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3">
    <line x1="105" y1="152" x2="250" y2="152"/> <!-- AD -->
    <line x1="105" y1="152" x2="55" y2="205"/>  <!-- AB -->
    <line x1="105" y1="152" x2="105" y2="42"/>  <!-- AM -->
    <line x1="80" y1="178.5" x2="250" y2="152" stroke="#2563eb" stroke-width="1.6"/> <!-- ED -->
  </g>
  <!-- Solid visible edges -->
  <g stroke="#0f172a" stroke-width="1.8" fill="none">
    <polyline points="55,205 200,205 250,152"/>
    <polygon points="105,42 55,95 200,95 250,42"/>
    <line x1="55" y1="95" x2="55" y2="205"/>
    <line x1="200" y1="95" x2="200" y2="205"/>
    <line x1="250" y1="42" x2="250" y2="152"/>
  </g>
  <circle cx="80" cy="178.5" r="3.5" fill="#2563eb"/>
  <circle cx="200" cy="95" r="4" fill="#dc2626"/>
  <g font-family="'Times New Roman', serif" font-size="13.5" font-weight="bold" fill="#0f172a">
    <text x="112" y="147">A</text><text x="41" y="212">B</text>
    <text x="206" y="214">C</text><text x="256" y="156">D</text>
    <text x="98" y="34">M</text><text x="40" y="98">N</text>
    <text x="205" y="109" fill="#dc2626">P</text><text x="256" y="45">Q</text>
    <text x="64" y="177" fill="#2563eb">E</text>
  </g>
  <text x="165" y="236" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">Cạnh a = 6, E trung điểm AB → d(P, (MED)) = 3√6 ≈ 7,35</text>
</svg>`;

const SVG_T26_P3_Q2_STAIR = `<svg viewBox="0 0 300 245" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="300" height="245" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <g transform="translate(55, 22)" stroke="#1e293b" stroke-width="1.6">
    <!-- Row 1: 5 cells -->
    <rect x="0" y="0" width="38" height="38" fill="#f8fafc"/>
    <rect x="38" y="0" width="38" height="38" fill="#f8fafc"/>
    <rect x="76" y="0" width="38" height="38" fill="#f8fafc"/>
    <rect x="114" y="0" width="38" height="38" fill="#f8fafc"/>
    <rect x="152" y="0" width="38" height="38" fill="#dbeafe"/>
    <!-- Row 2: 4 cells -->
    <rect x="0" y="38" width="38" height="38" fill="#f8fafc"/>
    <rect x="38" y="38" width="38" height="38" fill="#f8fafc"/>
    <rect x="76" y="38" width="38" height="38" fill="#f8fafc"/>
    <rect x="114" y="38" width="38" height="38" fill="#dbeafe"/>
    <!-- Row 3: 3 cells -->
    <rect x="0" y="76" width="38" height="38" fill="#f8fafc"/>
    <rect x="38" y="76" width="38" height="38" fill="#f8fafc"/>
    <rect x="76" y="76" width="38" height="38" fill="#dbeafe"/>
    <!-- Row 4: 2 cells -->
    <rect x="0" y="114" width="38" height="38" fill="#f8fafc"/>
    <rect x="38" y="114" width="38" height="38" fill="#dbeafe"/>
    <!-- Row 5: 1 cell -->
    <rect x="0" y="152" width="38" height="38" fill="#dbeafe"/>
    <!-- Mod 5 diagonal hint -->
    <g font-family="sans-serif" font-size="10.5" fill="#1d4ed8" stroke="none" text-anchor="middle" font-weight="bold">
      <text x="171" y="23">⋮5</text><text x="133" y="61">⋮5</text>
      <text x="95" y="99">⋮5</text><text x="57" y="137">⋮5</text><text x="19" y="175">⋮5</text>
    </g>
  </g>
  <text x="150" y="232" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">Bảng bậc thang 15 ô (5–4–3–2–1) • H = 5!·4!·3!·2!·1!</text>
</svg>`;

const SVG_T26_P3_Q3_BEAD = `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="380" height="230" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Left: 2D cross section in Oxy -->
  <g transform="translate(10, 10)">
    <text x="95" y="15" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#334155">Mặt cắt trục tọa độ Oxy</text>
    <!-- Origin (95, 145), scale 50px = 1cm -->
    <!-- Upper half ellipse rx=75 (1.5), ry=50 (1.0) -->
    <path d="M 20 145 A 75 50 0 0 1 170 145 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <!-- Drilled cylinder zone y <= 0.2 (10px high) -->
    <rect x="20" y="135" width="150" height="10" fill="#ffffff" fill-opacity="0.85"/>
    <line x1="15" y1="135" x2="178" y2="135" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
    <!-- Axes -->
    <line x1="8" y1="145" x2="184" y2="145" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="95" y1="170" x2="95" y2="70" stroke="#0f172a" stroke-width="1.4"/>
    <g font-family="'Times New Roman', serif" font-size="11.5" fill="#0f172a">
      <text x="178" y="160" font-style="italic">x</text><text x="100" y="76" font-style="italic">y</text>
      <text x="99" y="158" font-style="italic">O</text>
      <text x="163" y="158">1,5</text><text x="9" y="158">-1,5</text>
      <text x="100" y="92">1</text>
      <text x="140" y="131" fill="#dc2626" font-size="10">y = 0,2</text>
    </g>
  </g>
  <!-- Right: 3D bead -->
  <g transform="translate(215, 15)">
    <text x="75" y="10" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#334155">Hạt cườm 3D sau khoan</text>
    <ellipse cx="75" cy="110" rx="64" ry="44" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
    <!-- Left & Right drill holes -->
    <ellipse cx="14" cy="110" rx="5" ry="11" fill="#ffffff" stroke="#b45309" stroke-width="1.4"/>
    <ellipse cx="136" cy="110" rx="5" ry="11" fill="#e2e8f0" stroke="#b45309" stroke-width="1.4"/>
    <!-- Inner drill tunnel dashed -->
    <line x1="14" y1="99" x2="136" y2="99" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="14" y1="121" x2="136" y2="121" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
    <text x="75" y="176" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#b45309" font-weight="bold">V = 2π(0,96)^(3/2) ≈ 5,91 cm³</text>
  </g>
</svg>`;

const SVG_T26_P3_Q4_DODECAGON = `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg math-fig">
  <rect width="320" height="260" rx="8" fill="#ffffff" stroke="#d1d5db" stroke-width="1.2"/>
  <!-- Center (160, 126), R = 86 -->
  <circle cx="160" cy="126" r="86" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- 12-gon vertices -->
  <polygon points="160,40 203,51.5 234.5,83 246,126 234.5,169 203,200.5 160,212 117,200.5 85.5,169 74,126 85.5,83 117,51.5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Inscribed squares illustrating the 3 disjoint squares -->
  <polygon points="160,40 246,126 160,212 74,126" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5,3"/>
  <polygon points="203,51.5 234.5,169 117,200.5 85.5,83" fill="none" stroke="#2563eb" stroke-width="1" stroke-dasharray="4,4"/>
  <!-- 12 Vertex Bulbs -->
  <g stroke="#1e293b" stroke-width="1.2">
    <circle cx="160" cy="40" r="5" fill="#ef4444"/><circle cx="203" cy="51.5" r="5" fill="#3b82f6"/>
    <circle cx="234.5" cy="83" r="5" fill="#3b82f6"/><circle cx="246" cy="126" r="5" fill="#ef4444"/>
    <circle cx="234.5" cy="169" r="5" fill="#ef4444"/><circle cx="203" cy="200.5" r="5" fill="#3b82f6"/>
    <circle cx="160" cy="212" r="5" fill="#3b82f6"/><circle cx="117" cy="200.5" r="5" fill="#3b82f6"/>
    <circle cx="85.5" cy="169" r="5" fill="#ef4444"/><circle cx="74" cy="126" r="5" fill="#3b82f6"/>
    <circle cx="85.5" cy="83" r="5" fill="#3b82f6"/><circle cx="117" cy="51.5" r="5" fill="#3b82f6"/>
  </g>
  <g font-family="'Times New Roman', serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">
    <text x="160" y="29">A₁</text><text x="214" y="44">A₂</text><text x="249" y="80">A₃</text>
    <text x="262" y="130">A₄</text><text x="250" y="177">A₅</text><text x="214" y="215">A₆</text>
    <text x="160" y="229">A₇</text><text x="106" y="215">A₈</text><text x="70" y="177">A₉</text>
    <text x="57" y="130">A₁₀</text><text x="69" y="80">A₁₁</text><text x="106" y="44">A₁₂</text>
  </g>
  <text x="160" y="249" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#475569">12 đỉnh chia thành 3 hình vuông rời nhau • 4 đèn đỏ, 8 đèn xanh</text>
</svg>`;

const TOAN_2025_OVERVIEW_SVG = `<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <rect width="680" height="230" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="27" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#0f172a">CẤU TRÚC ĐỀ THI TOÁN THPT QUỐC GIA 2025 (MÃ 0101 — 22 CÂU / 90 PHÚT)</text>
  <line x1="70" y1="37" x2="610" y2="37" stroke="#94a3b8" stroke-width="1"/>
  <g font-family="sans-serif">
    <rect x="20" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#2563eb" stroke-width="1.6"/>
    <rect x="20" y="52" width="198" height="30" rx="8" fill="#2563eb"/>
    <text x="119" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN I: TRẮC NGHIỆM (3,0đ)</text>
    <text x="32" y="102" font-size="10" fill="#334155">• 12 câu (0,25đ / câu)</text>
    <text x="32" y="120" font-size="10" fill="#334155">• Nhận biết – Thông hiểu</text>
    <text x="32" y="138" font-size="10" fill="#334155">• Lăng trụ, Hình hộp, Q₃</text>
    <text x="32" y="156" font-size="10" fill="#334155">• Oxyz, Nguyên hàm, CSC</text>
    <text x="32" y="174" font-size="10" fill="#334155">• Đồ thị tiệm cận, V chóp</text>
    <text x="32" y="194" font-size="9.5" font-weight="bold" fill="#1d4ed8">Key: 1C 2C 3C 4D 5A 6C...</text>

    <rect x="241" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#0d9488" stroke-width="1.6"/>
    <rect x="241" y="52" width="198" height="30" rx="8" fill="#0d9488"/>
    <text x="340" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN II: ĐÚNG / SAI (4,0đ)</text>
    <text x="253" y="102" font-size="10" fill="#334155">• 4 câu × 4 ý (0,1/0,25/0,5/1đ)</text>
    <text x="253" y="120" font-size="10" fill="#334155">• Câu 1: f(x) = x³ − 12x − 8</text>
    <text x="253" y="138" font-size="10" fill="#334155">• Câu 2: Nồng độ thuốc thủy sản</text>
    <text x="253" y="156" font-size="10" fill="#334155">• Câu 3: Chuyển động Oxyz</text>
    <text x="253" y="174" font-size="10" fill="#334155">• Câu 4: Xác suất tin nhắn QC</text>
    <text x="253" y="194" font-size="9.5" font-weight="bold" fill="#0f766e">ĐSSS • ĐSĐS • ĐSĐS • ĐĐSĐ</text>

    <rect x="462" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>
    <rect x="462" y="52" width="198" height="30" rx="8" fill="#dc2626"/>
    <text x="561" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN III: TRẢ LỜI NGẮN (3,0đ)</text>
    <text x="474" y="102" font-size="10" fill="#334155">• 6 câu VDC (0,5đ / câu)</text>
    <text x="474" y="120" font-size="10" fill="#334155">• C1 Mật thư (1260) • C2 (1536)</text>
    <text x="474" y="138" font-size="10" fill="#334155">• C3 Quy hoạch (2650)</text>
    <text x="474" y="156" font-size="10" fill="#334155">• C4 d(AC,SD) = 1,04</text>
    <text x="474" y="174" font-size="10" fill="#334155">• C5 Xếp sách (1008)</text>
    <text x="474" y="194" font-size="10" fill="#334155">• C6 Chân đế chỏm cầu (96,5)</text>
  </g>
</svg>`;

const TOAN_2026_OVERVIEW_SVG = `<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <rect width="680" height="230" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="340" y="27" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#0c4a6e">CẤU TRÚC ĐỀ THI TOÁN THPT QUỐC GIA 2026 (MÃ 0101 — 22 CÂU / 90 PHÚT)</text>
  <line x1="70" y1="37" x2="610" y2="37" stroke="#7dd3fc" stroke-width="1"/>
  <g font-family="sans-serif">
    <rect x="20" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#0284c7" stroke-width="1.6"/>
    <rect x="20" y="52" width="198" height="30" rx="8" fill="#0284c7"/>
    <text x="119" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN I: TRẮC NGHIỆM (3,0đ)</text>
    <text x="32" y="102" font-size="10" fill="#334155">• 12 câu (0,25đ / câu)</text>
    <text x="32" y="120" font-size="10" fill="#334155">• CSC, Đạo hàm, Nguyên hàm</text>
    <text x="32" y="138" font-size="10" fill="#334155">• Logarit, Oxyz, Xác suất</text>
    <text x="32" y="156" font-size="10" fill="#334155">• Lập phương, Hệ BPT</text>
    <text x="32" y="174" font-size="10" fill="#334155">• Tiệm cận, Hàm liên tục</text>
    <text x="32" y="194" font-size="9.5" font-weight="bold" fill="#0369a1">Key: 1C 2C 3D 4C 5B 6B...</text>

    <rect x="241" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#7c3aed" stroke-width="1.6"/>
    <rect x="241" y="52" width="198" height="30" rx="8" fill="#7c3aed"/>
    <text x="340" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN II: ĐÚNG / SAI (4,0đ)</text>
    <text x="253" y="102" font-size="10" fill="#334155">• 4 câu × 4 ý (4,0 điểm)</text>
    <text x="253" y="120" font-size="10" fill="#334155">• C1: AI tầm soát y tế (ĐĐSS)</text>
    <text x="253" y="138" font-size="10" fill="#334155">• C2: Khảo sát bậc 3 (ĐĐĐS)</text>
    <text x="253" y="156" font-size="10" fill="#334155">• C3: Pin mặt trời kWh (ĐĐSS)</text>
    <text x="253" y="174" font-size="10" fill="#334155">• C4: Drone &amp; vành đai (ĐSĐĐ)</text>
    <text x="253" y="194" font-size="9.5" font-weight="bold" fill="#6d28d9">Kiểm chứng toán học 100%</text>

    <rect x="462" y="52" width="198" height="154" rx="8" fill="#fff" stroke="#e11d48" stroke-width="1.6"/>
    <rect x="462" y="52" width="198" height="30" rx="8" fill="#e11d48"/>
    <text x="561" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">PHẦN III: TRẢ LỜI NGẮN (3,0đ)</text>
    <text x="474" y="102" font-size="10" fill="#334155">• 6 câu VDC (0,5đ / câu)</text>
    <text x="474" y="120" font-size="10" fill="#334155">• C1 d(P,(MED)) = 7,35</text>
    <text x="474" y="138" font-size="10" fill="#334155">• C2 Bậc thang 15 ô (1152)</text>
    <text x="474" y="156" font-size="10" fill="#334155">• C3 Hạt cườm elip (5,91)</text>
    <text x="474" y="174" font-size="10" fill="#334155">• C4 12 bóng đèn (1856)</text>
    <text x="474" y="194" font-size="10" fill="#334155">• C5 (1275) • C6 Max LN (1990)</text>
  </g>
</svg>`;

export const TOAN_EXAMS = [
  {
    id: 'toan-2025',
    subject: 'toan',
    subjectName: 'Toán học',
    year: 2025,
    code: '0101',
    examDate: '26/06/2025',
    durationMinutes: 90,
    totalPages: 4,
    curriculum: 'Chương trình GDPT 2018',
    title: 'Đề thi Chính thức THPT Quốc gia 2025 – Môn Toán (Mã 0101)',
    subtitle: '22 câu (12 TN + 4 Đúng/Sai + 6 Trả lời ngắn) • Thời gian: 90 phút • Kèm hình vẽ đồ thị & không gian SVG chi tiết',
    sourceNote: 'Đối chiếu 100% bảng đáp án chính thức của Bộ GD&ĐT cho Mã đề 0101 (2025) kèm lời giải chi tiết từng bước.',
    overviewDiagramSvg: TOAN_2025_OVERVIEW_SVG,
    passages: [],
    sections: [
      {
        id: 'part1',
        title: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (12 câu – 3,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án (0,25 điểm/câu).',
        type: 'mcq',
        questions: [
          {
            id: 't25-q1', number: 1, label: 'Câu 1', points: 0.25, type: 'mcq',
            prompt: 'Cho hình lăng trụ $ABC.A\'B\'C\'$. Phát biểu nào sau đây là đúng?',
            options: [
              'A. $\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{BC\'}$',
              'B. $\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{C\'B\'}$',
              'C. $\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{BC}$',
              'D. $\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{A\'A}$'
            ],
            answer: 'C',
            solution: '**Đáp án: C**\n- Vì $ABC.A\'B\'C\'$ là hình lăng trụ nên $ACC\'A\'$ là hình bình hành $\\Rightarrow \\overrightarrow{A\'C\'} = \\overrightarrow{AC}$.\n- Theo quy tắc ba điểm:\n$$\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{BA} + \\overrightarrow{AC} = \\overrightarrow{BC}.$$'
          },
          {
            id: 't25-q2', number: 2, label: 'Câu 2', points: 0.25, type: 'mcq',
            prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Đường thẳng $AB$ song song với mặt phẳng nào sau đây?',
            options: ['A. $(CC\'A\'A)$', 'B. $(BB\'C\'C)$', 'C. $(A\'B\'C\'D\')$', 'D. $(AA\'D\'D)$'],
            answer: 'C',
            solution: '**Đáp án: C**\n- Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $AB \\parallel A\'B\'$, mà $A\'B\' \\subset (A\'B\'C\'D\')$ và $AB \\not\\subset (A\'B\'C\'D\')$.\n- Suy ra $AB \\parallel (A\'B\'C\'D\')$.'
          },
          {
            id: 't25-q3', number: 3, label: 'Câu 3', points: 0.25, type: 'mcq',
            prompt: 'Một người chia thời lượng (đơn vị: giây) thực hiện các cuộc gọi điện thoại của mình trong một tuần thành sáu nhóm và lập bảng tần số ghép nhóm: $[0;40): 11$, $[40;80): 10$, $[80;120): 6$, $[120;160): 8$, $[160;200): 4$, $[200;240): 1$. Tứ phân vị thứ ba $Q_3$ (đơn vị: giây) của mẫu số liệu ghép nhóm trên bằng',
            tableData: {
              headers: ['Nhóm (giây)', '[0; 40)', '[40; 80)', '[80; 120)', '[120; 160)', '[160; 200)', '[200; 240)'],
              rows: [['Tần số', '11', '10', '6', '8', '4', '1']]
            },
            options: ['A. $145$', 'B. $140$', 'C. $135$', 'D. $130$'],
            answer: 'C',
            solution: '**Đáp án: C ($135$)**\n- Cỡ mẫu: $n = 11 + 10 + 6 + 8 + 4 + 1 = 40 \\Rightarrow \\frac{3n}{4} = 30$.\n- Tần số tích lũy đến hết nhóm 3 $[80;120)$ là $11 + 10 + 6 = 27 < 30$; đến hết nhóm 4 $[120;160)$ là $27 + 8 = 35 \\ge 30$.\n- Do đó nhóm chứa $Q_3$ là $[120; 160)$ với $u_m = 120, C = 27, n_m = 8, h = 40$:\n$$Q_3 = 120 + \\frac{30 - 27}{8} \\cdot 40 = 120 + 15 = 135\\text{ (giây)}.$$'
          },
          {
            id: 't25-q4', number: 4, label: 'Câu 4', points: 0.25, type: 'mcq',
            prompt: 'Trong không gian $Oxyz$, cho đường thẳng $d: \\frac{x-3}{4} = \\frac{y+2}{-5} = \\frac{z-1}{2}$. Vectơ nào sau đây là một vectơ chỉ phương của $d$?',
            options: [
              'A. $\\vec{u}_3 = (4; 5; 2)$',
              'B. $\\vec{u}_2 = (3; -2; 1)$',
              'C. $\\vec{u}_1 = (3; 2; 1)$',
              'D. $\\vec{u}_4 = (4; -5; 2)$'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Phương trình chính tắc $\\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}$ có một vectơ chỉ phương là $\\vec{u} = (a; b; c) = (4; -5; 2)$.'
          },
          {
            id: 't25-q5', number: 5, label: 'Câu 5', points: 0.25, type: 'mcq',
            prompt: 'Họ nguyên hàm của hàm số $f(x) = x^2$ là',
            options: ['A. $\\frac{x^3}{3} + C$', 'B. $2x^3 + C$', 'C. $3x^3 + C$', 'D. $x + C$'],
            answer: 'A',
            solution: '**Đáp án: A**\n- Áp dụng công thức $\\int x^\\alpha\\,\\mathrm{d}x = \\frac{x^{\\alpha+1}}{\\alpha+1} + C$ với $\\alpha = 2$:\n$$\\int x^2\\,\\mathrm{d}x = \\frac{x^3}{3} + C.$$'
          },
          {
            id: 't25-q6', number: 6, label: 'Câu 6', points: 0.25, type: 'mcq',
            prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 4$ và công sai $d = -3$. Giá trị của $u_5$ bằng',
            options: ['A. $16$', 'B. $19$', 'C. $-8$', 'D. $-11$'],
            answer: 'C',
            solution: '**Đáp án: C ($-8$)**\n- Công thức số hạng tổng quát cấp số cộng: $u_n = u_1 + (n-1)d$.\n- Suy ra $u_5 = u_1 + 4d = 4 + 4(-3) = -8$.'
          },
          {
            id: 't25-q7', number: 7, label: 'Câu 7', points: 0.25, type: 'mcq',
            prompt: 'Tập nghiệm của phương trình $\\sin x = 0$ là',
            options: [
              'A. $S = \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$',
              'B. $S = \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$',
              'C. $S = \\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\}$',
              'D. $S = \\{\\frac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb{Z}\\}$'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Phương trình lượng giác cơ bản đặc biệt: $\\sin x = 0 \\Leftrightarrow x = k\\pi \\ (k \\in \\mathbb{Z})$.'
          },
          {
            id: 't25-q8', number: 8, label: 'Câu 8', points: 0.25, type: 'mcq',
            prompt: 'Trong mặt phẳng $Oxy$, diện tích $S$ của hình phẳng giới hạn bởi đồ thị hàm số $y = 2x - 3$, trục hoành và hai đường thẳng $x = 1, x = 2$ được xác định bằng công thức',
            options: [
              'A. $S = \\int_1^2 (2x - 3)\\,\\mathrm{d}x$',
              'B. $S = \\int_1^2 |2x - 3|\\,\\mathrm{d}x$',
              'C. $S = \\pi \\int_1^2 (2x - 3)^2\\,\\mathrm{d}x$',
              'D. $S = \\pi \\int_1^2 |2x - 3|\\,\\mathrm{d}x$'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục $Ox$ ($y=0$) và hai đường thẳng $x=a, x=b$ là:\n$$S = \\int_a^b |f(x)|\\,\\mathrm{d}x = \\int_1^2 |2x - 3|\\,\\mathrm{d}x.$$'
          },
          {
            id: 't25-q9', number: 9, label: 'Câu 9', points: 0.25, type: 'mcq',
            prompt: 'Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(2; 1; -4)$ và nhận $\\vec{n} = (3; 2; -1)$ làm một vectơ pháp tuyến có phương trình là',
            options: [
              'A. $3x + 2y - z - 12 = 0$',
              'B. $3x + 2y - z + 12 = 0$',
              'C. $2x + y - 4z - 12 = 0$',
              'D. $3x + 2y - z - 4 = 0$'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Phương trình mặt phẳng đi qua $A(2; 1; -4)$ nhận $\\vec{n}=(3; 2; -1)$ là:\n$$3(x - 2) + 2(y - 1) - 1(z + 4) = 0 \\Leftrightarrow 3x + 2y - z - 12 = 0.$$'
          },
          {
            id: 't25-q10', number: 10, label: 'Câu 10', points: 0.25, type: 'mcq',
            prompt: 'Nghiệm của phương trình $\\log_3(2x - 1) = 2$ là',
            options: ['A. $x = \\frac{5}{2}$', 'B. $x = 4$', 'C. $x = 5$', 'D. $x = \\frac{7}{2}$'],
            answer: 'C',
            solution: '**Đáp án: C ($x = 5$)**\n- Điều kiện: $2x - 1 > 0 \\Leftrightarrow x > \\frac{1}{2}$.\n- Phương trình $\\Leftrightarrow 2x - 1 = 3^2 = 9 \\Leftrightarrow 2x = 10 \\Leftrightarrow x = 5$ (thỏa mãn).'
          },
          {
            id: 't25-q11', number: 11, label: 'Câu 11 (Có hình vẽ)', points: 0.25, type: 'mcq',
            figureSvg: SVG_T25_Q11_GRAPH,
            figureCaption: 'Đồ thị hàm số phân thức y = (ax+b)/(cx+d)',
            prompt: 'Cho hàm số $y = \\frac{ax+b}{cx+d}$ ($ac \\neq 0, ad - bc \\neq 0$) có đồ thị như hình vẽ bên. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là',
            options: ['A. $y = 2$', 'B. $x = -1$', 'C. $y = -1$', 'D. $x = 2$'],
            answer: 'B',
            solution: '**Đáp án: B ($x = -1$)**\n- Quan sát đồ thị: đường nét đứt thẳng đứng song song với trục $Oy$ đi qua điểm $(-1; 0)$ chính là đường **tiệm cận đứng** $x = -1$.\n- *(Lưu ý: đường nằm ngang $y = 2$ là tiệm cận ngang — tránh nhầm sang đáp án A)*.'
          },
          {
            id: 't25-q12', number: 12, label: 'Câu 12', points: 0.25, type: 'mcq',
            prompt: 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, tam giác $ABC$ vuông tại $A$ và $SA = 3$, $AB = 4$, $AC = 5$. Thể tích của khối chóp $S.ABC$ bằng',
            options: ['A. $60$', 'B. $20$', 'C. $30$', 'D. $10$'],
            answer: 'D',
            solution: '**Đáp án: D ($10$)**\n- Diện tích đáy: $S_{\\triangle ABC} = \\frac{1}{2}AB \\cdot AC = \\frac{1}{2} \\cdot 4 \\cdot 5 = 10$.\n- Thể tích khối chóp: $V = \\frac{1}{3} \\cdot SA \\cdot S_{\\triangle ABC} = \\frac{1}{3} \\cdot 3 \\cdot 10 = 10$.'
          }
        ]
      },
      {
        id: 'part2',
        title: 'PHẦN II. Câu trắc nghiệm đúng sai (4 câu – 4,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.',
        type: 'true_false',
        questions: [
          {
            id: 't25-tf1', number: 1, label: 'Câu 1 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Cho hàm số $f(x) = x^3 - 12x - 8$.',
            statements: [
              { key: 'a', text: 'Đạo hàm của hàm số đã cho là $f\'(x) = 3x^2 - 12$.', answer: true },
              { key: 'b', text: 'Hàm số đã cho đồng biến trên khoảng $(-2; 2)$.', answer: false },
              { key: 'c', text: 'Giá trị cực tiểu của hàm số đã cho bằng $8$.', answer: false },
              { key: 'd', text: 'Giá trị lớn nhất của hàm số $f(x)$ trên đoạn $[-3; 3]$ bằng $24$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) SAI | c) SAI | d) SAI**
- **a) ĐÚNG:** $f'(x) = (x^3 - 12x - 8)' = 3x^2 - 12$.
- **b) SAI:** Giải $f'(x) = 0 \\Leftrightarrow x = \\pm 2$. Trên $(-2; 2)$ có $f'(x) < 0$ nên hàm số **nghịch biến** trên $(-2; 2)$.
- **c) SAI:** Điểm cực đại $x = -2 \\Rightarrow f_{\\text{CĐ}} = f(-2) = 8$; điểm cực tiểu $x = 2 \\Rightarrow f_{\\text{CT}} = f(2) = -24$.
- **d) SAI:** Xét trên $[-3; 3]$: $f(-3) = 1$, $f(-2) = 8$, $f(2) = -24$, $f(3) = -17 \\Rightarrow \\max_{[-3;3]} f(x) = 8 \\neq 24$.`
          },
          {
            id: 't25-tf2', number: 2, label: 'Câu 2 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Trong nuôi trồng thủy sản, người ta sử dụng một loại thuốc trị bệnh một lần và theo dõi nồng độ thuốc tồn dư $y(t)$ (đơn vị: $\\text{mg/lít}$) trong nước tại thời điểm $t$ ngày ($t \\ge 0$), thỏa mãn $y(t) > 0$ và $y\'(t) = k \\cdot y(t)$ ($k \\neq 0$). Đo tại $t = 6$ (ngày) và $t = 12$ (ngày) thu được $y(6) = 2\\text{ mg/lít}$ và $y(12) = 1\\text{ mg/lít}$. Đặt $y(t) = e^{g(t)}$ ($t \\ge 0$).',
            statements: [
              { key: 'a', text: '$g(t) = kt + C$ với $C$ là một hằng số xác định.', answer: true },
              { key: 'b', text: '$C = 3\\ln 2$.', answer: false },
              { key: 'c', text: '$k = -\\frac{\\ln 2}{6}$.', answer: true },
              { key: 'd', text: 'Tại thời điểm $t = 18$ ngày, nồng độ thuốc tồn dư trong nước lớn hơn $0,6\\text{ mg/lít}$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) SAI | c) ĐÚNG | d) SAI**
- **a) ĐÚNG:** Vì $y(t) = e^{g(t)} \\Rightarrow y'(t) = g'(t)e^{g(t)} = g'(t)y(t)$. Kết hợp $y'(t) = k\\,y(t) \\Rightarrow g'(t) = k \\Rightarrow g(t) = kt + C$.
- **b) SAI & c) ĐÚNG:** Ta có hệ:
$$\\begin{cases} g(6) = 6k + C = \\ln 2 \\\\ g(12) = 12k + C = \\ln 1 = 0 \\end{cases} \\Rightarrow \\begin{cases} 6k = -\\ln 2 \\Rightarrow k = -\\frac{\\ln 2}{6} \\\\ C = 2\\ln 2 \\end{cases}$$
Suy ra $y(t) = 4 \\cdot 2^{-t/6}$. Vậy b) sai ($C = 2\\ln 2 \\neq 3\\ln 2$) và c) đúng.
- **d) SAI:** Tại $t = 18$: $y(18) = 4 \\cdot 2^{-18/6} = 4 \\cdot \\frac{1}{8} = 0,5\\text{ mg/lít} < 0,6\\text{ mg/lít}$.`
          },
          {
            id: 't25-tf3', number: 3, label: 'Câu 3 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Trong không gian $Oxyz$ (đơn vị mỗi trục $1\\text{ m}$), cho điểm $A(5; 5; 0)$. Một hạt chuyển động thẳng từ $A$ hướng tới $B$ với tốc độ $v(t) = \\beta t + 300$ ($\\text{m/s}$, $\\beta > 0$, $0 \\le t \\le 6$). Tại $t = 0$ vật ở $A$; sau $2$ giây vật đi được quãng đường $604\\text{ m}$. Gọi $\\vec{u} = (a; b; c)$ là vectơ đơn vị ($|\\vec{u}| = 1$) cùng hướng với $\\overrightarrow{AB}$, hợp với $\\vec{i}, \\vec{j}, \\vec{k}$ các góc lần lượt là $60^\\circ, 60^\\circ, 45^\\circ$.',
            statements: [
              { key: 'a', text: '$a = \\cos 60^\\circ$.', answer: true },
              { key: 'b', text: 'Phương trình đường thẳng $AB$ là $\\frac{x-5}{1} = \\frac{y-5}{1} = \\frac{z-0}{2}$.', answer: false },
              { key: 'c', text: '$\\beta = 2$.', answer: true },
              { key: 'd', text: 'Giả sử sau $5$ giây kể từ thời điểm ban đầu, vật đến điểm $B(x_B; y_B; z_B)$. Khi đó $x_B > 768$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) SAI | c) ĐÚNG | d) SAI**
- **a) ĐÚNG:** Vì $|\\vec{u}| = |\\vec{i}| = 1$ nên $a = \\vec{u}\\cdot\\vec{i} = |\\vec{u}||\\vec{i}|\\cos 60^\\circ = \\cos 60^\\circ = \\frac{1}{2}$.
- **b) SAI:** Tương tự $b = \\cos 60^\\circ = \\frac{1}{2}$, $c = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$. Vectơ chỉ phương là $2\\vec{u} = (1; 1; \\sqrt{2})$, nên mẫu của $z$ phải là $\\sqrt{2}$ (không phải $2$).
- **c) ĐÚNG:** Quãng đường sau 2 giây:
$$S(2) = \\int_0^2 (\\beta t + 300)\\,\\mathrm{d}t = \\left.\\left(\\frac{\\beta t^2}{2} + 300t\\right)\\right|_0^2 = 2\\beta + 600 = 604 \\Rightarrow \\beta = 2.$$
- **d) SAI:** Sau 5 giây, quãng đường $AB = S(5) = \\int_0^5 (2t + 300)\\,\\mathrm{d}t = [t^2 + 300t]_0^5 = 1525\\text{ m}$.
Do $\\overrightarrow{AB} = 1525\\,\\vec{u}$ nên $x_B = x_A + 1525a = 5 + 1525 \\cdot \\frac{1}{2} = 767,5 < 768$.`
          },
          {
            id: 't25-tf4', number: 4, label: 'Câu 4 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Một phần mềm nhận dạng tin nhắn quảng cáo trên điện thoại dựa theo từ khóa. Trong tất cả tin nhắn gửi đến, có $15\\%$ bị đánh dấu. Trong số bị đánh dấu, có $10\\%$ không phải quảng cáo. Trong số không bị đánh dấu, có $5\\%$ là quảng cáo. Chọn ngẫu nhiên một tin nhắn gửi đến.',
            statements: [
              { key: 'a', text: 'Xác suất để tin nhắn đó không bị đánh dấu bằng $0,85$.', answer: true },
              { key: 'b', text: 'Xác suất để tin nhắn đó không phải là quảng cáo, biết rằng nó không bị đánh dấu, bằng $0,95$.', answer: true },
              { key: 'c', text: 'Xác suất để tin nhắn đó không phải là quảng cáo bằng $0,85$.', answer: false },
              { key: 'd', text: 'Xác suất để tin nhắn đó không bị đánh dấu, biết rằng nó không phải là quảng cáo, lớn hơn $0,95$.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) ĐÚNG | c) SAI | d) ĐÚNG**
Gọi $D$: "tin nhắn bị đánh dấu", $Q$: "tin nhắn là quảng cáo". Ta có $P(D) = 0,15$, $P(\\overline{Q}|D) = 0,10$, $P(Q|\\overline{D}) = 0,05$.
- **a) ĐÚNG:** $P(\\overline{D}) = 1 - P(D) = 1 - 0,15 = 0,85$.
- **b) ĐÚNG:** $P(\\overline{Q}|\\overline{D}) = 1 - P(Q|\\overline{D}) = 1 - 0,05 = 0,95$.
- **c) SAI:** Theo công thức xác suất toàn phần:
$$P(\\overline{Q}) = P(D)P(\\overline{Q}|D) + P(\\overline{D})P(\\overline{Q}|\\overline{D}) = 0,15\\cdot 0,10 + 0,85\\cdot 0,95 = 0,015 + 0,8075 = 0,8225 \\neq 0,85.$$
- **d) ĐÚNG:** Theo công thức Bayes:
$$P(\\overline{D}|\\overline{Q}) = \\frac{P(\\overline{D})P(\\overline{Q}|\\overline{D})}{P(\\overline{Q})} = \\frac{0,8075}{0,8225} \\approx 0,9818 > 0,95.$$`
          }
        ]
      },
      {
        id: 'part3',
        title: 'PHẦN III. Câu trắc nghiệm trả lời ngắn (6 câu – 3,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 6. Điền kết quả số vào ô đáp án (0,5 điểm/câu).',
        type: 'short_answer',
        questions: [
          {
            id: 't25-sa1', number: 1, label: 'Câu 1 (Phần III)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T25_P3_Q1_TRI,
            figureCaption: 'Sơ đồ 6 vị trí A, B, C, M, N, P trên tam giác',
            prompt: 'Bạn Nam chọn ngẫu nhiên 6 số từ tập $S = \\{11; 12; 13; 14; 15; 16; 17; 18; 19\\}$ và xếp vào 6 vị trí $A, B, C, M, N, P$ như hình vẽ. Mật thư được giải nếu các bộ ba $(A, M, B)$, $(B, N, C)$, $(C, P, A)$ tạo thành các cấp số cộng theo thứ tự đó. Gọi xác suất giải được mật thư là $a$. Tính giá trị của $\\frac{1}{a}$.',
            answer: '1260',
            acceptedAnswers: ['1260'],
            solution: `**Đáp án: \`1260\`**
- **Bước 1:** Số phần tử không gian mẫu: $n(\\Omega) = A_9^6 = 60480$.
- **Bước 2:** Điều kiện để 3 bộ ba là cấp số cộng:
$$M = \\frac{A+B}{2}, \\quad N = \\frac{B+C}{2}, \\quad P = \\frac{C+A}{2}.$$
Vì $M, N, P \\in \\mathbb{Z}$ nên $A, B, C$ phải **cùng tính chẵn lẻ**. Đồng thời để 6 số đôi một khác nhau ($M,N,P \\notin \\{A,B,C\\}$), ba số $\\{A, B, C\\}$ **không được lập thành cấp số cộng** (nếu $A < B < C$ lập thành CSC thì $P = \\frac{A+C}{2} = B$, trùng lặp).
- **Bước 3:** Đếm số cách chọn bộ $(A, B, C)$:
  - Tập số chẵn $\\{12; 14; 16; 18\\}$ (4 số): có $C_4^3 = 4$ bộ 3 số, trừ 2 bộ CSC là $\\{12,14,16\\}$ và $\\{14,16,18\\}$ → còn $2$ bộ $\\times 3! = 12$ cách xếp $(A,B,C)$.
  - Tập số lẻ $\\{11; 13; 15; 17; 19\\}$ (5 số): có $C_5^3 = 10$ bộ 3 số, trừ 4 bộ CSC là $\\{11,13,15\\}, \\{13,15,17\\}, \\{15,17,19\\}, \\{11,15,19\\}$ → còn $6$ bộ $\\times 3! = 36$ cách xếp $(A,B,C)$.
- Với mỗi bộ $(A,B,C)$ hợp lệ, $(M,N,P)$ được xác định duy nhất.
- Suy ra $n(E) = 12 + 36 = 48 \\Rightarrow a = \\frac{48}{60480} = \\frac{1}{1260} \\Rightarrow \\frac{1}{a} = 1260$.`
          },
          {
            id: 't25-sa2', number: 2, label: 'Câu 2 (Phần III)', points: 0.5, type: 'short_answer',
            prompt: 'Một doanh nghiệp sản xuất $x$ sản phẩm/tháng ($x \\in \\mathbb{N}^*$; $1 \\le x \\le 4500$) có doanh thu $F(x) = -0,01x^2 + 300x$ (nghìn đồng) và chi phí bình quân $G(x) = \\frac{30000}{x} + 200$ (nghìn đồng/sản phẩm). Cần sản xuất ít nhất bao nhiêu sản phẩm để lợi nhuận lớn hơn $100$ triệu đồng?',
            answer: '1536',
            acceptedAnswers: ['1536'],
            solution: `**Đáp án: \`1536\`**
- Tổng chi phí: $C(x) = x \\cdot G(x) = 30000 + 200x$ (nghìn đồng).
- Lợi nhuận (tính theo nghìn đồng; $100$ triệu đồng $= 100000$ nghìn đồng):
$$L(x) = F(x) - C(x) = -0,01x^2 + 100x - 30000 > 100000$$
$$\\Leftrightarrow 0,01x^2 - 100x + 130000 < 0 \\Leftrightarrow x^2 - 10000x + 13000000 < 0.$$
- Giải bất phương trình:
$$5000 - 2000\\sqrt{3} < x < 5000 + 2000\\sqrt{3} \\Leftrightarrow 1535,898 < x < 8464,102.$$
- Kết hợp $x \\in \\mathbb{N}^*, 1 \\le x \\le 4500 \\Rightarrow x_{\\min} = 1536$ sản phẩm.`
          },
          {
            id: 't25-sa3', number: 3, label: 'Câu 3 (Phần III)', points: 0.5, type: 'short_answer',
            prompt: 'CLB thiện nguyện bán 2 thực đơn: Thực đơn 1 giá $30$ nghìn đồng (2 cốc nước chanh + 1 túi khoai chiên); Thực đơn 2 giá $50$ nghìn đồng (3 cốc nước chanh + 2 túi khoai chiên). CLB chỉ làm được tối đa $165$ cốc nước chanh và $100$ túi khoai chiên. Số tiền lớn nhất thu được bằng bao nhiêu nghìn đồng?',
            answer: '2650',
            acceptedAnswers: ['2650'],
            solution: `**Đáp án: \`2650\`**
- Gọi $x, y \\ge 0$ là số suất Thực đơn 1 và Thực đơn 2. Hệ bất phương trình ràng buộc:
$$\\begin{cases} 2x + 3y \\le 165 \\\\ x + 2y \\le 100 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$$
- Hàm mục tiêu: $T(x; y) = 30x + 50y$ (nghìn đồng).
- Tọa độ các đỉnh miền nghiệm tứ giác:
  - $O(0; 0) \\Rightarrow T = 0$
  - $A(0; 50) \\Rightarrow T = 2500$
  - $B(82,5; 0) \\Rightarrow T = 2475$
  - $C(30; 35)$ (giao của $2x+3y=165$ và $x+2y=100$) $\\Rightarrow T = 30\\cdot 30 + 50\\cdot 35 = 2650$.
- Vậy số tiền lớn nhất là **$2650$** nghìn đồng.`
          },
          {
            id: 't25-sa4', number: 4, label: 'Câu 4 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T25_P3_Q4_PYRAMID,
            figureCaption: 'Hình chóp S.ABCD đáy hình thoi, H là trọng tâm △ABC',
            prompt: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi với $\\widehat{ABC} = 60^\\circ$ và $AB = 2$. Hình chiếu vuông góc của $S$ lên $(ABCD)$ là trọng tâm $H$ của $\\triangle ABC$ và $SH = \\sqrt{3}$. Tính khoảng cách giữa hai đường thẳng $AC$ và $SD$ (làm tròn đến hàng phần trăm).',
            answer: '1,04',
            acceptedAnswers: ['1,04', '1.04'],
            solution: `**Đáp án: \`1,04\`**
- Gọi $O = AC \\cap BD$. Vì $ABCD$ là hình thoi có $\\widehat{ABC} = 60^\\circ, AB = 2$ nên $\\triangle ABC$ đều cạnh $2$:
$$BO = OD = \\sqrt{3}, \\quad HO = \\frac{1}{3}BO = \\frac{\\sqrt{3}}{3} \\Rightarrow HD = HO + OD = \\frac{4\\sqrt{3}}{3}.$$
- Ta có $AC \\perp BD$ và $AC \\perp SH \\Rightarrow AC \\perp (SBD)$ tại $O$.
- Do đó khoảng cách giữa $AC$ và $SD$ bằng khoảng cách từ $O$ đến đường thẳng $SD$: $d(AC, SD) = d(O, SD)$.
- Xét $\\triangle SHD$ vuông tại $H$:
$$SD = \\sqrt{SH^2 + HD^2} = \\sqrt{3 + \\frac{16}{3}} = \\frac{5}{\\sqrt{3}}, \\quad d(H, SD) = \\frac{SH \\cdot HD}{SD} = \\frac{\\sqrt{3} \\cdot \\frac{4\\sqrt{3}}{3}}{\\frac{5}{\\sqrt{3}}} = \\frac{4\\sqrt{3}}{5}.$$
- Vì $O \\in HD$ và $\\frac{OD}{HD} = \\frac{3}{4}$ nên:
$$d(AC, SD) = d(O, SD) = \\frac{3}{4}d(H, SD) = \\frac{3\\sqrt{3}}{5} \\approx 1,0392 \\approx 1,04.$$`
          },
          {
            id: 't25-sa5', number: 5, label: 'Câu 5 (Phần III)', points: 0.5, type: 'short_answer',
            prompt: 'Có 4 ngăn sách đánh số $1, 2, 3, 4$ và $7$ quyển sách khác nhau. Bạn An xếp hết $7$ quyển vào $4$ ngăn sao cho mỗi ngăn có ít nhất 1 quyển và có tính thứ tự trái sang phải trong từng ngăn. Gọi $T$ là số cách xếp khác nhau. Tính $\\frac{T}{100}$.',
            answer: '1008',
            acceptedAnswers: ['1008'],
            solution: `**Đáp án: \`1008\`**
- **Bước 1:** Xếp thứ tự $7$ quyển sách khác nhau thành một hàng ngang: có $7! = 5040$ cách.
- **Bước 2:** Giữa $7$ quyển sách có $6$ khe trống. Để chia thành $4$ ngăn liên tiếp (mỗi ngăn có ít nhất 1 quyển), ta chọn $3$ khe trống đặt $3$ vách ngăn: có $C_6^3 = 20$ cách.
- Theo quy tắc nhân: $T = 7! \\cdot C_6^3 = 5040 \\cdot 20 = 100800 \\Rightarrow \\frac{T}{100} = 1008$.`
          },
          {
            id: 't25-sa6', number: 6, label: 'Câu 6 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T25_P3_Q6_STAND,
            figureCaption: 'Chân đế gỗ hình chóp cụt tứ giác đều khoét lõm chỏm cầu',
            prompt: 'Một chân đế gỗ làm từ khối chóp cụt tứ giác đều có hai cạnh đáy $7,4\\text{ cm}$ và $10,4\\text{ cm}$, chiều cao $1,5\\text{ cm}$. Người ta khoét bỏ phần chỏm cầu $H$ cắt từ khối cầu bán kính $5,8\\text{ cm}$ với mặt cắt tròn bán kính $3,5\\text{ cm}$. Tính thể tích khối chân đế ($\\text{cm}^3$, làm tròn đến hàng phần mười).',
            answer: '96,5',
            acceptedAnswers: ['96,5', '96.5'],
            solution: `**Đáp án: \`96,5\`**
- **Thể tích khối chóp cụt tứ giác đều:**
$$V_1 = \\frac{h}{3}(a^2 + b^2 + ab) = \\frac{1,5}{3}(7,4^2 + 10,4^2 + 7,4 \\cdot 10,4) = 0,5(54,76 + 108,16 + 76,96) = 119,94\\text{ cm}^3.$$
- **Chiều cao chỏm cầu bị khoét:** Mặt phẳng cắt cách tâm cầu khoảng $d = \\sqrt{R^2 - r^2} = \\sqrt{5,8^2 - 3,5^2} = \\sqrt{21,39}$.
$$h_c = R - d = 5,8 - \\sqrt{21,39} \\approx 1,17507\\text{ cm}.$$
- **Thể tích chỏm cầu:**
$$V_2 = \\pi h_c^2\\left(R - \\frac{h_c}{3}\\right) \\approx 23,4607\\text{ cm}^3.$$
- **Thể tích chân đế còn lại:**
$$V = V_1 - V_2 \\approx 119,94 - 23,4607 = 96,4793 \\approx 96,5\\text{ cm}^3.$$`
          }
        ]
      }
    ]
  },
  {
    id: 'toan-2026',
    subject: 'toan',
    subjectName: 'Toán học',
    year: 2026,
    code: '0101',
    examDate: '11/06/2026',
    durationMinutes: 90,
    totalPages: 4,
    curriculum: 'Chương trình GDPT 2018',
    title: 'Đề thi Chính thức THPT Quốc gia 2026 – Môn Toán (Mã 0101)',
    subtitle: '22 câu (12 TN + 4 Đúng/Sai + 6 Trả lời ngắn) • Drone Oxyz, Pin mặt trời, Hạt cườm Elip, 12 bóng đèn đa giác đều',
    sourceNote: 'Đối chiếu 100% bảng đáp án chính thức của Bộ GD&ĐT cho Mã đề 0101 (2026) và kiểm chứng toán học chặt chẽ toàn bộ 22 câu.',
    overviewDiagramSvg: TOAN_2026_OVERVIEW_SVG,
    passages: [],
    sections: [
      {
        id: 'part1',
        title: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (12 câu – 3,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án (0,25 điểm/câu).',
        type: 'mcq',
        questions: [
          {
            id: 't26-q1', number: 1, label: 'Câu 1', points: 0.25, type: 'mcq',
            prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và công sai $d = -1$. Giá trị của $u_2$ bằng',
            options: ['A. $-5$', 'B. $5$', 'C. $4$', 'D. $-4$'],
            answer: 'C',
            solution: '**Đáp án: C ($4$)**\n- $u_2 = u_1 + d = 5 + (-1) = 4$.'
          },
          {
            id: 't26-q2', number: 2, label: 'Câu 2', points: 0.25, type: 'mcq',
            prompt: 'Cho các hàm số $y = f(x)$ và $y = g(x)$ có đạo hàm trên $\\mathbb{R}$ thỏa mãn $f\'(x) = x$ và $g\'(x) = x^2$. Đạo hàm của hàm số $y = f(x) + g(x)$ là',
            options: ['A. $3x$', 'B. $1 + x^2$', 'C. $x + x^2$', 'D. $1 + 2x$'],
            answer: 'C',
            solution: '**Đáp án: C ($x + x^2$)**\n- Theo quy tắc đạo hàm tổng: $(f(x) + g(x))\' = f\'(x) + g\'(x) = x + x^2$.'
          },
          {
            id: 't26-q3', number: 3, label: 'Câu 3', points: 0.25, type: 'mcq',
            prompt: 'Cho $\\int f(x)\\,\\mathrm{d}x = \\sin x + C$. Phát biểu nào sau đây là đúng?',
            options: [
              'A. $\\int (3 + f(x))\\,\\mathrm{d}x = 3x + \\cos x + C$',
              'B. $\\int (3 + f(x))\\,\\mathrm{d}x = 3x - \\cos x + C$',
              'C. $\\int (3 + f(x))\\,\\mathrm{d}x = 3x - \\sin x + C$',
              'D. $\\int (3 + f(x))\\,\\mathrm{d}x = 3x + \\sin x + C$'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- $\\int (3 + f(x))\\,\\mathrm{d}x = \\int 3\\,\\mathrm{d}x + \\int f(x)\\,\\mathrm{d}x = 3x + \\sin x + C$.'
          },
          {
            id: 't26-q4', number: 4, label: 'Câu 4', points: 0.25, type: 'mcq',
            prompt: 'Nghiệm của phương trình $\\log_3(x - 1) = 1$ là',
            options: ['A. $x = 2$', 'B. $x = 3$', 'C. $x = 4$', 'D. $x = 1$'],
            answer: 'C',
            solution: '**Đáp án: C ($x = 4$)**\n- Điều kiện: $x > 1$. Phương trình $\\Leftrightarrow x - 1 = 3^1 = 3 \\Leftrightarrow x = 4$ (thỏa mãn).'
          },
          {
            id: 't26-q5', number: 5, label: 'Câu 5', points: 0.25, type: 'mcq',
            prompt: 'Trong không gian $Oxyz$, cho hai điểm $A(1; 5; 1)$ và $B(3; 3; 1)$. Vectơ $\\overrightarrow{AB}$ có tọa độ là',
            options: ['A. $(2; 2; 0)$', 'B. $(2; -2; 0)$', 'C. $(-2; 2; 0)$', 'D. $(4; 8; 2)$'],
            answer: 'B',
            solution: '**Đáp án: B ($(2; -2; 0)$)**\n- $\\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A) = (3 - 1; 3 - 5; 1 - 1) = (2; -2; 0)$.'
          },
          {
            id: 't26-q6', number: 6, label: 'Câu 6', points: 0.25, type: 'mcq',
            prompt: 'Cho hai biến cố độc lập $A$ và $B$ thỏa mãn $P(A) = 0,5$ và $P(B) = 0,4$. Giá trị của $P(AB)$ bằng',
            options: ['A. $0,9$', 'B. $0,2$', 'C. $0,1$', 'D. $0,5$'],
            answer: 'B',
            solution: '**Đáp án: B ($0,2$)**\n- Vì $A, B$ độc lập nên $P(AB) = P(A) \\cdot P(B) = 0,5 \\cdot 0,4 = 0,2$.'
          },
          {
            id: 't26-q7', number: 7, label: 'Câu 7', points: 0.25, type: 'mcq',
            prompt: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?',
            options: ['A. $\\overrightarrow{D\'C\'}$', 'B. $\\overrightarrow{AA\'}$', 'C. $\\overrightarrow{CD}$', 'D. $\\overrightarrow{AD}$'],
            answer: 'A',
            solution: '**Đáp án: A ($\\overrightarrow{D\'C\'}$)**\n- Trong hình lập phương, $\\overrightarrow{AB} = \\overrightarrow{DC} = \\overrightarrow{D\'C\'}$ (cùng hướng và cùng độ dài). Lưu ý $\\overrightarrow{CD} = -\\overrightarrow{AB}$ (ngược hướng).'
          },
          {
            id: 't26-q8', number: 8, label: 'Câu 8', points: 0.25, type: 'mcq',
            prompt: 'Cặp số nào sau đây là nghiệm của hệ bất phương trình $\\begin{cases} x + y - 3 < 0 \\\\ x - y + 1 > 0 \\end{cases}$?',
            options: ['A. $(0; 2)$', 'B. $(1; 0)$', 'C. $(-1; 1)$', 'D. $(1; 2)$'],
            answer: 'B',
            solution: '**Đáp án: B ($(1; 0)$)**\n- Thay $(1; 0)$ vào hệ: $1 + 0 - 3 = -2 < 0$ (đúng) và $1 - 0 + 1 = 2 > 0$ (đúng).\n- Kiểm tra các điểm khác: $(0;2) \\to -1 < 0$ (sai PT2); $(-1;1) \\to -1 < 0$ (sai PT2); $(1;2) \\to 0 < 0$ (sai PT1).'
          },
          {
            id: 't26-q9', number: 9, label: 'Câu 9', points: 0.25, type: 'mcq',
            prompt: 'Hàm số $F(x) = 4x^3$ là một nguyên hàm của hàm số nào sau đây?',
            options: ['A. $f_3(x) = 12x^2$', 'B. $f_2(x) = 3x^2$', 'C. $f_1(x) = x^4$', 'D. $f_4(x) = 4x^4$'],
            answer: 'A',
            solution: '**Đáp án: A ($12x^2$)**\n- $F(x)$ là nguyên hàm của $f(x) \\Leftrightarrow f(x) = F\'(x) = (4x^3)\' = 12x^2$.'
          },
          {
            id: 't26-q10', number: 10, label: 'Câu 10 (Có bảng biến thiên)', points: 0.25, type: 'mcq',
            figureSvg: SVG_T26_Q10_BBT,
            figureCaption: 'Bảng biến thiên của hàm số phân thức bậc nhất/bậc nhất',
            prompt: 'Cho hàm số $y = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) có bảng biến thiên như hình vẽ. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là',
            options: ['A. $y = 1$', 'B. $x = 1$', 'C. $y = 2$', 'D. $x = 2$'],
            answer: 'D',
            solution: '**Đáp án: D ($x = 2$)**\n- Dựa vào bảng biến thiên: $\\lim_{x \\to 2^-} y = +\\infty$ và $\\lim_{x \\to 2^+} y = -\\infty \\Rightarrow$ đường tiệm cận đứng là **$x = 2$**.'
          },
          {
            id: 't26-q11', number: 11, label: 'Câu 11', points: 0.25, type: 'mcq',
            prompt: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $AB$ và $A\'C\'$ bằng',
            options: ['A. $30^\\circ$', 'B. $60^\\circ$', 'C. $45^\\circ$', 'D. $90^\\circ$'],
            answer: 'C',
            solution: '**Đáp án: C ($45^\\circ$)**\n- Vì $A\'C\' \\parallel AC$ nên $(AB, A\'C\') = (AB, AC) = \\widehat{BAC} = 45^\\circ$ (do $ABCD$ là hình vuông).'
          },
          {
            id: 't26-q12', number: 12, label: 'Câu 12', points: 0.25, type: 'mcq',
            prompt: 'Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R}$, liên tục tại điểm $x = 2$ và $\\lim_{x \\to 2} f(x) = 3$. Giá trị của $f(2)$ bằng',
            options: ['A. $2$', 'B. $1$', 'C. $-3$', 'D. $3$'],
            answer: 'D',
            solution: '**Đáp án: D ($3$)**\n- Theo định nghĩa hàm số liên tục tại điểm $x_0 = 2$: $f(2) = \\lim_{x \\to 2} f(x) = 3$.'
          }
        ]
      },
      {
        id: 'part2',
        title: 'PHẦN II. Câu trắc nghiệm đúng sai (4 câu – 4,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.',
        type: 'true_false',
        questions: [
          {
            id: 't26-tf1', number: 1, label: 'Câu 1 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Người ta dùng một ứng dụng AI để tầm soát nguy cơ mắc bệnh trên $10000$ hồ sơ y tế và thu được kết quả: có $1000$ người nhận cảnh báo ($700$ có bệnh, $300$ không có bệnh); có $9000$ người không nhận cảnh báo ($100$ có bệnh, $8900$ không có bệnh). Chọn ngẫu nhiên 1 người trong $10000$ người trên.',
            tableData: {
              headers: ['Kết quả AI', 'Có bệnh', 'Không có bệnh', 'Tổng'],
              rows: [
                ['Nhận cảnh báo', '700', '300', '1000'],
                ['Không cảnh báo', '100', '8900', '9000'],
                ['Tổng cộng', '800', '9200', '10000']
              ]
            },
            statements: [
              { key: 'a', text: 'Xác suất để người đó không nhận được cảnh báo từ ứng dụng bằng $0,9$.', answer: true },
              { key: 'b', text: 'Xác suất để người đó không có bệnh, biết rằng người đó không nhận được cảnh báo từ ứng dụng, lớn hơn $0,98$.', answer: true },
              { key: 'c', text: 'Xác suất để người đó không có bệnh bằng $0,9$.', answer: false },
              { key: 'd', text: 'Xác suất để người đó không nhận được cảnh báo từ ứng dụng, biết rằng người đó không có bệnh, nhỏ hơn $0,95$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) ĐÚNG | c) SAI | d) SAI**
- **a) ĐÚNG:** $P(\\text{Không CB}) = \\frac{9000}{10000} = 0,9$.
- **b) ĐÚNG:** $P(\\text{Không bệnh} \\mid \\text{Không CB}) = \\frac{8900}{9000} \\approx 0,9889 > 0,98$.
- **c) SAI:** Tổng số người không có bệnh là $300 + 8900 = 9200 \\Rightarrow P(\\text{Không bệnh}) = \\frac{9200}{10000} = 0,92 \\neq 0,9$.
- **d) SAI:** $P(\\text{Không CB} \\mid \\text{Không bệnh}) = \\frac{8900}{9200} \\approx 0,9674 > 0,95$.`
          },
          {
            id: 't26-tf2', number: 2, label: 'Câu 2 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Cho hàm số $f(x) = \\frac{1}{3}x^3 - 5x^2 + 9x + 8$.',
            statements: [
              { key: 'a', text: 'Hàm số đã cho có đạo hàm là $f\'(x) = x^2 - 10x + 9$.', answer: true },
              { key: 'b', text: 'Phương trình $f\'(x) = 0$ có tập nghiệm là $S = \\{1; 9\\}$.', answer: true },
              { key: 'c', text: 'Hàm số đã cho nghịch biến trên khoảng $(1; 9)$.', answer: true },
              { key: 'd', text: 'Giá trị cực tiểu của hàm số đã cho bằng $\\frac{37}{3}$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) ĐÚNG | c) ĐÚNG | d) SAI**
- **a) ĐÚNG:** $f'(x) = x^2 - 10x + 9$.
- **b) ĐÚNG:** $x^2 - 10x + 9 = 0 \\Leftrightarrow (x-1)(x-9) = 0 \\Leftrightarrow x \\in \\{1; 9\\}$.
- **c) ĐÚNG:** Vì hệ số $a = 1 > 0$, trong khoảng hai nghiệm $(1; 9)$ có $f'(x) < 0$ nên hàm số nghịch biến trên $(1; 9)$.
- **d) SAI:** Hàm số đạt **cực đại** tại $x = 1$ với $f(1) = \\frac{37}{3}$, và đạt **cực tiểu** tại $x = 9$ với $f(9) = 243 - 405 + 81 + 8 = -73$.`
          },
          {
            id: 't26-tf3', number: 3, label: 'Câu 3 (Phần II)', points: 1.0, type: 'true_false',
            prompt: 'Một hệ thống pin năng lượng mặt trời có năng lượng điện lưu trữ $F(t)$ ($\\text{kWh}$) từ thời điểm $t = 0$ đến $t$ giờ ($0 \\le t \\le 12$), với $F(0) = 0$. Tốc độ lưu trữ năng lượng điện ($\\text{kW}$) là $f(t) = F\'(t) = -0,3t^2 + 3,6t$.',
            statements: [
              { key: 'a', text: '$F(t) = -0,1t^3 + 1,8t^2$ với $0 \\le t \\le 12$.', answer: true },
              { key: 'b', text: 'Năng lượng điện ($\\text{kWh}$) lưu trữ được kể từ $t = a$ đến $t = b$ ($0 \\le a < b \\le 12$) là $\\int_a^b f(t)\\,\\mathrm{d}t$.', answer: true },
              { key: 'c', text: 'Năng lượng điện lưu trữ được từ $t = 1$ đến $t = 4$ nhỏ hơn $20,6\\text{ kWh}$.', answer: false },
              { key: 'd', text: 'Năng lượng điện lưu trữ được từ $t = 1$ đến $t = 7$ gấp hai lần năng lượng điện lưu trữ được từ $t = 1$ đến $t = 4$.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) ĐÚNG | c) SAI | d) SAI**
- **a) ĐÚNG:** $F(t) = \\int (-0,3t^2 + 3,6t)\\,\\mathrm{d}t = -0,1t^3 + 1,8t^2 + C$. Vì $F(0) = 0 \\Rightarrow C = 0$.
- **b) ĐÚNG:** Theo định nghĩa tích phân: $F(b) - F(a) = \\int_a^b F'(t)\\,\\mathrm{d}t = \\int_a^b f(t)\\,\\mathrm{d}t$.
- **c) SAI:** $F(1) = 1,7$; $F(4) = -0,1(64) + 1,8(16) = 22,4 \\Rightarrow F(4) - F(1) = 20,7\\text{ kWh} > 20,6\\text{ kWh}$.
- **d) SAI:** $F(7) = -0,1(343) + 1,8(49) = 53,9 \\Rightarrow F(7) - F(1) = 52,2\\text{ kWh} \\neq 2 \\cdot 20,7 = 41,4\\text{ kWh}$.`
          },
          {
            id: 't26-tf4', number: 4, label: 'Câu 4 (Phần II — Có hình vẽ)', points: 1.0, type: 'true_false',
            figureSvg: SVG_T26_P2_Q4_DRONE,
            figureCaption: 'Mô hình Drone bay theo đoạn MN trên vành đai bảo vệ (O; 7)',
            prompt: 'Trong không gian $Oxyz$ (1 đơn vị $= 10\\text{ m}$), vành đai bảo vệ là đường tròn tâm $O$ bán kính $7$ nằm trong mặt phẳng $(Oxy)$. Một máy bay không người lái bay thẳng từ $M(5; 10; 4)$ đến $N(14; -2; 4)$. Khoảng cách từ máy bay đến vành đai là độ dài ngắn nhất nối từ máy bay đến một điểm trên đường tròn vành đai.',
            statements: [
              { key: 'a', text: '$\\overrightarrow{MN} = (9; -12; 0)$.', answer: true },
              { key: 'b', text: 'Phương trình tham số của đường thẳng $MN$ là $\\begin{cases} x = 5 + 3t \\\\ y = 10 - 4t \\end{cases}$ ($t \\in \\mathbb{R}$).', answer: false },
              { key: 'c', text: 'Trong quá trình bay từ $M$ đến $N$, khoảng cách ngắn nhất từ máy bay đến vành đai bảo vệ là $50\\text{ mét}$.', answer: true },
              { key: 'd', text: 'Khoảng cách từ máy bay đến vành đai bảo vệ ngắn nhất khi máy bay ở vị trí có tọa độ là $(8; 6; 4)$.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 0101): a) ĐÚNG | b) SAI | c) ĐÚNG | d) ĐÚNG**
- **a) ĐÚNG:** $\\overrightarrow{MN} = (14-5; -2-10; 4-4) = (9; -12; 0)$.
- **b) SAI:** Phương trình tham số đường thẳng trong không gian $Oxyz$ bị **thiếu phương trình cao độ $z = 4$**.
- **c) & d) ĐÚNG:** Đoạn $MN$ nằm trong mặt phẳng $z = 4$ song song $(Oxy)$. Hình chiếu $M'N'$ lên $(Oxy)$ đi qua $M'(5;10;0)$ có VTCP $(3; -4; 0)$, phương trình $4x + 3y - 50 = 0$.
  - Hình chiếu vuông góc của $O$ lên $M'N'$ là $H'(8; 6; 0)$ (ứng với $t = 1 \\in [0; 3]$ nên thuộc đoạn $M'N'$), có $OH' = \\sqrt{8^2 + 6^2} = 10$.
  - Điểm $K$ trên đường tròn $(O; 7)$ gần $H'$ nhất có $H'K = OH' - R = 10 - 7 = 3$.
  - Tại vị trí $H(8; 6; 4)$, khoảng cách ngắn nhất là $HK = \\sqrt{HH'^2 + H'K^2} = \\sqrt{4^2 + 3^2} = 5$ đơn vị $= 50\\text{ m}$.`
          }
        ]
      },
      {
        id: 'part3',
        title: 'PHẦN III. Câu trắc nghiệm trả lời ngắn (6 câu – 3,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 6. Điền kết quả số vào ô đáp án (0,5 điểm/câu).',
        type: 'short_answer',
        questions: [
          {
            id: 't26-sa1', number: 1, label: 'Câu 1 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T26_P3_Q1_CUBE,
            figureCaption: 'Hình lập phương ABCD.MNPQ cạnh 6 và mặt phẳng (MED)',
            prompt: 'Cho hình lập phương $ABCD.MNPQ$ có cạnh bằng $6$ (các cạnh bên $AM, BN, CP, DQ$). Gọi $E$ là trung điểm của $AB$. Tính khoảng cách từ điểm $P$ đến mặt phẳng $(MED)$ (làm tròn đến hàng phần trăm).',
            answer: '7,35',
            acceptedAnswers: ['7,35', '7.35'],
            solution: `**Đáp án: \`7,35\`**
- Gắn hệ trục $Oxyz$ với $A(0;0;0)$, $B(6;0;0)$, $D(0;6;0)$, $M(0;0;6)$.
- Khi đó $E(3;0;0)$ và $P(6;6;6)$.
- Phương trình đoạn chắn mặt phẳng $(MED)$ đi qua $E(3;0;0)$, $D(0;6;0)$, $M(0;0;6)$:
$$\\frac{x}{3} + \\frac{y}{6} + \\frac{z}{6} = 1 \\Leftrightarrow 2x + y + z - 6 = 0.$$
- Khoảng cách từ $P(6;6;6)$ đến $(MED)$:
$$d(P,(MED)) = \\frac{|2\\cdot 6 + 6 + 6 - 6|}{\\sqrt{2^2 + 1^2 + 1^2}} = \\frac{18}{\\sqrt{6}} = 3\\sqrt{6} \\approx 7,3485 \\approx 7,35.$$`
          },
          {
            id: 't26-sa2', number: 2, label: 'Câu 2 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T26_P3_Q2_STAIR,
            figureCaption: 'Bảng bậc thang 15 ô vuông (5 hàng: 5–4–3–2–1)',
            prompt: 'Bạn Bình điền tất cả $15$ số thuộc $S = \\{0;1;2;3;4;5;6;7;8;10;11;12;15;16;20\\}$ vào $15$ ô vuông trong bảng bậc thang (hình vẽ) sao cho hiệu 2 số bất kì trên cùng một hàng hoặc cùng một cột đều không chia hết cho $5$. Gọi $H$ là số cách điền thỏa mãn. Tính $\\frac{H}{30}$.',
            answer: '1152',
            acceptedAnswers: ['1152'],
            solution: `**Đáp án: \`1152\`**
- Phân loại 15 số của $S$ theo số dư khi chia cho $5$:
  - Dư $0$ (5 số): $\\{0; 5; 10; 15; 20\\}$
  - Dư $1$ (4 số): $\\{1; 6; 11; 16\\}$
  - Dư $2$ (3 số): $\\{2; 7; 12\\}$
  - Dư $3$ (2 số): $\\{3; 8\\}$
  - Dư $4$ (1 số): $\\{4\\}$.
- Điều kiện hiệu 2 số cùng hàng/cùng cột không chia hết cho $5$ $\\Leftrightarrow$ **không có 2 số cùng số dư nằm chung hàng hoặc chung cột** (như quân xe trên bàn cờ).
- Vì có 5 hàng và 5 cột, 5 số dư $0$ buộc phải đứng mỗi hàng 1 số, mỗi cột 1 số → duy nhất đường chéo phụ ngoài cùng $(5,1), (4,2), (3,3), (2,4), (1,5)$ thỏa mãn (có $5!$ cách xếp).
- Bỏ 5 ô đó, phần còn lại là bảng bậc thang $4-3-2-1$ → 4 số dư $1$ buộc nằm trên đường chéo kế tiếp ($4!$ cách). Tương tự cho dư 2 ($3!$), dư 3 ($2!$), dư 4 ($1!$).
- Tổng số cách: $H = 5!\\cdot 4!\\cdot 3!\\cdot 2!\\cdot 1! = 120\\cdot 24\\cdot 6\\cdot 2\\cdot 1 = 34560 \\Rightarrow \\frac{H}{30} = 1152$.`
          },
          {
            id: 't26-sa3', number: 3, label: 'Câu 3 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T26_P3_Q3_BEAD,
            figureCaption: 'Mặt cắt elip và hình 3D hạt cườm khoan lỗ trục Ox',
            prompt: 'Chế tác hạt cườm bằng cách quay nửa trên elip $\\frac{x^2}{1,5^2} + \\frac{y^2}{1^2} = 1$ quanh trục $Ox$ (đơn vị $\\text{cm}$), rồi khoan lỗ hình trụ bán kính $R = 0,2\\text{ cm}$ dọc theo trục xoay $Ox$. Tính thể tích hạt cườm ($\\text{cm}^3$, làm tròn đến hàng phần trăm).',
            answer: '5,91',
            acceptedAnswers: ['5,91', '5.91'],
            solution: `**Đáp án: \`5,91\`**
- Nửa trên elip: $y^2 = 1 - \\frac{x^2}{2,25}$. Giao với đường thẳng $y = 0,2$:
$$1 - \\frac{x^2}{2,25} = 0,04 \\Leftrightarrow x^2 = 2,25 \\cdot 0,96 \\Rightarrow x_0 = 1,5\\sqrt{0,96}.$$
- Thể tích khối tròn xoay phần hạt cườm (từ $-x_0$ đến $x_0$, trừ lõi trụ bán kính $0,2$):
$$V = \\pi \\int_{-x_0}^{x_0} \\left[\\left(1 - \\frac{x^2}{2,25}\\right) - 0,2^2\\right]\\mathrm{d}x = 2\\pi \\int_0^{x_0} \\left(0,96 - \\frac{x^2}{2,25}\\right)\\mathrm{d}x$$
$$= 2\\pi \\left[0,96x - \\frac{x^3}{6,75}\\right]_0^{1,5\\sqrt{0,96}} = 2\\pi \\cdot (0,96)^{3/2} \\approx 5,90999 \\approx 5,91\\text{ cm}^3.$$`
          },
          {
            id: 't26-sa4', number: 4, label: 'Câu 4 (Phần III — Có hình vẽ)', points: 0.5, type: 'short_answer',
            figureSvg: SVG_T26_P3_Q4_DODECAGON,
            figureCaption: 'Đa giác đều 12 cạnh A₁A₂…A₁₂ chia thành 3 hình vuông rời nhau',
            prompt: 'Khung trang trí hình đa giác đều $12$ cạnh $A_1A_2\\dots A_{12}$. Bạn Dũng lắp ngẫu nhiên $4$ bóng đèn đỏ và $8$ bóng đèn xanh vào $12$ đỉnh. Gọi $P$ là xác suất để mỗi hình vuông tạo từ 4 đỉnh đa giác đều có ít nhất 1 bóng đèn đỏ. Tính $3190P$.',
            answer: '1856',
            acceptedAnswers: ['1856'],
            solution: `**Đáp án: \`1856\`**
- Chọn 4 vị trí đặt 4 bóng đỏ trong 12 đỉnh: $n(\\Omega) = C_{12}^4 = 495$.
- 12 đỉnh của đa giác đều chia thành đúng **3 hình vuông rời nhau**:
  - $H_1 = A_1A_4A_7A_{10}$, $H_2 = A_2A_5A_8A_{11}$, $H_3 = A_3A_6A_9A_{12}$.
- Có $4$ bóng đỏ chia vào $3$ hình vuông sao cho mỗi hình vuông có ít nhất 1 bóng đỏ $\\Rightarrow$ bộ số lượng bóng đỏ ở 3 hình vuông là hoán vị của $(2; 1; 1)$:
  - Chọn 1 hình vuông nhận 2 bóng đỏ: $C_3^1 = 3$ cách.
  - Chọn 2 trong 4 đỉnh của hình vuông đó: $C_4^2 = 6$ cách.
  - Chọn 1 trong 4 đỉnh ở mỗi 2 hình vuông còn lại: $4 \\times 4 = 16$ cách.
- Số kết quả thuận lợi: $n(A) = 3 \\cdot 6 \\cdot 16 = 288$.
- Xác suất $P = \\frac{288}{495} = \\frac{32}{55} \\Rightarrow 3190P = 3190 \\cdot \\frac{32}{55} = 58 \\cdot 32 = 1856$.`
          },
          {
            id: 't26-sa5', number: 5, label: 'Câu 5 (Phần III)', points: 0.5, type: 'short_answer',
            prompt: 'Một nông trại cung cấp 3 loại rau quả cho siêu thị A với đơn giá không đổi theo bảng số liệu 4 ngày dưới đây. Tính tổng số tiền nông trại thu được vào ngày Thứ Bảy (nghìn đồng).',
            tableData: {
              headers: ['Ngày', 'Rau muống (kg)', 'Bí xanh (kg)', 'Cà chua (kg)', 'Tổng tiền (nghìn đ)'],
              rows: [
                ['Thứ Tư', '19', '14', '10', '600'],
                ['Thứ Năm', '20', '12', '8', '540'],
                ['Thứ Sáu', '25', '12', '7', '570'],
                ['Thứ Bảy', '50', '25', '20', '?']
              ]
            },
            answer: '1275',
            acceptedAnswers: ['1275'],
            solution: `**Đáp án: \`1275\`**
- Gọi đơn giá (nghìn đồng/kg) của rau muống, bí xanh, cà chua lần lượt là $x, y, z$. Ta có hệ phương trình:
$$\\begin{cases} 19x + 14y + 10z = 600 \\\\ 20x + 12y + 8z = 540 \\\\ 25x + 12y + 7z = 570 \\end{cases} \\Leftrightarrow \\begin{cases} x = 10 \\\\ y = 15 \\\\ z = 20 \\end{cases}$$
- Tổng số tiền ngày Thứ Bảy:
$$50 \\cdot 10 + 25 \\cdot 15 + 20 \\cdot 20 = 500 + 375 + 400 = 1275\\text{ (nghìn đồng)}.$$`
          },
          {
            id: 't26-sa6', number: 6, label: 'Câu 6 (Phần III)', points: 0.5, type: 'short_answer',
            prompt: 'Một công ty nông sản chế biến $x$ tấn nguyên liệu mỗi tháng ($1 \\le x \\le 200$) với chi phí $C(x) = 0,001x^3 + 30x + 10$ (triệu đồng) và doanh thu $R(x) = 60x$ (triệu đồng). Hỏi lợi nhuận lớn nhất công ty đạt được trong một tháng là bao nhiêu triệu đồng?',
            answer: '1990',
            acceptedAnswers: ['1990'],
            solution: `**Đáp án: \`1990\`**
- Hàm lợi nhuận trên $[1; 200]$:
$$P(x) = R(x) - C(x) = -0,001x^3 + 30x - 10.$$
- Đạo hàm:
$$P'(x) = -0,003x^2 + 30 = 0 \\Leftrightarrow x^2 = 10000 \\Leftrightarrow x = 100 \\in [1; 200].$$
- So sánh giá trị tại các điểm biên và điểm dừng:
  - $P(1) = 19,999$
  - $P(100) = -0,001(100)^3 + 30(100) - 10 = -1000 + 3000 - 10 = 1990$
  - $P(200) = -8000 + 6000 - 10 = -2010$.
- Vậy lợi nhuận lớn nhất là **$1990$** triệu đồng.`
          }
        ]
      }
    ]
  }
];
