# 🎓 Chatbot Đề Thi THPT Quốc Gia 2025 – 2026 (Toán · Văn · Kinh tế & PL · Sử)

Ứng dụng Web Chatbot trọn gói tích hợp **8 bộ đề thi chính thức kỳ thi Tốt nghiệp THPT Quốc gia (2025 & 2026)** theo Chương trình GDPT 2018 cho 4 môn **Toán học, Ngữ văn, Giáo dục Kinh tế và Pháp luật, Lịch sử**, kèm bộ **hình ảnh trang đề thi A4 & hình vẽ đồ thị/hình học SVG siêu nét**, **lời giải chi tiết 170 câu hỏi**, và **Phòng thi thử chấm điểm tự động**.

## ✨ Tính năng nổi bật

1. **💬 Chatbot AI Lai (Offline Siêu Tốc + Tùy chọn Gemini API RAG)**
   - Chạy ngay **100% không cần API key**: tra cứu tức thì đề bài, đáp án, lời giải từng bước, bảng đáp án trọn đề, so sánh 2025 vs 2026, và hiển thị **ảnh trang đề thi + hình vẽ minh họa** ngay trong khung chat.
   - Hỗ trợ nhập **Gemini API Key** (tùy chọn, lưu cục bộ trên trình duyệt) để tự động bơm ngữ cảnh đề thi chính thức (RAG) giúp hỏi đáp mở rộng, sinh bài tương tự hoặc nhờ nhận xét bài văn tự luận.
2. **🖼️ Kho Ảnh Đề Thi Chuẩn Bộ GD&ĐT Khổ A4 Siêu Nét**
   - 3 chế độ xem: **Tờ đề A4 KaTeX** (bật/tắt hiện đáp án ngay trên đề, in/xuất PDF), **Kho ảnh trang SVG A4 gốc** (`public/exam-images/`), và **Thư viện Hình vẽ Đồ thị / Không gian / Sơ đồ**.
   - Lightbox phóng to toàn màn hình (50%–260%) và **tải ảnh PNG siêu nét 2x** chỉ bằng 1 cú nhấp chuột.
3. **📚 Kho Giải Chi Tiết 170 Câu Hỏi (2025 – 2026)**
   - **Toán (2025 & 2026 – Mã 0101):** 44 câu (12 TN + 4 Đúng/Sai + 6 Trả lời ngắn/đề), đầy đủ hình vẽ đồ thị, hình chóp, hình lập phương, mô hình Drone Oxyz, hạt cườm Elip, bảng bậc thang, đa giác 12 cạnh.
   - **Ngữ văn (2025 & 2026):** Toàn văn ngữ liệu (*Những vùng trời khác nhau* – Nguyễn Minh Châu; *Code và cát* – Phan Tuấn; bài thơ *Những chiếc lá* – Nguyễn Đình Thi), Hướng dẫn chấm chính thức + Rubric 2026 + đoạn văn/bài văn mẫu tham khảo.
   - **Giáo dục Kinh tế & Pháp luật (2025 – Mã 1001 & 2026 – Mã 1026):** 56 câu (24 TN + 4 Đúng/Sai tình huống thực tế/đề) gồm bài toán hoàn vốn kinh doanh, lạm phát, GDP/GNI, CPTPP/EVFTA/WTO, Luật BHXH mới, tình huống trốn thuế và tài sản chung vợ chồng.
   - **Lịch sử (2025 & 2026 – Mã 0801):** 56 câu (24 TN + 4 Đúng/Sai kèm tư liệu gốc/đề) và trục thời gian lịch sử.
4. **⏱️ Phòng Thi Thử Chấm Điểm Tự Động (Thang điểm GDPT 2018)**
   - Đồng hồ đếm ngược chuẩn thời gian thi thật (Toán 90p, Văn 120p, Anh 50p, Sử 50p).
   - Chấm điểm chính xác theo thang điểm lũy tiến Phần Đúng/Sai (`0,1 / 0,25 / 0,5 / 1,0đ`), Trả lời ngắn (`0,5đ`), Trắc nghiệm (`0,25đ`) và thanh tự chấm theo Rubric cho môn Văn.

## 🚀 Cách chạy ứng dụng

Yêu cầu: **Node.js** (không cần cài đặt thêm thư viện ngoài!).

```bash
npm start
```

Sau đó mở trình duyệt tại địa chỉ: **http://localhost:3000**

*(Nếu muốn xuất lại 50 tệp hình ảnh trang đề thi SVG vào thư mục `public/exam-images/`, chạy: `npm run generate-images`)*
