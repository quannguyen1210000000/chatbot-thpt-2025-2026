// Dữ liệu Đề thi Chính thức & Lời giải chi tiết môn NGỮ VĂN THPT Quốc gia 2025 – 2026 (CT GDPT 2018)

const VAN_2025_MINDMAP_SVG = `<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <defs>
    <linearGradient id="v25bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fdf8f3"/><stop offset="100%" stop-color="#f5ebe0"/>
    </linearGradient>
    <filter id="v25sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#8c5a3c" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="680" height="310" rx="10" fill="url(#v25bg)" stroke="#d6bfa8" stroke-width="1.5"/>
  <text x="340" y="28" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#6b2d1b">SƠ ĐỒ CẤU TRÚC ĐỀ THI NGỮ VĂN THPT QUỐC GIA 2025</text>
  <line x1="120" y1="38" x2="560" y2="38" stroke="#c89f7b" stroke-width="1"/>
  <!-- Center Node -->
  <rect x="235" y="116" width="210" height="72" rx="10" fill="#8b2635" filter="url(#v25sh)"/>
  <text x="340" y="142" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#fff">NHỮNG VÙNG TRỜI</text>
  <text x="340" y="159" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#fff">KHÁC NHAU</text>
  <text x="340" y="177" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#fde2e4">Nguyễn Minh Châu (Lê &amp; Sơn)</text>
  <!-- Connectors -->
  <path d="M235 142 C195 142, 195 92, 168 92" fill="none" stroke="#8b2635" stroke-width="2"/>
  <path d="M235 164 C195 164, 195 224, 168 224" fill="none" stroke="#2d6a4f" stroke-width="2"/>
  <path d="M445 152 C480 152, 480 152, 505 152" fill="none" stroke="#1d4e89" stroke-width="2"/>
  <!-- Left Top: Doc hieu -->
  <rect x="18" y="54" width="150" height="82" rx="8" fill="#fff" stroke="#8b2635" stroke-width="1.5" filter="url(#v25sh)"/>
  <text x="93" y="74" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#8b2635">I. ĐỌC HIỂU (4,0đ)</text>
  <text x="93" y="92" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#333">• Ngôi kể thứ 3</text>
  <text x="93" y="106" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#333">• Sông Lam &amp; Sông Hồng</text>
  <text x="93" y="120" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#333">• So sánh "gốc cây"</text>
  <!-- Left Bottom: NLVH -->
  <rect x="18" y="176" width="150" height="96" rx="8" fill="#fff" stroke="#2d6a4f" stroke-width="1.5" filter="url(#v25sh)"/>
  <text x="93" y="196" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2d6a4f">II.1. NLVH (2,0đ)</text>
  <text x="93" y="213" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1b4332">Đoạn ~200 chữ</text>
  <text x="93" y="229" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">Tình cảm Lê dành cho Sơn:</text>
  <text x="93" y="244" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">Tin tưởng • Gắn bó</text>
  <text x="93" y="259" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">Thấu hiểu sâu sắc</text>
  <!-- Right: NLXH -->
  <rect x="505" y="70" width="158" height="175" rx="8" fill="#fff" stroke="#1d4e89" stroke-width="1.5" filter="url(#v25sh)"/>
  <text x="584" y="91" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4e89">II.2. NLXH (4,0đ)</text>
  <text x="584" y="108" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0f2c59">Bài văn ~600 chữ</text>
  <text x="584" y="128" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-style="italic" fill="#1d4e89">"Vùng trời quê hương nào</text>
  <text x="584" y="142" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-style="italic" fill="#1d4e89">cũng là bầu trời Tổ quốc"</text>
  <line x1="520" y1="152" x2="648" y2="152" stroke="#dce6f2" stroke-width="1"/>
  <text x="584" y="168" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">1. Giải thích biểu tượng</text>
  <text x="584" y="184" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">2. Gắn bối cảnh đổi mới</text>
  <text x="584" y="200" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">3. Phản biện cục bộ</text>
  <text x="584" y="216" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">4. Hành động thế hệ trẻ</text>
  <text x="584" y="232" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#333">→ Yêu quê hương &amp; Tổ quốc</text>
  <!-- Footer note -->
  <text x="340" y="294" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7c5c45">Năm đầu tiên thi theo Chương trình GDPT 2018 — 100% ngữ liệu ngoài sách giáo khoa</text>
</svg>`;

const VAN_2026_MINDMAP_SVG = `<svg viewBox="0 0 680 315" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <defs>
    <linearGradient id="v26bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0f7ff"/><stop offset="100%" stop-color="#e6f2ec"/>
    </linearGradient>
    <filter id="v26sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#1e3a5f" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="680" height="315" rx="10" fill="url(#v26bg)" stroke="#b8cfe5" stroke-width="1.5"/>
  <text x="340" y="28" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#12355b">SƠ ĐỒ CẤU TRÚC &amp; RUBRIC ĐỀ NGỮ VĂN THPT 2026</text>
  <line x1="115" y1="38" x2="565" y2="38" stroke="#90b4d8" stroke-width="1"/>
  <!-- Left Card: Doc hieu + NLXH -->
  <rect x="20" y="54" width="305" height="225" rx="9" fill="#fff" stroke="#1d4ed8" stroke-width="1.5" filter="url(#v26sh)"/>
  <rect x="20" y="54" width="305" height="32" rx="9" fill="#1d4ed8"/>
  <text x="172" y="75" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#fff">MẠCH 1: TRI THỨC &amp; CÔNG NGHỆ (6,0đ)</text>
  <text x="34" y="106" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">I. Đọc hiểu (4,0đ) — "Code và cát" (Phan Tuấn)</text>
  <text x="40" y="124" font-family="sans-serif" font-size="10" fill="#334155">• Máy in Gutenberg (1440) → nhân bản tri thức</text>
  <text x="40" y="140" font-family="sans-serif" font-size="10" fill="#334155">• Đối sánh Phương Tây (hưng thịnh) vs Ottoman (trì trệ)</text>
  <text x="40" y="156" font-family="sans-serif" font-size="10" fill="#334155">• Liên hệ AI tạo "sự cộng hưởng trí tuệ"</text>
  <line x1="34" y1="168" x2="310" y2="168" stroke="#e2e8f0" stroke-width="1"/>
  <text x="34" y="187" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f766e">II.1. NLXH (~200 chữ, 2,0đ)</text>
  <text x="40" y="205" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#115e59">"Làm thế nào để có những Steve Jobs Việt Nam?"</text>
  <text x="40" y="223" font-family="sans-serif" font-size="9.8" fill="#334155">① Nhận thức &amp; Khát vọng đột phá (0,5đ)</text>
  <text x="40" y="239" font-family="sans-serif" font-size="9.8" fill="#334155">② Hành động: tự học, năng lực số, thực nghiệm (0,5đ)</text>
  <text x="40" y="255" font-family="sans-serif" font-size="9.8" fill="#334155">③ Hệ sinh thái giáo dục &amp; khởi nghiệp (0,5đ)</text>
  <text x="40" y="270" font-family="sans-serif" font-size="9.2" fill="#64748b">+ Hình thức, chính tả, dẫn chứng (0,5đ)</text>

  <!-- Right Card: NLVH -->
  <rect x="355" y="54" width="305" height="225" rx="9" fill="#fff" stroke="#b45309" stroke-width="1.5" filter="url(#v26sh)"/>
  <rect x="355" y="54" width="305" height="32" rx="9" fill="#b45309"/>
  <text x="507" y="75" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#fff">MẠCH 2: NGHỊ LUẬN VĂN HỌC (4,0đ)</text>
  <text x="369" y="106" font-family="sans-serif" font-size="11" font-weight="bold" fill="#92400e">II.2. Bài văn ~600 chữ — "Những chiếc lá"</text>
  <text x="369" y="122" font-family="sans-serif" font-size="10" font-style="italic" fill="#78350f">Thơ văn xuôi — Nguyễn Đình Thi</text>
  <rect x="369" y="132" width="277" height="58" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="378" y="149" font-family="sans-serif" font-size="9.8" font-weight="bold" fill="#92400e">Hành trình cống hiến 4 mùa → Ngọn lửa bếp:</text>
  <text x="378" y="165" font-family="sans-serif" font-size="9.5" fill="#451a03">Xuân (đón chim) → Hạ (che mát) → Thu (thắp vàng)</text>
  <text x="378" y="180" font-family="sans-serif" font-size="9.5" fill="#451a03">Đông (rụng khô) → Chú bé quét lá → Lửa ấm, khói thơm!</text>
  <text x="369" y="209" font-family="sans-serif" font-size="10" font-weight="bold" fill="#92400e">Đặc sắc nghệ thuật &amp; Chấm Rubric:</text>
  <text x="375" y="225" font-family="sans-serif" font-size="9.6" fill="#334155">• Thể thơ văn xuôi giàu nhạc điệu &amp; tự sự</text>
  <text x="375" y="241" font-family="sans-serif" font-size="9.6" fill="#334155">• Nhân hóa ("chúng ta", "reo phù phù, nhảy nhót")</text>
  <text x="375" y="257" font-family="sans-serif" font-size="9.6" fill="#334155">• Từ láy giàu hình thanh: lao xao, quăn queo, lụi hụi...</text>
  <text x="375" y="272" font-family="sans-serif" font-size="9.2" fill="#dc2626">! Quy định mới: 6–8 lỗi (-0,5đ), 9–12 (-1,0đ), &gt;12 (max 2đ)</text>

  <text x="340" y="300" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#334155">Lần đầu tiên Bộ GD&amp;ĐT áp dụng thang Rubric kết hợp đáp án mở toàn quốc (Thi ngày 11/6/2026)</text>
</svg>`;

