window.QUESTIONS = [
  {
    "id": 1,
    "code": "[C5-REC-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Nhận diện thuật toán đệ quy (<em>Recursive Algorithm</em>) từ mã giả (<em>pseudocode</em>).",
    "cheat": "Quét mắt 3 giây — Soi tên <code>procedure</code> ở dòng đầu rồi quét phần thân xem có tự gọi lại chính tên đó hay không <em>(không bấm Casio)</em>. <strong>Cheat Lỏ:</strong> <em>\"Thấy <strong><code>for</code></strong>/<strong><code>while</code></strong> không gọi tên mình → Lặp; Thấy tự gọi lại chính tên mình trong thân → Đệ quy!\"</em>",
    "q": "<p>Which of the following algorithms are <span class='kw'>recursive</span>?</p>\n<p><strong>(i)</strong></p>\n<pre class=\"pseudo-block\"><code>procedure ABC(n, P: <span class='kw'>integers</span>)\nP :=0;\nfor j:=1 to n\nbegin\n    if (j mod 2 = 0) then\n        P: = P - j;\n    else P: = P + j;\nend\n\t</code></pre>\n<p><strong>(ii)</strong></p>\n<pre class=\"pseudo-block\"><code>procedure ABC(n, P: <span class='kw'>integer</span>)\nP: = 1;\nfor j :=1 to n\nbegin\n    if (j mod 2 = 0) then\n        P : = P+j\n    else P : = P*j\nend\n\t</code></pre>",
    "viQ": "Thuật toán nào sau đây là thuật toán <span class='kw'>đệ quy</span>?<br><strong>(i)</strong> Thủ tục <code>ABC(n, P: <span class='kw'>số nguyên</span>)</code>: gán <code>P := 0</code>; lặp <code>j</code> từ <code>1</code> đến <code>n</code>: nếu <code>j</code> chia hết cho <code>2</code> thì <code>P := P - j</code>, ngược lại <code>P := P + j</code>.<br><strong>(ii)</strong> Thủ tục <code>ABC(n, P: <span class='kw'>số nguyên</span>)</code>: gán <code>P := 1</code>; lặp <code>j</code> từ <code>1</code> đến <code>n</code>: nếu <code>j</code> chia hết cho <code>2</code> thì <code>P := P + j</code>, ngược lại <code>P := P * j</code>.",
    "options": {
      "A": "None of them",
      "B": "Only (i)",
      "C": "Only (ii)",
      "D": "Both of them"
    },
    "viOptions": {
      "A": "Không có thuật toán nào"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Kiến thức nền tảng (áp dụng cho MỌI câu dạng này):</strong></li>\n<li><strong>Định nghĩa:</strong> Một thuật toán (<em>algorithm</em>) được gọi là <strong>đệ quy</strong> (<em>recursive</em>) nếu nó giải quyết một bài toán bằng cách <strong>quy về bài toán cùng loại có kích thước nhỏ hơn</strong>, thể hiện trong mã giả bằng việc <strong>thủ tục/hàm tự gọi lại chính nó</strong> (<em>self-calling</em>):</li>\n<li class=\"sub-li\"><em>Đệ quy trực tiếp:</em> Trong thân <code>procedure F(n)</code> có lệnh gọi <code>F(n - 1)</code> hoặc <code>F(n/2)</code>...</li>\n<li class=\"sub-li\"><em>Đệ quy gián tiếp (hỗ tương):</em> <code>F</code> gọi <code>G</code> và <code>G</code> gọi lại <code>F</code>.</li>\n<li><strong>Cấu trúc chuẩn của 1 thuật toán đệ quy:</strong> Luôn gồm 2 phần:</li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Điều kiện dừng (<em>Base case</em>):</strong> Trường hợp nhỏ nhất trả kết quả trực tiếp (ví dụ: <code>if n = 0 then return 1</code>).</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Bước đệ quy (<em>Recursive step</em>):</strong> Tự gọi lại chính hàm đó với tham số tiến dần về base case (ví dụ: <code>else return n * F(n - 1)</code>).</li>\n<li><strong>Phân biệt với thuật toán lặp (<em>Iterative algorithm</em>):</strong> Thuật toán chỉ dùng vòng lặp <code>for</code>, <code>while</code>, <code>repeat ... until</code> để tính tuần tự và <strong>không hề gọi lại tên thủ tục/hàm</strong> thì chỉ là <strong>thuật toán lặp</strong>, KHÔNG phải đệ quy.</li>\n<li><strong>Khẩu quyết \"Cheat Lỏ\":</strong></li>\n</ul>\n<p>> <em>\"Thấy <strong><code>for</code></strong>/<strong><code>while</code></strong> không gọi tên mình → Lặp; Thấy tự gọi lại chính tên mình trong thân → Đệ quy!\"</em></p>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dạng nhận diện mã giả lý thuyết: <strong>Không dùng Casio</strong>, áp dụng quy tắc <strong>Quét mắt 3 giây</strong>:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Trường hợp</th><th>Tên thủ tục dòng đầu</th><th>Trong thân (<code>begin</code> ... <code>end</code>) có gọi lại <code>ABC(...)</code>?</th><th>Cấu trúc sử dụng</th><th>Kết luận</th></tr><tr><td><strong>(i)</strong></td><td><code>ABC(n, P: integers)</code></td><td><strong>Không</strong> <em>(note: chỉ có các phép gán <strong><code>P := P - j</code></strong>, <strong><code>P := P + j</code></strong>)</em></td><td>Vòng lặp <code>for j := 1 to n</code></td><td>Thuật toán lặp (<strong>Không phải đệ quy</strong>)</td></tr><tr><td><strong>(ii)</strong></td><td><code>ABC(n, P: integer)</code></td><td><strong>Không</strong> <em>(note: chỉ có các phép gán <strong><code>P := P + j</code></strong>, <strong><code>P := P * j</code></strong>)</em></td><td>Vòng lặp <code>for j := 1 to n</code></td><td>Thuật toán lặp (<strong>Không phải đệ quy</strong>)</td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy 1 (Ngợp vì code dài / phép toán phức tạp):</strong> Đề cố tình nhồi <code>j mod 2 = 0</code>, <code>P - j</code>, <code>P * j</code> để đánh lạc hướng bạn ngồi tính giá trị <code>P</code> bằng tay. <strong>Đừng tính </strong><code>P</code><strong>!</strong> Đề chỉ hỏi có <em>recursive</em> hay không, không hỏi đầu ra.</li>\n<li><strong>Bẫy 2 (Đọc nhầm từ khóa):</strong> Chú ý chữ <code>recursive</code> (đệ quy) vs. <code>iterative</code> (lặp) hoặc <code>not recursive</code> (không đệ quy). Nếu đề có chữ <code>not recursive</code>, đáp án lúc đó lại là <code>Both of them</code>.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 2,
    "code": "[C10-DEG-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra dãy bậc của đơn đồ thị (<em>Degree sequence of a simple graph</em>).",
    "cheat": "Lọc nhanh 3 tầng (Max bậc \\(\\to\\) Chẵn/Lẻ \\(\\to\\) Havel-Hakimi). <strong>Cheat Lỏ:</strong> <em>\"Đếm </em>\\(n\\)<em> loại </em>\\(\\ge n\\)<em>, đếm lẻ loại tổng lẻ, còn lại chạy Havel-Hakimi về toàn 0 là chốt!\"</em>",
    "q": "Which of the following sequences is the <span class='kw'>degree</span> <span class='kw'>sequence</span> of a <span class='kw'>simple graph</span>?",
    "viQ": "<span class='kw'>Dãy</span> số nào sau đây là dãy <span class='kw'>bậc</span> của một <span class='kw'>đơn đồ thị</span>?",
    "options": {
      "A": "\\(3, 3, 2, 2, 1\\)",
      "B": "\\(5, 4, 2, 2, 1\\)",
      "C": "\\(4, 4, 2, 2, 2\\)",
      "D": "\\(5, 5, 2, 1, 1\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đơn đồ thị \\(n\\) đỉnh (không khuyên, không cạnh bội) thì mỗi đỉnh nối tối đa \\(n-1\\) đỉnh khác, và mỗi cạnh có \\(2\\) đầu nên tổng bậc luôn chẵn.</li>\n<li><strong>Công thức / Quy tắc tổng quát (lọc 3 bước):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> \\(\\max(d_i) \\le n - 1\\) <em>(không có số nào </em>\\(\\ge n\\)<em>)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> \\(\\sum d_i\\) phải <strong>chẵn</strong> <em>(số lượng số lẻ phải chẵn)</em>.</li>\n<li class=\"sub-li\"><strong>3.</strong> <strong>Havel-Hakimi:</strong> Xếp giảm dần \\(\\to\\) xóa số đầu \\(k\\), trừ \\(1\\) vào \\(k\\) số kế tiếp \\(\\to\\) lặp lại đến khi ra <strong>toàn 0</strong> (đúng) hoặc <strong>số âm / thiếu số trừ</strong> (loại).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đếm \\(n = 5 \\implies\\) bậc max \\(= 4\\) (loại B, D vì có bậc \\(5\\)) \\(\\to\\) cộng tổng các đáp án còn lại (loại A vì \\(3+3+2+2+1 = 11\\) lẻ) \\(\\to\\) chạy Havel-Hakimi cho C: xóa <kbd class=\"casio-key\">4</kbd>, trừ \\(1\\) vào 4 số sau (<kbd class=\"casio-key\">4,2,2,2</kbd>) được <kbd class=\"casio-key\">3,1,1,1</kbd>; xóa <kbd class=\"casio-key\">3</kbd>, trừ \\(1\\) vào 3 số sau (<kbd class=\"casio-key\">1,1,1</kbd>) được <kbd class=\"casio-key\">0,0,0</kbd> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n<li><strong>Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong>:</strong> Dùng cộng nhanh tổng bậc nếu dãy dài.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Đáp án</th><th>Dãy (\\(n=5\\))</th><th>Bước 1 (\\(\\le 4\\)?)</th><th>Bước 2 (Tổng chẵn?)</th><th>Bước 3 (Havel-Hakimi)</th><th>Kết luận</th></tr><tr><td><strong>A</strong></td><td><kbd class=\"casio-key\">3, 3, 2, 2, 1</kbd></td><td>OK</td><td>\\(11\\) (<strong>Lẻ</strong>) <em>(note: 3 số lẻ)</em></td><td>—</td><td><strong>Loại</strong></td></tr><tr><td><strong>B</strong></td><td><kbd class=\"casio-key\">5, 4, 2, 2, 1</kbd></td><td><strong>Loại</strong> (\\(5 > 4\\))</td><td>—</td><td>—</td><td><strong>Loại</strong></td></tr><tr><td><strong>C</strong></td><td><kbd class=\"casio-key\">4, 4, 2, 2, 2</kbd></td><td>OK</td><td>\\(14\\) (Chẵn)</td><td><kbd class=\"casio-key\">4,4,2,2,2</kbd> \\(\\to\\) <kbd class=\"casio-key\">3,1,1,1</kbd> \\(\\to\\) <kbd class=\"casio-key\">0,0,0</kbd></td><td><strong>ĐÚNG</strong></td></tr><tr><td><strong>D</strong></td><td><kbd class=\"casio-key\">5, 5, 2, 1, 1</kbd></td><td><strong>Loại</strong> (\\(5 > 4\\))</td><td>—</td><td>—</td><td><strong>Loại</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tổng chẵn:</strong> B và D tổng \\(= 14\\) (chẵn) nhưng có số <kbd class=\"casio-key\">5</kbd> (\\(\\ge n=5\\)) \\(\\to\\) phải lọc Bước 1 trước!</li>\n<li><strong>Bẫy đáp án E (</strong><code>None...</code><strong>):</strong> Phải chạy nốt Bước 3 cho C, không được dừng ở Bước 2.</li>\n</ul>",
    "samePatternIds": [
      52
    ]
  },
  {
    "id": 3,
    "code": "[C3-SORT-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 3 - Thuật toán & Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Truy vết thuật toán Sắp xếp chèn (<em>Insertion Sort</em>) sau vòng lặp thứ \\(i\\).",
    "cheat": "Quét mắt 3 giây, không cần chạy tay từng bước \\(i=2, 3, 4\\). <strong>Cheat Lỏ:</strong> <em>\"Insertion Sort xong bước </em>\\(i\\)<em>: </em>\\(i\\)<em> số đầu xếp tăng dần, phần đuôi giữ nguyên y chang!\"</em>",
    "q": "Given the <span class='kw'>Insertion sort</span> <span class='kw'>algorithm</span>.<br>If \\(\\text{input} = 3, 2, 4, 7, 1, 6, 5\\), after running the outer loop with \\(i = 5\\), the order of the <span class='kw'>elements</span> in the list is ____________.<div class=\"code-fig-wrap\"><pre class=\"pseudo-block\"><b>procedure</b> <i>insertion sort</i>(a₁, a₂, …, aₙ: real numbers with n ≥ 2)\n<b>for</b> i := 2 <b>to</b> n\n    m := 1\n    <b>while</b> aᵢ &gt; aₘ\n        m := m + 1\n    key := aᵢ\n    <b>for</b> k := 0 <b>to</b> i − m − 1\n        aᵢ₋ₖ := aᵢ₋ₖ₋₁\n    aₘ := key</pre></div>",
    "viQ": "Cho <span class='kw'>thuật toán</span> <span class='kw'>Sắp xếp chèn</span>. Nếu đầu vào là \\(3, 2, 4, 7, 1, 6, 5\\), sau khi chạy vòng lặp ngoài với \\(i = 5\\), thứ tự các <span class='kw'>phần tử</span> trong danh sách là ____________.",
    "options": {
      "A": "\\(1, 2, 3, 4, 7, 6, 5\\)",
      "B": "\\(1, 2, 3, 4, 6, 7, 5\\)",
      "C": "\\(1, 2, 3, 4, 7, 5, 6\\)",
      "D": "\\(1, 2, 3, 7, 4, 6, 5\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Ở mỗi bước <code>i</code> (từ <code>2</code> đến <code>n</code>), Insertion Sort lấy phần tử <code>a_i</code> chèn vào đúng vị trí trong đoạn <code>a_1 ... a_{i-1}</code> đã sắp xếp trước đó.</li>\n<li><strong>Quy tắc tổng quát:</strong> Sau vòng lặp <code>i</code> của <strong>Insertion Sort</strong>:</li>\n<li>Đoạn <code>a_1 ... a_i</code> (\\(i\\) phần tử đầu) <strong>luôn được sắp xếp hoàn chỉnh</strong>.</li>\n<li>Đoạn <code>a_{i+1} ... a_n</code> (phần đuôi) <strong>giữ nguyên 100% như input ban đầu</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đề hỏi sau \\(i = 5\\) \\(\\to\\) tách input <code>3, 2, 4, 7, 1 | 6, 5</code> thành 5 số đầu và 2 số cuối \\(\\to\\) xếp tăng dần 5 số đầu (<kbd class=\"casio-key\">3, 2, 4, 7, 1</kbd> \\(\\to\\) <kbd class=\"casio-key\">1, 2, 3, 4, 7</kbd>), giữ nguyên 2 số cuối (<kbd class=\"casio-key\">6, 5</kbd>) \\(\\to\\) ghép lại được <kbd class=\"casio-key\">1, 2, 3, 4, 7, 6, 5</kbd> \\(\\implies\\) <strong>Chọn A</strong>. <em>(Bài này không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Phần danh sách</th><th>Input gốc</th><th>Sau khi chạy xong \\(i = 5\\)</th><th>Ghi chú</th></tr><tr><td><strong>5 số đầu (</strong>\\(a_1 \\dots a_5\\)<strong>)</strong></td><td><kbd class=\"casio-key\">3, 2, 4, 7, 1</kbd></td><td><strong><kbd class=\"casio-key\">1, 2, 3, 4, 7</kbd></strong></td><td>Xếp tăng dần <em>(note: Insertion Sort chèn xong tới vị trí 5)</em></td></tr><tr><td><strong>2 số cuối (</strong>\\(a_6, a_7\\)<strong>)</strong></td><td><kbd class=\"casio-key\">6, 5</kbd></td><td><strong><kbd class=\"casio-key\">6, 5</kbd></strong></td><td>Giữ nguyên <em>(note: vòng lặp chưa chạy tới </em>\\(i=6, 7\\)<em>)</em></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm </strong><code>i</code><strong> theo kiểu lập trình (0-index):</strong> Mã giả MAD101 luôn đánh chỉ số từ <strong><kbd class=\"casio-key\">1</kbd></strong> (<code>a_1, a_2, ..., a_n</code>), nên \\(i = 5\\) là <strong>đúng 5 số đầu</strong> (không phải 6 số).</li>\n<li><strong>Bẫy đuôi bị xếp nhầm:</strong> Đáp án B (<kbd class=\"casio-key\">..., 6, 7, 5</kbd>) và C (<kbd class=\"casio-key\">..., 5, 6</kbd>) cố tình đảo 2 số cuối <kbd class=\"casio-key\">6, 5</kbd> \\(\\to\\) chỉ cần soi 2 số cuối còn nguyên <kbd class=\"casio-key\">6, 5</kbd> là loại ngay B, C!</li>\n</ul>",
    "samePatternIds": [
      60
    ]
  },
  {
    "id": 4,
    "code": "[C11-PRE-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Giải mã chuỗi nhị phân dùng mã tiền tố (<em>Prefix code</em>) trên cây nhị phân.",
    "cheat": "Quét cây từ gốc, không cần lập bảng hết các chữ nếu không cần. <strong>Cheat Lỏ:</strong> <em>\"Đi từ gốc: <strong><kbd class=\"casio-key\">0</kbd></strong> trái <strong><kbd class=\"casio-key\">1</kbd></strong> phải, chạm lá ghi chữ rồi nhảy về gốc!\"</em>",
    "q": "Given a <span class='kw'>prefix code</span> represented by the <span class='kw'>binary tree</span>. Decode the message <code>010111011</code>.<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 360 205\" class=\"q-svg\" aria-label=\"Prefix code binary tree\">\n  <g class=\"svg-edges\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"180\" y1=\"22\" x2=\"110\" y2=\"72\"/><line x1=\"180\" y1=\"22\" x2=\"250\" y2=\"72\"/>\n    <line x1=\"110\" y1=\"72\" x2=\"65\" y2=\"128\"/><line x1=\"110\" y1=\"72\" x2=\"150\" y2=\"128\"/>\n    <line x1=\"150\" y1=\"128\" x2=\"122\" y2=\"178\"/><line x1=\"150\" y1=\"128\" x2=\"178\" y2=\"178\"/>\n    <line x1=\"250\" y1=\"72\" x2=\"212\" y2=\"128\"/><line x1=\"250\" y1=\"72\" x2=\"292\" y2=\"128\"/>\n    <line x1=\"292\" y1=\"128\" x2=\"264\" y2=\"178\"/><line x1=\"292\" y1=\"128\" x2=\"320\" y2=\"178\"/>\n  </g>\n  <g class=\"svg-weights\" font-size=\"13\" font-weight=\"700\" fill=\"var(--accent)\">\n    <text x=\"133\" y=\"45\">0</text><text x=\"220\" y=\"45\">1</text>\n    <text x=\"76\" y=\"100\">0</text><text x=\"136\" y=\"100\">1</text>\n    <text x=\"125\" y=\"154\">0</text><text x=\"169\" y=\"154\">1</text>\n    <text x=\"220\" y=\"100\">0</text><text x=\"277\" y=\"100\">1</text>\n    <text x=\"267\" y=\"154\">0</text><text x=\"312\" y=\"154\">1</text>\n  </g>\n  <g class=\"svg-nodes\" fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"180\" cy=\"22\" r=\"5\"/><circle cx=\"110\" cy=\"72\" r=\"5\"/><circle cx=\"150\" cy=\"128\" r=\"5\"/>\n    <circle cx=\"250\" cy=\"72\" r=\"5\"/><circle cx=\"292\" cy=\"128\" r=\"5\"/>\n    <circle cx=\"65\" cy=\"128\" r=\"12\"/><circle cx=\"122\" cy=\"178\" r=\"12\"/><circle cx=\"178\" cy=\"178\" r=\"12\"/>\n    <circle cx=\"212\" cy=\"128\" r=\"12\"/><circle cx=\"264\" cy=\"178\" r=\"12\"/><circle cx=\"320\" cy=\"178\" r=\"12\"/>\n  </g>\n  <g font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"65\" y=\"128\">e</text><text x=\"122\" y=\"178\">f</text><text x=\"178\" y=\"178\">n</text>\n    <text x=\"212\" y=\"128\">r</text><text x=\"264\" y=\"178\">s</text><text x=\"320\" y=\"178\">u</text>\n  </g>\n</svg></div>",
    "viQ": "Cho một <span class='kw'>mã tiền tố</span> được biểu diễn bởi <span class='kw'>cây nhị phân</span>. Hãy giải mã thông điệp <code>010111011</code>.",
    "options": {
      "A": "sure",
      "B": "fur",
      "C": "sun",
      "D": "None of the other choices is correct",
      "E": "fun"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mọi ký tự đều nằm ở <strong>nút lá</strong> (<em>leaf</em>), nên không có mã của chữ nào là đoạn đầu của chữ khác \\(\\implies\\) tách bit từ trái sang phải chỉ có <strong>1 cách giải mã duy nhất</strong>.</li>\n<li><strong>Quy tắc tổng quát:</strong></li>\n<li><strong>Giải mã (<em>Decode</em>):</strong> Xuất phát từ gốc, đọc từng bit (<code>0</code> \\(\\to\\) nhánh <code>0</code>, <code>1</code> \\(\\to\\) nhánh <code>1</code>); hễ chạm lá thì chốt ký tự rồi quay về gốc lặp lại.</li>\n<li><strong>Mã hóa (<em>Encode</em>):</strong> Muốn đổi chữ thành bit, đọc đường đi từ gốc xuống lá chứa chữ đó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Tách chuỗi <kbd class=\"casio-key\">010111011</kbd> từ trái sang phải theo cây: đi nhánh <kbd class=\"casio-key\">0</kbd> \\(\\to\\) <kbd class=\"casio-key\">1</kbd> \\(\\to\\) <kbd class=\"casio-key\">0</kbd> chạm lá <strong><code>f</code></strong>; quay về gốc đi <kbd class=\"casio-key\">1</kbd> \\(\\to\\) <kbd class=\"casio-key\">1</kbd> \\(\\to\\) <kbd class=\"casio-key\">1</kbd> chạm lá <strong><code>u</code></strong>; quay về gốc đi <kbd class=\"casio-key\">0</kbd> \\(\\to\\) <kbd class=\"casio-key\">1</kbd> \\(\\to\\) <kbd class=\"casio-key\">1</kbd> chạm lá <strong><code>n</code></strong> \\(\\implies\\) ghép lại thành <strong><code>fun</code></strong> \\(\\implies\\) <strong>Chọn E</strong>. <em>(Bài này không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Chặng</th><th>Bit đọc từ gốc</th><th>Đường đi trên cây</th><th>Ký tự chạm lá</th><th>Bit còn lại</th></tr><tr><td><strong>1</strong></td><td><kbd class=\"casio-key\">010</kbd></td><td><kbd class=\"casio-key\">0</kbd> (trái) \\(\\to\\) <kbd class=\"casio-key\">1</kbd> (phải) \\(\\to\\) <kbd class=\"casio-key\">0</kbd> (trái)</td><td><strong><code>f</code></strong></td><td><kbd class=\"casio-key\">111011</kbd></td></tr><tr><td><strong>2</strong></td><td><kbd class=\"casio-key\">111</kbd></td><td><kbd class=\"casio-key\">1</kbd> (phải) \\(\\to\\) <kbd class=\"casio-key\">1</kbd> (phải) \\(\\to\\) <kbd class=\"casio-key\">1</kbd> (phải)</td><td><strong><code>u</code></strong></td><td><kbd class=\"casio-key\">011</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">011</kbd></td><td><kbd class=\"casio-key\">0</kbd> (trái) \\(\\to\\) <kbd class=\"casio-key\">1</kbd> (phải) \\(\\to\\) <kbd class=\"casio-key\">1</kbd> (phải)</td><td><strong><code>n</code></strong></td><td><em>(hết)</em></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên quay về gốc:</strong> Đọc xong <kbd class=\"casio-key\">010</kbd> ra <code>f</code> phải nhảy lại lên đỉnh gốc đọc <kbd class=\"casio-key\">111</kbd>, tuyệt đối không đọc tiếp từ chỗ lá <code>f</code>.</li>\n<li><strong>Bẫy đáp án </strong><code>D. None...</code><strong>:</strong> Dù thấy <kbd class=\"casio-key\">010</kbd> ra <code>f</code> (chỉ còn <code>fur</code> hoặc <code>fun</code>), vẫn phải giải mã hết tới bit cuối để chắc chắn không phải đáp án D.</li>\n</ul>",
    "samePatternIds": [
      22
    ]
  },
  {
    "id": 5,
    "code": "[C10-DIJ-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Truy vết thứ tự chọn đỉnh trong thuật toán Dijkstra (<em>Dijkstra's algorithm</em>).",
    "cheat": "Đi từ từ tìm <strong>đường ngắn nhất từ <code>A</code> tới từng đỉnh</strong> (cho tới cuối cùng là <code>Z</code>), rồi xếp các đỉnh từ <strong>NHỎ → LỚN</strong>. <strong>Cheat Lỏ:</strong> <em>\"Tính đường ngắn nhất từ <strong><code>A</code></strong> tới từng chữ rồi xếp từ NHỎ đến LỚN — đề hỏi sau chữ nào thì bốc chữ đứng ngay sau nó!\"</em>",
    "q": "Apply the Dijkstra <span class='kw'>algorithm</span> to <span class='kw'>find</span> the <span class='kw'>shortest path</span> from \\(A\\) to \\(Z\\). What is the next <span class='kw'>vertex</span> chosen after \\(E\\)?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 380 200\" class=\"q-svg\" aria-label=\"Dijkstra weighted graph A to Z\">\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"48\" y1=\"100\" x2=\"130\" y2=\"36\"/><line x1=\"48\" y1=\"100\" x2=\"130\" y2=\"164\"/>\n    <line x1=\"130\" y1=\"36\" x2=\"130\" y2=\"164\"/><line x1=\"130\" y1=\"36\" x2=\"250\" y2=\"36\"/>\n    <line x1=\"130\" y1=\"36\" x2=\"250\" y2=\"164\"/><line x1=\"130\" y1=\"164\" x2=\"250\" y2=\"164\"/>\n    <line x1=\"250\" y1=\"36\" x2=\"250\" y2=\"164\"/><line x1=\"250\" y1=\"36\" x2=\"332\" y2=\"100\"/>\n    <line x1=\"250\" y1=\"164\" x2=\"332\" y2=\"100\"/>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"80\" y=\"60\">2</text><text x=\"80\" y=\"146\">6</text><text x=\"118\" y=\"104\">8</text>\n    <text x=\"190\" y=\"27\">5</text><text x=\"196\" y=\"94\">3</text><text x=\"190\" y=\"180\">3</text>\n    <text x=\"262\" y=\"104\">4</text><text x=\"298\" y=\"60\">2</text><text x=\"298\" y=\"146\">3</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"48\" cy=\"100\" r=\"13\"/><circle cx=\"130\" cy=\"36\" r=\"13\"/><circle cx=\"130\" cy=\"164\" r=\"13\"/>\n    <circle cx=\"250\" cy=\"36\" r=\"13\"/><circle cx=\"250\" cy=\"164\" r=\"13\"/><circle cx=\"332\" cy=\"100\" r=\"13\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"48\" y=\"100\">A</text><text x=\"130\" y=\"36\">B</text><text x=\"130\" y=\"164\">C</text>\n    <text x=\"250\" y=\"36\">D</text><text x=\"250\" y=\"164\">E</text><text x=\"332\" y=\"100\">Z</text>\n  </g>\n</svg></div>",
    "viQ": "Áp dụng <span class='kw'>thuật toán</span> Dijkstra để <span class='kw'>tìm</span> <span class='kw'>đường đi ngắn nhất</span> từ \\(A\\) đến \\(Z\\). <span class='kw'>Đỉnh</span> tiếp theo được chọn ngay sau \\(E\\) là đỉnh nào?",
    "options": {
      "A": "C",
      "B": "D",
      "C": "None of the other choices is correct",
      "D": "Z"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất dễ hiểu (kiểu Google Maps):</strong> Coi số trên mỗi cạnh là <strong>số km</strong>. Thứ tự thuật toán Dijkstra chọn đỉnh chính là <strong>thứ tự đường đi ngắn nhất từ <code>A</code> tới từng đỉnh, xếp từ NHỎ → LỚN</strong>.</li>\n<li><strong>Cách làm thực chiến:</strong> Đi từ từ từ trái sang phải (<code>A</code> → các đỉnh giữa → cuối cùng là <code>Z</code>), với mỗi đỉnh chỉ cần chọn <strong>đường đi từ <code>A</code> có tổng nhỏ nhất</strong>, rồi xếp toàn bộ từ bé đến lớn là chốt ngay đáp án.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 — Tới <code>A</code> (xuất phát):</strong> đứng tại <code>A</code> = <strong><code>0</code></strong>.</li>\n<li><strong>Bước 2 — Tới <code>B</code>:</strong> đi thẳng <code>A → B</code> = <strong><code>2</code></strong>.</li>\n<li><strong>Bước 3 — Tới <code>C</code>:</strong> đi thẳng <code>A → C</code> = <strong><code>6</code></strong> <em>(đi vòng <code>A → B → C</code> = 2 + 8 = 10 xa hơn → bỏ)</em>.</li>\n<li><strong>Bước 4 — Tới <code>E</code>:</strong> đi qua <code>B</code>: <code>A → B → E</code> = 2 + 3 = <strong><code>5</code></strong> <em>(đi qua <code>C</code>: <code>A → C → E</code> = 6 + 3 = 9 xa hơn → bỏ)</em>.</li>\n<li><strong>Bước 5 — Tới <code>D</code>:</strong> đi qua <code>B</code>: <code>A → B → D</code> = 2 + 5 = <strong><code>7</code></strong> <em>(đi qua <code>E</code>: <code>A → B → E → D</code> = 2 + 3 + 4 = 9 xa hơn → bỏ)</em>.</li>\n<li><strong>Bước 6 — Cuối cùng, tới <code>Z</code>:</strong> đi qua <code>E</code>: <code>A → B → E → Z</code> = 2 + 3 + 3 = <strong><code>8</code></strong> <em>(đi qua <code>D</code>: <code>A → B → D → Z</code> = 2 + 5 + 2 = 9 xa hơn → bỏ)</em>.</li>\n</ul>\n<div class=\"math-display\">\\[\\text{Xếp từ NHỎ} \\to \\text{LỚN: }\\; A(0) \\to B(2) \\to E(5) \\to \\mathbf{C(6)} \\to D(7) \\to Z(8)\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Chốt đáp án:</strong> Đề hỏi đỉnh tiếp theo được chọn ngay sau <code>E</code> → nhìn hàng trên, ngay sau <code>E(5)</code> là <strong><code>C(6)</code></strong> ⇒ <strong>Chọn A (<code>C</code>)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy \"chỉ nhìn hàng xóm của E\":</strong> Chốt xong <code>E(5)</code> nhiều bạn chỉ nhìn <code>Z(8)</code> và <code>D(9)</code> sát bên <code>E</code> mà quên mất <strong><code>C(6)</code></strong> đã tính từ đầu nhỏ hơn cả <code>D(7)</code> lẫn <code>Z(8)</code>!</li>\n<li><strong>Quy tắc khi hòa số:</strong> Nếu có 2 đỉnh có đường ngắn nhất từ <code>A</code> bằng nhau thì chọn đỉnh đứng trước theo bảng chữ cái <code>A → Z</code>.</li>\n</ul>",
    "samePatternIds": [
      42
    ]
  },
  {
    "id": 6,
    "code": "[C10-SCC-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh thuộc thành phần liên thông mạnh (<em>Strongly Connected Component</em>) chứa đỉnh \\(A\\).",
    "cheat": "Dò vòng khép kín có hướng đi từ \\(A\\) rồi quay lại \\(A\\). <strong>Cheat Lỏ:</strong> <em>\"Đi tới được mà quay về <strong><code>A</code></strong> cũng được (tạo vòng khép kín với <strong><code>A</code></strong>) thì đếm — nhớ tính cả <strong><code>A</code></strong>!\"</em>",
    "q": "How many <span class='kw'>vertices</span> in the <span class='kw'>strongly connected component</span> containing \\(A\\)?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 340 175\" class=\"q-svg\" aria-label=\"Directed graph SCC containing A\">\n  <defs><marker id=\"arr6\" viewBox=\"0 0 10 10\" refX=\"21\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/></marker></defs>\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#arr6)\">\n    <line x1=\"65\" y1=\"42\" x2=\"170\" y2=\"42\"/><line x1=\"170\" y1=\"42\" x2=\"275\" y2=\"42\"/>\n    <line x1=\"65\" y1=\"42\" x2=\"170\" y2=\"132\"/><line x1=\"170\" y1=\"132\" x2=\"65\" y2=\"132\"/>\n    <line x1=\"65\" y1=\"132\" x2=\"65\" y2=\"42\"/><line x1=\"170\" y1=\"132\" x2=\"275\" y2=\"132\"/>\n    <line x1=\"275\" y1=\"132\" x2=\"170\" y2=\"42\"/><line x1=\"275\" y1=\"132\" x2=\"275\" y2=\"42\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"65\" cy=\"42\" r=\"13\"/><circle cx=\"170\" cy=\"42\" r=\"11\"/><circle cx=\"275\" cy=\"42\" r=\"11\"/>\n    <circle cx=\"65\" cy=\"132\" r=\"11\"/><circle cx=\"170\" cy=\"132\" r=\"11\"/><circle cx=\"275\" cy=\"132\" r=\"11\"/>\n  </g>\n  <text x=\"65\" y=\"42\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"var(--accent)\">A</text>\n</svg></div>",
    "viQ": "Có bao nhiêu <span class='kw'>đỉnh</span> trong <span class='kw'>thành phần liên thông mạnh</span> chứa đỉnh \\(A\\)?",
    "options": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Một <strong>thành phần liên thông mạnh (SCC)</strong> trong đồ thị có hướng là nhóm các đỉnh mà <strong>đỉnh nào cũng đi tới nhau được theo đúng chiều mũi tên</strong> (tức là đi đi được và quay về cũng được).</li>\n<li><strong>Quy tắc kiểm tra với đỉnh </strong>\\(A\\)<strong>:</strong> Đỉnh \\(X\\) cùng SCC với \\(A\\) \\(\\iff\\) có đường đi \\(A \\rightsquigarrow X\\) <strong>VÀ</strong> có đường quay về \\(X \\rightsquigarrow A\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đặt tên 3 đỉnh hàng trên là \\(A, T_2, T_3\\) và 3 đỉnh hàng dưới là \\(B_1, B_2, B_3\\): thấy có vòng khép kín \\(A \\to B_2 \\to B_1 \\to A\\) (3 đỉnh này đi qua lại được với nhau); còn 3 đỉnh \\(T_2, T_3, B_3\\) chỉ có mũi tên đi vào nhánh phải rồi kẹt luôn (không có đường quay về \\(A\\)) \\(\\implies\\) SCC chứa \\(A\\) gồm \\(\\{A, B_2, B_1\\}\\) có <strong>3 đỉnh</strong> \\(\\implies\\) <strong>Chọn B</strong>. <em>(Bài này không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Nhóm đỉnh</th><th>Đường từ \\(A\\) tới</th><th>Đường quay về \\(A\\)</th><th>Có thuộc SCC chứa \\(A\\)?</th></tr><tr><td>\\(A, B_2, B_1\\)</td><td>\\(A \\to B_2 \\to B_1\\)</td><td>\\(B_2 \\to B_1 \\to A\\)</td><td><strong>Có (3 đỉnh)</strong></td></tr><tr><td>\\(T_2, T_3\\)</td><td>\\(A \\to T_2 \\to T_3\\)</td><td>Không có <em>(note: </em>\\(T_2\\)<em> chỉ đi ra </em>\\(T_3\\)<em>, </em>\\(T_3\\)<em> cụt đường)</em></td><td><strong>Không</strong></td></tr><tr><td>\\(B_3\\)</td><td>\\(A \\to B_2 \\to B_3\\)</td><td>Không có <em>(note: </em>\\(B_3\\)<em> chỉ đi lên </em>\\(T_2, T_3\\)<em> rồi kẹt)</em></td><td><strong>Không</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm chính đỉnh </strong>\\(A\\)<strong>:</strong> Vòng \\(A \\to B_2 \\to B_1 \\to A\\) có \\(A\\) và 2 đỉnh nữa \\(\\implies\\) tổng là <strong>3</strong> (nhiều bạn chỉ đếm \\(B_1, B_2\\) rồi chọn nhầm <kbd class=\"casio-key\">2</kbd>).</li>\n<li><strong>Bẫy nhìn nhầm chiều mũi tên ở </strong>\\(B_3\\)<strong>:</strong> Mũi tên chéo đi từ \\(B_3 \\to T_2\\) (hướng lên trên), không phải đi xuống, nên \\(T_2\\) không thể đi xuống \\(B_3\\) hay về \\(A\\) được.</li>\n</ul>",
    "samePatternIds": [
      71
    ]
  },
  {
    "id": 7,
    "code": "[C10-PATH-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài \\(r\\) giữa 2 đỉnh khác nhau trong đồ thị \\(K_n\\).",
    "cheat": "Dùng thẳng công thức cho \\(K_n\\), khỏi nhập ma trận. <strong>Cheat Lỏ:</strong> <em>\"Đồ thị </em>\\(K_n\\)<em> đường dài </em>\\(3\\)<em>: phang ngay </em>\\(n^2 - 3n + 3\\)<em> (tổng quát dài </em>\\(r\\)<em>: </em>\\(\\frac{(n-1)^r - (-1)^r}{n}\\)<em>)!\"</em>",
    "q": "How many paths of length \\(3\\) between two different <span class='kw'>vertices</span> in the <span class='kw'>graph</span> \\(K_4\\)?",
    "viQ": "Có bao nhiêu đường đi độ dài \\(3\\) giữa hai <span class='kw'>đỉnh</span> khác nhau trong <span class='kw'>đồ thị</span> \\(K_4\\)?",
    "options": {
      "A": "5",
      "B": "9",
      "C": "3",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Trong \\(K_n\\) (đủ mọi cạnh giữa \\(n\\) đỉnh khác nhau, không khuyên), đường đi (<em>path</em>) độ dài \\(r\\) cho phép đi lặp lại đỉnh/cạnh.</li>\n<li><strong>Công thức tổng quát (áp dụng cho MỌI </strong>\\(K_n\\)<strong>):</strong></li>\n<li><strong>Nếu </strong>\\(r = 3\\)<strong>:</strong> \\(\\text{Số đường} = n^2 - 3n + 3\\)</li>\n<li><strong>Nếu </strong>\\(r\\)<strong> bất kỳ:</strong> \\(\\text{Số đường} = \\dfrac{(n - 1)^r - (-1)^r}{n}\\)</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Nhận diện đồ thị \\(K_4 \\implies n = 4\\), độ dài \\(r = 3\\) \\(\\to\\) thay vào công thức \\(n^2 - 3n + 3\\):</li>\n<li>\\(4^2 - 3 \\times 4 + 3\\) <em>(note: thay </em>\\(n=4\\)<em>)</em></li>\n<li>\\(= 16 - 12 + 3\\) <em>(note: tính lũy thừa và nhân trước)</em></li>\n<li>\\(= 7\\) \\(\\implies\\) <strong>Chọn D</strong>.</li>\n<li><strong>Thao tác Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong> (nếu số lớn):</strong> Bấm <code>4 x² - 3 × 4 + 3 =</code> \\(\\to\\) <kbd class=\"casio-key\">7</kbd> (hoặc công thức tổng quát <kbd class=\"casio-key\">(3^3 - (-1)^3) ÷ 4 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">7</kbd>).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc nhầm </strong><kbd class=\"casio-key\">2</kbd><strong> đường khác nhau thành </strong><code>simple path</code><strong>:</strong> Nếu chỉ đếm đường không lặp đỉnh (<em>simple path</em>), \\(K_4\\) chỉ có \\(1 + 2 = 3\\) đường (đáp án nhiễu <strong>C. 3</strong>). Trong MAD101, chữ <code>paths</code> không kèm chữ <code>simple</code> luôn tính theo \\(A^r\\)!</li>\n<li><strong>Bẫy đọc nhầm ô đường chéo:</strong> Ô trên đường chéo của \\(A^3\\) là <kbd class=\"casio-key\">6</kbd> (đi từ 1 đỉnh về lại chính nó), ô ngoài đường chéo mới là <kbd class=\"casio-key\">7</kbd> (giữa 2 đỉnh khác nhau).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 8,
    "code": "[C6-FUN-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 6 - Phép đếm cơ bản (<em>Counting</em>)",
    "topic": "Đếm số hàm đơn ánh (<em>one-to-one</em>) tăng (<em>increasing</em>) từ tập \\(k\\) phần tử sang tập \\(n\\) phần tử.",
    "cheat": "Bấm thẳng tổ hợp \\(C(n, k)\\) trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Hàm đơn ánh mà tăng (hoặc giảm): chọn xong tự xếp đúng 1 kiểu </em>\\(\\to\\)<em> phang ngay <strong><kbd class=\"casio-key\">nCk</kbd></strong>!\"</em>",
    "q": "Consider the <span class='kw'>functions</span> \\(f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4, 5, 6, 7, 8\\}\\). How many <span class='kw'>one-to-one</span> functions that are <strong><span class='kw'>increasing</span></strong>?",
    "viQ": "Xét các <span class='kw'>hàm</span> \\(f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4, 5, 6, 7, 8\\}\\). Có bao nhiêu hàm <span class='kw'>đơn ánh</span> <strong><span class='kw'>tăng</span></strong>?",
    "options": {
      "A": "60",
      "B": "None of the other choices is correct",
      "C": "90",
      "D": "70",
      "E": "85"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất siêu dễ hiểu:</strong> Chỉ cần đếm <strong>SỐ LƯỢNG phần tử</strong> 2 bên (trái \\(k = 4\\), phải \\(n = 8\\)), không quan tâm các số cụ thể bên trong là số mấy. Hễ bốc đại \\(4\\) số từ \\(8\\) số (VD: <code>{2, 5, 7, 8}</code>) thì chỉ có <strong>duy nhất 1 cách xếp tăng dần</strong> <code>f(1)=2 &lt; f(2)=5 &lt; f(3)=7 &lt; f(4)=8</code>.</li>\n<li><strong>Phân biệt nhanh 3 biến thể hay ra thi:</strong></li>\n<li class=\"sub-li\"><strong>One-to-one</strong> <em>(không có increasing/decreasing)</em>: bấm <strong><kbd class=\"casio-key\">nPk</kbd></strong> (<code>Phải P Trái</code>).</li>\n<li class=\"sub-li\"><strong>One-to-one + increasing / decreasing</strong>: bấm <strong><kbd class=\"casio-key\">nCk</kbd></strong> (<code>Phải C Trái</code>).</li>\n<li class=\"sub-li\"><strong>Non-decreasing / non-increasing</strong> <em>(cho phép dấu =)</em>: bấm <strong><kbd class=\"casio-key\">(n+k-1)Ck</kbd></strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Tập nguồn có \\(k = 4\\) phần tử, tập đích có \\(n = 8\\) phần tử \\(\\to\\) mỗi cách chọn \\(4\\) số từ \\(8\\) số cho đúng \\(1\\) hàm đơn ánh tăng \\(\\implies\\) Số hàm \\(= C(8, 4) = 70\\) \\(\\implies\\) <strong>Chọn D</strong>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">8</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">÷</kbd> <em>(hiện chữ <strong><code>C</code></strong>)</em> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Màn hình hiện <strong><kbd class=\"casio-key\">70</kbd></strong> <em>(note: tổ hợp chập 4 của 8)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy bấm nhầm Chỉnh hợp </strong><kbd class=\"casio-key\">nPr</kbd><strong>:</strong> Nhiều bạn thấy chữ <em>one-to-one</em> là bấm quen tay <code>8P4 = 1680</code>. Thấy có chữ <strong>increasing / decreasing</strong> là phải dùng <strong><code>C</code></strong> (tổ hợp)**, không dùng <code>P</code>!</li>\n<li><strong>Bẫy phân biệt </strong><code>increasing</code><strong> vs </strong><code>non-decreasing</code><strong>:</strong> <em>Increasing</em> (hoặc <em>strictly increasing</em> / <em>one-to-one increasing</em>) là tăng ngặt \\(\\to C(n, k)\\); còn <em>non-decreasing</em> (không giảm, có dấu <kbd class=\"casio-key\">=</kbd>) mới là \\(C(n+k-1, k)\\).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 9,
    "code": "[C10-ISO-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra hai đồ thị đẳng cấu (<em>Graph Isomorphism</em>) và chỉ ra lý do không đẳng cấu.",
    "cheat": "<strong>Đòn 1 · KHỐI (connected components):</strong> Chỗ đường cắt nhau KHÔNG có chấm đen thì không dính nhau!<br>• <strong>Hình 1:</strong> 2 hình vuông chồng chéo rời nhau (\\(C_4 \\cup C_4\\)) → <strong>2 KHỐI</strong>.<br>• <strong>Hình 2:</strong> Ngôi sao 8 cánh vẽ 1 nét liền đi hết 8 chấm (\\(C_8\\)) → <strong>1 KHỐI</strong>.<br>Khác số khối (<code>2 ≠ 1</code>) ⇒ <strong>Chọn A</strong>!",
    "q": "Are these two graphs <span class='kw'>isomorphic</span>? If not, what is the reason?<div class=\"q-svg-wrap\" style=\"display:flex;gap:18px;flex-wrap:wrap;justify-content:center;margin-top:10px;\"><svg width=\"160\" height=\"148\" viewBox=\"0 0 160 148\" class=\"q-svg\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:8px;\" aria-label=\"Graph 1: two overlapping squares\"><polygon points=\"59.3,22.1 129.9,51.3 100.7,121.9 30.1,92.7\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"100.7,22.1 129.9,92.7 59.3,121.9 30.1,51.3\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"59.3\" cy=\"22.1\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"100.7\" cy=\"22.1\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"129.9\" cy=\"51.3\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"129.9\" cy=\"92.7\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"100.7\" cy=\"121.9\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"59.3\" cy=\"121.9\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"30.1\" cy=\"92.7\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"30.1\" cy=\"51.3\" r=\"3.2\" fill=\"#0f172a\"/></svg><svg width=\"160\" height=\"148\" viewBox=\"0 0 160 148\" class=\"q-svg\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:8px;\" aria-label=\"Graph 2: 8-pointed star\"><polygon points=\"59.3,22.1 129.9,92.7 30.1,92.7 100.7,22.1 100.7,121.9 30.1,51.3 129.9,51.3 59.3,121.9\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"59.3\" cy=\"22.1\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"100.7\" cy=\"22.1\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"129.9\" cy=\"51.3\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"129.9\" cy=\"92.7\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"100.7\" cy=\"121.9\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"59.3\" cy=\"121.9\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"30.1\" cy=\"92.7\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"30.1\" cy=\"51.3\" r=\"3.2\" fill=\"#0f172a\"/></svg></div>",
    "viQ": "Hai đồ thị này có <span class='kw'>đẳng cấu</span> với nhau không? Nếu không, lý do là gì?",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of connected components",
      "B": "No, they are not isomorphic because they do not have the same number of vertices of degree 2",
      "C": "No, they are not isomorphic because they do not have the same number of edges",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Không, vì không có cùng số thành phần liên thông"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Hai đồ thị đẳng cấu phải giữ nguyên hoàn toàn cấu trúc nối đỉnh, tức là phải bằng nhau mọi thông số:</li>\n<li class=\"sub-li\"><strong>1.</strong> Số đỉnh (\\(|V|\\)) và số cạnh (\\(|E|\\)).</li>\n<li class=\"sub-li\"><strong>2.</strong> Số lượng đỉnh ở mỗi bậc (ví dụ: cùng số đỉnh bậc 2).</li>\n<li class=\"sub-li\"><strong>3.</strong> <strong>Số thành phần liên thông</strong> (<em>connected components</em>) và cấu trúc chu trình (ví dụ: 2 hình vuông rời \\(C_4 \\cup C_4\\) không thể biến thành 1 vòng 8 đỉnh \\(C_8\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đếm cả 2 hình đều có <kbd class=\"casio-key\">8</kbd> chấm đen (đỉnh), mỗi đỉnh có <kbd class=\"casio-key\">2</kbd> dây (bậc 2) \\(\\implies\\) đều có <kbd class=\"casio-key\">8</kbd> cạnh (loại B, C) \\(\\to\\) dò theo dây ở hình trên thấy <strong>2 hình tứ giác rời nhau</strong> (\\(C_4 \\cup C_4\\), tức 2 thành phần liên thông), còn hình dưới đi liền một mạch <strong>1 vòng 8 đỉnh</strong> (\\(C_8\\), tức 1 thành phần liên thông) \\(\\implies\\) <strong>Chọn A</strong>. <em>(Bài này không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Thông số kiểm tra</th><th>Hình trên</th><th>Hình dưới</th><th>Kết luận</th></tr><tr><td><strong>Số đỉnh (chấm đen)</strong></td><td><kbd class=\"casio-key\">8</kbd></td><td><kbd class=\"casio-key\">8</kbd></td><td>Bằng nhau</td></tr><tr><td><strong>Số đỉnh bậc 2</strong></td><td><kbd class=\"casio-key\">8</kbd> <em>(mọi đỉnh đều bậc 2)</em></td><td><kbd class=\"casio-key\">8</kbd> <em>(mọi đỉnh đều bậc 2)</em></td><td>Bằng nhau <em>(loại B)</em></td></tr><tr><td><strong>Số cạnh</strong></td><td><kbd class=\"casio-key\">8</kbd></td><td><kbd class=\"casio-key\">8</kbd></td><td>Bằng nhau <em>(loại C)</em></td></tr><tr><td><strong>Số thành phần liên thông</strong></td><td><strong><kbd class=\"casio-key\">2</kbd></strong> <em>(2 vòng 4 đỉnh rời nhau)</em></td><td><strong><kbd class=\"casio-key\">1</kbd></strong> <em>(1 vòng 8 đỉnh nối liền)</em></td><td><strong>Khác nhau </strong>\\(\\to\\)<strong> Chọn A</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giao điểm giả:</strong> Chỗ 2 đoạn thẳng cắt nhau <strong>không có chấm tròn đen</strong> thì KHÔNG phải đỉnh, đừng đếm nhầm thành đỉnh bậc 4!</li>\n<li><strong>Bẫy nhìn hình ngôi sao tưởng giống nhau:</strong> Cả hai đều vẽ kiểu ngôi sao 8 đỉnh đối xứng nên rất dễ chọn nhầm <strong>D (Yes)</strong>; bắt buộc phải đặt bút dò 1 vòng xem nó tách làm 2 khối hay liền 1 khối.</li>\n</ul>",
    "samePatternIds": [
      80
    ]
  },
  {
    "id": 10,
    "code": "[C4-DIV-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tìm thương \\(q\\) và số dư \\(r\\) khi chia số nguyên âm (<em>Division Algorithm</em>).",
    "cheat": "Loại đáp án có \\(r < 0\\) rồi thử ngược <code>d × q + r</code> trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Số dư </em>\\(r\\)<em> CẤM ÂM (</em>\\(0 \\le r < d\\)<em>)! Loại sạch </em>\\(r < 0\\)<em> rồi bấm <strong><code>d × q + r</code></strong> ra đúng <strong><code>a</code></strong> là lụm!\"</em>",
    "q": "<span class='kw'>Find</span> the quotient \\(q\\) and <span class='kw'>remainder</span> \\(r\\) of the divisions: \\(-98\\) is divided by \\(5\\).",
    "viQ": "<span class='kw'>Tìm</span> thương \\(q\\) và <span class='kw'>số dư</span> \\(r\\) của phép chia: \\(-98\\) chia cho \\(5\\).",
    "options": {
      "A": "\\(q = -20, r = 2\\)",
      "B": "\\(q = -19, r = -3\\)",
      "C": "\\(q = -20, r = -2\\)",
      "D": "\\(q = -19, r = 3\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Phép chia có dư chuẩn toán rời rạc luôn viết dưới dạng \\(a = d \\cdot q + r\\) và <strong>bắt buộc </strong>\\(0 \\le r < d\\) (số dư không bao giờ được âm).</li>\n<li><strong>Công thức tổng quát:</strong></li>\n</ul>\n<div class=\"math-display\">\\[q = \\left\\lfloor \\frac{a}{d} \\right\\rfloor, \\qquad r = a - d \\cdot q \\quad (0 \\le r < d)\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Điều kiện \\(0 \\le r < 5\\) \\(\\implies\\) loại ngay B (\\(r=-3\\)) và C (\\(r=-2\\)) \\(\\to\\) thử A: \\(5 \\times (-20) + 2 = -100 + 2 = -98\\) (đúng!); thử D: \\(5 \\times (-19) + 3 = -92 \\ne -98\\) (loại) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Cách thử ngược: Bấm <kbd class=\"casio-key\">5 × (-20) + 2 =</kbd> \\(\\to\\) hiện <strong><kbd class=\"casio-key\">-98</kbd></strong> <em>(khớp đề)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Cách tính thẳng: Bấm <kbd class=\"casio-key\">-98 ÷ 5 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">-19.6</kbd> \\(\\to\\) làm tròn <strong>xuống</strong> lấy <code>q = -20</code> \\(\\to\\) bấm <kbd class=\"casio-key\">-98 - 5 × (-20) =</kbd> \\(\\to\\) <strong><kbd class=\"casio-key\">2</kbd></strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy số dư âm (giống C++/Java </strong><code>%</code><strong>):</strong> Đáp án B (\\(-19 \\times 5 - 3 = -98\\)) đúng phép tính nhưng <strong>SAI quy tắc MAD101</strong> vì \\(r = -3 < 0\\).</li>\n<li><strong>Bẫy làm tròn về 0:</strong> Thấy <kbd class=\"casio-key\">-98 ÷ 5 = -19.6</kbd> rồi lấy nhầm \\(q = -19\\); với số âm phải làm tròn <strong>xuống</strong> (về phía \\(-\\infty\\)) thành \\(-20\\).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 11,
    "code": "[C4-PRG-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tính số hạng \\(x_n\\) của dãy giả ngẫu nhiên (<em>Pseudorandom number sequence</em>).",
    "cheat": "Tính nối tiếp từng bước \\(x_0 \\to x_1 \\to \\dots \\to x_4\\) trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Thay số cũ vào công thức </em>\\(\\to\\)<em> lấy số dư chia </em>\\(m\\)<em> </em>\\(\\to\\)<em> nhét lại tính tiếp tới đúng </em>\\(x_n\\)<em> là dừng!\"</em>",
    "q": "<p>A <span class='kw'>sequence</span> of <span class='kw'>pseudorandom</span> numbers is generated as follows:</p>\n<div class=\"math-display\">\\[x_0 = 3, \\quad x_n = (5x_{n-1} + 4) \\bmod 7 \\quad \\text{for } n > 0\\]</div>\n<p><span class='kw'>Find</span> \\(x_4\\).</p>",
    "viQ": "Một <span class='kw'>dãy</span> số <span class='kw'>giả ngẫu nhiên</span> được tạo như sau: \\(x_0 = 3\\), \\(x_n = (5x_{n-1} + 4) \\bmod 7\\) với \\(n > 0\\). <span class='kw'>Tìm</span> \\(x_4\\).",
    "options": {
      "A": "4",
      "B": "6",
      "C": "2",
      "D": "None of the other choices is correct",
      "E": "0"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đây là bộ sinh đồng dư tuyến tính (<em>Linear Congruential Generator</em>): \\(x_n\\) chính là <strong>số dư</strong> (từ \\(0\\) đến \\(m - 1\\)) khi đem \\((a x_{n-1} + c)\\) chia cho \\(m\\).</li>\n<li><strong>Công thức tổng quát:</strong></li>\n</ul>\n<div class=\"math-display\">\\[x_n = (a \\cdot x_{n-1} + c) \\bmod m \\quad (0 \\le x_n < m)\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Xuất phát từ \\(x_0 = 3\\), lần lượt tính \\(5x + 4\\) rồi lấy số dư chia \\(7\\): \\(x_1 = 19 \\bmod 7 = 5 \\to x_2 = 29 \\bmod 7 = 1 \\to x_3 = 9 \\bmod 7 = 2 \\to x_4 = 14 \\bmod 7 = 0\\) \\(\\implies\\) <strong>Chọn E</strong>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Bấm nối tiếp từng bước:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>Phép tính \\((5x_{n-1} + 4)\\)</th><th>Chia <kbd class=\"casio-key\">7</kbd> lấy dư (\\(\\bmod 7\\))</th><th>Kết quả</th></tr><tr><td>\\(x_0\\)</td><td><em>(đề cho)</em></td><td>—</td><td><strong><kbd class=\"casio-key\">3</kbd></strong></td></tr><tr><td>\\(x_1\\)</td><td><kbd class=\"casio-key\">5 × 3 + 4 = 19</kbd></td><td>\\(19 - 2 \\times 7 = 5\\) <em>(note: </em>\\(19 = 2 \\cdot 7 + 5\\)<em>)</em></td><td><strong><kbd class=\"casio-key\">5</kbd></strong></td></tr><tr><td>\\(x_2\\)</td><td><kbd class=\"casio-key\">5 × 5 + 4 = 29</kbd></td><td>\\(29 - 4 \\times 7 = 1\\) <em>(note: </em>\\(29 = 4 \\cdot 7 + 1\\)<em>)</em></td><td><strong><kbd class=\"casio-key\">1</kbd></strong></td></tr><tr><td>\\(x_3\\)</td><td><kbd class=\"casio-key\">5 × 1 + 4 = 9</kbd></td><td>\\(9 - 1 \\times 7 = 2\\) <em>(note: </em>\\(9 = 1 \\cdot 7 + 2\\)<em>)</em></td><td><strong><kbd class=\"casio-key\">2</kbd></strong></td></tr><tr><td>\\(x_4\\)</td><td><kbd class=\"casio-key\">5 × 2 + 4 = 14</kbd></td><td>\\(14 - 2 \\times 7 = 0\\) <em>(note: </em>\\(14\\)<em> chia hết cho </em>\\(7\\)<em>)</em></td><td><strong><kbd class=\"casio-key\">0</kbd></strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lệch chỉ số </strong><code>x_3</code><strong> vs </strong><code>x_4</code><strong>:</strong> Đề cho \\(x_0 = 3\\) rồi hỏi \\(x_4\\) (tức tính đúng <strong>4 lần</strong>), dễ dừng nhầm ở bước 3 ra <strong><kbd class=\"casio-key\">2</kbd></strong> (đáp án nhiễu <strong>C. 2</strong>).</li>\n<li><strong>Bẫy quên lấy </strong><code>mod 7</code><strong> ở bước giữa:</strong> Nếu quên lấy dư ở bước trung gian, số phình to rất dễ bấm nhầm.</li>\n</ul>",
    "samePatternIds": [
      35,
      79
    ]
  },
  {
    "id": 12,
    "code": "[C10-COMP-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính số cạnh của đồ thị bù \\(G'\\) (<em>Complementary graph</em>).",
    "cheat": "Bấm thẳng <code>nC2 - e</code> trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Đồ thị bù </em>\\(G'\\)<em> có số cạnh = <strong><code>nC2</code></strong> trừ số cạnh của <strong><code>G</code></strong>!\"</em>",
    "q": "Let \\(G\\) be a <span class='kw'>simple graph</span>. The complementary <span class='kw'>graph</span> of \\(G\\) is the graph \\(G'\\) having the same set of <span class='kw'>vertices</span>, but there is an <span class='kw'>edge</span> connecting \\(u\\) and \\(v\\) in \\(G'\\) if and only if there is no edge connecting \\(u\\) and \\(v\\) in \\(G\\). If \\(G\\) has \\(10\\) vertices and \\(20\\) <span class='kw'>edges</span>, how many edges does \\(G'\\) have?",
    "viQ": "Cho \\(G\\) là một <span class='kw'>đơn đồ thị</span>. <span class='kw'>Đồ thị</span> bù của \\(G\\) là đồ thị \\(G'\\) có cùng tập <span class='kw'>đỉnh</span>, nhưng có <span class='kw'>cạnh</span> nối \\(u\\) và \\(v\\) trong \\(G'\\) khi và chỉ khi không có <span class='kw'>cạnh</span> nối \\(u\\) và \\(v\\) trong \\(G\\). Nếu \\(G\\) có \\(10\\) đỉnh và \\(20\\) cạnh, hỏi \\(G'\\) có bao nhiêu cạnh?",
    "options": {
      "A": "25",
      "B": "20",
      "C": "70",
      "D": "45",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Tổng số cạnh của \\(G\\) và đồ thị bù \\(G'\\) luôn bằng đúng số cạnh của đồ thị đầy đủ \\(K_n\\) (mọi cặp 2 đỉnh đều có 1 cạnh).</li>\n<li><strong>Công thức tổng quát:</strong></li>\n</ul>\n<div class=\"math-display\">\\[|E(G')| = C(n, 2) - |E(G)| = \\frac{n(n - 1)}{2} - |E(G)|\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Vì sao bấm </strong><code>10C2 - 20</code><strong>?</strong> Có \\(10\\) đỉnh, cứ bốc \\(2\\) đỉnh bất kỳ sẽ tạo ra \\(1\\) cạnh, nên tổng số cạnh tối đa (khi nối kín hết) là <code>10C2</code>. Đồ thị \\(G\\) đã lấy \\(20\\) cạnh rồi, nên đồ thị bù \\(G'\\) lấy phần còn thiếu \\(\\implies\\) bấm thẳng <strong><code>10C2 - 20</code></strong>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">MENU</kbd> <kbd class=\"casio-key\">1</kbd>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">0</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">÷</kbd> <em>(hiện chữ <strong><code>C</code></strong>)</em> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">0</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Màn hình hiện <strong><kbd class=\"casio-key\">25</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng ở </strong><kbd class=\"casio-key\">45</kbd><strong> (Đáp án D):</strong> <kbd class=\"casio-key\">45</kbd> mới là tổng số cạnh của \\(K_{10}\\), quên trừ đi <kbd class=\"casio-key\">20</kbd> cạnh của \\(G\\) là dính bẫy D.</li>\n<li><strong>Bẫy quên chia 2 (</strong><kbd class=\"casio-key\">10 × 9 = 90</kbd><strong>):</strong> Nếu quên chia 2 khi tính cạnh \\(K_{10}\\) rồi trừ <kbd class=\"casio-key\">20</kbd> sẽ ra <strong><kbd class=\"casio-key\">70</kbd></strong> (đáp án nhiễu <strong>C. 70</strong>).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 13,
    "code": "[C5-DEF-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Chọn định nghĩa đệ quy (<em>recursive definition</em>) đúng cho hàm \\(f(n)\\).",
    "cheat": "Nhập hàm vào Casio bấm <kbd class=\"casio-key\">CALC</kbd> tại \\(n = 1, 2\\) để đối chiếu ngược đáp án. <strong>Cheat Lỏ:</strong> <em>\"Nhập đề vào Casio bấm <strong><code>CALC 1</code></strong>, <strong><code>CALC 2</code></strong> — khớp cả </em>\\(f(1)\\)<em> lẫn </em>\\(f(2)\\)<em> thì lụm!\"</em>",
    "q": "<p>Choose a <span class='kw'>recursive</span> definition for the <span class='kw'>function</span>:</p>\n<div class=\"math-display\">\\[f(n) = 3^{n+1}, \\quad n = 1, 2, \\dots\\]</div>",
    "viQ": "Chọn một định nghĩa <span class='kw'>đệ quy</span> cho <span class='kw'>hàm</span> \\(f(n) = 3^{n+1}\\) với \\(n = 1, 2, \\dots\\)",
    "options": {
      "A": "\\(f(n) = n \\cdot f(n-1), \\; f(1) = 3\\)",
      "B": "None of the other choices is correct",
      "C": "\\(f(n) = 3f(n-1), \\; f(1) = 3\\)",
      "D": "\\(f(n) = 3f(n-1), \\; f(1) = 9\\)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mọi hàm xác định bằng đệ quy đều gồm 2 phần: <strong>giá trị khởi đầu</strong> (\\(f(1)\\)) và <strong>quy luật bước nhảy</strong> (\\(f(n)\\) theo \\(f(n-1)\\)). Thiếu hoặc sai 1 trong 2 phần đều là đáp án sai.</li>\n<li><strong>Công thức tổng quát:</strong> Với \\(f(n) = a^{n+k}\\), ta có \\(f(n) = a \\cdot f(n-1)\\) và \\(f(1) = a^{1+k}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Nhập \\(3^{X+1}\\) vào Casio, bấm <kbd class=\"casio-key\">CALC</kbd> cho \\(X = 1\\) ra \\(f(1) = 9\\) (loại ngay A, C vì ghi \\(f(1)=3\\)) \\(\\to\\) bấm <kbd class=\"casio-key\">CALC</kbd> cho \\(X = 2\\) ra \\(f(2) = 27\\) \\(\\to\\) kiểm tra D: \\(f(2) = 3 \\cdot f(1) = 3 \\times 9 = 27\\) (khớp 100%) \\(\\implies\\) <strong>Chọn D</strong>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">3</kbd> <code>x^■</code> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">)</kbd>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) màn hình hiện <strong><kbd class=\"casio-key\">9</kbd></strong> <em>(note: chốt </em>\\(f(1) = 9\\)<em>, loại A và C)</em>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) màn hình hiện <strong><kbd class=\"casio-key\">27</kbd></strong> <em>(note: khớp với </em>\\(3 \\times 9 = 27\\)<em> ở đáp án D)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy </strong>\\(f(1) = 3\\)<strong> (Đáp án C):</strong> Quên cộng <kbd class=\"casio-key\">+1</kbd> trên số mũ (\\(3^1 = 3\\) thay vì \\(3^{1+1} = 9\\)) là dính ngay bẫy C!</li>\n<li><strong>Bẫy quên kiểm tra </strong>\\(n = 2, 3\\)<strong>:</strong> Nếu có 2 đáp án cùng \\(f(1) = 9\\), phải bấm thêm <code>CALC 2</code> và <code>CALC 3</code> để phân biệt công thức nhân <kbd class=\"casio-key\">3</kbd> hay nhân <code>n</code>.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 14,
    "code": "[C4-MOD-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tính lũy thừa đồng dư \\(a^k \\bmod m\\) (<em>Modular exponentiation</em>).",
    "cheat": "Bấm thẳng phép chia lấy dư <kbd class=\"casio-key\">÷R</kbd> trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Mũ nhỏ phang thẳng <strong><code>a^k ÷R m</code></strong>; mũ to dò <strong><code>a^t ÷R m</code></strong> ra <strong><code>R = 1</code></strong> rồi hạ mũ!\"</em>",
    "q": "<span class='kw'>Find</span> \\(3^{17} \\bmod 26\\).",
    "viQ": "<span class='kw'>Tìm</span> số dư của \\(3^{17}\\) khi chia cho \\(26\\).",
    "options": {
      "A": "6",
      "B": "7",
      "C": "None of the other choices is correct",
      "D": "9",
      "E": "8"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Trong phép chia lấy dư, ta có thể hạ nhỏ cơ số hoặc số mũ trước khi nhân vì \\((a \\cdot b) \\bmod m = \\big((a \\bmod m) \\cdot (b \\bmod m)\\big) \\bmod m\\).</li>\n<li><strong>Công thức tổng quát:</strong> Nếu tìm được \\(a^t \\equiv 1 \\pmod m\\) và \\(k = t \\cdot q + s\\) thì:</li>\n</ul>\n<div class=\"math-display\">\\[a^k \\equiv (a^t)^q \\cdot a^s \\equiv 1^q \\cdot a^s \\equiv a^s \\pmod m\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Vì sao bấm được thẳng?</strong> Vì \\(3^{17} = 129\\,140\\,163 < 10^{10}\\) (không bị tràn số trên Casio fx-580VN X), nên máy tính chia lấy dư <kbd class=\"casio-key\">÷R</kbd> xử lý trực tiếp ra số dư chính xác.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">3</kbd> <code>x^■</code> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">7</kbd> <code>►</code> <em>(thoát khỏi số mũ)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">ALPHA</kbd> <code>■/□</code> <em>(hiện chữ <strong><kbd class=\"casio-key\">÷R</kbd></strong>)</em> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Màn hình hiện <code>4966929, R = 9</code> \\(\\implies\\) lấy <strong><code>R = 9</code></strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n<li><em>(Mẹo dự phòng nếu gặp đề mũ quá to, ví dụ </em>\\(3^{170}\\)<em>):</em> Bấm <code>3^3 ÷R 26 =</code> thấy <code>R = 1</code> \\(\\to\\) bấm <code>170 ÷R 3 =</code> lấy dư <kbd class=\"casio-key\">2</kbd> \\(\\to\\) tính <code>3^2 ÷R 26 =</code> ra <strong><kbd class=\"casio-key\">9</kbd></strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên bấm </strong><code>►</code><strong> thoát khỏi số mũ:</strong> Nếu không bấm mũi tên sang phải trước khi bấm <code>ALPHA ■/□</code>, máy sẽ nhét <code>÷R 26</code> lên trên số mũ!</li>\n<li><strong>Bẫy máy tràn số (</strong><kbd class=\"casio-key\">×10^...</kbd><strong>):</strong> Nếu thấy kết quả <code>a^k</code> có dạng <kbd class=\"casio-key\">×10^...</kbd> thì <kbd class=\"casio-key\">÷R</kbd> sẽ báo <code>Math ERROR</code> — lúc đó bắt buộc dùng mẹo hạ mũ <code>R = 1</code> ở trên.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 15,
    "code": "[C1-LOG-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Tìm biểu thức mệnh đề khớp với bảng chân trị (<em>Truth table</em>).",
    "cheat": "Đọc thẳng các hàng kết quả <code>T</code> (hoặc thử số <code>T=1, F=0</code> trên Casio). <strong>Cheat Lỏ:</strong> <em>\"Soi hàng chữ <strong><code>T</code></strong>: giữ nguyên <strong><code>T</code></strong>, gắn <strong><code>¬</code></strong> cho <strong><code>F</code></strong>, trong ngoặc dùng <strong><code>∧</code></strong>, nối các hàng bằng <strong><code>∨</code></strong>!\"</em>",
    "q": "<p><span class='kw'>Find</span> a <span class='kw'>proposition</span> with the given <span class='kw'>truth table</span>:</p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>\\(p\\)</th><th>\\(q\\)</th><th>\\(?\\)</th></tr><tr><td>T</td><td>T</td><td>F</td></tr><tr><td>T</td><td>F</td><td>F</td></tr><tr><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>T</td></tr></table></div>\n<p>(i) \\((\\neg p \\land q) \\lor (\\neg p \\land \\neg q)\\)</p>\n<p>(ii) \\(\\neg p \\land q\\)</p>\n<p>(iii) \\(q \\lor (\\neg p \\land \\neg q)\\)</p>",
    "viQ": "<span class='kw'>Tìm</span> <span class='kw'>mệnh đề</span> có <span class='kw'>bảng chân trị</span> đã cho.",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>3 ký hiệu xuất hiện trong bài (nhớ đúng 1 dòng mỗi ký hiệu):</strong></li>\n<li><strong><code>¬</code></strong> (Phủ định — Đảo ngược):** <code>¬T = F</code>, <code>¬F = T</code>.</li>\n<li><strong><code>∧</code></strong> (VÀ — Khắt khe):<strong> Chỉ ra <code>T</code> khi </strong>CẢ HAI cùng <strong><code>T</code></strong> <em>(có 1 chữ <strong><code>F</code></strong> là cả cụm <strong><code>F</code></strong> ngay)</em>.</li>\n<li><strong><code>∨</code></strong> (HOẶC — Dễ tính):<strong> Chỉ ra <code>F</code> khi </strong>CẢ HAI cùng <strong><code>F</code></strong> <em>(có 1 chữ <strong><code>T</code></strong> là cả cụm <strong><code>T</code></strong> ngay)</em>.</li>\n<li><strong>2 ký hiệu hay gặp thêm ở các câu khác:</strong></li>\n<li><strong><code>→</code></strong> (Kéo theo):<strong> Chỉ <code>F</code> duy nhất khi </strong><code>T → F</code>** <em>(đầu đúng, đuôi sai)</em>, còn lại <code>T</code> hết.</li>\n<li><strong><code>↔</code></strong> (Tương đương):<strong> </strong>Giống nhau ra <strong><code>T</code></strong> (<code>T↔T</code>, <code>F↔F</code>), khác nhau ra <code>F</code>.</li>\n<li><strong>Cách dựng mệnh đề từ Bảng chân trị (DNF):</strong> Nhìn các hàng có kết quả <strong><code>T</code></strong>, mỗi hàng viết thành cụm <code>(... ∧ ...)</code> (<code>T</code> giữ nguyên, <code>F</code> gắn <code>¬</code>), rồi nối các cụm bằng <code>∨</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Tính giá trị của từng biểu thức <strong>(i), (ii), (iii)</strong> qua đủ 4 hàng \\((p, q)\\) dựa vào quy tắc <code>¬</code>, <code>∧</code>, <code>∨</code> ở trên \\(\\to\\) đối chiếu với cột <code>?</code> (<code>F, F, T, T</code>) \\(\\implies\\) Chỉ có <strong>(i)</strong> khớp cả 4 hàng \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>\\(p\\)</th><th>\\(q\\)</th><th><strong>Đề </strong><code>?</code>**</th><th>\\(\\neg p\\)</th><th>\\(\\neg q\\)</th><th>\\(\\neg p \\land q\\) <strong>(ii)</strong></th><th>\\(\\neg p \\land \\neg q\\)</th><th><strong>(i)</strong> \\((\\neg p \\land q) \\lor (\\neg p \\land \\neg q)\\)</th><th><strong>(iii)</strong> \\(q \\lor (\\neg p \\land \\neg q)\\)</th></tr><tr><td><code>T</code></td><td><code>T</code></td><td><strong><code>F</code></strong></td><td><code>F</code></td><td><code>F</code></td><td><code>F</code> <em>(note: F∧T=F)</em></td><td><code>F</code></td><td><strong><code>F</code></strong> <em>(note: F∨F=F)</em></td><td><code>T</code> <em>(note: T∨F=T </em>\\(\\to\\)<em> <strong>Sai</strong>)</em></td></tr><tr><td><code>T</code></td><td><code>F</code></td><td><strong><code>F</code></strong></td><td><code>F</code></td><td><code>T</code></td><td><code>F</code></td><td><code>F</code></td><td><strong><code>F</code></strong></td><td><code>F</code></td></tr><tr><td><code>F</code></td><td><code>T</code></td><td><strong><code>T</code></strong></td><td><code>T</code></td><td><code>F</code></td><td><code>T</code> <em>(note: T∧T=T)</em></td><td><code>F</code></td><td><strong><code>T</code></strong> <em>(note: T∨F=T)</em></td><td><code>T</code></td></tr><tr><td><code>F</code></td><td><code>F</code></td><td><strong><code>T</code></strong></td><td><code>T</code></td><td><code>T</code></td><td><code>F</code> <em>(note: T∧F=F </em>\\(\\to\\)<em> <strong>Sai</strong>)</em></td><td><code>T</code> <em>(note: T∧T=T)</em></td><td><strong><code>T</code></strong> <em>(note: F∨T=T)</em></td><td><code>T</code></td></tr></table></div>\n<ul class=\"sol-list\">\n<li><em>(Mẹo Casio kiểm tra nhanh nếu biểu thức dài — <strong><kbd class=\"casio-key\">MENU 1</kbd></strong>, quy ước <strong><code>T=1, F=0</code></strong>, <strong><code>¬X = 1-X</code></strong>, <strong><code>∧ = ×</code></strong>, <strong><code>∨ = +</code></strong>):</em> Thử hàng 1 (<code>p=1, q=1</code>): <strong>(iii)</strong> ra <code>1 + ... ≥ 1</code> (<code>T</code> \\(\\ne\\) <code>F</code> \\(\\to\\) loại); thử hàng 4 (<code>p=0, q=0</code>): <strong>(ii)</strong> ra <kbd class=\"casio-key\">(1-0) × 0 = 0</kbd> (<code>F</code> \\(\\ne\\) <code>T</code> \\(\\to\\) loại). Còn lại <strong>(i)</strong>!</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thiếu hàng </strong><code>T</code><strong> (Đáp án B - </strong><code>(ii)</code><strong>):</strong> <code>(ii)</code> chỉ mới lấy hàng 3 (<code>¬p ∧ q</code>), bỏ quên hàng 4 (<code>¬p ∧ ¬q</code>).</li>\n<li><strong>Bẫy nhìn nhầm </strong><code>T</code><strong> thành </strong><code>F</code><strong>:</strong> Nhớ kỹ <code>T</code> = giữ nguyên chữ, <code>F</code> = thêm dấu phủ định <code>¬</code>.</li>\n</ul>",
    "samePatternIds": [
      39,
      46,
      49
    ]
  },
  {
    "id": 16,
    "code": "[C10-HAM-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện Đường đi Hamilton (<em>Hamilton path</em>) và Chu trình Hamilton (<em>Hamilton circuit</em>).",
    "cheat": "Soi cầu nối / ngõ cụt để loại nhanh chu trình, rồi vạch thử 1 đường qua hết đỉnh. <strong>Cheat Lỏ:</strong> <em>\"Hamilton = đi hết ĐỈNH, mỗi đỉnh 1 lần; thấy CẦU NỐI hoặc NGÕ CỤT </em>\\(\\to\\)<em> vứt ngay chu trình (circuit), chỉ check đường đi (path)!\"</em>",
    "q": "Choose the correct statement about the <span class='kw'>graph</span>.<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 320 150\" class=\"q-svg\" aria-label=\"Two triangles connected by a bridge\">\n  <g stroke=\"#ea580c\" stroke-width=\"2.4\" fill=\"none\">\n    <polygon points=\"50,30 50,120 120,75\"/><line x1=\"120\" y1=\"75\" x2=\"200\" y2=\"75\"/>\n    <polygon points=\"200,75 270,30 270,120\"/>\n  </g>\n  <g fill=\"var(--accent)\" stroke=\"currentColor\" stroke-width=\"1.8\">\n    <circle cx=\"50\" cy=\"30\" r=\"6\"/><circle cx=\"50\" cy=\"120\" r=\"6\"/><circle cx=\"120\" cy=\"75\" r=\"6\"/>\n    <circle cx=\"200\" cy=\"75\" r=\"6\"/><circle cx=\"270\" cy=\"30\" r=\"6\"/><circle cx=\"270\" cy=\"120\" r=\"6\"/>\n  </g>\n</svg></div>",
    "viQ": "Chọn phát biểu đúng về <span class='kw'>đồ thị</span> đã cho.",
    "options": {
      "A": "It has a Hamilton circuit",
      "B": "It has does not have Hamilton paths",
      "C": "It has a Hamilton path but does not have Hamilton circuits",
      "D": "None of the choices is correct"
    },
    "viOptions": {
      "C": "Có đường đi Hamilton nhưng không có chu trình Hamilton"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong></li>\n<li><strong>Hamilton path:</strong> Đường đi qua <strong>mọi đỉnh, mỗi đỉnh đúng 1 lần</strong>.</li>\n<li><strong>Hamilton circuit:</strong> Vòng khép kín đi qua <strong>mọi đỉnh, mỗi đỉnh đúng 1 lần</strong> rồi quay về điểm đầu.</li>\n<li><strong>Quy tắc nhận diện nhanh:</strong> Đồ thị có <strong>cạnh cầu</strong> (xóa cạnh đó là đồ thị đứt làm đôi) hoặc <strong>đỉnh bậc 1</strong> thì không thể khép thành vòng Hamilton (vì đi qua cầu/ngõ cụt xong muốn quay về phải đi lại đỉnh cũ).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Check Hamilton path:</strong> Đi từ đỉnh trên-trái \\(\\to\\) dưới-trái \\(\\to\\) giữa-trái \\(\\to\\) qua cầu sang giữa-phải \\(\\to\\) trên-phải \\(\\to\\) dưới-phải \\(\\implies\\) qua đủ cả 6 đỉnh, mỗi đỉnh 1 lần \\(\\implies\\) <strong>CÓ Hamilton path</strong> (loại B).</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Check Hamilton circuit:</strong> Giữa 2 tam giác chỉ có đúng <strong>1 cạnh cầu</strong> nối qua lại \\(\\implies\\) đi sang tam giác phải xong không có đường vòng nào khác để quay về tam giác trái mà không dẫm lại 2 đỉnh ở cầu \\(\\implies\\) <strong>KHÔNG có Hamilton circuit</strong> (loại A) \\(\\implies\\) <strong>Chọn C</strong>. <em>(Bài này nhìn hình, không dùng Casio)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Hamilton với Euler:</strong> <strong>Euler</strong> là đi hết <strong>CẠNH</strong> (so bậc chẵn/lẻ); <strong>Hamilton</strong> là đi hết <strong>ĐỈNH</strong>! Đừng đếm bậc chẵn/lẻ cho bài Hamilton.</li>\n<li><strong>Bẫy nhầm 2 tam giác đều có chu trình:</strong> Từng tam giác riêng lẻ có vòng, nhưng cả đồ thị bị thắt cổ chai bởi 1 cạnh cầu ở giữa nên không tạo được 1 vòng lớn qua hết 6 đỉnh.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 17,
    "code": "[C11-TRV-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm vị trí của 1 đỉnh khi duyệt cây theo thứ tự trước (<em>Preorder traversal</em>).",
    "cheat": "Đếm nhanh các đỉnh nằm bên trái nhánh <code>d</code> cộng thêm gốc <code>a</code>. <strong>Cheat Lỏ:</strong> <em>\"Preorder = Cha trước, Con trái </em>\\(\\to\\)<em> phải; đếm sạch các chấm bên trái nhánh chứa nó (cộng gốc) rồi <strong><kbd class=\"casio-key\">+1</kbd></strong> là ra!\"</em>",
    "q": "If using preorder traversal to visit the <span class='kw'>vertices</span> of the given rooted <span class='kw'>tree</span>, what is the position of <span class='kw'>vertex</span> <code>d</code>?<p><img src=\"images/de1_q17.png\" alt=\"Rooted tree Q17\" style=\"width:320px;max-width:100%;height:auto;border-radius:8px;background:#fff;padding:6px;border:1px solid var(--border);margin-top:8px;\"></p>",
    "viQ": "Nếu dùng phép duyệt tiền thứ tự (<em>preorder</em>) để thăm các <span class='kw'>đỉnh</span> của <span class='kw'>cây</span> có gốc đã cho, <span class='kw'>đỉnh</span> <code>d</code> nằm ở vị trí thứ mấy?",
    "options": {
      "A": "4th",
      "B": "7th",
      "C": "11th",
      "D": "13th",
      "E": "None of the choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> <strong>Preorder</strong> luôn thăm <strong>Cha trước, rồi mới thăm toàn bộ các nhánh Con từ Trái sang Phải</strong>.</li>\n<li><strong>Quy tắc chung:</strong></li>\n<li><strong>Preorder:</strong> Cha \\(\\to\\) Con (Trái \\(\\to\\) Phải). <em>(Chạm gốc nào ghi ngay gốc đó trước khi chui xuống con)</em>.</li>\n<li><strong>Inorder:</strong> Con trái nhất \\(\\to\\) Cha \\(\\to\\) Các con còn lại.</li>\n<li><strong>Postorder:</strong> Con (Trái \\(\\to\\) Phải) \\(\\to\\) Cha cuối cùng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Vì <code>d</code> là gốc của nhánh thứ 3 (bên phải), theo Preorder ta thăm gốc <code>a</code>, thăm hết nhánh <code>b</code>, thăm hết nhánh <code>c</code>, rồi <strong>chạm ngay </strong><code>d</code><strong> đầu tiên của nhánh phải</strong> \\(\\to\\) đếm số đỉnh:</li>\n<li>Gốc: <code>a</code> (<kbd class=\"casio-key\">1</kbd> đỉnh)</li>\n<li>Nhánh <code>b</code>: <code>b, e, k, l, m, f, g, n, r, s</code> (<kbd class=\"casio-key\">10</kbd> đỉnh)</li>\n<li>Nhánh <code>c</code>: <code>c</code> (<kbd class=\"casio-key\">1</kbd> đỉnh)</li>\n<li>Cộng Casio <kbd class=\"casio-key\">MENU 1</kbd>: <kbd class=\"casio-key\">1 + 10 + 1 + 1 = 13</kbd> <em>(note: <strong><kbd class=\"casio-key\">+1</kbd></strong> cuối là đỉnh <strong><code>d</code></strong>)</em> \\(\\implies\\) <strong><code>13th</code></strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm tầng dưới của </strong><code>b</code><strong>:</strong> Nhìn nhanh <code>a -&gt; b -&gt; c -&gt; d</code> rồi chọn nhầm <strong><code>4th</code></strong> (đáp án nhiễu <strong>A</strong>) — phải duyệt <strong>hết sạch con cháu</strong> của <code>b</code> (<kbd class=\"casio-key\">10</kbd> đỉnh) trước khi sang <code>c</code>!</li>\n<li><strong>Bẫy đếm thiếu </strong><kbd class=\"casio-key\">1</kbd><strong>:</strong> Đếm được <kbd class=\"casio-key\">12</kbd> đỉnh bên trái xong quên <kbd class=\"casio-key\">+1</kbd> cho chính <code>d</code> (hoặc đếm nhầm <code>11th</code> vì sót <code>c</code> hay <code>f</code>).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 18,
    "code": "[C11-HGT-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm chiều cao (<em>height</em>) của cây có gốc cho bằng hình vẽ.",
    "cheat": "Đếm số cạnh trên nhánh dài nhất từ <strong>ô vuông đen</strong> (gốc) ra đến lá xa nhất (nhánh góc dưới-trái):<br>• Gốc đen (0) → 1 → 2 → 3 → 4 → lá ngoài cùng (<strong>5</strong>).<br>\\(\\implies\\) <strong>Chọn D (5)</strong>!",
    "q": "Given the rooted <span class='kw'>tree</span> where the root is the black square. <span class='kw'>Find</span> the <span class='kw'>height</span> of this tree.<p><img src=\"images/de1_q18.png\" alt=\"Rooted tree Q18\" style=\"max-width:100%;height:auto;border-radius:8px;background:#fff;padding:6px;border:1px solid var(--border);margin-top:8px;\"></p>",
    "viQ": "Cho <span class='kw'>cây</span> có gốc là ô vuông màu đen. <span class='kw'>Tìm</span> <span class='kw'>chiều cao</span> của cây này.",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "6"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chiều cao (height) của cây có gốc bằng <strong>số cạnh</strong> trên đường đi dài nhất từ gốc (ô vuông đen) đến một lá.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1:</strong> Xác định gốc là ô vuông màu đen ở trung tâm (mức 0).</li>\n<li><strong>Bước 2:</strong> Lần theo nhánh dài nhất đi xuống phía dưới bên trái: qua 5 cạnh mới tới lá xa nhất ⇒ chiều cao cây = <strong>5</strong>.</li>\n<li><strong>Kết luận:</strong> <strong>Chọn D (5)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm đỉnh thay vì đếm cạnh:</strong> Đường dài nhất có <strong>5 ô vuông</strong> (1 đen + 4 xanh) nhưng chiều cao phải là <strong><kbd class=\"casio-key\">4</kbd></strong> (đếm đoạn nối), rất dễ chọn nhầm <strong><kbd class=\"casio-key\">5</kbd></strong> (đáp án nhiễu <strong>D</strong>).</li>\n<li><strong>Bẫy nhìn sót nhánh trái:</strong> Toàn bộ phía trên, phải, dưới đều chỉ cao <kbd class=\"casio-key\">3</kbd> (đáp án nhiễu <strong>B</strong>); phải soi kỹ góc 7–9 giờ mới thấy tầng thứ <kbd class=\"casio-key\">4</kbd> thò ra.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 19,
    "code": "[C10-HAM-02]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện của \\(m, n\\) để đồ thị hai phía đầy đủ \\(K_{m,n}\\) có chu trình Hamilton (<em>Hamilton circuit</em>).",
    "cheat": "Nhớ 2 vế: cân 2 bên + thử hình vuông \\(K_{2,2}\\). <strong>Cheat Lỏ:</strong> <em>\"Muốn vòng kín </em>\\(K_{m,n}\\)<em> phải cân 2 bên (</em>\\(m = n\\)<em>), và </em>\\(K_{2,2}\\)<em> là hình vuông đã đi được </em>\\(\\implies m \\ge 2\\)<em>!\"</em>",
    "q": "<span class='kw'>Find</span> all values of \\(m\\) and \\(n\\) such that the complete bi-partite <span class='kw'>graph</span> \\(K_{m,n}\\) have <span class='kw'>Hamilton circuits</span>.",
    "viQ": "<span class='kw'>Tìm</span> tất cả các giá trị của \\(m\\) và \\(n\\) sao cho <span class='kw'>đồ thị</span> hai phía đầy đủ \\(K_{m,n}\\) có <span class='kw'>chu trình Hamilton</span>.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "\\(m = n\\)<strong> and </strong>\\(m \\ge 2\\)",
      "C": "\\(m = n\\) and \\(m \\ge 3\\)",
      "D": "\\(m > n\\) and \\(n \\ge 2\\)",
      "E": "\\(m > n\\) and \\(n \\ge 3\\)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đồ thị hai phía \\(K_{m,n}\\) chỉ có cạnh nối giữa 2 nhóm đỉnh (\\(m\\) đỉnh trái, \\(n\\) đỉnh phải). Muốn đi qua mỗi đỉnh đúng 1 lần rồi quay về điểm đầu, đường đi buộc phải nhảy <strong>Trái </strong>\\(\\to\\)<strong> Phải </strong>\\(\\to\\)<strong> Trái </strong>\\(\\to\\)<strong> Phải...</strong> liên tục \\(\\implies\\) số đỉnh 2 bên phải <strong>bằng nhau</strong> (\\(m = n\\)).</li>\n<li><strong>Điều kiện tổng quát:</strong></li>\n<li>Với \\(K_{m,n}\\): có chu trình Hamilton \\(\\iff\\) \\(m = n \\ge 2\\) <em>(vì </em>\\(K_{1,1}\\)<em> chỉ có 1 cạnh nối 2 đỉnh, chưa thành vòng; từ </em>\\(K_{2,2}\\)<em> trở lên đã khép vòng được)</em>.</li>\n<li><em>(Nhớ kèm cho </em>\\(K_n\\)<em>)</em>: có chu trình Hamilton \\(\\iff n \\ge 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Do phải đi xen kẽ 2 phía nên \\(m = n\\) (loại ngay D, E).</li>\n<li class=\"sub-li\"><strong>2.</strong> Thử trường hợp \\(m = n = 2\\) (\\(K_{2,2}\\)): gồm 2 đỉnh trái và 2 đỉnh phải nối kín với nhau tạo thành <strong>hình vuông 4 cạnh</strong> \\(\\to\\) rõ ràng đi được 1 vòng khép kín qua hết 4 đỉnh \\(\\implies\\) \\(m = 2\\) thỏa mãn (loại C vì C đòi \\(m \\ge 3\\)) \\(\\implies\\) <strong>Chọn B</strong>. <em>(Bài lý thuyết, không dùng Casio)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy </strong>\\(m \\ge 3\\)<strong> (Đáp án C):</strong> Nhiều bạn nhớ nhầm điều kiện của đồ thị đầy đủ \\(K_n\\) (\\(n \\ge 3\\)) lắp sang cho \\(K_{m,n}\\), quên mất \\(K_{2,2}\\) đã có <strong>4 đỉnh</strong> (tạo thành hình vuông \\(C_4\\))!</li>\n<li><strong>Bẫy </strong>\\(m > n\\)<strong>:</strong> Nếu 2 bên lệch nhau (ví dụ \\(K_{3,2}\\)), đi hết bên ít đỉnh trước là hết chỗ quay lại bên nhiều đỉnh, không bao giờ khép vòng được.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 20,
    "code": "[C10-BIP-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện đồ thị hai phía (<em>Bipartite graphs</em>) trong danh sách các đồ thị đặc biệt.",
    "cheat": "Quét mắt loại ngay những thằng chứa tam giác (\\(K_n \\ge 3\\), \\(W_n\\)). <strong>Cheat Lỏ:</strong> <em>\"Thấy tam giác (</em>\\(K_n \\ge 3\\)<em>, </em>\\(W_n\\)<em>, </em>\\(C_{\\text{lẻ}}\\)<em>) là VỨT; chỉ giữ </em>\\(K_{m,n}\\)<em> và </em>\\(C_{\\text{chẵn}}\\)<em>!\"</em>",
    "q": "<span class='kw'>Find</span> all <span class='kw'>bipartite</span> graphs in the list: \\(K_4, W_4, C_4, K_{3,4}\\).<br>(i) \\(K_4, W_4\\)<br>(ii) \\(W_4, C_4\\)<br>(iii) \\(C_4, K_{3,4}\\)",
    "viQ": "<span class='kw'>Tìm</span> tất cả các đồ thị <span class='kw'>hai phía</span> trong danh sách: \\(K_4, W_4, C_4, K_{3,4}\\).",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đồ thị là <strong>hai phía (<em>bipartite</em>)</strong> \\(\\iff\\) <strong>KHÔNG chứa chu trình lẻ</strong> (hễ có 1 hình tam giác 3 cạnh là không thể tô 2 màu Đen–Trắng xen kẽ được).</li>\n<li><strong>Quy tắc chuẩn 4 họ đồ thị:</strong></li>\n<li>\\(K_{m,n}\\): <strong>Có</strong> (luôn là đồ thị hai phía).</li>\n<li>\\(C_n\\): <strong>Có khi </strong>\\(n\\)<strong> chẵn</strong> (\\(C_4, C_6 \\dots\\)); Không khi \\(n\\) lẻ.</li>\n<li>\\(K_n\\) (\\(n \\ge 3\\)): <strong>Không</strong> (chứa tam giác).</li>\n<li>\\(W_n\\) (\\(n \\ge 3\\)): <strong>Không</strong> (bánh xe có tâm nối vành ngoài tạo toàn tam giác).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Soi từng đồ thị trong danh sách \\(\\{K_4, W_4, C_4, K_{3,4}\\}\\) xem cái nào không có tam giác \\(\\implies\\) chỉ còn \\(C_4\\) và \\(K_{3,4}\\) (tức <strong>(iii)</strong>) \\(\\implies\\) <strong>Chọn D</strong>. <em>(Bài lý thuyết, không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Đồ thị</th><th>Đặc điểm</th><th>Có chu trình lẻ / tam giác?</th><th>Kết luận</th></tr><tr><td>\\(K_4\\)</td><td>Đầy đủ 4 đỉnh</td><td><strong>Có</strong> <em>(toàn tam giác)</em></td><td><strong>Loại</strong></td></tr><tr><td>\\(W_4\\)</td><td>Bánh xe (4 đỉnh ngoài + 1 tâm)</td><td><strong>Có</strong> <em>(tâm nối 2 đỉnh vành ngoài thành tam giác)</em></td><td><strong>Loại</strong></td></tr><tr><td>\\(C_4\\)</td><td>Vòng 4 đỉnh (hình vuông)</td><td><strong>Không</strong> <em>(độ dài 4 chẵn)</em></td><td><strong>ĐÚNG</strong></td></tr><tr><td>\\(K_{3,4}\\)</td><td>Hai phía đầy đủ (3 bên trái, 4 bên phải)</td><td><strong>Không</strong> <em>(chia sẵn 2 phe)</em></td><td><strong>ĐÚNG</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy </strong>\\(W_4\\)<strong> (Đáp án B):</strong> Thấy số <kbd class=\"casio-key\">4</kbd> chẵn ở \\(W_4\\) tưởng giống \\(C_4\\) nên chọn nhầm <code>(ii)</code> — nhớ kỹ bánh xe \\(W_n\\) có thêm <strong>1 trục tâm ở giữa</strong>, nối ra vành ngoài thành 4 hình tam giác ghép lại nên <strong>KHÔNG bao giờ</strong> là đồ thị hai phía!</li>\n</ul>",
    "samePatternIds": [
      55
    ]
  },
  {
    "id": 21,
    "code": "[C4-GCD-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tính \\(\\dfrac{\\text{lcm}(a, b)}{\\gcd(a, b)}\\) khi đã cho sẵn phân tích thừa số nguyên tố của \\(a\\) và \\(b\\).",
    "cheat": "Trừ thẳng số mũ của từng cơ số nguyên tố (<code>|mũ a - mũ b|</code>). <strong>Cheat Lỏ:</strong> <em>\"Thương <strong><code>lcm / gcd</code></strong> = TRỪ THẲNG SỐ MŨ từng cơ số (<strong><code>|mũ a - mũ b|</code></strong>), ra mũ <strong><kbd class=\"casio-key\">0</kbd></strong> thì gạch bỏ!\"</em>",
    "q": "Suppose \\(a = 2^3 3^4 5^2 7^1\\) and \\(b = 2^2 3^3 5^4 7^1\\). <span class='kw'>Find</span> \\(\\dfrac{\\text{lcm}(a, b)}{\\gcd(a, b)}\\).<br>(i) \\(2^2 3^1 5^2\\)<br>(ii) \\(2^1 3^1 5^1 7^1\\)<br>(iii) \\(2^1 3^1 5^2 7^1\\)<br>(iv) \\(2^1 3^1 5^2\\)",
    "viQ": "Cho \\(a = 2^3 3^4 5^2 7^1\\) và \\(b = 2^2 3^3 5^4 7^1\\). <span class='kw'>Tìm</span> \\(\\dfrac{\\text{BCNN}(a, b)}{\\text{ƯCLN}(a, b)}\\).",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(iii)",
      "D": "(i)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Với mỗi thừa số nguyên tố \\(p\\) có mũ \\(x\\) ở \\(a\\) và mũ \\(y\\) ở \\(b\\):</li>\n<li>\\(\\text{lcm}(a, b)\\) lấy \\(p^{\\max(x, y)}\\), còn \\(\\gcd(a, b)\\) lấy \\(p^{\\min(x, y)}\\).</li>\n<li>Chia hai lũy thừa cùng cơ số là <strong>trừ số mũ</strong>: \\(\\dfrac{p^{\\max(x, y)}}{p^{\\min(x, y)}} = p^{|x - y|}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải (Trừ mũ từng cơ số):</strong></li>\n<li>Cơ số <kbd class=\"casio-key\">2</kbd>: \\(|3 - 2| = 1 \\implies 2^1\\)</li>\n<li>Cơ số <kbd class=\"casio-key\">3</kbd>: \\(|4 - 3| = 1 \\implies 3^1\\)</li>\n<li>Cơ số <kbd class=\"casio-key\">5</kbd>: \\(|2 - 4| = 2 \\implies 5^2\\)</li>\n<li>Cơ số <kbd class=\"casio-key\">7</kbd>: \\(|1 - 1| = 0 \\implies 7^0 = 1\\) <em>(bỏ số <strong><kbd class=\"casio-key\">7</kbd></strong>)</em></li>\n<li>Ghép lại: \\(2^1 3^1 5^2\\) \\(\\to\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n<li><em>(Nếu muốn bấm Casio <strong><kbd class=\"casio-key\">MENU 1</kbd></strong> kiểm tra lại)</em>: Lấy kết quả \\(2 \\times 3 \\times 5^2 = 150\\), khớp với \\(\\text{lcm}(a,b) / \\gcd(a,b)\\).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ lại </strong>\\(7^1\\)<strong> (Đáp án C - </strong><code>(iii)</code><strong>):</strong> Hai bên đều có \\(7^1\\) nên \\(\\text{lcm}\\) là \\(7^1\\), \\(\\gcd\\) cũng là \\(7^1\\), chia nhau ra \\(7^0 = 1\\) (triệt tiêu mất <kbd class=\"casio-key\">7</kbd>), rất nhiều bạn nhìn nhầm giữ lại \\(7^1\\).</li>\n<li><strong>Bẫy nhìn nhầm dấu mũ:</strong> Lấy <kbd class=\"casio-key\">2^3 ÷ 2^2</kbd> phải ra <kbd class=\"casio-key\">2^1</kbd> (trừ mũ), đừng nhìn nhầm thành <kbd class=\"casio-key\">2^2</kbd> (đáp án nhiễu <strong>D - </strong><code>(i)</code>**).</li>\n</ul>",
    "samePatternIds": [
      44
    ]
  },
  {
    "id": 22,
    "code": "[C11-PRE-01]",
    "codeNote": "Cùng khuôn với Câu 4 — đổi từ hình cây sang bảng mã",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Giải mã chuỗi nhị phân dùng bảng mã tiền tố (<em>Prefix coding scheme</em>).",
    "cheat": "Khớp từng cụm bit từ trái sang phải theo bảng mã (hoặc ghép ngược từ đáp án). <strong>Cheat Lỏ:</strong> <em>\"Cắt từng khúc từ trái sang phải đúng với bảng mã — thấy khớp chữ nào chặt phăng khúc đó rồi đọc tiếp!\"</em>",
    "q": "Give the <span class='kw'>coding scheme</span>: <code>a: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101.</code> <span class='kw'>Find</span> the word represented by <code>011110101011</code>.",
    "viQ": "Cho <span class='kw'>bảng mã</span>: <code>a: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101.</code> <span class='kw'>Tìm</span> từ được biểu diễn bởi chuỗi <code>011110101011</code>.",
    "options": {
      "A": "test",
      "B": "text",
      "C": "tea",
      "D": "teat"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đây là <strong>mã tiền tố (<em>prefix code</em>)</strong> — không có mã nào là đoạn đầu của mã khác \\(\\implies\\) cắt bit từ trái sang phải chỉ có <strong>1 cách duy nhất</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Cắt chuỗi <kbd class=\"casio-key\">011110101011</kbd> từ trái sang phải: <kbd class=\"casio-key\">011</kbd> (<code>t</code>) \\| <kbd class=\"casio-key\">11</kbd> (<code>e</code>) \\| <kbd class=\"casio-key\">0101</kbd> (<code>x</code>) \\| <kbd class=\"casio-key\">011</kbd> (<code>t</code>) \\(\\implies\\) ghép lại thành <strong><code>text</code></strong> \\(\\implies\\) <strong>Chọn B</strong>. <em>(Bài này không dùng Casio)</em>.</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Chặng</th><th>Cụm bit cắt được từ trái</th><th>Chữ tương ứng</th><th>Chuỗi bit còn lại</th></tr><tr><td><strong>1</strong></td><td><kbd class=\"casio-key\">011</kbd></td><td><strong><code>t</code></strong></td><td><kbd class=\"casio-key\">110101011</kbd></td></tr><tr><td><strong>2</strong></td><td><kbd class=\"casio-key\">11</kbd></td><td><strong><code>e</code></strong></td><td><kbd class=\"casio-key\">0101011</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">0101</kbd></td><td><strong><code>x</code></strong></td><td><kbd class=\"casio-key\">011</kbd></td></tr><tr><td><strong>4</strong></td><td><kbd class=\"casio-key\">011</kbd></td><td><strong><code>t</code></strong></td><td><em>(hết)</em></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm </strong><code>s</code><strong> (</strong><kbd class=\"casio-key\">0100</kbd><strong>) và </strong><code>x</code><strong> (</strong><kbd class=\"casio-key\">0101</kbd><strong>):</strong> Cả 2 chữ đầu đều là <code>te</code> (<kbd class=\"casio-key\">011</kbd> + <kbd class=\"casio-key\">11</kbd>), chỉ khác đúng chữ thứ 3: <kbd class=\"casio-key\">0101</kbd> là <strong><code>x</code></strong> (không phải <kbd class=\"casio-key\">0100</kbd> là <code>s</code> ở đáp án A).</li>\n</ul>",
    "samePatternIds": [
      4
    ]
  },
  {
    "id": 23,
    "code": "[C11-MAR-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm số đỉnh ít nhất (<em>least number of vertices</em>) của cây \\(m\\)-phân đầy đủ (<em>full </em>\\(m\\)<em>-ary tree</em>) có chiều cao \\(h\\).",
    "cheat": "Bấm thẳng <code>m × h + 1</code> trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Cây </em>\\(m\\)<em>-phân đầy đủ cao </em>\\(h\\)<em>: ÍT ĐỈNH NHẤT bấm ngay <strong><code>m × h + 1</code></strong>!\"</em>",
    "q": "<span class='kw'>Find</span> the least number of <span class='kw'>vertices</span> of a full \\(3\\)-ary <span class='kw'>tree</span> of <span class='kw'>height</span> \\(3\\).",
    "viQ": "<span class='kw'>Tìm</span> số <span class='kw'>đỉnh</span> ít nhất của một <span class='kw'>cây</span> \\(3\\)-phân đầy đủ có <span class='kw'>chiều cao</span> bằng \\(3\\).",
    "options": {
      "A": "10",
      "B": "7",
      "C": "8",
      "D": "6"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Cây \\(m\\)<strong>-phân đầy đủ</strong> (<em>full </em>\\(m\\)<em>-ary tree</em>) bắt buộc mỗi nút trong phải có <strong>đúng </strong>\\(m\\)<strong> con</strong>. Để đạt chiều cao \\(h\\) với <strong>ít đỉnh nhất</strong>, mỗi tầng chỉ cần <strong>1 nút</strong> đẻ ra \\(m\\) con (tổng \\(h\\) lần đẻ), cộng thêm \\(1\\) nút gốc ban đầu.</li>\n<li><strong>Công thức tổng quát:</strong></li>\n</ul>\n<div class=\"math-display\">\\[n_{\\min} = m \\cdot h + 1\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Vì sao bấm </strong><kbd class=\"casio-key\">3 × 3 + 1</kbd><strong>?</strong> Đề cho cây <kbd class=\"casio-key\">3</kbd>-phân (\\(m = 3\\)) và chiều cao <kbd class=\"casio-key\">3</kbd> (\\(h = 3\\)). Có <kbd class=\"casio-key\">1</kbd> gốc ở tầng 0, qua <kbd class=\"casio-key\">3</kbd> tầng đẻ (mỗi tầng đẻ thêm <kbd class=\"casio-key\">3</kbd> con) \\(\\implies\\) tổng số đỉnh ít nhất là <kbd class=\"casio-key\">3 × 3 + 1</kbd>.</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Màn hình hiện <strong><kbd class=\"casio-key\">10</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên </strong><kbd class=\"casio-key\">+ 1</kbd><strong> (gốc):</strong> Bấm <kbd class=\"casio-key\">3 × 3 = 9</kbd> hoặc nhầm <kbd class=\"casio-key\">2 × 3 + 1 = 7</kbd> (đáp án nhiễu <strong>B. 7</strong> — đây là của cây nhị phân <kbd class=\"casio-key\">2</kbd>-ary).</li>\n<li><strong>Bẫy nhầm sang cây thường (không có chữ </strong><code>full</code><strong>):</strong> Nếu đề KHÔNG có chữ <code>full</code> (chỉ nói <em>3-ary tree of height 3</em>), khi đó mỗi tầng chỉ cần 1 nút kéo thẳng xuống nên đáp án là \\(h + 1 = 4\\). Thấy chữ <strong><code>full</code></strong> là bắt buộc nhân \\(m\\): <code>m × h + 1</code>!</li>\n</ul>",
    "samePatternIds": [
      69
    ]
  },
  {
    "id": 24,
    "code": "[C11-EXP-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix expression</em>).",
    "cheat": "Gom từng cụm <code>2 số + 1 dấu</code> từ trái sang phải rồi bấm Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Hậu tố (Postfix): đọc từ trái sang phải, hễ gặp DẤU là ngoạm 2 số ngay bên trái tính luôn (trái trước, phải sau)!\"</em>",
    "q": "<span class='kw'>Find</span> the value of the <span class='kw'>postfix expression</span>: <code>3 2 ↑ 6 + 5 4 - - 3 2 1 + + -</code>",
    "viQ": "<span class='kw'>Tìm</span> giá trị của <span class='kw'>biểu thức hậu tố</span>: <code>3 2 ↑ 6 + 5 4 - - 3 2 1 + + -</code>",
    "options": {
      "A": "7",
      "B": "23",
      "C": "12",
      "D": "8",
      "E": "16"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Biểu thức hậu tố viết toán tử ở sau 2 toán hạng: <code>A B op</code> \\(= A \\text{ op } B\\) (trong đó <code>↑</code> là lũy thừa \\(A^B\\)).</li>\n<li><strong>Quy tắc tính:</strong> Quét từ <strong>trái </strong>\\(\\to\\)<strong> phải</strong>, gặp phép toán nào thì lấy đúng <strong>2 số đứng liền kề bên trái</strong> nó để tính (số đứng trước là \\(A\\), số đứng sau là \\(B\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Gom từng cụm <code>2 số + 1 dấu</code> từ trái sang phải:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>Cụm <code>2 số + 1 dấu</code> đầu tiên</th><th>Tính ra</th><th>Chuỗi còn lại sau khi thay</th></tr><tr><td><strong>1</strong></td><td><code>3 2 ↑</code></td><td>\\(3^2 = \\mathbf{9}\\)</td><td><kbd class=\"casio-key\">9 6 + 5 4 - - 3 2 1 + + -</kbd></td></tr><tr><td><strong>2</strong></td><td><kbd class=\"casio-key\">9 6 +</kbd></td><td>\\(9 + 6 = \\mathbf{15}\\)</td><td><kbd class=\"casio-key\">15 5 4 - - 3 2 1 + + -</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">5 4 -</kbd></td><td>\\(5 - 4 = \\mathbf{1}\\)</td><td><kbd class=\"casio-key\">15 1 - 3 2 1 + + -</kbd></td></tr><tr><td><strong>4</strong></td><td><kbd class=\"casio-key\">15 1 -</kbd></td><td>\\(15 - 1 = \\mathbf{14}\\)</td><td><kbd class=\"casio-key\">14 3 2 1 + + -</kbd></td></tr><tr><td><strong>5</strong></td><td><kbd class=\"casio-key\">2 1 +</kbd></td><td>\\(2 + 1 = \\mathbf{3}\\)</td><td><kbd class=\"casio-key\">14 3 3 + -</kbd></td></tr><tr><td><strong>6</strong></td><td><kbd class=\"casio-key\">3 3 +</kbd></td><td>\\(3 + 3 = \\mathbf{6}\\)</td><td><kbd class=\"casio-key\">14 6 -</kbd></td></tr><tr><td><strong>7</strong></td><td><kbd class=\"casio-key\">14 6 -</kbd></td><td>\\(14 - 6 = \\mathbf{8}\\)</td><td><strong><kbd class=\"casio-key\">8</kbd></strong> <em>(xong)</em></td></tr></table></div>\n<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Sau khi gom thành biểu thức trung tố <kbd class=\"casio-key\">(3^2 + 6) - (5 - 4) - (3 + 2 + 1)</kbd>, bấm thẳng:<br><kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">3</kbd> <code>x²</code> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) màn hình hiện <strong><kbd class=\"casio-key\">8</kbd></strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược phép trừ (</strong><kbd class=\"casio-key\">4 - 5</kbd><strong> thay vì </strong><kbd class=\"casio-key\">5 - 4</kbd><strong>):</strong> Với <kbd class=\"casio-key\">5 4 -</kbd>, số đứng trước (<kbd class=\"casio-key\">5</kbd>) là số bị trừ \\(\\implies 5 - 4 = 1\\). Đảo ngược thành <kbd class=\"casio-key\">-1</kbd> là ra sai ngay!</li>\n<li><strong>Bẫy dấu </strong><code>↑</code><strong>:</strong> Ký hiệu <code>↑</code> là <strong>lũy thừa</strong> (\\(3^2 = 9\\)), không phải phép nhân (\\(3 \\times 2 = 6\\)).</li>\n</ul>",
    "samePatternIds": [
      27,
      47
    ]
  },
  {
    "id": 25,
    "code": "[C10-CUT-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh khớp (<em>cut vertices</em>) và cạnh cầu (<em>cut edges</em>) của đồ thị.",
    "cheat": "Tìm vòng khép kín lớn nhất, rồi đếm các cạnh và đỉnh thò ra ngoài vòng. <strong>Cheat Lỏ:</strong> <em>\"Cạnh nằm trên VÒNG KÍN không bao giờ là cầu; mọi cạnh thò ra ngoài vòng đều là CẦU, và mọi đỉnh không cụt dính vào cầu đều là KHỚP!\"</em>",
    "q": "How many <span class='kw'>cut vertices</span> and <span class='kw'>cut edges</span> in this <span class='kw'>graph</span>?<p><img src=\"images/de1_q25.png\" alt=\"Cut vertices and cut edges Q25\" style=\"max-width:100%;height:auto;border-radius:8px;background:#fff;padding:6px;border:1px solid var(--border);margin-top:8px;\"></p>",
    "viQ": "Có bao nhiêu <span class='kw'>đỉnh khớp</span> và <span class='kw'>cạnh cầu</span> trong <span class='kw'>đồ thị</span> này?",
    "options": {
      "A": "1 and 3",
      "B": "2 and 1",
      "C": "3 and 2",
      "D": "1 and 1",
      "E": "2 and 2"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong></li>\n<li><strong>Cut edge (Cạnh cầu):</strong> Cạnh mà khi xóa nó, đồ thị bị đứt thành 2 mảnh (tăng số thành phần liên thông). Cạnh nằm trong chu trình không bao giờ là cầu.</li>\n<li><strong>Cut vertex (Đỉnh khớp):</strong> Đỉnh mà khi xóa nó (và các cạnh nối với nó), đồ thị bị đứt thành \\(\\ge 2\\) mảnh. Đỉnh bậc 1 ở đầu mút không phải đỉnh khớp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đặt tên 8 chấm đỏ: hàng trên \\(T_1\\) (trái), \\(T_2\\) (giữa); bên trái \\(M_1\\) (giữa-trái), \\(B_1\\) (dưới-trái); cụm phải \\(B_2\\) (dưới-giữa), \\(M_2\\) (giữa), \\(M_3\\) (phải), \\(B_3\\) (dưới-phải).</li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Tìm vòng khép kín:</strong> 6 đỉnh \\(\\{T_1, T_2, B_3, M_3, M_2, B_2\\}\\) nối thành <strong>1 vòng 6 cạnh khép kín</strong> (\\(T_1-T_2-B_3-M_3-M_2-B_2-T_1\\)) \\(\\implies\\) 6 cạnh này <strong>không phải cầu</strong>.</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Soi phần đuôi thò ra ngoài vòng:</strong> Từ \\(T_2\\) thò ra đuôi 2 cạnh \\(T_2 - M_1 - B_1\\).</li>\n<li class=\"sub-li\"><strong>Cạnh cầu:</strong> Cả <strong>2 cạnh</strong> trên đuôi (\\(T_2 - M_1\\) và \\(M_1 - B_1\\)) cắt cạnh nào cũng làm đứt đồ thị \\(\\implies\\) <strong><kbd class=\"casio-key\">2</kbd></strong> cut edges**.</li>\n<li class=\"sub-li\"><strong>Đỉnh khớp:</strong> Trên đuôi có \\(T_2\\) (nối vòng với đuôi) và \\(M_1\\) (nằm giữa \\(T_2\\) và \\(B_1\\)) \\(\\implies\\) <strong><kbd class=\"casio-key\">2</kbd></strong> cut vertices** <em>(đỉnh </em>\\(B_1\\)<em> là đầu mút bậc 1 nên không tính)</em>.</li>\n<li>Kết luận: <strong>2 và 2</strong> \\(\\implies\\) <strong>Chọn E</strong>. <em>(Bài nhìn hình, không dùng Casio)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giao điểm không có chấm đỏ:</strong> Chỗ 2 dây chéo nhau ở giữa-trái và giữa-phải <strong>không có chấm đỏ</strong>, không được coi là đỉnh!</li>\n<li><strong>Bẫy đếm thiếu cầu </strong>\\(T_2 - M_1\\)<strong> (Đáp án B: </strong><code>2 and 1</code><strong>):</strong> Nhiều bạn chỉ thấy cạnh rìa \\(M_1 - B_1\\) là cầu mà quên mất cạnh chéo \\(T_2 - M_1\\) cũng nằm ngoài vòng kín nên cũng là cầu!</li>\n</ul>",
    "samePatternIds": [
      68,
      78,
      83
    ]
  },
  {
    "id": 26,
    "code": "[C5-SET-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Kiểm tra cặp số \\((x, y)\\) thuộc tập hợp định nghĩa đệ quy (<em>Recursively defined set</em>).",
    "cheat": "Kiểm tra tính chia hết của tổng \\((x + y)\\) bằng Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Cộng 2 số tăng ở đề được </em>\\(m\\)<em>; cộng 2 số ở đáp án cái nào CHIA HẾT cho </em>\\(m\\)<em> là lụm!\"</em>",
    "q": "Let \\(S\\) be the <span class='kw'>subset</span> of the set of ordered pairs of <span class='kw'>integers</span> defined <span class='kw'>recursively</span> by:<br><strong>Basis step:</strong> \\((0, 0) \\in S\\).<br><strong><span class='kw'>Recursive</span> step:</strong> If \\((a, b) \\in S\\), then \\((a + 2, b + 3) \\in S\\) and \\((a + 3, b + 2) \\in S\\).<br>Which element is in \\(S\\)?",
    "viQ": "Cho \\(S\\) là <span class='kw'>tập con</span> các cặp <span class='kw'>số nguyên</span> được định nghĩa <span class='kw'>đệ quy</span> bởi:<br><strong>Bước cơ sở:</strong> \\((0, 0) \\in S\\).<br><strong>Bước <span class='kw'>đệ quy</span>:</strong> Nếu \\((a, b) \\in S\\) thì \\((a + 2, b + 3) \\in S\\) và \\((a + 3, b + 2) \\in S\\).<br>Phần tử nào sau đây thuộc \\(S\\)?",
    "options": {
      "A": "\\((6, 6)\\)",
      "B": "\\((9, 9)\\)",
      "C": "\\((10, 10)\\)",
      "D": "\\((8, 8)\\)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Cả hai phép biến đổi \\((+2, +3)\\) và \\((+3, +2)\\) đều làm <strong>tổng hai tọa độ </strong>\\(a + b\\)<strong> tăng thêm đúng </strong>\\(5\\) (\\(2 + 3 = 5\\)).</li>\n<li><strong>Quy tắc bất biến:</strong> Xuất phát từ \\((0, 0)\\) (tổng \\(= 0\\)), sau \\(k\\) bước bất kỳ thì \\(a + b = 5k\\), tức là \\(a + b\\)<strong> luôn phải chia hết cho </strong>\\(5\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Vì sao kiểm tra chia hết cho </strong><kbd class=\"casio-key\">5</kbd><strong>?</strong> Độ tăng mỗi bước là \\(2 + 3 = 5\\). Thử tổng <code>x + y</code> của từng đáp án xem cái nào chia hết cho <kbd class=\"casio-key\">5</kbd>:</li>\n<li>A: <kbd class=\"casio-key\">6 + 6 = 12</kbd> (không chia hết cho 5) \\(\\to\\) <strong>Loại</strong></li>\n<li>B: <kbd class=\"casio-key\">9 + 9 = 18</kbd> (không chia hết cho 5) \\(\\to\\) <strong>Loại</strong></li>\n<li><strong>C: </strong><kbd class=\"casio-key\">10 + 10 = 20</kbd><strong> (<kbd class=\"casio-key\">20 ÷ 5 = 4</kbd>, chia hết!) \\(\\to\\) </strong>ĐÚNG** <em>(từ </em>\\((0,0)\\)<em> đi 2 lần </em>\\((+2,+3)\\)<em> và 2 lần </em>\\((+3,+2)\\)<em> ra đúng </em>\\((10,10)\\)<em>)</em>.</li>\n<li>D: <kbd class=\"casio-key\">8 + 8 = 16</kbd> (không chia hết cho 5) \\(\\to\\) <strong>Loại</strong></li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong> nếu số to):</strong> Bấm <kbd class=\"casio-key\">(10 + 10)</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <code>■/□</code> <em>(lấy <strong><kbd class=\"casio-key\">÷R</kbd></strong>)</em> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) hiện <code>4, R = 0</code> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn số đẹp </strong><kbd class=\"casio-key\">(6, 6)</kbd><strong> hoặc </strong><kbd class=\"casio-key\">(9, 9)</kbd><strong>:</strong> Thấy <kbd class=\"casio-key\">6</kbd> chia hết cho <kbd class=\"casio-key\">2, 3</kbd> hay <kbd class=\"casio-key\">9</kbd> chia hết cho <kbd class=\"casio-key\">3</kbd> nên tưởng ghép được — nhưng phải xét <strong>TỔNG </strong>\\(x + y\\)<strong> chia hết cho </strong>\\(5\\) chứ không xét từng số lẻ!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 27,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix notation</em>).",
    "cheat": "Gom từng cụm <code>2 số + 1 dấu</code> từ trái sang phải rồi bấm Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Hậu tố (Postfix): đọc từ trái sang phải, hễ gặp DẤU là ngoạm 2 số ngay bên trái tính luôn (trái trước, phải sau)!\"</em>",
    "q": "Compute the value of the <span class='kw'>postfix notation</span>: <code>3 1 - 2 ↑ 3 1 5 + * +</code>",
    "viQ": "Tính giá trị của <span class='kw'>biểu thức hậu tố</span>: <code>3 1 - 2 ↑ 3 1 5 + * +</code>",
    "options": {
      "A": "34",
      "B": "-6",
      "C": "22",
      "D": "None of the other choices is correct",
      "E": "12"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Biểu thức hậu tố viết toán tử ở sau 2 toán hạng (<code>A B op</code> \\(= A \\text{ op } B\\)). Quét từ trái sang phải, gặp dấu phép toán đầu tiên thì lấy đúng 2 số đứng ngay bên trái nó để tính.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Gom từng cụm <code>2 số + 1 dấu</code> từ trái sang phải:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>Cụm <code>2 số + 1 dấu</code> đầu tiên</th><th>Tính ra</th><th>Chuỗi còn lại sau khi thay</th></tr><tr><td><strong>1</strong></td><td><kbd class=\"casio-key\">3 1 -</kbd></td><td>\\(3 - 1 = \\mathbf{2}\\)</td><td><code>2 2 ↑ 3 1 5 + * +</code></td></tr><tr><td><strong>2</strong></td><td><code>2 2 ↑</code></td><td>\\(2^2 = \\mathbf{4}\\)</td><td><kbd class=\"casio-key\">4 3 1 5 + * +</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">1 5 +</kbd></td><td>\\(1 + 5 = \\mathbf{6}\\)</td><td><kbd class=\"casio-key\">4 3 6 * +</kbd></td></tr><tr><td><strong>4</strong></td><td><kbd class=\"casio-key\">3 6 *</kbd></td><td>\\(3 \\times 6 = \\mathbf{18}\\)</td><td><kbd class=\"casio-key\">4 18 +</kbd></td></tr><tr><td><strong>5</strong></td><td><kbd class=\"casio-key\">4 18 +</kbd></td><td>\\(4 + 18 = \\mathbf{22}\\)</td><td><strong><kbd class=\"casio-key\">22</kbd></strong> <em>(xong)</em></td></tr></table></div>\n<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Sau khi gom thành <kbd class=\"casio-key\">(3 - 1)^2 + 3 × (1 + 5)</kbd>, bấm thẳng:<br><kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">)</kbd> <code>x²</code> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) màn hình hiện <strong><kbd class=\"casio-key\">22</kbd></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gom nhầm 2 số không liền kề:</strong> Ở bước <kbd class=\"casio-key\">4 3 1 5 +</kbd>, dấu <kbd class=\"casio-key\">+</kbd> đầu tiên phải ngoạm <strong><kbd class=\"casio-key\">1 5 +</kbd></strong> (<kbd class=\"casio-key\">= 6</kbd>), tuyệt đối không nhảy cóc lấy <kbd class=\"casio-key\">3 + 1</kbd>!</li>\n<li><strong>Bẫy dấu </strong><kbd class=\"casio-key\">*</kbd><strong>:</strong> Ký hiệu <kbd class=\"casio-key\">*</kbd> là phép nhân (\\(3 \\times 6 = 18\\)).</li>\n</ul>",
    "samePatternIds": [
      24,
      47
    ]
  },
  {
    "id": 28,
    "code": "[C11-REL-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đếm số tổ tiên (<em>ancestors</em>) của một đỉnh trên cây có gốc.",
    "cheat": "Lần thẳng từ đỉnh <code>d</code> ngược lên gốc <code>a</code>, bỏ chính <code>d</code> ra. <strong>Cheat Lỏ:</strong> <em>\"Tổ tiên (ancestors) = lần thẳng lên gốc, ĐẾM HẾT ĐỈNH TRÊN ĐƯỜNG (trừ chính nó ra)!\"</em>",
    "q": "How many <span class='kw'>ancestors</span> of the <span class='kw'>vertex</span> <code>d</code>?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 360 190\" class=\"q-svg\" aria-label=\"Rooted tree with root a and child d\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"180\" y1=\"22\" x2=\"105\" y2=\"68\"/><line x1=\"180\" y1=\"22\" x2=\"185\" y2=\"76\"/><line x1=\"180\" y1=\"22\" x2=\"255\" y2=\"68\"/>\n    <line x1=\"105\" y1=\"68\" x2=\"70\" y2=\"122\"/><line x1=\"105\" y1=\"68\" x2=\"108\" y2=\"122\"/><line x1=\"105\" y1=\"68\" x2=\"145\" y2=\"122\"/>\n    <line x1=\"70\" y1=\"122\" x2=\"42\" y2=\"170\"/><line x1=\"70\" y1=\"122\" x2=\"70\" y2=\"170\"/><line x1=\"70\" y1=\"122\" x2=\"98\" y2=\"170\"/>\n    <line x1=\"255\" y1=\"68\" x2=\"225\" y2=\"122\"/><line x1=\"255\" y1=\"68\" x2=\"262\" y2=\"122\"/><line x1=\"255\" y1=\"68\" x2=\"298\" y2=\"122\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"180\" cy=\"22\" r=\"4.5\"/><circle cx=\"105\" cy=\"68\" r=\"4.5\"/><circle cx=\"185\" cy=\"76\" r=\"5.5\" fill=\"var(--accent)\"/>\n    <circle cx=\"255\" cy=\"68\" r=\"4.5\"/><circle cx=\"70\" cy=\"122\" r=\"4.5\"/><circle cx=\"108\" cy=\"122\" r=\"4.5\"/>\n    <circle cx=\"145\" cy=\"122\" r=\"4.5\"/><circle cx=\"42\" cy=\"170\" r=\"4.5\"/><circle cx=\"70\" cy=\"170\" r=\"4.5\"/>\n    <circle cx=\"98\" cy=\"170\" r=\"4.5\"/><circle cx=\"225\" cy=\"122\" r=\"4.5\"/><circle cx=\"262\" cy=\"122\" r=\"4.5\"/><circle cx=\"298\" cy=\"122\" r=\"4.5\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" fill=\"currentColor\">\n    <text x=\"176\" y=\"13\">a</text><text x=\"90\" y=\"63\">b</text><text x=\"169\" y=\"79\" fill=\"var(--accent)\">d</text><text x=\"265\" y=\"64\">c</text>\n    <text x=\"55\" y=\"120\">e</text><text x=\"95\" y=\"118\">h</text><text x=\"153\" y=\"125\">g</text>\n    <text x=\"31\" y=\"173\">i</text><text x=\"58\" y=\"174\">n</text><text x=\"105\" y=\"173\">k</text>\n    <text x=\"213\" y=\"125\">f</text><text x=\"253\" y=\"128\">l</text><text x=\"306\" y=\"122\">m</text>\n  </g>\n</svg></div>",
    "viQ": "Có bao nhiêu <span class='kw'>tổ tiên</span> của <span class='kw'>đỉnh</span> <code>d</code>?",
    "options": {
      "A": "1",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "2",
      "E": "0"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> <strong>Tổ tiên (<em>ancestors</em>)</strong> của một đỉnh \\(v\\) là tập hợp tất cả các đỉnh nằm trên đường đi từ gốc (<em>root</em>) đến \\(v\\), <strong>không bao gồm chính </strong>\\(v\\) (tức là: cha, ông, cụ... của \\(v\\)).</li>\n<li><strong>Quy tắc nhanh:</strong> Số tổ tiên của \\(v\\) luôn bằng đúng <strong>mức (<em>level</em>) của </strong>\\(v\\) (gốc có 0 tổ tiên, con của gốc có 1 tổ tiên, cháu có 2 tổ tiên...).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Nhìn hình, từ <code>d</code> đi ngược lên gốc <code>a</code> chỉ qua đúng 1 đỉnh là cha <code>a</code> \\(\\to\\) bỏ chính <code>d</code> ra, chỉ có duy nhất <strong>1 tổ tiên</strong> là <code>a</code> \\(\\implies\\) <strong>Chọn A</strong>. <em>(Bài nhìn hình, không dùng Casio)</em>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm luôn chính </strong><code>d</code><strong> (Đáp án D: </strong><kbd class=\"casio-key\">2</kbd><strong>):</strong> Tổ tiên KHÔNG tính chính mình (<code>a, d</code> là 2 đỉnh nhưng chỉ có <code>a</code> là tổ tiên).</li>\n<li><strong>Bẫy đếm nhầm sang anh em (</strong><code>b, c</code><strong>):</strong> Anh em cùng cha (<code>b, c</code>) là <em>siblings</em>, KHÔNG phải tổ tiên (<em>ancestors</em>).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 29,
    "code": "[C11-FOR-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm công thức số lá (\\(l\\)) của cây \\(m\\)-phân đầy đủ theo \\(m\\) và tổng số đỉnh \\(v\\).",
    "cheat": "Thay cây tí hon <code>m=2, v=3, l=2</code> vào Casio <kbd class=\"casio-key\">CALC</kbd> thử ngược đáp án. <strong>Cheat Lỏ:</strong> <em>\"Quên công thức chữ </em>\\(m, v\\)<em>? Lắp ngay cây tí hon <strong><code>m=2, v=3, l=2</code></strong> bấm <strong><kbd class=\"casio-key\">CALC</kbd></strong> vào đáp án, ra đúng <strong><kbd class=\"casio-key\">2</kbd></strong> là lụm!\"</em>",
    "q": "How many <span class='kw'>leaves</span> in a full \\(m\\)-ary <span class='kw'>tree</span> with \\(v\\) <span class='kw'>vertices</span>?",
    "viQ": "Có bao nhiêu <span class='kw'>lá</span> trong một <span class='kw'>cây</span> \\(m\\)-phân đầy đủ có \\(v\\) <span class='kw'>đỉnh</span>?",
    "options": {
      "A": "\\([(m - 1)v + 1]/m\\)",
      "B": "None of the other choices is correct",
      "C": "\\((m - 1)v + 1\\)",
      "D": "\\(mv + 1\\)",
      "E": "\\((m - 1)v\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Cây \\(m\\)-phân đầy đủ có \\(i\\) nút trong và \\(l\\) lá luôn thỏa mãn \\(v = mi + 1\\) và \\(v = i + l\\).</li>\n<li><strong>Công thức tổng quát:</strong></li>\n</ul>\n<div class=\"math-display\">\\[i = \\frac{v - 1}{m}, \\qquad l = v - i = \\frac{(m - 1)v + 1}{m}\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Vì sao thay được số nhỏ </strong><code>m=2, v=3</code><strong>?</strong> Công thức tổng quát phải đúng với <strong>mọi</strong> cây \\(m\\)-phân đầy đủ, nên ta lấy cây nhỏ nhất: \\(1\\) gốc đẻ \\(2\\) lá \\(\\implies\\) \\(m = 2\\)<strong>, tổng đỉnh </strong>\\(v = 3\\)<strong>, số lá </strong>\\(l = 2\\).</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong> + </strong><kbd class=\"casio-key\">CALC</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Nhập đáp án A: <code>( ( ALPHA A - 1 ) × ALPHA B + 1 ) ÷ ALPHA A</code> <em>(coi <strong><code>A = m</code></strong>, <strong><code>B = v</code></strong>)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">CALC</kbd> nhập <code>A = 2 =</code>, <code>B = 3 =</code> \\(\\to\\) hiện <strong><kbd class=\"casio-key\">2</kbd></strong> <em>(khớp </em>\\(l=2\\)<em>)</em>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Kiểm tra nhanh các đáp án còn lại với <code>m=2, v=3</code>: C ra <kbd class=\"casio-key\">4</kbd>, D ra <kbd class=\"casio-key\">7</kbd>, E ra <kbd class=\"casio-key\">3</kbd> \\(\\to\\) đều sai!</li>\n<li class=\"sub-li\"><strong>4.</strong> Thử thêm <code>m=3, v=4</code> (1 gốc đẻ 3 lá, \\(l=3\\)) vào A: <kbd class=\"casio-key\">((3-1)×4+1)÷3 = 3</kbd> <em>(khớp 100%, loại luôn B <strong><code>None</code></strong>)</em> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đáp án C </strong><code>(m - 1)v + 1</code><strong>:</strong> Quên chia \\(m\\) ở mẫu số! Thử số nhỏ <code>m=2, v=3</code> là lòi ra ngay kết quả <kbd class=\"casio-key\">4</kbd> (nhiều hơn cả tổng số đỉnh <kbd class=\"casio-key\">3</kbd>!).</li>\n<li><strong>Bẫy đáp án B (</strong><code>None...</code><strong>):</strong> Luôn thử thêm 1 bộ số nữa (<code>m=3, v=4, l=3</code>) để chắc chắn không bị trùng hợp ngẫu nhiên.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 30,
    "code": "[C5-VAL-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Tính giá trị \\(f(n)\\) từ hệ thức truy hồi (<em>Recursive definition</em>).",
    "cheat": "Bấm nối tiếp từng bậc trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Nhẩm/viết nhanh <strong><code>f(1), f(2)</code></strong> rồi bấm <strong><code>a × (mới) + b × (cũ)</code></strong> leo từng nấc tới đúng <strong><code>f(n)</code></strong> là dừng!\"</em>",
    "q": "Suppose that \\(f\\) is defined <span class='kw'>recursively</span> by \\(f(1) = 2, \\; f(2) = 3\\) and \\(f(n) = 3f(n-1) + f(n-2)\\) for \\(n \\ge 3\\). <span class='kw'>Find</span> \\(f(6)\\).",
    "viQ": "Giả sử \\(f\\) được định nghĩa <span class='kw'>đệ quy</span> bởi \\(f(1) = 2, \\; f(2) = 3\\) và \\(f(n) = 3f(n-1) + f(n-2)\\) với \\(n \\ge 3\\). <span class='kw'>Tìm</span> \\(f(6)\\).",
    "options": {
      "A": "99",
      "B": "119",
      "C": "None of the other choices is correct",
      "D": "327",
      "E": "393"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Giá trị ở bước \\(n\\) bằng <strong>3 lần số ngay trước nó</strong> cộng <strong>1 lần số cách nó 2 bước</strong>. Cứ cuốn chiếu từng nấc từ \\(n = 3\\) lên \\(n = 6\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Bấm lần lượt theo công thức <code>3 × f(n-1) + f(n-2)</code>:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bậc cần tính</th><th>Phép bấm Casio (<kbd class=\"casio-key\">MENU 1</kbd>)</th><th>Kết quả</th></tr><tr><td>\\(f(1), f(2)\\)</td><td><em>(đề cho sẵn)</em></td><td>\\(f(1) = 2,\\; f(2) = 3\\)</td></tr><tr><td>\\(f(3)\\)</td><td><kbd class=\"casio-key\">3 × 3 + 2 =</kbd></td><td><strong><kbd class=\"casio-key\">11</kbd></strong></td></tr><tr><td>\\(f(4)\\)</td><td><kbd class=\"casio-key\">3 × 11 + 3 =</kbd></td><td><strong><kbd class=\"casio-key\">36</kbd></strong></td></tr><tr><td>\\(f(5)\\)</td><td><kbd class=\"casio-key\">3 × 36 + 11 =</kbd></td><td><strong><kbd class=\"casio-key\">119</kbd></strong></td></tr><tr><td>\\(f(6)\\)</td><td><kbd class=\"casio-key\">3 × 119 + 36 =</kbd></td><td><strong><kbd class=\"casio-key\">393</kbd></strong> \\(\\implies\\) <strong>Chọn E</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng sớm ở </strong>\\(f(5) = 119\\)<strong> (Đáp án B):</strong> Tính tới \\(f(5)\\) thấy có số <kbd class=\"casio-key\">119</kbd> trong đáp án rồi chọn vội, quên mất đề hỏi \\(f(6)\\)!</li>\n<li><strong>Bẫy đổi nhầm thứ tự </strong><code>f(n-1)</code><strong> và </strong><code>f(n-2)</code><strong>:</strong> Hệ số <kbd class=\"casio-key\">3</kbd> luôn nhân với <strong>số vừa mới tính xong</strong>, không nhân với số cũ.</li>\n</ul>",
    "samePatternIds": [
      66,
      86,
      98
    ]
  },
  {
    "id": 31,
    "code": "[C11-PRE-02]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Nhận diện bộ mã tiền tố (<em>Prefix code</em>).",
    "cheat": "Chia làm 2 phe: <strong>Phe NGẮN</strong> (2 chữ số) vs <strong>2 chữ ĐẦU của Phe DÀI</strong> (3 chữ số). Phe NGẮN đụng Phe DÀI là LOẠI (tụi Phe DÀI tự giống đầu nhau kệ nó!):<br>— A: Ngắn <code>10, 11</code> đụng đầu <code>10(1), 11(0)</code> ❌<br>— B: Ngắn <code>10</code> đụng đầu <code>10(1), 10(0)</code> ❌<br>— C: Ngắn <code>11</code> đụng đầu <code>11(0)</code> ❌<br>— <strong>D:</strong> Ngắn <code>00</code> vs đầu dài <code>10, 10, 11</code> → Sạch trơn! ⇒ <strong>Chọn D</strong>!",
    "q": "Which of these codes is <span class='kw'>prefix code</span>?",
    "viQ": "Bộ mã nào sau đây là <span class='kw'>mã tiền tố</span>?",
    "options": {
      "A": "<code>a: 101; b: 110; c: 10; d: 11</code>",
      "B": "<code>a: 101; b: 100; c: 10; d: 11</code>",
      "C": "<code>a: 101; b: 100; c: 110; d: 11</code>",
      "D": "**<code>a: 101; b: 100; c: 00; d: 111</code>"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Bộ mã là <strong>prefix code</strong> \\(\\iff\\) không có mã nào là <strong>phần đầu</strong> (<em>prefix</em>) của mã khác (ví dụ có <code>10</code> thì cấm có <code>100</code> hay <code>101</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Soi từ mã ngắn nhất (2 bit) ở từng đáp án <em>(bài nhìn mắt 3 giây, không dùng Casio)</em>:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Đáp án</th><th>Mã ngắn nhất (2 bit)</th><th>Có làm đầu của mã khác?</th><th>Kết luận</th></tr><tr><td><strong>A</strong></td><td><code>c: 10</code>, <code>d: 11</code></td><td><strong>Có</strong> (<kbd class=\"casio-key\">10</kbd> là đầu của <kbd class=\"casio-key\">101</kbd>; <kbd class=\"casio-key\">11</kbd> là đầu của <kbd class=\"casio-key\">110</kbd>)</td><td><strong>Loại</strong></td></tr><tr><td><strong>B</strong></td><td><code>c: 10</code>, <code>d: 11</code></td><td><strong>Có</strong> (<kbd class=\"casio-key\">10</kbd> là đầu của <kbd class=\"casio-key\">101</kbd> và <kbd class=\"casio-key\">100</kbd>)</td><td><strong>Loại</strong></td></tr><tr><td><strong>C</strong></td><td><code>d: 11</code></td><td><strong>Có</strong> (<kbd class=\"casio-key\">11</kbd> là đầu của <kbd class=\"casio-key\">110</kbd>)</td><td><strong>Loại</strong></td></tr><tr><td><strong>D</strong></td><td><code>c: 00</code></td><td><strong>Không</strong> (<kbd class=\"casio-key\">00</kbd> không khớp đầu với <kbd class=\"casio-key\">101</kbd>, <kbd class=\"casio-key\">100</kbd>, <kbd class=\"casio-key\">111</kbd>; 3 mã sau cùng dài 3 bit và khác nhau)</td><td><strong>ĐÚNG</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn lướt A, B, C:</strong> Thấy mỗi đáp án chỉ cần kiểm tra đúng <strong>mã ngắn nhất</strong> (<kbd class=\"casio-key\">10</kbd> hoặc <kbd class=\"casio-key\">11</kbd>), không cần kiểm tra các mã dài 3 bit với nhau (vì 2 mã cùng độ dài khác nhau không bao giờ làm đầu của nhau).</li>\n</ul>",
    "samePatternIds": [
      62,
      96
    ]
  },
  {
    "id": 32,
    "code": "[C10-EUL-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra Đường đi Euler (<em>Euler path</em>) và Chu trình Euler (<em>Euler circuit</em>) từ ma trận kề.",
    "cheat": "Đếm số <kbd class=\"casio-key\">1</kbd> trên mỗi hàng để tìm số đỉnh bậc lẻ. <strong>Cheat Lỏ:</strong> <em>\"Euler = đếm số đỉnh BẬC LẺ (tổng số 1 mỗi hàng): <strong><kbd class=\"casio-key\">0</kbd></strong> lẻ </em>\\(\\to\\)<em> có Circuit; <strong><kbd class=\"casio-key\">2</kbd></strong> lẻ </em>\\(\\to\\)<em> chỉ có Path; <strong><code>&gt;2</code></strong> lẻ </em>\\(\\to\\)<em> nghỉ chơi cả hai!\"</em>",
    "q": "<p>Given a <span class='kw'>simple graph</span> \\(G\\) with the <span class='kw'>adjacency matrix</span>. Choose the correct statement.</p>\n<div class=\"math-display\">\\[\\begin{bmatrix} 0 & 1 & 0 & 0 & 1 \\\\ 1 & 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 1 & 1 & 0 & 1 & 0 \\end{bmatrix}\\]</div>",
    "viQ": "Cho <span class='kw'>đơn đồ thị</span> \\(G\\) có <span class='kw'>ma trận kề</span> như hình. Chọn phát biểu đúng.",
    "options": {
      "A": "None of the other choices is correct",
      "B": "G does not have Euler paths",
      "C": "G has Euler paths but no Euler circuits",
      "D": "G has Euler circuits"
    },
    "viOptions": {
      "C": "G có đường đi Euler nhưng không có chu trình Euler"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Bậc của đỉnh thứ \\(i\\) bằng <strong>tổng các số </strong><code>1</code><strong> ở hàng </strong>\\(i\\) trong ma trận kề. Với đồ thị vô hướng liên thông:</li>\n<li><strong>0 đỉnh bậc lẻ</strong> \\(\\implies\\) có Euler circuit (và Euler path).</li>\n<li><strong>2 đỉnh bậc lẻ</strong> \\(\\implies\\) có Euler path, <strong>không có</strong> Euler circuit.</li>\n<li>\\(> 2\\)<strong> đỉnh bậc lẻ</strong> \\(\\implies\\) không có cả Euler path lẫn circuit.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Đếm số <kbd class=\"casio-key\">1</kbd> trên từng hàng của ma trận kề <em>(bài đếm mắt 3 giây, không dùng Casio)</em>:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Hàng (Đỉnh)</th><th>Các phần tử trên hàng</th><th>Tổng số <kbd class=\"casio-key\">1</kbd> (Bậc)</th><th>Chẵn / Lẻ</th></tr><tr><td><strong>Hàng 1</strong></td><td><kbd class=\"casio-key\">0, 1, 0, 0, 1</kbd></td><td><kbd class=\"casio-key\">2</kbd></td><td>Chẵn</td></tr><tr><td><strong>Hàng 2</strong></td><td><kbd class=\"casio-key\">1, 0, 1, 0, 1</kbd></td><td><strong><kbd class=\"casio-key\">3</kbd></strong></td><td><strong>LẺ</strong></td></tr><tr><td><strong>Hàng 3</strong></td><td><kbd class=\"casio-key\">0, 1, 0, 1, 0</kbd></td><td><kbd class=\"casio-key\">2</kbd></td><td>Chẵn</td></tr><tr><td><strong>Hàng 4</strong></td><td><kbd class=\"casio-key\">0, 0, 1, 0, 1</kbd></td><td><kbd class=\"casio-key\">2</kbd></td><td>Chẵn</td></tr><tr><td><strong>Hàng 5</strong></td><td><kbd class=\"casio-key\">1, 1, 0, 1, 0</kbd></td><td><strong><kbd class=\"casio-key\">3</kbd></strong></td><td><strong>LẺ</strong></td></tr></table></div>\n<ul class=\"sol-list\">\n<li>Có <strong>đúng </strong><kbd class=\"casio-key\">2</kbd><strong> đỉnh bậc lẻ</strong> (đỉnh 2 và đỉnh 5) và đồ thị liên thông (<kbd class=\"casio-key\">1-2-3-4-5-1</kbd>) \\(\\implies\\) <strong>Có Euler path, không có Euler circuit</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Euler với Hamilton:</strong> Thấy ma trận kề hỏi <code>Euler</code> là <strong>đếm bậc chẵn/lẻ</strong> ngay, không cần vẽ hình tìm vòng Hamilton!</li>\n<li><strong>Bẫy </strong><kbd class=\"casio-key\">2</kbd><strong> lẻ tưởng không có đường đi (Đáp án B):</strong> <kbd class=\"casio-key\">2</kbd> đỉnh bậc lẻ vẫn đi được <strong>Euler path</strong> (bắt đầu từ 1 đỉnh lẻ, kết thúc ở đỉnh lẻ còn lại), chỉ không khép vòng thành <strong>circuit</strong> được thôi.</li>\n</ul>",
    "samePatternIds": [
      48
    ]
  },
  {
    "id": 33,
    "code": "[C8-FIB-01]",
    "codeNote": "Dạng mới — cách bấm giống Câu 30",
    "chapterTitle": "Chương 8 - Kỹ thuật đếm nâng cao & Hệ thức truy hồi (<em>Advanced Counting Techniques</em>)",
    "topic": "Bài toán thỏ đẻ Fibonacci biến tấu (mỗi cặp đẻ \\(k\\) cặp/tháng).",
    "cheat": "Chuẩn sách Rosen & FUO: chốt <strong><code>a_1 = 1, a_2 = 1</code></strong> (đủ 2 tháng mới bắt đầu đẻ từ tháng 3!), rồi bấm nối tiếp <code>a_n = a_{n-1} + 2 × a_{n-2}</code> trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Thỏ đẻ </em>\\(k\\)<em> cặp sau 2 tháng: chốt <strong><code>a_1 = 1, a_2 = 1</code></strong>, rồi bấm <strong><code>(mới) + k × (cũ)</code></strong> tới đúng </em>\\(a_n\\)<em> là lụm!\"</em>",
    "q": "A young <span class='kw'>pair of rabbits</span> (one of each sex) is placed on an island. A pair of rabbits does not breed until they are \\(2\\) month old. After they are \\(2\\) month old they will produce \\(2\\) pairs of rabbits each month. <span class='kw'>Find</span> the number of pairs of rabbits after \\(5\\) months.",
    "viQ": "Một <span class='kw'>cặp thỏ</span> con được thả lên đảo. Thỏ chưa sinh sản cho đến khi đủ \\(2\\) tháng tuổi. Sau khi đủ \\(2\\) tháng tuổi, mỗi tháng chúng đẻ ra \\(2\\) cặp thỏ mới. <span class='kw'>Tìm</span> số cặp thỏ sau \\(5\\) tháng.",
    "options": {
      "A": "11",
      "B": "13",
      "C": "21",
      "D": "20"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất chuẩn sách Kenneth Rosen (Example 1 — Rabbits):</strong> Đề nói <em>\"does not breed until they are 2 months old. After they are 2 months old...\"</em> ⇒ hết <strong>Tháng 1</strong> vẫn 1 cặp (\\(a_1 = 1\\)), hết <strong>Tháng 2</strong> vừa đủ 2 tháng tuổi nên <strong>chưa đẻ</strong> (\\(a_2 = 1\\)), từ <strong>Tháng 3</strong> mới bắt đầu đẻ!</li>\n<li><strong>Công thức tổng quát (đẻ \\(k = 2\\) cặp/tháng):</strong></li>\n</ul>\n<div class=\"math-display\">\\[a_1 = 1, \\quad a_2 = 1, \\quad a_n = a_{n-1} + 2 \\cdot a_{n-2} \\quad (n \\ge 3)\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Chốt \\(a_1 = 1,\\; a_2 = 1\\), bấm nối tiếp <code>(mới) + 2 × (cũ)</code> tới đúng \\(a_5\\):</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Sau \\(n\\) tháng</th><th>Phép bấm Casio (<kbd class=\"casio-key\">MENU 1</kbd>)</th><th>Kết quả</th></tr><tr><td>\\(a_1\\)<strong> (1 tháng)</strong></td><td><em>(cặp ban đầu, 1 tháng tuổi — chưa đẻ)</em></td><td><strong><kbd class=\"casio-key\">1</kbd></strong></td></tr><tr><td>\\(a_2\\)<strong> (2 tháng)</strong></td><td><em>(vừa đủ 2 tháng tuổi — chưa đẻ)</em></td><td><strong><kbd class=\"casio-key\">1</kbd></strong></td></tr><tr><td>\\(a_3\\)<strong> (3 tháng)</strong></td><td><kbd class=\"casio-key\">1 + 2 × 1 =</kbd></td><td><strong><kbd class=\"casio-key\">3</kbd></strong></td></tr><tr><td>\\(a_4\\)<strong> (4 tháng)</strong></td><td><kbd class=\"casio-key\">3 + 2 × 1 =</kbd></td><td><strong><kbd class=\"casio-key\">5</kbd></strong></td></tr><tr><td>\\(a_5\\)<strong> (5 tháng)</strong></td><td><kbd class=\"casio-key\">5 + 2 × 3 =</kbd></td><td><strong><kbd class=\"casio-key\">11</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chết người chọn nhầm </strong><kbd class=\"casio-key\">21</kbd><strong> (Đáp án C):</strong> Nếu đặt nhầm \\(a_0 = 1, a_1 = 1\\) (cho đẻ ngay tháng 2) sẽ bị thừa 1 tháng ra <code>21</code> (<code>21</code> là đáp án của <strong>6 tháng</strong> — xem Câu 524!).</li>\n<li><strong>Nhớ cứng quy ước Rosen/FUO:</strong> Thỏ luôn bắt đầu bằng <strong><code>a_1 = 1, a_2 = 1</code></strong>, tháng 3 mới đẻ lứa đầu tiên!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 34,
    "code": "[C4-PHI-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Đếm số nguyên dương nhỏ hơn \\(n\\) và nguyên tố cùng nhau với \\(n\\) (<em>Relatively prime / Euler's totient </em>\\(\\varphi(n)\\)).",
    "cheat": "Tách \\(n\\) ra ước nguyên tố rồi gạch bỏ các số chia hết cho nó từ \\(1\\) đến \\(n-1\\). <strong>Cheat Lỏ:</strong> <em>\"Tách </em>\\(n\\)<em> ra ước nguyên tố, từ <strong><kbd class=\"casio-key\">1</kbd></strong> đến <strong><code>n-1</code></strong> gạch sạch mấy đứa chia hết cho nó, còn lại bao nhiêu đếm (nhớ tính cả số <strong><kbd class=\"casio-key\">1</kbd></strong>)!\"</em>",
    "q": "For two <span class='kw'>positive integers</span> \\(a\\) and \\(b\\), we say that \\(a\\) is relatively prime to \\(b\\) if \\(\\text{GCD}(a, b) = 1\\). How many positive <span class='kw'>integers</span> that are less than \\(15\\) and relatively prime to \\(15\\)?",
    "viQ": "Với hai <span class='kw'>số nguyên dương</span> \\(a\\) và \\(b\\), ta nói \\(a\\) nguyên tố cùng nhau với \\(b\\) nếu \\(\\text{ƯCLN}(a, b) = 1\\). Có bao nhiêu <span class='kw'>số nguyên</span> dương nhỏ hơn \\(15\\) và nguyên tố cùng nhau với \\(15\\)?",
    "options": {
      "A": "6",
      "B": "8",
      "C": "12",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Hai số có \\(\\text{ƯCLN} = 1\\) nghĩa là <strong>không cùng chia hết cho số nguyên tố nào</strong>. Với \\(n = 15 = 3 \\times 5\\), số nguyên tố cùng nhau với \\(15\\) là những số <strong>không chia hết cho </strong><code>3</code><strong> và không chia hết cho </strong><code>5</code>**.</li>\n<li><strong>Quy tắc chung:</strong> Tách \\(n\\) thành tích các số nguyên tố \\(p_1, p_2 \\dots \\to\\) từ <code>1</code> đến <code>n - 1</code> gạch bỏ các bội số của \\(p_1, p_2 \\dots \\to\\) đếm phần còn lại.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải (Gạch bỏ & Đếm):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Tách <kbd class=\"casio-key\">15 = 3 × 5</kbd> <em>(ước nguyên tố là <strong><kbd class=\"casio-key\">3</kbd></strong> và <strong><kbd class=\"casio-key\">5</kbd></strong>)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Viết dãy từ <kbd class=\"casio-key\">1</kbd> đến <kbd class=\"casio-key\">14</kbd>, gạch bỏ hết các số chia hết cho <kbd class=\"casio-key\">3</kbd> hoặc <kbd class=\"casio-key\">5</kbd> (<kbd class=\"casio-key\">3, 5, 6, 9, 10, 12</kbd>).</li>\n<li class=\"sub-li\"><strong>3.</strong> Còn lại: <strong><kbd class=\"casio-key\">1, 2, 4, 7, 8, 11, 13, 14</kbd></strong> \\(\\implies\\) đếm được <strong><kbd class=\"casio-key\">8</kbd></strong> số<strong> \\(\\implies\\) </strong>Chọn B**.</li>\n<li><em>(Dự phòng Casio nếu đề cho </em>\\(n\\)<em> to đếm tay không nổi)</em>: Bấm <kbd class=\"casio-key\">15 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> (<kbd class=\"casio-key\">FACT</kbd>) lấy <kbd class=\"casio-key\">3, 5</kbd> \\(\\to\\) bấm <kbd class=\"casio-key\">15 × (1 - 1÷3) × (1 - 1÷5) =</kbd> ra <strong><kbd class=\"casio-key\">8</kbd></strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên số </strong><kbd class=\"casio-key\">1</kbd><strong>:</strong> Số <kbd class=\"casio-key\">1</kbd> <strong>LUÔN</strong> nguyên tố cùng nhau với mọi số (\\(\\gcd(1, 15) = 1\\)), nhiều bạn tự đếm tay hay bỏ quên số <kbd class=\"casio-key\">1</kbd> nên ra nhầm <kbd class=\"casio-key\">7</kbd>. Dùng công thức \\(\\varphi(n)\\) trên Casio thì không bao giờ sót!</li>\n<li><strong>Bẫy dùng sai khi có số mũ (ví dụ </strong>\\(n = 12 = 2^2 \\times 3\\)<strong>):</strong> Công thức \\(n(1 - 1/p_1)(1 - 1/p_2)\\) <strong>chỉ lấy cơ số </strong>\\(2\\)<strong> và </strong>\\(3\\) (không lặp lại \\(2\\) hai lần).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 35,
    "code": "[C4-PRG-01]",
    "codeNote": "Cùng khuôn với Câu 11",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tính số hạng \\(x_n\\) của dãy giả ngẫu nhiên (<em>Pseudorandom number sequence</em>).",
    "cheat": "Bấm nối tiếp phép chia lấy dư <kbd class=\"casio-key\">÷R</kbd> (<code>ALPHA ■/□</code>) trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Thay số cũ vào công thức </em>\\(\\to\\)<em> bấm <strong><code>÷R m</code></strong> lấy số dư <strong><code>R</code></strong> </em>\\(\\to\\)<em> nhét lại tính tiếp tới đúng </em>\\(x_n\\)<em> là dừng!\"</em>",
    "q": "<p>A <span class='kw'>pseudorandom</span> number <span class='kw'>sequence</span> is generated as follows:</p>\n<div class=\"math-display\">\\[x_0 = 2, \\quad x_n = (3x_{n-1} + 2) \\bmod 11.\\]</div>\n<p><span class='kw'>Find</span> \\(x_3\\).</p>",
    "viQ": "Một <span class='kw'>dãy</span> số <span class='kw'>giả ngẫu nhiên</span> được tạo như sau: \\(x_0 = 2\\), \\(x_n = (3x_{n-1} + 2) \\bmod 11\\). <span class='kw'>Tìm</span> \\(x_3\\).",
    "options": {
      "A": "None of the other choices is correct",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "8"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mỗi số hạng \\(x_n\\) là <strong>số dư</strong> (từ \\(0\\) đến \\(m - 1\\)) khi đem \\((3x_{n-1} + 2)\\) chia cho \\(11\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong> với phím </strong><kbd class=\"casio-key\">÷R</kbd><strong> = </strong><code>ALPHA ■/□</code><strong>):</strong></li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>Phép bấm Casio (<kbd class=\"casio-key\">MENU 1</kbd>)</th><th>Kết quả hiển thị</th><th>Lấy số dư <code>R</code></th></tr><tr><td>\\(x_0\\)</td><td><em>(đề cho)</em></td><td>—</td><td><strong><kbd class=\"casio-key\">2</kbd></strong></td></tr><tr><td>\\(x_1\\)</td><td><code>( 3 × 2 + 2 ) ALPHA ■/□ 11 =</code></td><td><code>0, R = 8</code></td><td><strong><kbd class=\"casio-key\">8</kbd></strong></td></tr><tr><td>\\(x_2\\)</td><td><code>( 3 × 8 + 2 ) ALPHA ■/□ 11 =</code></td><td><code>2, R = 4</code></td><td><strong><kbd class=\"casio-key\">4</kbd></strong></td></tr><tr><td>\\(x_3\\)</td><td><code>( 3 × 4 + 2 ) ALPHA ■/□ 11 =</code></td><td><code>1, R = 3</code></td><td><strong><kbd class=\"casio-key\">3</kbd></strong> \\(\\implies\\) <strong>Chọn B</strong></td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng sớm ở </strong>\\(x_2 = 4\\)<strong> (Đáp án D):</strong> Đếm nhầm <code>x_0 = 2</code> là <code>x_1</code> nên mới tính tới <kbd class=\"casio-key\">4</kbd> đã dừng! Nhớ đề cho <strong><code>x_0</code></strong> và hỏi <strong><code>x_3</code></strong> \\(\\implies\\) phải bấm đúng <strong>3 lần</strong> (<code>x_1, x_2, x_3</code>).</li>\n</ul>",
    "samePatternIds": [
      11,
      79
    ]
  },
  {
    "id": 36,
    "code": "[C11-EXP-02]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đổi biểu thức trung tố (<em>Infix</em>) sang tiền tố (<em>Prefix notation</em>).",
    "cheat": "Soi phép toán làm cuối cùng để loại nhanh, rồi đẩy từng dấu lên đầu ngoặc. <strong>Cheat Lỏ:</strong> <em>\"Prefix là ĐẨY DẤU LÊN ĐẦU — phép nào làm CUỐI CÙNG thì đứng ĐẦU TIÊN!\"</em>",
    "q": "<span class='kw'>Find</span> the <span class='kw'>prefix notation</span> for the expression: <code>a / b + (c - d) * e</code>",
    "viQ": "<span class='kw'>Tìm</span> dạng <span class='kw'>ký pháp tiền tố</span> cho biểu thức: <code>a / b + (c - d) * e</code>",
    "options": {
      "A": "<code>/ a b + c d - e *</code>",
      "B": "None of the other choices is correct",
      "C": "**<code>+ / a b * - c d e</code>",
      "D": "<code>a b / c d - e * +</code>"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Ký pháp <strong>Tiền tố (<em>Prefix</em>)</strong> đặt toán tử ở <strong>trước</strong> hai toán hạng (<code>A op B</code> \\(\\to\\) <code>op A B</code>). Thứ tự ưu tiên vẫn giữ nguyên: trong ngoặc \\(\\to\\) nhân/chia \\(\\to\\) cộng/trừ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> <em>(Bài biến đổi ký tự, không dùng Casio)</em></li>\n<li class=\"sub-li\"><strong>1.</strong> Đóng ngoặc theo thứ tự ưu tiên: <code>(a / b) + ((c - d) * e)</code> \\(\\implies\\) dấu <kbd class=\"casio-key\">+</kbd> làm cuối cùng nên đứng đầu tiên (loại ngay A, D).</li>\n<li class=\"sub-li\"><strong>2.</strong> Đẩy dấu từng ngoặc lên trước:</li>\n<li class=\"sub-li\"><code>(a / b)</code> \\(\\to\\) <code>/ a b</code></li>\n<li class=\"sub-li\"><code>(c - d)</code> \\(\\to\\) <code>- c d</code></li>\n<li class=\"sub-li\"><code>((c - d) * e)</code> \\(\\to\\) <code>* - c d e</code></li>\n<li class=\"sub-li\"><strong>3.</strong> Ghép vào sau dấu <kbd class=\"casio-key\">+</kbd>: <strong><code>+ / a b * - c d e</code></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Prefix với Postfix (Đáp án D):</strong> Đáp án D (<code>a b / c d - e * +</code>) là <strong>Postfix</strong> (dấu <kbd class=\"casio-key\">+</kbd> đẩy ra cuối), còn đề hỏi <strong>Prefix</strong> (dấu <kbd class=\"casio-key\">+</kbd> đẩy lên đầu)!</li>\n</ul>",
    "samePatternIds": [
      91
    ]
  },
  {
    "id": 37,
    "code": "[C11-HUF-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính số bit trung bình (<em>average number of bits</em>) bằng mã hóa Huffman (<em>Huffman coding</em>).",
    "cheat": "Gộp 2 số bé nhất rồi cộng tất cả các tổng vừa gộp trên Casio <kbd class=\"casio-key\">MENU 1</kbd> (không cần vẽ cây). <strong>Cheat Lỏ:</strong> <em>\"Huffman tính bit trung bình: cứ GỘP 2 SỐ BÉ NHẤT khoanh lại, rồi CỘNG HẾT CÁC SỐ ĐÃ KHOANH là ra!\"</em>",
    "q": "Use <span class='kw'>Huffman coding</span> to encode these symbols with given frequencies: <code>A: 0.3, B: 0.15, C: 0.25, D: 0.2, E: 0.1</code>. What is the average number of bits required to encode a character?",
    "viQ": "Dùng <span class='kw'>mã hóa Huffman</span> cho các ký tự với tần suất: <code>A: 0.3, B: 0.15, C: 0.25, D: 0.2, E: 0.1</code>. Số bit trung bình cần để mã hóa một ký tự là bao nhiêu?",
    "options": {
      "A": "2.25",
      "B": "3.05",
      "C": "2.75",
      "D": "3.15"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Tổng số bit trung bình \\(\\sum f_i \\cdot d_i\\) bằng đúng <strong>tổng các giá trị nút cha tạo ra trong quá trình gộp</strong> (vì mỗi lá có tần suất \\(f_i\\) ở độ sâu \\(d_i\\) được cộng đúng \\(d_i\\) lần vào các nút cha phía trên nó).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong> Xếp tăng dần: <kbd class=\"casio-key\">0.1, 0.15, 0.2, 0.25, 0.3</kbd>, gộp dần 2 số bé nhất:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>2 số bé nhất đem gộp</th><th>Tổng gộp (Khoanh lại)</th><th>Dãy số còn lại</th></tr><tr><td><strong>1</strong></td><td><kbd class=\"casio-key\">0.1 + 0.15</kbd></td><td><strong><kbd class=\"casio-key\">0.25</kbd></strong></td><td><kbd class=\"casio-key\">0.2, 0.25, 0.25, 0.3</kbd></td></tr><tr><td><strong>2</strong></td><td><kbd class=\"casio-key\">0.2 + 0.25</kbd></td><td><strong><kbd class=\"casio-key\">0.45</kbd></strong></td><td><kbd class=\"casio-key\">0.25, 0.3, 0.45</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">0.25 + 0.3</kbd></td><td><strong><kbd class=\"casio-key\">0.55</kbd></strong></td><td><kbd class=\"casio-key\">0.45, 0.55</kbd></td></tr><tr><td><strong>4</strong></td><td><kbd class=\"casio-key\">0.45 + 0.55</kbd></td><td><strong><kbd class=\"casio-key\">1.00</kbd></strong></td><td><em>(xong)</em></td></tr></table></div>\n<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Cộng tất cả 4 số đã khoanh ở cột Tổng gộp:<br><kbd class=\"casio-key\">0.25 + 0.45 + 0.55 + 1 =</kbd> \\(\\to\\) màn hình hiện <strong><kbd class=\"casio-key\">2.25</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gộp nhầm số chưa phải bé nhất:</strong> Ở Bước 2 (<kbd class=\"casio-key\">0.2, 0.25, 0.25, 0.3</kbd>), phải lấy <kbd class=\"casio-key\">0.2</kbd> và <kbd class=\"casio-key\">0.25</kbd> chứ không được lấy <kbd class=\"casio-key\">0.25 + 0.25</kbd>.</li>\n<li><strong>Bẫy quên cộng số </strong><kbd class=\"casio-key\">1.00</kbd><strong> cuối cùng:</strong> Phải cộng đủ cả 4 lần gộp (tính cả lần gộp cuối ra <kbd class=\"casio-key\">1</kbd>).</li>\n</ul>",
    "samePatternIds": [
      38,
      40,
      88
    ]
  },
  {
    "id": 38,
    "code": "[C11-HUF-01]",
    "codeNote": "Cùng khuôn với Câu 37 — thay tần suất % bằng số lần đếm chữ cái",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính tổng độ dài chuỗi bit (<em>length of the bit string</em>) khi mã hóa Huffman một chuỗi chữ.",
    "cheat": "Đếm số lần xuất hiện từng chữ cái, gộp 2 số bé nhất rồi cộng các tổng vừa gộp trên Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Huffman: đếm số lần từng chữ, cứ GỘP 2 SỐ BÉ NHẤT khoanh lại, rồi CỘNG HẾT CÁC SỐ ĐÃ KHOANH là ra!\"</em>",
    "q": "<span class='kw'>Find</span> the length of the <span class='kw'>bit string</span> obtained by using <span class='kw'>Huffman coding</span> to encode the message <code>&quot;AILILI&quot;</code>.",
    "viQ": "<span class='kw'>Tìm</span> độ dài của <span class='kw'>chuỗi bit</span> thu được khi dùng <span class='kw'>mã hóa Huffman</span> để mã hóa thông điệp <code>&quot;AILILI&quot;</code>.",
    "options": {
      "A": "6",
      "B": "12",
      "C": "9",
      "D": "None of the other choices is correct",
      "E": "15"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Y hệt Câu 37 — tổng số bit của cả thông điệp bằng đúng <strong>tổng các số được tạo ra khi gộp 2 tần suất bé nhất liên tiếp</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải (3 dòng gạch số giống Câu 37):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Đếm số lần từng chữ trong <code>&quot;AILILI&quot;</code>, xếp từ bé \\(\\to\\) lớn: <code>A=1, L=2, I=3</code> \\(\\implies\\) <strong><kbd class=\"casio-key\">1, 2, 3</kbd></strong>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Cứ gạch <strong>2 số bé nhất cộng lại</strong> cho đến khi ra tổng bằng <kbd class=\"casio-key\">6</kbd> (tổng số chữ cái):</li>\n<li class=\"sub-li\">Gạch <kbd class=\"casio-key\">1</kbd> và <kbd class=\"casio-key\">2</kbd> \\(\\to\\) ghi <strong><kbd class=\"casio-key\">3</kbd></strong> <em>(dãy còn: <strong><kbd class=\"casio-key\">3, 3</kbd></strong>)</em></li>\n<li class=\"sub-li\">Gạch <kbd class=\"casio-key\">3</kbd> và <kbd class=\"casio-key\">3</kbd> \\(\\to\\) ghi <strong><kbd class=\"casio-key\">6</kbd></strong> <em>(xong!)</em></li>\n<li class=\"sub-li\"><strong>3.</strong> <strong>Bấm Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong> cộng sạch các số vừa ghi:</strong> <kbd class=\"casio-key\">3 + 6 =</kbd> <strong><kbd class=\"casio-key\">9</kbd></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm số chữ cái (Đáp án A: </strong><kbd class=\"casio-key\">6</kbd><strong>):</strong> Chuỗi <code>&quot;AILILI&quot;</code> có <kbd class=\"casio-key\">6</kbd> chữ cái, không phải <kbd class=\"casio-key\">6</kbd> bit!</li>\n<li><strong>Bẫy dùng mã cố định 2 bit/chữ (Đáp án B: </strong><kbd class=\"casio-key\">12</kbd><strong>):</strong> Có 3 chữ cái khác nhau mà nhân \\(6 \\times 2 = 12\\) là mã thường, <strong>Huffman</strong> luôn tối ưu hơn nên ra <kbd class=\"casio-key\">9</kbd>.</li>\n</ul>",
    "samePatternIds": [
      37,
      40,
      88
    ]
  },
  {
    "id": 39,
    "code": "[C1-LOG-01]",
    "codeNote": "Cùng khuôn với Câu 15 — Bảng chân trị & Giá trị chân lý của mệnh đề ghép",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Tìm bộ giá trị \\((p, q, r)\\) để mệnh đề ghép đạt giá trị True.",
    "cheat": "Tách từ phép toán khắt khe nhất (<code>∧</code> đòi cả 2 vế cùng True \\(\\implies r = T\\)) rồi soi <code>p → q</code>. <strong>Cheat Lỏ:</strong> <em>\"Thấy <strong><code>... ∧ r</code></strong> ra True thì bắt buộc <strong><code>r = T</code></strong>; còn <strong><code>p → q</code></strong> chỉ sợ mỗi <strong><code>T → F</code></strong>!\"</em>",
    "q": "Choose a tuple of values of \\(p, q, r\\) such that the <span class='kw'>proposition</span> \\((p \\to q) \\land r\\) is <span class='kw'>True</span>.",
    "viQ": "Chọn một bộ giá trị của \\(p, q, r\\) sao cho <span class='kw'>mệnh đề</span> \\((p \\to q) \\land r\\) có giá trị <span class='kw'>Đúng</span> (True).",
    "options": {
      "A": "\\(p = T, q = F, r = T\\)",
      "B": "\\(p = F, q = T, r = F\\)",
      "C": "\\(p = F, q = F, r = T\\)",
      "D": "\\(p = q = r = F\\)",
      "E": "None of the mentioned"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Phép VÀ (</strong><code>∧</code><strong>):</strong> \\(A \\land B\\) là True \\(\\iff\\) CẢ HAI \\(A\\) và \\(B\\) đều phải là <strong>True</strong>.</li>\n<li>Do đó: \\((p \\to q) \\land r = \\text{True} \\iff \\begin{cases} r = \\text{True} \\\\ p \\to q = \\text{True} \\end{cases}\\)</li>\n<li><strong>Phép Kéo theo (</strong><code>→</code><strong>):</strong> \\(p \\to q\\) chỉ bị <strong>False</strong> duy nhất khi \\(T \\to F\\) (tiền đề đúng nhưng kết luận sai). Tất cả các trường hợp còn lại (\\(T \\to T\\), \\(F \\to T\\), \\(F \\to F\\)) đều ra <strong>True</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Kẻ bảng dò nhanh 4 đáp án A, B, C, D</strong> <em>(nhớ: <code>p → q</code> chỉ <code>F</code> khi <code>T → F</code>; phép <code>∧</code> cần cả 2 cùng <code>T</code>)</em>:</li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Đáp án</th><th><code>p</code></th><th><code>q</code></th><th><code>r</code></th><th><code>p → q</code></th><th><code>(p → q) ∧ r</code></th><th>Chốt</th></tr><tr><td><strong>A</strong></td><td><code>T</code></td><td><code>F</code></td><td><code>T</code></td><td><strong><code>F</code></strong> <em>(dính <code>T→F</code>)</em></td><td><code>F ∧ T = F</code></td><td>Loại</td></tr><tr><td><strong>B</strong></td><td><code>F</code></td><td><code>T</code></td><td><code>F</code></td><td><code>T</code></td><td><code>T ∧ F = F</code></td><td>Loại</td></tr><tr><td><strong>C</strong></td><td><code>F</code></td><td><code>F</code></td><td><code>T</code></td><td><strong><code>T</code></strong> <em>(<code>F→F = T</code>)</em></td><td><code>T ∧ T = </code><strong><code>T</code></strong></td><td><strong>CHỌN C</strong></td></tr><tr><td><strong>D</strong></td><td><code>F</code></td><td><code>F</code></td><td><code>F</code></td><td><code>T</code></td><td><code>T ∧ F = F</code></td><td>Loại</td></tr></table></div>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy </strong>\\(F \\to F\\)<strong> tưởng là False:</strong> Rất nhiều bạn nghĩ \\(F \\to F\\) ra \\(F\\). Nhớ quy tắc: Tiền đề \\(p = F\\) thì \\(p \\to q\\) <strong>LUÔN ĐÚNG (True)</strong> bất chấp \\(q\\) là gì!</li>\n<li><strong>Bẫy nhìn nhầm dấu:</strong> Đề là \\(\\land\\) (VÀ), không phải \\(\\lor\\) (HOẶC).</li>\n</ul>",
    "samePatternIds": [
      15,
      46,
      49
    ]
  },
  {
    "id": 40,
    "code": "[C11-HUF-01]",
    "codeNote": "Cùng khuôn với Câu 37, 38 — Tính tổng số bit Huffman",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính tổng độ dài chuỗi bit (<em>length of the encoded message</em>) khi mã hóa Huffman một chuỗi ký tự.",
    "cheat": "Đếm tần suất từng chữ \\(\\to\\) gạch 2 số bé nhất cộng lại \\(\\to\\) cộng sạch các số vừa gạch. <strong>Cheat Lỏ:</strong> <em>\"Huffman: đếm số lần từng chữ, cứ GỘP 2 SỐ BÉ NHẤT khoanh lại, rồi CỘNG HẾT CÁC SỐ ĐÃ KHOANH là ra!\"</em>",
    "q": "Encode the message <code>&quot;KYAYKY&quot;</code> using <span class='kw'>Huffman coding</span>, what is the length of the encoded message?",
    "viQ": "Mã hóa thông điệp <code>&quot;KYAYKY&quot;</code> bằng <span class='kw'>mã hóa Huffman</span>, độ dài của thông điệp sau khi mã hóa là bao nhiêu?",
    "options": {
      "A": "15",
      "B": "12",
      "C": "9",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc gộp Huffman:</strong> Cứ chọn 2 nút có tần suất nhỏ nhất gộp lại thành 1 nút cha mang tổng tần suất.</li>\n<li><strong>Tổng số bit:</strong> Bằng tổng các số sinh ra từ tất cả các lần gộp nút.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Đếm tần suất từng chữ trong <code>&quot;KYAYKY&quot;</code> (tổng 6 ký tự):</strong> <code>A</code>: 1 lần, <code>K</code>: 2 lần, <code>Y</code>: 3 lần \\(\\implies\\) xếp tăng dần: <strong><kbd class=\"casio-key\">1, 2, 3</kbd></strong>.</li>\n<li><strong>Gộp 2 số bé nhất liên tiếp:</strong></li>\n<li class=\"sub-li\">Lần 1: Gộp <kbd class=\"casio-key\">1 + 2 =</kbd> <strong><kbd class=\"casio-key\">3</kbd></strong> <em>(dãy còn lại: <kbd class=\"casio-key\">3, 3</kbd>)</em>.</li>\n<li class=\"sub-li\">Lần 2: Gộp <kbd class=\"casio-key\">3 + 3 =</kbd> <strong><kbd class=\"casio-key\">6</kbd></strong> <em>(chạm tổng 6 ký tự \\(\\to\\) dừng)</em>.</li>\n<li><strong>Cộng tất cả các tổng vừa khoanh (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> <kbd class=\"casio-key\">3 + 6 =</kbd> <strong><kbd class=\"casio-key\">9</kbd></strong> bit <em>(kiểm tra: <code>Y</code> dài 1 bit \\(\\times 3 = 3\\); <code>K</code> dài 2 bit \\(\\times 2 = 4\\); <code>A</code> dài 2 bit \\(\\times 1 = 2 \\implies 3+4+2 = 9\\) bit)</em> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Cùng bộ tần suất <kbd class=\"casio-key\">1, 2, 3</kbd> giống hệt câu <code>&quot;AILILI&quot;</code> (Câu 38) nên tổng số bit chắc chắn bằng <strong><kbd class=\"casio-key\">9</kbd></strong>! Đừng quên cộng nút gốc <kbd class=\"casio-key\">6</kbd> ở bước gộp cuối.</li>\n</ul>",
    "samePatternIds": [
      37,
      38,
      88
    ]
  },
  {
    "id": 41,
    "code": "[C5-TRA-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Truy vết kết quả xuất ra (<em>Find output</em>) của thuật toán đệ quy.",
    "cheat": "Mở nhánh đệ quy theo điều kiện của \\(n\\), chạm điều kiện dừng rồi bấm Casio <kbd class=\"casio-key\">MENU 1</kbd> ngược lên. <strong>Cheat Lỏ:</strong> <em>\"Đệ quy có điều kiện: soi đúng nhánh <strong><code>n</code></strong> chẵn hay lẻ, chạm đáy trả về số là bấm máy thế ngược lên ngay!\"</em>",
    "q": "<p>Given the <span class='kw'>recursive algorithm</span>:</p>\n<pre class=\"pseudo-block\"><code>procedure T(n: integer)\nif n &lt; 3 then\n    return 3\nelse if (n mod 2 = 0) then\n    return n\nelse\n    return 3*T(n-1) - 2\n\t</code></pre>\n<p><span class='kw'>Find</span> output if \\(n = 9\\).</p>",
    "viQ": "Cho <span class='kw'>thuật toán đệ quy</span> như trên. <span class='kw'>Tìm</span> giá trị trả về khi \\(n = 9\\).",
    "options": {
      "A": "22",
      "B": "25",
      "C": "27",
      "D": "9",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc rẽ nhánh của thủ tục </strong><code>T(n)</code><strong>:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Nếu \\(n < 3 \\implies\\) trả về \\(3\\).</li>\n<li class=\"sub-li\"><strong>2.</strong> Nếu \\(n \\ge 3\\) và \\(n\\) là <strong>số chẵn</strong> (\\(n \\bmod 2 = 0\\)) \\(\\implies\\) trả về <strong>chính </strong>\\(n\\) (điều kiện dừng!).</li>\n<li class=\"sub-li\"><strong>3.</strong> Nếu \\(n \\ge 3\\) và \\(n\\) là <strong>số lẻ</strong> \\(\\implies\\) gọi đệ quy \\(3 \\cdot T(n - 1) - 2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong></li>\n<li>Tính \\(T(9)\\):</li>\n<li class=\"sub-li\">Vì \\(n = 9\\) là số lẻ \\(\\implies T(9) = 3 \\cdot T(8) - 2\\).</li>\n<li class=\"sub-li\">Xét tiếp \\(T(8)\\): Vì \\(n = 8 \\ge 3\\) và \\(8\\) là số <strong>chẵn</strong> (\\(8 \\bmod 2 = 0\\)) \\(\\implies\\) rơi vào nhánh <code>else if</code> trả về chính nó: \\(T(8) = 8\\).</li>\n<li class=\"sub-li\">Thế ngược \\(T(8) = 8\\) vào lại \\(T(9)\\):</li>\n</ul>\n<div class=\"math-display\">\\[T(9) = 3 \\times 8 - 2 = 24 - 2 = \\mathbf{22}\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">3 × 8 - 2 =</kbd></li>\n<li class=\"sub-li\"><strong>2.</strong> Màn hình hiện <strong><kbd class=\"casio-key\">22</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chạy tiếp </strong>\\(T(8)\\)<strong> xuống tận </strong>\\(T(1)\\)<strong>:</strong> Nhánh <code>else if (n mod 2 = 0) then return n</code> là <strong>điều kiện dừng trực tiếp</strong>! Khi \\(n = 8\\), hàm trả về ngay số \\(8\\), KHÔNG gọi đệ quy \\(T(7)\\) nữa. Nhiều bạn không đọc kỹ code, cứ quen tay tính tụt lùi về \\(T(1)\\) sẽ ra sai hoàn toàn.</li>\n</ul>",
    "samePatternIds": [
      45
    ]
  },
  {
    "id": 42,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5 — Đường đi ngắn nhất / Dijkstra",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm độ dài đường đi ngắn nhất (<em>length of the shortest path</em>) từ \\(A\\) đến \\(B\\).",
    "cheat": "Ghi số tích lũy lên từng đỉnh từ \\(A \\to B\\), luôn chọn nhánh có tổng nhỏ hơn. <strong>Cheat Lỏ:</strong> <em>\"Từ </em>\\(A\\)<em> cộng dồn số theo các nhánh về </em>\\(B\\)<em>, gặp ngã ba ngã tư thằng nào BÉ HƠN thì chọn!\"</em>",
    "q": "<span class='kw'>Find</span> the length of the <span class='kw'>shortest path</span> from \\(A\\) to \\(B\\)?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 390 195\" class=\"q-svg\" aria-label=\"Weighted graph shortest path A to B\">\n  <g stroke=\"currentColor\" stroke-width=\"1.9\" fill=\"none\">\n    <line x1=\"45\" y1=\"118\" x2=\"125\" y2=\"38\"/><line x1=\"45\" y1=\"118\" x2=\"125\" y2=\"165\"/>\n    <line x1=\"125\" y1=\"38\" x2=\"125\" y2=\"165\"/><line x1=\"125\" y1=\"38\" x2=\"245\" y2=\"38\"/>\n    <line x1=\"45\" y1=\"118\" x2=\"245\" y2=\"38\"/><line x1=\"125\" y1=\"165\" x2=\"245\" y2=\"165\"/>\n    <line x1=\"245\" y1=\"38\" x2=\"205\" y2=\"108\"/><line x1=\"205\" y1=\"108\" x2=\"245\" y2=\"165\"/>\n    <line x1=\"245\" y1=\"38\" x2=\"345\" y2=\"40\"/><line x1=\"205\" y1=\"108\" x2=\"345\" y2=\"40\"/>\n    <line x1=\"245\" y1=\"165\" x2=\"345\" y2=\"40\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"75\" y=\"72\">4</text><text x=\"78\" y=\"152\">5</text><text x=\"136\" y=\"126\">2</text>\n    <text x=\"185\" y=\"28\">5</text><text x=\"150\" y=\"72\">8</text><text x=\"185\" y=\"182\">6</text>\n    <text x=\"214\" y=\"74\">3</text><text x=\"233\" y=\"136\">1</text><text x=\"295\" y=\"29\">6</text>\n    <text x=\"275\" y=\"84\">2</text><text x=\"306\" y=\"126\">4</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"45\" cy=\"118\" r=\"6\"/><circle cx=\"125\" cy=\"38\" r=\"6\"/><circle cx=\"125\" cy=\"165\" r=\"6\"/>\n    <circle cx=\"245\" cy=\"38\" r=\"6\"/><circle cx=\"205\" cy=\"108\" r=\"6\"/><circle cx=\"245\" cy=\"165\" r=\"6\"/><circle cx=\"345\" cy=\"40\" r=\"6\"/>\n  </g>\n  <text x=\"25\" y=\"123\" font-size=\"16\" font-weight=\"800\" fill=\"currentColor\">A</text>\n  <text x=\"358\" y=\"44\" font-size=\"16\" font-weight=\"800\" fill=\"currentColor\">B</text>\n</svg></div>",
    "viQ": "<span class='kw'>Tìm</span> độ dài <span class='kw'>đường đi ngắn nhất</span> từ đỉnh \\(A\\) đến đỉnh \\(B\\)?",
    "options": {
      "A": "13",
      "B": "None of the other choices is correct",
      "C": "11",
      "D": "16",
      "E": "12"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Độ dài đường đi ngắn nhất:</strong> Là tổng trọng số các cạnh nhỏ nhất nối từ đỉnh xuất phát (\\(A\\)) đến đỉnh đích (\\(B\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Gán nhãn khoảng cách ngắn nhất từ \\(A\\) (Dijkstra từ trái sang phải):</strong></li>\n<li class=\"sub-li\">Xuất phát: \\(d(A) = 0\\).</li>\n<li class=\"sub-li\">Hai đỉnh cột trái: Đỉnh trên-trái \\(d(T_1) = 4\\); đỉnh dưới-trái \\(d(D_1) = \\min(5, 4+2) = 5\\).</li>\n<li class=\"sub-li\">Hai đỉnh cột giữa: Đỉnh trên-giữa \\(d(T_2) = \\min(8, 4+5) = 8\\) <em>(đi thẳng cạnh chéo \\(A \\to T_2\\))</em>; đỉnh dưới-phải \\(d(D_2) = 5 + 6 = 11\\).</li>\n<li class=\"sub-li\">Đỉnh tâm ở giữa: \\(d(M) = \\min(d(T_2)+3,\\; d(D_2)+1) = \\min(8+3,\\; 11+1) = 11\\).</li>\n<li class=\"sub-li\">Đích \\(B\\): \\(d(B) = \\min(d(T_2)+6,\\; d(M)+2,\\; d(D_2)+4) = \\min(14,\\; 11+2,\\; 15) =\\) <strong><kbd class=\"casio-key\">13</kbd></strong> <em>(đường đi: \\(A \\to T_2 \\to M \\to B = 8 + 3 + 2 = 13\\))</em> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn đường ít cạnh nhất (\\(A \\to T_2 \\to B = 8 + 6 = 14\\)):</strong> Đi vòng qua đỉnh giữa \\(M\\) (\\(3 + 2 = 5 < 6\\)) tiết kiệm được 1 đơn vị!</li>\n<li><strong>Lưu ý đề gốc FUO:</strong> Đáp án chuẩn theo ngân hàng đề ĐH FPT là <strong>A. 13</strong> (một số ảnh chụp FUO cũ từng khoanh nhầm 12).</li>\n</ul>",
    "samePatternIds": [
      5
    ]
  },
  {
    "id": 43,
    "code": "[C1-QUA-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Xác định giá trị chân lý (<em>Truth value</em>) của mệnh đề có lượng từ với miền số thực \\(\\mathbb{R}\\).",
    "cheat": "Kiểm tra tính chất toán học của phép kéo theo \\(\\to\\). <strong>Cheat Lỏ:</strong> <em>\"Dương chia dương thì luôn dương; tiền đề sai thì hiển nhiên đúng </em>\\(\\implies\\)<em> CHỌN TRUE!\"</em>",
    "q": "<p>Determine the truth value of the <span class='kw'>proposition</span>, where the domain is the set of all <span class='kw'>real numbers</span>:</p>\n<div class=\"math-display\">\\[\\forall x \\forall y \\left( (x > 0) \\land (y > 0) \\to \\left(\\frac{x}{y} > 0\\right) \\right)\\]</div>",
    "viQ": "Xác định giá trị chân lý của <span class='kw'>mệnh đề</span>, với miền xác định là tập hợp tất cả các <span class='kw'>số thực</span> \\(\\mathbb{R}\\):<br>\"Với mọi số thực \\(x\\) và \\(y\\), nếu \\(x > 0\\) và \\(y > 0\\) thì \\(\\frac{x}{y} > 0\\).\"",
    "options": {
      "A": "False",
      "B": "It is not a proposition",
      "C": "True"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Mệnh đề dạng kéo theo với lượng từ </strong>\\(\\forall\\)<strong>:</strong></li>\n</ul>\n<div class=\"math-display\">\\[\\forall x \\forall y \\big( P(x, y) \\to Q(x, y) \\big)\\]</div>\n<ul class=\"sol-list\">\n<li>Mệnh đề chỉ bị <strong>False</strong> nếu tồn tại một cặp số thực \\((x, y)\\) làm cho:</li>\n<li>Tiền đề \\((x > 0) \\land (y > 0)\\) là <strong>True</strong> (tức \\(x > 0\\) và \\(y > 0\\)).</li>\n<li>Nhưng kết luận \\(\\frac{x}{y} > 0\\) lại bị <strong>False</strong> (tức \\(\\frac{x}{y} \\le 0\\) hoặc không xác định).</li>\n<li>Tuy nhiên, trong toán học: <strong>Thương của hai số thực dương luôn luôn là một số thực dương</strong>! (và vì \\(y > 0\\) nên mẫu khác \\(0\\), biểu thức luôn xác định).</li>\n<li>Với các cặp \\((x, y)\\) mà \\(x \\le 0\\) hoặc \\(y \\le 0\\) thì tiền đề là <strong>False</strong>, theo định nghĩa phép kéo theo, \\(F \\to Q\\) luôn là <strong>True</strong>.</li>\n<li>Do đó, mệnh đề đúng với <strong>MỌI</strong> cặp số thực \\((x, y)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong></li>\n<li>Tiền đề: \\(x > 0\\) và \\(y > 0\\) (hai số cùng dương).</li>\n<li>Kết luận: \\(\\frac{x}{y} > 0\\) (dương chia dương hiển nhiên \\(> 0\\)).</li>\n<li>Đây là một định lý toán học luôn đúng trên tập số thực \\(\\implies\\) Mệnh đề có giá trị <strong>True</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nghĩ đến mẫu </strong>\\(y = 0\\)<strong> làm phân số không xác định:</strong></li>\n<li>Nhiều bạn vội nghĩ: \"Nếu \\(y = 0\\) thì \\(\\frac{x}{y}\\) không chia được, nên mệnh đề phải False!\".</li>\n<li><strong>Sai lầm!</strong> Vì nếu \\(y = 0\\) thì điều kiện tiền đề \\((x > 0 \\land y > 0)\\) đã bị <strong>False</strong> ngay từ đầu rồi. Mà mệnh đề dạng \\(F \\to \\dots\\) thì theo bảng chân trị luôn luôn là <strong>True</strong>! Không bao giờ rơi vào trường hợp \\(T \\to F\\).</li>\n<li><strong>Bẫy \"It is not a proposition\":</strong> Các biến \\(x, y\\) đều đã được buộc bởi lượng từ \\(\\forall x \\forall y\\), nên đây chắc chắn là một <strong>mệnh đề</strong> hoàn chỉnh (có giá trị chân lý rõ ràng).</li>\n</ul>",
    "samePatternIds": [
      56
    ]
  },
  {
    "id": 44,
    "code": "[C4-GCD-01]",
    "codeNote": "Cùng khuôn với Câu 21 — GCD từ phân tích thừa số nguyên tố",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Tìm ước chung lớn nhất (\\(\\text{GCD}\\)) của hai số đã cho dạng tích thừa số nguyên tố.",
    "cheat": "Lấy các cơ số CHUNG với số mũ NHỎ NHẤT rồi bấm máy Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"GCD thì lấy cơ số CHUNG mang mũ BÉ NHẤT, bấm nhân lại là ra!\"</em>",
    "q": "<span class='kw'>Find</span> the <span class='kw'>greatest common divisor</span> of \\(2^3 \\cdot 3^2 \\cdot 5 \\cdot 7\\) and \\(2^4 \\cdot 5^2 \\cdot 11^3\\).",
    "viQ": "<span class='kw'>Tìm</span> <span class='kw'>ước chung lớn nhất</span> của hai số \\(2^3 \\cdot 3^2 \\cdot 5 \\cdot 7\\) và \\(2^4 \\cdot 5^2 \\cdot 11^3\\).",
    "options": {
      "A": "360",
      "B": "120",
      "C": "40",
      "D": "2310"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa:</strong> Với hai số nguyên dương đã phân tích ra thừa số nguyên tố, \\(\\text{GCD}\\) được tính bằng cách:</li>\n<li>Chọn ra các <strong>thừa số nguyên tố chung</strong> xuất hiện ở cả hai số.</li>\n<li>Mỗi thừa số lấy với <strong>số mũ nhỏ nhất</strong> (\\(\\min\\)).</li>\n<li>Số thứ nhất: \\(a = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1\\)</li>\n<li>Số thứ hai: \\(b = 2^4 \\cdot 3^0 \\cdot 5^2 \\cdot 7^0 \\cdot 11^3\\)</li>\n<li>Thừa số nguyên tố chung là: \\(2\\) và \\(5\\).</li>\n<li>Mũ bé nhất của \\(2\\) là \\(\\min(3, 4) = 3 \\implies 2^3\\).</li>\n<li>Mũ bé nhất của \\(5\\) là \\(\\min(1, 2) = 1 \\implies 5^1\\).</li>\n<li>Các thừa số \\(3, 7, 11\\) không xuất hiện ở cả hai số (hoặc mũ nhỏ nhất bằng \\(0\\)).</li>\n<li>Do đó: \\(\\text{GCD}(a, b) = 2^3 \\cdot 5^1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước giải:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> So sánh thừa số nguyên tố chung giữa hai số: chỉ có \\(2\\) và \\(5\\).</li>\n<li class=\"sub-li\"><strong>2.</strong> Lấy mũ nhỏ hơn: \\(2^3\\) và \\(5^1\\).</li>\n<li class=\"sub-li\"><strong>3.</strong> Bấm Casio <kbd class=\"casio-key\">MENU 1</kbd>: \\(2^3 \\times 5 = 8 \\times 5 = \\mathbf{40}\\).</li>\n<li><strong>Thao tác Casio fx-580VN X (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">2^3 × 5 =</kbd></li>\n<li class=\"sub-li\"><strong>2.</strong> Màn hình hiện <strong><kbd class=\"casio-key\">40</kbd></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy cả thừa số riêng:</strong> Thấy số \\(3\\) và số \\(7\\) lấy nhầm vào tích sẽ ra đáp án nhiễu (như \\(360\\) hay \\(120\\)). Nhớ kỹ: \\(\\text{GCD}\\) chỉ lấy thừa số <strong>cả hai bên cùng có</strong>!</li>\n</ul>",
    "samePatternIds": [
      21
    ]
  },
  {
    "id": 45,
    "code": "[C5-TRA-01]",
    "codeNote": "Cùng khuôn với Câu 41 — Truy vết thuật toán đệ quy",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Tìm giá trị đầu ra (<em>Find the output</em>) của thuật toán đệ quy.",
    "cheat": "Nhìn ngay điều kiện dừng \\(f(1) = 0\\), phép nhân với 0 luôn bằng 0! <strong>Cheat Lỏ:</strong> <em>\"Điều kiện dừng nhân với 0 thì nhân tiếp mấy cũng bằng 0 </em>\\(\\implies\\)<em> Lụm ngay số 0!\"</em>",
    "q": "<p><span class='kw'>Find</span> the output of the <span class='kw'>recursive algorithm</span> if input \\(n = 5\\).</p>\n<pre class=\"pseudo-block\"><code>procedure TT(n: integer);\nif n=1 then f(1):=0\nelse f(n):=f(n-1)*n;\n\t</code></pre>",
    "viQ": "<span class='kw'>Tìm</span> giá trị đầu ra của <span class='kw'>thuật toán đệ quy</span> nếu đầu vào \\(n = 5\\).",
    "options": {
      "A": "-120",
      "B": "-240",
      "C": "0",
      "D": "120",
      "E": "240"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Mở rộng biểu thức đệ quy:</strong></li>\n<li>Với \\(n = 5\\):</li>\n</ul>\n<div class=\"math-display\">\\[f(5) = f(4) \\cdot 5\\]</div>\n<div class=\"math-display\">\\[f(4) = f(3) \\cdot 4\\]</div>\n<div class=\"math-display\">\\[f(3) = f(2) \\cdot 3\\]</div>\n<div class=\"math-display\">\\[f(2) = f(1) \\cdot 2\\]</div>\n<ul class=\"sol-list\">\n<li>Ghép lại:</li>\n</ul>\n<div class=\"math-display\">\\[f(5) = f(1) \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Điều kiện cơ sở (Base case):</strong></li>\n<li>Đề bài cho: <code>if n=1 then f(1):=0</code>.</li>\n<li>Vậy \\(f(1) = 0\\).</li>\n<li>Thay vào ta được: \\(f(5) = 0 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 = \\mathbf{0}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Quét mắt 3 giây:</strong></li>\n<li>Nhìn thấy điều kiện dừng <code>f(1) := 0</code>.</li>\n<li>Công thức đệ quy là tích dồn <code>f(n-1) * n</code>.</li>\n<li>Bất kỳ số nào nhân với \\(0\\) cũng bằng \\(0\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giai thừa </strong>\\(5! = 120\\)<strong> (Đáp án D):</strong></li>\n<li>Rất nhiều bạn nhìn thoáng qua tưởng đây là thuật toán tính giai thừa \\(n!\\) quen thuộc (vốn có \\(f(1) = 1\\)) rồi tính \\(5! = 120\\) và chọn D.</li>\n<li><strong>Bẫy tinh vi:</strong> Đề gài <code>f(1) := 0</code> chứ không phải <kbd class=\"casio-key\">1</kbd>! Do đó cả tích bị triệt tiêu về \\(0\\).</li>\n</ul>",
    "samePatternIds": [
      41
    ]
  },
  {
    "id": 46,
    "code": "[C1-LOG-01]",
    "codeNote": "Cùng khuôn với Câu 15 — Bảng chân trị & Tìm mệnh đề tương đương",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Tìm mệnh đề khớp với bảng chân trị (<em>Find a proposition with the given truth table</em>).",
    "cheat": "Soi cột kết quả <code>?</code> giống hệt cột nào (cột <code>?</code> chính là <code>q</code>!) hoặc thử nhanh từng hàng. <strong>Cheat Lỏ:</strong> <em>\"Nhìn cột <strong><code>?</code></strong> thấy y chang cột <strong><code>q</code></strong> </em>\\(\\implies\\)<em> biểu thức nào rút gọn ra <strong><code>q</code></strong> là đúng!\"</em>",
    "q": "<p><span class='kw'>Find</span> a <span class='kw'>proposition</span> with the given <span class='kw'>truth table</span>:</p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>\\(p\\)</th><th>\\(q\\)</th><th>\\(?\\)</th></tr><tr><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td></tr><tr><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>F</td></tr></table></div>\n<p>(i) \\(\\neg p \\land q\\)<br>(ii) \\(q \\lor (\\neg p \\land q)\\)</p>",
    "viQ": "<span class='kw'>Tìm</span> <span class='kw'>mệnh đề</span> có <span class='kw'>bảng chân trị</span> đã cho.",
    "options": {
      "A": "Both (i) and (ii)",
      "B": "Only (ii)",
      "C": "None of the other choices is correct",
      "D": "Only (i)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nhận xét nhanh từ bảng:</strong></li>\n<li>Nhìn cột kết quả <code>?</code>: giá trị là <code>T, F, T, F</code>.</li>\n<li>Nhìn cột \\(q\\): giá trị cũng là <code>T, F, T, F</code>.</li>\n<li>Cột <code>?</code> giống hệt cột \\(q\\) ở mọi hàng \\(\\implies\\) mệnh đề cần tìm tương đương logic với \\(q\\).</li>\n<li><strong>Xét (i):</strong> \\(\\neg p \\land q\\)</li>\n<li>Khi \\(p = T, q = T \\implies \\neg p \\land q = F \\land T = \\mathbf{F}\\) (trong khi đề yêu cầu hàng 1 phải là <strong>T</strong>) \\(\\implies\\) (i) <strong>Sai</strong>.</li>\n<li><strong>Xét (ii):</strong> \\(q \\lor (\\neg p \\land q)\\)</li>\n<li>Theo luật hấp thụ (<em>Absorption law</em>): \\(A \\lor (A \\land B) \\equiv A\\).</li>\n<li>Ở đây \\(q \\lor (q \\land \\neg p) \\equiv \\mathbf{q}\\).</li>\n<li>Hoặc thử từng hàng:</li>\n<li class=\"sub-li\">Hàng 1 (\\(p=T, q=T\\)): \\(T \\lor (F \\land T) = T \\lor F = \\mathbf{T}\\) (khớp)</li>\n<li class=\"sub-li\">Hàng 2 (\\(p=T, q=F\\)): \\(F \\lor (F \\land F) = F \\lor F = \\mathbf{F}\\) (khớp)</li>\n<li class=\"sub-li\">Hàng 3 (\\(p=F, q=T\\)): \\(T \\lor (T \\land T) = T \\lor T = \\mathbf{T}\\) (khớp)</li>\n<li class=\"sub-li\">Hàng 4 (\\(p=F, q=F\\)): \\(F \\lor (T \\land F) = F \\lor F = \\mathbf{F}\\) (khớp)</li>\n<li>Vậy (ii) hoàn toàn trùng khớp với bảng chân trị!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Quét mắt 3 giây:</strong></li>\n<li>Thử hàng 1 (\\(p=T, q=T\\), kết quả đề \\(= T\\)):</li>\n<li class=\"sub-li\">(i): \\(\\neg T \\land T = F \\implies\\) loại (i) (loại A và D).</li>\n<li class=\"sub-li\">(ii): \\(T \\lor (\\dots) = T \\implies\\) (ii) đúng.</li>\n<li>\\(\\implies\\) <strong>Chọn B (Only (ii))</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn A (cả hai):</strong> Nhiều bạn thấy có xuất hiện \\(\\neg p \\land q\\) ở cả (i) và (ii) nên nghĩ cả hai cùng đúng. Hãy nhớ phép \\(\\land\\) chỉ cần 1 vế False là False ngay (ở hàng 1 thì \\(\\neg p = F\\) làm sập luôn (i)).</li>\n</ul>",
    "samePatternIds": [
      15,
      39,
      49
    ]
  },
  {
    "id": 47,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 27 — Tính giá trị biểu thức hậu tố Postfix",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix expression</em>).",
    "cheat": "Gom từng cặp <code>2 số + 1 toán tử</code> từ trái sang phải rồi bấm máy Casio <kbd class=\"casio-key\">MENU 1</kbd>. <strong>Cheat Lỏ:</strong> <em>\"Hậu tố (Postfix): đọc từ trái sang phải, gặp DẤU thì gom 2 số ngay trước nó tính luôn!\"</em>",
    "q": "<p>What is the value of the following <span class='kw'>postfix expression</span>?</p>\n<div class=\"math-display\">\\[3 \\; 2 * 2 \\uparrow 5 \\; 3 - 8 \\; 4 / * -\\]</div>",
    "viQ": "<p>Giá trị của <span class='kw'>biểu thức hậu tố</span> sau là bao nhiêu?</p>\n<div class=\"math-display\">\\[3 \\; 2 * 2 \\uparrow 5 \\; 3 - 8 \\; 4 / * -\\]</div>",
    "options": {
      "A": "18",
      "B": "32",
      "C": "16",
      "D": "None of the choices is correct",
      "E": "22"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biểu thức hậu tố (<em>Postfix/RPN</em>): toán tử đi sau hai toán hạng.</li>\n<li><code>a b *</code> \\(= a \\times b\\)</li>\n<li><code>a b \\uparrow</code> \\(= a^b\\)</li>\n<li><code>a b -</code> \\(= a - b\\)</li>\n<li><code>a b /</code> \\(= a / b\\)</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bảng gom từng bước từ trái sang phải:</strong></li>\n</ul>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>Bước</th><th>Cụm <code>2 số + 1 dấu</code> xử lý</th><th>Phép tính</th><th>Chuỗi còn lại</th></tr><tr><td><strong>1</strong></td><td><kbd class=\"casio-key\">3 2 *</kbd></td><td>\\(3 \\times 2 = \\mathbf{6}\\)</td><td><code>6 2 ↑ 5 3 - 8 4 / * -</code></td></tr><tr><td><strong>2</strong></td><td><code>6 2 ↑</code></td><td>\\(6^2 = \\mathbf{36}\\)</td><td><kbd class=\"casio-key\">36 5 3 - 8 4 / * -</kbd></td></tr><tr><td><strong>3</strong></td><td><kbd class=\"casio-key\">5 3 -</kbd></td><td>\\(5 - 3 = \\mathbf{2}\\)</td><td><kbd class=\"casio-key\">36 2 8 4 / * -</kbd></td></tr><tr><td><strong>4</strong></td><td><kbd class=\"casio-key\">8 4 /</kbd></td><td>\\(8 / 4 = \\mathbf{2}\\)</td><td><kbd class=\"casio-key\">36 2 2 * -</kbd></td></tr><tr><td><strong>5</strong></td><td><kbd class=\"casio-key\">2 2 *</kbd></td><td>\\(2 \\times 2 = \\mathbf{4}\\)</td><td><kbd class=\"casio-key\">36 4 -</kbd></td></tr><tr><td><strong>6</strong></td><td><kbd class=\"casio-key\">36 4 -</kbd></td><td>\\(36 - 4 = \\mathbf{32}\\)</td><td><em>(xong)</em></td></tr></table></div>\n<ul class=\"sol-list\">\n<li><strong>Bấm máy kiểm tra (Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n</ul>\n<div class=\"math-display\">\\[(3 \\times 2)^2 - (5 - 3) \\times (8 / 4) = 6^2 - 2 \\times 2 = 36 - 4 = \\mathbf{32}\\]</div>\n<p>\\(\\implies\\) <strong>Chọn B</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gom nhầm ở đuôi </strong><kbd class=\"casio-key\">2 8 4 / *</kbd><strong>:</strong> Nhiều bạn thấy <kbd class=\"casio-key\">2 8</kbd> tưởng tính trước. Nhớ rằng dấu <kbd class=\"casio-key\">/</kbd> nằm ngay sau <kbd class=\"casio-key\">8 4</kbd>, nên phải tính <kbd class=\"casio-key\">8 4 /</kbd> ra <kbd class=\"casio-key\">2</kbd>, sau đó mới lấy số <kbd class=\"casio-key\">2</kbd> phía trước nhân với <kbd class=\"casio-key\">2</kbd> mới này!</li>\n<li><strong>Bẫy nhầm </strong><code>↑</code><strong> là nhân:</strong> Dấu <code>↑</code> là số mũ (\\(6^2 = 36\\)), không phải \\(6 \\times 2 = 12\\).</li>\n</ul>",
    "samePatternIds": [
      24,
      27
    ]
  },
  {
    "id": 48,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 32 — Chu trình Euler trên các họ đồ thị đặc biệt",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định đồ thị có chu trình Euler (<em>Euler circuit</em>) trong các đồ thị đặc biệt \\(K_n, C_n, W_n\\).",
    "cheat": "Soi bậc của từng đỉnh: có Euler circuit \\(\\iff\\) <strong>MỌI đỉnh đều có bậc CHẴN</strong>. <strong>Cheat Lỏ:</strong> <em>\"Euler Circuit = TẤT CẢ đỉnh bậc CHẴN: </em>\\(K_n\\)<em> cần </em>\\(n\\)<em> lẻ; </em>\\(C_n\\)<em> luôn chẵn (2); </em>\\(W_n\\)<em> vành ngoài luôn bậc 3 (lẻ) </em>\\(\\implies\\)<em> LOẠI ngay </em>\\(W_n\\)<em>!\"</em>",
    "q": "Which of the following graphs have <span class='kw'>Euler circuits</span>?<br>(i) \\(K_5\\)  (ii) \\(C_{20}\\)  (iii) \\(W_{10}\\)",
    "viQ": "Đồ thị nào sau đây có <span class='kw'>chu trình Euler</span>?<br>(i) \\(K_5\\)  (ii) \\(C_{20}\\)  (iii) \\(W_{10}\\)",
    "options": {
      "A": "(i) and (ii)",
      "B": "(i), (ii) and (iii)",
      "C": "(ii)",
      "D": "(i)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Điều kiện có chu trình Euler (<em>Euler circuit</em>):</strong> Đồ thị liên thông có chu trình Euler khi và chỉ khi <strong>mọi đỉnh đều có bậc chẵn</strong>.</li>\n<li><strong>Quy tắc bậc của 3 họ đồ thị kinh điển:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Đồ thị đầy đủ </strong>\\(K_n\\)<strong>:</strong> Mỗi đỉnh nối với \\(n-1\\) đỉnh còn lại \\(\\implies \\deg(v) = n - 1\\).</li>\n<li class=\"sub-li\">Để có Euler circuit thì \\(n - 1\\) phải chẵn \\(\\iff\\) \\(n\\)<strong> là số LẺ</strong>.</li>\n<li class=\"sub-li\">Với \\(K_5\\): \\(n = 5\\) lẻ \\(\\implies\\) bậc mỗi đỉnh là \\(5 - 1 = 4\\) (chẵn) \\(\\implies\\) <strong>CÓ Euler circuit</strong>.</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Đồ thị vòng </strong>\\(C_n\\)<strong>:</strong> Mỗi đỉnh chỉ nối với 2 đỉnh kề bên trên vòng \\(\\implies \\deg(v) = 2\\) (luôn chẵn với mọi \\(n \\ge 3\\)).</li>\n<li class=\"sub-li\">Với \\(C_{20}\\): mọi đỉnh đều có bậc là \\(2\\) (chẵn) \\(\\implies\\) <strong>CÓ Euler circuit</strong>.</li>\n<li class=\"sub-li\"><strong>3.</strong> <strong>Đồ thị bánh xe </strong>\\(W_n\\)<strong> (</strong>\\(n \\ge 3\\)<strong>):</strong> Gồm \\(1\\) đỉnh tâm nối với \\(n\\) đỉnh trên vành ngoài, và mỗi đỉnh trên vành ngoài nối với 2 đỉnh lân cận cùng đỉnh tâm \\(\\implies\\) các đỉnh vành ngoài luôn có <strong>bậc bằng 3</strong> (số LẺ!).</li>\n<li class=\"sub-li\">Do luôn có \\(n\\) đỉnh bậc 3 (lẻ) \\(\\implies\\) <strong>KHÔNG BAO GIỜ có Euler circuit</strong> với mọi \\(n\\)!</li>\n<li class=\"sub-li\">Với \\(W_{10}\\): có các đỉnh bậc 3 (lẻ) \\(\\implies\\) <strong>KHÔNG có Euler circuit</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Quét mắt 3 giây:</strong></li>\n<li>(i) \\(K_5\\): \\(n=5\\) lẻ \\(\\implies\\) bậc \\(= 4\\) (chẵn) \\(\\implies\\) <strong>ĐÚNG</strong>.</li>\n<li>(ii) \\(C_{20}\\): đồ thị vòng mọi đỉnh bậc \\(2\\) (chẵn) \\(\\implies\\) <strong>ĐÚNG</strong>.</li>\n<li>(iii) \\(W_{10}\\): bánh xe luôn có đỉnh vành ngoài bậc \\(3\\) (lẻ) \\(\\implies\\) <strong>SAI</strong>.</li>\n<li>Kết luận: Chỉ có (i) và (ii) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy họ </strong>\\(W_n\\)<strong>:</strong> Thấy \\(W_{10}\\) có số \\(10\\) chẵn tưởng là có chu trình Euler. Nhớ kỹ: Bánh xe \\(W_n\\) thì các đỉnh ở vành luôn có bậc là \\(2 + 1 = 3\\)<strong> (LẺ)</strong> nên \\(W_n\\) <strong>KHÔNG BAO GIỜ</strong> có Euler circuit!</li>\n<li><strong>Bẫy </strong>\\(K_n\\)<strong>:</strong> \\(K_n\\) bậc là \\(n-1\\), nên \\(n\\) lẻ thì bậc mới chẵn (\\(K_3, K_5, K_7 \\dots\\) có Euler circuit; \\(K_4, K_6 \\dots\\) thì không).</li>\n</ul>",
    "samePatternIds": [
      32
    ]
  },
  {
    "id": 49,
    "code": "[C1-LOG-01]",
    "codeNote": "Cùng khuôn với Câu 15, 39 — Giá trị chân lý của mệnh đề ghép",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Tìm bộ giá trị \\((p, q, r)\\) để mệnh đề ghép nhận giá trị False.",
    "cheat": "Phép <code>∨</code> muốn False thì CẢ HAI vế phải False \\(\\implies r = F\\) và \\(p \\to q = F\\) (tức \\(p = T, q = F\\)). <strong>Cheat Lỏ:</strong> <em>\"Phép HOẶC <strong><code>∨</code></strong> ra False khi cả 2 vế cùng False: </em>\\(r = F\\)<em> và </em>\\(p \\to q\\)<em> phải là </em>\\(T \\to F\\)<em>!\"</em>",
    "q": "Choose a tuple of values of \\(p, q, r\\) such that the <span class='kw'>proposition</span> \\((p \\to q) \\lor r\\) is <span class='kw'>False</span>.",
    "viQ": "Chọn bộ giá trị của \\(p, q, r\\) sao cho <span class='kw'>mệnh đề</span> \\((p \\to q) \\lor r\\) có giá trị <span class='kw'>Sai</span> (False).",
    "options": {
      "A": "\\(p = F, q = T, r = F\\)",
      "B": "\\(p = q = T, r = F\\)",
      "C": "\\(p = T, q = F, r = F\\)",
      "D": "\\(p = q = r = F\\)",
      "E": "None of the mentioned"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Phép HOẶC (</strong><code>∨</code><strong>):</strong> \\(A \\lor B = \\text{False} \\iff A = \\text{False}\\) và \\(B = \\text{False}\\).</li>\n<li>Do đó: \\((p \\to q) \\lor r = \\text{False} \\iff \\begin{cases} r = \\text{False} \\\\ p \\to q = \\text{False} \\end{cases}\\)</li>\n<li><strong>Phép Kéo theo (</strong><code>→</code><strong>):</strong> \\(p \\to q = \\text{False} \\iff p = \\text{True}\\) và \\(q = \\text{False}\\) (trường hợp duy nhất \\(T \\to F\\)).</li>\n<li>Kết hợp lại: Bắt buộc duy nhất một bộ giá trị là \\(p = T, q = F, r = F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Quét mắt: Để vế sau False \\(\\implies r = F\\).</li>\n<li>Để vế trước \\((p \\to q)\\) False \\(\\implies p = T\\) và \\(q = F\\).</li>\n<li>Ghép lại: \\(p = T, q = F, r = F \\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn D (</strong>\\(p=q=r=F\\)<strong>):</strong> Nhiều bạn nghĩ \"cứ cho tất cả bằng \\(F\\) thì biểu thức sẽ \\(F\\)\". Nhưng khi \\(p = F, q = F\\) thì \\(p \\to q = (F \\to F) = \\mathbf{True}\\), làm cả biểu thức biến thành True!</li>\n</ul>",
    "samePatternIds": [
      15,
      39,
      46
    ]
  },
  {
    "id": 50,
    "code": "",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Đếm số lượng số nguyên tố trong một tập hợp cho trước.",
    "cheat": "Bấm <code>SHIFT FACT</code> trên Casio <kbd class=\"casio-key\">MENU 1</kbd> cho từng số. <strong>Cheat Lỏ:</strong> <em>\"Gõ số bấm <strong><kbd class=\"casio-key\">=</kbd></strong> rồi <strong><code>SHIFT FACT</code></strong>: máy giữ nguyên là NGUYÊN TỐ, máy tách ra là HỢP SỐ!\"</em>",
    "q": "How many <span class='kw'>primes</span> are in \\(\\{89, 111, 103, 205\\}\\)?",
    "viQ": "Có bao nhiêu <span class='kw'>số nguyên tố</span> trong tập hợp \\(\\{89, 111, 103, 205\\}\\)?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "None of the other choices is correct",
      "E": "1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số nguyên tố là số nguyên \\(> 1\\) chỉ có 2 ước dương là 1 và chính nó.</li>\n<li>Ta kiểm tra từng số:</li>\n<li class=\"sub-li\">\\(89\\): Không chia hết cho các số nguyên tố \\(\\le \\sqrt{89} \\approx 9.4\\) (2, 3, 5, 7) \\(\\implies\\) <strong>89 là số nguyên tố</strong>.</li>\n<li class=\"sub-li\">\\(111\\): Tổng các chữ số \\(1 + 1 + 1 = 3 \\implies\\) chia hết cho 3 (\\(111 = 3 \\times 37\\)) \\(\\implies\\) Hợp số.</li>\n<li class=\"sub-li\">\\(103\\): Không chia hết cho các số nguyên tố \\(\\le \\sqrt{103} \\approx 10.1\\) (2, 3, 5, 7) \\(\\implies\\) <strong>103 là số nguyên tố</strong>.</li>\n<li class=\"sub-li\">\\(205\\): Chữ số tận cùng là 5 \\(\\implies\\) chia hết cho 5 (\\(205 = 5 \\times 41\\)) \\(\\implies\\) Hợp số.</li>\n<li>Vậy tập hợp có đúng <strong>2 số nguyên tố</strong> là \\(89\\) và \\(103\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Thao tác Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong> dùng tính năng </strong><kbd class=\"casio-key\">FACT</kbd><strong>:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <kbd class=\"casio-key\">89 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> (<kbd class=\"casio-key\">FACT</kbd>) \\(\\to\\) màn hình vẫn hiện <strong><kbd class=\"casio-key\">89</kbd></strong> \\(\\implies\\) Số nguyên tố (1).</li>\n<li class=\"sub-li\"><strong>2.</strong> <kbd class=\"casio-key\">111 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> \\(\\to\\) màn hình hiện <kbd class=\"casio-key\">3 × 37</kbd> \\(\\implies\\) Hợp số.</li>\n<li class=\"sub-li\"><strong>3.</strong> <kbd class=\"casio-key\">103 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> \\(\\to\\) màn hình vẫn hiện <strong><kbd class=\"casio-key\">103</kbd></strong> \\(\\implies\\) Số nguyên tố (2).</li>\n<li class=\"sub-li\"><strong>4.</strong> <kbd class=\"casio-key\">205 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> \\(\\to\\) màn hình hiện <kbd class=\"casio-key\">5 × 41</kbd> \\(\\implies\\) Hợp số.</li>\n<li>Kết luận: Có <strong><kbd class=\"casio-key\">2</kbd></strong> số nguyên tố \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy số 111:</strong> Rất nhiều bạn nhìn đuôi <kbd class=\"casio-key\">11</kbd> tưởng số nguyên tố. Hãy nhớ mẹo chia hết cho 3: tổng chữ số \\(1+1+1 = 3\\) chia hết cho 3! Dùng phím <kbd class=\"casio-key\">FACT</kbd> trên Casio thì không bao giờ bị lừa.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 51,
    "code": "[C5-CMP-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Đếm số phép cộng (<em>How many additions</em>) khi tính số Fibonacci bằng thuật toán đệ quy.",
    "cheat": "Bấm công thức \\(a_n = F_{n+1} - 1\\) hoặc tính nối tiếp \\(a_n = a_{n-1} + a_{n-2} + 1\\). <strong>Cheat Lỏ:</strong> <em>\"Số phép cộng đệ quy Fibonacci: </em>\\(a_n = F_{n+1} - 1\\)<em> hoặc bấm <strong><code>(trước) + (trước nữa) + 1</code></strong>!\"</em>",
    "q": "<p>Given the <span class='kw'>recursive algorithm</span> that computes the \\(n\\)-th Fibonacci number:</p>\n<pre class=\"pseudo-block\"><code>Procedure F(n: natural number)\nIf n = 0 then F(n): = 0\nelse\n    If n = 1 then F(n): = 1\n    else F(n):= F(n-1) + F(n-2);\n\t</code></pre>\n<p>How many additions are used if \\(n = 6\\)?</p>",
    "viQ": "Cho <span class='kw'>thuật toán đệ quy</span> tính số Fibonacci thứ \\(n\\). Có bao nhiêu phép cộng được sử dụng nếu \\(n = 6\\)?",
    "options": {
      "A": "8",
      "B": "7",
      "C": "9",
      "D": "12",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Xây dựng hệ thức truy hồi cho số phép cộng </strong>\\(a_n\\)<strong>:</strong></li>\n<li>\\(n = 0\\): trả về 0 ngay \\(\\implies a_0 = 0\\) phép cộng.</li>\n<li>\\(n = 1\\): trả về 1 ngay \\(\\implies a_1 = 0\\) phép cộng.</li>\n<li>Với \\(n \\ge 2\\): lệnh <code>F(n-1) + F(n-2)</code> thực hiện <strong>1 phép cộng</strong> giữa hai lời gọi đệ quy.</li>\n</ul>\n<div class=\"math-display\">\\[\\implies a_n = a_{n-1} + a_{n-2} + 1\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Công thức liên hệ với dãy Fibonacci:</strong></li>\n</ul>\n<div class=\"math-display\">\\[a_n = F_{n+1} - 1\\]</div>\n<p>Dãy số Fibonacci (\\(F_0=0, F_1=1, F_2=1, F_3=2, F_4=3, F_5=5, F_6=8, F_7=13 \\dots\\))<br>Với \\(n = 6 \\implies a_6 = F_7 - 1 = 13 - 1 = \\mathbf{12}\\).</p>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Cách 1: Tính nối tiếp bằng Casio </strong><kbd class=\"casio-key\">MENU 1</kbd><strong> (siêu nhanh):</strong></li>\n<li>\\(a_0 = 0\\)</li>\n<li>\\(a_1 = 0\\)</li>\n<li>\\(a_2 = 0 + 0 + 1 = 1\\)</li>\n<li>\\(a_3 = 1 + 0 + 1 = 2\\)</li>\n<li>\\(a_4 = 2 + 1 + 1 = 4\\)</li>\n<li>\\(a_5 = 4 + 2 + 1 = 7\\)</li>\n<li>\\(a_6 = 7 + 4 + 1 = \\mathbf{12}\\)<br>\\(\\implies\\) <strong>Chọn D</strong>.</li>\n<li><strong>Cách 2: Bấm công thức </strong>\\(F_7 - 1\\)<strong>:</strong></li>\n<li>Dãy Fibonacci: 0, 1, 1, 2, 3, 5, 8, <strong>13</strong> (\\(F_7\\)).</li>\n<li>Bấm: \\(13 - 1 = \\mathbf{12}\\).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với chính giá trị Fibonacci </strong>\\(F_6 = 8\\)<strong> (Đáp án A):</strong></li>\n<li>Nhiều bạn nhầm đề hỏi giá trị của \\(F(6)\\) nên chọn \\(F_6 = 8\\)! Đề hỏi <strong>how many additions</strong> (có bao nhiêu phép cộng), không hỏi kết quả của \\(F(6)\\).</li>\n<li><strong>Bẫy quên cộng 1 ở mỗi bước:</strong> Quên phép cộng nối giữa 2 nhánh mà chỉ cộng \\(a_{n-1} + a_{n-2}\\) sẽ ra 0!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 52,
    "code": "[C10-DEG-01]",
    "codeNote": "(Cùng khuôn với Câu 2 - Đề 1)",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra dãy bậc khả thi của đơn đồ thị (<em>Degree Sequence of a Simple Graph</em>)",
    "cheat": "<strong>Cách vẽ 5 chấm 5 giây (khỏi nhớ công thức):</strong> Vẽ 1 chấm bậc <strong><code>4</code></strong> ở giữa nối ra 4 chấm ngoài (mỗi chấm ngoài đang bậc 1) → giữ 1 chấm bậc 1, lấy <strong>3 chấm còn lại nối thành hình tam giác</strong> là ra ngay bộ bậc <code>4, 3, 3, 3, 1</code> ⇒ <strong>Chọn D (3)</strong>!",
    "q": "Given a <span class='kw'>simple graph</span> with 5 <span class='kw'>vertices</span>. The <span class='kw'>degrees</span> of 4 vertices are 1, 3, 3, 4. Which of the following numbers could be the <span class='kw'>degree</span> of the fifth <span class='kw'>vertex</span>?",
    "viQ": "Cho một <span class='kw'>đơn đồ thị</span> có 5 <span class='kw'>đỉnh</span>. <span class='kw'>Bậc</span> của 4 <span class='kw'>đỉnh</span> lần lượt là 1, 3, 3, 4. Số nào sau đây có thể là <span class='kw'>bậc</span> của đỉnh thứ 5?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "None of the other choices is correct",
      "D": "3",
      "E": "5",
      "F": "1 and 3"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Điều kiện bậc trong đơn đồ thị </strong>\\(n\\)<strong> đỉnh:</strong></li>\n<li>Bậc tối đa của mỗi đỉnh: \\(d_i \\le n - 1 = 5 - 1 = 4 \\implies d_5 \\ne 5\\) (loại E).</li>\n<li><strong>Định lý Bắt tay (Handshaking Lemma):</strong></li>\n<li>Tổng các bậc \\(\\sum d = 1 + 3 + 3 + 4 + d_5 = 11 + d_5\\) phải là số chẵn.</li>\n<li>Do 11 là số lẻ \\(\\implies d_5\\) bắt buộc phải là <strong>số lẻ</strong> \\(\\implies d_5 \\in \\{1, 3\\}\\) (loại B. 2).</li>\n<li><strong>Thuật toán Havel-Hakimi (Kiểm tra điều kiện đủ):</strong></li>\n<li><strong>Trường hợp </strong>\\(d_5 = 1\\)<strong>:</strong> Dãy bậc \\((4, 3, 3, 1, 1)\\)</li>\n<li class=\"sub-li\">Xóa 4, trừ 1 vào 4 số kế tiếp: \\((3-1, 3-1, 1-1, 1-1) = (2, 2, 0, 0)\\)</li>\n<li class=\"sub-li\">Xóa 2 đầu tiên, trừ 1 vào 2 số kế: \\(2-1=1, 0-1 = -1 < 0\\) (<strong>Xuất hiện số âm </strong>\\(\\implies\\)<strong> LOẠI 1!</strong>)</li>\n<li><strong>Trường hợp </strong>\\(d_5 = 3\\)<strong>:</strong> Dãy bậc \\((4, 3, 3, 3, 1)\\)</li>\n<li class=\"sub-li\">Xóa 4, trừ 1 vào 4 số kế tiếp: \\((2, 2, 2, 0)\\)</li>\n<li class=\"sub-li\">Xóa 2 đầu tiên, trừ 1 vào 2 số kế: \\((1, 1, 0)\\)</li>\n<li class=\"sub-li\">Xóa 1 đầu tiên, trừ 1 vào 1 số kế: \\((0, 0)\\) (<strong>Toàn số 0 </strong>\\(\\implies\\)<strong> HỢP LỆ!</strong>)</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Lọc bậc max):</strong></li>\n<li>Đồ thị 5 đỉnh \\(\\implies d_{\\max} \\le 4\\). Loại ngay \\(E. 5\\).</li>\n<li><strong>Bước 2 (Lọc chẵn lẻ):</strong></li>\n<li>Bấm <kbd class=\"casio-key\">1 + 3 + 3 + 4 = 11</kbd> (lẻ). Để tổng chẵn thì đỉnh thứ 5 phải lẻ \\(\\implies\\) Loại \\(B. 2\\).</li>\n<li><strong>Bước 3 (Thử Havel-Hakimi nhẩm 5 giây):</strong></li>\n<li>Thử \\(d = 1 \\implies (4, 3, 3, 1, 1) \\xrightarrow{-4} (2, 2, 0, 0) \\xrightarrow{-2} (1, -1)\\) \\(\\implies\\) <strong>Loại 1!</strong></li>\n<li>Do 1 bị loại nên phương án <code>F. 1 and 3</code> và <code>A. 1</code> đều sai!</li>\n<li>Thử \\(d = 3 \\implies (4, 3, 3, 3, 1) \\xrightarrow{-4} (2, 2, 2, 0) \\xrightarrow{-2} (1, 1, 0) \\xrightarrow{-1} (0, 0)\\) \\(\\implies\\) <strong>Chọn D. 3</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>CỰC KỲ DỄ MẮC BẪY CHỌN F (1 and 3):</strong></li>\n<li>Đa số sinh viên chỉ nhớ Định lý bắt tay (\\(11 + d\\) chẵn \\(\\implies d\\) lẻ \\(\\implies d = 1\\) hoặc \\(d = 3\\)) rồi vội vàng chọn ngay <strong>F. 1 and 3</strong> mà quên chạy Havel-Hakimi!</li>\n<li><strong>Bản chất hình học triệt tiêu bậc 1:</strong> Đỉnh bậc 4 buộc phải nối với cả 4 đỉnh còn lại. Nếu có 2 đỉnh bậc 1 thì 2 đỉnh này đã cạn sạch bậc (không nối thêm được ai), khi đó 2 đỉnh còn lại chỉ có thể nối với đỉnh bậc 4 và nối với nhau (bậc tối đa chỉ bằng 2), không đời nào đạt được bậc 3!</li>\n</ul>",
    "samePatternIds": [
      2
    ]
  },
  {
    "id": 53,
    "code": "[C11-SPN-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm cây khung (<em>Spanning Tree</em>) của đồ thị phân đôi đủ dạng sao \\(K_{1, n}\\).",
    "cheat": "Bản thân \\(K_{1,6}\\) đã là một cây (7 đỉnh, 6 cạnh, không chu trình) \\(\\implies\\) Cây khung của \\(K_{1,6}\\) chính là chính nó \\(\\implies\\) Tìm hình sao có 1 đỉnh nối 6 lá \\(\\implies\\) <strong>Chọn (iii) </strong>\\(\\implies\\)<strong> Đáp án D</strong>.",
    "q": "<span class='kw'>Find</span> a <span class='kw'>spanning tree</span> for \\(K_{1,6}\\).<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 430 160\" class=\"q-svg\" aria-label=\"Candidate spanning trees (i), (ii), (iii) for K1,6\">\n  <g font-size=\"13\" font-weight=\"800\" fill=\"currentColor\">\n    <text x=\"10\" y=\"22\">(i)</text><text x=\"150\" y=\"22\">(ii)</text><text x=\"290\" y=\"22\">(iii)</text>\n  </g>\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <polyline points=\"25,40 25,115 55,40 55,115 85,40 85,115 115,40\"/>\n    <polyline points=\"165,45 205,45 245,45 268,78\"/><polyline points=\"245,45 245,118 205,118 165,118\"/>\n    <line x1=\"360\" y1=\"42\" x2=\"300\" y2=\"118\"/><line x1=\"360\" y1=\"42\" x2=\"324\" y2=\"118\"/>\n    <line x1=\"360\" y1=\"42\" x2=\"348\" y2=\"118\"/><line x1=\"360\" y1=\"42\" x2=\"372\" y2=\"118\"/>\n    <line x1=\"360\" y1=\"42\" x2=\"396\" y2=\"118\"/><line x1=\"360\" y1=\"42\" x2=\"420\" y2=\"118\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"25\" cy=\"40\" r=\"4\"/><circle cx=\"55\" cy=\"40\" r=\"4\"/><circle cx=\"85\" cy=\"40\" r=\"4\"/><circle cx=\"115\" cy=\"40\" r=\"4\"/>\n    <circle cx=\"25\" cy=\"115\" r=\"4\"/><circle cx=\"55\" cy=\"115\" r=\"4\"/><circle cx=\"85\" cy=\"115\" r=\"4\"/>\n    <circle cx=\"165\" cy=\"45\" r=\"4\"/><circle cx=\"205\" cy=\"45\" r=\"4\"/><circle cx=\"245\" cy=\"45\" r=\"4\"/><circle cx=\"268\" cy=\"78\" r=\"4\"/>\n    <circle cx=\"245\" cy=\"118\" r=\"4\"/><circle cx=\"205\" cy=\"118\" r=\"4\"/><circle cx=\"165\" cy=\"118\" r=\"4\"/>\n    <circle cx=\"360\" cy=\"42\" r=\"4.5\"/><circle cx=\"300\" cy=\"118\" r=\"4\"/><circle cx=\"324\" cy=\"118\" r=\"4\"/><circle cx=\"348\" cy=\"118\" r=\"4\"/>\n    <circle cx=\"372\" cy=\"118\" r=\"4\"/><circle cx=\"396\" cy=\"118\" r=\"4\"/><circle cx=\"420\" cy=\"118\" r=\"4\"/>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Tìm</span> một <span class='kw'>cây khung</span> cho đồ thị \\(K_{1,6}\\).",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the choices is correct",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa cây khung (Spanning Tree):</strong></li>\n<li>Cây khung của đồ thị liên thông \\(G = (V, E)\\) là đồ thị con của \\(G\\), chứa tất cả các đỉnh của \\(G\\) (\\(V_{tree} = V_G\\)) và là một cây.</li>\n<li>Số đỉnh của cây: \\(|V| = 7\\) (vì \\(K_{1,6}\\) có \\(1 + 6 = 7\\) đỉnh).</li>\n<li>Số cạnh của cây: Luôn bằng \\(|V| - 1 = 7 - 1 = 6\\) cạnh.</li>\n<li><strong>Tính chất đặc biệt của đồ thị </strong>\\(K_{1,6}\\)<strong> (Star graph):</strong></li>\n<li>\\(K_{1,6}\\) là đồ thị phân đôi đủ gồm 1 đỉnh ở tập \\(V_1\\) và 6 đỉnh ở tập \\(V_2\\).</li>\n<li>Số đỉnh \\(|V| = 7\\), số cạnh \\(|E| = 1 \\times 6 = 6\\).</li>\n<li>Vì \\(K_{1,6}\\) liên thông và có đúng 6 cạnh (bằng số đỉnh trừ 1) nên \\(K_{1,6}\\)<strong> chính là một cây!</strong></li>\n<li>Một cây thì cây khung duy nhất của nó chính là bản thân nó.</li>\n<li>Hình (iii) có 1 đỉnh trên nối với đúng 6 đỉnh dưới \\(\\implies\\) Đúng hình dạng của \\(K_{1,6}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Đếm đỉnh và cạnh của </strong>\\(K_{1,6}\\)<strong>):</strong></li>\n<li>\\(|V| = 1 + 6 = 7\\) đỉnh.</li>\n<li>\\(|E| = 1 \\times 6 = 6\\) cạnh.</li>\n<li><strong>Bước 2 (Loại trừ các hình sai):</strong></li>\n<li>Hình (i): Có \\(4 + 4 = 8\\) đỉnh \\(\\implies\\) Loại vì \\(K_{1,6}\\) chỉ có 7 đỉnh.</li>\n<li>Hình (ii): Có 7 đỉnh nhưng là cây dạng đường đi nối tiếp với nhánh (\\(a-b-c-d\\) và \\(c-e-f-g\\)), các đỉnh có bậc 2, 3, không phải là đồ thị con của đồ thị sao \\(K_{1,6}\\) (trong \\(K_{1,6}\\), chỉ có 1 đỉnh nối được với các đỉnh khác, các đỉnh khác không được nối với nhau) \\(\\implies\\) Loại.</li>\n<li>Hình (iii): Gồm 1 đỉnh trung tâm nối với 6 lá riêng biệt \\(\\implies\\) Chính là \\(K_{1,6}\\) \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm số đỉnh ở hình (i):</strong> Hình (i) có 8 đỉnh (\\(4 \\times 2\\)), nhìn thoáng qua tưởng là \\(K_{2,4}\\) hay \\(K_{1,6}\\) là sai.</li>\n<li><strong>Bẫy cấu trúc đồ thị sao:</strong> Trong \\(K_{1,6}\\), không có 2 lá nào được nối với nhau. Hình (ii) nối \\(b\\) với \\(c\\), \\(c\\) với \\(e\\), \\(e\\) với \\(f\\) là vi phạm cấu trúc của \\(K_{1,6}\\).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 54,
    "code": "[C11-KRU-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Thuật toán Kruskal tìm cây khung nhỏ nhất (<em>Kruskal's Algorithm for Minimum Spanning Tree</em>)",
    "cheat": "Liệt kê cạnh theo trọng số tăng dần: \\(w=1\\) (AB, BE, DE), \\(w=2\\) (CF), \\(w=3\\) (AD - tạo chu trình ABEDA nên LOẠI), \\(w=4\\) (EF - nối thông 2 nhánh và đủ \\(6-1=5\\) cạnh \\(\\implies\\) DỪNG!). Cạnh cuối cùng là <strong>EF</strong>.",
    "q": "If using the Kruskal's <span class='kw'>algorithm</span> to <span class='kw'>find</span> a <span class='kw'>minimum spanning tree</span> T from the <span class='kw'>graph</span> below, which <span class='kw'>edge</span> is added to T in the last step?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 360 185\" class=\"q-svg\" aria-label=\"Weighted graph for Kruskal last step\">\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"65\" y1=\"42\" x2=\"180\" y2=\"42\"/><line x1=\"180\" y1=\"42\" x2=\"295\" y2=\"42\"/>\n    <line x1=\"65\" y1=\"142\" x2=\"180\" y2=\"142\"/><line x1=\"180\" y1=\"142\" x2=\"295\" y2=\"142\"/>\n    <line x1=\"65\" y1=\"42\" x2=\"65\" y2=\"142\"/><line x1=\"180\" y1=\"42\" x2=\"180\" y2=\"142\"/><line x1=\"295\" y1=\"42\" x2=\"295\" y2=\"142\"/>\n    <line x1=\"180\" y1=\"42\" x2=\"65\" y2=\"142\"/><line x1=\"180\" y1=\"142\" x2=\"295\" y2=\"42\"/>\n  </g>\n  <g font-size=\"13\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"122\" y=\"33\">1</text><text x=\"238\" y=\"33\">6</text>\n    <text x=\"52\" y=\"96\">3</text><text x=\"126\" y=\"84\">5</text><text x=\"192\" y=\"96\">1</text>\n    <text x=\"234\" y=\"84\">5</text><text x=\"308\" y=\"96\">2</text>\n    <text x=\"122\" y=\"160\">1</text><text x=\"238\" y=\"160\">4</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"65\" cy=\"42\" r=\"15\"/><circle cx=\"180\" cy=\"42\" r=\"15\"/><circle cx=\"295\" cy=\"42\" r=\"15\"/>\n    <circle cx=\"65\" cy=\"142\" r=\"15\"/><circle cx=\"180\" cy=\"142\" r=\"15\"/><circle cx=\"295\" cy=\"142\" r=\"15\"/>\n  </g>\n  <g font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"65\" y=\"42\">A</text><text x=\"180\" y=\"42\">B</text><text x=\"295\" y=\"42\">C</text>\n    <text x=\"65\" y=\"142\">D</text><text x=\"180\" y=\"142\">E</text><text x=\"295\" y=\"142\">F</text>\n  </g>\n</svg></div>",
    "viQ": "Nếu sử dụng <span class='kw'>thuật toán</span> Kruskal để <span class='kw'>tìm</span> <span class='kw'>cây khung nhỏ nhất</span> T từ <span class='kw'>đồ thị</span> bên dưới, <span class='kw'>cạnh</span> nào được thêm vào T ở bước cuối cùng?",
    "options": {
      "A": "AD",
      "B": "EF",
      "C": "EC",
      "D": "BD",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc thuật toán Kruskal:</strong></li>\n<li>Đồ thị có \\(n = 6\\) đỉnh (\\(A, B, C, D, E, F\\)) \\(\\implies\\) Cây khung nhỏ nhất \\(T\\) phải có đúng \\(n - 1 = 5\\) cạnh.</li>\n<li>Sắp xếp các cạnh của đồ thị theo thứ tự trọng số tăng dần.</li>\n<li>Chọn lần lượt từng cạnh có trọng số nhỏ nhất, miễn là cạnh đó không tạo thành chu trình với các cạnh đã được chọn trước đó.</li>\n<li>Khi tập cạnh của cây đạt đủ 5 cạnh thì thuật toán kết thúc ngay lập tức. Cạnh thứ 5 được thêm vào chính là cạnh ở bước cuối cùng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Liệt kê cạnh theo trọng số tăng dần):</strong></li>\n<li>Trọng số 1: \\((A, B)=1\\), \\((B, E)=1\\), \\((D, E)=1\\)</li>\n<li>Trọng số 2: \\((C, F)=2\\)</li>\n<li>Trọng số 3: \\((A, D)=3\\)</li>\n<li>Trọng số 4: \\((E, F)=4\\)</li>\n<li>Trọng số 5: \\((B, D)=5\\), \\((E, C)=5\\)</li>\n<li>Trọng số 6: \\((B, C)=6\\)</li>\n<li><strong>Bước 2 (Chạy thuật toán Kruskal từng bước):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Chọn các cạnh trọng số 1:</li>\n<li class=\"sub-li\">Thêm \\((A, B)\\) (trọng số 1) \\(\\to\\) không chu trình \\(\\to\\) <strong>Nhận</strong> (Cạnh 1)</li>\n<li class=\"sub-li\">Thêm \\((B, E)\\) (trọng số 1) \\(\\to\\) không chu trình \\(\\to\\) <strong>Nhận</strong> (Cạnh 2)</li>\n<li class=\"sub-li\">Thêm \\((D, E)\\) (trọng số 1) \\(\\to\\) không chu trình \\(\\to\\) <strong>Nhận</strong> (Cạnh 3)<br><em>(Nhóm đã liên thông: </em>\\(\\{A, B, D, E\\}\\)<em>)</em></li>\n<li class=\"sub-li\"><strong>2.</strong> Chọn cạnh trọng số 2:</li>\n<li class=\"sub-li\">Thêm \\((C, F)\\) (trọng số 2) \\(\\to\\) không chu trình \\(\\to\\) <strong>Nhận</strong> (Cạnh 4)<br><em>(Nhóm liên thông thứ hai: </em>\\(\\{C, F\\}\\)<em>)</em></li>\n<li class=\"sub-li\"><strong>3.</strong> Xét cạnh trọng số 3:</li>\n<li class=\"sub-li\">Xét cạnh \\((A, D)\\) (trọng số 3): Do \\(A\\) và \\(D\\) đã liên thông qua đường đi \\(A - B - E - D\\), việc thêm \\((A, D)\\) sẽ tạo thành chu trình \\(A-B-E-D-A\\) \\(\\implies\\) <strong>LOẠI BỎ (Reject)</strong>!</li>\n<li class=\"sub-li\"><strong>4.</strong> Xét cạnh trọng số 4:</li>\n<li class=\"sub-li\">Xét cạnh \\((E, F)\\) (trọng số 4): Nối đỉnh \\(E\\) (thuộc nhóm \\(\\{A, B, D, E\\}\\)) với đỉnh \\(F\\) (thuộc nhóm \\(\\{C, F\\}\\)) \\(\\to\\) không tạo chu trình \\(\\to\\) <strong>Nhận</strong> (Cạnh 5).</li>\n<li><strong>Bước 3 (Kết luận):</strong></li>\n<li>Cây \\(T\\) đã nhận đủ \\(5\\) cạnh: \\(\\{(A, B), (B, E), (D, E), (C, F), (E, F)\\}\\).</li>\n<li>Cạnh được thêm vào ở bước cuối cùng là \\(EF\\) \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên loại cạnh tạo chu trình (chọn nhầm AD):</strong></li>\n<li>Nhiều bạn chỉ nhìn danh sách trọng số \\(1, 1, 1, 2, 3\\) thấy cạnh thứ 5 là \\(AD\\) (trọng số 3) liền chọn ngay \\(A. AD\\)! Cực kỳ nguy hiểm vì \\(AD\\) tạo chu trình với \\(AB, BE, DE\\) nên bị Kruskal vứt bỏ!</li>\n<li><strong>Bẫy nhầm với thuật toán Prim:</strong> Kruskal xét cạnh trên toàn đồ thị (không cần gắn vào 1 cây liên tục từ gốc), nên cạnh \\((C, F)\\) nằm biệt lập vẫn được nhặt trước cạnh \\((A, D)\\) và \\((E, F)\\).</li>\n</ul>",
    "samePatternIds": [
      70,
      81
    ]
  },
  {
    "id": 55,
    "code": "[C10-BIP-01]",
    "codeNote": "Cùng khuôn với Câu 20 - Đề 1",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện đồ thị hai phía (<em>Bipartite Graphs</em>)",
    "cheat": "Đồ thị hai phía \\(\\iff\\) <strong>KHÔNG có chu trình lẻ (tam giác)</strong>. \\(C_n\\) hai phía khi và chỉ khi \\(n\\) chẵn \\(\\implies C_6\\) là hai phía! Graph 2 và 3 đều chứa tam giác \\(\\implies\\) Loại ngay \\(\\implies\\) <strong>Chọn Graph 1 (Đáp án C)</strong>.",
    "q": "Which <span class='kw'>graph</span> is <span class='kw'>bipartite</span>?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 420 150\" class=\"q-svg\" aria-label=\"Three graphs comparing bipartiteness\">\n  <g font-size=\"12.5\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"70\" y=\"18\">Graph 1</text><text x=\"210\" y=\"18\">Graph 2</text><text x=\"350\" y=\"18\">Graph 3</text>\n  </g>\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <polygon points=\"70,34 108,56 108,102 70,124 32,102 32,56\"/>\n    <rect x=\"172\" y=\"42\" width=\"76\" height=\"76\"/><line x1=\"172\" y1=\"42\" x2=\"248\" y2=\"118\"/>\n    <polygon points=\"350,34 392,68 376,122 324,122 308,68\"/><line x1=\"350\" y1=\"34\" x2=\"376\" y2=\"122\"/><line x1=\"350\" y1=\"34\" x2=\"324\" y2=\"122\"/>\n  </g>\n  <g fill=\"var(--accent)\">\n    <circle cx=\"70\" cy=\"34\" r=\"4.5\"/><circle cx=\"108\" cy=\"56\" r=\"4.5\"/><circle cx=\"108\" cy=\"102\" r=\"4.5\"/>\n    <circle cx=\"70\" cy=\"124\" r=\"4.5\"/><circle cx=\"32\" cy=\"102\" r=\"4.5\"/><circle cx=\"32\" cy=\"56\" r=\"4.5\"/>\n    <circle cx=\"172\" cy=\"42\" r=\"4.5\"/><circle cx=\"248\" cy=\"42\" r=\"4.5\"/><circle cx=\"248\" cy=\"118\" r=\"4.5\"/><circle cx=\"172\" cy=\"118\" r=\"4.5\"/>\n    <circle cx=\"350\" cy=\"34\" r=\"4.5\"/><circle cx=\"392\" cy=\"68\" r=\"4.5\"/><circle cx=\"376\" cy=\"122\" r=\"4.5\"/><circle cx=\"324\" cy=\"122\" r=\"4.5\"/><circle cx=\"308\" cy=\"68\" r=\"4.5\"/>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Đồ thị</span> nào là đồ thị <span class='kw'>hai phía</span>?",
    "options": {
      "A": "Graph 2",
      "B": "None of the other choices is correct",
      "C": "Graph 1",
      "D": "Graph 3"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý cơ bản về đồ thị hai phía:</strong></li>\n<li>Một đồ thị là hai phía (<em>bipartite</em>) khi và chỉ khi nó <strong>không chứa bất kỳ chu trình nào có độ dài lẻ</strong> (\\(C_3, C_5, \\dots\\)).</li>\n<li>Đặc biệt, đồ thị chu trình \\(C_n\\):</li>\n<li class=\"sub-li\">\\(n\\) chẵn: \\(C_4, C_6, C_8, \\dots\\) \\(\\implies\\) <strong>Là đồ thị hai phía</strong> (tô xen kẽ 2 màu Đen - Trắng quanh vòng).</li>\n<li class=\"sub-li\">\\(n\\) lẻ: \\(C_3, C_5, C_7, \\dots\\) \\(\\implies\\) <strong>Không phải hai phía</strong>.</li>\n<li><strong>Xét từng đồ thị:</strong></li>\n<li><strong>Graph 1 (</strong>\\(C_6\\)<strong>):</strong> Chu trình bậc 6 (\\(n = 6\\) là số chẵn) \\(\\implies\\) Không có chu trình lẻ \\(\\implies\\) <strong>Là đồ thị hai phía</strong>.</li>\n<li><strong>Graph 2:</strong> Hình vuông có thêm đường chéo, chia đôi thành 2 tam giác \\(C_3\\) (chu trình lẻ độ dài 3) \\(\\implies\\) <strong>Không phải hai phía</strong>.</li>\n<li><strong>Graph 3:</strong> Chứa các đường chéo cắt nhau tạo thành tam giác \\(C_3\\) \\(\\implies\\) <strong>Không phải hai phía</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Nhìn lướt tìm tam giác - Quét mắt 2 giây):</strong></li>\n<li>Graph 2: Thấy ngay tam giác do đường chéo tạo ra \\(\\implies\\) Gạch Graph 2.</li>\n<li>Graph 3: Thấy ngay các đường chéo giao nhau tạo tam giác \\(\\implies\\) Gạch Graph 3.</li>\n<li><strong>Bước 2 (Kiểm tra </strong>\\(C_6\\)<strong>):</strong></li>\n<li>Graph 1 là \\(C_6\\). Vì \\(6\\) chia hết cho \\(2\\) (chẵn) \\(\\implies C_6\\) là hai phía \\(\\implies\\) <strong>Chọn C. Graph 1</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tô màu phức tạp:</strong> Vào phòng thi tuyệt đối không ngồi lấy bút chì vẽ tô màu 2 tập đỉnh \\(V_1, V_2\\) cho mất thời gian! Cứ thấy <strong>tam giác</strong> là loại thẳng tay, thấy \\(C_{\\text{chẵn}}\\) (\\(C_4, C_6, C_8\\)) là chốt luôn!</li>\n</ul>",
    "samePatternIds": [
      20
    ]
  },
  {
    "id": 56,
    "code": "[C1-QUA-01]",
    "codeNote": "Cùng khuôn với Câu 43 - Đề 1",
    "chapterTitle": "Chương 1 - Logic & Mệnh đề (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Xác định chân trị mệnh đề chứa lượng từ lồng nhau (\\(\\forall x \\exists y\\) vs \\(\\exists x \\forall y\\))",
    "cheat": "Với mỗi số nguyên \\(x\\), luôn tồn tại số đối \\(y = -x\\) để \\(x + y = 0\\) \\(\\implies\\) \\(\\forall x \\exists y Q(x, y)\\) là <strong>TRUE</strong> \\(\\implies\\) <strong>Chọn (ii) </strong>\\(\\implies\\)<strong> Đáp án B</strong>.",
    "q": "Let \\(Q(x, y) = \"x + y = 0\"\\) on the set of <span class='kw'>integers</span>. Which <span class='kw'>proposition</span> is <span class='kw'>TRUE</span>?<br>(i) \\(\\exists x \\forall y Q(x, y)\\)<br>(ii) \\(\\forall x \\exists y Q(x, y)\\)<br>(iii) \\(\\forall x \\forall y Q(x, y)\\)<br>(iv) \\(\\exists y \\forall x Q(x, y)\\)<br>\tOptions:",
    "viQ": "Cho \\(Q(x, y) = \"x + y = 0\"\\) trên tập các <span class='kw'>số nguyên</span>. <span class='kw'>Mệnh đề</span> nào sau đây là <span class='kw'>ĐÚNG</span> (TRUE)?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Ý nghĩa thứ tự lượng từ lồng nhau trên tập số nguyên </strong>\\(\\mathbb{Z}\\)<strong>:</strong></li>\n<li>\\(\\forall x \\exists y Q(x, y)\\)<strong>:</strong> \"Với mọi số nguyên \\(x\\), luôn tồn tại một số nguyên \\(y\\) sao cho \\(x + y = 0\\).\"</li>\n<li class=\"sub-li\">Khi cho trước \\(x \\in \\mathbb{Z}\\), ta luôn chọn được \\(y = -x \\in \\mathbb{Z}\\) thỏa mãn \\(x + (-x) = 0\\).</li>\n<li class=\"sub-li\">Do đó, mệnh đề này là <strong>TRUE</strong>.</li>\n<li>\\(\\exists x \\forall y Q(x, y)\\)<strong>:</strong> \"Tồn tại một số nguyên \\(x\\) duy nhất mà cộng với MỌI số nguyên \\(y\\) bất kỳ đều bằng 0.\"</li>\n<li class=\"sub-li\">Rõ ràng là <strong>FALSE</strong> vì nếu chọn \\(x\\), ta chỉ cần chọn \\(y = -x + 1\\) thì \\(x + y = 1 \\ne 0\\).</li>\n<li>\\(\\forall x \\forall y Q(x, y)\\)<strong>:</strong> \"Với mọi cặp số nguyên \\(x, y\\), tổng của chúng luôn bằng 0.\"</li>\n<li class=\"sub-li\">Hiển nhiên <strong>FALSE</strong> (ví dụ \\(1 + 1 = 2 \\ne 0\\)).</li>\n<li>\\(\\exists y \\forall x Q(x, y)\\)<strong>:</strong> \"Tồn tại một số \\(y\\) mà với mọi \\(x\\), \\(x + y = 0\\).\"</li>\n<li class=\"sub-li\">Tương tự như (i), hiển nhiên <strong>FALSE</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Dịch ngôn ngữ toán sang đời thường):</strong></li>\n<li>Mệnh đề (ii) nói: \"Mọi số nguyên đều có số đối nguyên\" \\(\\to\\) Đúng 100%!</li>\n<li><strong>Bước 2 (Loại trừ các mệnh đề còn lại):</strong></li>\n<li>(i) và (iv): Bắt một số gánh hết mọi số \\(\\to\\) Sai.</li>\n<li>(iii): Bắt tổng hai số nguyên bất kỳ luôn bằng 0 \\(\\to\\) Sai vô lý.</li>\n<li><strong>Bước 3 (Khoanh đáp án):</strong></li>\n<li>Chỉ có (ii) đúng \\(\\implies\\) <strong>Chọn B. (ii)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt kỹ vị trí </strong>\\(\\forall\\)<strong> và </strong>\\(\\exists\\)<strong>:</strong></li>\n<li>\\(\\forall x \\exists y\\): Mỗi \\(x\\) được quyền chọn một \\(y\\) riêng theo nó (\\(y = -x\\)).</li>\n<li>\\(\\exists x \\forall y\\): Một \\(x\\) duy nhất phải thỏa mãn cho tất cả mọi \\(y\\) (điều này chỉ đúng với phép nhân bằng 0: \\(x \\cdot y = 0\\) với \\(x = 0\\), chứ phép cộng \\(x + y = 0\\) thì không thể có).</li>\n</ul>",
    "samePatternIds": [
      43
    ]
  },
  {
    "id": 57,
    "code": "[C4-CON-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Kiểm tra quan hệ đồng dư \\(x \\equiv 5 \\pmod{17}\\) (<em>Congruence modulo </em>\\(m\\))",
    "cheat": "Nhập <code>(x - 5) / 17</code> vào Casio rồi bấm <kbd class=\"casio-key\">CALC</kbd> lần lượt các số. Thấy \\(90\\) ra \\(5\\), \\(-80\\) ra \\(-5\\) (đều là số nguyên) \\(\\implies\\) Đúng 2 số \\(\\implies\\) <strong>Chọn C. 2</strong>.",
    "q": "How many numbers in the set \\(\\{80, 90, -80, -90\\}\\) are <span class='kw'>congruent</span> to 5 <span class='kw'>modulo</span> 17?",
    "viQ": "Có bao nhiêu số trong tập hợp \\(\\{80, 90, -80, -90\\}\\) <span class='kw'>đồng dư</span> với 5 theo <span class='kw'>modulo</span> 17?",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa đồng dư thức:</strong></li>\n<li>Hai số nguyên \\(a\\) và \\(b\\) được gọi là đồng dư với nhau theo modulo \\(m\\) (ký hiệu \\(a \\equiv b \\pmod m\\)) khi và chỉ khi hiệu \\((a - b)\\) chia hết cho \\(m\\).</li>\n<li>Tức là \\(\\frac{a - b}{m}\\) phải là một <strong>số nguyên</strong>.</li>\n<li><strong>Kiểm tra từng phần tử trong tập hợp:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Với \\(x = 80\\): \\(80 - 5 = 75 \\to \\frac{75}{17} \\approx 4.41\\) (không chia hết) \\(\\implies 80 \\not\\equiv 5 \\pmod{17}\\).</li>\n<li class=\"sub-li\"><strong>2.</strong> Với \\(x = 90\\): \\(90 - 5 = 85 \\to \\frac{85}{17} = 5\\) (chia hết) \\(\\implies 90 \\equiv 5 \\pmod{17}\\) <em>(Thỏa mãn 1)</em>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Với \\(x = -80\\): \\(-80 - 5 = -85 \\to \\frac{-85}{17} = -5\\) (chia hết) \\(\\implies -80 \\equiv 5 \\pmod{17}\\) <em>(Thỏa mãn 2)</em>.</li>\n<li class=\"sub-li\"><strong>4.</strong> Với \\(x = -90\\): \\(-90 - 5 = -95 \\to \\frac{-95}{17} \\approx -5.59\\) (không chia hết) \\(\\implies -90 \\not\\equiv 5 \\pmod{17}\\).</li>\n<li>Vậy có chính xác <strong>2 số</strong> là \\(90\\) và \\(-80\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Nhập biểu thức kiểm tra):</strong></li>\n<li>Nhập trên màn hình Casio: <code>(x - 5) ÷ 17</code></li>\n<li><strong>Bước 2 (Bấm </strong><kbd class=\"casio-key\">CALC</kbd><strong> kiểm tra 4 số trong 5 giây):</strong></li>\n<li>Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">80</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) Ra \\(\\frac{75}{17}\\) (loại).</li>\n<li>Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">90</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) Ra \\(5\\) (<strong>Số nguyên </strong>\\(\\implies\\)<strong> NHẬN</strong>).</li>\n<li>Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">-80</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) Ra \\(-5\\) (<strong>Số nguyên </strong>\\(\\implies\\)<strong> NHẬN</strong>).</li>\n<li>Bấm <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">-90</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) Ra \\(-\\frac{95}{17}\\) (loại).</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Có 2 số thỏa mãn \\(\\implies\\) <strong>Chọn C. 2</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy số âm trong phép chia modulo:</strong> Nhiều bạn khi tính modulo số âm bằng tay thường bị nhầm số dư. Ví dụ \\(-80 \\bmod 17 = 5\\) vì \\(-80 = 17 \\times (-5) + 5\\).</li>\n<li>Dùng mẹo <strong>lấy hiệu chia cho </strong>\\(m\\) (<code>(x - b) / m</code>) là cách an toàn và miễn nhiễm 100% với bẫy số âm!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 58,
    "code": "[C1-TRA-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 1 - Logic & Mệnh đề (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Dịch biểu thức logic vị từ sang câu tiếng Anh tự nhiên (<em>Translating Predicate Logic into English</em>)",
    "cheat": "\\(\\forall x \\to\\) <em>\"Every student\"</em>, dấu \\(\\lor \\to\\) <em>\"either French or Japanese\"</em> \\(\\implies\\) Ghép lại là xong \\(\\implies\\) <strong>Chọn E</strong>.",
    "q": "<p>Let \\(P(x)\\) be the statement \"x can speak French\", \\(Q(x)\\) be the statement \"x can speak Japanese\".<br>Translate the <span class='kw'>logical expression</span> into sentence, if the domain consists of all students in your class.</p>\n<div class=\"math-display\">\\[\\forall x (P(x) \\lor Q(x))\\]</div>",
    "viQ": "Cho \\(P(x)\\) là mệnh đề \"x có thể nói tiếng Pháp\", \\(Q(x)\\) là mệnh đề \"x có thể nói tiếng Nhật\".<br>Hãy dịch <span class='kw'>biểu thức logic</span> sang câu văn, với tập xác định gồm tất cả sinh viên trong lớp bạn: \\(\\forall x (P(x) \\lor Q(x))\\).",
    "options": {
      "A": "There is a student in your class who can speak either French or Japanese.",
      "B": "No student in your class can speak both French and Japanese.",
      "C": "There is a student in your class who can speak both French and Japanese.",
      "D": "Every student in your class can speak both French and Japanese.",
      "E": "Every student in your class can speak either French or Japanese."
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Phân tích từng thành phần của biểu thức logic:</strong></li>\n<li>\\(\\forall x\\): Lượng từ phổ dụng (<em>universal quantifier</em>), dịch là <em>\"Mọi sinh viên trong lớp\"</em> \\(\\to\\) Tiếng Anh là <em>\"Every student in your class\"</em>.</li>\n<li>\\(P(x)\\): \"x có thể nói tiếng Pháp\" (<em>x can speak French</em>).</li>\n<li>\\(Q(x)\\): \"x có thể nói tiếng Nhật\" (<em>x can speak Japanese</em>).</li>\n<li>Phép nối \\(\\lor\\): Phép tuyển (<em>disjunction / OR</em>), có nghĩa là <em>\"hoặc... hoặc...\"</em> \\(\\to\\) Tiếng Anh là <em>\"either ... or ...\"</em>.</li>\n<li>Ghép đầy đủ: <em>\"Mọi sinh viên trong lớp bạn đều có thể nói tiếng Pháp hoặc tiếng Nhật\"</em> \\(\\to\\) <em>\"Every student in your class can speak either French or Japanese\"</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Lọc theo lượng từ </strong>\\(\\forall x\\)<strong>):</strong></li>\n<li>\\(\\forall x\\) là \"Every student...\"</li>\n<li>Đáp án A, C có \"There is a student...\" (\\(\\exists x\\)) \\(\\implies\\) Loại A, C.</li>\n<li>Đáp án B có \"No student...\" \\(\\implies\\) Loại B.</li>\n<li>Chỉ còn lại D và E.</li>\n<li><strong>Bước 2 (Lọc theo toán tử </strong>\\(\\lor\\)<strong>):</strong></li>\n<li>\\(\\lor\\) là \"OR\" (\"either ... or ...\").</li>\n<li>Đáp án D dùng \"both ... and ...\" (tương ứng với \\(\\land\\)) \\(\\implies\\) Loại D.</li>\n<li>Đáp án E dùng \"either ... or ...\" \\(\\implies\\) <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm giữa </strong>\\(\\lor\\)<strong> (OR) và </strong>\\(\\land\\)<strong> (AND):</strong></li>\n<li>\\(\\land\\) nhọn lên trên giống chữ A \\(\\to\\) <strong>AND</strong> \\(\\to\\) <em>\"both ... and ...\"</em>.</li>\n<li>\\(\\lor\\) hướng xuống giống chữ V \\(\\to\\) <strong>OR</strong> \\(\\to\\) <em>\"either ... or ...\"</em>.</li>\n<li>Nhìn thấy \\(\\forall\\) và \\(\\lor\\) là khoanh ngay đáp án chứa cả <strong>Every</strong> và <strong>either... or</strong> chỉ mất đúng 2 giây!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 59,
    "code": "[C10-CON-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số thành phần liên thông trong đồ thị vô hướng (<em>Connected Components</em>)",
    "cheat": "Giao điểm các đường chéo không có chấm tròn \\(\\to\\) không phải là đỉnh \\(\\to\\) Khối vuông ngoài nối với vuông trong (8 đỉnh) tách biệt hoàn toàn với khối hình thoi nối với tâm (5 đỉnh) \\(\\implies\\) Có đúng <strong>2 thành phần liên thông</strong> \\(\\implies\\) <strong>Chọn D. 2</strong>.",
    "q": "How many <span class='kw'>connected components</span> in the <span class='kw'>graph</span>?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 230 220\" class=\"q-svg\" aria-label=\"Graph with 13 vertices and 2 connected components\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <rect x=\"25\" y=\"20\" width=\"180\" height=\"180\"/>\n    <rect x=\"65\" y=\"60\" width=\"100\" height=\"100\"/>\n    <line x1=\"205\" y1=\"20\" x2=\"165\" y2=\"60\"/>\n    <polygon points=\"115,38 182,110 115,182 48,110\"/>\n    <line x1=\"48\" y1=\"110\" x2=\"115\" y2=\"110\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"25\" cy=\"20\" r=\"5.5\"/><circle cx=\"205\" cy=\"20\" r=\"5.5\"/><circle cx=\"205\" cy=\"200\" r=\"5.5\"/><circle cx=\"25\" cy=\"200\" r=\"5.5\"/>\n    <circle cx=\"65\" cy=\"60\" r=\"5.5\"/><circle cx=\"165\" cy=\"60\" r=\"5.5\"/><circle cx=\"165\" cy=\"160\" r=\"5.5\"/><circle cx=\"65\" cy=\"160\" r=\"5.5\"/>\n    <circle cx=\"115\" cy=\"38\" r=\"5.5\"/><circle cx=\"182\" cy=\"110\" r=\"5.5\"/><circle cx=\"115\" cy=\"182\" r=\"5.5\"/><circle cx=\"48\" cy=\"110\" r=\"5.5\"/>\n    <circle cx=\"115\" cy=\"110\" r=\"5.5\"/>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Đồ thị</span> trong hình có bao nhiêu <span class='kw'>thành phần liên thông</span>?",
    "options": {
      "A": "3",
      "B": "0",
      "C": "1",
      "D": "2",
      "E": "13",
      "F": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa thành phần liên thông (Connected Component):</strong></li>\n<li>Trong đồ thị vô hướng, một thành phần liên thông là một đồ thị con liên thông cực đại (hai đỉnh bất kỳ trong cùng một thành phần luôn có đường đi nối với nhau, và không có cạnh nào nối giữa các thành phần khác nhau).</li>\n<li><strong>Quy ước biểu diễn đồ thị:</strong></li>\n<li>Chỉ những điểm có vẽ <strong>hình tròn (chấm nút)</strong> mới là đỉnh của đồ thị.</li>\n<li>Các đoạn thẳng cắt nhau trong bản vẽ 2D mà tại giao điểm <strong>không có chấm tròn</strong> thì đó chỉ là biểu diễn không phẳng (<em>non-planar crossing</em>), hai cạnh này không giao nhau về mặt cấu trúc đồ thị (không thể chuyển từ cạnh này sang cạnh kia).</li>\n<li><strong>Phân rã đồ thị đã cho:</strong></li>\n<li>Tổng số đỉnh có chấm tròn: \\(4 \\text{ (vuông ngoài)} + 4 \\text{ (vuông trong)} + 4 \\text{ (hình thoi)} + 1 \\text{ (tâm)} = 13\\) đỉnh.</li>\n<li><strong>Thành phần thứ nhất (8 đỉnh):</strong></li>\n<li class=\"sub-li\">Khung vuông lớn bên ngoài (4 đỉnh) nối thành chu trình \\(C_4\\).</li>\n<li class=\"sub-li\">Hình vuông đứng bên trong (4 đỉnh) nối thành chu trình \\(C_4\\).</li>\n<li class=\"sub-li\">Góc trên bên phải có một cạnh chéo nối đỉnh góc vuông ngoài với đỉnh góc vuông trong.</li>\n<li class=\"sub-li\">Cả 8 đỉnh này đều liên thông với nhau \\(\\implies\\) Tạo thành <strong>Thành phần liên thông 1</strong>.</li>\n<li><strong>Thành phần thứ hai (5 đỉnh):</strong></li>\n<li class=\"sub-li\">Hình thoi xoay 45 độ (4 đỉnh) nối thành chu trình \\(C_4\\).</li>\n<li class=\"sub-li\">Nút tròn ở tâm giữa có một cạnh ngang nối sang đỉnh bên trái của hình thoi.</li>\n<li class=\"sub-li\">Cả 5 đỉnh này liên thông với nhau \\(\\implies\\) Tạo thành <strong>Thành phần liên thông 2</strong>.</li>\n<li><strong>Giữa 2 thành phần này:</strong> Các cạnh chỉ cắt ngang qua nhau mà không hề có nút nối chung \\(\\implies\\) Hai khối hoàn toàn rời rạc.</li>\n<li>Tổng số thành phần liên thông: \\(1 + 1 = 2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Đếm số đỉnh - tránh bẫy 13):</strong></li>\n<li>Đếm tổng số chấm tròn: 13 đỉnh. Phương án \\(E. 13\\) là số đỉnh, không phải số thành phần liên thông \\(\\to\\) Loại E.</li>\n<li><strong>Bước 2 (Lan truyền từ đỉnh ngoài):</strong></li>\n<li>Xuất phát từ góc vuông ngoài \\(\\to\\) đi được toàn bộ 4 đỉnh ngoài \\(\\to\\) đi theo cạnh góc trên bên phải vào 4 đỉnh của hình vuông trong. Hết đường đi. Gom được cụm 1 (8 đỉnh).</li>\n<li><strong>Bước 3 (Lan truyền từ các đỉnh còn lại):</strong></li>\n<li>Xuất phát từ đỉnh tâm \\(\\to\\) đi sang đỉnh trái hình thoi \\(\\to\\) đi vòng quanh cả 4 đỉnh hình thoi. Hết đường đi. Gom được cụm 2 (5 đỉnh).</li>\n<li><strong>Bước 4 (Kết luận):</strong></li>\n<li>Không còn đỉnh nào sót lại. Số thành phần liên thông là <strong>2</strong> \\(\\implies\\) <strong>Chọn D. 2</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn đường cắt tưởng đồ thị liên thông (chọn nhầm C. 1):</strong> Rất nhiều bạn nhìn hình thấy chằng chịt các đường cắt nhau tưởng là đi được sang nhau nên chọn 1 thành phần liên thông. Luôn nhớ: <strong>Không có chấm tròn tại giao điểm thì không có lối rẽ!</strong></li>\n<li><strong>Bẫy chọn tổng số đỉnh 13 (Đáp án E):</strong> Đề hỏi <em>connected components</em> (thành phần liên thông), không hỏi <em>vertices</em> (số đỉnh)!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 60,
    "code": "[C3-SORT-01]",
    "codeNote": "Cùng khuôn với Câu 3 - Đề 1",
    "chapterTitle": "Chương 3 - Thuật toán & Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Truy vết thuật toán sắp xếp nổi bọt (<em>Bubble Sort Tracing</em>)",
    "cheat": "Sau vòng 3, ba số lớn nhất <kbd class=\"casio-key\">4, 5, 6</kbd> đã cố định ở 3 vị trí cuối <kbd class=\"casio-key\">..., 4, 5, 6</kbd>. Ở 3 vị trí đầu: ngay từ vòng 1 cặp \\((3, 2)\\) đổi thành \\((2, 3)\\) và không đổi lại \\(\\implies\\) 2 số đầu chắc chắn là <kbd class=\"casio-key\">2, 3, ...</kbd> \\(\\implies\\) <strong>Chọn ngay A (</strong><kbd class=\"casio-key\">2, 3, 1, 4, 5, 6</kbd><strong>)</strong>.",
    "q": "Given the <span class='kw'>Bubble sort</span> <span class='kw'>algorithm</span> (with loops <code>for i := 1 to (n-1)</code> and <code>for j := 1 to (n-i)</code> doing <code>if a_j &gt; a_{j+1} then swap(a_j, a_{j+1})</code>).<br>If input = 3, 2, 6, 4, 5, 1, <span class='kw'>find</span> the order of the <span class='kw'>elements</span> in the list after the third pass (\\(i = 3\\)).",
    "viQ": "Cho <span class='kw'>thuật toán</span> <span class='kw'>Bubble sort</span>. Nếu đầu vào là \\(3, 2, 6, 4, 5, 1\\), hãy <span class='kw'>tìm</span> thứ tự các <span class='kw'>phần tử</span> trong danh sách sau lượt thứ ba (\\(i = 3\\)).",
    "options": {
      "A": "2, 3, 1, 4, 5, 6",
      "B": "2, 1, 3, 4, 5, 6",
      "C": "3, 2, 1, 4, 5, 6",
      "D": "1, 2, 3, 4, 5, 6"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Cơ chế hoạt động của Bubble Sort:</strong></li>\n<li>Ở mỗi lượt \\(i\\), thuật toán so sánh từng cặp phần tử liền kề \\((a_j, a_{j+1})\\). Nếu \\(a_j > a_{j+1}\\) thì đổi chỗ chúng.</li>\n<li>Sau mỗi lượt \\(i\\), phần tử lớn nhất trong đoạn chưa sắp xếp sẽ được \"nổi bọt\" về đúng vị trí cuối cùng của nó:</li>\n<li class=\"sub-li\">Hết lượt 1 (\\(i = 1\\)): Số lớn nhất (6) về vị trí \\(a_6\\).</li>\n<li class=\"sub-li\">Hết lượt 2 (\\(i = 2\\)): Số lớn nhì (5) về vị trí \\(a_5\\).</li>\n<li class=\"sub-li\">Hết lượt 3 (\\(i = 3\\)): Số lớn ba (4) về vị trí \\(a_4\\).</li>\n<li>Do đó, sau lượt 3, ba vị trí cuối cùng chắc chắn là <code>4, 5, 6</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Truy vết chi tiết từng lượt:</strong></li>\n<li><strong>Mảng ban đầu:</strong> <kbd class=\"casio-key\">3, 2, 6, 4, 5, 1</kbd></li>\n<li><strong>Lượt 1 (</strong>\\(i = 1\\)<strong>):</strong></li>\n<li class=\"sub-li\">\\(j=1\\): So sánh \\((3, 2) \\to 3 > 2 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 6, 4, 5, 1</kbd></li>\n<li class=\"sub-li\">\\(j=2\\): So sánh \\((3, 6) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=3\\): So sánh \\((6, 4) \\to 6 > 4 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 4, 6, 5, 1</kbd></li>\n<li class=\"sub-li\">\\(j=4\\): So sánh \\((6, 5) \\to 6 > 5 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 4, 5, 6, 1</kbd></li>\n<li class=\"sub-li\">\\(j=5\\): So sánh \\((6, 1) \\to 6 > 1 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 4, 5, 1, 6</kbd></li>\n<li class=\"sub-li\">\\(\\implies\\) Kết thúc lượt 1: <strong><kbd class=\"casio-key\">2, 3, 4, 5, 1, 6</kbd></strong></li>\n<li><strong>Lượt 2 (</strong>\\(i = 2\\)<strong>):</strong></li>\n<li class=\"sub-li\">\\(j=1\\): So sánh \\((2, 3) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=2\\): So sánh \\((3, 4) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=3\\): So sánh \\((4, 5) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=4\\): So sánh \\((5, 1) \\to 5 > 1 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 4, 1, 5, 6</kbd></li>\n<li class=\"sub-li\">\\(\\implies\\) Kết thúc lượt 2: <strong><kbd class=\"casio-key\">2, 3, 4, 1, 5, 6</kbd></strong></li>\n<li><strong>Lượt 3 (</strong>\\(i = 3\\)<strong>):</strong></li>\n<li class=\"sub-li\">\\(j=1\\): So sánh \\((2, 3) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=2\\): So sánh \\((3, 4) \\to\\) giữ nguyên</li>\n<li class=\"sub-li\">\\(j=3\\): So sánh \\((4, 1) \\to 4 > 1 \\implies\\) đổi chỗ thành <kbd class=\"casio-key\">2, 3, 1, 4, 5, 6</kbd></li>\n<li class=\"sub-li\">\\(\\implies\\) Kết thúc lượt 3: <strong><kbd class=\"casio-key\">2, 3, 1, 4, 5, 6</kbd></strong></li>\n<li><strong>Kết luận:</strong> Thứ tự sau lượt \\(i=3\\) là <kbd class=\"casio-key\">2, 3, 1, 4, 5, 6</kbd> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 2 số đầu:</strong></li>\n<li>Ngay bước đầu tiên của lượt 1, cặp <kbd class=\"casio-key\">(3, 2)</kbd> đã đổi chỗ thành <kbd class=\"casio-key\">(2, 3)</kbd>.</li>\n<li>Trong các lượt 2 và 3, số <kbd class=\"casio-key\">2</kbd> và <kbd class=\"casio-key\">3</kbd> luôn nhỏ hơn các số phía sau nó nên không bao giờ bị đổi chỗ cho nhau \\(\\implies\\) Danh sách chắc chắn bắt đầu bằng <kbd class=\"casio-key\">2, 3, ...</kbd>.</li>\n<li>Nhìn 4 đáp án: Chỉ duy nhất đáp án A bắt đầu bằng <kbd class=\"casio-key\">2, 3, ...</kbd> (B bắt đầu <kbd class=\"casio-key\">2, 1</kbd>, C bắt đầu <kbd class=\"casio-key\">3, 2</kbd>, D bắt đầu <kbd class=\"casio-key\">1, 2</kbd>) \\(\\implies\\) <strong>Khoanh ngay A trong 3 giây</strong> mà không cần vẽ bảng!</li>\n</ul>",
    "samePatternIds": [
      3
    ]
  },
  {
    "id": 61,
    "code": "[C1-NEG-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 1 - Logic & Mệnh đề (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Tìm phủ định của mệnh đề kéo theo (<em>Negation of Conditional Statement</em>)",
    "cheat": "Phủ định của \\(p \\to q\\) là \\(p \\land \\neg q\\) (giữ nguyên \\(p\\), phủ định \\(q\\), cấm còn chữ \"If\") \\(\\implies\\) <em>\"I have one million dollars but I will not buy a villa\"</em> \\(\\implies\\) <strong>Chọn (ii) </strong>\\(\\implies\\)<strong> Đáp án B</strong>.",
    "q": "<span class='kw'>Find</span> the <span class='kw'>negation</span> of the <span class='kw'>proposition</span>:<br>\"If I have one million dollars then I will buy a villa\".<br>Choose the correct answer.<br>(i) \"If I have one million dollars then I will not buy a villa\".<br>(ii) \"I have one million dollars but I will not buy a villa\".<br>(iii) \"I will buy a villa as soon as I have one million dollars\".<br>\tOptions:",
    "viQ": "<span class='kw'>Tìm</span> <span class='kw'>mệnh đề</span> <span class='kw'>phủ định</span> của mệnh đề: \"Nếu tôi có một triệu đô-la thì tôi sẽ mua một căn biệt thự\".",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of them is correct."
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức tương đương logic:</strong></li>\n<li>Mệnh đề kéo theo: \\(p \\to q \\equiv \\neg p \\lor q\\).</li>\n<li>Lấy phủ định hai vế (theo luật De Morgan):</li>\n</ul>\n<div class=\"math-display\">\\[\\neg(p \\to q) \\equiv \\neg(\\neg p \\lor q) \\equiv \\neg(\\neg p) \\land \\neg q \\equiv p \\land \\neg q\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Ý nghĩa thực tế:</strong></li>\n<li>Lời hứa: <em>\"Nếu có 1 triệu đô thì sẽ mua biệt thự\"</em> (\\(p \\to q\\)).</li>\n<li>Lời hứa bị chứng minh là sai (phủ định) khi và chỉ khi: <strong>Tôi thực sự có 1 triệu đô (</strong>\\(p\\)<strong>), nhưng tôi lại KHÔNG mua biệt thự (</strong>\\(\\neg q\\)<strong>)!</strong></li>\n<li>Trong tiếng Anh, liên từ \\(\\land\\) được dịch là <em>\"and\"</em> hoặc <em>\"but\"</em>.</li>\n<li>Do đó: \\(p \\land \\neg q\\) chuyển thành: <em>\"I have one million dollars but I will not buy a villa\"</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Nhận diện dạng phủ định </strong>\\(p \\to q\\)<strong>):</strong></li>\n<li>Nhớ công thức: \\(\\neg(p \\to q) \\equiv p \\land \\neg q\\).</li>\n<li><strong>Bước 2 (Loại trừ bẫy chữ \"If\"):</strong></li>\n<li>Câu (i) vẫn có chữ \"If...\" \\(\\implies\\) Là mệnh đề \\(p \\to \\neg q\\) \\(\\implies\\) Sai, loại ngay!</li>\n<li>Câu (iii) dùng cấu trúc \"as soon as\" vẫn là quan hệ điều kiện \\(\\implies\\) Sai, loại ngay!</li>\n<li><strong>Bước 3 (Kiểm tra câu (ii)):</strong></li>\n<li>Giữ nguyên vế đầu (\\(p\\)): \"I have one million dollars\".</li>\n<li>Liên từ \\(\\land\\): \"but\".</li>\n<li>Phủ định vế sau (\\(\\neg q\\)): \"I will not buy a villa\".</li>\n<li>Khớp hoàn toàn với (ii) \\(\\implies\\) <strong>Chọn B. (ii)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>BẪY KINH ĐIỂN CÂU (i):</strong> Rất nhiều người nghĩ theo phản xạ tự nhiên: \"Nếu A thì B\" phủ định lại là \"Nếu A thì không B\". Đây là <strong>SAI LẦM PHỔ BIẾN NHẤT</strong> trong môn Logic!</li>\n<li>Luôn nhớ khẩu quyết: <strong>Phủ định của mệnh đề điều kiện không bao giờ chứa từ \"Nếu\" (If)!</strong></li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 62,
    "code": "[C11-PRE-02]",
    "codeNote": "Cùng khuôn với Câu 31 - Đề 1",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Xác định từ mã khả thi trong hệ mã tiền tố (<em>Binary Prefix Code</em>)",
    "cheat": "8 ký tự \\(a \\dots h\\) đã chiếm sạch sành sanh toàn bộ \\(2^3 = 8\\) chuỗi 3 bit (<kbd class=\"casio-key\">000</kbd> đến <kbd class=\"casio-key\">111</kbd>) \\(\\implies\\) Bất kỳ chuỗi nào dài \\(\\ge 3\\) đều có 3 bit đầu bị trùng với 1 mã đã có (B bắt đầu <kbd class=\"casio-key\">011</kbd> trùng \\(d\\), C bắt đầu <kbd class=\"casio-key\">110</kbd> trùng \\(g\\), D bắt đầu <kbd class=\"casio-key\">111</kbd> trùng \\(b\\)) \\(\\implies\\) Không chuỗi nào thỏa mãn \\(\\implies\\) <strong>Chọn A (None of the other choices is correct)</strong>.",
    "q": "To encode a message with 9 distinct characters \\(\\{a, b, c, d, e, f, g, h, i\\}\\), 8 characters \\(a, b, c, d, e, f, g, h\\) are encoded as:<br>\\(a: 000, b: 111, c: 010, d: 011, e: 100, f: 101, g: 110, h: 001\\).<br>For this coding scheme to be a <span class='kw'>prefix code</span>, which of the following strings can be used for the encoding of \\(i\\)?",
    "viQ": "Để mã hóa một thông điệp gồm 9 ký tự khác nhau, 8 ký tự đầu đã được mã hóa bằng 8 chuỗi nhị phân 3 bit như trên. Để hệ mã vẫn là <span class='kw'>mã tiền tố</span>, chuỗi nào sau đây có thể dùng để mã hóa cho ký tự thứ 9 (\\(i\\))?",
    "options": {
      "A": "None of the other choices is correct",
      "B": "0110001",
      "C": "1100010",
      "D": "11100011"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa mã tiền tố (Prefix Code):</strong></li>\n<li>Một tập hợp các từ mã là mã tiền tố khi và chỉ khi không có từ mã nào là tiền tố (đoạn đầu) của một từ mã khác.</li>\n<li>Trên cây nhị phân, mỗi từ mã tương ứng với một <strong>nút lá</strong>. Không có từ mã nào được nằm trên đường đi từ gốc đến một từ mã khác.</li>\n<li><strong>Tính bão hòa của không gian 3 bit:</strong></li>\n<li>Tổng số chuỗi nhị phân độ dài 3 là \\(2^3 = 8\\) chuỗi:</li>\n</ul>\n<div class=\"math-display\">\\[\\{000, 001, 010, 011, 100, 101, 110, 111\\}\\]</div>\n<ul class=\"sol-list\">\n<li>Cả 8 chuỗi này đã được gán hết cho 8 ký tự \\(\\{a, b, c, d, e, f, g, h\\}\\).</li>\n<li>Điều này tương đương với việc cây nhị phân đầy đủ độ cao 3 đã có tất cả 8 lá bị chiếm trọn!</li>\n<li><strong>Kiểm tra khả năng thêm từ mã mới cho </strong>\\(i\\)<strong>:</strong></li>\n<li>Nếu chọn chuỗi có độ dài \\(\\ge 3\\): Ba bit đầu tiên của nó bắt buộc phải là một trong 8 chuỗi trên \\(\\implies\\) Từ mã đã có sẽ là tiền tố của \\(i\\) (vi phạm!).</li>\n<li class=\"sub-li\">Phương án B (<code>0110001</code>) bắt đầu bằng <code>011</code> (chính là mã của \\(d\\)) \\(\\implies\\) Vi phạm!</li>\n<li class=\"sub-li\">Phương án C (<code>1100010</code>) bắt đầu bằng <code>110</code> (chính là mã của \\(g\\)) \\(\\implies\\) Vi phạm!</li>\n<li class=\"sub-li\">Phương án D (<code>11100011</code>) bắt đầu bằng <code>111</code> (chính là mã của \\(b\\)) \\(\\implies\\) Vi phạm!</li>\n<li>Nếu chọn chuỗi có độ dài \\(< 3\\) (dài 1 hoặc 2 bit): Chuỗi này sẽ là tiền tố của ít nhất 2 từ mã đã có \\(\\implies\\) Vi phạm!</li>\n<li>Do đó, <strong>hoàn toàn không thể tồn tại</strong> bất kỳ chuỗi nhị phân nào để gán cho \\(i\\) mà vẫn giữ được tính tiền tố!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Nhận diện số lượng từ mã 3 bit):</strong></li>\n<li>Đếm có đúng 8 mã độ dài 3 bit. Ta biết \\(2^3 = 8\\) nên không gian 3 bit đã bị lấp đầy 100%.</li>\n<li><strong>Bước 2 (Soi 3 bit đầu của các đáp án):</strong></li>\n<li>Đáp án B bắt đầu bằng <kbd class=\"casio-key\">011</kbd> \\(\\to\\) trùng mã \\(d\\) \\(\\to\\) Loại.</li>\n<li>Đáp án C bắt đầu bằng <kbd class=\"casio-key\">110</kbd> \\(\\to\\) trùng mã \\(g\\) \\(\\to\\) Loại.</li>\n<li>Đáp án D bắt đầu bằng <kbd class=\"casio-key\">111</kbd> \\(\\to\\) trùng mã \\(b\\) \\(\\to\\) Loại.</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Cả 3 phương án đều vi phạm tiền tố \\(\\implies\\) <strong>Chọn A. None of the other choices is correct</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nghĩ rằng chuỗi dài sẽ không bị trùng:</strong> Nhiều sinh viên nghĩ chuỗi dài 7-8 bit nhìn \"khác biệt\" nên sẽ hợp lệ, quên mất rằng <strong>3 bit đầu tiên</strong> của nó đã bị một mã 3 bit khác chặn đường từ trước!</li>\n</ul>",
    "samePatternIds": [
      31,
      96
    ]
  },
  {
    "id": 63,
    "code": "[C11-BAL-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm số lá ít nhất của cây nhị phân đầy đủ cân bằng (<em>Least leaves of a balanced full binary tree</em>)",
    "cheat": "Cây nhị phân cân bằng cao \\(h\\) có số lá ít nhất khi tầng \\(h-1\\) chỉ có đúng 1 nút đẻ con \\(\\implies l_{\\min} = 2^{h-1} + 1\\). Với \\(h=10 \\implies 2^9 + 1 = 512 + 1 = \\mathbf{513} \\implies\\) <strong>Chọn A. 513</strong>.",
    "q": "<span class='kw'>Find</span> the least number of <span class='kw'>leaves</span> of a balanced full <span class='kw'>binary tree</span> of <span class='kw'>height</span> 10.",
    "viQ": "<span class='kw'>Tìm</span> số <span class='kw'>lá</span> ít nhất của một <span class='kw'>cây nhị phân</span> đầy đủ cân bằng có <span class='kw'>chiều cao</span> bằng 10.",
    "options": {
      "A": "513",
      "B": "234",
      "C": "549",
      "D": "365",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa cây cân bằng (Balanced Tree):</strong></li>\n<li>Một cây có gốc chiều cao \\(h\\) được gọi là cân bằng (<em>balanced</em>) nếu toàn bộ các lá chỉ nằm ở tầng \\(h\\) hoặc tầng \\(h - 1\\).</li>\n<li>Điều này đồng nghĩa: <strong>Không có bất kỳ nút lá nào ở tầng </strong>\\(< h - 1\\) (từ tầng \\(0\\) đến tầng \\(h-2\\), tất cả các nút đều phải là nút trong).</li>\n<li><strong>Cấu trúc cây nhị phân đầy đủ cân bằng cao </strong>\\(h\\)<strong>:</strong></li>\n<li>Vì mọi nút ở các tầng \\(0, 1, \\dots, h-2\\) đều là nút trong (mỗi nút đẻ đúng 2 con), nên số lượng nút ở tầng \\(h-1\\) phải đạt tối đa:</li>\n</ul>\n<div class=\"math-display\">\\[\\text{Số nút tại tầng } (h-1) = 2^{h-1}\\]</div>\n<ul class=\"sol-list\">\n<li>Để cây đạt chiều cao \\(h\\), bắt buộc phải có ít nhất một nút ở tầng \\(h-1\\) làm nút trong và sinh ra 2 nút con ở tầng \\(h\\).</li>\n<li><strong>Để số lá là ÍT NHẤT:</strong></li>\n<li>Ta chỉ cho <strong>đúng 1 nút duy nhất</strong> tại tầng \\(h-1\\) làm nút trong (nút này đẻ ra 2 lá ở tầng \\(h\\)).</li>\n<li>Còn lại toàn bộ \\(2^{h-1} - 1\\) nút khác ở tầng \\(h-1\\) đều là nút lá.</li>\n<li>Tổng số lá ít nhất:</li>\n</ul>\n<div class=\"math-display\">\\[l_{\\min} = (\\text{Số lá ở tầng } h-1) + (\\text{Số lá ở tầng } h) = (2^{h-1} - 1) + 2 = 2^{h-1} + 1\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Áp dụng với </strong>\\(h = 10\\)<strong>:</strong></li>\n</ul>\n<div class=\"math-display\">\\[l_{\\min} = 2^{10 - 1} + 1 = 2^9 + 1 = 512 + 1 = \\mathbf{513}\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Xác định công thức):</strong></li>\n<li>Cây nhị phân (\\(m = 2\\)), cân bằng, cao \\(h = 10\\), ít lá nhất \\(\\to\\) Công thức: \\(2^{h-1} + 1\\).</li>\n<li><strong>Bước 2 (Bấm máy Casio):</strong></li>\n<li>Bấm: <kbd class=\"casio-key\">2^9 + 1 =</kbd></li>\n<li>Kết quả: <kbd class=\"casio-key\">513</kbd>.</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li><strong>Chọn A. 513</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với cây đầy đủ KHÔNG cân bằng:</strong></li>\n<li>Nếu đề không có chữ \"balanced\" (<em>cân bằng</em>), cây nhị phân đầy đủ cao 10 ít đỉnh/lá nhất chỉ cần mỗi tầng 1 nút đẻ \\(\\to\\) số lá chỉ là \\(h + 1 = 11\\) lá!</li>\n<li>Nhưng vì có chữ <strong>balanced</strong>, tất cả các lá bị ép dồn xuống 2 tầng cuối (tầng 9 và tầng 10), khiến các tầng trên phải phân nhánh hoàn toàn!</li>\n<li><strong>Nhớ công thức chốt:</strong> \\(l_{\\min} = 2^{h-1} + 1\\).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 64,
    "code": "[C2-FUN-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 2 - Cấu trúc cơ bản: Tập hợp & Ánh xạ (<em>Sets, Functions</em>)",
    "topic": "Kiểm tra hàm toàn ánh (<em>Onto / Surjective Functions</em>) từ \\(\\mathbb{N}\\) vào \\(\\mathbb{N}\\)",
    "cheat": "Thử \\(y = 0 \\implies h(n) = n + 1 = 0 \\implies n = -1 \\notin \\mathbb{N} \\implies h\\) không toàn ánh (loại D, E). Còn \\(\\lfloor n \\rfloor = n\\) và \\(\\lceil n - 0.5 \\rceil = n\\) với mọi số nguyên \\(n \\implies\\) Cả \\(f\\) và \\(g\\) đều toàn ánh \\(\\implies\\) <strong>Chọn A (f and g)</strong>.",
    "q": "Let \\(N = \\{0, 1, 2, 3, \\dots\\}\\).<br>Which of the following <span class='kw'>functions</span> are <span class='kw'>onto</span> from N to N?<br>\\(f(n) = \\lceil n - \\frac{1}{2} \\rceil\\)<br>\\(g(n) = \\lfloor n \\rfloor\\)<br>\\(h(n) = n + 1\\)",
    "viQ": "Cho tập số tự nhiên \\(N = \\{0, 1, 2, 3, \\dots\\}\\). Ánh xạ nào sau đây là <span class='kw'>hàm</span> <span class='kw'>toàn ánh</span> (onto) từ N vào N?",
    "options": {
      "A": "f and g",
      "B": "g",
      "C": "None of the other choices is correct",
      "D": "g and h",
      "E": "h"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa hàm toàn ánh (Onto / Surjective):</strong></li>\n<li>Hàm \\(F: N \\to N\\) là toàn ánh nếu với mọi giá trị \\(y \\in N\\), luôn tồn tại ít nhất một giá trị \\(n \\in N\\) sao cho \\(F(n) = y\\).</li>\n<li>Tức là tập giá trị (<em>Range</em>) của hàm phải phủ kín toàn bộ tập đích \\(N\\).</li>\n<li><strong>Kiểm tra từng hàm số:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Xét hàm </strong>\\(h(n) = n + 1\\)<strong>:</strong></li>\n<li class=\"sub-li\">Do miền xác định là \\(n \\in \\{0, 1, 2, \\dots\\}\\), nên \\(h(n) \\ge 0 + 1 = 1\\).</li>\n<li class=\"sub-li\">Tập giá trị của \\(h\\) là \\(\\{1, 2, 3, \\dots\\}\\).</li>\n<li class=\"sub-li\">Phần tử \\(0 \\in N\\) không có bất kỳ \\(n \\in N\\) nào ánh xạ tới (vì \\(n + 1 = 0 \\implies n = -1 \\notin N\\)).</li>\n<li class=\"sub-li\">\\(\\implies\\) \\(h\\)<strong> KHÔNG phải là toàn ánh</strong>.</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Xét hàm </strong>\\(g(n) = \\lfloor n \\rfloor\\)<strong>:</strong></li>\n<li class=\"sub-li\">Vì \\(n\\) là một số nguyên không âm, nên phần nguyên dưới của \\(n\\) chính là \\(n\\): \\(\\lfloor n \\rfloor = n\\).</li>\n<li class=\"sub-li\">Đây là hàm đồng nhất (\\(g(n) = n\\)). Với mọi \\(y \\in N\\), ta luôn chọn \\(n = y \\in N\\) để \\(g(n) = y\\).</li>\n<li class=\"sub-li\">\\(\\implies\\) \\(g\\)<strong> LÀ toàn ánh</strong>.</li>\n<li class=\"sub-li\"><strong>3.</strong> <strong>Xét hàm </strong>\\(f(n) = \\lceil n - \\frac{1}{2} \\rceil\\)<strong>:</strong></li>\n<li class=\"sub-li\">Với mọi số nguyên \\(n\\), số \\(n - 0.5\\) nằm ngặt giữa hai số nguyên liên tiếp: \\(n - 1 < n - 0.5 < n\\).</li>\n<li class=\"sub-li\">Do đó, số nguyên nhỏ nhất lớn hơn hoặc bằng \\(n - 0.5\\) chính là \\(n\\):</li>\n</ul>\n<div class=\"math-display\">\\[\\lceil n - 0.5 \\rceil = n\\]</div>\n<ul class=\"sol-list\">\n<li>Ví dụ:<br>- \\(n = 0 \\implies \\lceil 0 - 0.5 \\rceil = \\lceil -0.5 \\rceil = 0\\).<br>- \\(n = 1 \\implies \\lceil 1 - 0.5 \\rceil = \\lceil 0.5 \\rceil = 1\\).<br>- \\(n = 2 \\implies \\lceil 2 - 0.5 \\rceil = \\lceil 1.5 \\rceil = 2\\).<br>- Như vậy \\(f(n) = n\\) với mọi \\(n \\in N\\).<br>- \\(\\implies\\) \\(f\\)<strong> LÀ toàn ánh</strong>.</li>\n<li>Kết luận: Cả \\(f\\) và \\(g\\) đều là hàm toàn ánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Soi phần tử biên </strong>\\(y = 0\\)<strong>):</strong></li>\n<li>Cho \\(h(n) = 0 \\implies n = -1 \\notin N \\implies h\\) bị loại.</li>\n<li>Gạch ngay các phương án có chứa \\(h\\) (gạch D, E).</li>\n<li><strong>Bước 2 (Thử vài giá trị của </strong>\\(f(n)\\)<strong> và </strong>\\(g(n)\\)<strong> bằng Casio):</strong></li>\n<li>Với \\(g(n) = \\lfloor n \\rfloor\\): hiển nhiên bằng \\(n\\) với mọi số nguyên.</li>\n<li>Với \\(f(n) = \\lceil n - 0.5 \\rceil\\):</li>\n<li class=\"sub-li\">Bấm thử: \\(\\lceil 0 - 0.5 \\rceil = 0\\), \\(\\lceil 1 - 0.5 \\rceil = 1\\), \\(\\lceil 2 - 0.5 \\rceil = 2 \\dots\\)</li>\n<li class=\"sub-li\">Luôn ra đúng \\(0, 1, 2, \\dots\\) phủ kín \\(N\\).</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Cả \\(f\\) và \\(g\\) đều toàn ánh \\(\\implies\\) <strong>Chọn A. f and g</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dấu trần </strong>\\(\\lceil \\dots \\rceil\\)<strong> với số âm:</strong> Khi \\(n = 0\\), \\(0 - 0.5 = -0.5\\). Số nguyên nhỏ nhất \\(\\ge -0.5\\) là \\(0\\) (chứ không phải \\(-1\\)). Rất nhiều bạn tính nhầm thành \\(-1\\) rồi nghĩ \\(f(0) = -1 \\notin N\\) nên loại nhầm \\(f\\)!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 65,
    "code": "[C10-ADJ-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số lượng số 1 trong ma trận kề của đồ thị đơn (<em>Number of 1s in Adjacency Matrix</em>)",
    "cheat": "Số số 1 trong ma trận kề \\(= 2 \\times |E| = \\sum \\deg\\). Với chu trình \\(C_4\\) có 4 cạnh \\(\\implies 2 \\times 4 = 8\\) số 1 \\(\\implies\\) Khớp hoàn hảo cặp (iv) \\(C_4, 8 \\implies\\) <strong>Chọn (iv) </strong>\\(\\implies\\)<strong> Đáp án D</strong>.",
    "q": "Fill in the blanks:<br>The <span class='kw'>adjacency matrix</span> of the <span class='kw'>graph</span> ________ has ________ 1s.<br>(i) \\(W_4, 8\\)<br>(ii) \\(Q_4, 8\\)<br>(iii) \\(K_4, 16\\)<br>(iv) \\(C_4, 8\\)<br>Options:",
    "viQ": "Điền vào chỗ trống: <span class='kw'>Ma trận kề</span> của <span class='kw'>đồ thị</span> ________ có ________ số 1.",
    "options": {
      "A": "(iii)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(iv)",
      "E": "(i)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Mối liên hệ giữa ma trận kề và số cạnh:</strong></li>\n<li>Trong đơn đồ thị vô hướng, mỗi cạnh \\(\\{u, v\\}\\) tạo ra hai số 1 trong ma trận kề (tại ô \\((u, v)\\) và \\((v, u)\\)).</li>\n<li>Do đó:</li>\n</ul>\n<div class=\"math-display\">\\[\\text{Số số 1} = 2 \\times |E| = \\sum \\deg(v)\\]</div>\n<ul class=\"sol-list\">\n<li><strong>Kiểm tra từng phương án:</strong></li>\n<li><strong>(i) </strong>\\(W_4\\)<strong>:</strong> Đồ thị bánh xe gồm 4 cạnh vành + 4 nan hoa \\(\\implies |E| = 8 \\implies\\) Số số 1 là \\(2 \\times 8 = 16 \\ne 8\\) (Sai).</li>\n<li><strong>(ii) </strong>\\(Q_4\\)<strong>:</strong> Siêu lập phương 4 chiều có 16 đỉnh, mỗi đỉnh bậc 4 \\(\\implies \\sum \\deg = 16 \\times 4 = 64\\) số 1 \\(\\ne 8\\) (Sai).</li>\n<li><strong>(iii) </strong>\\(K_4\\)<strong>:</strong> Đồ thị đầy đủ 4 đỉnh, mỗi đỉnh bậc 3 \\(\\implies \\sum \\deg = 4 \\times 3 = 12\\) số 1 \\(\\ne 16\\) (Sai).</li>\n<li><strong>(iv) </strong>\\(C_4\\)<strong>:</strong> Chu trình 4 đỉnh có 4 cạnh, mỗi đỉnh bậc 2 \\(\\implies \\sum \\deg = 4 \\times 2 = 8\\) số 1 (Đúng chính xác!).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Nhớ công thức cốt lõi):</strong></li>\n<li>\\(\\text{Số số 1} = 2 \\times |E|\\).</li>\n<li><strong>Bước 2 (Kiểm tra nhanh từng đồ thị):</strong></li>\n<li>\\(W_4\\): \\(2 \\times (2 \\times 4) = 16 \\ne 8\\).</li>\n<li>\\(Q_4\\): \\(2 \\times (4 \\times 2^3) = 64 \\ne 8\\).</li>\n<li>\\(K_4\\): \\(2 \\times \\binom{4}{2} = 12 \\ne 16\\).</li>\n<li>\\(C_4\\): \\(2 \\times 4 = 8\\) (Khớp hoàn toàn!).</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Chọn phương án (iv) \\(\\implies\\) <strong>Chọn D. (iv)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân đôi số cạnh:</strong> Rất nhiều bạn chỉ đếm số cạnh \\(|E| = 8\\) của \\(W_4\\) rồi vội chọn ngay câu (i) \\(W_4, 8\\) mà quên rằng mỗi cạnh vô hướng tạo ra <strong>hai</strong> số 1 đối xứng qua đường chéo chính!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 66,
    "code": "[C5-VAL-01]",
    "codeNote": "Cùng khuôn với Câu 29 - Đề 1",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Tính giá trị ngược dòng của hệ thức truy hồi tuyến tính",
    "cheat": "Thay \\(n=1\\) vào hệ thức truy hồi: \\(f(1) = 2f(0) - 8\\). Thay \\(f(1) = 0 \\implies 0 = 2f(0) - 8 \\implies f(0) = 4 \\implies\\) <strong>Chọn B. 4</strong>.",
    "q": "<span class='kw'>Find</span> \\(f(0)\\) if \\(f(n) = 2f(n-1) - 8\\) for all <span class='kw'>positive integers</span> \\(n\\), and \\(f(1) = 0\\).",
    "viQ": "<span class='kw'>Tìm</span> \\(f(0)\\) biết rằng \\(f(n) = 2f(n-1) - 8\\) với mọi <span class='kw'>số nguyên dương</span> \\(n\\), và \\(f(1) = 0\\).",
    "options": {
      "A": "Cannot determine",
      "B": "4",
      "C": "8",
      "D": "-8",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Hệ thức truy hồi:</strong></li>\n</ul>\n<div class=\"math-display\">\\[f(n) = 2f(n-1) - 8\\]</div>\n<p>Đề bài cho biết hệ thức này đúng với <strong>mọi số nguyên dương </strong>\\(n\\) (\\(n = 1, 2, 3, \\dots\\)).</p>\n<ul class=\"sol-list\">\n<li><strong>Giải ngược tìm </strong>\\(f(0)\\)<strong>:</strong></li>\n<li>Vì \\(n = 1\\) là một số nguyên dương, ta thay \\(n = 1\\) vào phương trình:</li>\n</ul>\n<div class=\"math-display\">\\[f(1) = 2f(1 - 1) - 8 \\iff f(1) = 2f(0) - 8\\]</div>\n<ul class=\"sol-list\">\n<li>Thay giá trị đã cho \\(f(1) = 0\\) vào:</li>\n</ul>\n<div class=\"math-display\">\\[0 = 2f(0) - 8 \\iff 2f(0) = 8 \\iff f(0) = 4\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Lập phương trình bậc nhất 1 ẩn):</strong></li>\n<li>\\(0 = 2x - 8\\) (trong đó \\(x = f(0)\\)).</li>\n<li><strong>Bước 2 (Bấm máy Casio </strong><kbd class=\"casio-key\">SOLVE</kbd><strong> hoặc nhẩm):</strong></li>\n<li>Bấm: <kbd class=\"casio-key\">(0 + 8) ÷ 2 =</kbd></li>\n<li>Kết quả: <kbd class=\"casio-key\">4</kbd>.</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li><strong>Chọn B. 4</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm dấu chuyển vế:</strong></li>\n<li>\\(0 = 2f(0) - 8 \\implies 2f(0) = +8 \\implies f(0) = +4\\).</li>\n<li>Chuyển vế nhầm dấu sẽ ra \\(-4\\) hoặc \\(-8\\) (Đáp án D) \\(\\implies\\) Hết sức cẩn thận dấu âm!</li>\n</ul>",
    "samePatternIds": [
      30,
      86,
      98
    ]
  },
  {
    "id": 67,
    "code": "[C5-IND-01]",
    "codeNote": "Dạng mới",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Xác định đẳng thức trong bước quy nạp (<em>Inductive Step in Mathematical Induction</em>)",
    "cheat": "Đuôi vế trái có số hạng \\((k+1)^2 \\implies\\) Vế phải sau khi thay giả thiết quy nạp phải cộng thêm đúng \\((k+1)^2 \\implies\\) Khớp phương trình (iii) \\(\\implies\\) <strong>Chọn (iii) </strong>\\(\\implies\\)<strong> Đáp án A</strong>.",
    "q": "In the <span class='kw'>inductive proof</span> of the <span class='kw'>proposition</span>:<br>\"\\(1^2 + 2^2 + \\dots + n^2 = n(n + 1)(2n + 1)/6\\) for all \\(n \\ge 1\\)\",<br>which of the following equations is used?<br>(i) \\(1^2 + 2^2 + \\dots + (k+1)^2 = k(k+1)(2k+1)/6 + k^2 + 1\\)<br>(ii) \\(1^2 + 2^2 + \\dots + (k+1)^2 = k(k+1)(2k+1)/6 + (2k + 1)\\)<br>(iii) \\(1^2 + 2^2 + \\dots + (k+1)^2 = k(k+1)(2k+1)/6 + (k + 1)^2\\)<br>(iv) \\(1^2 + 2^2 + \\dots + (k+1)^2 = k(k+1)(2k+1)/6 + k^2\\)<br>Options:",
    "viQ": "Trong <span class='kw'>chứng minh quy nạp</span> cho <span class='kw'>mệnh đề</span> tổng bình phương trên, phương trình nào sau đây được sử dụng trong bước quy nạp?",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Các bước chứng minh bằng quy nạp toán học:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <strong>Bước cơ sở (<em>Basis step</em>):</strong> Chứng minh đúng với \\(n = 1\\).</li>\n<li class=\"sub-li\"><strong>2.</strong> <strong>Giả thiết quy nạp (<em>Inductive hypothesis</em>):</strong> Giả sử mệnh đề đúng với \\(n = k \\ge 1\\):</li>\n</ul>\n<div class=\"math-display\">\\[1^2 + 2^2 + \\dots + k^2 = \\frac{k(k + 1)(2k + 1)}{6}\\]</div>\n<ol class=\"sol-list\">\n<li><strong>Bước quy nạp (<em>Inductive step</em>):</strong> Ta cần chứng minh mệnh đề đúng với \\(n = k + 1\\), tức là tính tổng:</li>\n</ol>\n<div class=\"math-display\">\\[1^2 + 2^2 + \\dots + k^2 + (k + 1)^2\\]</div>\n<ul class=\"sol-list\">\n<li>Gom nhóm \\(k\\) số hạng đầu tiên lại:</li>\n</ul>\n<div class=\"math-display\">\\[(1^2 + 2^2 + \\dots + k^2) + (k + 1)^2\\]</div>\n<ul class=\"sol-list\">\n<li>Thay thế cụm tổng \\(k\\) số hạng đầu bằng biểu thức từ giả thiết quy nạp:</li>\n</ul>\n<div class=\"math-display\">\\[1^2 + 2^2 + \\dots + (k + 1)^2 = \\frac{k(k + 1)(2k + 1)}{6} + (k + 1)^2\\]</div>\n<ul class=\"sol-list\">\n<li>Phương trình này chính là cầu nối trực tiếp để biến đổi vế trái về dạng của \\(n = k + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Soi số hạng cộng thêm ở bước </strong>\\(k+1\\)<strong>):</strong></li>\n<li>Số hạng tổng quát là \\(n^2\\). Khi \\(n = k + 1\\), số hạng mới được thêm vào là \\((k + 1)^2\\).</li>\n<li><strong>Bước 2 (Loại trừ các phương trình sai):</strong></li>\n<li>Phương trình (i) cộng \\(k^2 + 1\\) \\(\\to\\) Sai.</li>\n<li>Phương trình (ii) cộng \\(2k + 1\\) \\(\\to\\) Sai.</li>\n<li>Phương trình (iv) cộng \\(k^2\\) \\(\\to\\) Sai.</li>\n<li>Phương trình (iii) cộng đúng \\((k + 1)^2\\) \\(\\to\\) Đúng chính xác!</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Phương trình (iii) tương ứng với lựa chọn A \\(\\implies\\) <strong>Chọn A. (iii)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với đạo hàm / số hạng lẻ:</strong></li>\n<li>Nhiều bạn nhầm lẫn \\((k+1)^2 - k^2 = 2k + 1\\) nên chọn nhầm câu (ii) \\(+ (2k + 1)\\)!</li>\n<li>Cực kỳ đơn giản: Vế trái có thêm phần tử gì thì vế phải cộng thêm y hệt phần tử đó, không cần khai triển biến đổi!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 68,
    "code": "[C10-CUT-01]",
    "codeNote": "Cùng khuôn với Câu 25 - Đề 1",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh khớp (<em>Cut vertices</em>) và cạnh cầu (<em>Cut edges</em>)",
    "cheat": "Gạch bỏ chu trình 4 đỉnh bình hành. Phần đuôi thò ra ngoài có 3 cạnh nối tiếp nhau \\(\\implies\\) Cả 3 cạnh này là <strong>3 cạnh cầu</strong>. Trên đuôi này, trừ đỉnh cụt bậc 1 ở đầu mút, 3 đỉnh còn lại đều là <strong>3 đỉnh khớp</strong> \\(\\implies\\) <strong>3 and 3 </strong>\\(\\implies\\)<strong> Chọn D</strong>.",
    "q": "How many <span class='kw'>cut-vertices</span> and <span class='kw'>cut-edges</span> in this <span class='kw'>graph</span>?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 230 140\" class=\"q-svg\" aria-label=\"Parallelogram C4 with 3-edge tail\">\n  <g stroke=\"currentColor\" stroke-width=\"2.2\" fill=\"none\">\n    <polyline points=\"25,118 25,22 110,22 72,65\"/>\n    <polygon points=\"72,65 160,65 202,118 115,118\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2.2\">\n    <circle cx=\"25\" cy=\"118\" r=\"5.5\"/><circle cx=\"25\" cy=\"22\" r=\"5.5\"/><circle cx=\"110\" cy=\"22\" r=\"5.5\"/>\n    <circle cx=\"72\" cy=\"65\" r=\"5.5\"/><circle cx=\"160\" cy=\"65\" r=\"5.5\"/><circle cx=\"202\" cy=\"118\" r=\"5.5\"/><circle cx=\"115\" cy=\"118\" r=\"5.5\"/>\n  </g>\n</svg></div>",
    "viQ": "Có bao nhiêu <span class='kw'>đỉnh khớp</span> (cut-vertices) và <span class='kw'>cạnh cầu</span> (cut-edges) trong <span class='kw'>đồ thị</span> này?",
    "options": {
      "A": "2 and 3",
      "B": "3 and 2",
      "C": "2 and 2",
      "D": "3 and 3"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa Cạnh cầu (Cut-edge / Bridge):</strong></li>\n<li>Là cạnh mà khi xóa nó đi, số thành phần liên thông của đồ thị tăng lên (đồ thị bị đứt làm đôi).</li>\n<li>Cạnh nằm trên bất kỳ chu trình nào đều <strong>không phải là cạnh cầu</strong>.</li>\n<li><strong>Định nghĩa Đỉnh khớp (Cut-vertex):</strong></li>\n<li>Là đỉnh mà khi xóa nó (cùng tất cả các cạnh dính vào nó), đồ thị bị tách thành từ 2 mảnh trở lên.</li>\n<li>Đỉnh lá (bậc 1) không bao giờ là đỉnh khớp.</li>\n<li><strong>Phân tích hình vẽ:</strong></li>\n<li>Đồ thị gồm một chu trình 4 đỉnh hình bình hành (\\(C_4\\)) và một đoạn đường đi (đuôi) gồm 3 cạnh nối với 1 đỉnh của hình bình hành.</li>\n<li><strong>Đếm cạnh cầu:</strong></li>\n<li class=\"sub-li\">4 cạnh của hình bình hành tạo thành chu trình kín \\(\\implies\\) Không cạnh nào là cạnh cầu.</li>\n<li class=\"sub-li\">3 cạnh của phần đuôi không thuộc bất kỳ chu trình nào \\(\\implies\\) Cả 3 cạnh đều là <strong>cạnh cầu (3 cut-edges)</strong>.</li>\n<li><strong>Đếm đỉnh khớp:</strong></li>\n<li class=\"sub-li\">3 đỉnh trên hình bình hành không dính vào đuôi: xóa đi thì phần còn lại vẫn thông nhau qua đường đi còn lại của chu trình \\(\\implies\\) Không phải đỉnh khớp.</li>\n<li class=\"sub-li\">Đỉnh đầu mút tận cùng của đuôi: có bậc 1 (đỉnh lá) \\(\\implies\\) Xóa đi không làm đồ thị đứt \\(\\implies\\) Không phải đỉnh khớp.</li>\n<li class=\"sub-li\">3 đỉnh còn lại:</li>\n<li class=\"sub-li\">Đỉnh nối giữa đuôi và hình bình hành (bậc 3): xóa đi làm đuôi và bình hành tách rời \\(\\implies\\) Là đỉnh khớp.</li>\n<li class=\"sub-li\">2 đỉnh ở giữa đường đi của đuôi (bậc 2): xóa đi làm đường đi đứt đôi \\(\\implies\\) Đều là đỉnh khớp.</li>\n<li class=\"sub-li\">Tổng cộng có <strong>3 đỉnh khớp (3 cut-vertices)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Soi vòng kín loại trừ cạnh cầu):</strong></li>\n<li>Bỏ qua 4 cạnh của hình bình hành.</li>\n<li>Đếm các cạnh thò ra ngoài: có đúng 3 đoạn thẳng nối tiếp \\(\\implies\\) <strong>3 cạnh cầu</strong> (Loại B và C).</li>\n<li><strong>Bước 2 (Soi đỉnh khớp trên phần thò ra):</strong></li>\n<li>Bỏ đỉnh cụt ngoài cùng (bậc 1).</li>\n<li>Còn lại 2 đỉnh gập khúc trên đuôi + 1 đỉnh ngã ba giao với bình hành \\(\\implies\\) Đúng <strong>3 đỉnh khớp</strong>.</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li>Kết quả: <strong>3 and 3</strong> \\(\\implies\\) <strong>Chọn D. 3 and 3</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy sót đỉnh ngã ba hoặc đỉnh gập khúc (chọn nhầm A. 2 and 3):</strong></li>\n<li>Rất nhiều bạn chỉ đếm 2 đỉnh gập khúc mà quên mất đỉnh nối ngã ba giữa đuôi và hình bình hành cũng là đỉnh khớp!</li>\n<li>Luôn nhớ khẩu quyết: <em>\"Trừ đỉnh cụt đầu mút, mọi đỉnh nằm trên nhánh cây thò ra đều là đỉnh khớp!\"</em></li>\n</ul>",
    "samePatternIds": [
      25,
      78,
      83
    ]
  },
  {
    "id": 69,
    "code": "[C11-MAR-01]",
    "codeNote": "Cùng khuôn với Câu 23 - Đề 1",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính tổng số đỉnh của cây \\(m\\)-phân đầy đủ hoàn hảo (<em>Complete Full </em>\\(m\\)<em>-ary Tree</em>)",
    "cheat": "Cây 3-phân có mọi lá ở tầng 4 là cây đầy đủ hoàn hảo cao 4. Bấm tổng cấp số nhân \\(1 + 3 + 3^2 + 3^3 + 3^4\\) hoặc công thức \\(\\frac{3^5 - 1}{3 - 1} = \\mathbf{121} \\implies\\) <strong>Chọn D. 121</strong>.",
    "q": "Let T be a <span class='kw'>full 3-ary tree</span> such that every <span class='kw'>leaf</span> is at <span class='kw'>level</span> 4. How many <span class='kw'>vertices</span> does T have?",
    "viQ": "Cho T là một <span class='kw'>cây 3-phân đầy đủ</span> sao cho mọi <span class='kw'>lá</span> đều nằm ở <span class='kw'>tầng</span> 4. Hỏi cây T có bao nhiêu <span class='kw'>đỉnh</span>?",
    "options": {
      "A": "40",
      "B": "81",
      "C": "82",
      "D": "121",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đặc điểm cây 3-phân đầy đủ có mọi lá ở tầng 4:</strong></li>\n<li>Vì mọi lá đều nằm ở tầng 4, nên toàn bộ các nút ở tầng 0, 1, 2, 3 đều là nút trong (<em>internal vertices</em>), mỗi nút sinh ra đúng 3 con.</li>\n<li>Số lượng đỉnh ở từng tầng:</li>\n<li class=\"sub-li\">Tầng 0 (gốc): \\(3^0 = 1\\) đỉnh.</li>\n<li class=\"sub-li\">Tầng 1: \\(3^1 = 3\\) đỉnh.</li>\n<li class=\"sub-li\">Tầng 2: \\(3^2 = 9\\) đỉnh.</li>\n<li class=\"sub-li\">Tầng 3: \\(3^3 = 27\\) đỉnh.</li>\n<li class=\"sub-li\">Tầng 4 (các lá): \\(3^4 = 81\\) đỉnh.</li>\n<li><strong>Tổng số đỉnh của cây:</strong></li>\n</ul>\n<div class=\"math-display\">\\[n = 3^0 + 3^1 + 3^2 + 3^3 + 3^4 = \\frac{3^{4+1} - 1}{3 - 1} = \\frac{243 - 1}{2} = \\mathbf{121}\\]</div>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Cách 1: Bấm tổng các tầng:</strong></li>\n<li>Bấm: <kbd class=\"casio-key\">1 + 3 + 9 + 27 + 81 =</kbd></li>\n<li>Kết quả: <kbd class=\"casio-key\">121</kbd>.</li>\n<li><strong>Cách 2: Bấm công thức cấp số nhân </strong>\\(\\frac{m^{h+1}-1}{m-1}\\)<strong>:</strong></li>\n<li>Bấm: <kbd class=\"casio-key\">(3^5 - 1) ÷ 2 =</kbd></li>\n<li>Kết quả: <kbd class=\"casio-key\">121</kbd>.</li>\n<li><strong>Chọn D. 121</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm số lá (81 - Đáp án B):</strong> Rất nhiều bạn đọc đề thấy \"level 4\" tính ngay \\(3^4 = 81\\) rồi chọn B. Đề hỏi <strong>How many vertices</strong> (tổng số đỉnh), không hỏi số lá!</li>\n<li><strong>Bẫy chọn nhầm số nút trong (40 - Đáp án A):</strong> Tổng các tầng trên \\(1 + 3 + 9 + 27 = 40\\) chỉ là số nút trong, thiếu mất 81 lá ở tầng 4!</li>\n</ul>",
    "samePatternIds": [
      23
    ]
  },
  {
    "id": 70,
    "code": "[C11-KRU-01]",
    "codeNote": "Cùng khuôn với Câu 4 - Đề 2",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tìm cây khung nhỏ nhất (MST) liên kết các thị trấn (<em>Minimum Spanning Tree</em>)",
    "cheat": "Nhặt cạnh từ bé đến lớn bằng Kruskal: \\(20\\) (Silver Pea, Goldfield), \\(25\\) (Dyer, Silver Pea), \\(25\\) (Manhattan, Tonopah), \\(35\\) (Goldfield, Tonopah), \\(55\\) (Tonopah, Warm Springs) \\(\\implies\\) Đủ 5 cạnh liên thông 6 thị trấn \\(\\implies\\) <strong>Chọn A</strong>.",
    "q": "The roads represented by this <span class='kw'>graph</span> are all unpaved. The lengths of the roads between pairs of towns are represented by edge weights. Which roads should be paved so that there is a path of paved roads between each pair of towns so that a <span class='kw'>minimum</span> road length is paved?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 460 190\" class=\"q-svg\" aria-label=\"Six towns unpaved road network\">\n  <g stroke=\"currentColor\" stroke-width=\"1.9\" fill=\"none\">\n    <line x1=\"58\" y1=\"155\" x2=\"150\" y2=\"155\"/><line x1=\"150\" y1=\"155\" x2=\"238\" y2=\"155\"/>\n    <line x1=\"58\" y1=\"155\" x2=\"328\" y2=\"36\"/><line x1=\"150\" y1=\"155\" x2=\"285\" y2=\"92\"/>\n    <line x1=\"238\" y1=\"155\" x2=\"285\" y2=\"92\"/><line x1=\"285\" y1=\"92\" x2=\"328\" y2=\"36\"/>\n    <line x1=\"328\" y1=\"36\" x2=\"412\" y2=\"86\"/><line x1=\"285\" y1=\"92\" x2=\"412\" y2=\"86\"/>\n  </g>\n  <g font-size=\"12\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"104\" y=\"148\">25</text><text x=\"194\" y=\"148\">20</text><text x=\"185\" y=\"88\">80</text>\n    <text x=\"212\" y=\"118\">40</text><text x=\"274\" y=\"132\">35</text><text x=\"296\" y=\"62\">25</text>\n    <text x=\"378\" y=\"54\">60</text><text x=\"350\" y=\"80\">55</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"58\" cy=\"155\" r=\"5.5\"/><circle cx=\"150\" cy=\"155\" r=\"5.5\"/><circle cx=\"238\" cy=\"155\" r=\"5.5\"/>\n    <circle cx=\"285\" cy=\"92\" r=\"5.5\"/><circle cx=\"328\" cy=\"36\" r=\"5.5\"/><circle cx=\"412\" cy=\"86\" r=\"5.5\"/>\n  </g>\n  <g font-size=\"12\" font-weight=\"700\" fill=\"currentColor\">\n    <text x=\"18\" y=\"159\">Dyer</text><text x=\"118\" y=\"176\">Silver Pea</text><text x=\"214\" y=\"176\">Goldfield</text>\n    <text x=\"295\" y=\"107\">Tonopah</text><text x=\"296\" y=\"22\">Manhattan</text><text x=\"368\" y=\"107\">Warm Springs</text>\n  </g>\n</svg></div>",
    "viQ": "Các con đường được biểu diễn bởi <span class='kw'>đồ thị</span> đều chưa rải nhựa. Cần rải nhựa những con đường nào để có đường đi nối giữa mọi cặp thị trấn sao cho tổng chiều dài đường được rải nhựa là <span class='kw'>nhỏ nhất</span>?",
    "options": {
      "A": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "B": "(Silver Pea, Goldfield), (Silver Pea, Tonopah), (Manhattan, Tonopah), (Goldfield, Tonopah), (Tonopah, Warm Springs)",
      "C": "None of the other choices is correct",
      "D": "(Silver Pea, Goldfield), (Dyer, Silver Pea), (Manhattan, Tonopah), (Goldfield, Tonopah), (Silver Pea, Tonopah)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Mục tiêu:</strong> Tìm Cây khung nhỏ nhất (<em>Minimum Spanning Tree - MST</em>) của đồ thị.</li>\n<li>Số thị trấn (đỉnh): \\(n = 6\\).</li>\n<li>Số cạnh của cây khung cần tìm: \\(n - 1 = 5\\) cạnh.</li>\n<li><strong>Áp dụng thuật toán Kruskal:</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Sắp xếp tất cả các cạnh theo độ dài tăng dần:</li>\n<li class=\"sub-li\">(Silver Pea, Goldfield): 20</li>\n<li class=\"sub-li\">(Dyer, Silver Pea): 25</li>\n<li class=\"sub-li\">(Manhattan, Tonopah): 25</li>\n<li class=\"sub-li\">(Goldfield, Tonopah): 35</li>\n<li class=\"sub-li\">(Silver Pea, Tonopah): 40</li>\n<li class=\"sub-li\">(Tonopah, Warm Springs): 55</li>\n<li class=\"sub-li\">(Manhattan, Warm Springs): 60</li>\n<li class=\"sub-li\">(Dyer, Manhattan): 80</li>\n<li class=\"sub-li\"><strong>2.</strong> Lần lượt chọn các cạnh nhỏ nhất không tạo chu trình:</li>\n<li class=\"sub-li\">Nhận <code>(Silver Pea, Goldfield)</code> (w=20) <em>(Cạnh 1)</em></li>\n<li class=\"sub-li\">Nhận <code>(Dyer, Silver Pea)</code> (w=25) <em>(Cạnh 2)</em></li>\n<li class=\"sub-li\">Nhận <code>(Manhattan, Tonopah)</code> (w=25) <em>(Cạnh 3)</em></li>\n<li class=\"sub-li\">Nhận <code>(Goldfield, Tonopah)</code> (w=35) <em>(Cạnh 4)</em></li>\n<li class=\"sub-li\">Xét <code>(Silver Pea, Tonopah)</code> (w=40): Tạo thành chu trình kín tam giác với Silver Pea - Goldfield - Tonopah \\(\\implies\\) <strong>LOẠI BỎ</strong>.</li>\n<li class=\"sub-li\">Nhận <code>(Tonopah, Warm Springs)</code> (w=55) <em>(Cạnh 5 - nối Warm Springs vào đồ thị)</em>.</li>\n<li class=\"sub-li\"><strong>3.</strong> Đã đủ 5 cạnh, toàn bộ 6 thị trấn đã liên thông \\(\\implies\\) Dừng thuật toán.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Đếm số cạnh cần chọn):</strong> 6 đỉnh \\(\\implies\\) đúng 5 cạnh.</li>\n<li><strong>Bước 2 (Loại trừ nhanh bằng đỉnh cô lập):</strong></li>\n<li>Thị trấn <strong>Dyer</strong> chỉ có 2 đường ra: nối với Silver Pea (25) hoặc Manhattan (80). Để tối ưu bắt buộc phải chọn <code>(Dyer, Silver Pea)</code>. Phương án B không có cạnh nào nối với Dyer \\(\\implies\\) Loại B!</li>\n<li>Thị trấn <strong>Warm Springs</strong> chỉ có 2 đường ra: nối với Tonopah (55) hoặc Manhattan (60). Để tối ưu bắt buộc phải chọn <code>(Tonopah, Warm Springs)</code>. Phương án D không có cạnh nào nối với Warm Springs \\(\\implies\\) Loại D!</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong> Chỉ còn lại phương án A \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo \"Bắt buộc phải nối đỉnh lá\":</strong></li>\n<li>Trong bài toán MST thực tế, đỉnh nào ở rìa xa chỉ có 1 hoặc 2 kết nối thì cạnh nhỏ nhất nối vào nó bắt buộc phải được chọn. Dyer (25) và Warm Springs (55) bắt buộc phải có mặt. Nhìn lướt qua các đáp án loại ngay B và D chỉ mất 3 giây!</li>\n</ul>",
    "samePatternIds": [
      54,
      81
    ]
  },
  {
    "id": 71,
    "code": "[C10-SCC-01]",
    "codeNote": "Cùng khuôn với Câu 6 - Đề 1",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm các thành phần liên thông mạnh của đồ thị có hướng (<em>Strongly Connected Components - SCC</em>)",
    "cheat": "Đỉnh \\(g\\) chỉ có các mũi tên đi vào (hoặc là ngõ cụt không quay về được chu trình chính) \\(\\implies \\{g\\}\\) là thành phần riêng lẻ. 7 đỉnh còn lại \\(\\{a, b, c, d, e, f, h\\}\\) đều nằm chung trên chu trình khép kín \\(\\implies\\) Thuộc cùng 1 thành phần \\(\\implies\\) <strong>Chọn A. </strong>\\(\\{a, b, c, d, e, f, h\\}, \\{g\\}\\).",
    "q": "<span class='kw'>Find</span> the <span class='kw'>strongly connected components</span> of the given <span class='kw'>graph</span>.<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 430 190\" class=\"q-svg\" aria-label=\"Directed graph with vertices a..h\">\n  <defs><marker id=\"arr71\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/></marker></defs>\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#arr71)\">\n    <line x1=\"385\" y1=\"42\" x2=\"303\" y2=\"42\"/><line x1=\"300\" y1=\"42\" x2=\"218\" y2=\"42\"/>\n    <line x1=\"215\" y1=\"42\" x2=\"133\" y2=\"42\"/><line x1=\"130\" y1=\"42\" x2=\"48\" y2=\"42\"/>\n    <line x1=\"45\" y1=\"152\" x2=\"45\" y2=\"45\"/><line x1=\"215\" y1=\"42\" x2=\"215\" y2=\"149\"/><line x1=\"385\" y1=\"152\" x2=\"385\" y2=\"45\"/>\n    <line x1=\"45\" y1=\"152\" x2=\"212\" y2=\"152\"/><line x1=\"385\" y1=\"152\" x2=\"218\" y2=\"152\"/>\n    <line x1=\"45\" y1=\"42\" x2=\"382\" y2=\"151\"/><line x1=\"385\" y1=\"42\" x2=\"48\" y2=\"151\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"45\" cy=\"42\" r=\"3.5\"/><circle cx=\"130\" cy=\"42\" r=\"3.5\"/><circle cx=\"215\" cy=\"42\" r=\"3.5\"/><circle cx=\"300\" cy=\"42\" r=\"3.5\"/><circle cx=\"385\" cy=\"42\" r=\"3.5\"/>\n    <circle cx=\"45\" cy=\"152\" r=\"3.5\"/><circle cx=\"215\" cy=\"152\" r=\"3.5\" fill=\"#ef4444\"/><circle cx=\"385\" cy=\"152\" r=\"3.5\"/>\n  </g>\n  <g font-size=\"15\" font-style=\"italic\" font-family=\"serif\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"45\" y=\"25\">a</text><text x=\"130\" y=\"25\">b</text><text x=\"215\" y=\"25\">c</text><text x=\"300\" y=\"25\">d</text><text x=\"385\" y=\"25\">e</text>\n    <text x=\"45\" y=\"174\">h</text><text x=\"215\" y=\"174\" fill=\"#ef4444\">g</text><text x=\"385\" y=\"174\">f</text>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Tìm</span> các <span class='kw'>thành phần liên thông mạnh</span> của <span class='kw'>đồ thị</span> có hướng đã cho.",
    "options": {
      "A": "\\(\\{a, b, c, d, e, f, h\\}, \\{g\\}\\)",
      "B": "\\(\\{a, b, c, d, e\\}, \\{f, h\\}, \\{g\\}\\)",
      "C": "\\(\\{a, b, c, d, e, f, g, h\\}\\)",
      "D": "\\(\\{a, b, c, d, e, f\\}, \\{h\\}, \\{g\\}\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa Thành phần liên thông mạnh (SCC):</strong></li>\n<li>Trong đồ thị có hướng, một thành phần liên thông mạnh là một đồ thị con cực đại sao cho giữa hai đỉnh bất kỳ \\(u, v\\) luôn có đường đi có hướng từ \\(u\\) đến \\(v\\) VÀ từ \\(v\\) quay ngược về \\(u\\).</li>\n<li><strong>Phân tích các đỉnh trong đồ thị:</strong></li>\n<li><strong>Đỉnh </strong>\\(g\\)<strong>:</strong> Cả 3 mũi tên từ \\(h, c, f\\) đều chĩa vào \\(g\\) và không có mũi tên nào đi ra từ \\(g\\). Vì không thể từ \\(g\\) đi tới bất kỳ đỉnh nào khác \\(\\implies \\{g\\}\\) tạo thành 1 thành phần liên thông mạnh độc lập.</li>\n<li><strong>7 đỉnh còn lại </strong>\\(\\{a, b, c, d, e, f, h\\}\\)<strong>:</strong></li>\n<li class=\"sub-li\">Nằm chung trong chu trình có hướng: \\(a \\to f \\to e \\to d \\to c \\to b \\to a\\), đồng thời có đường chéo \\(e \\to h \\to a\\).</li>\n<li class=\"sub-li\">\\(\\implies\\) 7 đỉnh này đi qua lại được với nhau, tạo thành một thành phần liên thông mạnh duy nhất: \\(\\{a, b, c, d, e, f, h\\}\\).</li>\n<li><strong>Kết luận:</strong> Đồ thị có 2 thành phần liên thông mạnh là \\(\\{a, b, c, d, e, f, h\\}\\) và \\(\\{g\\}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1 (Soi đỉnh cô lập / ngõ cụt):</strong></li>\n<li>Nhìn đỉnh \\(g\\) ở đáy: cả 3 mũi tên \\(h \\to g, c \\to g, f \\to g\\) đều chĩa vào \\(g\\), không có đường đi ra \\(\\implies \\{g\\}\\) phải đứng riêng.</li>\n<li>Loại phương án C (gộp chung cả \\(g\\)).</li>\n<li><strong>Bước 2 (Dò chu trình khép kín lớn):</strong></li>\n<li>Đi theo chiều mũi tên: \\(a \\to f \\to e \\to d \\to c \\to b \\to a\\) và \\(e \\to h \\to a\\).</li>\n<li>\\(\\implies\\) Cả 7 đỉnh \\(\\{a, b, c, d, e, f, h\\}\\) liên thông mạnh với nhau thành 1 khối.</li>\n<li><strong>Bước 3 (Chốt đáp án):</strong></li>\n<li><strong>Chọn A. </strong>\\(\\{a, b, c, d, e, f, h\\}, \\{g\\}\\).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tách nhỏ </strong>\\(f\\)<strong> và </strong>\\(h\\)<strong> (Đáp án B hoặc D):</strong> Nhiều bạn thấy \\(h\\) và \\(f\\) nằm ở hàng dưới tưởng là nhánh rời nên tách riêng. Thực tế có đường \\(a \\to f \\to e \\to h \\to a\\) nối kín cả cụm!</li>\n</ul>",
    "samePatternIds": [
      6
    ]
  },
  {
    "id": 72,
    "code": "[C3-GRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán & Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đổi tiền bằng thuật toán tham lam (<em>Greedy Change-Making</em>)",
    "cheat": "Lấy mệnh giá lớn nhất trước rồi trừ dần: \\(63 = 2 \\times 25 + 1 \\times 10 + 3 \\times 1 \\implies 2 + 1 + 3 = 6\\) đồng.",
    "q": "Apply the <span class='kw'>Greedy</span> Change-Making <span class='kw'>algorithm</span> to make 63 cents using quarters (25 cents), dimes (10 cents), nickels (5 cents), and pennies (1 cent). <span class='kw'>Find</span> the total number of coins used.",
    "viQ": "Dùng <span class='kw'>thuật toán</span> <span class='kw'>tham lam</span> để đổi 63 xu bằng các đồng quarter (25 xu), dime (10 xu), nickel (5 xu) và penny (1 xu). <span class='kw'>Tìm</span> tổng số đồng xu được sử dụng.",
    "options": {
      "A": "6",
      "B": "8",
      "C": "2",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán tham lam chọn liên tiếp đồng xu có mệnh giá <strong>lớn nhất</strong> nhưng không vượt quá số tiền còn lại.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1:</strong> \\(63 \\div 25 = 2\\) dư \\(13\\) \\(\\to\\) dùng <strong>2</strong> đồng quarter (25 xu), còn \\(13\\) xu.</li>\n<li><strong>Bước 2:</strong> \\(13 \\div 10 = 1\\) dư \\(3\\) \\(\\to\\) dùng <strong>1</strong> đồng dime (10 xu), còn \\(3\\) xu.</li>\n<li><strong>Bước 3:</strong> \\(3 < 5 \\to\\) <strong>0</strong> đồng nickel; dùng <strong>3</strong> đồng penny (1 xu).</li>\n<li><strong>Tổng số đồng xu:</strong> \\(2 + 1 + 0 + 3 = \\mathbf{6}\\).</li>\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Bấm <kbd class=\"casio-key\">63</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷</kbd> <em>(dấu <strong><kbd class=\"casio-key\">÷R</kbd></strong> chia lấy dư)</em> <kbd class=\"casio-key\">25</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) hiện <code>2, R=13</code>, làm tiếp <kbd class=\"casio-key\">13</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">10</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <code>1, R=3</code>. Cộng thương và dư cuối: \\(2 + 1 + 3 = 6\\).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ quy đổi mệnh giá tiền Mỹ: Quarter = 25, Dime = 10, Nickel = 5, Penny = 1.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 73,
    "code": "[C6-PER-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Phép đếm (<em>Counting</em>)",
    "topic": "Hoán vị có điều kiện thứ tự tương đối (đối xứng 50/50)",
    "cheat": "Tổng số hoán vị \\(n!\\), do tính đối xứng trái/phải nên chia đôi: \\(\\frac{5!}{2} = 60\\).",
    "q": "At a wedding, how many <span class='kw'>ways</span> can 5 people (including the bride and groom) be <span class='kw'>arranged</span> in a row such that the bride stands somewhere to the right of the groom?",
    "viQ": "Trong một đám cưới, có bao nhiêu <span class='kw'>cách</span> <span class='kw'>xếp</span> 5 người (gồm cô dâu và chú rể) thành một hàng ngang sao cho cô dâu đứng ở bên phải chú rể?",
    "options": {
      "A": "120",
      "B": "60",
      "C": "10",
      "D": "100",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong mọi hoán vị ngẫu nhiên của 5 người, xác suất cô dâu đứng bên phải chú rể bằng đúng xác suất cô dâu đứng bên trái chú rể (bằng \\(\\frac{1}{2}\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng số cách xếp 5 người bất kỳ: \\(5! = 120\\).</li>\n<li>Số cách cô dâu đứng bên phải chú rể: \\(\\frac{120}{2} = \\mathbf{60}\\).</li>\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Bấm <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <code>x⁻¹</code> <em>(dấu <strong><code>!</code></strong>)</em> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><kbd class=\"casio-key\">60</kbd></strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đề nói <em>\"somewhere to the right\"</em> (đứng đâu đó bên phải, không cần kề nhau), nên đừng nhầm thành bài toán buộc 2 người đứng cạnh nhau!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 74,
    "code": "[C1-ARG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Kiểm tra tính hợp lệ của suy luận logic",
    "cheat": "Viết mũi tên kéo theo: \\(s \\to h\\) và \\(s \\to c\\), kết luận \\(c \\to h\\) là ngược chiều mũi tên \\(\\implies\\) <strong>Invalid</strong>.",
    "q": "Analyze the <span class='kw'>argument</span> with <span class='kw'>hypotheses</span>:<br>(1) \"I will be happy if your project succeeds.\"<br>(2) \"Your project can become successful only if you change the method.\"<br>Conclusion: \"Therefore, if you change the method, then I will be very happy.\"",
    "viQ": "Xét <span class='kw'>suy luận</span> với các <span class='kw'>giả thiết</span>: (1) Tôi sẽ vui nếu dự án của bạn thành công; (2) Dự án chỉ có thể thành công nếu bạn đổi phương pháp. Kết luận: Nếu bạn đổi phương pháp thì tôi sẽ rất vui.",
    "options": {
      "A": "The argument is valid using hypothetical syllogism",
      "B": "The argument is invalid",
      "C": "The argument is valid using modus tollens",
      "D": "The argument is valid using simplification",
      "E": "The argument is valid using modus ponens"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đặt \\(s\\): dự án thành công, \\(h\\): tôi vui, \\(c\\): đổi phương pháp.</li>\n<li><em>\"p if q\"</em> là \\(q \\to p\\): (1) cho \\(s \\to h\\).</li>\n<li><em>\"p only if q\"</em> là \\(p \\to q\\): (2) cho \\(s \\to c\\).</li>\n<li>Kết luận là \\(c \\to h\\). Từ \\(s \\to c\\) và \\(s \\to h\\) không thể suy ra \\(c \\to h\\) (ngụy biện đảo ngược mệnh đề kéo theo).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử phản ví dụ: \\(c = T\\) (đổi phương pháp), \\(s = F\\) (dự án vẫn thất bại), \\(h = F\\) (tôi không vui).</li>\n<li>Khi đó \\(s \\to h\\) đúng (\\(F \\to F\\)), \\(s \\to c\\) đúng (\\(F \\to T\\)), nhưng kết luận \\(c \\to h\\) sai (\\(T \\to F\\)).</li>\n<li>Vậy suy luận <strong>không hợp lệ (invalid)</strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Phân biệt kỹ <strong><code>if</code></strong> (đứng sau <code>if</code> là giả thiết) và <strong><code>only if</code></strong> (đứng sau <code>only if</code> là kết luận).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 75,
    "code": "[C1-LOG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Dịch câu phủ định kép <em>\"neither ... nor ...\"</em> sang logic",
    "cheat": "<em>\"neither p nor q\"</em> = \\(\\neg p \\land \\neg q \\equiv \\neg(p \\lor q)\\) (luật De Morgan).",
    "q": "Given \\(p =\\) \"Tom washed the car\" and \\(q =\\) \"Tom went to mercantile\", select the <span class='kw'>logical expression</span> representing \"Tom neither washed the car nor went to mercantile\":<br>(i) \\(\\neg(p \\lor q)\\)<br>(ii) \\(\\neg(p \\land q)\\)<br>(iii) \\(\\neg p \\lor q\\)<br>(iv) \\(p \\lor \\neg q\\)",
    "viQ": "Cho \\(p\\): \"Tom rửa xe\", \\(q\\): \"Tom đi cửa hàng\". <span class='kw'>Biểu thức logic</span> nào biểu diễn \"Tom không rửa xe cũng không đi cửa hàng\"?",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><em>\"Neither </em>\\(p\\)<em> nor </em>\\(q\\)<em>\"</em> nghĩa là cả \\(p\\) và \\(q\\) đều sai: \\(\\neg p \\land \\neg q\\).</li>\n<li>Theo định luật De Morgan: \\(\\neg p \\land \\neg q \\equiv \\neg(p \\lor q)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đối chiếu 4 biểu thức \\(\\implies\\) <strong>(i)</strong> là \\(\\neg(p \\lor q)\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Cẩn thận nhầm giữa \\(\\neg(p \\lor q)\\) (<em>neither p nor q</em>) và \\(\\neg(p \\land q)\\) (<em>not both p and q</em>).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 76,
    "code": "[C5-TRA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Đếm số lần gọi hàm đệ quy thuật toán Euclid <code>gcd(a, b)</code>",
    "cheat": "Chạy tay từng cặp <code>(a, b)</code> với <code>b mod a</code> đến khi <code>a = 0</code>, đếm tổng số lần gọi hàm (kể cả lần gọi ban đầu).",
    "q": "<p>How many times is <code><span class='kw'>gcd</span></code> called when computing <code>gcd(4, 14)</code> with the following <span class='kw'>recursive procedure</span>?</p>\n<pre class=\"pseudo-block\"><code>procedure gcd(a, b: nonnegative integers with a &lt; b)\nif a = 0 then gcd(a, b):= b;\nelse gcd(a,b):= gcd(b mod a, a);\n\t</code></pre>",
    "viQ": "Hàm <code><span class='kw'>gcd</span></code> được gọi bao nhiêu lần khi tính <code>gcd(4, 14)</code> bằng <span class='kw'>thủ tục đệ quy</span> trên?",
    "options": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm đệ quy dừng khi \\(a = 0\\). Mỗi bước chuyển \\((a, b) \\to (b \\bmod a, a)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Lần 1:</strong> Gọi <code>gcd(4, 14)</code>. Vì \\(4 \\ne 0\\), gọi tiếp với \\(14 \\bmod 4 = 2\\).</li>\n<li><strong>Lần 2:</strong> Gọi <code>gcd(2, 4)</code>. Vì \\(2 \\ne 0\\), gọi tiếp với \\(4 \\bmod 2 = 0\\).</li>\n<li><strong>Lần 3:</strong> Gọi <code>gcd(0, 2)</code>. Vì \\(a = 0\\), trả về <kbd class=\"casio-key\">2</kbd> và dừng.</li>\n<li>Tổng số lần gọi: <strong>3 lần</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ tính <strong>cả lần gọi ban đầu</strong> <code>gcd(4, 14)</code> là lần thứ 1 (nhiều bạn quên chỉ đếm 2 lần gọi đệ quy phía sau).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 77,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic & Chứng minh (<em>The Foundations: Logic and Proofs</em>)",
    "topic": "Lượng từ tồn tại duy nhất \\(\\exists!\\)",
    "cheat": "Thấy <em>\"exactly one\"</em> là tìm cấu trúc \\(\\exists y \\big( P(y) \\land \\forall z (P(z) \\to y = z) \\big)\\).",
    "q": "With \\(F(x, y)\\) meaning \"\\(x\\) can fool \\(y\\)\" over all people in the world, select the logical expression for \"<span class='kw'>There is exactly one</span> person whom everybody can fool\":<br>(i) \\(\\exists y \\forall x F(x, y)\\)<br>(ii) \\(\\forall y \\exists x F(x, y)\\)<br>(iii) \\(\\exists y(\\forall x F(x, y) \\land \\forall z(\\forall x F(x, z) \\to y = z))\\)<br>(iv) \\(\\exists y(\\forall x F(x, y) \\land \\exists z(\\forall x F(x, z) \\to y = z))\\)",
    "viQ": "Với \\(F(x, y)\\) là \"\\(x\\) có thể lừa \\(y\\)\", chọn biểu thức biểu diễn \"<span class='kw'>Có duy nhất một</span> người mà mọi người đều có thể lừa\".",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\"Mọi người đều có thể lừa \\(y\\)\" là \\(\\forall x F(x, y)\\).</li>\n<li>\"Có duy nhất một \\(y\\) thỏa \\(P(y)\\)\" viết chuẩn là \\(\\exists y (P(y) \\land \\forall z (P(z) \\to y = z))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thay \\(P(y) \\equiv \\forall x F(x, y)\\) vào công thức tồn tại duy nhất, ta được đúng biểu thức <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Bẫy ở (iv) dùng \\(\\exists z\\) thay vì \\(\\forall z\\): điều kiện duy nhất bắt buộc phải là <strong>mọi </strong>\\(z\\) (\\(\\forall z\\)).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 78,
    "code": "[C10-CUT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh khớp (<em>Cut vertices</em>)",
    "cheat": "Đỉnh khớp = nút thắt giữa 2 cụm (<strong>c</strong>) + 2 đỉnh chân gắn với đỉnh treo bậc 1 (<strong>f</strong> giữ g, <strong>d</strong> giữ e) \\(\\implies\\) Tổng <strong>3</strong> đỉnh khớp \\(\\implies\\) <strong>Chọn C</strong>.",
    "q": "How many <span class='kw'>cut vertices</span> does this <span class='kw'>graph</span> have?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 180 220\" class=\"q-svg\" aria-label=\"Graph G with two triangles and two pendant edges\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"45,36 135,36 90,78\"/>\n    <polygon points=\"90,78 135,122 45,122\"/>\n    <line x1=\"45\" y1=\"122\" x2=\"45\" y2=\"174\"/>\n    <line x1=\"135\" y1=\"122\" x2=\"135\" y2=\"174\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"45\" cy=\"36\" r=\"4\"/><circle cx=\"135\" cy=\"36\" r=\"4\"/><circle cx=\"90\" cy=\"78\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"122\" r=\"4\"/><circle cx=\"135\" cy=\"122\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"174\" r=\"4\"/><circle cx=\"135\" cy=\"174\" r=\"4\"/>\n  </g>\n  <g font-size=\"15\" font-style=\"italic\" font-family=\"serif\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"45\" y=\"21\">a</text><text x=\"135\" y=\"21\">b</text><text x=\"103\" y=\"78\">c</text>\n    <text x=\"32\" y=\"126\">f</text><text x=\"148\" y=\"126\">d</text>\n    <text x=\"45\" y=\"193\">g</text><text x=\"135\" y=\"193\">e</text>\n    <text x=\"90\" y=\"212\" fill=\"#b91c1c\" font-weight=\"700\">G</text>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Đồ thị</span> \\(G\\) có bao nhiêu <span class='kw'>đỉnh khớp</span>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đỉnh khớp (<em>cut vertex</em>) là đỉnh mà khi xóa nó (và các cạnh nối với nó) sẽ làm tăng số thành phần liên thông của đồ thị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Xóa \\(c\\): tách tam giác trên \\(\\{a, b\\}\\) khỏi phần dưới \\(\\{d, e, f, g\\}\\) \\(\\to\\) \\(c\\)<strong> là đỉnh khớp</strong>.</li>\n<li>Xóa \\(d\\): cô lập đỉnh treo \\(e\\) \\(\\to\\) \\(d\\)<strong> là đỉnh khớp</strong>.</li>\n<li>Xóa \\(f\\): cô lập đỉnh treo \\(g\\) \\(\\to\\) \\(f\\)<strong> là đỉnh khớp</strong>.</li>\n<li>Các đỉnh \\(a, b, e, g\\) xóa đi không làm tách đồ thị. Vậy có <strong>3</strong> đỉnh khớp \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng quên đếm đỉnh chân của các nhánh cụt (lá): \\(d\\) giữ \\(e\\) và \\(f\\) giữ \\(g\\), nên cả \\(d\\) và \\(f\\) đều là đỉnh khớp!</li>\n</ul>",
    "samePatternIds": [
      25,
      68,
      83
    ]
  },
  {
    "id": 79,
    "code": "[C4-PRG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Dãy số giả ngẫu nhiên đồng dư tuyến tính (<em>LCG</em>)",
    "cheat": "Tìm \\(x_4\\) trực tiếp bằng mod; tìm \\(x_2\\) bằng cách bấm <kbd class=\"casio-key\">CALC</kbd> \\((3x - 7)/11\\) trên Casio xem giá trị nào ra số nguyên.",
    "q": "<span class='kw'>Pseudorandom</span> <span class='kw'>sequence</span> \\(\\{x_n\\}\\) satisfies \\(x_{n+1} = 3x_n \\bmod 11\\) for \\(n > 0\\). Given \\(x_3 = 7\\), <span class='kw'>find</span> \\(x_2\\) and \\(x_4\\).",
    "viQ": "<span class='kw'>Dãy</span> <span class='kw'>giả ngẫu nhiên</span> \\(\\{x_n\\}\\) thỏa \\(x_{n+1} = 3x_n \\bmod 11\\). Biết \\(x_3 = 7\\), <span class='kw'>tìm</span> \\(x_2\\) và \\(x_4\\).",
    "options": {
      "A": "6 and 21",
      "B": "3 and 10",
      "C": "None of the other choices is correct",
      "D": "2 and 10",
      "E": "6 and 10"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tìm số kế tiếp: thay thẳng vào công thức \\(x_4 = 3x_3 \\bmod 11\\).</li>\n<li>Tìm số đứng trước: giải phương trình đồng dư \\(3x_2 \\equiv x_3 \\pmod{11}\\) với \\(0 \\le x_2 < 11\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Tìm </strong>\\(x_4\\)<strong>:</strong> \\(x_4 = (3 \\times 7) \\bmod 11 = 21 \\bmod 11 = \\mathbf{10}\\).</li>\n<li><strong>Tìm </strong>\\(x_2\\)<strong>:</strong> \\(3x_2 \\equiv 7 \\pmod{11}\\).</li>\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Nhập <code>(3x - 7) / 11</code>, bấm <kbd class=\"casio-key\">CALC</kbd> thử \\(x = 6 \\to \\frac{18 - 7}{11} = 1\\) (số nguyên!) \\(\\implies x_2 = \\mathbf{6}\\).</li>\n<li>Kết quả: <strong>6 and 10</strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Bẫy A (<code>6 and 21</code>): quên chia lấy dư <code>mod 11</code> cho số 21.</li>\n</ul>",
    "samePatternIds": [
      11,
      35
    ]
  },
  {
    "id": 80,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị (<em>Graph Isomorphism</em>)",
    "cheat": "Cả hai đồ thị đều có <strong>5 đỉnh, 8 cạnh</strong>, 1 đỉnh bậc 4 và 4 đỉnh bậc 3! Ở hình 1, đỉnh bậc 4 (góc giữa-trái) nối với cả 4 đỉnh bậc 3 còn lại, và 4 đỉnh bậc 3 đó tạo thành đúng 1 chu trình 4 cạnh khép kín (giống hệt bánh xe \\(W_4\\) ở hình 2) \\(\\implies\\) Đẳng cấu \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "Are these two <span class='kw'>graphs</span> <span class='kw'>isomorphic</span>? If not, what is the reason?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 365 175\" class=\"q-svg\" aria-label=\"Two isomorphic 5-vertex graphs (G1 and W4)\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <rect x=\"30\" y=\"22\" width=\"100\" height=\"86\"/>\n    <line x1=\"30\" y1=\"108\" x2=\"80\" y2=\"155\"/><line x1=\"130\" y1=\"108\" x2=\"80\" y2=\"155\"/>\n    <line x1=\"130\" y1=\"22\" x2=\"30\" y2=\"108\"/><line x1=\"30\" y1=\"22\" x2=\"80\" y2=\"155\"/>\n    <rect x=\"220\" y=\"30\" width=\"110\" height=\"110\"/>\n    <line x1=\"220\" y1=\"30\" x2=\"330\" y2=\"140\"/><line x1=\"330\" y1=\"30\" x2=\"220\" y2=\"140\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"30\" cy=\"22\" r=\"3.5\"/><circle cx=\"130\" cy=\"22\" r=\"3.5\"/>\n    <circle cx=\"30\" cy=\"108\" r=\"3.5\"/><circle cx=\"130\" cy=\"108\" r=\"3.5\"/><circle cx=\"80\" cy=\"155\" r=\"3.5\"/>\n    <circle cx=\"220\" cy=\"30\" r=\"3.5\"/><circle cx=\"330\" cy=\"30\" r=\"3.5\"/>\n    <circle cx=\"275\" cy=\"85\" r=\"3.5\"/>\n    <circle cx=\"220\" cy=\"140\" r=\"3.5\"/><circle cx=\"330\" cy=\"140\" r=\"3.5\"/>\n  </g>\n</svg></div>",
    "viQ": "Hai <span class='kw'>đồ thị</span> này có <span class='kw'>đẳng cấu</span> không? Nếu không thì vì sao?",
    "options": {
      "A": "Yes, they are isomorphic",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 4",
      "D": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu nếu có thể lập song ánh giữa tập đỉnh bảo toàn toàn bộ các cạnh nối.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả 2 đồ thị đều có <strong>5 đỉnh, 8 cạnh</strong>, dãy bậc <code>4, 3, 3, 3, 3</code> và đều có đúng <strong>4 tam giác</strong> (loại B, C, D).</li>\n<li>Ở đồ thị trên/trái: đỉnh bậc 4 (góc giữa-trái) nối với cả 4 đỉnh bậc 3 còn lại (<code>Trên-trái → Trên-phải → Giữa-phải → Đáy → Trên-trái</code>), tạo thành đúng đồ thị bánh xe \\(W_4\\) giống hệt đồ thị dưới/phải.</li>\n<li>Vậy hai đồ thị <strong>đẳng cấu</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm số tam giác:</strong> Hình trên/trái chỉ có đúng 4 tam giác (không phải 5), bằng đúng 4 tam giác quanh tâm của \\(W_4\\)!</li>\n</ul>",
    "samePatternIds": [
      9
    ]
  },
  {
    "id": 81,
    "code": "[C11-KRU-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tổng trọng số cây khung nhỏ nhất (<em>Minimal Spanning Tree</em>)",
    "cheat": "Dùng Kruskal nhặt từ cạnh nhỏ nhất (tránh tạo chu trình) cho đủ \\(v - 1 = 5\\) cạnh.",
    "q": "<span class='kw'>Find</span> the total weight of a <span class='kw'>minimal spanning tree</span> of the given weighted <span class='kw'>graph</span>.<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 380 190\" class=\"q-svg\" aria-label=\"Weighted graph for MST total weight 13\">\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"48\" y1=\"95\" x2=\"132\" y2=\"36\"/><line x1=\"48\" y1=\"95\" x2=\"132\" y2=\"154\"/>\n    <line x1=\"132\" y1=\"36\" x2=\"132\" y2=\"154\"/><line x1=\"132\" y1=\"36\" x2=\"248\" y2=\"36\"/>\n    <line x1=\"132\" y1=\"154\" x2=\"248\" y2=\"154\"/><line x1=\"248\" y1=\"36\" x2=\"248\" y2=\"154\"/>\n    <line x1=\"248\" y1=\"36\" x2=\"332\" y2=\"95\"/><line x1=\"248\" y1=\"154\" x2=\"332\" y2=\"95\"/>\n  </g>\n  <g font-size=\"13\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"82\" y=\"56\">2</text><text x=\"82\" y=\"140\">6</text><text x=\"120\" y=\"99\">2</text>\n    <text x=\"190\" y=\"27\">4</text><text x=\"190\" y=\"172\">4</text><text x=\"260\" y=\"99\">4</text>\n    <text x=\"298\" y=\"56\">2</text><text x=\"298\" y=\"140\">3</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"48\" cy=\"95\" r=\"13\"/><circle cx=\"132\" cy=\"36\" r=\"13\"/><circle cx=\"132\" cy=\"154\" r=\"13\"/>\n    <circle cx=\"248\" cy=\"36\" r=\"13\"/><circle cx=\"248\" cy=\"154\" r=\"13\"/><circle cx=\"332\" cy=\"95\" r=\"13\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"48\" y=\"95\">A</text><text x=\"132\" y=\"36\">B</text><text x=\"132\" y=\"154\">C</text>\n    <text x=\"248\" y=\"36\">D</text><text x=\"248\" y=\"154\">E</text><text x=\"332\" y=\"95\">Z</text>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Tìm</span> tổng trọng số của <span class='kw'>cây khung nhỏ nhất</span> (MST) của <span class='kw'>đồ thị</span> đã cho.",
    "options": {
      "A": "14",
      "B": "13",
      "C": "15",
      "D": "12",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có \\(v = 6\\) đỉnh \\(\\implies\\) Cây khung gồm \\(6 - 1 = 5\\) cạnh liên thông toàn bộ 6 đỉnh với tổng trọng số nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có \\(v = 6\\) đỉnh \\(\\implies\\) cây khung nhỏ nhất gồm đúng \\(v - 1 = 5\\) cạnh.</li>\n<li><strong>Nhặt 5 cạnh nhỏ nhất không tạo chu trình (Kruskal):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> <code>AB</code> = <strong>2</strong></li>\n<li class=\"sub-li\"><strong>2.</strong> <code>BC</code> = <strong>2</strong> <em>(cạnh <code>AC = 6</code> tạo tam giác nên loại)</em></li>\n<li class=\"sub-li\"><strong>3.</strong> <code>DZ</code> = <strong>2</strong></li>\n<li class=\"sub-li\"><strong>4.</strong> <code>EZ</code> = <strong>3</strong> <em>(cạnh <code>DE = 4</code> tạo tam giác với <code>DZ, EZ</code> nên loại)</em></li>\n<li class=\"sub-li\"><strong>5.</strong> <code>CE</code> = <strong>4</strong> <em>(nối thông hai cụm \\(\\{A,B,C\\}\\) và \\(\\{D,E,Z\\}\\))</em></li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">2 + 2 + 2 + 3 + 4 =</kbd> <strong><kbd class=\"casio-key\">13</kbd></strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đếm đủ đúng \\(v - 1 = 5\\)<strong> cạnh</strong> trước khi cộng tổng.</li>\n</ul>",
    "samePatternIds": [
      54,
      70
    ]
  },
  {
    "id": 82,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Tập hợp & Ánh xạ (<em>Basic Structures: Sets, Functions</em>)",
    "topic": "Đếm lực lượng (số phần tử) của tập hợp",
    "cheat": "Chú ý <strong>số </strong><kbd class=\"casio-key\">0</kbd><strong> là số chẵn</strong>, còn \\(|x| < 11\\) tính cả số <strong>âm</strong>!",
    "q": "Which set has the <span class='kw'>largest</span> <span class='kw'>cardinality</span>?<br>(i) \\(\\{x \\mid x \\text{ is an even integer and } |x| < 11\\}\\)<br>(ii) \\(\\{x \\mid x \\text{ is an odd integer and } |x| < 11\\}\\)<br>(iii) \\(\\{x \\mid x \\text{ is a prime number and } x < 30\\}\\)",
    "viQ": "Tập hợp nào có <span class='kw'>số lượng phần tử</span> <span class='kw'>lớn nhất</span>?",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Liệt kê phần tử từng tập hợp trong khoảng \\((-11, 11)\\) và các số nguyên tố \\(< 30\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tập (i): \\(\\{-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10\\}\\) \\(\\implies\\) <strong>11</strong> phần tử.</li>\n<li>Tập (ii): \\(\\{-9, -7, -5, -3, -1, 1, 3, 5, 7, 9\\}\\) \\(\\implies\\) <strong>10</strong> phần tử.</li>\n<li>Tập (iii): \\(\\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\\}\\) \\(\\implies\\) <strong>10</strong> phần tử.</li>\n<li>Lớn nhất là tập <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Bẫy kinh điển: quên số <strong>0</strong> là số nguyên chẵn (hoặc quên số nguyên âm khi gặp \\(|x| < 11\\)).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 83,
    "code": "[C10-CUT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm tổng số cạnh cầu (<em>Cut-edges</em>)",
    "cheat": "Cạnh cầu là cạnh <strong>không nằm trong bất kỳ chu trình nào</strong>. Hai hình đều là vòng tròn khép kín \\(\\implies 0 + 0 = 0\\).",
    "q": "<span class='kw'>Find</span> the TOTAL number of <span class='kw'>cut-edges</span> in the two graphs.<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 360 175\" class=\"q-svg\" aria-label=\"Graphs X (5-pointed star) and Y (bowtie)\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"90,24 124,129 35,64 145,64 56,129\"/>\n    <line x1=\"225\" y1=\"28\" x2=\"225\" y2=\"136\"/><line x1=\"305\" y1=\"28\" x2=\"305\" y2=\"136\"/>\n    <line x1=\"225\" y1=\"28\" x2=\"305\" y2=\"136\"/><line x1=\"305\" y1=\"28\" x2=\"225\" y2=\"136\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"90\" cy=\"24\" r=\"3.5\"/><circle cx=\"145\" cy=\"64\" r=\"3.5\"/><circle cx=\"124\" cy=\"129\" r=\"3.5\"/>\n    <circle cx=\"56\" cy=\"129\" r=\"3.5\"/><circle cx=\"35\" cy=\"64\" r=\"3.5\"/>\n    <circle cx=\"225\" cy=\"28\" r=\"3.5\"/><circle cx=\"305\" cy=\"28\" r=\"3.5\"/><circle cx=\"265\" cy=\"82\" r=\"3.5\"/>\n    <circle cx=\"225\" cy=\"136\" r=\"3.5\"/><circle cx=\"305\" cy=\"136\" r=\"3.5\"/>\n  </g>\n  <g font-size=\"15\" font-style=\"italic\" font-family=\"serif\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"90\" y=\"160\">X</text><text x=\"265\" y=\"160\">Y</text>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Tìm</span> TỔNG số <span class='kw'>cạnh cầu</span> trong cả hai <span class='kw'>đồ thị</span> \\(X\\) và \\(Y\\).",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4",
      "F": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý: Một cạnh là cạnh cầu (<em>bridge / cut-edge</em>) khi và chỉ khi nó <strong>không thuộc bất kỳ chu trình đơn nào</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đồ thị \\(X\\) là một chu trình \\(C_5\\) \\(\\to\\) <strong>0</strong> cạnh cầu.</li>\n<li>Đồ thị \\(Y\\) gồm 2 tam giác \\(C_3\\) ghép chung 1 đỉnh \\(\\to\\) mọi cạnh đều nằm trên tam giác \\(\\to\\) <strong>0</strong> cạnh cầu.</li>\n<li>Tổng cộng: \\(0 + 0 = \\mathbf{0}\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đề hỏi <strong>cạnh cầu (cut-edges)</strong> chứ không phải đỉnh khớp! Đỉnh giữa \\(C\\) của \\(Y\\) là đỉnh khớp, nhưng cạnh thì không có cạnh cầu nào.</li>\n</ul>",
    "samePatternIds": [
      25,
      68,
      78
    ]
  },
  {
    "id": 84,
    "code": "[C11-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đếm số cây không đẳng cấu có \\(n\\) đỉnh",
    "cheat": "Nhớ bảng số cây không đẳng cấu: \\(n=3 \\to 1\\); \\(n=4 \\to 2\\); \\(n=5 \\to 3\\); \\(n=6 \\to 6\\).",
    "q": "How many non-<span class='kw'>isomorphic</span> <span class='kw'>trees</span> on 4 <span class='kw'>vertices</span> exist?",
    "viQ": "Có bao nhiêu <span class='kw'>cây</span> không <span class='kw'>đẳng cấu</span> gồm 4 <span class='kw'>đỉnh</span>?",
    "options": {
      "A": "4",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây 4 đỉnh luôn có \\(4 - 1 = 3\\) cạnh và tổng bậc bằng \\(6\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có đúng <strong>2</strong> dãy bậc khả dĩ cho cây 4 đỉnh:</li>\n<li class=\"sub-li\"><strong>1.</strong> Dãy bậc <kbd class=\"casio-key\">(2, 2, 1, 1)</kbd> \\(\\to\\) Cây đường thẳng \\(P_4\\).</li>\n<li class=\"sub-li\"><strong>2.</strong> Dãy bậc <kbd class=\"casio-key\">(3, 1, 1, 1)</kbd> \\(\\to\\) Cây hình sao \\(K_{1,3}\\).</li>\n<li>Vậy có <strong>2</strong> cây \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đây là <em>unrooted trees</em> (cây tự do, không gốc). Nếu là cây có gốc (<em>rooted trees</em>) 4 đỉnh thì có 4 cây!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 85,
    "code": "[C4-LEG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Công thức Legendre tìm số mũ của thừa số nguyên tố \\(p\\) trong \\(n!\\)",
    "cheat": "Lấy \\(20\\) chia nguyên liên tiếp cho \\(2\\) rồi cộng các thương lại: \\(10 + 5 + 2 + 1 = 18\\).",
    "q": "<span class='kw'>Find</span> the exponent of \\(2\\) in the <span class='kw'>prime factorization</span> of \\(20!\\).",
    "viQ": "<span class='kw'>Tìm</span> số mũ của \\(2\\) trong <span class='kw'>phân tích thừa số nguyên tố</span> của \\(20!\\).",
    "options": {
      "A": "18",
      "B": "20",
      "C": "16",
      "D": "17",
      "E": "22"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Công thức Legendre: \\(v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor 20/2 \\rfloor = 10\\)</li>\n<li>\\(\\lfloor 10/2 \\rfloor = 5\\)</li>\n<li>\\(\\lfloor 5/2 \\rfloor = 2\\)</li>\n<li>\\(\\lfloor 2/2 \\rfloor = 1\\)</li>\n<li>Tổng: \\(10 + 5 + 2 + 1 = \\mathbf{18}\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Cứ lấy thương trước chia tiếp cho \\(p\\) (lấy phần nguyên) đến khi bằng \\(0\\), không cần tính \\(2^k\\) dễ nhẩm nhầm.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 86,
    "code": "[C5-VAL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Tính giá trị dãy truy hồi cho trước",
    "cheat": "Tính xuôi từ \\(f(3) \\to f(4) \\to f(5)\\) trên Casio, tận dụng phím <kbd class=\"casio-key\">Ans</kbd>.",
    "q": "Given \\(f(n) = 1 + f(n-1) \\cdot f(n-2) - 2 \\cdot f(n-1)\\) for \\(n = 3, 4, \\dots\\), with \\(f(1) = 1\\) and \\(f(2) = -1\\), <span class='kw'>find</span> \\(f(5)\\).",
    "viQ": "Cho \\(f(n) = 1 + f(n-1)f(n-2) - 2f(n-1)\\) với \\(f(1) = 1, f(2) = -1\\). <span class='kw'>Tìm</span> \\(f(5)\\).",
    "options": {
      "A": "2",
      "B": "1",
      "C": "-1",
      "D": "None of the other choices is correct",
      "E": "5"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 3, 4, 5\\) vào hệ thức truy hồi bậc 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(3) = 1 + f(2)f(1) - 2f(2) = 1 + (-1)(1) - 2(-1) = 2\\).</li>\n<li>\\(f(4) = 1 + f(3)f(2) - 2f(3) = 1 + (2)(-1) - 2(2) = -5\\).</li>\n<li>\\(f(5) = 1 + f(4)f(3) - 2f(4) = 1 + (-5)(2) - 2(-5) = 1 - 10 + 10 = \\mathbf{1}\\) \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Cẩn thận dấu trừ khi thay số âm \\(f(2) = -1\\) và \\(f(4) = -5\\) (luôn đóng ngoặc khi bấm Casio).</li>\n</ul>",
    "samePatternIds": [
      30,
      66,
      98
    ]
  },
  {
    "id": 87,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Tập hợp & Ánh xạ (<em>Basic Structures: Sets, Functions</em>)",
    "topic": "Kích thước tích Descartes \\(|A \\times B|\\)",
    "cheat": "\\(|A \\times B| = |A| \\cdot |B| = |A|(|A| + 1) = 90 \\implies 9 \\times 10 = 90 \\implies |A| = 9\\).",
    "q": "Let \\(A, B\\) be <span class='kw'>sets</span> such that \\(|B| = |A| + 1\\). Assume that the set \\(A \\times B\\) has 90 <span class='kw'>elements</span>. <span class='kw'>Find</span> \\(|A|\\).",
    "viQ": "Cho hai <span class='kw'>tập hợp</span> \\(A, B\\) thỏa \\(|B| = |A| + 1\\) và \\(A \\times B\\) có 90 <span class='kw'>phần tử</span>. <span class='kw'>Tìm</span> \\(|A|\\).",
    "options": {
      "A": "9",
      "B": "None of the other choices is correct",
      "C": "8",
      "D": "10",
      "E": "12"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số phần tử của tích Descartes bằng tích số phần tử hai tập: \\(|A \\times B| = |A| \\cdot |B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ta có \\(|A|(|A| + 1) = 90 \\implies |A| = \\mathbf{9}\\) (vì \\(9 \\times 10 = 90\\)).</li>\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Nhập <code>X(X+1)-90</code>, bấm <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">CALC</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><kbd class=\"casio-key\">9</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đề hỏi \\(|A|\\) (số nhỏ hơn là <strong>9</strong>), đừng chọn nhầm \\(|B| = 10\\)!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 88,
    "code": "[C11-HUF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Độ dài chuỗi bit mã hóa Huffman",
    "cheat": "Lập bảng tần suất từ <code>&#x27;weekend&#x27;</code>: <code>&#x27;e&#x27;</code> xuất hiện 3 lần \\(\\to\\) cây Huffman cho <code>&#x27;e&#x27;</code> 1 bit, 4 chữ còn lại mỗi chữ 3 bit \\(\\implies 3(1) + 4(3) = 15\\).",
    "q": "Given the message <code>&#x27;weekend&#x27;</code>. <span class='kw'>Find</span> the length of the <span class='kw'>bit string</span> when encoding this message by a <span class='kw'>Huffman coding</span>.",
    "viQ": "Cho thông điệp <code>&#x27;weekend&#x27;</code>. <span class='kw'>Tìm</span> độ dài <span class='kw'>chuỗi bit</span> khi mã hóa thông điệp này bằng <span class='kw'>thuật toán Huffman</span>.",
    "options": {
      "A": "15",
      "B": "16",
      "C": "14",
      "D": "13",
      "E": "12"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây Huffman gộp liên tiếp 2 nút có tần suất nhỏ nhất. Tổng độ dài chuỗi bit bằng \\(\\sum (\\text{tần suất} \\times \\text{độ sâu})\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tần suất các ký tự trong <code>&#x27;weekend&#x27;</code> (7 ký tự): <code>e: 3</code>, <code>w: 1</code>, <code>k: 1</code>, <code>n: 1</code>, <code>d: 1</code>.</li>\n<li>Gộp <code>w(1)+k(1) = 2</code>; <code>n(1)+d(1) = 2</code>; gộp <kbd class=\"casio-key\">2+2 = 4</kbd>; cuối cùng gộp <code>e(3)+4 = 7</code>.</li>\n<li>Độ dài mã mỗi ký tự: <code>e</code> = 1 bit; <code>w, k, n, d</code> = 3 bits.</li>\n<li>Tổng số bit: \\(3 \\times 1 + 4 \\times (1 \\times 3) = 3 + 12 = \\mathbf{15}\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Để ý có <strong>3</strong> chữ <code>e</code> chứ không phải 2!</li>\n</ul>",
    "samePatternIds": [
      37,
      38,
      40
    ]
  },
  {
    "id": 89,
    "code": "[C10-CIR-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện dãy đỉnh KHÔNG phải là chu trình (<em>Circuit</em>)",
    "cheat": "Dò từng cặp đỉnh kề nhau trong 5 đáp án xem có cạnh nối thật trên hình không. Thấy <code>D - F</code> không có cạnh \\(\\implies\\) loại ngay!",
    "q": "Which of the following is NOT a <span class='kw'>circuit</span> in this <span class='kw'>graph</span>?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 280 220\" class=\"q-svg\" aria-label=\"Graph with square ABCD + diagonals + F right + E bottom\">\n  <g stroke=\"currentColor\" stroke-width=\"2.2\" fill=\"none\">\n    <rect x=\"58\" y=\"42\" width=\"96\" height=\"92\"/>\n    <line x1=\"58\" y1=\"42\" x2=\"154\" y2=\"134\"/><line x1=\"154\" y1=\"42\" x2=\"58\" y2=\"134\"/>\n    <line x1=\"154\" y1=\"42\" x2=\"240\" y2=\"128\"/><line x1=\"58\" y1=\"134\" x2=\"154\" y2=\"190\"/>\n    <line x1=\"154\" y1=\"190\" x2=\"240\" y2=\"128\"/>\n  </g>\n  <g fill=\"#ef4444\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <circle cx=\"58\" cy=\"42\" r=\"4.5\"/><circle cx=\"154\" cy=\"42\" r=\"4.5\"/>\n    <circle cx=\"154\" cy=\"134\" r=\"4.5\"/><circle cx=\"58\" cy=\"134\" r=\"4.5\"/>\n    <circle cx=\"240\" cy=\"128\" r=\"4.5\"/><circle cx=\"154\" cy=\"190\" r=\"4.5\"/>\n  </g>\n  <g font-size=\"17\" font-style=\"italic\" font-weight=\"700\" font-family=\"serif\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"40\" y=\"32\">A</text><text x=\"162\" y=\"28\">B</text><text x=\"170\" y=\"142\">C</text>\n    <text x=\"40\" y=\"144\">D</text><text x=\"258\" y=\"134\">F</text><text x=\"154\" y=\"212\">E</text>\n  </g>\n</svg></div>",
    "viQ": "Dãy nào sau đây KHÔNG phải là một <span class='kw'>chu trình</span> trong <span class='kw'>đồ thị</span>?",
    "options": {
      "A": "C - D - E - F - B - A - C",
      "B": "A - B - C - D - F - B - A",
      "C": "B - A - D - E - F - B",
      "D": "D - B - F - E - D",
      "E": "E - F - B - A - D - E"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một chu trình (<em>circuit</em>) phải đi dọc theo các <strong>cạnh có thật</strong> trong đồ thị và quay về đỉnh xuất phát.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Xét đáp án B: <code>A - B - C - D - F - B - A</code>.</li>\n<li>Từ đỉnh <code>D</code> nhảy sang <code>F</code>, nhưng trên hình <strong>không có cạnh nối </strong><code>D</code><strong> với </strong><code>F</code><strong> \\(\\implies\\) Không hợp lệ \\(\\implies\\) </strong>Chọn B**.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhìn lướt qua thấy đầu cuối đều là <code>A</code> nên dễ tưởng là chu trình, phải kiểm tra từng bước nhảy 2 đỉnh liên tiếp.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 90,
    "code": "[C4-PRM-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học & Đồng dư (<em>Number Theory and Cryptography</em>)",
    "topic": "Phân tích thừa số nguyên tố dạng \\(p^2 q\\)",
    "cheat": "Bấm Casio <kbd class=\"casio-key\">1025 =</kbd> \\(\\to\\) <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> (<kbd class=\"casio-key\">FACT</kbd>) \\(\\to\\) ra ngay \\(5^2 \\times 41 \\implies 41 - 5 = 36\\).",
    "q": "The <span class='kw'>prime factorization</span> of 1025 is \\(p^2 q\\). <span class='kw'>Find</span> \\(q - p\\).",
    "viQ": "<span class='kw'>Phân tích thừa số nguyên tố</span> của 1025 có dạng \\(p^2 q\\). <span class='kw'>Tìm</span> \\(q - p\\).",
    "options": {
      "A": "66",
      "B": "11",
      "C": "36",
      "D": "46"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi số tự nhiên \\(>1\\) đều phân tích duy nhất thành tích các lũy thừa nguyên tố.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">1025</kbd> <kbd class=\"casio-key\">=</kbd></li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">SHIFT</kbd> <code>° &#x27; &quot;</code> <em>(nút <strong><kbd class=\"casio-key\">FACT</kbd></strong>)</em> \\(\\to\\) màn hình hiện <strong><code>5² × 41</code></strong>.</li>\n<li>Suy ra \\(p = 5, q = 41 \\implies q - p = 41 - 5 = \\mathbf{36}\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đề hỏi \\(q - p\\) chứ không phải \\(p + q\\) (46) — đừng cộng nhầm thành đáp án D!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 91,
    "code": "[C11-EXP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Chuyển biểu thức trung tố (<em>Infix</em>) sang hậu tố (<em>Postfix</em>)",
    "cheat": "Hậu tố luôn đẩy toán tử ra <strong>sau</strong> 2 toán hạng: \\((x - y)^2 \\to x\\, y - 2 \\uparrow\\); \\(x(y + 5) \\to x\\, y\\, 5 + *\\).",
    "q": "<span class='kw'>Find</span> the <span class='kw'>postfix notation</span> for the expression \\((x - y)^2 + x(y + 5)\\):<br>(i) \\(x\\ y - 2 \\uparrow x\\ y\\ 5 + * +\\)<br>(ii) \\(+ \\uparrow - x\\ y\\ 2 * x + 5\\ y\\)<br>(iii) \\(x - y \\uparrow 2 + x * y + 5\\)<br>(iv) \\(+ \\uparrow - x\\ y\\ 2 * x + y\\ 5\\)",
    "viQ": "<span class='kw'>Tìm</span> dạng <span class='kw'>ký pháp hậu tố</span> (<em>postfix</em>) của biểu thức \\((x - y)^2 + x(y + 5)\\).",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong ký pháp hậu tố (<em>Reverse Polish Notation</em>), toán tử luôn đứng <strong>sau</strong> hai toán hạng của nó (<code>Left Right Op</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vế trái: \\((x - y)^2 \\to (x\\, y -)^2 \\to x\\, y - 2 \\uparrow\\).</li>\n<li>Vế phải: \\(x \\cdot (y + 5) \\to x \\cdot (y\\, 5 +) \\to x\\, y\\, 5 + *\\).</li>\n<li>Nối dấu <kbd class=\"casio-key\">+</kbd> ra cuối cùng: \\(x\\, y - 2 \\uparrow x\\, y\\, 5 + * +\\) \\(\\implies\\) đúng là <strong>(i)</strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhìn ký tự đầu tiên là biết ngay: (ii) và (iv) bắt đầu bằng dấu <kbd class=\"casio-key\">+</kbd> là <strong>Prefix</strong> (tiền tố), còn (iii) để dấu <kbd class=\"casio-key\">-</kbd> ở giữa là <strong>Infix</strong> \\(\\implies\\) chỉ có (i) là <strong>Postfix</strong>!</li>\n</ul>",
    "samePatternIds": [
      36
    ]
  },
  {
    "id": 92,
    "code": "[C10-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đọc ma trận liên thuộc đỉnh - cạnh (<em>Incidence Matrix</em>)",
    "cheat": "Hai cột giống hệt nhau = <strong>cạnh bội</strong> (<em>multiple edges</em>) \\(\\implies\\) <strong>Multigraph</strong>.",
    "q": "<p>Let \\(G\\) be an undirected <span class='kw'>graph</span> of four <span class='kw'>vertices</span> \\(A, B, C, D\\) with the <span class='kw'>incidence matrix</span>:</p>\n<pre class=\"pseudo-block\"><code>[ 1  0  1  1  0  0  0 ]\n[ 1  1  1  0  0  1  0 ]\n[ 0  1  0  1  0  0  1 ]\n[ 0  0  0  0  1  0  1 ]\n\t</code></pre>\n<p>Which of the following statements is <span class='kw'>true</span>?</p>",
    "viQ": "Cho <span class='kw'>đồ thị</span> vô hướng \\(G\\) gồm 4 <span class='kw'>đỉnh</span> với <span class='kw'>ma trận liên thuộc</span> trên. Phát biểu nào <span class='kw'>đúng</span>?",
    "options": {
      "A": "G is a simple graph.",
      "B": "G is a multigraph.",
      "C": "G has no multiple edges.",
      "D": "G has loops."
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi cột trong ma trận liên thuộc biểu diễn 1 cạnh (số <code>1</code> tại các hàng là đỉnh đầu mút).</li>\n<li>Cột có 2 số <code>1</code> giống nhau \\(\\implies\\) cạnh bội (<em>multiple edge</em>). Cột chỉ có một số <code>1</code> duy nhất (hoặc số 2) tùy quy ước vòng khuyên (<em>loop</em>), ở đây <strong>cột 1</strong> và <strong>cột 3</strong> đều là <code>[1, 1, 0, 0]ᵀ</code> giống hệt nhau (cùng nối đỉnh <code>A</code> và <code>B</code>) \\(\\implies\\) chắc chắn có cạnh bội \\(\\implies\\) là <strong>multigraph</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cột 1 và cột 3 đều là <kbd class=\"casio-key\">(1, 1, 0, 0)</kbd> \\(\\to\\) hai cạnh song song nối giữa \\(A\\) và \\(B\\) \\(\\implies\\) <strong>G is a multigraph</strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhìn nhanh các cột xem có 2 cột nào y chang nhau không \\(\\to\\) có là khoanh ngay <em>multigraph</em>.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 93,
    "code": "[C4-BAS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học & Cơ số (<em>Number Theory - Representations of Integers</em>)",
    "topic": "Chuyển đổi giữa các hệ cơ số (Cơ số \\(5 \\to \\text{Dec} \\to \\text{Bin}\\))",
    "cheat": "Bấm thẳng trong <kbd class=\"casio-key\">MENU 3</kbd> (Base-N): <kbd class=\"casio-key\">DEC</kbd> \\(\\to\\) nhập <kbd class=\"casio-key\">2×5×5+4 =</kbd> \\(\\to\\) bấm <kbd class=\"casio-key\">BIN</kbd> \\(\\to\\) <kbd class=\"casio-key\">110110</kbd>.",
    "q": "<span class='kw'>Find</span> the <span class='kw'>binary expansion</span> of \\((204)_5\\).",
    "viQ": "<span class='kw'>Tìm</span> <span class='kw'>biểu diễn nhị phân</span> (hệ cơ số 2) của số \\((204)_5\\).",
    "options": {
      "A": "1110100",
      "B": "110110",
      "C": "1101110",
      "D": "11101110",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\((a_2 a_1 a_0)_5 = a_2 \\cdot 5^2 + a_1 \\cdot 5^1 + a_0 \\cdot 5^0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đổi sang hệ 10: \\((204)_5 = 2 \\times 25 + 0 \\times 5 + 4 = 54_{10}\\).</li>\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 3</kbd><strong> Base-N):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">DEC</kbd> (nút \\(x^2\\)), nhập <kbd class=\"casio-key\">2×5×5+4</kbd> <kbd class=\"casio-key\">=</kbd> <em>(ra <strong><kbd class=\"casio-key\">54</kbd></strong>)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Bấm <kbd class=\"casio-key\">BIN</kbd> (nút \\(\\log_{\\square}\\square\\)) \\(\\to\\) hiện <strong><kbd class=\"casio-key\">110110</kbd></strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đếm kỹ số bit <kbd class=\"casio-key\">1</kbd> và <kbd class=\"casio-key\">0</kbd> giữa <kbd class=\"casio-key\">110110</kbd> (B) và <kbd class=\"casio-key\">1101110</kbd> (C).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 94,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh tìm kiếm trong cây BST (<em>Binary Search Tree</em>)",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[CONCH]</strong> lên trục ngang rồi quét từng từ đề cho — từ nào lọt vào khung kẹp thì đếm +1 và kéo tường sát lại gần mốc, ngoài khung thì bỏ qua!<br>1. <code>SHE</code> (S &gt; C) → Tường Phải = <code>SHE</code> (<strong>1</strong>)<br>2. <code>SELLS</code> (S-E &lt; S-H) → lọt trái <code>SHE</code> → Tường Phải = <code>SELLS</code> (<strong>2</strong>)<br>3. <code>SEA</code> (S-E-A &lt; S-E-L) → Tường Phải = <code>SEA</code> (<strong>3</strong>)<br>4. <code>SHELLS</code> (&gt; SEA) → ngoài phải → Bỏ<br>5. <code>BY</code> (B &lt; C) → Tường Trái = <code>BY</code> (<strong>4</strong>)<br>6. <code>THE</code> (&gt; SEA), <code>SEASHORE</code> (&gt; SEA) → ngoài phải → Bỏ<br>\\(\\implies\\) Đếm được <strong>4</strong> từ kẹp tường \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "How many comparisons are needed to search for the word <code>&quot;CONCH&quot;</code> in the <span class='kw'>binary search tree</span> for the list <code>{SHE, SELLS, SEA, SHELLS, BY, THE, SEASHORE}</code>?",
    "viQ": "Cần bao nhiêu phép so sánh để tìm từ <code>&quot;CONCH&quot;</code> trong <span class='kw'>cây tìm kiếm nhị phân</span> (BST) tạo từ danh sách trên?",
    "options": {
      "A": "4",
      "B": "2",
      "C": "1",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>CONCH</code>, Phải nếu &gt; <code>CONCH</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>CONCH</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>CONCH</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>CONCH</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>CONCH</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>CONCH</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>SHE</code></td><td>Lớn hơn (<code>S &gt; C</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>... &lt; [CONCH] &lt; |SHE|</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>SELLS</code></td><td>Lớn hơn (<code>S &gt; C</code>)</td><td>So tường Phải <code>SHE</code>: <code>SELLS &lt; SHE</code> (<code>E &lt; H</code>)</td><td><strong>Kéo tường Phải</strong></td><td><code>... &lt; [CONCH] &lt; |SELLS|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>SEA</code></td><td>Lớn hơn (<code>S &gt; C</code>)</td><td>So tường Phải <code>SELLS</code>: <code>SEA &lt; SELLS</code> (<code>A &lt; L</code>)</td><td><strong>Kéo tường Phải</strong></td><td><code>... &lt; [CONCH] &lt; |SEA|</code></td><td><strong>3</strong></td></tr>\n<tr><td>4</td><td><code>SHELLS</code></td><td>Lớn hơn (<code>S &gt; C</code>)</td><td>So tường Phải <code>SEA</code>: <code>SHELLS &gt; SEA</code> (<code>H &gt; E</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>... &lt; [CONCH] &lt; |SEA|</code></td><td><strong>3</strong></td></tr>\n<tr><td>5</td><td><code>BY</code></td><td>Nhỏ hơn (<code>B &lt; C</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|BY| &lt; [CONCH] &lt; |SEA|</code></td><td><strong>4</strong></td></tr>\n<tr><td>6</td><td><code>THE</code></td><td>Lớn hơn (<code>T &gt; C</code>)</td><td>So tường Phải <code>SEA</code>: <code>THE &gt; SEA</code> (<code>T &gt; S</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|BY| &lt; [CONCH] &lt; |SEA|</code></td><td><strong>4</strong></td></tr>\n<tr><td>7</td><td><code>SEASHORE</code></td><td>Lớn hơn (<code>S &gt; C</code>)</td><td>So tường Phải <code>SEA</code>: <code>SEASHORE &gt; SEA</code> (<code>dài hơn</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|BY| &lt; [CONCH] &lt; |SEA|</code></td><td><strong>4</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">|BY|        [CONCH]   |SEA|       SEASHORE   SELLS   ◀── SHE       SHELLS   THE\nT.Trái(4)   MỐC       T.Phải(3)   Bỏ         Phải(2)     Phải(1)   Bỏ       Bỏ </pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>4</strong> lần lập/kéo tường \\(\\implies\\) <strong>Chọn A. 4</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ tính cả phép so sánh cuối cùng tại nút lá <code>BY</code> trước khi kết luận không tìm thấy!</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 95,
    "code": "[C6-COM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Phép đếm (<em>Counting</em>)",
    "topic": "Đếm số trận đấu vòng tròn 2 lượt (lượt đi – lượt về)",
    "cheat": "2 lượt là chỉnh hợp \\(P(n, 2) = n(n-1) = 20 \\times 19 = 380\\).",
    "q": "A soccer <span class='kw'>tournament</span> has 20 teams. Each team plays each other twice (first leg and second leg). How many games are there in the tournament?",
    "viQ": "Một <span class='kw'>giải bóng đá</span> có 20 đội. Mỗi đội đá với mỗi đội khác 2 lần (lượt đi và lượt về). Có tổng cộng bao nhiêu trận?",
    "options": {
      "A": "40",
      "B": "400",
      "C": "380",
      "D": "190",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>1 lượt (đá 1 lần): \\(\\binom{n}{2} = \\frac{n(n-1)}{2}\\).</li>\n<li>2 lượt (đi và về): \\(2 \\times \\binom{n}{2} = n(n-1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong> Bấm <kbd class=\"casio-key\">20</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">×</kbd> <em>(dấu <strong><code>P</code></strong>)</em> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><kbd class=\"casio-key\">380</kbd></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Bẫy D (<kbd class=\"casio-key\">190</kbd>): quên nhân 2 (mới tính 1 lượt).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 96,
    "code": "[C11-PRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Chọn từ mã hợp lệ trong bộ mã tiền tố (<em>Prefix Code</em>)",
    "cheat": "Từ mã mới không được làm đầu của mã cũ, và mã cũ không được làm đầu của từ mã mới.",
    "q": "To encode a message consisting of only the letters <code>{a, b, i, n, s, t}</code>, we want to use the following <span class='kw'>prefix coding</span> scheme: <code>a: 10, b: 01, i: 001, n: 110, s: 1111, t: (to be determined)</code>. Which of the following <span class='kw'>bit string</span> could be used to encode the letter <code>t</code>?",
    "viQ": "Cho bộ <span class='kw'>mã tiền tố</span> trên, <span class='kw'>chuỗi bit</span> nào sau đây có thể dùng để mã hóa chữ <code>t</code>?",
    "options": {
      "A": "0001",
      "B": "111",
      "C": "100",
      "D": "None of the other choices is correct",
      "E": "1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong <em>prefix code</em>, không có từ mã nào là phần mở đầu (<em>prefix</em>) của một từ mã khác.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Loại B (<kbd class=\"casio-key\">111</kbd>): là phần đầu của <code>s: 1111</code>.</li>\n<li>Loại C (<kbd class=\"casio-key\">100</kbd>): bắt đầu bằng <code>a: 10</code>.</li>\n<li>Loại E (<kbd class=\"casio-key\">1</kbd>): là phần đầu của <code>a: 10</code>, <code>n: 110</code>, <code>s: 1111</code>.</li>\n<li>Chọn <strong>A (</strong><kbd class=\"casio-key\">0001</kbd><strong>)</strong>: không trùng đầu với bất kỳ mã nào \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ kiểm tra <strong>cả 2 chiều</strong> (mã mới làm đầu mã cũ VÀ mã cũ làm đầu mã mới).</li>\n</ul>",
    "samePatternIds": [
      31,
      62
    ]
  },
  {
    "id": 97,
    "code": "[C10-BIP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện đồ thị đẳng cấu với đồ thị hai phía đầy đủ \\(K_{2,3}\\)",
    "cheat": "\\(K_{2,3}\\) có đúng 2 đỉnh bậc 3, 3 đỉnh bậc 2, và <strong>KHÔNG có tam giác (</strong>\\(C_3\\)<strong>)</strong>. Hình X chuẩn \\(K_{2,3}\\), hình Y có tam giác \\(\\implies\\) Chọn <strong>X</strong>.",
    "q": "Which graphs are <span class='kw'>isomorphic</span> to \\(K_{2,3}\\)?<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 380 185\" class=\"q-svg\" aria-label=\"Graphs X (K2,3 diamond) and Y\">\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"90,22 152,85 90,148 28,85\"/>\n    <line x1=\"28\" y1=\"85\" x2=\"152\" y2=\"85\"/>\n    <line x1=\"220\" y1=\"24\" x2=\"350\" y2=\"24\"/><line x1=\"252\" y1=\"148\" x2=\"318\" y2=\"148\"/>\n    <line x1=\"220\" y1=\"24\" x2=\"318\" y2=\"148\"/><line x1=\"350\" y1=\"24\" x2=\"252\" y2=\"148\"/>\n    <line x1=\"285\" y1=\"24\" x2=\"252\" y2=\"148\"/><line x1=\"285\" y1=\"24\" x2=\"318\" y2=\"148\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"90\" cy=\"22\" r=\"3.5\"/><circle cx=\"28\" cy=\"85\" r=\"3.5\"/><circle cx=\"90\" cy=\"85\" r=\"3.5\"/>\n    <circle cx=\"152\" cy=\"85\" r=\"3.5\"/><circle cx=\"90\" cy=\"148\" r=\"3.5\"/>\n    <circle cx=\"220\" cy=\"24\" r=\"3.5\"/><circle cx=\"285\" cy=\"24\" r=\"3.5\"/><circle cx=\"350\" cy=\"24\" r=\"3.5\"/>\n    <circle cx=\"252\" cy=\"148\" r=\"3.5\"/><circle cx=\"318\" cy=\"148\" r=\"3.5\"/>\n  </g>\n  <g font-size=\"16\" font-style=\"italic\" font-family=\"serif\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"90\" y=\"174\">X</text><text x=\"285\" y=\"174\">Y</text>\n  </g>\n</svg></div>",
    "viQ": "<span class='kw'>Đồ thị</span> nào <span class='kw'>đẳng cấu</span> với \\(K_{2,3}\\)?",
    "options": {
      "A": "X and Y",
      "B": "Y",
      "C": "X",
      "D": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(K_{2,3}\\) là đồ thị hai phía đầy đủ gồm tập 2 đỉnh (mỗi đỉnh bậc 3) nối hết sang tập 3 đỉnh (mỗi đỉnh bậc 2), tổng cộng \\(2 \\times 3 = 6\\) cạnh và <strong>không chứa chu trình lẻ (như tam giác)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Hình X:</strong> Đỉnh Trái và Phải đều có bậc 3, chỉ nối với 3 đỉnh (Trên, Giữa, Dưới — mỗi đỉnh bậc 2). Không có cạnh ngang \\(\\to\\) chuẩn \\(K_{2,3}\\)!</li>\n<li><strong>Hình Y:</strong> Có cạnh nối trực tiếp giữa các đỉnh hàng trên và giữa 2 đỉnh hàng dưới \\(\\to\\) tạo ra chu trình tam giác \\(\\to\\) loại Y.</li>\n<li>Vậy chỉ có <strong>X</strong> thỏa mãn \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng bị đánh lừa bởi dáng vẽ chia 2 hàng của hình Y! Phải kiểm tra cạnh nối giữa các đỉnh cùng hàng xem có tạo tam giác không.</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 98,
    "code": "[C5-VAL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp & Đệ quy (<em>Induction and Recursion</em>)",
    "topic": "Tính giá trị hệ thức truy hồi",
    "cheat": "Bấm Casio dùng phím <kbd class=\"casio-key\">Ans</kbd>: gõ <kbd class=\"casio-key\">2 =</kbd>, rồi gõ <code>Ans² + 2Ans - 3</code> bấm <kbd class=\"casio-key\">=</kbd> đúng 3 lần.",
    "q": "Suppose that \\(f\\) is defined recursively by \\(f(0) = 2\\) and \\(f(n + 1) = f(n)^2 + 2f(n) - 3\\) for \\(n \\ge 0\\). <span class='kw'>Find</span> \\(f(3)\\).",
    "viQ": "Cho \\(f(0) = 2\\) và \\(f(n+1) = f(n)^2 + 2f(n) - 3\\). <span class='kw'>Tìm</span> \\(f(3)\\).",
    "options": {
      "A": "32",
      "B": "None of the other choices is correct",
      "C": "93",
      "D": "15",
      "E": "1085"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tuần tự \\(f(0) \\to f(1) \\to f(2) \\to f(3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (</strong><kbd class=\"casio-key\">MENU 1</kbd><strong>):</strong></li>\n<li class=\"sub-li\"><strong>1.</strong> Bấm <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> <em>(lưu </em>\\(f(0) = 2\\)<em> vào <strong><kbd class=\"casio-key\">Ans</kbd></strong>)</em>.</li>\n<li class=\"sub-li\"><strong>2.</strong> Nhập <kbd class=\"casio-key\">Ans</kbd> <code>x²</code> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">Ans</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">3</kbd>:</li>\n<li class=\"sub-li\">Bấm <kbd class=\"casio-key\">=</kbd> lần 1 \\(\\to f(1) = 5\\).</li>\n<li class=\"sub-li\">Bấm <kbd class=\"casio-key\">=</kbd> lần 2 \\(\\to f(2) = 32\\).</li>\n<li class=\"sub-li\">Bấm <kbd class=\"casio-key\">=</kbd> lần 3 \\(\\to f(3) = \\mathbf{1085}\\) \\(\\implies\\) <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ đếm đúng số lần bấm <kbd class=\"casio-key\">=</kbd> từ \\(f(0)\\) đến \\(f(3)\\) là <strong>3 lần</strong> (nhiều bạn dừng ở lần 2 ra 32 khoanh nhầm A).</li>\n</ul>",
    "samePatternIds": [
      30,
      66,
      86
    ]
  },
  {
    "id": 99,
    "code": "[C2-BIT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Tập hợp & Ánh xạ (<em>Basic Structures: Sets, Functions</em>)",
    "topic": "Biểu diễn tập con bằng chuỗi bit (<em>Bit String</em>)",
    "cheat": "Kẻ 10 ô từ 1 đến 10: có mặt ghi <kbd class=\"casio-key\">1</kbd>, vắng mặt ghi <kbd class=\"casio-key\">0</kbd>. Nhìn 2 số đầu <kbd class=\"casio-key\">1, 2</kbd> có mặt \\(\\to\\) chuỗi bắt đầu bằng <kbd class=\"casio-key\">11...</kbd> \\(\\to\\) Chọn ngay A!",
    "q": "Given the <span class='kw'>universal set</span> \\(U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}\\). Represent the <span class='kw'>subset</span> \\(\\{1, 2, 5, 7, 8, 10\\}\\) by a <span class='kw'>bit string</span> whose \\(i\\)-th bit is 1 if \\(i\\) belongs to that subset, and is 0 otherwise. What is that bit string?",
    "viQ": "Cho <span class='kw'>tập vũ trụ</span> \\(U = \\{1..10\\}\\). Biểu diễn <span class='kw'>tập con</span> \\(\\{1, 2, 5, 7, 8, 10\\}\\) bằng <span class='kw'>chuỗi bit</span> (bit thứ \\(i\\) là 1 nếu \\(i\\) thuộc tập con, ngược lại là 0).",
    "options": {
      "A": "1100101101",
      "B": "0011010010",
      "C": "0110100110",
      "D": "1001011001",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi vị trí \\(i \\in \\{1..10\\}\\) tương ứng với 1 bit: thuộc tập con \\(\\to 1\\), không thuộc \\(\\to 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Điền từng vị trí \\(1 \\to 10\\): <kbd class=\"casio-key\">1(1), 2(1), 3(0), 4(0), 5(1), 6(0), 7(1), 8(1), 9(0), 10(1)</kbd>.</li>\n<li>Ghép lại: <strong><kbd class=\"casio-key\">1100101101</kbd></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Bẫy B (<kbd class=\"casio-key\">0011010010</kbd>) là phần bù (đảo ngược bit <kbd class=\"casio-key\">0</kbd> và <kbd class=\"casio-key\">1</kbd>).</li>\n</ul>",
    "samePatternIds": []
  },
  {
    "id": 100,
    "code": "[C11-FOR-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Số cạnh của cây có \\(v\\) đỉnh",
    "cheat": "Mọi cây \\(v\\) đỉnh luôn có đúng \\(e = v - 1 = 10000 - 1 = 9999\\) cạnh!",
    "q": "How many <span class='kw'>edges</span> in a <span class='kw'>tree</span> of 10000 <span class='kw'>vertices</span>?",
    "viQ": "Một <span class='kw'>cây</span> có 10.000 <span class='kw'>đỉnh</span> thì có bao nhiêu <span class='kw'>cạnh</span>?",
    "options": {
      "A": "10002",
      "B": "10001",
      "C": "9999",
      "D": "10000",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý cơ bản của cây: Một cây có \\(v\\) đỉnh luôn có đúng \\(e = v - 1\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số cạnh: \\(10000 - 1 = \\mathbf{9999}\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng nhầm với công thức số đỉnh tối đa hay rừng nhiều cây. Cây đơn liên thông luôn là \\(v - 1\\).</li>\n</ul>",
    "samePatternIds": []
  }
];
