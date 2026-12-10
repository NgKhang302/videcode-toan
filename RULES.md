# Bộ Quy Tắc Biên Soạn Câu Hỏi MAD101 (TracNghiemToanRoiRac)

1. **Trình bày chuẩn 100% theo ảnh gốc**:
   - **Đề bài (`q`)**: Giữ nguyên cấu trúc, thứ tự câu chữ, bảng biểu, đồ thị như trong ảnh gửi. Không tự ý gom các đáp án (bảng hoặc hình vẽ) từ phần lựa chọn lên phần đề bài.
   - **Lựa chọn (`options`)**: Nếu trong ảnh gốc các lựa chọn `A, B, C, D, E` chứa **bảng** (như danh sách kề, bảng chân trị) hoặc **hình vẽ SVG** (như cây khung DFS/BFS, đồ thị), phải đặt trực tiếp bảng/SVG đó vào đúng từng ô `options["A"]..options["E"]` giống hệt ảnh gốc — **tuyệt đối không** thay bằng mô tả chữ kiểu `(i) — cạnh A-B...` hay `(i) — hình ...`.
   - Giữ nguyên cả các chi tiết/lỗi hiển thị đặc trưng của ảnh gốc (ví dụ nhãn `(i)` nhưng hình ghi `(ii)` ở Câu 292, hoặc chuỗi bảng ở lựa chọn E Câu 283) và giải thích rõ ở `trapsHtml` nếu cần.
2. **Từ khóa đối chiếu song ngữ (`class='kw'`)**:
   - Mọi câu đều phải gắn `<span class='kw' data-k='...'>` khớp giữa `q` (tiếng Anh) và `viQ` (tiếng Việt).
3. **Kiểm tra chất lượng bắt buộc**:
   - `node --check` trên file JS xuất ra.
   - Đủ `100` câu liên tục mỗi đề (`1–100`, `101–200`, `201–300`, ...).
   - `answer` nằm trong `options`, dấu ngoặc KaTeX `\( \)` và `\[ \]` cân bằng.
