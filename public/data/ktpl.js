// Dữ liệu Đề thi Chính thức & Lời giải chi tiết môn GIÁO DỤC KINH TẾ VÀ PHÁP LUẬT THPT Quốc gia 2025 – 2026 (CT GDPT 2018)

const KTPL_2025_CHART_SVG = `<svg viewBox="0 0 680 255" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <rect width="680" height="255" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5"/>
  <text x="340" y="27" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#065f46">MA TRẬN KIẾN THỨC — ĐỀ KINH TẾ &amp; PHÁP LUẬT THPT 2025 (MÃ 1001)</text>
  <line x1="70" y1="37" x2="610" y2="37" stroke="#34d399" stroke-width="1"/>
  <g font-family="sans-serif">
    <rect x="20" y="52" width="308" height="145" rx="9" fill="#fff" stroke="#059669" stroke-width="1.6"/>
    <rect x="20" y="52" width="308" height="30" rx="9" fill="#059669"/>
    <text x="174" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">MẠCH KINH TẾ HỌC (Lớp 10 – 11 – 12)</text>
    <text x="34" y="102" font-size="10.2" fill="#1e293b">• Lạm phát vừa phải &amp; siêu lạm phát (C1, C8, C22)</text>
    <text x="34" y="120" font-size="10.2" fill="#1e293b">• Tăng trưởng GDP, GNI &amp; Phát triển bền vững (C7, C9, C17)</text>
    <text x="34" y="138" font-size="10.2" fill="#1e293b">• Bảo hiểm thất nghiệp &amp; Thị trường lao động (C3, C15)</text>
    <text x="34" y="156" font-size="10.2" fill="#1e293b">• Ý tưởng kinh doanh, Trách nhiệm XH doanh nghiệp (C10, C14, C18)</text>
    <text x="34" y="174" font-size="10.2" fill="#1e293b">• Hội nhập KTQT (CPTPP), Văn hóa tiêu dùng (C12, C23)</text>
    <text x="34" y="190" font-size="9.5" font-weight="bold" fill="#047857">Chiếm ~50% tổng số câu (kết hợp bài tập tình huống Đ/S)</text>

    <rect x="352" y="52" width="308" height="145" rx="9" fill="#fff" stroke="#0284c7" stroke-width="1.6"/>
    <rect x="352" y="52" width="308" height="30" rx="9" fill="#0284c7"/>
    <text x="506" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">MẠCH PHÁP LUẬT (Hiến pháp 2013 &amp; PL Quốc tế)</text>
    <text x="366" y="102" font-size="10.2" fill="#1e293b">• Hệ thống chính trị &amp; Nguyên tắc pháp chế XHCN (C2, C16)</text>
    <text x="366" y="120" font-size="10.2" fill="#1e293b">• Vai trò &amp; đặc điểm pháp luật, Nghĩa vụ thuế (C13, C21, C24)</text>
    <text x="366" y="138" font-size="10.2" fill="#1e293b">• Bình đẳng dân tộc, Tự do ngôn luận, Danh dự (C4, C6, C20)</text>
    <text x="366" y="156" font-size="10.2" fill="#1e293b">• Quyền &amp; nghĩa vụ bảo vệ di sản văn hóa, môi trường (C5, C19)</text>
    <text x="366" y="174" font-size="10.2" fill="#1e293b">• Pháp luật quốc tế &amp; Nội luật hóa CPTPP (C11)</text>
    <text x="366" y="190" font-size="9.5" font-weight="bold" fill="#0369a1">Key Đ/S 1001: ĐSSĐ • SĐĐĐ • ĐSSĐ • ĐĐSĐ</text>
  </g>
  <rect x="20" y="210" width="640" height="30" rx="6" fill="#d1fae5" stroke="#10b981"/>
  <text x="340" y="229" text-anchor="middle" font-family="sans-serif" font-size="10.2" font-weight="bold" fill="#065f46">Cấu trúc chuẩn GDPT 2018: 24 câu Trắc nghiệm (6,0đ) + 4 câu Tình huống Đúng/Sai (4,0đ) • Thời gian: 50 phút</text>
</svg>`;

const KTPL_2026_CHART_SVG = `<svg viewBox="0 0 680 255" xmlns="http://www.w3.org/2000/svg" class="exam-figure-svg">
  <rect width="680" height="255" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>
  <text x="340" y="27" text-anchor="middle" font-family="'Times New Roman', serif" font-size="15" font-weight="bold" fill="#115e59">MA TRẬN KIẾN THỨC — ĐỀ KINH TẾ &amp; PHÁP LUẬT THPT 2026 (MÃ 1026)</text>
  <line x1="70" y1="37" x2="610" y2="37" stroke="#2dd4bf" stroke-width="1"/>
  <g font-family="sans-serif">
    <rect x="20" y="52" width="308" height="145" rx="9" fill="#fff" stroke="#0d9488" stroke-width="1.6"/>
    <rect x="20" y="52" width="308" height="30" rx="9" fill="#0d9488"/>
    <text x="174" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">KINH TẾ THỰC TIỄN &amp; TÍNH TOÁN (2026)</text>
    <text x="34" y="102" font-size="10.2" fill="#1e293b">• Lập kế hoạch kinh doanh: Vốn 600tr → Doanh thu 110tr (C20, C21)</text>
    <text x="34" y="120" font-size="10.2" fill="#1e293b">• Công nghiệp hỗ trợ &amp; Chuỗi cung ứng toàn cầu (C15, C16)</text>
    <text x="34" y="138" font-size="10.2" fill="#1e293b">• Cung – Cầu, Tín dụng, Thất nghiệp cơ cấu (C3, C10, C12, C14)</text>
    <text x="34" y="156" font-size="10.2" fill="#1e293b">• BHXH, BHTN, Trợ cấp người từ đủ 75 tuổi mới (C11, C17, C23)</text>
    <text x="34" y="174" font-size="10.2" fill="#1e293b">• Hội nhập EVFTA &amp; Ngoại lệ MFN trong WTO (C7, C18, Đ/S 2)</text>
    <text x="34" y="190" font-size="9.5" font-weight="bold" fill="#0f766e">Đề 2026 tăng mạnh dữ liệu thống kê 2025 &amp; Luật BHXH 2024!</text>

    <rect x="352" y="52" width="308" height="145" rx="9" fill="#fff" stroke="#7c3aed" stroke-width="1.6"/>
    <rect x="352" y="52" width="308" height="30" rx="9" fill="#7c3aed"/>
    <text x="506" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#fff">4 TÌNH HUỐNG PHÁP LUẬT ĐÚNG / SAI (4,0đ)</text>
    <text x="366" y="102" font-size="10.2" fill="#1e293b">• Câu 1 (SSĐS): Công ty Y túi phân hủy 50% nhựa &amp; trốn thuế</text>
    <text x="366" y="120" font-size="10.2" fill="#1e293b">• Câu 2 (ĐSĐĐ): FTA song phương X–Y giảm thuế cà phê 0%</text>
    <text x="366" y="138" font-size="10.2" fill="#1e293b">• Câu 3 (SĐSS): Bà Q thế chấp vườn chung &amp; anh K (10 tháng)</text>
    <text x="366" y="156" font-size="10.2" fill="#1e293b">• Câu 4 (ĐSSS): Kiểm tra đột xuất hộ kinh doanh thực phẩm</text>
    <text x="366" y="174" font-size="10.2" fill="#1e293b">• Pháp luật quốc tế (UNCLOS 1982), Bầu cử, Bình đẳng giới</text>
    <text x="366" y="190" font-size="9.5" font-weight="bold" fill="#6d28d9">Thi chính thức sáng 12/06/2026 • Mã đề 1026</text>
  </g>
  <rect x="20" y="210" width="640" height="30" rx="6" fill="#ccfbf1" stroke="#14b8a6"/>
  <text x="340" y="229" text-anchor="middle" font-family="sans-serif" font-size="10.2" font-weight="bold" fill="#115e59">Điểm nhấn 2026: Bài toán hoàn vốn kinh doanh + Trợ cấp hưu trí 75 tuổi + Trốn thuế &amp; Tài sản chung vợ chồng</text>
</svg>`;