export const VAN_EXAMS = [
  {
    id: 'van-2025',
    subject: 'van',
    subjectName: 'Ngữ văn',
    year: 2025,
    code: 'CHÍNH THỨC',
    examDate: '26/06/2025',
    durationMinutes: 120,
    totalPages: 2,
    curriculum: 'Chương trình GDPT 2018',
    title: 'Đề thi Chính thức THPT Quốc gia 2025 – Môn Ngữ văn',
    subtitle: 'Ngữ liệu: "Những vùng trời khác nhau" (Nguyễn Minh Châu) • NLXH: "Vùng trời quê hương nào cũng là bầu trời Tổ quốc"',
    sourceNote: 'Nội dung nguyên văn đề thi chính thức kỳ thi Tốt nghiệp THPT năm 2025 (Bộ GD&ĐT, CT 2018) kèm Hướng dẫn chấm chính thức.',
    overviewDiagramSvg: VAN_2025_MINDMAP_SVG,
    passages: [
      {
        id: 'van-2025-doc-hieu',
        sectionIndex: 0,
        title: 'NHỮNG VÙNG TRỜI KHÁC NHAU (Nguyễn Minh Châu)',
        intro: '[Tóm tắt bối cảnh: Lê và Sơn là pháo thủ trong thời kì chống Mỹ cứu nước. Lần đầu gặp gỡ, Lê không có thiện cảm với Sơn – một công tử Hà Nội trắng trẻo. Sau ba năm, những ấn tượng đầu tiên về Sơn đã thay đổi. Lê và Sơn trở thành đôi bạn thân. Họ cùng về Nghệ An đóng quân cạnh làng của Lê. Trong một trận chiến đấu, Sơn bị thương nặng phải vào Quân y viện. Khi Sơn trở lại đơn vị, anh được phân công tiếp tục ở lại Nghệ An, còn Lê được điều động ra Hà Nội. Phần văn bản sau kể về cảnh hai người bạn chia tay để chuyển đến chiến đấu ở những vùng trời khác nhau.]',
        paragraphs: [
          'Một đêm, Lê và Sơn đứng bên nhau rất lâu trên cái gò đất xung quanh ì ầm tiếng sấm và tiếng nước lũ đổ về. Trước mặt hai người chỉ huy, những pháo thủ của đại đội pháo cũ gặp nhau trên mảnh đất miền Tây Quảng Bình đang từ biệt nhau. Đại đội pháo của họ như một gốc cây đã lớn, nhựa cây ứ đầy tỏa ra thành hai nhánh. Đại đội của Lê đã dàn xe pháo sẵn sàng trên mặt đê theo đội hình hành quân. Lê ngửng lên ngắm một lần cuối vùng trời quê hương mình, nói với Sơn:',
          '– Mấy hôm nay ngày nào chúng cũng cho máy bay trinh sát...',
          '– Cậu cứ yên tâm. Chúng mình sẽ bảo vệ cái đập nước và vùng trời quê hương của cậu bằng mọi giá...',
          '– Tớ rất tin... Tớ rất tin cậu!',
          'Sau ba năm sống với nhau từ ngày hai người còn ngồi trên hai chiếc ghế sắt của một khẩu 37 cũ kỹ, lần này Lê và Sơn mỗi người nhận một nhiệm vụ. Họ chia nhau tấm giát nằm, vài tấm áo sặc mùi thuốc đạn và chia nhau bầu trời Tổ quốc trên đầu. Tận trong những ý nghĩ sâu kín nhất của Lê, anh đã coi Sơn như một người bạn chí thân thiết nhất trong đời lính – “Đi nhé!”. Họ bắt tay nhau, từ biệt nhau chỉ có hai tiếng ấy. Lê bắt đầu một cuộc hành quân dài. Những thùng xe chất đầy đồ đạc. Bên những nòng pháo chênh chếch chĩa lên trời lại bày ra trước mắt thiên hạ cả cuộc sống bình thường của con nhà lính. Hãy nhìn những người chiến sĩ cao xạ ngồi ngất ngưởng hai bên thành xe; có một trăm người lính thì có một trăm cuộc đời và vùng trời quê khác nhau. Họ đi qua cầu Bùng, cầu Hổ, Hàm Rồng và Nam Định, Phủ Lý, để lại phía sau rất xa những đèo Ngang, Quán Hàu, Bãi Hà... Những vùng trời họ đã để lại một nửa tâm hồn ở đấy.',
          '[...] Thế là hôm nay Lê đã đứng dưới bầu trời Hà Nội, cạnh những người đồng đội mới và cũ. Trời gần sáng. Sau lưng Lê, Thủ đô đầy tiếng động như một cái tổ ong vừa thức giấc. Lê tựa lưng vào vách ụ pháo và nhớ lại giấc mơ vừa qua: Phải rồi, Sơn có ra ngoài này đâu? Sơn đang chiến đấu trong vùng trời quê hương của Lê. Ngày nào hai người mới từ biệt nhau trên gò đất trận địa của đại đội Sơn, những ụ pháo ở đấy đắp bằng phù sa sông Lam vàng tươi như nghệ, giữa một bãi sông trồng toàn lạc... Đất phù sa sông Hồng truyền sang người Lê một cảm giác mát lạnh – “Như thể là mình đã đứng ở đây” – Lê chợt nghĩ một cách thú vị – bên cạnh Hà Nội, cái thành phố Thủ đô mà Sơn từng thân thuộc từng gốc cây, từng mảnh tường và cả từng sắc mây trên nóc phố.'
        ],
        citation: '(Nguyễn Minh Châu, Tuyển tập truyện ngắn hay nhất của Nguyễn Minh Châu, NXB Văn học, 2022, tr.33–35)'
      }
    ],
    sections: [
      {
        id: 'part1',
        title: 'I. ĐỌC HIỂU (4,0 điểm)',
        instruction: 'Đọc văn bản sau và thực hiện các yêu cầu từ câu 1 đến câu 5:',
        type: 'essay',
        passageId: 'van-2025-doc-hieu',
        questions: [
          {
            id: 'v25-q1',
            number: 1,
            label: 'Câu 1 (0,5 điểm)',
            points: 0.5,
            type: 'essay',
            prompt: 'Xác định ngôi kể được sử dụng trong văn bản.',
            answerText: 'Ngôi kể thứ ba (người kể chuyện toàn tri).',
            solution: `**Đáp án chính thức (0,5 điểm):**
- Ngôi kể được sử dụng trong văn bản là **ngôi kể thứ ba** (người kể chuyện giấu mình, gọi tên các nhân vật là *Lê, Sơn, họ* và thấu hiểu cả thế giới nội tâm sâu kín của nhân vật Lê).

**Mẹo tránh mất điểm:**
- Chỉ cần nêu chính xác "Ngôi kể thứ ba". Không nhầm với ngôi thứ nhất dù trong văn bản có trích dẫn lời đối thoại/độc thoại nội tâm ("Tớ rất tin cậu!", "Như thể là mình đã đứng ở đây").`
          },
          {
            id: 'v25-q2',
            number: 2,
            label: 'Câu 2 (0,5 điểm)',
            points: 0.5,
            type: 'essay',
            prompt: 'Trong văn bản, quê hương của Lê và quê hương của Sơn gắn với hai dòng sông nào?',
            answerText: 'Quê hương của Lê gắn với sông Lam; quê hương của Sơn gắn với sông Hồng.',
            solution: `**Đáp án chính thức (0,5 điểm):**
- Quê hương của **Lê** (Nghệ An) gắn với **sông Lam** *(chi tiết: "những ụ pháo ở đấy đắp bằng phù sa sông Lam vàng tươi như nghệ")*.
- Quê hương của **Sơn** (Hà Nội) gắn với **sông Hồng** *(chi tiết: "Đất phù sa sông Hồng truyền sang người Lê một cảm giác mát lạnh... bên cạnh Hà Nội")*.

*(Nêu đúng mỗi dòng sông gắn đúng nhân vật được 0,25 điểm).*`
          },
          {
            id: 'v25-q3',
            number: 3,
            label: 'Câu 3 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Phân tích tác dụng của biện pháp tu từ so sánh trong câu văn sau: “Đại đội pháo của họ như một gốc cây đã lớn, nhựa cây ứ đầy tỏa ra thành hai nhánh.”',
            answerText: 'So sánh "Đại đội pháo của họ" với "một gốc cây đã lớn, nhựa cây ứ đầy tỏa ra thành hai nhánh". Khẳng định sức sống trưởng thành mạnh mẽ và sự gắn kết chung cội nguồn dù chia tách đi hai mặt trận.',
            solution: `**Hướng dẫn giải chi tiết (1,0 điểm):**

1. **Chỉ ra biện pháp tu từ (0,25 điểm):**
   - Biện pháp **so sánh**: so sánh *"Đại đội pháo của họ"* (vế A) với *"một gốc cây đã lớn, nhựa cây ứ đầy tỏa ra thành hai nhánh"* (vế B) qua từ so sánh *"như"*.

2. **Tác dụng về nghệ thuật (0,25 điểm):**
   - Giúp câu văn trở nên sinh động, giàu hình ảnh, giàu sức biểu cảm và gợi liên tưởng cụ thể, trực quan.

3. **Tác dụng về nội dung (0,5 điểm):**
   - **Khẳng định sự lớn mạnh, trưởng thành vững chãi:** Hình ảnh *"gốc cây đã lớn, nhựa cây ứ đầy"* nhấn mạnh sức sống dồi dào, lực lượng hùng hậu và bản lĩnh chiến đấu chín muồi của đơn vị pháo cao xạ sau nhiều năm rèn luyện, chiến đấu.
   - **Ca ngợi tình đồng đội keo sơn, chung một gốc rễ:** Hình ảnh *"tỏa ra thành hai nhánh"* biểu tượng sâu sắc cho khoảnh khắc đơn vị tách làm hai để nhận nhiệm vụ ở hai vùng trời khác nhau (Lê ra Hà Nội, Sơn ở lại Nghệ An), nhưng vẫn luôn gắn bó máu thịt, chung một cội nguồn và lý tưởng bảo vệ Tổ quốc.`
          },
          {
            id: 'v25-q4',
            number: 4,
            label: 'Câu 4 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Nêu vai trò của chi tiết “Họ chia nhau tấm giát nằm, vài tấm áo sặc mùi thuốc đạn và chia nhau bầu trời Tổ quốc trên đầu” trong việc thể hiện nội dung văn bản.',
            answerText: 'Khắc họa tình đồng đội keo sơn đồng cam cộng khổ trong đời thường và nâng tầm thành lý tưởng, trách nhiệm thiêng liêng cùng bảo vệ bầu trời Tổ quốc.',
            solution: `**Hướng dẫn giải chi tiết (1,0 điểm):**

Chi tiết kết hợp hài hòa giữa hình ảnh **hiện thực đời thường** (*tấm giát nằm, vài tấm áo sặc mùi thuốc đạn*) và hình ảnh **mang tầm vóc sử thi, lãng mạn** (*bầu trời Tổ quốc trên đầu*), giữ hai vai trò nổi bật:

1. **Thể hiện vẻ đẹp tình đồng chí, đồng đội gắn bó máu thịt (0,5 điểm):**
   - Khắc họa sự đồng cam cộng khổ, sẻ chia chân thành từ những vật dụng bình dị, thiếu thốn nhất giữa chiến tranh khốc liệt. Tình cảm giữa Lê và Sơn không cần lời hoa mỹ mà kết tinh từ gian khổ và sự gắn bó suốt ba năm đời lính.

2. **Nâng tầm chủ đề tư tưởng của văn bản (0,5 điểm):**
   - Mở rộng không gian từ tình bạn cá nhân lên lý tưởng cộng đồng và trách nhiệm thiêng liêng với đất nước: dù mỗi người đứng ở một trận địa khác nhau (Sơn giữ vùng trời Nghệ An, Lê giữ vùng trời Hà Nội), họ vẫn đang cùng nhau *"chia nhau bầu trời Tổ quốc"* – chung một sứ mệnh bảo vệ non sông thống nhất.`
          },
          {
            id: 'v25-q5',
            number: 5,
            label: 'Câu 5 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Hai ngữ liệu sau đây có sự tương đồng nào về ý nghĩa?\n– Họ đi qua cầu Bùng, cầu Hổ, Hàm Rồng và Nam Định, Phủ Lý, để lại phía sau rất xa những đèo Ngang, Quán Hàu, Bãi Hà... Những vùng trời họ đã để lại một nửa tâm hồn ở đấy. (Trích Những vùng trời khác nhau – Nguyễn Minh Châu)\n– Khi ta ở, chỉ là nơi đất ở / Khi ta đi, đất đã hóa tâm hồn! (Trích Tiếng hát con tàu – Chế Lan Viên)',
            answerText: 'Cùng khẳng định sự gắn bó sâu nặng giữa con người với những miền đất từng sống, chiến đấu và đi qua; nơi địa lý bình thường chuyển hóa thành một phần máu thịt, ký ức, tâm hồn.',
            solution: `**Hướng dẫn giải chi tiết (1,0 điểm — theo hướng mở của Bộ GD&ĐT):**

Hai ngữ liệu của Nguyễn Minh Châu và Chế Lan Viên gặp nhau ở những tầng ý nghĩa sâu sắc sau:

1. **Tình cảm gắn bó thiết tha với những vùng đất đã sống và đi qua (0,4 điểm):**
   - Cả hai đều nhấn mạnh mối dây tình cảm sâu nặng giữa con người (những người lính, những con người đi xây dựng/chiến đấu) với từng miền đất cụ thể của Tổ quốc.

2. **Sự chuyển hóa kỳ diệu từ không gian địa lý thành không gian tâm hồn (0,4 điểm):**
   - Khi con người sống hết mình, trải nghiệm, yêu thương và cống hiến ở một nơi nào đó, mảnh đất ấy không còn là không gian vật lý vô tri nữa mà trở thành ký ức, máu thịt — *"để lại một nửa tâm hồn ở đấy"* (Nguyễn Minh Châu) cũng chính là *"đất đã hóa tâm hồn"* (Chế Lan Viên).

3. **Ý nghĩa bồi đắp tình yêu quê hương, đất nước (0,2 điểm):**
   - Gợi nhắc lòng biết ơn, sự trân trọng ân tình với mọi miền quê trên dải đất hình chữ S.`
          }
        ]
      },
      {
        id: 'part2',
        title: 'II. VIẾT (6,0 điểm)',
        instruction: 'Thực hiện yêu cầu của Câu 1 và Câu 2:',
        type: 'essay',
        questions: [
          {
            id: 'v25-q6',
            number: 6,
            label: 'Câu 1 – Nghị luận văn học (2,0 điểm)',
            points: 2.0,
            type: 'essay',
            prompt: 'Anh/chị hãy viết một đoạn văn nghị luận (khoảng 200 chữ) phân tích tình cảm của nhân vật Lê dành cho Sơn trong văn bản ở phần Đọc hiểu.',
            answerText: 'Đoạn văn ~200 chữ phân tích tình cảm Lê dành cho Sơn: sự tin tưởng tuyệt đối, tình bạn chí thân sâu nặng qua chia sẻ gian khổ, sự thấu hiểu tinh tế khi đứng dưới bầu trời Hà Nội.',
            solution: `**1. Dàn ý chuẩn theo Hướng dẫn chấm Bộ GD&ĐT (2,0 điểm):**
- **Hình thức & Mở đoạn (0,5đ):** Đúng 1 đoạn văn (~200 chữ), giới thiệu tác phẩm *Những vùng trời khác nhau* (Nguyễn Minh Châu) và tình cảm đồng đội sâu nặng của Lê dành cho Sơn.
- **Triển khai phân tích (1,25đ):**
  - *Sự tin tưởng tuyệt đối:* Gửi gắm cả vùng trời quê hương Nghệ An cho người bạn bằng lời khẳng định chân thành, lặp lại đầy xúc động: *“Tớ rất tin... Tớ rất tin cậu!”*.
  - *Tình bạn chí thân, gắn bó keo sơn:* Vượt qua ấn tượng ban đầu xa cách, ba năm gắn bó từ khẩu pháo 37 cũ kỹ, *"chia nhau tấm giát nằm, vài tấm áo sặc mùi thuốc đạn"* khiến Lê xem Sơn là người bạn chí thân thiết nhất đời lính. Phút chia tay giản dị mà nén chặt cảm xúc (*“Đi nhé!”*, cái bắt tay ngắn gọn).
  - *Sự thấu hiểu, nỗi nhớ tinh tế:* Khi ra chiến đấu dưới bầu trời Hà Nội, Lê vẫn nhớ Sơn trong giấc mơ, cảm nhận phù sa sông Hồng mát lạnh và thấy như mình đang thay bạn đứng giữ từng gốc cây, mảnh tường, sắc mây Thủ đô.
  - *Nghệ thuật:* Ngòi bút miêu tả tâm lý tinh tế, giọng kể trầm ấm, chi tiết chọn lọc giàu sức gợi.
- **Sáng tạo & diễn đạt (0,25đ):** Mạch lạc, giàu cảm xúc.

---

**2. Đoạn văn mẫu tham khảo (~210 chữ):**
> Trong đoạn trích *Những vùng trời khác nhau* của Nguyễn Minh Châu, tình cảm nhân vật Lê dành cho Sơn hiện lên như biểu tượng đẹp đẽ, sâu lắng của tình đồng đội thời chiến. Từ những e dè ban đầu với chàng công tử Hà Nội, ba năm kề vai sát cánh bên khẩu pháo 37 cũ kỹ, cùng *“chia nhau tấm giát nằm, vài tấm áo sặc mùi thuốc đạn”* đã khiến Lê coi Sơn là *“người bạn chí thân thiết nhất trong đời lính”*. Tình cảm ấy trước hết kết tinh ở niềm tin tưởng tuyệt đối. Trong đêm chia tay trên gò đất, khi phải rời xa quê nhà, Lê gửi gắm cả vùng trời Nghệ An cho bạn bằng lời nói ngắn gọn mà nặng trĩu ân tình: *“Tớ rất tin... Tớ rất tin cậu!”*. Giây phút biệt ly của hai người lính không ồn ào bi lụy mà lắng sâu trong cái bắt tay và hai tiếng *“Đi nhé!”* nén chặt xúc động. Đặc biệt, tình cảm của Lê còn tỏa sáng ở sự nhớ thương và thấu hiểu tinh tế khi đã ra tới trận địa Thủ đô. Tựa lưng vào vách ụ pháo giữa phù sa sông Hồng mát lạnh, Lê nhớ Sơn từ trong giấc mơ, cảm thấy như mình đang thay bạn gìn giữ *“từng gốc cây, từng mảnh tường và cả từng sắc mây trên nóc phố”*. Bằng nghệ thuật khắc họa nội tâm giàu chất thơ, Nguyễn Minh Châu đã nâng tình bạn riêng tư của Lê dành cho Sơn thành nhịp cầu nối liền hai miền quê và chung một bầu trời Tổ quốc.`
          },
          {
            id: 'v25-q7',
            number: 7,
            label: 'Câu 2 – Nghị luận xã hội (4,0 điểm)',
            points: 4.0,
            type: 'essay',
            prompt: 'Từ kết quả đọc hiểu văn bản Những vùng trời khác nhau và những hiểu biết về bối cảnh đất nước đang có nhiều thay đổi lớn lao, anh/chị hãy viết một bài văn nghị luận (khoảng 600 chữ) với chủ đề: Vùng trời quê hương nào cũng là bầu trời Tổ quốc.',
            answerText: 'Bài văn ~600 chữ bàn luận chủ đề "Vùng trời quê hương nào cũng là bầu trời Tổ quốc" gắn kết ngữ liệu Nguyễn Minh Châu và bối cảnh đất nước đang có nhiều đổi thay lớn lao.',
            solution: `**1. Bố cục & Tiêu chí chấm Bộ GD&ĐT (4,0 điểm):**
- **Cấu trúc & Xác định vấn đề (1,0đ):** Đủ Mở – Thân – Kết (~600 chữ), xác định đúng mối quan hệ hữu cơ giữa quê hương riêng và Tổ quốc chung trong bối cảnh đất nước đổi mới mạnh mẽ.
- **Triển khai luận điểm (2,5đ):**
  1. **Giải thích:** *"Vùng trời quê hương"* là không gian gắn bó thân thuộc của riêng mỗi cá nhân (nơi sinh ra, lớn lên, lưu giữ cội nguồn). *"Bầu trời Tổ quốc"* là không gian chung thiêng liêng của cả dân tộc. Mọi vùng quê dù khác biệt tên gọi, địa lý đều hòa chung trong một bầu trời Tổ quốc thống nhất.
  2. **Bàn luận từ chiều sâu lịch sử & văn bản:** Trong chiến tranh, Lê (Nghệ An – sông Lam) ra bảo vệ bầu trời Hà Nội của Sơn, còn Sơn ở lại bảo vệ bầu trời quê hương Lê. Tình yêu quê nhà đã nâng bước họ bảo vệ mọi miền đất nước.
  3. **Bàn luận trong bối cảnh đất nước đổi thay lớn lao hôm nay:** Đất nước đang bước vào kỷ nguyên chuyển mình mạnh mẽ: sắp xếp lại không gian hành chính – phát triển, đẩy mạnh liên kết vùng, chuyển dịch lao động – học tập và hội nhập quốc tế. Biên giới địa lý nhỏ hẹp dần mở rộng; dù địa danh hành chính có đổi thay hay con người rời quê hương đi lập nghiệp ở vùng đất mới, tất cả vẫn chung một mái nhà Việt Nam.
  4. **Phản biện & Mở rộng:** Phê phán tư duy cục bộ địa phương, kỳ thị vùng miền, bảo thủ khép kín hoặc thái độ thờ ơ trước sự phát triển chung của quốc gia.
  5. **Bài học nhận thức & hành động cho thế hệ trẻ:** Trân trọng bản sắc quê hương mình, đồng thời mở rộng trái tim đón nhận các vùng đất khác; sẵn sàng học tập, sáng tạo và dấn thân cống hiến ở bất cứ đâu Tổ quốc cần.
- **Sáng tạo (0,5đ):** Lập luận sắc sảo, dẫn chứng thời sự thuyết phục, cảm xúc chân thành.

---

**2. Bài văn mẫu tham khảo (~620 chữ):**
> Trong dòng chảy bất tận của lịch sử dân tộc, mỗi con người Việt Nam đều mang trong tim một miền ký ức riêng mang tên quê hương. Thế nhưng, khi đặt mình vào không gian rộng lớn của non sông, ta nhận ra một chân lý giản dị mà thiêng liêng: *“Vùng trời quê hương nào cũng là bầu trời Tổ quốc”*. Khơi nguồn từ truyện ngắn *Những vùng trời khác nhau* của Nguyễn Minh Châu và soi chiếu vào bối cảnh đất nước đang chuyển mình mạnh mẽ hôm nay, thông điệp ấy càng ngân vang sâu sắc hơn bao giờ hết.
>
> *“Vùng trời quê hương”* là khoảng trời gắn với tuổi thơ, gia đình, dòng sông, nếp nhà – nơi nuôi dưỡng bản sắc riêng của từng cá nhân. Còn *“bầu trời Tổ quốc”* là không gian chung rộng lớn, biểu tượng cho chủ quyền, văn hóa và vận mệnh thống nhất của cả dân tộc. Khẳng định vùng trời quê hương nào cũng là bầu trời Tổ quốc là khẳng định sự hòa quyện máu thịt giữa cái riêng và cái chung: mọi miền đất trên dải đất hình chữ S, dù khác biệt địa hình hay phong tục, đều bình đẳng và gắn kết trong một chỉnh thể không thể tách rời.
>
> Chân lý ấy trước hết được thử lửa qua những năm tháng bảo vệ đất nước. Trong trang văn Nguyễn Minh Châu, Lê rời phù sa sông Lam ra đứng bên ụ pháo sông Hồng, còn Sơn – chàng trai Hà Nội – lại tình nguyện ở lại bảo vệ mảnh đất Nghệ An quê bạn. Họ *“chia nhau bầu trời Tổ quốc trên đầu”*, bởi trong trái tim người lính, bảo vệ quê hương của đồng đội cũng chính là bảo vệ quê hương mình. Cũng như bao thế hệ thanh niên từng ngã xuống ở Trường Sơn, Quảng Trị hay nơi đảo xa Trường Sa, họ chưa từng phân biệt đâu là đất quê mình, đâu là đất quê người – tất cả đều là máu thịt Tổ quốc.
>
> Bước vào giai đoạn phát triển mới hôm nay, khi đất nước đang thực hiện những cuộc đổi thay lớn lao về tái cấu trúc không gian hành chính, tăng cường liên kết vùng, xây dựng hạ tầng hiện đại và mở rộng giao lưu nhân lực, nhận thức ấy càng có ý nghĩa thời sự sâu sắc. Có thể tên gọi một đơn vị hành chính thay đổi, ranh giới cũ được mở rộng để tạo động lực phát triển mới; hàng triệu người trẻ rời làng quê đến các đô thị, khu công nghiệp, hay ngược lên vùng cao biên giới dạy học, khởi nghiệp. Nếu chỉ nhìn quê hương bằng ranh giới hẹp hòi, ta dễ nảy sinh tâm lý băn khoăn, thậm chí cục bộ địa phương, kỳ thị vùng miền. Ngược lại, khi hiểu rằng mọi vùng trời đều chung một bầu trời Tổ quốc, ta sẽ thấy lòng mình rộng mở: bản sắc văn hóa quê nhà vẫn mãi nằm trong tim, trong khi không gian cống hiến và yêu thương được mở rộng đến mọi miền đất nước.
>
> Tuy nhiên, hòa vào bầu trời chung không có nghĩa là lãng quên cội nguồn riêng. Yêu từng gốc đa, bến nước quê mình chính là mạch nguồn nuôi dưỡng tình yêu đất nước sâu bền nhất. Điều cần phê phán là lối sống thờ ơ với cộng đồng hoặc tư tưởng chia rẽ vùng miền làm suy giảm khối đại đoàn kết toàn dân tộc.
>
> Với thế hệ trẻ hôm nay, sống xứng đáng với thông điệp ấy bắt đầu từ việc giữ gìn vẻ đẹp văn hóa quê hương, đồng thời rèn luyện tri thức, bản lĩnh công dân toàn cầu để sẵn sàng đi bất cứ nơi đâu, làm bất cứ việc gì có ích cho sự phồn vinh của đất nước. Bởi dù đôi chân đặt ở phù sa sông Hồng, sóng nước sông Lam hay mũi Cà Mau cực Nam, ngẩng đầu lên, ta vẫn luôn thấy chung một bầu trời Việt Nam xanh thẳm và tự hào.`
          }
        ]
      }
    ]
  },
  {
    id: 'van-2026',
    subject: 'van',
    subjectName: 'Ngữ văn',
    year: 2026,
    code: 'CHÍNH THỨC',
    examDate: '11/06/2026',
    durationMinutes: 120,
    totalPages: 2,
    curriculum: 'Chương trình GDPT 2018 (Chấm Rubric)',
    title: 'Đề thi Chính thức THPT Quốc gia 2026 – Môn Ngữ văn',
    subtitle: 'Đọc hiểu: "Code và cát" (Phan Tuấn) • NLXH: "Steve Jobs Việt Nam" • NLVH: "Những chiếc lá" (Nguyễn Đình Thi)',
    sourceNote: 'Nội dung nguyên văn đề thi chính thức kỳ thi Tốt nghiệp THPT năm 2026 (Bộ GD&ĐT) kèm Hướng dẫn chấm theo phương pháp Rubric mới.',
    overviewDiagramSvg: VAN_2026_MINDMAP_SVG,
    passages: [
      {
        id: 'van-2026-doc-hieu',
        sectionIndex: 0,
        title: 'CODE VÀ CÁT – Những quyền lực công nghệ xoay chuyển thế giới (Phan Tuấn)',
        paragraphs: [
          '(1) Năm 1440, tại một xưởng cơ khí nhỏ nằm lọt thỏm giữa thành phố Mainz nước Đức, Johannes Gutenberg phát minh ra máy in.',
          '(2) Trước năm 1440, tri thức là một dạng tài sản bị giam cầm. Nó nằm im lìm trong các thư viện, tu viện hay sau những cánh cổng sắt của các lâu đài, được lưu giữ trên những cuốn sách chép tay bằng da cừu mà giá trị của mỗi cuốn có thể đổi ngang một trang trại trù phú. Sự khan hiếm đó không phải là ngẫu nhiên, nó là một trật tự được thiết lập. Khi việc sao chép một văn bản đòi hỏi hàng nghìn giờ lao động thủ công của các tu sĩ, tri thức mặc nhiên trở thành đặc quyền của tầng lớp tinh hoa. Dân chúng không có quyền tiếp cận văn bản gốc, và do đó, họ không có quyền nghi ngờ.',
          '(3) Phát minh của Gutenberg phá vỡ sự độc quyền đó bằng một khái niệm mang tính cách mạng: sự nhân bản công nghiệp của tri thức.',
          '(4) Lần đầu tiên trong lịch sử, tư tưởng của một con người có thể tách rời khỏi thể xác họ và nhân ra hàng ngàn bản sao với chi phí thấp. Sách bắt đầu tràn xuống đường phố. Những ý tưởng, cả vĩ đại lẫn nguy hiểm, bắt đầu thẩm thấu vào đại chúng. William Shakespeare được hậu thế tôn vinh là đại văn hào không chỉ bởi tài năng của ông, mà còn bởi ông sống đúng vào điểm rơi của công nghệ in ấn. Nếu không có những bản in First Folio¹ được xuất bản năm 1623, những vở kịch kinh điển như Macbeth hay Hamlet có lẽ đã tan biến vào hư không ngay sau khi tấm màn nhung của nhà hát Globe khép lại.',
          '(5) Sức mạnh của máy in không chỉ dừng lại ở việc bảo tồn văn hóa, nó trở thành thước đo cho vận mệnh các quốc gia. Một sự phân hóa rõ rệt bắt đầu xuất hiện trên bản đồ thế giới. Những quốc gia phương Tây như Anh, Hà Lan hay Đức, nơi chấp nhận các phiên bản cải tiến sau này của máy in Gutenberg và để chúng vận hành hết công suất, đã chứng kiến sự bùng nổ chưa từng có về dân trí và khoa học. Tri thức không còn bị độc quyền, nó trở thành nhiên liệu cho Phục hưng và Cách mạng Công nghiệp, giúp con người phát minh ra động cơ hơi nước và điện.',
          '(6) Ngược lại, ở phía bên kia Địa Trung Hải, các Sultan² của Đế quốc Ottoman hùng mạnh đã đưa ra một quyết định định mệnh khi cấm in ấn bằng tiếng Ả Rập và Thổ Nhĩ Kỳ trong suốt gần 300 năm, vì lo sợ sự lan truyền của những tư tưởng “lệch lạc”. Hậu quả là trong khi châu Âu đang tranh luận sôi nổi về vật lý và thiên văn học trên những trang báo in, thì một đế chế từng là trung tâm văn minh của thế giới lại dần chìm vào sự trì trệ và lạc hậu. Sự thiếu vắng hạ tầng nhân bản tri thức khiến tỷ lệ biết chữ tại đây dậm chân tại chỗ ở mức dưới 5% trong suốt nhiều thế kỷ. Họ bỏ lỡ hoàn toàn chuyến tàu của Cách mạng Khoa học và kỷ nguyên Khai sáng, đơn giản vì các ý tưởng đột phá không có cơ hội được sao chép, lan truyền để tạo ra sự cộng hưởng trí tuệ.'
        ],
        footnotes: [
          '¹ Tuyển tập kịch đầu tiên của William Shakespeare.',
          '² Người nắm quyền lực tối cao ở Đế quốc Ottoman.'
        ],
        citation: '(CODE VÀ CÁT - Những quyền lực công nghệ xoay chuyển thế giới, Phan Tuấn, NXB Thế giới, 2026, tr.8-10)'
      },
      {
        id: 'van-2026-tho',
        sectionIndex: 1,
        title: 'NHỮNG CHIẾC LÁ (Nguyễn Đình Thi)',
        isPoem: true,
        paragraphs: [
          'Chiều lạnh cóng, vườn cây vắng tanh, gió thổi bay lao xao, những chiếc lá rụng trên mặt cỏ. Những chiếc lá nâu, đen, rách quăn queo.',
          'Đâu những ngày xuân, chúng ta xòe biếc đón về ríu rít những đàn chim. Những buổi trưa hè, chúng ta um tùm che mát cho người đi đường mồ hôi nhễ nhại. Những chiều thu nhẹ trong, chúng ta thắp vàng trên đầu bao đôi người yêu.',
          'Đến hôm nay, gió bấc đã rứt chúng ta, ném xuống đất bụi. Chiều lạnh cóng, những chiếc lá rụng bay lao xao trong vườn cây.',
          'Ai bé nhỏ vừa đi tới. Giữa gió buốt, chú bé lụi hụi xuýt xoa, loạt xoạt, loạt xoạt, chiếc chổi tre quét trên mặt cỏ. Sắp tối rồi. Chú bé ôm từng ôm lá nén vào chiếc bao tải dần căng phồng.',
          'Đi đâu, chú bé vác bao tải to, trên con đường đầu ô bụi bặm.',
          'Đây rồi, dưới mái bếp tranh, chú bé ngồi vốc từng nắm lá khô nhóm lửa, đặt nồi cơm, đợi mẹ đi làm về.',
          'Khói hắc hắc thơm thơm bay lên.',
          'À, à, vậy chứ, vậy chứ, – những chiếc lá reo phù phù, nhảy nhót.'
        ],
        citation: '(Trích Thơ Nguyễn Đình Thi, NXB Kim Đồng, 2025, tr.87-88)'
      }
    ],
    sections: [
      {
        id: 'part1',
        title: 'I. ĐỌC HIỂU (4,0 điểm)',
        instruction: 'Đọc văn bản sau và thực hiện các yêu cầu từ câu 1 đến câu 5:',
        type: 'essay',
        passageId: 'van-2026-doc-hieu',
        questions: [
          {
            id: 'v26-q1',
            number: 1,
            label: 'Câu 1 (0,5 điểm)',
            points: 0.5,
            type: 'essay',
            prompt: 'Theo văn bản, trước năm 1440, tri thức được lưu giữ ở đâu?',
            answerText: 'Trong các thư viện, tu viện hay sau những cánh cổng sắt của các lâu đài (trên những cuốn sách chép tay bằng da cừu).',
            solution: `**Đáp án chính thức (0,5 điểm):**
- Theo đoạn (2) của văn bản, trước năm 1440, tri thức được lưu giữ **trong các thư viện, tu viện hay sau những cánh cổng sắt của các lâu đài** *(có thể bổ sung: trên những cuốn sách chép tay bằng da cừu)*.`
          },
          {
            id: 'v26-q2',
            number: 2,
            label: 'Câu 2 (0,5 điểm)',
            points: 0.5,
            type: 'essay',
            prompt: 'Chỉ ra câu văn chứa đựng bằng chứng về vai trò của máy in đối với tác phẩm của William Shakespeare trong đoạn (4).',
            answerText: '“Nếu không có những bản in First Folio được xuất bản năm 1623, những vở kịch kinh điển như Macbeth hay Hamlet có lẽ đã tan biến vào hư không ngay sau khi tấm màn nhung của nhà hát Globe khép lại.”',
            solution: `**Đáp án chính thức (0,5 điểm):**
- Câu văn chứa bằng chứng trong đoạn (4):
  > *“Nếu không có những bản in First Folio được xuất bản năm 1623, những vở kịch kinh điển như Macbeth hay Hamlet có lẽ đã tan biến vào hư không ngay sau khi tấm màn nhung của nhà hát Globe khép lại.”*

**Lưu ý:** Chép nguyên văn chính xác câu văn trong dấu ngoặc kép để đạt trọn 0,5 điểm.`
          },
          {
            id: 'v26-q3',
            number: 3,
            label: 'Câu 3 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Anh/Chị hiểu như thế nào về ý nghĩa của hai cụm từ ẩn dụ được tác giả sử dụng khi nói về tri thức: “tài sản bị giam cầm” (đoạn 2) và “nhiên liệu” (đoạn 5)?',
            answerText: '“Tài sản bị giam cầm”: tri thức bị độc quyền, giới hạn trong tay tầng lớp tinh hoa. “Nhiên liệu”: tri thức được giải phóng trở thành động lực thúc đẩy Phục hưng, khoa học và Cách mạng Công nghiệp.',
            solution: `**Hướng dẫn chấm chi tiết (1,0 điểm):**

1. **Ý nghĩa ẩn dụ của cụm từ “tài sản bị giam cầm” (0,5 điểm):**
   - Biểu đạt tình trạng tri thức trước thời kỳ máy in bị **cô lập, khan hiếm và độc quyền** trong tay một nhóm nhỏ tầng lớp tinh hoa; đại chúng bị tước quyền tiếp cận, học hỏi và phản biện.

2. **Ý nghĩa ẩn dụ của cụm từ “nhiên liệu” (0,5 điểm):**
   - Biểu đạt sức mạnh to lớn của tri thức sau khi được giải phóng và phổ cập rộng rãi: tri thức trở thành **nguồn năng lượng, động lực cốt lõi** kích hoạt tư duy sáng tạo, thúc đẩy thời kỳ Phục hưng, bùng nổ khoa học và Cách mạng Công nghiệp.

*(Nhận xét mở rộng: Sự đối lập giữa hai ẩn dụ làm nổi bật bước ngoặt vĩ đại mà công nghệ nhân bản tri thức tạo ra cho lịch sử nhân loại).*`
          },
          {
            id: 'v26-q4',
            number: 4,
            label: 'Câu 4 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Nhận xét về mối liên hệ giữa luận đề và các luận điểm trong văn bản.',
            answerText: 'Luận đề về sức mạnh cách mạng của máy in trong giải phóng tri thức và định đoạt vận mệnh quốc gia; các luận điểm triển khai chặt chẽ theo trình tự nhân quả – đối sánh làm sáng tỏ hoàn toàn luận đề.',
            solution: `**Hướng dẫn chấm chi tiết (1,0 điểm):**

1. **Xác định luận đề (0,3 điểm):**
   - Sức mạnh mang tính cách mạng của công nghệ in ấn (hạ tầng nhân bản tri thức) trong việc giải phóng tri thức, bảo tồn văn hóa và định đoạt vận mệnh hưng thịnh hay suy vong của các quốc gia, nền văn minh.

2. **Nhận xét mối liên hệ giữa luận đề và các luận điểm (0,7 điểm):**
   - Các luận điểm được sắp xếp **chặt chẽ, logic, mạch lạc** theo trình tự **lịch sử – nhân quả – đối sánh**:
     - *Luận điểm 1 (Đoạn 1–2):* Thực trạng độc quyền tri thức trước năm 1440.
     - *Luận điểm 2 (Đoạn 3–4):* Bước ngoặt nhân bản công nghiệp của máy in Gutenberg và vai trò bảo tồn văn hóa (bằng chứng Shakespeare).
     - *Luận điểm 3 (Đoạn 5–6):* Đối sánh vận mệnh đối lập giữa các quốc gia phương Tây (đón nhận → bùng nổ khoa học, Phục hưng) và Đế quốc Ottoman (cấm đoán → trì trệ, bỏ lỡ Khai sáng).
   - **Đánh giá:** Mọi luận điểm đều hướng tâm, soi chiếu trực tiếp, củng cố sức thuyết phục và chiều sâu cho luận đề chung.`
          },
          {
            id: 'v26-q5',
            number: 5,
            label: 'Câu 5 (1,0 điểm)',
            points: 1.0,
            type: 'essay',
            prompt: 'Trong bối cảnh cần có những đột phá về khoa học công nghệ hiện nay, từ góc nhìn của người trẻ, theo anh/chị, cần sử dụng trí tuệ nhân tạo (AI) như thế nào để tạo nên “sự cộng hưởng trí tuệ”?',
            answerText: 'Sử dụng AI như công cụ hỗ trợ mở rộng năng lực tư duy và kết nối tri thức, không ỷ lại; giữ vững tư duy phản biện, kiểm chứng, đạo đức số và kết hợp sáng tạo con người với sức mạnh AI.',
            solution: `**Hướng dẫn chấm chi tiết (1,0 điểm — hướng mở):**

Thí sinh cần trình bày quan điểm cá nhân mạch lạc, thuyết phục với 3 ý cốt lõi:
1. **Định vị đúng vai trò của AI (0,35 điểm):** Coi AI là "trợ lý khuếch đại trí tuệ" giúp tổng hợp, tra cứu, mô phỏng và tăng tốc học tập – nghiên cứu, chứ **không sao chép thụ động** hay để AI thay thế năng lực tư duy độc lập.
2. **Giữ vững tư duy phản biện và đạo đức công nghệ (0,35 điểm):** Biết đặt câu hỏi sâu, kiểm chứng nguồn dữ liệu, nhận diện thiên kiến/ảo giác của AI, tôn trọng bản quyền và sự trung thực học thuật.
3. **Kết hợp sức mạnh con người + AI để chia sẻ tri thức (0,3 điểm):** Đem trí tưởng tượng, cảm xúc nhân văn và hiểu biết thực tiễn của con người kết hợp với khả năng tính toán của AI; chia sẻ giải pháp mở để cùng cộng đồng tạo ra *"sự cộng hưởng trí tuệ"* phục vụ xã hội.`
          }
        ]
      },
      {
        id: 'part2',
        title: 'II. VIẾT (6,0 điểm)',
        instruction: 'Thực hiện yêu cầu của Câu 1 và Câu 2:',
        type: 'essay',
        questions: [
          {
            id: 'v26-q6',
            number: 6,
            label: 'Câu 1 – Nghị luận xã hội (2,0 điểm)',
            points: 2.0,
            type: 'essay',
            prompt: 'Nước Mỹ có Steve Jobs, Mark Zuckerberg, Elon Musk,... với những phát minh công nghệ góp phần làm thay đổi thế giới. Từ gợi dẫn trên, với tư cách người trẻ, anh/chị hãy viết đoạn văn nghị luận (khoảng 200 chữ) trả lời câu hỏi: Làm thế nào để có những "Steve Jobs Việt Nam"?',
            answerText: 'Đoạn văn ~200 chữ đề xuất giải pháp theo 3 trục Rubric: (1) Khát vọng & tư duy đột phá của người trẻ, (2) Hành động tự học & năng lực công nghệ – thực nghiệm, (3) Môi trường giáo dục & hệ sinh thái đổi mới sáng tạo.',
            solution: `**1. Hướng dẫn chấm theo thang Rubric (2,0 điểm):**
- **Yêu cầu chung (0,5đ):** Đúng hình thức đoạn văn (~200 chữ), đúng trọng tâm đề xuất giải pháp, có dẫn chứng thực tế thuyết phục.
- **3 nhóm giải pháp trọng tâm (1,5đ):**
  1. **Nhận thức & khát vọng của người trẻ (0,5đ):** Dám nghĩ khác biệt, nuôi dưỡng khát vọng vươn tầm toàn cầu, chấp nhận thử sai, không thỏa mãn với vùng an toàn.
  2. **Hành động & năng lực thực chiến (0,5đ):** Rèn nền tảng khoa học – công nghệ sâu, năng lực số, ngoại ngữ; chủ động thực nghiệm giải quyết các bài toán thực tiễn và kết nối đội nhóm cùng chí hướng.
  3. **Hệ sinh thái & môi trường xã hội (0,5đ):** Giáo dục khai phóng tôn trọng tư duy phản biện, chính sách trọng dụng nhân tài và văn hóa khuyến khích khởi nghiệp, chấp nhận rủi ro sáng tạo.

---

**2. Đoạn văn mẫu tham khảo (~215 chữ):**
> Để Việt Nam sản sinh ra những *“Steve Jobs”* mang tầm vóc toàn cầu, điều cốt lõi không nằm ở việc sao chép một hình mẫu có sẵn, mà ở sự cộng hưởng giữa bản lĩnh người trẻ và một hệ sinh thái đổi mới cởi mở. Trước hết, mỗi bạn trẻ cần đánh thức khát vọng lớn và tư duy dám khác biệt: không chỉ dừng lại ở vai trò người tiêu dùng công nghệ hay gia công theo lối mòn, mà phải dám đặt câu hỏi cho những bài toán khó của nhân loại và kiên trì đi qua thất bại. Song hành với khát vọng là hành động kỷ luật: chủ động tự học suốt đời, làm chủ nền tảng khoa học cơ bản, trí tuệ nhân tạo, ngoại ngữ và đặc biệt là tinh thần dấn thân thực nghiệm từ những sản phẩm nhỏ phục vụ đời sống. Thực tế chứng minh những kỹ sư Việt từng tạo dấu ấn quốc tế như đội ngũ phát triển các ứng dụng công nghệ giáo dục, bán dẫn hay AI gần đây đều khởi đầu từ sự kiên trì tự nghiên cứu và hợp tác đa ngành. Bên cạnh nỗ lực tự thân, xã hội cần kiến tạo nền giáo dục khai phóng khuyến khích phản biện, cùng cơ chế bảo vệ quyền sở hữu trí tuệ và chấp nhận rủi ro trong khởi nghiệp công nghệ. Khi trí tuệ trẻ Việt Nam được tiếp lửa bằng khát vọng, năng lực thực chiến và môi trường tự do sáng tạo, giấc mơ về những *“Steve Jobs Việt Nam”* chắc chắn sẽ trở thành hiện thực.`
          },
          {
            id: 'v26-q7',
            number: 7,
            label: 'Câu 2 – Nghị luận văn học (4,0 điểm)',
            points: 4.0,
            type: 'essay',
            passageId: 'van-2026-tho',
            prompt: 'Anh/Chị hãy viết bài văn nghị luận (khoảng 600 chữ) phân tích bài thơ “Những chiếc lá” của tác giả Nguyễn Đình Thi.',
            answerText: 'Bài văn ~600 chữ phân tích nội dung (vòng đời cống hiến 4 mùa → hóa thành ngọn lửa sưởi ấm mái bếp tranh, triết lý sống có ích đến tận cùng) và nghệ thuật (thơ văn xuôi, nhân hóa, hệ thống từ láy gợi hình gợi thanh).',
            solution: `**1. Thang chấm Rubric chính thức Bộ GD&ĐT (4,0 điểm):**
- **Cấu trúc bài văn (0,5đ):** Đủ Mở – Thân – Kết mạch lạc.
- **Xác định vấn đề (0,5đ):** Phân tích toàn diện giá trị nội dung và đặc sắc nghệ thuật bài thơ *Những chiếc lá* (Nguyễn Đình Thi).
- **Triển khai nội dung & nghệ thuật (2,0đ):**
  - *Nội dung 1 – Ký ức vòng đời cống hiến qua các mùa:* Bắt đầu từ khung cảnh chiều đông lạnh buốt với thân phận chiếc lá khô *“nâu, đen, rách quăn queo”* bị gió bấc rứt xuống đất bụi, mạch thơ hồi tưởng ba mùa tươi đẹp: xuân *“xòe biếc đón về ríu rít những đàn chim”*, hạ *“um tùm che mát cho người đi đường”*, thu *“thắp vàng trên đầu bao đôi người yêu”*.
  - *Nội dung 2 – Bước ngoặt nhân văn & sự hồi sinh ý nghĩa:* Sự xuất hiện của chú bé nghèo *“lụi hụi xuýt xoa”* quét lá khô mang về mái bếp tranh nhóm lửa nấu cơm đợi mẹ. Chiếc lá tưởng như đã kết thúc vòng đời lại hóa thành ngọn lửa ấm, làn khói *“hắc hắc thơm thơm”*, vỡ òa niềm hạnh phúc *“À, à, vậy chứ, vậy chứ, – những chiếc lá reo phù phù, nhảy nhót”*.
  - *Thông điệp triết lý:* Ca ngợi vẻ đẹp của sự cống hiến trọn vẹn, hy sinh thầm lặng đến tận phút cuối cùng; sự đồng cảm ấm áp với phận người lao động và tình mẫu tử; khẳng định giá trị sự sống nằm ở việc trao đi ánh sáng và hơi ấm cho đời.
  - *Nghệ thuật đặc sắc:* Thể **thơ văn xuôi** giàu chất tự sự kết hợp trữ tình; nhịp điệu biến đổi linh hoạt từ trầm lắng sang rộn rã; biện pháp **nhân hóa** giàu cảm xúc (*“chúng ta”*, tiếng reo mừng); lớp **từ láy** tinh tế (*lao xao, quăn queo, ríu rít, um tùm, nhễ nhại, lụi hụi, xuýt xoa, loạt xoạt, hắc hắc, thơm thơm, phù phù*).
- **Sáng tạo (0,5đ)** & **Chính tả, diễn đạt (0,5đ)** *(Lưu ý quy định trừ lỗi 2026: 6–8 lỗi trừ 0,5đ; 9–12 lỗi trừ 1,0đ; >12 lỗi không vượt quá 2,0đ)*.

---

**2. Bài văn mẫu tham khảo (~640 chữ):**
> Trong nền thơ ca Việt Nam hiện đại, Nguyễn Đình Thi luôn tìm kiếm những hình thức biểu đạt mới mẻ để gửi gắm suy tư triết lý sâu lắng về con người và cuộc đời. Bài thơ văn xuôi *“Những chiếc lá”* là một thi phẩm dung dị mà giàu sức lay động như thế. Mượn lời tự bạch của những chiếc lá rụng giữa chiều đông, nhà thơ đã khắc họa hành trình cống hiến trọn vẹn đến phút cuối cùng, đồng thời tỏa sáng tình yêu thương ấm áp dành cho cuộc sống lao động bình dị.
>
> Mở đầu bài thơ là khung cảnh chiều đông ảm đạm và thân phận tưởng như tàn lụi của những chiếc lá: *“Chiều lạnh cóng, vườn cây vắng tanh, gió thổi bay lao xao, những chiếc lá rụng trên mặt cỏ. Những chiếc lá nâu, đen, rách quăn queo.”* Hàng loạt tính từ gợi cảm giác lạnh lẽo, tàn úa cùng điệp ngữ *“chiều lạnh cóng”* tô đậm nỗi xót xa khi đối diện quy luật nghiệt ngã của thời gian. Từ thực tại héo úa ấy, những chiếc lá cất lên lời hồi tưởng bằng đại từ nhân hóa *“chúng ta”* đầy tự hào về một đời sống hữu ích qua ba mùa đẹp đẽ: mùa xuân *“xòe biếc”* đón chim về ríu rít, trưa hè *“um tùm che mát”* cho người đi đường mồ hôi nhễ nhại, chiều thu *“thắp vàng”* làm chứng nhân cho hạnh phúc lứa đôi. Cách dùng động từ giàu sức tạo hình (*xòe biếc, che mát, thắp vàng*) cho thấy suốt cả thời thanh xuân, chiếc lá chưa từng sống cho riêng mình mà luôn lặng lẽ tô điểm và chở che cho muôn loài. Bởi vậy, khi gió bấc *“rứt chúng ta, ném xuống đất bụi”*, nỗi đau của chiếc lá không chỉ là nỗi đau thân xác mà còn là nỗi buồn của sự kết thúc, sợ mình trở nên vô nghĩa.
>
> Thế nhưng, mạch thơ bất ngờ chuyển hướng nhờ một bước ngoặt thấm đẫm tình người. Giữa gió buốt chiều tà, hình ảnh *“chú bé”* nhỏ nhắn xuất hiện: *“lụi hụi xuýt xoa, loạt xoạt, loạt xoạt, chiếc chổi tre quét trên mặt cỏ”*. Chỉ bằng vài nét chấm phá giàu tính tự sự và hệ thống từ láy gợi hình, gợi thanh tinh tế, Nguyễn Đình Thi đã vẽ nên bức tranh cảm động về em bé nhà nghèo hiếu thảo. Vác bao tải lá khô nặng trĩu trên con đường đầu ô bụi bặm, em mang về *“dưới mái bếp tranh”* để nhóm lửa nấu cơm đợi mẹ đi làm về. Chính khoảnh khắc ngọn lửa bùng lên cùng làn khói *“hắc hắc thơm thơm”* mang hương vị ấm cúng của mái ấm gia đình ấy, những chiếc lá khô đã tìm thấy sứ mệnh cuối cùng rực rỡ nhất của đời mình. Câu kết vỡ òa niềm hạnh phúc: *“À, à, vậy chứ, vậy chứ, – những chiếc lá reo phù phù, nhảy nhót.”* Tiếng reo như một sự giác ngộ hân hoan: hóa ra cái chết của lá không phải là hư vô; trong giây phút cháy kiệt thân mình thành tro bụi, lá vẫn kịp dâng tặng hơi ấm cho bữa cơm chiều của hai mẹ con nghèo.
>
> Sức ám ảnh của *“Những chiếc lá”* được làm nên bởi sự hòa quyện nhuần nhuyễn giữa chất tự sự, trữ tình và triết lý trong hình thức **thơ văn xuôi** phóng khoáng. Không bị ràng buộc bởi vần điệu cố định, câu thơ co giãn linh hoạt theo nhịp đập cảm xúc: dài và chậm rãi khi hồi tưởng, ngắn và dồn dập khi chú bé bước tới, rồi rộn rã, tưng bừng trong tiếng lửa reo cuối bài. Biện pháp nhân hóa tài hoa đã thổi hồn vào vật vô tri, biến vòng đời chiếc lá thành ẩn dụ sâu sắc cho lẽ sống con người: giá trị của sự sống không đo bằng độ dài bất tử, mà đo bằng ánh sáng và hơi ấm ta trao gửi lại cho đời.
>
> Khép lại bài thơ, dư âm của làn khói bếp thơm và tiếng reo *“nhảy nhót”* vẫn còn ấm mãi trong lòng người đọc. *“Những chiếc lá”* của Nguyễn Đình Thi không chỉ là bài ca ngợi ca sự cống hiến thầm lặng đến tận cùng, mà còn nhắc nhở mỗi chúng ta hãy sống hết mình, yêu thương và sẵn sàng thắp sáng những ngọn lửa nhỏ bé nhưng diệu kỳ cho cuộc đời xung quanh.`
          }
        ]
      }
    ]
  }
];