export const KTPL_EXAMS = [
  {
    id: 'ktpl-2025',
    subject: 'ktpl',
    subjectName: 'Giáo dục Kinh tế và Pháp luật',
    year: 2025,
    code: '1001',
    examDate: '27/06/2025',
    durationMinutes: 50,
    totalPages: 4,
    curriculum: 'Chương trình GDPT 2018',
    title: 'Đề thi Chính thức THPT Quốc gia 2025 – Môn Kinh tế & Pháp luật (Mã 1001)',
    subtitle: '24 câu trắc nghiệm (6,0đ) + 4 câu tình huống Đúng/Sai (4,0đ) • Lạm phát, GDP, CPTPP, Hiến pháp 2013',
    sourceNote: 'Đối chiếu 100% bảng đáp án chính thức của Bộ GD&ĐT cho Mã đề 1001 kỳ thi Tốt nghiệp THPT năm 2025.',
    overviewDiagramSvg: KTPL_2025_CHART_SVG,
    passages: [
      {
        id: 'k25-p-7-9',
        title: 'Đọc thông tin sau đây và trả lời các câu hỏi 7, 8, 9:',
        boxStyle: 'source',
        paragraphs: [
          'Giai đoạn 2016 – 2020, nền kinh tế Việt Nam duy trì tốc độ tăng trưởng tổng sản phẩm quốc nội (GDP) bình quân đạt khoảng 6%/năm (thuộc nhóm các quốc gia tăng trưởng cao trong khu vực). Nhờ nguồn lực từ tăng trưởng kinh tế, thu nhập bình quân đầu người không ngừng tăng, tỉ lệ hộ nghèo đa chiều giảm nhanh từ 9,88% (2015) xuống dưới 2,75% (2020), chất lượng cuộc sống của người dân được nâng lên rõ rệt. Song song đó, chỉ số giá tiêu dùng (CPI) bình quân cả giai đoạn được kiểm soát ổn định dưới mức 4%/năm.'
        ]
      },
      {
        id: 'k25-p-11-12',
        title: 'Đọc thông tin sau đây và trả lời các câu hỏi 11, 12:',
        boxStyle: 'source',
        paragraphs: [
          '“Việt Nam đã xây dựng các quy định pháp luật về sở hữu tài sản trí tuệ hài hòa với những hiệp định quốc tế lớn và điều chỉnh các quy định này cho phù hợp với Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP). Điều này tạo hành lang pháp lí cho các doanh nghiệp Việt Nam thích ứng với các yêu cầu của quá trình hội nhập kinh tế quốc tế.”'
        ]
      }
    ],
    sections: [
      {
        id: 'part1',
        title: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (24 câu – 6,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 24. Mỗi câu hỏi thí sinh chỉ chọn một phương án (0,25 điểm/câu).',
        type: 'mcq',
        questions: [
          {
            id: 'k25-q1', number: 1, label: 'Câu 1', points: 0.25, type: 'mcq',
            prompt: 'Nội dung nào sau đây KHÔNG phải là tác động tiêu cực của lạm phát đối với doanh nghiệp?',
            options: [
              'A. Giá cả các yếu tố đầu vào của sản xuất tăng cao.',
              'B. Lợi nhuận của doanh nghiệp bị giảm sút.',
              'C. Kích thích sản xuất và kinh doanh phát triển.',
              'D. Quy mô sản xuất của một số doanh nghiệp bị thu hẹp.'
            ],
            answer: 'C',
            solution: '**Đáp án: C**\n- A, B, D là hậu quả tiêu cực của lạm phát cao đối với doanh nghiệp; còn **C** (kích thích sản xuất kinh doanh phát triển) là tác động tích cực của lạm phát vừa phải.'
          },
          {
            id: 'k25-q2', number: 2, label: 'Câu 2', points: 0.25, type: 'mcq',
            prompt: 'Hiến pháp năm 2013 quy định, Nhà nước được tổ chức và hoạt động theo Hiến pháp và pháp luật phản ánh trực tiếp nguyên tắc hoạt động nào sau đây của hệ thống chính trị nước Cộng hòa xã hội chủ nghĩa Việt Nam?',
            options: [
              'A. Tập trung dân chủ.',
              'B. Tam quyền phân lập.',
              'C. Phân cấp, phân quyền.',
              'D. Pháp chế xã hội chủ nghĩa.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (Pháp chế xã hội chủ nghĩa)**\n- Mọi cơ quan, tổ chức, cá nhân trong hệ thống chính trị đều tổ chức và hoạt động trong khuôn khổ Hiến pháp, pháp luật là biểu hiện trực tiếp của **nguyên tắc pháp chế XHCN**.'
          },
          {
            id: 'k25-q3', number: 3, label: 'Câu 3', points: 0.25, type: 'mcq',
            prompt: 'Loại hình bảo hiểm trong đó người lao động tham gia được hỗ trợ học nghề, được bù đắp một phần thu nhập khi bị mất việc là',
            options: [
              'A. bảo hiểm tài sản.',
              'B. bảo hiểm thất nghiệp.',
              'C. bảo hiểm con người.',
              'D. bảo hiểm y tế.'
            ],
            answer: 'B',
            solution: '**Đáp án: B (bảo hiểm thất nghiệp)**\n- Chế độ đặc trưng của bảo hiểm thất nghiệp gồm: trợ cấp thất nghiệp, hỗ trợ tư vấn giới thiệu việc làm và hỗ trợ học nghề khi người lao động mất việc.'
          },
          {
            id: 'k25-q4', number: 4, label: 'Câu 4', points: 0.25, type: 'mcq',
            prompt: 'Pháp luật quy định người dân tộc thiểu số được giới thiệu ứng cử đại biểu Quốc hội là thể hiện quyền bình đẳng giữa các dân tộc trên lĩnh vực nào sau đây?',
            options: ['A. Kinh tế.', 'B. Văn hóa.', 'C. Giáo dục.', 'D. Chính trị.'],
            answer: 'D',
            solution: '**Đáp án: D (Chính trị)**\n- Quyền bầu cử, ứng cử đại biểu Quốc hội và HĐND thuộc quyền bình đẳng giữa các dân tộc trên lĩnh vực **chính trị**.'
          },
          {
            id: 'k25-q5', number: 5, label: 'Câu 5', points: 0.25, type: 'mcq',
            prompt: 'Đối tượng H đã xâm nhập vào một khu di tích lịch sử cấp quốc gia, cố ý làm hỏng bảo vật được trưng bày ở đây. Sau đó, đối tượng này đã bị công an tạm giam 03 tháng để điều tra. Hành vi của đối tượng H vi phạm quyền và nghĩa vụ của công dân về bảo vệ di sản văn hóa ở nội dung nào sau đây?',
            options: [
              'A. Nghiên cứu, tham quan di sản văn hóa.',
              'B. Khai thác hợp pháp di sản văn hóa.',
              'C. Sở hữu hợp pháp di sản văn hóa.',
              'D. Tôn trọng, bảo vệ di sản văn hóa.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (Tôn trọng, bảo vệ di sản văn hóa)**\n- Cố ý xâm nhập, làm hư hỏng bảo vật quốc gia vi phạm trực tiếp nghĩa vụ tôn trọng, bảo vệ và giữ gìn di sản văn hóa.'
          },
          {
            id: 'k25-q6', number: 6, label: 'Câu 6', points: 0.25, type: 'mcq',
            prompt: 'Hiến pháp năm 2013 quy định, mọi người có quyền bất khả xâm phạm về đời sống riêng tư; có quyền bảo vệ danh dự, uy tín của mình là thể hiện quyền nào sau đây của công dân?',
            options: [
              'A. Quyền được pháp luật bảo hộ về tính mạng, sức khỏe.',
              'B. Quyền sở hữu tài sản hợp pháp.',
              'C. Quyền bất khả xâm phạm về thân thể.',
              'D. Quyền được pháp luật bảo hộ về danh dự, nhân phẩm.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Bảo vệ danh dự, uy tín, đời sống riêng tư thuộc nhóm **quyền được pháp luật bảo hộ về danh dự, nhân phẩm**.'
          },
          {
            id: 'k25-q7', number: 7, label: 'Câu 7 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k25-p-7-9',
            prompt: 'Theo thông tin trên, tác động tích cực của tăng trưởng kinh tế đối với phát triển bền vững được thể hiện ở nhận định nào sau đây?',
            options: [
              'A. Tăng trưởng kinh tế góp phần nâng cao chất lượng cuộc sống của người dân.',
              'B. Tăng trưởng kinh tế thúc đẩy chuyển dịch cơ cấu kinh tế theo hướng hợp lí.',
              'C. Tăng trưởng kinh tế làm tăng năng suất lao động bình quân.',
              'D. Tăng trưởng kinh tế tạo thêm nhiều việc làm mới cho người lao động.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Thông tin nhấn mạnh nguồn lực từ tăng trưởng kinh tế giúp tăng thu nhập, giảm hộ nghèo đa chiều và **nâng cao chất lượng cuộc sống người dân**.'
          },
          {
            id: 'k25-q8', number: 8, label: 'Câu 8 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k25-p-7-9',
            prompt: 'Chỉ số giá tiêu dùng bình quân trong giai đoạn 2016 – 2020 phản ánh tình hình kinh tế Việt Nam ở mức lạm phát nào sau đây?',
            options: ['A. Lạm phát vừa phải.', 'B. Lạm phát phi mã.', 'C. Giảm phát.', 'D. Siêu lạm phát.'],
            answer: 'A',
            solution: '**Đáp án: A (Lạm phát vừa phải)**\n- CPI bình quân dưới 4%/năm (dưới 10% – mức 1 con số) thuộc **lạm phát vừa phải**.'
          },
          {
            id: 'k25-q9', number: 9, label: 'Câu 9 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k25-p-7-9',
            prompt: 'Thông tin trên đề cập đến chỉ tiêu nào sau đây của tăng trưởng kinh tế?',
            options: [
              'A. Tổng sản phẩm quốc nội.',
              'B. Chỉ số phát triển con người.',
              'C. Chỉ số giá tiêu dùng.',
              'D. Tỉ lệ hộ nghèo đa chiều.'
            ],
            answer: 'A',
            solution: '**Đáp án: A (Tổng sản phẩm quốc nội – GDP)**\n- **GDP** là chỉ tiêu cơ bản đo lường tăng trưởng kinh tế; HDI và tỉ lệ hộ nghèo đa chiều thuộc chỉ tiêu tiến bộ xã hội của phát triển kinh tế.'
          },
          {
            id: 'k25-q10', number: 10, label: 'Câu 10', points: 0.25, type: 'mcq',
            prompt: 'Các suy nghĩ có tính sáng tạo, khả thi về cách tạo ra một sản phẩm hoặc dịch vụ nhằm thu được lợi nhuận trong quá trình kinh doanh là',
            options: [
              'A. môi trường kinh doanh.',
              'B. chỉ tiêu kinh doanh.',
              'C. cơ chế kinh doanh.',
              'D. ý tưởng kinh doanh.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (ý tưởng kinh doanh)**\n- Định nghĩa chuẩn trong chương trình GDKT&PL 11 về **ý tưởng kinh doanh**.'
          },
          {
            id: 'k25-q11', number: 11, label: 'Câu 11 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k25-p-11-12',
            prompt: 'Thông tin trên thể hiện mối quan hệ giữa pháp luật quốc tế và luật quốc gia ở nội dung nào sau đây?',
            options: [
              'A. Pháp luật quốc tế có nguồn gốc từ luật quốc gia.',
              'B. Pháp luật quốc tế chịu sự quyết định của luật quốc gia.',
              'C. Pháp luật quốc tế áp đặt quan điểm lên luật quốc gia.',
              'D. Pháp luật quốc tế là cơ sở để hoàn thiện luật quốc gia.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Việc Việt Nam điều chỉnh luật sở hữu trí tuệ hài hòa với CPTPP chứng minh **pháp luật quốc tế là cơ sở thúc đẩy hoàn thiện pháp luật quốc gia**.'
          },
          {
            id: 'k25-q12', number: 12, label: 'Câu 12 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k25-p-11-12',
            prompt: 'Để nâng cao hiệu quả hoạt động thương mại quốc tế, các doanh nghiệp Việt Nam KHÔNG được thực hiện việc làm nào sau đây?',
            options: [
              'A. Tìm hiểu quy định của pháp luật về hợp đồng thương mại quốc tế.',
              'B. Mô phỏng, sao chép kiểu dáng công nghiệp trái phép.',
              'C. Nâng cao năng lực ứng dụng công nghệ và chuyển đổi số trong kinh doanh.',
              'D. Xây dựng chiến lược thu hút nguồn nhân lực chất lượng cao.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Mô phỏng, sao chép kiểu dáng công nghiệp trái phép là hành vi xâm phạm quyền sở hữu công nghiệp, vi phạm nghiêm trọng luật thương mại quốc tế và cam kết CPTPP.'
          },
          {
            id: 'k25-q13', number: 13, label: 'Câu 13', points: 0.25, type: 'mcq',
            prompt: 'Nhà nước ban hành văn bản quy phạm pháp luật để bảo đảm hoạt động sản xuất kinh doanh theo đúng quy định là thể hiện vai trò nào sau đây của pháp luật?',
            options: [
              'A. Công cụ để bảo đảm mọi nhu cầu của công dân.',
              'B. Phương tiện để Nhà nước quản lí xã hội.',
              'C. Cơ sở để kiểm soát việc chi tiêu của công dân.',
              'D. Khẳng định quyền lực tuyệt đối của cơ quan lập pháp.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Pháp luật giữ vai trò là **phương tiện đặc thù và hữu hiệu nhất để Nhà nước quản lí xã hội**.'
          },
          {
            id: 'k25-q14', number: 14, label: 'Câu 14', points: 0.25, type: 'mcq',
            prompt: 'Việc thực hiện trách nhiệm xã hội của doanh nghiệp mang lại ý nghĩa nào sau đây?',
            options: [
              'A. Góp phần bảo vệ môi trường.',
              'B. Giải quyết triệt để vấn đề thất nghiệp.',
              'C. Giảm lợi thế cạnh tranh của doanh nghiệp.',
              'D. Thu hẹp thị trường lao động.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Thực hiện trách nhiệm xã hội giúp **bảo vệ môi trường**, thúc đẩy phát triển bền vững và nâng cao uy tín, thương hiệu doanh nghiệp.'
          },
          {
            id: 'k25-q15', number: 15, label: 'Câu 15', points: 0.25, type: 'mcq',
            prompt: 'Nơi diễn ra sự thỏa thuận, xác lập quan hệ giữa người sử dụng lao động và người lao động là thị trường',
            options: ['A. tài chính.', 'B. lao động.', 'C. chứng khoán.', 'D. tiền tệ.'],
            answer: 'B',
            solution: '**Đáp án: B (lao động)**\n- Định nghĩa chuẩn về **thị trường lao động** (GDKT&PL 11).'
          },
          {
            id: 'k25-q16', number: 16, label: 'Câu 16', points: 0.25, type: 'mcq',
            prompt: 'Hệ thống chính trị nước Cộng hòa xã hội chủ nghĩa Việt Nam KHÔNG bao gồm cơ quan, tổ chức nào sau đây?',
            options: [
              'A. Mặt trận Tổ quốc Việt Nam.',
              'B. Đảng Cộng sản Việt Nam.',
              'C. Đại sứ quán của các quốc gia khác tại Việt Nam.',
              'D. Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam.'
            ],
            answer: 'C',
            solution: '**Đáp án: C**\n- Hệ thống chính trị Việt Nam gồm 3 bộ phận: Đảng CSVN, Nhà nước CHXHCN Việt Nam và Mặt trận Tổ quốc Việt Nam cùng các tổ chức chính trị – xã hội; **không** bao gồm Đại sứ quán nước ngoài.'
          },
          {
            id: 'k25-q17', number: 17, label: 'Câu 17', points: 0.25, type: 'mcq',
            prompt: 'Tổng thu nhập từ hàng hóa và dịch vụ cuối cùng do công dân của một quốc gia tạo ra trong một năm (kể cả ở trong nước và nước ngoài) là chỉ tiêu',
            options: [
              'A. tổng thu nhập quốc dân bình quân đầu người.',
              'B. tổng thu nhập quốc dân (GNI).',
              'C. tổng sản phẩm quốc nội (GDP).',
              'D. tổng sản phẩm quốc nội bình quân đầu người.'
            ],
            answer: 'B',
            solution: '**Đáp án: B (tổng thu nhập quốc dân – GNI)**\n- GNI đo theo **quốc tịch công dân** (tạo ra cả ở trong và ngoài nước), còn GDP đo theo **lãnh thổ quốc gia**.'
          },
          {
            id: 'k25-q18', number: 18, label: 'Câu 18', points: 0.25, type: 'mcq',
            prompt: 'Việc doanh nghiệp đảm bảo kinh doanh hiệu quả, tạo ra nhiều việc làm, thu nhập và cơ sở phát triển cho người lao động, cung ứng nhiều sản phẩm có chất lượng cho người tiêu dùng là doanh nghiệp đang thực hiện trách nhiệm',
            options: ['A. nhân văn.', 'B. pháp lí.', 'C. thiện nguyện.', 'D. kinh tế.'],
            answer: 'D',
            solution: '**Đáp án: D (kinh tế)**\n- Sản xuất kinh doanh hiệu quả, tạo việc làm, thu nhập và cung ứng sản phẩm chất lượng là nội dung cốt lõi của **trách nhiệm kinh tế**.'
          },
          {
            id: 'k25-q19', number: 19, label: 'Câu 19', points: 0.25, type: 'mcq',
            prompt: 'Khi bắt đầu lập kế hoạch kinh doanh, bước khởi đầu quan trọng nhất mà chủ thể kinh doanh cần thực hiện là',
            options: [
              'A. xác định ý tưởng kinh doanh phù hợp.',
              'B. thanh lí tài sản cố định của doanh nghiệp.',
              'C. ngừng toàn bộ hoạt động khảo sát thị trường.',
              'D. bỏ qua việc phân tích rủi ro tài chính.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Quy trình lập kế hoạch kinh doanh bắt đầu từ bước **xác định định hướng, ý tưởng kinh doanh** phù hợp với nhu cầu thị trường và năng lực chủ thể.'
          },
          {
            id: 'k25-q20', number: 20, label: 'Câu 20', points: 0.25, type: 'mcq',
            prompt: 'Người dân phát biểu ý kiến, bày tỏ quan điểm xây dựng về các vấn đề kinh tế – xã hội tại hội nghị tiếp xúc cử tri là thực hiện quyền nào sau đây?',
            options: [
              'A. Quyền bất khả xâm phạm về chỗ ở.',
              'B. Quyền sở hữu trí tuệ.',
              'C. Quyền bí mật thư tín.',
              'D. Quyền tự do ngôn luận.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (Quyền tự do ngôn luận)**\n- Khớp bảng đáp án chính thức Mã 1001 (20-D) & ngân hàng câu hỏi chính thức 2025: phát biểu, bày tỏ quan điểm xây dựng đúng pháp luật là **quyền tự do ngôn luận**.'
          },
          {
            id: 'k25-q21', number: 21, label: 'Câu 21', points: 0.25, type: 'mcq',
            prompt: 'Hệ thống các quy tắc xử sự chung có tính bắt buộc do Nhà nước ban hành và được bảo đảm thực hiện bằng quyền lực nhà nước là khái niệm',
            options: ['A. pháp luật.', 'B. đạo đức.', 'C. phong tục.', 'D. hương ước.'],
            answer: 'A',
            solution: '**Đáp án: A (pháp luật)**\n- Khớp bảng đáp án chính thức Mã 1001 (21-A) & ngân hàng câu hỏi chính thức 2025.'
          },
          {
            id: 'k25-q22', number: 22, label: 'Câu 22', points: 0.25, type: 'mcq',
            prompt: 'Khi mức độ tăng giá hàng hóa và dịch vụ ở mức ba con số trở lên (vượt xa mức lạm phát phi mã), đồng tiền mất giá nghiêm trọng là biểu hiện của',
            options: ['A. siêu lạm phát.', 'B. lạm phát vừa phải.', 'C. giảm phát.', 'D. thiểu phát.'],
            answer: 'A',
            solution: '**Đáp án: A (siêu lạm phát)**\n- Khớp bảng đáp án chính thức Mã 1001 (22-A): lạm phát > 100%/năm (hoặc tăng rất nhanh vượt xa phi mã) gọi là **siêu lạm phát**.'
          },
          {
            id: 'k25-q23', number: 23, label: 'Câu 23', points: 0.25, type: 'mcq',
            prompt: 'Văn hóa tiêu dùng có tác động trực tiếp đến nội dung nào sau đây của các doanh nghiệp trên thị trường?',
            options: [
              'A. Cơ cấu tổ chức bộ máy hành chính nhà nước.',
              'B. Chiến lược kinh doanh và phát triển sản phẩm.',
              'C. Chính sách quốc phòng – an ninh quốc gia.',
              'D. Quy trình bầu cử đại biểu Quốc hội.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Khớp bảng đáp án chính thức Mã 1001 (23-B): văn hóa tiêu dùng định hướng thị hiếu khách hàng, tác động trực tiếp đến **chiến lược kinh doanh** của doanh nghiệp.'
          },
          {
            id: 'k25-q24', number: 24, label: 'Câu 24', points: 0.25, type: 'mcq',
            prompt: 'Hành vi nào sau đây của doanh nghiệp là vi phạm nghĩa vụ của người nộp thuế theo quy định của pháp luật?',
            options: [
              'A. Kê khai thuế trung thực, chính xác, đúng hạn.',
              'B. Lưu giữ sổ sách, chứng từ kế toán đúng quy định.',
              'C. Chấp hành quyết định kiểm tra, thanh tra thuế.',
              'D. Sử dụng hóa đơn thuế trái quy định để trốn thuế.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Khớp bảng đáp án chính thức Mã 1001 (24-D): sử dụng hóa đơn bất hợp pháp, hóa đơn khống là hành vi vi phạm nghiêm trọng nghĩa vụ nộp thuế.'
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
            id: 'k25-tf1', number: 1, label: 'Câu 1 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Công ty TM được cấp phép kinh doanh sản xuất nông sản sạch và phân bón sinh học. Quá trình hoạt động, công ty luôn kí hợp đồng lao động, đóng đầy đủ BHXH, BHYT, BHTN cho toàn bộ công nhân. Tuy nhiên, để giảm chi phí, phân xưởng số 2 của công ty đã bí mật xả nước thải chưa qua xử lí trực tiếp ra sông làm cá chết hàng loạt. Cơ quan chức năng đã lập biên bản xử phạt hành chính và yêu cầu khắc phục hậu quả.',
            prompt: 'Từ tình huống trên, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Công ty TM đã thực hiện tốt nghĩa vụ đóng bảo hiểm bắt buộc cho người lao động theo quy định của pháp luật.', answer: true },
              { key: 'b', text: 'Hành vi xả nước thải chưa qua xử lí ra sông của phân xưởng số 2 chỉ vi phạm trách nhiệm đạo đức, không vi phạm pháp luật.', answer: false },
              { key: 'c', text: 'Vì công ty TM đã đóng đủ thuế và bảo hiểm nên được miễn trách nhiệm bồi thường thiệt hại về môi trường.', answer: false },
              { key: 'd', text: 'Cơ quan chức năng lập biên bản xử phạt hành chính Công ty TM là hình thức áp dụng pháp luật.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 1001): a) ĐÚNG | b) SAI | c) SAI | d) ĐÚNG**
- **a) ĐÚNG:** Công ty ký HĐLĐ và đóng đủ BHXH, BHYT, BHTN là thực hiện đúng nghĩa vụ với người lao động.
- **b) SAI:** Xả nước thải chưa qua xử lý gây ô nhiễm nghiêm trọng là **vi phạm pháp luật về bảo vệ môi trường** (trách nhiệm pháp lý), không chỉ là đạo đức.
- **c) SAI:** Thực hiện tốt nghĩa vụ này không miễn trừ trách nhiệm pháp lý và nghĩa vụ bồi thường thiệt hại khi vi phạm pháp luật môi trường.
- **d) ĐÚNG:** Cơ quan nhà nước có thẩm quyền ra quyết định xử phạt hành chính là hình thức **áp dụng pháp luật**.`
          },
          {
            id: 'k25-tf2', number: 2, label: 'Câu 2 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Vợ chồng anh M và chị N cùng mở cửa hàng kinh doanh đặc sản vùng miền theo mô hình hộ kinh doanh cá thể có đăng kí hợp pháp. Khi doanh thu tăng cao, anh M tự ý lấy 300 triệu đồng từ tài khoản tiết kiệm chung của hai vợ chồng cho bạn vay không hỏi ý kiến chị N. Biết chuyện, chị N bức xúc lớn tiếng xúc phạm danh dự anh M trước mặt nhiều khách hàng và tự ý đóng cửa không nộp thuế quý II đúng hạn.',
            prompt: 'Từ tình huống trên, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Anh M có toàn quyền tự ý cho vay 300 triệu đồng từ tài sản chung của hai vợ chồng mà không cần bàn bạc với chị N.', answer: false },
              { key: 'b', text: 'Hành vi xúc phạm danh dự anh M trước mặt khách hàng của chị N vi phạm quyền bình đẳng trong hôn nhân và gia đình.', answer: true },
              { key: 'c', text: 'Việc tự ý không nộp thuế quý II đúng hạn của chị N là vi phạm nghĩa vụ của công dân trong kinh doanh.', answer: true },
              { key: 'd', text: 'Vợ chồng anh M và chị N có quyền bình đẳng trong việc sở hữu, sử dụng và định đoạt tài sản chung hợp pháp.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 1001): a) SAI | b) ĐÚNG | c) ĐÚNG | d) ĐÚNG**
- **a) SAI:** Giao dịch liên quan đến tài sản chung có giá trị lớn của vợ chồng phải có sự thỏa thuận của cả hai.
- **b) ĐÚNG:** Vợ chồng có nghĩa vụ tôn trọng, giữ gìn danh dự, nhân phẩm, uy tín cho nhau.
- **c) ĐÚNG:** Nộp thuế đầy đủ, đúng hạn là nghĩa vụ bắt buộc của chủ thể kinh doanh.
- **d) ĐÚNG:** Theo Luật Hôn nhân và Gia đình, vợ chồng bình đẳng trong sở hữu, sử dụng, định đoạt tài sản chung.`
          },
          {
            id: 'k25-tf3', number: 3, label: 'Câu 3 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Trong bối cảnh hội nhập CPTPP, Công ty Dệt may X đã chủ động đầu tư dây chuyền tự động hóa, áp dụng tiêu chuẩn sản xuất xanh và truy xuất nguồn gốc nguyên liệu rõ ràng. Nhờ vậy, kim ngạch xuất khẩu của công ty sang thị trường Canada và Nhật Bản tăng 35% trong năm 2024. Tuy nhiên, một số công nhân lớn tuổi chưa kịp đào tạo kĩ năng vận hành máy tự động đã phải tạm nghỉ việc để chuyển đổi nghề.',
            prompt: 'Từ tình huống trên, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Công ty X đầu tư sản xuất xanh và truy xuất nguồn gốc thể hiện sự chủ động thích ứng với yêu cầu của hội nhập kinh tế quốc tế.', answer: true },
              { key: 'b', text: 'Tình trạng một số công nhân mất việc do thay đổi công nghệ tự động hóa là biểu hiện của thất nghiệp chu kì.', answer: false },
              { key: 'c', text: 'Việc tham gia CPTPP buộc các doanh nghiệp Việt Nam phải từ bỏ hoàn toàn thị trường nội địa.', answer: false },
              { key: 'd', text: 'Những công nhân đã đóng bảo hiểm thất nghiệp đủ điều kiện theo luật có thể được hỗ trợ học nghề để chuyển đổi việc làm.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 1001): a) ĐÚNG | b) SAI | c) SAI | d) ĐÚNG**
- **a) ĐÚNG:** Đáp ứng quy tắc xuất xứ và tiêu chuẩn xanh giúp tận dụng ưu đãi thuế quan của CPTPP.
- **b) SAI:** Mất việc do thay đổi cơ cấu sản xuất, công nghệ tự động hóa khiến kĩ năng không còn phù hợp là **thất nghiệp cơ cấu**, không phải thất nghiệp chu kì.
- **c) SAI:** Hội nhập KTQT mở rộng thị trường xuất khẩu song song với phát triển thị trường nội địa.
- **d) ĐÚNG:** Hỗ trợ đào tạo, học nghề là quyền lợi quan trọng của người tham gia bảo hiểm thất nghiệp.`
          },
          {
            id: 'k25-tf4', number: 4, label: 'Câu 4 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Thực hiện chính sách an sinh xã hội, tỉnh K đã triển khai đồng bộ các chương trình hỗ trợ vay vốn ưu đãi cho hộ cận nghèo, cấp thẻ bảo hiểm y tế miễn phí cho người dân tộc thiểu số ở vùng đặc biệt khó khăn và xây dựng quỹ cứu trợ đột xuất khi có thiên tai. Đồng thời, chính quyền tỉnh K công khai ngân sách hỗ trợ trên cổng thông tin điện tử để người dân giám sát.',
            prompt: 'Từ tình huống trên, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Việc hỗ trợ vay vốn ưu đãi cho hộ cận nghèo thuộc chính sách hỗ trợ việc làm, thu nhập và giảm nghèo.', answer: true },
              { key: 'b', text: 'Cấp thẻ bảo hiểm y tế miễn phí cho đồng bào vùng khó khăn góp phần bảo đảm dịch vụ xã hội cơ bản về chăm sóc sức khỏe.', answer: true },
              { key: 'c', text: 'Quỹ cứu trợ khi xảy ra thiên tai thuộc chính sách trợ giúp xã hội thường xuyên.', answer: false },
              { key: 'd', text: 'Công khai ngân sách hỗ trợ để người dân giám sát góp phần bảo đảm quyền tham gia quản lí nhà nước và xã hội của công dân.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 1001): a) ĐÚNG | b) ĐÚNG | c) SAI | d) ĐÚNG**
- **a) ĐÚNG:** Tín dụng ưu đãi cho hộ nghèo/cận nghèo thuộc chính sách việc làm, thu nhập và giảm nghèo bền vững.
- **b) ĐÚNG:** Y tế là một trong các dịch vụ xã hội cơ bản trong hệ thống an sinh xã hội.
- **c) SAI:** Cứu trợ thiên tai, lũ lụt là **trợ giúp xã hội đột xuất**, không phải thường xuyên.
- **d) ĐÚNG:** Giám sát việc thực hiện chính sách, ngân sách địa phương thể hiện quyền tham gia quản lý nhà nước và xã hội của công dân.`
          }
        ]
      }
    ]
  },
  {
    id: 'ktpl-2026',
    subject: 'ktpl',
    subjectName: 'Giáo dục Kinh tế và Pháp luật',
    year: 2026,
    code: '1026',
    examDate: '12/06/2026',
    durationMinutes: 50,
    totalPages: 4,
    curriculum: 'Chương trình GDPT 2018',
    title: 'Đề thi Chính thức THPT Quốc gia 2026 – Môn Kinh tế & Pháp luật (Mã 1026)',
    subtitle: '24 câu trắc nghiệm (6,0đ) + 4 câu tình huống Đúng/Sai (4,0đ) • Hoàn vốn kinh doanh, Công nghiệp hỗ trợ 2025, Trốn thuế & BHTN',
    sourceNote: 'Đối chiếu 100% bảng đáp án chính thức Mã đề 1026 kỳ thi Tốt nghiệp THPT sáng 12/06/2026 (Bộ GD&ĐT).',
    overviewDiagramSvg: KTPL_2026_CHART_SVG,
    passages: [
      {
        id: 'k26-p-1-2',
        title: 'Đọc thông tin sau đây và trả lời các câu hỏi 1, 2:',
        boxStyle: 'source',
        paragraphs: [
          'Tại điểm bầu cử đại biểu Quốc hội và Hội đồng nhân dân các cấp ở xã X, chị S đã trao đổi để cụ M đồng ý lựa chọn ứng cử viên theo ý của chị, sau đó chị tự viết phiếu của mình đồng thời viết thay phiếu cho cụ M rồi bỏ vào hòm phiếu. Anh T phát hiện và báo Tổ trưởng Tổ bầu cử là anh P nhưng anh P không xử lí.'
        ]
      },
      {
        id: 'k26-p-15-16',
        title: 'Đọc thông tin sau đây và trả lời các câu hỏi 15, 16:',
        boxStyle: 'source',
        paragraphs: [
          'Theo số liệu của Cục Thống kê, năm 2025, chỉ số sản xuất công nghiệp tăng 9,2% so với cùng kì năm trước. Cả nước hiện có gần 7.000 doanh nghiệp công nghiệp hỗ trợ, tập trung ở các ngành cơ khí, ô tô, điện - điện tử, dệt may và công nghệ cao. Trong số đó, chỉ gần 300 doanh nghiệp tham gia chuỗi cung ứng của các tập đoàn nước ngoài. Tỉ lệ nội địa hóa của nhiều ngành chỉ đạt 30% – 40%, thấp hơn mục tiêu mà Chính phủ đặt ra.'
        ]
      },
      {
        id: 'k26-p-20-21',
        title: 'Đọc thông tin sau đây và trả lời các câu hỏi 20, 21:',
        boxStyle: 'source',
        paragraphs: [
          'Sau khi khảo sát nhu cầu của sinh viên, cán bộ và nhân viên quanh khu vực trường Đại học X, chị H dự định mở một cửa hàng bán đồ uống kết hợp không gian làm việc. Chị xác định số vốn đầu tư là 600 triệu đồng và tổng chi phí hàng tháng là 50 triệu đồng. Đồng thời, chị xây dựng thực đơn đồ uống phong phú, chú trọng trang trí không gian cửa hàng theo nhiều phong cách khác nhau. Ngoài ra, chị tập trung vào nhóm khách hàng từ 20 tuổi đến 45 tuổi, xây dựng các chương trình khuyến mại và dự kiến hoàn vốn đầu tư ban đầu sau 10 tháng.'
        ]
      }
    ],
    sections: [
      {
        id: 'part1',
        title: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (24 câu – 6,0 điểm)',
        instruction: 'Thí sinh trả lời từ câu 1 đến câu 24. Mỗi câu hỏi thí sinh chỉ chọn một phương án (0,25 điểm/câu).',
        type: 'mcq',
        questions: [
          {
            id: 'k26-q1', number: 1, label: 'Câu 1 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-1-2',
            prompt: 'Trong tình huống trên, việc làm nào sau đây thực hiện đúng nguyên tắc trực tiếp trong bầu cử?',
            options: [
              'A. Chị S tự viết phiếu bầu của mình và bỏ phiếu vào hòm phiếu.',
              'B. Chị S viết phiếu bầu thay cho cụ M và bỏ vào hòm phiếu.',
              'C. Chị S trao đổi để cụ M chọn ứng cử viên theo ý của chị.',
              'D. Anh P không xử lí hành vi viết phiếu bầu hộ tại tổ bầu cử.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Nguyên tắc bầu cử trực tiếp yêu cầu cử tri tự mình đi bầu, tự viết và bỏ lá phiếu của mình vào hòm phiếu; việc chị S viết hộ cụ M vi phạm nguyên tắc trực tiếp.'
          },
          {
            id: 'k26-q2', number: 2, label: 'Câu 2 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-1-2',
            prompt: 'Các hành vi vi phạm trong tình huống trên dẫn đến hậu quả nào sau đây?',
            options: [
              'A. Làm giảm tính công bằng và dân chủ trong bầu cử.',
              'B. Nâng cao uy tín của Tổ bầu cử tại địa phương.',
              'C. Bảo đảm tuyệt đối nguyên tắc bỏ phiếu kín.',
              'D. Khuyến khích sự tham gia tự nguyện của mọi cử tri.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Can thiệp ý chí cử tri, viết hộ phiếu bầu và thiếu trách nhiệm của Tổ trưởng làm sai lệch ý chí cử tri, **giảm tính công bằng trong bầu cử**.'
          },
          {
            id: 'k26-q3', number: 3, label: 'Câu 3', points: 0.25, type: 'mcq',
            prompt: 'Yếu tố nào sau đây KHÔNG ảnh hưởng trực tiếp đến lượng cung hàng hóa trên thị trường?',
            options: [
              'A. Giá cả các yếu tố đầu vào của sản xuất.',
              'B. Thị hiếu của người tiêu dùng.',
              'C. Trình độ khoa học – công nghệ sản xuất.',
              'D. Số lượng người bán trên thị trường.'
            ],
            answer: 'B',
            solution: '**Đáp án: B (Thị hiếu của người tiêu dùng)**\n- Thị hiếu người tiêu dùng ảnh hưởng trực tiếp đến **lượng cầu**, không phải lượng cung.'
          },
          {
            id: 'k26-q4', number: 4, label: 'Câu 4', points: 0.25, type: 'mcq',
            prompt: 'Việc làm nào sau đây phù hợp với nguyên tắc cơ bản của pháp luật quốc tế?',
            options: [
              'A. Một quốc gia xác định chiều rộng lãnh hải của mình là 14 hải lí kể từ đường cơ sở.',
              'B. Một quốc gia sử dụng tàu quân sự đi qua vùng tiếp giáp lãnh hải của quốc gia ven biển khác.',
              'C. Một quốc gia tiến hành khám xét nơi ở của viên chức ngoại giao một quốc gia khác.',
              'D. Một quốc gia trao quyền cư trú cho người nước ngoài phạm tội ác quốc tế.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Theo UNCLOS 1982: lãnh hải tối đa 12 hải lí (loại A); nhà ở viên chức ngoại giao bất khả xâm phạm (loại C); không cho cư trú tội phạm quốc tế (loại D). Vùng tiếp giáp lãnh hải nằm ngoài lãnh hải, tàu thuyền (kể cả tàu quân sự) được quyền tự do hàng hải đi qua miễn tuân thủ quy định hải quan, thuế, y tế, nhập cư.'
          },
          {
            id: 'k26-q5', number: 5, label: 'Câu 5', points: 0.25, type: 'mcq',
            prompt: 'Trong quá trình hoạt động, các cá nhân, cơ quan, tổ chức trong hệ thống chính trị đều phải tuân thủ quy định của pháp luật thể hiện trực tiếp nguyên tắc hoạt động nào sau đây của hệ thống chính trị nước CHXHCN Việt Nam?',
            options: [
              'A. Pháp chế xã hội chủ nghĩa.',
              'B. Tập trung dân chủ.',
              'C. Quyền lực nhà nước thuộc về Nhân dân.',
              'D. Đảm bảo sự lãnh đạo của Đảng Cộng sản Việt Nam.'
            ],
            answer: 'A',
            solution: '**Đáp án: A (Pháp chế xã hội chủ nghĩa)**\n- Tuân thủ nghiêm chỉnh Hiến pháp và pháp luật trong tổ chức và hoạt động là nguyên tắc **pháp chế XHCN**.'
          },
          {
            id: 'k26-q6', number: 6, label: 'Câu 6', points: 0.25, type: 'mcq',
            prompt: 'Nội dung nào sau đây đúng với quy định tại Hiến pháp năm 2013 về quyền tự do kinh doanh của công dân?',
            options: [
              'A. Công dân có quyền tự do kinh doanh trong và ngoài nước mà không cần xin phép.',
              'B. Công dân có quyền tự do kinh doanh bất cứ ngành nghề nào phù hợp nhu cầu của mình.',
              'C. Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm.',
              'D. Mọi công dân chỉ được phép kinh doanh trong lĩnh vực nông nghiệp truyền thống.'
            ],
            answer: 'C',
            solution: '**Đáp án: C**\n- Theo Điều 33 Hiến pháp 2013: *"Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm."*'
          },
          {
            id: 'k26-q7', number: 7, label: 'Câu 7', points: 0.25, type: 'mcq',
            prompt: 'Việc làm nào sau đây của các nước thành viên KHÔNG phù hợp với nguyên tắc chung của Tổ chức Thương mại Thế giới (WTO)?',
            options: [
              'A. Áp dụng mức thuế nhập khẩu ngang nhau đối với cùng sản phẩm tương tự từ các nước thành viên.',
              'B. Áp dụng trợ cấp xuất khẩu để bán hàng ra nước ngoài với giá thấp hơn giá trong nước.',
              'C. Quy định các khoản thu nội địa đối với hàng nhập khẩu bằng mức áp dụng cho sản phẩm nội địa.',
              'D. Công khai minh bạch các quy định, chính sách thương mại liên quan đến xuất nhập khẩu.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- A (MFN – Đối xử tối huệ quốc), C (NT – Đối xử quốc gia), D (Minh bạch) đều là nguyên tắc chuẩn của WTO; còn **trợ cấp xuất khẩu để bán phá giá** vi phạm nguyên tắc cạnh tranh công bằng.'
          },
          {
            id: 'k26-q8', number: 8, label: 'Câu 8', points: 0.25, type: 'mcq',
            prompt: 'Việc làm nào sau đây thực hiện KHÔNG đúng quy định của pháp luật về bình đẳng giới?',
            options: [
              'A. Ưu đãi thuế cho doanh nghiệp sử dụng nhiều lao động nam.',
              'B. Hỗ trợ tín dụng cho lao động nữ khu vực nông thôn.',
              'C. Giải quyết cho lao động nam nghỉ việc hưởng chế độ thai sản khi vợ sinh con.',
              'D. Ưu tiên bồi dưỡng nâng cao năng lực cho lao động nữ.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Luật Bình đẳng giới quy định biện pháp thúc đẩy bình đẳng giới gồm ưu đãi thuế, tài chính cho doanh nghiệp sử dụng nhiều **lao động nữ**, không phải lao động nam.'
          },
          {
            id: 'k26-q9', number: 9, label: 'Câu 9', points: 0.25, type: 'mcq',
            prompt: 'Nội dung nào sau đây thể hiện công dân bình đẳng về NGHĨA VỤ trước pháp luật?',
            options: [
              'A. Công dân được tự do đi lại và cư trú trong nước.',
              'B. Công dân được sử dụng tiếng nói, chữ viết của dân tộc mình.',
              'C. Công dân được tiếp cận thông tin, hội họp, lập hội.',
              'D. Công dân phải tham gia giữ gìn trật tự, an toàn xã hội.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- A, B, C là **quyền** của công dân; chỉ **D** (*phải tham gia giữ gìn trật tự, an toàn xã hội*) là **nghĩa vụ**.'
          },
          {
            id: 'k26-q10', number: 10, label: 'Câu 10', points: 0.25, type: 'mcq',
            prompt: 'Hiện nay, người tiêu dùng có xu hướng ưu tiên sử dụng các sản phẩm đồ uống có nguồn gốc từ tự nhiên thay thế các loại đồ uống công nghiệp. Từ thực trạng này, quyết định nào sau đây của chủ thể sản xuất là phù hợp nhất với quan hệ cung – cầu?',
            options: [
              'A. Mở rộng tối đa dây chuyền sản xuất đồ uống công nghiệp có ga.',
              'B. Giữ nguyên mẫu mã cũ và tăng mạnh giá bán đồ uống công nghiệp.',
              'C. Thu hẹp sản xuất đồ uống công nghiệp, đầu tư mở rộng dòng đồ uống từ tự nhiên.',
              'D. Ngừng toàn bộ hoạt động nghiên cứu thị hiếu khách hàng.'
            ],
            answer: 'C',
            solution: '**Đáp án: C**\n- Vận dụng quy luật cung – cầu: khi cầu đồ uống tự nhiên tăng và cầu đồ uống công nghiệp giảm, chủ thể sản xuất cần **thu hẹp sản xuất đồ uống công nghiệp và mở rộng sản xuất đồ uống tự nhiên**.'
          },
          {
            id: 'k26-q11', number: 11, label: 'Câu 11', points: 0.25, type: 'mcq',
            prompt: 'Nhà nước hỗ trợ tiền sinh hoạt phí hằng tháng cho người từ đủ 75 tuổi trở lên không có lương hưu hoặc trợ cấp bảo hiểm xã hội là thể hiện chính sách an sinh xã hội nào sau đây?',
            options: [
              'A. Chính sách trợ giúp xã hội thường xuyên.',
              'B. Chính sách bảo đảm các dịch vụ xã hội cơ bản.',
              'C. Chính sách hỗ trợ việc làm và thu nhập.',
              'D. Chính sách trợ giúp xã hội đột xuất.'
            ],
            answer: 'A',
            solution: '**Đáp án: A (Chính sách trợ giúp xã hội thường xuyên)**\n- Cập nhật Luật BHXH 2024 (hiệu lực 01/7/2025): trợ cấp hằng tháng cho người từ đủ 75 tuổi không có lương hưu là **trợ giúp xã hội thường xuyên** (trợ cấp hưu trí xã hội).'
          },
          {
            id: 'k26-q12', number: 12, label: 'Câu 12', points: 0.25, type: 'mcq',
            prompt: 'Trường hợp nhiều người lao động bị mất việc làm do nhà máy chuyển đổi quy trình sản xuất từ thủ công sang dây chuyền tự động hóa là biểu hiện của loại hình thất nghiệp nào sau đây?',
            options: [
              'A. Thất nghiệp chu kì.',
              'B. Thất nghiệp tạm thời.',
              'C. Thất nghiệp cơ cấu.',
              'D. Thất nghiệp thời vụ.'
            ],
            answer: 'C',
            solution: '**Đáp án: C (Thất nghiệp cơ cấu)**\n- Mất việc do sự thay đổi cơ cấu kinh tế, công nghệ khiến trình độ kĩ năng người lao động không còn đáp ứng nhu cầu mới là **thất nghiệp cơ cấu**.'
          },
          {
            id: 'k26-q13', number: 13, label: 'Câu 13', points: 0.25, type: 'mcq',
            prompt: 'Theo quy định của pháp luật, nội dung nào sau đây thể hiện QUYỀN của người tham gia bảo hiểm xã hội?',
            options: [
              'A. Đóng bảo hiểm xã hội đầy đủ theo mức quy định.',
              'B. Khiếu nại, tố cáo về bảo hiểm xã hội theo quy định của pháp luật.',
              'C. Kê khai chính xác, trung thực thông tin đăng kí tham gia bảo hiểm.',
              'D. Bảo quản sổ bảo hiểm xã hội theo đúng quy định.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- A, C, D là **nghĩa vụ**; **B** (khiếu nại, tố cáo về BHXH) là **quyền** của người tham gia bảo hiểm xã hội.'
          },
          {
            id: 'k26-q14', number: 14, label: 'Câu 14', points: 0.25, type: 'mcq',
            prompt: 'Một trong những vai trò quan trọng của tín dụng đối với nền kinh tế là',
            options: [
              'A. giảm sự cạnh tranh trên thị trường.',
              'B. giảm thuế cho doanh nghiệp.',
              'C. gia tăng chi phí quản lí của ngân hàng.',
              'D. huy động vốn cho nền kinh tế.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (huy động vốn cho nền kinh tế)**\n- Tín dụng góp phần tập trung, phân bổ và **huy động nguồn vốn nhàn rỗi** phục vụ đầu tư phát triển kinh tế.'
          },
          {
            id: 'k26-q15', number: 15, label: 'Câu 15 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-15-16',
            prompt: 'Thông tin trên phản ánh thách thức nào sau đây của nền kinh tế Việt Nam trong quá trình hội nhập?',
            options: [
              'A. Người lao động ở các khu công nghiệp chưa đạt tiêu chuẩn trong đào tạo nghề.',
              'B. Sự tham gia của doanh nghiệp nội địa vào mạng lưới sản xuất toàn cầu còn hạn chế.',
              'C. Chi phí vận tải cao hơn so với các đối tác cạnh tranh.',
              'D. Các tiêu chuẩn cao về môi trường làm giảm lợi nhuận của các doanh nghiệp nội địa.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Số liệu thực tế: trong gần 7.000 doanh nghiệp công nghiệp hỗ trợ chỉ có gần 300 doanh nghiệp tham gia chuỗi cung ứng tập đoàn nước ngoài và tỉ lệ nội địa hóa mới đạt 30%–40%.'
          },
          {
            id: 'k26-q16', number: 16, label: 'Câu 16 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-15-16',
            prompt: 'Chính sách nào sau đây của Nhà nước trực tiếp góp phần giải quyết thách thức trên?',
            options: [
              'A. Tăng thuế xuất khẩu đối với nguyên liệu thô.',
              'B. Giảm giá điện và nguyên liệu đầu vào cho doanh nghiệp nội địa.',
              'C. Áp dụng thuế quan cao để bảo vệ hàng hóa sản xuất trong nước.',
              'D. Hỗ trợ vốn và công nghệ cho doanh nghiệp nội địa.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Để doanh nghiệp công nghiệp hỗ trợ đủ năng lực tham gia chuỗi cung ứng toàn cầu, giải pháp trực tiếp và phù hợp cam kết quốc tế là **hỗ trợ vốn và đổi mới công nghệ**.'
          },
          {
            id: 'k26-q17', number: 17, label: 'Câu 17', points: 0.25, type: 'mcq',
            prompt: 'Công dân Việt Nam muốn hưởng chế độ hưu trí, chế độ tử tuất thì phải tham gia loại hình bảo hiểm nào sau đây?',
            options: [
              'A. Bảo hiểm thương mại.',
              'B. Bảo hiểm thất nghiệp.',
              'C. Bảo hiểm xã hội.',
              'D. Bảo hiểm y tế.'
            ],
            answer: 'C',
            solution: '**Đáp án: C (Bảo hiểm xã hội)**\n- Chế độ hưu trí và tử tuất là hai chế độ cơ bản của **bảo hiểm xã hội** (cả bắt buộc và tự nguyện).'
          },
          {
            id: 'k26-q18', number: 18, label: 'Câu 18', points: 0.25, type: 'mcq',
            prompt: 'Việt Nam tham gia Hiệp định Thương mại tự do Việt Nam – Liên minh châu Âu (EVFTA) là hình thức hội nhập kinh tế quốc tế ở cấp độ nào sau đây?',
            options: [
              'A. Hội nhập kinh tế toàn cầu.',
              'B. Hội nhập kinh tế song phương.',
              'C. Hội nhập kinh tế nội địa.',
              'D. Hội nhập kinh tế địa phương.'
            ],
            answer: 'B',
            solution: '**Đáp án: B (Hội nhập kinh tế song phương)**\n- EVFTA được ký kết trực tiếp giữa hai bên (Việt Nam và Liên minh châu Âu) là **hội nhập kinh tế song phương**.'
          },
          {
            id: 'k26-q19', number: 19, label: 'Câu 19', points: 0.25, type: 'mcq',
            prompt: 'Theo quy định của pháp luật, nội dung nào sau đây thể hiện quyền SỬ DỤNG tài sản của công dân?',
            options: [
              'A. Hưởng hoa lợi, lợi tức từ tài sản.',
              'B. Bán, tặng cho hoặc thừa kế tài sản.',
              'C. Nắm giữ, chi phối trực tiếp tài sản.',
              'D. Tiêu hủy tài sản thuộc sở hữu của mình.'
            ],
            answer: 'A',
            solution: '**Đáp án: A**\n- Quyền **sử dụng** là quyền khai thác công dụng, hưởng hoa lợi, lợi tức từ tài sản (B, D là quyền định đoạt; C là quyền chiếm hữu).'
          },
          {
            id: 'k26-q20', number: 20, label: 'Câu 20 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-20-21',
            prompt: 'Để hoàn vốn đầu tư ban đầu sau 10 tháng, chị H cần đạt doanh thu trung bình mỗi tháng là',
            options: [
              'A. 60 triệu đồng.',
              'B. 65 triệu đồng.',
              'C. 120 triệu đồng.',
              'D. 110 triệu đồng.'
            ],
            answer: 'D',
            solution: '**Đáp án: D (110 triệu đồng)**\n- Để hoàn vốn $600$ triệu đồng trong $10$ tháng, lợi nhuận ròng mỗi tháng cần đạt: $\\frac{600}{10} = 60$ triệu đồng/tháng.\n- Tổng chi phí vận hành mỗi tháng là $50$ triệu đồng.\n- Suy ra doanh thu trung bình mỗi tháng cần đạt:\n$$60 + 50 = 110\\text{ triệu đồng/tháng}.$$'
          },
          {
            id: 'k26-q21', number: 21, label: 'Câu 21 (Theo thông tin)', points: 0.25, type: 'mcq',
            passageRef: 'k26-p-20-21',
            prompt: 'Trong tình huống trên, chị H đã thực hiện các bước nào sau đây trong lập kế hoạch kinh doanh?',
            options: [
              'A. Xác định chiến lược kinh doanh; đánh giá rủi ro trong kinh doanh; xác định mục tiêu kinh doanh.',
              'B. Xác định ý tưởng kinh doanh; phân tích điều kiện kinh doanh; xác định chiến lược kinh doanh.',
              'C. Xác định chiến lược kinh doanh; phân tích điều kiện kinh doanh; điều chỉnh kế hoạch kinh doanh.',
              'D. Xác định ý tưởng kinh doanh; đánh giá rủi ro trong kinh doanh; điều chỉnh kế hoạch kinh doanh.'
            ],
            answer: 'B',
            solution: '**Đáp án: B**\n- Mở cửa hàng đồ uống kết hợp không gian làm việc (**xác định ý tưởng**) → khảo sát nhu cầu, vốn 600 triệu, chi phí 50 triệu, nhóm khách 20–45 tuổi (**phân tích điều kiện**) → xây dựng thực đơn, trang trí, khuyến mại (**xác định chiến lược**).'
          },
          {
            id: 'k26-q22', number: 22, label: 'Câu 22', points: 0.25, type: 'mcq',
            prompt: 'Việc làm nào sau đây của công dân là THI HÀNH pháp luật?',
            options: [
              'A. Khiếu nại quyết định buộc thôi việc.',
              'B. Lập biên bản xử phạt người vi phạm.',
              'C. Lấn chiếm đất có danh lam thắng cảnh.',
              'D. Phân loại chất thải rắn sinh hoạt tại nguồn.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Chủ động thực hiện nghĩa vụ mà pháp luật quy định phải làm (phân loại rác tại nguồn theo Luật Bảo vệ môi trường) là **thi hành pháp luật** (A là sử dụng PL, B là áp dụng PL, C là vi phạm PL).'
          },
          {
            id: 'k26-q23', number: 23, label: 'Câu 23', points: 0.25, type: 'mcq',
            prompt: 'Nội dung nào sau đây thể hiện đặc điểm của loại hình bảo hiểm xã hội tự nguyện?',
            options: [
              'A. Chỉ áp dụng bắt buộc cho người có hợp đồng lao động từ 1 tháng trở lên.',
              'B. Người tham gia được hưởng đầy đủ chế độ ốm đau và tai nạn lao động.',
              'C. Người sử dụng lao động phải đóng toàn bộ mức phí cho người tham gia.',
              'D. Người tham gia được lựa chọn mức đóng và phương thức đóng phù hợp với thu nhập.'
            ],
            answer: 'D',
            solution: '**Đáp án: D**\n- Đặc điểm cốt lõi của **BHXH tự nguyện** là người lao động tự do được quyền lựa chọn mức đóng và phương thức đóng phù hợp thu nhập (chế độ chủ yếu là hưu trí, tử tuất và trợ cấp thai sản theo Luật BHXH mới).'
          },
          {
            id: 'k26-q24', number: 24, label: 'Câu 24', points: 0.25, type: 'mcq',
            prompt: 'Nhà nước khẩn trương hỗ trợ gạo, nước sạch và nhu yếu phẩm cho người dân vùng bị ngập lụt nặng do bão là thực hiện chính sách an sinh xã hội nào sau đây?',
            options: [
              'A. Chính sách trợ giúp xã hội đột xuất.',
              'B. Chính sách trợ giúp xã hội thường xuyên.',
              'C. Chính sách bảo hiểm thất nghiệp.',
              'D. Chính sách đào tạo nghề dài hạn.'
            ],
            answer: 'A',
            solution: '**Đáp án: A (Chính sách trợ giúp xã hội đột xuất)**\n- Cứu trợ khẩn cấp lương thực, nhu yếu phẩm khi xảy ra thiên tai, bão lũ là **trợ giúp xã hội đột xuất**.'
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
            id: 'k26-tf1', number: 1, label: 'Câu 1 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Công ty Y được cấp phép kinh doanh trong lĩnh vực sản xuất túi phân hủy sinh học. Cuối năm, công ty công bố doanh thu 25 tỉ đồng nhưng doanh thu thực tế là 30 tỉ đồng. Thực hiện quyết định thanh tra thuế, cơ quan thuế kết luận Công ty Y đã kê khai sai doanh thu, sử dụng hóa đơn khống để giảm số tiền thuế phải nộp. Ngoài ra, Công ty Y quảng cáo sản phẩm đạt tiêu chuẩn phân hủy sinh học theo quy định, nhưng kết quả kiểm định từ cơ quan quản lí môi trường cho thấy sản phẩm vẫn chứa 50% nhựa khó phân hủy, không đáp ứng tiêu chuẩn môi trường.',
            prompt: 'Từ tình huống trên về Công ty Y, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Công ty Y đã làm thất thoát 05 tỉ đồng tiền thuế của ngân sách nhà nước.', answer: false },
              { key: 'b', text: 'Công ty Y không có quyền khiếu nại quyết định của cơ quan thuế vì đã có việc làm trái pháp luật.', answer: false },
              { key: 'c', text: 'Công ty Y chưa thực hiện đúng nghĩa vụ bảo vệ quyền lợi của người tiêu dùng.', answer: true },
              { key: 'd', text: 'Công ty Y vi phạm nghĩa vụ nộp thuế do không đăng kí thuế và chậm nộp thuế.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 1026): a) SAI | b) SAI | c) ĐÚNG | d) SAI**
- **a) SAI:** $30 - 25 = 5$ tỉ đồng là phần **doanh thu khai thiếu**, KHÔNG phải số tiền thuế thất thoát (tiền thuế chỉ bằng tỉ lệ thuế suất trên phần doanh thu/lợi nhuận chênh lệch).
- **b) SAI:** Theo Luật Khiếu nại và Luật Quản lý thuế, tổ chức/cá nhân vẫn có quyền khiếu nại quyết định hành chính nếu cho rằng quyết định đó chưa đúng hoặc xâm phạm lợi ích hợp pháp.
- **c) ĐÚNG:** Quảng cáo sai sự thật về chất lượng sản phẩm (chứa 50% nhựa khó phân hủy) vi phạm nghĩa vụ bảo vệ quyền lợi người tiêu dùng và trách nhiệm môi trường.
- **d) SAI:** Công ty vi phạm ở hành vi **kê khai sai doanh thu và dùng hóa đơn khống để trốn thuế**, không phải "không đăng kí thuế" hay "chậm nộp thuế".`
          },
          {
            id: 'k26-tf2', number: 2, label: 'Câu 2 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Nước X và nước Y đều là thành viên của Tổ chức Thương mại Thế giới (WTO) và đã kí kết một Hiệp định Thương mại tự do (FTA) song phương. Theo cam kết, nước X giảm thuế nhập khẩu về 0% đối với mặt hàng cà phê từ nước Y, nhưng vẫn áp mức thuế 10% đối với cà phê nhập khẩu từ các nước thành viên khác trong WTO. Điều này góp phần gia tăng nhanh số lượng đơn hàng xuất, nhập khẩu cà phê giữa hai nước và thúc đẩy doanh nghiệp hai bên nâng cao chất lượng sản phẩm.',
            prompt: 'Từ tình huống trên về thương mại quốc tế (WTO & FTA), nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Việc nước X áp thuế 0% cho cà phê nước Y theo Hiệp định FTA song phương là phù hợp với ngoại lệ của nguyên tắc Đối xử tối huệ quốc (MFN) trong WTO.', answer: true },
              { key: 'b', text: 'Hành động giảm thuế nhập khẩu về 0% riêng cho nước Y chứng tỏ nước X đã vi phạm nghiêm trọng nguyên tắc của WTO.', answer: false },
              { key: 'c', text: 'Hiệp định Thương mại tự do giữa nước X và nước Y đã góp phần mở rộng thị trường xuất nhập khẩu cà phê cho doanh nghiệp hai nước.', answer: true },
              { key: 'd', text: 'Việc kí kết FTA giữa nước X và nước Y là biểu hiện của hội nhập kinh tế song phương.', answer: true }
            ],
            solution: `**Đáp án chính thức (Mã 1026): a) ĐÚNG | b) SAI | c) ĐÚNG | d) ĐÚNG**
- **a) ĐÚNG & b) SAI:** WTO cho phép **ngoại lệ của nguyên tắc MFN** đối với các khu vực mậu dịch tự do (FTA) và liên minh thuế quan: các nước ký FTA được dành ưu đãi thuế quan 0% riêng cho nhau mà không phải áp dụng đại trà cho mọi thành viên WTO.
- **c) ĐÚNG:** Thông tin nêu rõ ưu đãi thuế 0% giúp gia tăng nhanh đơn hàng xuất, nhập khẩu cà phê giữa hai nước.
- **d) ĐÚNG:** FTA ký giữa hai quốc gia X và Y thuộc cấp độ **hội nhập kinh tế song phương**.`
          },
          {
            id: 'k26-tf3', number: 3, label: 'Câu 3 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Bà Q thành lập Công ty X chuyên chế biến hải sản sấy khô. Để đầu tư xây dựng nhà xưởng, bà Q tự thế chấp mảnh vườn bố mẹ bà đã tặng cho hai vợ chồng. Bà Q đã kí hợp đồng lao động với anh K trong thời hạn 03 năm và đóng bảo hiểm đầy đủ theo quy định. Bà Q phân công anh K phụ trách việc đóng, dán nhãn sản phẩm. Sau 10 tháng làm việc, vì lí do cá nhân, anh K đã thỏa thuận để được nghỉ việc trước thời hạn quy định.',
            prompt: 'Từ tình huống trên về Bà Q và anh K, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Anh K đủ điều kiện được hưởng trợ cấp thất nghiệp trong thời gian tìm việc làm mới.', answer: false },
              { key: 'b', text: 'Bà Q phân công anh K phụ trách đóng gói sản phẩm là thực hiện quyền sử dụng lao động.', answer: true },
              { key: 'c', text: 'Việc bà Q tự thế chấp mảnh vườn là thực hiện đúng quyền định đoạt tài sản của chủ sở hữu.', answer: false },
              { key: 'd', text: 'Trong thời gian làm việc tại Công ty X, anh K có quyền lựa chọn mức đóng bảo hiểm xã hội bắt buộc.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 1026): a) SAI | b) ĐÚNG | c) SAI | d) SAI**
- **a) SAI:** Theo Luật Việc làm, điều kiện hưởng trợ cấp thất nghiệp là phải đóng BHTN **từ đủ 12 tháng trở lên** trong 24 tháng trước khi chấm dứt HĐLĐ; anh K mới làm 10 tháng nên chưa đủ điều kiện.
- **b) ĐÚNG:** Người sử dụng lao động có quyền tuyển dụng, bố trí, phân công, quản lý và điều hành lao động theo hợp đồng.
- **c) SAI:** Mảnh vườn bố mẹ tặng cho **hai vợ chồng** là **tài sản chung**; bà Q tự ý thế chấp không có sự đồng ý bằng văn bản của chồng là vi phạm Luật Hôn nhân và Gia đình.
- **d) SAI:** HĐLĐ thời hạn 3 năm thuộc diện **BHXH bắt buộc** (mức đóng cố định theo tỉ lệ luật định trên tiền lương); chỉ BHXH tự nguyện mới được chọn mức đóng.`
          },
          {
            id: 'k26-tf4', number: 4, label: 'Câu 4 (Phần II)', points: 1.0, type: 'true_false',
            sourceBox: 'Công an tỉnh X phối hợp với cơ quan quản lí thị trường tiến hành kiểm tra đột xuất hộ kinh doanh thực phẩm do ông D làm chủ. Qua kiểm tra, đoàn phát hiện ông D tàng trữ nhiều thùng thực phẩm đông lạnh không rõ nguồn gốc xuất xứ, quá hạn sử dụng và không có giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm. Cơ quan chức năng đã lập biên bản tịch thu tiêu hủy lô hàng và ra quyết định xử phạt hành chính đối với ông D.',
            prompt: 'Từ tình huống trên về hộ kinh doanh của ông D, nhận định nào sau đây Đúng hay Sai?',
            statements: [
              { key: 'a', text: 'Hành vi kinh doanh thực phẩm quá hạn, không rõ nguồn gốc của ông D đã vi phạm nghĩa vụ bảo vệ sức khỏe và quyền lợi người tiêu dùng.', answer: true },
              { key: 'b', text: 'Vì ông D kinh doanh theo quy mô hộ gia đình nên không cần có giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm.', answer: false },
              { key: 'c', text: 'Đoàn kiểm tra đột xuất khi phát hiện dấu hiệu vi phạm là xâm phạm quyền bất khả xâm phạm về chỗ ở của ông D.', answer: false },
              { key: 'd', text: 'Ông D chỉ phải chịu trách nhiệm kỉ luật nội bộ, không phải chịu trách nhiệm hành chính trước Nhà nước.', answer: false }
            ],
            solution: `**Đáp án chính thức (Mã 1026): a) ĐÚNG | b) SAI | c) SAI | d) SAI**
- **a) ĐÚNG:** Kinh doanh thực phẩm hết hạn, không rõ nguồn gốc đe dọa trực tiếp sức khỏe và vi phạm quyền lợi người tiêu dùng.
- **b) SAI:** Cơ sở kinh doanh thực phẩm thuộc diện luật định đều phải đáp ứng điều kiện an toàn thực phẩm.
- **c) SAI:** Cơ quan chức năng kiểm tra đột xuất cơ sở kinh doanh đúng thẩm quyền, trình tự pháp luật không phải là xâm phạm chỗ ở.
- **d) SAI:** Ông D phải chịu **trách nhiệm hành chính** (tịch thu tiêu hủy hàng hóa, phạt tiền — thậm chí trách nhiệm hình sự nếu đủ yếu tố cấu thành tội phạm), không phải trách nhiệm kỷ luật.`
          }
        ]
      }
    ]
  }
];
