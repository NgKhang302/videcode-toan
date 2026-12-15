window.DE5_QUESTIONS = [
  {
    "id": 401,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài 3 từ ma trận kề \\(A\\).",
    "cheat": "Nhân hàng <code>B</code> với ma trận \\(A\\) 2 lần:<br>• Hàng <code>B</code> của \\(A\\): <code>[2, 0, 2]</code><br>• Hàng <code>B</code> của \\(A^2\\): <code>[2, 0, 2] · A = [2, 8, 4]</code><br>• Ô <code>(B, C)</code> của \\(A^3\\): lấy hàng <code>B</code> của \\(A^2\\) nhân cột <code>C</code> của \\(A\\) (<code>[0, 2, 2]</code>): \\(2(0) + 8(2) + 4(2) = 16 + 8 = \\mathbf{24}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(G\\) be an undirected graph with 3 vertices \\(A, B, C\\). Assume that the <span class='kw' data-k='1'>adjacency matrix</span> of \\(G\\) (in that order of vertices) is</p><p>\\[\\begin{bmatrix} 1 & 2 & 0 \\\\ 2 & 0 & 2 \\\\ 0 & 2 & 2 \\end{bmatrix}\\]</p><p>How many <span class='kw' data-k='2'>paths of length 3</span> from \\(B\\) to \\(C\\)?</p>",
    "viQ": "<p>Cho đồ thị vô hướng \\(G\\) gồm 3 đỉnh \\(A, B, C\\) với <span class='kw' data-k='1'>ma trận kề</span> như trên. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 3</span> từ \\(B\\) đến \\(C\\)?</p>",
    "options": {
      "A": "4",
      "B": "None of the other choices is correct",
      "C": "16",
      "D": "24",
      "E": "12"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số đường đi (<em>walks</em>) độ dài \\(k\\) từ đỉnh \\(u\\) đến đỉnh \\(v\\) chính là phần tử \\((A^k)_{uv}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hàng \\(B\\) của \\(A\\) là \\([2, 0, 2]\\).</li>\n<li>Hàng \\(B\\) của \\(A^2\\): \\([2, 0, 2] \\cdot A = [2\\cdot 1, 2\\cdot 2 + 2\\cdot 2, 2\\cdot 2] = [2, 8, 4]\\).</li>\n<li>Phần tử \\((B, C)\\) của \\(A^3\\): \\([2, 8, 4] \\cdot [0, 2, 2]^T = 0 + 16 + 8 = 24\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo không cần nhân cả ma trận 3×3:</strong> Chỉ cần nhân đúng 1 hàng xuất phát (<code>B</code>) và 1 cột đích (<code>C</code>) ở bước cuối!</li>\n</ul>"
  },
  {
    "id": 402,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số hàm số giữa hai tập hợp có phần tử trùng lặp.",
    "cheat": "Soi kỹ số phần tử phân biệt (tập hợp không tính phần tử lặp!):<br>• \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\} \\implies |X| = \\mathbf{3}\\).<br>• \\(Y = \\{y, \\{z, z\\}, y\\} = \\{y, \\{z\\}\\} \\implies |Y| = \\mathbf{2}\\) (<code>y</code> bị lặp 2 lần!).<br>Số hàm từ \\(Y \\to X\\) = \\(|X|^{|Y|} = 3^2 = \\mathbf{9}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\}\\), \\(Y = \\{y, \\{z, z\\}, y\\}\\).</p><p>How many <span class='kw' data-k='1'>functions</span> are there <span class='kw' data-k='2'>from \\(Y\\) to \\(X\\)</span>?</p>",
    "viQ": "<p>Cho \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\}\\), \\(Y = \\{y, \\{z, z\\}, y\\}\\). Có bao nhiêu <span class='kw' data-k='1'>hàm số</span> <span class='kw' data-k='2'>từ \\(Y\\) vào \\(X\\)</span>?</p>",
    "options": {
      "A": "12",
      "B": "9",
      "C": "None of the other choices is correct",
      "D": "8",
      "E": "16"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số hàm từ tập \\(Y\\) vào tập \\(X\\) bằng \\(|X|^{|Y|}\\).</li>\n<li>Tập hợp loại bỏ các phần tử trùng lặp nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|X| = 3\\) (gồm \\(\\emptyset\\), \\(\\{\\emptyset\\}\\), \\(\\{a, c\\}\\)).</li>\n<li>\\(Y = \\{y, \\{z\\}\\} \\implies |Y| = 2\\) (vì <code>y</code> xuất hiện 2 lần).</li>\n<li>Số hàm: \\(3^2 = 9\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm <code>|Y| = 3</code> rồi tính \\(3^3 = 27\\) hoặc nhầm chiều \\(2^3 = 8\\):</strong> Chú ý cả phần tử lặp <code>y</code> trong \\(Y\\) lẫn chiều hàm <em>from Y to X</em>!</li>\n</ul>"
  },
  {
    "id": 403,
    "code": "[C1-TRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu điều kiện tiếng Anh với từ nối <em>when</em>.",
    "cheat": "Cấu trúc <em>\"A when B\"</em> nghĩa là <em>\"If B then A\"</em> (\\(B \\to A\\))! Ở đây \\(B = r\\) (have 10000 dollars), \\(A = p \\land q\\) (go to Spain and Italy) \\(\\implies\\) <strong><code>r → (p ∧ q)</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(p, q\\) and \\(r\\) be the propositions<br>\\(p =\\) \"I will go to Spain\",<br>\\(q =\\) \"I will go to Italy\", and<br>\\(r =\\) \"I have 10000 dollars\".</p><p><span class='kw' data-k='1'>Translate</span> the following sentence into <span class='kw' data-k='2'>logical expression</span>.<br><em>\"I will go to Spain and Italy when I have 10000 dollars\".</em></p><p>• (i) \\((p \\lor q) \\to r\\)<br>• (ii) \\((p \\land q) \\to r\\)<br>• (iii) \\(r \\to (p \\lor q)\\)<br>• (iv) \\(r \\to (p \\land q)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Tôi sẽ đi Tây Ban Nha và Ý khi tôi có 10000 đô\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\"Q when P\" đồng nghĩa với \"If P, then Q\", viết thành \\(P \\to Q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Điều kiện (sau chữ <em>when</em>) là \\(r\\).</li>\n<li>Kết quả là \"Spain and Italy\" \\(\\to (p \\land q)\\).</li>\n<li>Suy ra \\(r \\to (p \\land q)\\), khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dịch xuôi từ trái sang phải thành <code>(p ∧ q) → r</code> (ii):</strong> Khi gặp từ <em>when / if / whenever</em> ở giữa câu, vế đứng sau nó mới là giả thiết!</li>\n</ul>"
  },
  {
    "id": 404,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra của thuật toán đệ quy phép cộng.",
    "cheat": "Base case <code>P(a, 1) = 1</code>! Cộng thêm <code>a = 3</code> đúng 4 lần (từ <code>n=2</code> đến <code>5</code>):<br>\\(P(3, 5) = 1 + 4 \\times 3 = \\mathbf{13}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>recursive algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure P(a: real number, n: positive integer)\nif n = 1 then\n    return 1\nelse\n    return a + P(a, n-1)</pre>\n<p>Find <span class='kw' data-k='2'>output</span> if \\(a = 3, n = 5\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán đệ quy</span> trên. Tìm <span class='kw' data-k='2'>đầu ra</span> khi \\(a = 3, n = 5\\).</p>",
    "options": {
      "A": "13",
      "B": "15",
      "C": "125",
      "D": "243",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo dõi điều kiện dừng \\(P(a, 1) = 1\\) và công thức \\(P(a, n) = a + P(a, n-1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(P(3, 1) = 1\\).</li>\n<li>\\(P(3, 2) = 4,\\; P(3, 3) = 7,\\; P(3, 4) = 10,\\; P(3, 5) = 13\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(3 \\times 5 = 15\\) (B):</strong> Tại \\(n = 1\\) hàm trả về <code>1</code> chứ không phải trả về <code>a = 3</code>!</li>\n</ul>"
  },
  {
    "id": 405,
    "code": "[C2-FUN-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tìm hàm hợp (<em>Composite Function</em>) \\((f \\circ g)(x)\\).",
    "cheat": "\\((f \\circ g)(x) = f(g(x)) = f(x^2) = \\mathbf{2x^2}\\) \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>composite function</span> \\((f \\circ g)(x) = f(g(x))\\) given that \\(f(x) = 2x\\) and \\(g(x) = x^2\\).</p><p>(i) \\(2x^2\\)<br>(ii) \\(x^2\\)<br>(iii) \\(4x^2\\)<br>(iv) \\(3x^2\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>hàm hợp</span> \\((f \\circ g)(x) = f(g(x))\\) biết \\(f(x) = 2x\\) và \\(g(x) = x^2\\).</p>",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(i)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay toàn bộ biến \\(x\\) trong biểu thức của \\(f(x)\\) bằng \\(g(x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(g(x)) = f(x^2) = 2(x^2) = 2x^2\\), khớp <strong>(i)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(g(f(x)) = (2x)^2 = 4x^2\\) (iii):</strong> Đọc kỹ thứ tự \\(f(g(x))\\)!</li>\n</ul>"
  },
  {
    "id": 406,
    "code": "[C4-GCD-03]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm bội chung nhỏ nhất (<em>Least Common Multiple</em>) từ phân tích thừa số.",
    "cheat": "LCM lấy <strong>tất cả</strong> thừa số với số mũ <strong>lớn nhất</strong>: <code>2⁷ · 5² · 9² · 11² · 13³ · 17²</code> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>least common multiple</span> of \\(11 \\cdot 13^3 \\cdot 17^2\\) and \\(2^7 \\cdot 5^2 \\cdot 9^2 \\cdot 11^2\\)?</p><p>(i) \\(2^7 \\cdot 5^2 \\cdot 9^2 \\cdot 11^2 \\cdot 13^3 \\cdot 17^2\\)<br>(ii) \\(2^7 \\cdot 5^3 \\cdot 9^2 \\cdot 11^2 \\cdot 13^3 \\cdot 17^2\\)<br>(iii) \\(11\\)<br>(iv) \\(11^2\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Bội chung nhỏ nhất</span> của \\(11 \\cdot 13^3 \\cdot 17^2\\) và \\(2^7 \\cdot 5^2 \\cdot 9^2 \\cdot 11^2\\) là gì?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(iv)",
      "D": "(ii)",
      "E": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>BCNN lấy tích mọi cơ số xuất hiện ở hai số với số mũ lớn nhất tương ứng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lấy số mũ lớn nhất của từng cơ số \\(2, 5, 9, 11, 13, 17\\): \\(2^7 \\cdot 5^2 \\cdot 9^2 \\cdot 11^2 \\cdot 13^3 \\cdot 17^2\\).</li>\n<li>Khớp <strong>(i)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm số mũ \\(5^3\\) ở (ii) hoặc nhầm sang GCD (iii):</strong> Số thứ hai có \\(5^2\\), không phải \\(5^3\\).</li>\n</ul>"
  },
  {
    "id": 407,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra của thuật toán đệ quy với \\(f(1) = 4\\).",
    "cheat": "Base case <code>f(1) = 4</code>! Nhân dồn tới 5: \\(f(5) = 4 \\times 2 \\times 3 \\times 4 \\times 5 = 4 \\times 120 = \\mathbf{480}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>recursive algorithm</span> if input \\(n = 5\\).</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure TT(n: integer);\nIf n=1 then f(1):=4\nelse f(n):=f(n-1)*n;</pre>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>đầu ra</span> của <span class='kw' data-k='2'>thuật toán đệ quy</span> nếu đầu vào \\(n = 5\\).</p>",
    "options": {
      "A": "120",
      "B": "240",
      "C": "360",
      "D": "480",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với \\(f(1) = 4\\) và \\(f(n) = f(n-1) \\cdot n\\), ta có \\(f(n) = 4 \\cdot n!\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(5) = 4 \\times 5! = 4 \\times 120 = 480\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân hệ số 4 ở <code>f(1):=4</code>:</strong> Tính vội \\(5! = 120\\) là chọn nhầm A.</li>\n</ul>"
  },
  {
    "id": 408,
    "code": "[C3-CMP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm đánh giá Big-O tốt nhất cho tổ hợp các hàm.",
    "cheat": "Thay trực tiếp bậc tăng trưởng:<br>• \\((f(n))^3 = O((\\log n)^3)\\)<br>• \\((g(n) + 2) \\cdot h(n) = O(1) \\cdot O(n) = \\mathbf{O(n)}\\)<br>Vì \\(n\\) lớn hơn hẳn \\((\\log n)^3\\) nên tổng là <strong><code>O(n)</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Suppose that \\(f(n)\\) is \\(O(\\log n)\\), \\(g(n)\\) is \\(O(1)\\) and \\(h(n)\\) is \\(O(n)\\). Find the <span class='kw' data-k='1'>best big-O estimate</span> of</p><p>\\((f(n))^3 + (g(n) + 2) * h(n)\\)</p><p>(i) \\(O(\\log n)\\)<br>(ii) \\(O(n)\\)<br>(iii) \\(O(n\\log n)\\)<br>(iv) \\(O(n^2)\\)<br>(v) \\(O(n^2\\log n)\\)</p>",
    "viQ": "<p>Giả sử \\(f(n) = O(\\log n)\\), \\(g(n) = O(1)\\), \\(h(n) = O(n)\\). Tìm <span class='kw' data-k='1'>đánh giá Big-O tốt nhất</span> của \\((f(n))^3 + (g(n) + 2) * h(n)\\).</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy tắc cộng Big-O: lấy bậc lớn hơn giữa hai số hạng.</li>\n<li>\\((\\log n)^k = o(n^\\varepsilon)\\) với mọi \\(k, \\varepsilon > 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((f(n))^3 = O((\\log n)^3)\\).</li>\n<li>\\((g(n) + 2) \\cdot h(n) = O(1) \\cdot O(n) = O(n)\\).</li>\n<li>Tổng = \\(O(\\max((\\log n)^3, n)) = O(n)\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhân hai số hạng lại thành \\(O(n\\log n)\\) (iii):</strong> Giữa \\((f(n))^3\\) và \\((g(n)+2)h(n)\\) là dấu <strong>cộng</strong>, không phải dấu nhân!</li>\n</ul>"
  },
  {
    "id": 409,
    "code": "[C10-PAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đọc ma trận liên thuộc (<em>Incidence Matrix</em>) và đếm đường đi độ dài 2.",
    "cheat": "Mỗi cột là 1 cạnh nối 2 đỉnh có số <code>1</code>:<br>• 3 cột đầu đều nối <code>A</code> và <code>B</code> (có <strong>3 cạnh song song</strong> giữa <code>A</code> và <code>B</code>).<br>• Cột 4 nối <code>A</code> và <code>C</code> (có <strong>1 cạnh</strong> giữa <code>A</code> và <code>C</code>).<br>Đường đi độ dài 2 từ <code>B</code> đến <code>C</code> bắt buộc qua <code>A</code> (<code>B → A → C</code>): \\(3 \\times 1 = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(G\\) be an undirected graph with 3 vertices \\(A, B, C\\) and the <span class='kw' data-k='1'>incident matrix</span> (in that order of vertices)</p><p>\\[\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}\\]</p><p>How many <span class='kw' data-k='2'>paths of length 2</span> from \\(B\\) to \\(C\\)?</p>",
    "viQ": "<p>Cho đồ thị vô hướng \\(G\\) có 3 đỉnh \\(A, B, C\\) và <span class='kw' data-k='1'>ma trận liên thuộc</span> như trên. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 2</span> từ \\(B\\) đến \\(C\\)?</p>",
    "options": {
      "A": "3",
      "B": "2",
      "C": "1",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong ma trận liên thuộc (đỉnh \\(\\times\\) cạnh), mỗi cột có đúng hai số <code>1</code> biểu diễn một cạnh nối hai đỉnh đó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cột 1, 2, 3: 3 cạnh song song nối <code>A</code> và <code>B</code>.</li>\n<li>Cột 4: 1 cạnh nối <code>A</code> và <code>C</code>.</li>\n<li>Đường đi độ dài 2 từ <code>B</code> sang <code>C</code> phải đi <code>B → A → C</code>: có \\(3 \\times 1 = 3\\) đường đi. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang ma trận kề:</strong> Ma trận này là 3×4 (<em>incident matrix</em>), không phải ma trận vuông 3×3!</li>\n</ul>"
  },
  {
    "id": 410,
    "code": "[C4-PRI-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Phân tích thừa số nguyên tố và tính tổng các số mũ.",
    "cheat": "Tách nhanh \\(326700000 = 3267 \\times 10^5\\):<br>• \\(10^5 = 2^5 \\cdot 5^5\\)<br>• \\(3267 = 27 \\times 121 = 3^3 \\cdot 11^2\\)<br>Tổng các số mũ: \\(5 + 5 + 3 + 2 = \\mathbf{15}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>The number \\(n = 326700000\\) can be written uniquely as a <span class='kw' data-k='1'>product of powers of distinct primes</span>, \\(n = a^x \\cdot b^y \\cdot c^z \\cdot d^t\\), where \\(a, b, c, d\\) are primes.</p><p>Find <span class='kw' data-k='2'>\\(x + y + z + t\\)</span>.</p>",
    "viQ": "<p>Số \\(n = 326700000\\) phân tích duy nhất thành <span class='kw' data-k='1'>tích các lũy thừa số nguyên tố</span> \\(n = a^x \\cdot b^y \\cdot c^z \\cdot d^t\\). Tìm <span class='kw' data-k='2'>\\(x + y + z + t\\)</span>.</p>",
    "options": {
      "A": "15",
      "B": "13",
      "C": "17",
      "D": "11"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tách phần \\(10^k = 2^k \\cdot 5^k\\) trước rồi phân tích phần số còn lại.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(326700000 = 3267 \\times 10^5 = 3267 \\times 2^5 \\times 5^5\\).</li>\n<li>\\(3267 = 3 \\times 1089 = 3 \\times 9 \\times 121 = 3^3 \\times 11^2\\).</li>\n<li>Tổng số mũ: \\(5 + 5 + 3 + 2 = 15\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo Casio:</strong> Nhập <code>326700000 =</code> rồi bấm <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">FACT</kbd> là ra ngay \\(2^5 \\times 3^3 \\times 5^5 \\times 11^2\\)!</li>\n</ul>"
  },
  {
    "id": 411,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Nhận diện các quy tắc suy diễn trong lập luận.",
    "cheat": "• \"If snowing → not go out\" + \"go out\" \\(\\implies\\) \"not snowing\": <strong>Modus tollens</strong>.<br>• \"cold OR snowing\" + \"not snowing\" \\(\\implies\\) \"cold\": <strong>Disjunctive syllogism</strong>.<br><strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>rules of inference</span> are used in the following <span class='kw' data-k='2'>argument</span>?</p><p><em>\"It is cold or snowing today. If it is snowing today, I will not go out. I go out today. Therefore, it is cold but not snowing today.\"</em></p>",
    "viQ": "<p>Những <span class='kw' data-k='1'>quy tắc suy diễn</span> nào được dùng trong <span class='kw' data-k='2'>lập luận</span> trên?</p>",
    "options": {
      "A": "Modus tollens and disjunctive syllogism",
      "B": "Modus ponens and disjunctive syllogism",
      "C": "Modus tollens and hypothetical syllogism",
      "D": "Simplification and hypothetical syllogism"
    },
    "viOptions": {
      "A": "Modus tollens và tam đoạn luận tuyển (disjunctive syllogism)",
      "B": "Modus ponens và tam đoạn luận tuyển",
      "C": "Modus tollens và tam đoạn luận giả định",
      "D": "Đơn giản hóa và tam đoạn luận giả định"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Modus tollens:</strong> \\(S \\to \\neg G\\) và \\(G \\implies \\neg S\\).</li>\n<li><strong>Disjunctive syllogism:</strong> \\(C \\lor S\\) và \\(\\neg S \\implies C\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ \"nếu có tuyết thì không ra ngoài\" và \"hôm nay tôi ra ngoài\", dùng <em>Modus tollens</em> suy ra \"không có tuyết\".</li>\n<li>Từ \"lạnh hoặc có tuyết\" và \"không có tuyết\", dùng <em>Disjunctive syllogism</em> suy ra \"trời lạnh\". <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Modus tollens với Modus ponens (B):</strong> Phủ định vế sau (ra ngoài) để suy ra phủ định vế trước (không tuyết) là <em>Modus tollens</em>!</li>\n</ul>"
  },
  {
    "id": 412,
    "code": "[C2-SET-05]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm tập lũy thừa (<em>Power Set</em>) của \\(A = \\{\\emptyset, a\\}\\).",
    "cheat": "\\(A = \\{\\emptyset, a\\}\\) có <strong>2</strong> phần tử \\(\\implies P(A)\\) có \\(2^2 = \\mathbf{4}\\) tập con: <code>∅</code>, <code>{∅}</code>, <code>{a}</code>, <code>{a, ∅}</code> \\(\\implies\\) khớp <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which of the following sets is the <span class='kw' data-k='1'>power set</span> of \\(A = \\{\\emptyset, a\\}\\)?</p><p>(i) \\(\\{\\emptyset, \\{a\\}, \\{\\emptyset, a\\}\\}\\)<br>(ii) \\(\\{\\emptyset, \\{a\\}, \\{\\emptyset\\}, \\{a, \\emptyset\\}\\}\\)<br>(iii) \\(\\{\\emptyset, \\{a\\}, \\{\\emptyset\\}, \\{a, \\{\\emptyset\\}\\}\\}\\)<br>(iv) \\(\\{\\emptyset, \\{a, \\emptyset\\}\\}\\)</p>",
    "viQ": "<p>Tập nào sau đây là <span class='kw' data-k='1'>tập lũy thừa</span> của \\(A = \\{\\emptyset, a\\}\\)?</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tập lũy thừa \\(P(A)\\) chứa tất cả các tập con của \\(A\\) (luôn gồm tập rỗng \\(\\emptyset\\) và chính \\(A\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A\\) có 2 phần tử là \\(\\emptyset\\) và \\(a\\).</li>\n<li>4 tập con là: \\(\\emptyset\\), \\(\\{\\emptyset\\}\\), \\(\\{a\\}\\), \\(\\{a, \\emptyset\\}\\), khớp <strong>(ii)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(\\emptyset\\) với \\(\\{\\emptyset\\}\\):</strong> (i) thiếu tập con \\(\\{\\emptyset\\}\\) (chỉ có 3 phần tử); (iii) ghi nhầm phần tử cuối thành \\(\\{a, \\{\\emptyset\\}\\}\\).</li>\n</ul>"
  },
  {
    "id": 413,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm đệ quy chia 2.",
    "cheat": "Thế từng bước nhân 3 cộng 1:<br>\\(f(1) = 1 \\to f(2) = 4 \\to f(4) = 13 \\to f(8) = 40 \\to f(16) = 121 \\to f(32) = 3(121) + 1 = \\mathbf{364}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given <span class='kw' data-k='1'>\\(f(n) = 3f(n/2) + 1\\)</span>, \\(f(1) = 1\\). <span class='kw' data-k='2'>Find</span> \\(f(32)\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(f(n) = 3f(n/2) + 1\\)</span>, \\(f(1) = 1\\). <span class='kw' data-k='2'>Tìm</span> \\(f(32)\\).</p>",
    "options": {
      "A": "364",
      "B": "278",
      "C": "156",
      "D": "428"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng công thức \\(f(2k) = 3f(k) + 1\\) năm lần liên tiếp từ \\(1 \\to 2 \\to 4 \\to 8 \\to 16 \\to 32\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(2) = 4,\\; f(4) = 13,\\; f(8) = 40,\\; f(16) = 121,\\; f(32) = 364\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo tổng quát:</strong> \\(f(2^k) = 1 + 3 + 3^2 + \\dots + 3^k = \\frac{3^{k+1} - 1}{2}\\). Với \\(32 = 2^5\\): \\(\\frac{3^6 - 1}{2} = \\frac{729 - 1}{2} = 364\\)!</li>\n</ul>"
  },
  {
    "id": 414,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số đơn ánh (<em>One-to-One Functions</em>) từ tập 5 phần tử vào tập 10 phần tử.",
    "cheat": "Số đơn ánh từ tập \\(m\\) phần tử vào tập \\(n\\) phần tử là chỉnh hợp \\(P(n, m)\\):<br>\\(P(10, 5) = 10 \\times 9 \\times 8 \\times 7 \\times 6 = \\mathbf{30240}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>one-to-one functions</span> are there from a set with <span class='kw' data-k='2'>5 elements</span> to another set with <span class='kw' data-k='3'>10 elements</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm đơn ánh</span> từ tập có <span class='kw' data-k='2'>5 phần tử</span> vào tập có <span class='kw' data-k='3'>10 phần tử</span>?</p>",
    "options": {
      "A": "0",
      "B": "30240",
      "C": "100000",
      "D": "50",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Để đơn ánh, 5 phần tử nguồn phải chọn 5 ảnh <strong>khác nhau</strong> trong 10 phần tử đích (có thứ tự): \\(P(10, 5) = \\frac{10!}{5!}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(10 \\times 9 \\times 8 \\times 7 \\times 6 = 30240\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính tổng số hàm (\\(10^5 = 100000\\), chọn C):</strong> Đề hỏi <em>one-to-one functions</em> (đơn ánh), không phải hàm tùy ý!</li>\n</ul>"
  },
  {
    "id": 415,
    "code": "[C5-SEQ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Sequences</em>)",
    "topic": "Tính tổng chuỗi số \\(\\sum_{i=1}^{97} i(i+3)\\).",
    "cheat": "Dùng mẹo chữ số tận cùng hoặc công thức:<br>\\(\\sum_{i=1}^n (i^2 + 3i) = \\frac{n(n+1)(2n+1)}{6} + 3\\frac{n(n+1)}{2}\\).<br>Với \\(n = 97\\): \\(97 \\times 49 \\times (65 + 3) = 4753 \\times 68 = \\mathbf{323204}\\) (tận cùng \\(3 \\times 8 \\to \\mathbf{4}\\)!) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p><span class='kw' data-k='1'>Compute</span> \\(\\sum_{i=1}^{97} i(i+3)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính</span> \\(\\sum_{i=1}^{97} i(i+3)\\)</p>",
    "options": {
      "A": "323204",
      "B": "323200",
      "C": "323312",
      "D": "323208"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{i=1}^n i = \\frac{n(n+1)}{2}\\) và \\(\\sum_{i=1}^n i^2 = \\frac{n(n+1)(2n+1)}{6}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{i=1}^{97} (i^2 + 3i) = \\frac{97 \\cdot 98 \\cdot 195}{6} + 3 \\cdot \\frac{97 \\cdot 98}{2}\\).</li>\n<li>Rút gọn: \\(97 \\cdot 49 \\cdot 65 + 3 \\cdot 97 \\cdot 49 = 97 \\cdot 49 \\cdot 68 = 4753 \\cdot 68 = 323204\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo Casio:</strong> Bấm trực tiếp phím tổng <kbd class=\"casio-key\">Σ</kbd> (<code>SHIFT</code> + <code>log</code>) với <code>x(x+3)</code> từ <code>1</code> đến <code>97</code> là ra thẳng <code>323204</code>!</li>\n</ul>"
  },
  {
    "id": 416,
    "code": "[C10-HAM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện tồn tại chu trình Hamilton (<em>Hamilton Circuit</em>) trên các đồ thị cơ bản.",
    "cheat": "Đồ thị hai phía đầy đủ \\(K_{m,n}\\) chỉ có chu trình Hamilton khi <strong>\\(m = n \\ge 2\\)</strong>! Vì đề cho \\(m > n > 2\\) (hai phe lệch nhau) nên \\(K_{m,n}\\) <strong>không có</strong> chu trình Hamilton (còn \\(C_n, Q_n, K_n, W_n\\) với \\(n > 2\\) đều có)! <strong>Chọn A</strong>!",
    "q": "<p>Let \\(m > n > 2\\). Which of the following <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>do NOT have Hamilton circuits</span>?</p>",
    "viQ": "<p>Cho \\(m > n > 2\\). <span class='kw' data-k='1'>Đồ thị</span> nào sau đây <span class='kw' data-k='2'>KHÔNG có chu trình Hamilton</span>?</p>",
    "options": {
      "A": "\\(K_{m,n}\\)",
      "B": "\\(C_n\\)",
      "C": "\\(Q_n\\)",
      "D": "\\(K_n\\)",
      "E": "\\(W_n\\)",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi chu trình trong đồ thị hai phía đều phải đi xen kẽ qua lại giữa hai phe nên hai phe bắt buộc phải có cùng số đỉnh (\\(m = n\\)) mới có chu trình Hamilton.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(m > n\\) nên không thể đi hết tất cả \\(m + n\\) đỉnh bằng một chu trình xen kẽ hai phe trong \\(K_{m,n}\\).</li>\n<li>Với \\(n > 2\\), các đồ thị \\(C_n, Q_n, K_n, W_n\\) đều có chu trình Hamilton. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với chu trình Euler:</strong> Nếu hỏi Euler thì \\(W_n\\) không có, còn hỏi <em>Hamilton circuit</em> thì \\(W_n\\) có (chỉ cần đi vòng quanh vành ngoài rồi ghé tâm), chỉ có \\(K_{m,n}\\) (\\(m \\ne n\\)) là không có!</li>\n</ul>"
  },
  {
    "id": 417,
    "code": "[C3-ALG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Thuật toán tham lam đổi tiền (<em>Greedy Change-Making</em>).",
    "cheat": "Đổi <strong>63 cents</strong> chỉ dùng <code>25¢, 5¢, 1¢</code> (CHÚ Ý: <strong>không có đồng 10¢!</strong>):<br>• 2 đồng <code>25¢</code> = 50¢ (dư 13¢)<br>• 2 đồng <code>5¢</code> = 10¢ (dư 3¢)<br>• 3 đồng <code>1¢</code> = 3¢<br>Tổng số đồng xu = \\(2 + 2 + 3 = \\mathbf{7}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Use the <span class='kw' data-k='1'>Greedy Change-Making algorithm</span> to make a change for \\(63\\) cents using <span class='kw' data-k='2'>quarters, nickels and pennies</span> (1 quarter = 25 cents, 1 nickel = 5 cents, 1 penny = 1 cent). What is the <span class='kw' data-k='3'>total number of coins</span> used?</p>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán tham lam đổi tiền</span> để đổi \\(63\\) xu bằng các đồng <span class='kw' data-k='2'>25 xu, 5 xu và 1 xu</span>. <span class='kw' data-k='3'>Tổng số đồng xu</span> cần dùng là bao nhiêu?</p>",
    "options": {
      "A": "5",
      "B": "7",
      "C": "2",
      "D": "6",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán tham lam luôn ưu tiên chọn mệnh giá lớn nhất có thể trước.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Quarters (25¢): \\(\\lfloor 63 / 25 \\rfloor = 2\\) đồng, còn \\(13\\) xu.</li>\n<li>Nickels (5¢): \\(\\lfloor 13 / 5 \\rfloor = 2\\) đồng, còn \\(3\\) xu.</li>\n<li>Pennies (1¢): \\(3\\) đồng.</li>\n<li>Tổng = \\(2 + 2 + 3 = 7\\) đồng xu. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tự nhét thêm đồng 10 xu (dimes):</strong> Đề bài chỉ cho <em>quarters, nickels, pennies</em> (bỏ qua 10¢), nên 13¢ còn lại phải đổi thành 2 đồng 5¢ + 3 đồng 1¢!</li>\n</ul>"
  },
  {
    "id": 418,
    "code": "[C6-CNT-04]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số phép chia (<em>Divisions</em>) trong vòng lặp lồng nhau.",
    "cheat": "Mỗi lần lặp trong cùng làm <strong>1 phép chia</strong> <code>i / j</code>. Vòng ngoài chạy <code>i = 1..6</code>, vòng trong chạy <code>j = 1..i²</code> \\(\\implies\\) tổng số phép chia = \\(1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2 = 1 + 4 + 9 + 16 + 25 + 36 = \\mathbf{91}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure X(n: integer)\nsum:=0\nfor i:=1 to n do\n    for j:=1 to (i*i) do\n        sum:=sum+i/j\nPrint(sum)</pre>\n<p>If \\(n = 6\\), how many <span class='kw' data-k='2'>divisions</span> are required?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Nếu \\(n = 6\\), cần thực hiện bao nhiêu <span class='kw' data-k='2'>phép chia</span>?</p>",
    "options": {
      "A": "91",
      "B": "55",
      "C": "66",
      "D": "37",
      "E": "140"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổng số phép chia bằng tổng số lần thực hiện thân vòng lặp trong: \\(\\sum_{i=1}^n i^2 = \\frac{n(n+1)(2n+1)}{6}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 6\\): \\(\\frac{6 \\times 7 \\times 13}{6} = 7 \\times 13 = 91\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý font chữ trong ảnh đề:</strong> Ký tự <code>i*i</code> trên màn hình rất dễ nhìn nhầm thành <code>1*i</code>, nhưng kiểm tra bộ đáp án (91, 55, 66, 37, 140) chính là các tổng bình phương \\(\\sum i^2\\) (\\(n=5 \\to 55\\), \\(n=6 \\to 91\\), \\(n=7 \\to 140\\))!</li>\n</ul>"
  },
  {
    "id": 419,
    "code": "[C3-CMP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Số phép so sánh tối thiểu để sắp xếp danh sách 6 phần tử.",
    "cheat": "Cận dưới lý thuyết sắp xếp bằng so sánh: <strong>\\(\\lceil \\log_2(n!) \\rceil\\)</strong>.<br>Với \\(n = 6\\): \\(6! = 720\\). Ta có \\(2^9 = 512 < 720 \\le 1024 = 2^{10}\\) \\(\\implies\\) ít nhất <strong><code>10</code></strong> phép so sánh \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>least number of comparisons</span> needed to <span class='kw' data-k='2'>sort</span> a list of <span class='kw' data-k='3'>6 elements</span>?</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số phép so sánh ít nhất</span> cần thiết để <span class='kw' data-k='2'>sắp xếp</span> danh sách gồm <span class='kw' data-k='3'>6 phần tử</span>?</p>",
    "options": {
      "A": "5",
      "B": "9",
      "C": "10",
      "D": "720"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây quyết định sắp xếp \\(n\\) phần tử có ít nhất \\(n!\\) lá, nên chiều cao tối thiểu (số phép so sánh trường hợp xấu nhất tối thiểu) là \\(\\lceil \\log_2(n!) \\rceil\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(6! = 720\\).</li>\n<li>\\(2^9 = 512 < 720 < 1024 = 2^{10} \\implies \\lceil \\log_2(720) \\rceil = 10\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với tìm phần tử nhỏ nhất (5) hoặc số hoán vị (720):</strong> Sắp xếp toàn bộ 6 phần tử cần tối thiểu \\(\\lceil \\log_2(6!) \\rceil = 10\\) phép so sánh!</li>\n</ul>"
  },
  {
    "id": 420,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ có hai biến tồn tại.",
    "cheat": "\"For any \\(x\\) (<code>∀x</code>), there are \\(y\\) (<code>∃y</code>) and \\(y'\\) (<code>∃y'</code>) such that \\(x + y > 5\\) (<code>L(x, y)</code>) <strong>and</strong> \\(x + y' \\le 5\\) (<code>¬L(x, y')</code>)\" \\(\\implies\\) <strong><code>∀x(∃y L(x,y) ∧ ∃y'(¬L(x,y')))</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(L(x, y)\\) be the statement \"\\(x + y > 5\\)\".</p><p><span class='kw' data-k='1'>Translate</span> the statement into <span class='kw' data-k='2'>logical expression</span></p><p><em>\"For any \\(x\\), there are \\(y\\) and \\(y'\\) such that \\(x + y > 5\\) and \\(x + y' \\le 5\\)\"</em></p><p>(i) \\(\\forall x(\\exists y\\, L(x, y) \\land \\exists y'(\\neg L(x, y')))\\)<br>(ii) \\(\\forall x(\\exists y\\, L(x, y) \\land \\exists y'(L(x, y')))\\)<br>(iii) \\(\\forall x(\\exists y\\, L(x, y) \\land \\forall y'(\\neg L(x, y')))\\)<br>(iv) \\(\\forall x(\\exists y\\, L(x, y) \\lor \\exists y'(\\neg L(x, y')))\\)</p>",
    "viQ": "<p>Cho \\(L(x, y)\\): \"\\(x + y > 5\\)\". <span class='kw' data-k='1'>Dịch</span> câu <em>\"Với mọi \\(x\\), tồn tại \\(y\\) và \\(y'\\) sao cho \\(x + y > 5\\) và \\(x + y' \\le 5\\)\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phủ định của \\(x + y' > 5\\) là \\(x + y' \\le 5\\), tức \\(\\neg L(x, y')\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\"For any \\(x\\)\" \\(\\to \\forall x\\).</li>\n<li>\"there are \\(y\\) and \\(y'\\)\" nối với điều kiện \"and\" \\(\\to \\exists y\\, L(x, y) \\land \\exists y'(\\neg L(x, y'))\\).</li>\n<li>Khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm dấu \\(\\lor\\) ở (iv) hoặc thiếu phủ định ở (ii):</strong> Kiểm tra đúng 2 điểm đó là chốt ngay (i).</li>\n</ul>"
  },
  {
    "id": 421,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề lượng từ ĐÚNG về số chẵn trên tập số nguyên.",
    "cheat": "Soi 5 mệnh đề:<br>• (i) \\(P(5)\\): 5 là số chẵn (Sai)<br>• (ii) \\(\\forall x P(x)\\): mọi số nguyên đều chẵn (Sai)<br>• (iii) \\(\\exists x P(2x+1)\\): \\(2x+1\\) luôn lẻ (Sai)<br>• <strong>(iv) <code>∃x P(2x)</code></strong>: \\(2x\\) luôn chẵn (<strong>ĐÚNG</strong>!)<br>• (v) \\(\\forall x P(x^2)\\): \\(1^2 = 1\\) lẻ (Sai)<br><strong>Chọn D</strong>!",
    "q": "<p>Let \\(P(x)\\) be the statement \"\\(x\\) is an <span class='kw' data-k='1'>even number</span>\", where the <span class='kw' data-k='2'>domain</span> is the set of all integers. Which proposition is <span class='kw' data-k='3'>TRUE</span>?</p><p>(i) \\(P(5)\\)<br>(ii) \\(\\forall x P(x)\\)<br>(iii) \\(\\exists x P(2x + 1)\\)<br>(iv) \\(\\exists x P(2x)\\)<br>(v) \\(\\forall x P(x^2)\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\): \"\\(x\\) là <span class='kw' data-k='1'>số chẵn</span>\", trên <span class='kw' data-k='2'>miền</span> toàn bộ số nguyên. Mệnh đề nào <span class='kw' data-k='3'>ĐÚNG</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mọi \\(x \\in \\mathbb{Z}\\), \\(2x\\) luôn là số chẵn và \\(2x + 1\\) luôn là số lẻ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(iv) \\(\\exists x P(2x)\\) đúng (thậm chí đúng với mọi \\(x \\in \\mathbb{Z}\\)). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm (iii):</strong> Không có số nguyên \\(x\\) nào làm \\(2x + 1\\) chẵn!</li>\n</ul>"
  },
  {
    "id": 422,
    "code": "[C2-SET-05]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính số phần tử của tập lũy thừa \\(|P(S)|\\).",
    "cheat": "Tập \\(S = \\{1, 2, 3, 4, 5\\}\\) có \\(|S| = 5\\) phần tử \\(\\implies |P(S)| = 2^5 = \\mathbf{32}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Suppose \\(S = \\{1, 2, 3, 4, 5\\}\\). Find <span class='kw' data-k='1'>\\(|P(S)|\\)</span>.</p>",
    "viQ": "<p>Giả sử \\(S = \\{1, 2, 3, 4, 5\\}\\). Tìm <span class='kw' data-k='1'>\\(|P(S)|\\)</span> (số phần tử của tập lũy thừa).</p>",
    "options": {
      "A": "5",
      "B": "10",
      "C": "25",
      "D": "32"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(|S| = n\\) thì tập lũy thừa \\(P(S)\\) có \\(2^n\\) phần tử.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|P(S)| = 2^5 = 32\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính \\(5^2 = 25\\) (C):</strong> Công thức là \\(2^n\\), không phải \\(n^2\\)!</li>\n</ul>"
  },
  {
    "id": 423,
    "code": "[C11-COD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Kiểm tra bộ mã tiền tố (<em>Prefix Codes</em>).",
    "cheat": "• <strong>(i) <code>a: 11, e: 00, t: 10, s: 01</code></strong>: cả 4 mã đều dài đúng 2 bit và khác nhau đôi một \\(\\implies\\) không thể là tiền tố của nhau (<strong>ĐÚNG</strong>!).<br>• <strong>(ii)</strong> <code>a: 0</code> là đầu của <code>t: 01</code> (Sai!).<br><strong>Chọn C</strong>!",
    "q": "<p>Which are <span class='kw' data-k='1'>prefix codes</span>?</p><p>(i) <code>a: 11, e: 00, t: 10, s: 01</code><br>(ii) <code>a: 0, e: 1, t: 01, s: 001</code></p>",
    "viQ": "<p>Bộ mã nào là <span class='kw' data-k='1'>mã tiền tố</span>?</p><p>(i) <code>a: 11, e: 00, t: 10, s: 01</code><br>(ii) <code>a: 0, e: 1, t: 01, s: 001</code></p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "(i)",
      "D": "(i) and (ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "D": "(i) và (ii)"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bộ mã có tất cả các từ mã cùng độ dài và phân biệt nhau luôn là mã tiền tố (<em>fixed-length code</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Gồm 4 mã độ dài 2 phân biệt \\(\\to\\) là mã tiền tố.</li>\n<li>(ii) <code>0</code> là tiền tố của <code>01</code> và <code>001</code> \\(\\to\\) không phải mã tiền tố. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Bộ mã có tất cả mã cùng độ dài (như (i)) auto là mã tiền tố!</li>\n</ul>"
  },
  {
    "id": 424,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài 3 từ \\(A\\) đến \\(C\\) bằng ma trận kề.",
    "cheat": "Nhân hàng <code>A</code> (<code>[1, 3, 0]</code>) với \\(A\\):<br>• Hàng <code>A</code> của \\(A^2\\): <code>[1·1+3·3, 1·3, 3·1] = [10, 3, 3]</code><br>• Ô <code>(A, C)</code> của \\(A^3\\): nhân với cột <code>C</code> của \\(A\\) (<code>[0, 1, 2]</code>): \\(10(0) + 3(1) + 3(2) = 3 + 6 = \\mathbf{9}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(G\\) be an undirected graph of three vertices \\(A, B, C\\) with the <span class='kw' data-k='1'>adjacency matrix</span></p><p>\\[\\begin{bmatrix} 1 & 3 & 0 \\\\ 3 & 0 & 1 \\\\ 0 & 1 & 2 \\end{bmatrix}\\]</p><p>How many <span class='kw' data-k='2'>paths of length 3</span> from \\(A\\) to \\(C\\) are there in \\(G\\)?</p>",
    "viQ": "<p>Cho đồ thị vô hướng \\(G\\) có 3 đỉnh \\(A, B, C\\) với <span class='kw' data-k='1'>ma trận kề</span> như trên. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 3</span> từ \\(A\\) đến \\(C\\)?</p>",
    "options": {
      "A": "9",
      "B": "3",
      "C": "10",
      "D": "19"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số đường đi độ dài 3 từ \\(A\\) đến \\(C\\) là phần tử \\((A^3)_{1,3}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hàng 1 của \\(A^2\\): \\([1, 3, 0] \\cdot A = [10, 3, 3]\\).</li>\n<li>\\((A^3)_{1,3} = [10, 3, 3] \\cdot [0, 1, 2]^T = 0 + 3 + 6 = 9\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo không bỏ sót khuyên:</strong> Đường chéo có \\(A_{11}=1, A_{33}=2\\) là khuyên; nhân ma trận \\(A^3\\) tự động tính đủ mọi đường đi qua khuyên!</li>\n</ul>"
  },
  {
    "id": 425,
    "code": "[C11-EXP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix Expression</em>).",
    "cheat": "Gom từ phải sang trái:<br>• <code>/ 8 4 = 2</code><br>• <code>- 4 3 = 1</code> \\(\\to\\) <code>* 1 2 = 2</code> \\(\\to\\) <code>* 2 5 = 10</code><br>• <code>+ 10 2 = <strong>12</strong></code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>prefix expression</span></p><p><code>+ * * - 4 3 2 5 / 8 4</code></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span> <code>+ * * - 4 3 2 5 / 8 4</code></p>",
    "options": {
      "A": "12",
      "B": "11",
      "C": "10",
      "D": "13",
      "E": "14"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đọc từ phải sang trái, gặp toán tử thì lấy 2 giá trị vừa tính ngay bên phải để thực hiện phép toán (toán hạng trái trước, phải sau).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>- 4 3 = 1</code>; <code>* 1 2 = 2</code>; <code>* 2 5 = 10</code>.</li>\n<li><code>/ 8 4 = 2</code>.</li>\n<li><code>+ 10 2 = 12</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược phép trừ/chia:</strong> Với tiền tố, <code>- 4 3</code> là <code>4 - 3 = 1</code> và <code>/ 8 4</code> là <code>8 / 4 = 2</code>.</li>\n</ul>"
  },
  {
    "id": 426,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra tính song ánh (<em>Bijection</em>) của hàm số trên \\(\\mathbb{R}\\).",
    "cheat": "Trên \\(\\mathbb{R} \\to \\mathbb{R}\\):<br>• \\(f(x) = x^2 + 1\\): \\(f(-1) = f(1) = 2\\) (không đơn ánh, và cũng không toàn ánh) \\(\\to\\) Loại.<br>• \\(g(x) = x + 1\\): hàm bậc nhất có nghịch đảo \\(g^{-1}(y) = y - 1\\) trên toàn \\(\\mathbb{R}\\) \\(\\to\\) <strong>Song ánh</strong>!<br><strong>Chọn B</strong>!",
    "q": "<p>Let \\(f, g: \\mathbb{R} \\to \\mathbb{R}\\) be two <span class='kw' data-k='1'>functions</span> given by \\(f(x) = x^2 + 1\\) and \\(g(x) = x + 1\\).</p><p>Which functions are <span class='kw' data-k='2'>bijection</span>?</p>",
    "viQ": "<p>Cho hai <span class='kw' data-k='1'>hàm số</span> \\(f, g: \\mathbb{R} \\to \\mathbb{R}\\) với \\(f(x) = x^2 + 1\\) và \\(g(x) = x + 1\\). Hàm nào là <span class='kw' data-k='2'>song ánh</span>?</p>",
    "options": {
      "A": "Both f and g",
      "B": "Only g",
      "C": "Only f",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Cả f và g",
      "B": "Chỉ g",
      "C": "Chỉ f",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm số là song ánh (<em>bijection</em>) khi và chỉ khi nó vừa đơn ánh vừa toàn ánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(x) = x^2 + 1\\): \\(f(-1) = f(1) = 2\\) nên không đơn ánh, và \\(f(x) \\ge 1\\) nên không toàn ánh.</li>\n<li>\\(g(x) = x + 1\\): với mọi \\(y \\in \\mathbb{R}\\) tồn tại duy nhất \\(x = y - 1 \\in \\mathbb{R}\\) sao cho \\(g(x) = y\\) \\(\\implies\\) song ánh. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>So sánh với Câu 386:</strong> Ở Câu 386 miền là \\(\\mathbb{N}\\) nên \\(f\\) đơn ánh (nhưng vẫn không toàn ánh!), còn ở đây miền là \\(\\mathbb{R}\\) và hỏi song ánh nên chỉ có \\(g\\)!</li>\n</ul>"
  },
  {
    "id": 427,
    "code": "[C11-MAR-06]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Kiểm tra điều kiện tồn tại cây \\(m\\)-phân đầy đủ theo số lá và chiều cao.",
    "cheat": "Dùng 2 điều kiện kẹp chặt:<br>1. Cây \\(m\\)-phân đầy đủ có \\(l = 32\\) lá \\(\\implies l - 1 = \\mathbf{31}\\) phải chia hết cho \\(m - 1\\). Vì 31 là <strong>số nguyên tố</strong> nên chỉ có \\(m - 1 \\in \\{1, 31\\} \\iff m \\in \\{2, 32\\}\\).<br>2. Chiều cao \\(h = 4\\):<br>— Nếu \\(m = 2\\): số lá tối đa là \\(2^4 = 16 < 32\\) (Vô lý!).<br>— Nếu \\(m = 32\\): 32 lá thì chỉ có 1 đỉnh trong \\(\\implies h = 1 \\ne 4\\) (Vô lý!).<br>\\(\\implies\\) <strong><code>No value of m</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>For what values of \\(m\\) does there exist a <span class='kw' data-k='1'>full \\(m\\)-ary tree</span> with <span class='kw' data-k='2'>32 leaves</span> and <span class='kw' data-k='3'>height 4</span>?</p>",
    "viQ": "<p>Với giá trị nào của \\(m\\) thì tồn tại một <span class='kw' data-k='1'>cây \\(m\\)-phân đầy đủ</span> có <span class='kw' data-k='2'>32 lá</span> và <span class='kw' data-k='3'>chiều cao 4</span>?</p>",
    "options": {
      "A": "3",
      "B": "33",
      "C": "2",
      "D": "No value of m",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có giá trị m nào",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây \\(m\\)-phân đầy đủ có \\(l = (m - 1)i + 1 \\implies (m - 1) \\mid (l - 1)\\).</li>\n<li>Cây \\(m\\)-phân chiều cao \\(h\\) có tối đa \\(m^h\\) lá.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(l - 1 = 31\\) là số nguyên tố nên \\(m - 1 \\in \\{1, 31\\} \\implies m \\in \\{2, 32\\}\\).</li>\n<li>Với \\(m = 2\\): \\(l \\le 2^4 = 16 < 32\\) (loại).</li>\n<li>Với \\(m = 32\\): \\(i = 1\\) đỉnh trong \\(\\implies\\) chiều cao \\(1 \\ne 4\\) (loại).</li>\n<li>Vậy không có giá trị \\(m\\) nào thỏa mãn. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ kiểm tra bất đẳng thức \\(m^4 \\ge 32\\) rồi chọn \\(m = 3\\):</strong> Cây 3-phân đầy đủ luôn có số lá chia 2 dư 1 (số lẻ: \\(3, 5, 7, \\dots\\)), không bao giờ có 32 lá được!</li>\n</ul>"
  },
  {
    "id": 428,
    "code": "[C1-LOG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Mệnh đề tương đương với phủ định của phép tương đương \\(\\neg(p \\leftrightarrow q)\\).",
    "cheat": "\\(\\neg(p \\leftrightarrow q)\\) đúng khi \\(p\\) và \\(q\\) <strong>khác chân trị</strong> (1 đúng, 1 sai):<br>• <strong>(i)</strong> \\(p \\leftrightarrow \\neg q\\) cũng đúng khi \\(p, q\\) trái dấu!<br>• <strong>(ii)</strong> \\(\\neg p \\leftrightarrow q\\) cũng đúng khi \\(p, q\\) trái dấu!<br>Cả hai đều tương đương \\(\\implies\\) <strong><code>(i) and (ii)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which propositions are <span class='kw' data-k='1'>logically equivalent</span> to <span class='kw' data-k='2'>\\(\\neg(p \\leftrightarrow q)\\)</span>?</p><p>(i) \\(p \\leftrightarrow \\neg q\\)<br>(ii) \\(\\neg p \\leftrightarrow q\\)</p>",
    "viQ": "<p>Mệnh đề nào <span class='kw' data-k='1'>tương đương logic</span> với <span class='kw' data-k='2'>\\(\\neg(p \\leftrightarrow q)\\)</span>?</p><p>(i) \\(p \\leftrightarrow \\neg q\\)<br>(ii) \\(\\neg p \\leftrightarrow q\\)</p>",
    "options": {
      "A": "(i) and (ii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "(i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg(p \\leftrightarrow q) \\equiv (p \\oplus q) \\equiv (p \\leftrightarrow \\neg q) \\equiv (\\neg p \\leftrightarrow q)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả (i) và (ii) đều chỉ đúng khi \\(p\\) và \\(q\\) có chân trị ngược nhau, khớp hoàn toàn với \\(\\neg(p \\leftrightarrow q)\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Khi phủ định phép \\(\\leftrightarrow\\), chỉ cần gắn dấu \\(\\neg\\) vào <strong>một trong hai vế</strong> (vế nào cũng được)!</li>\n</ul>"
  },
  {
    "id": 429,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số song ánh (<em>Bijective Functions</em>) giữa hai tập khác kích thước.",
    "cheat": "Song ánh bắt buộc hai tập phải có <strong>cùng số phần tử</strong>! Tập <code>6</code> phần tử sang tập <code>7</code> phần tử thì không thể có song ánh nào \\(\\implies\\) <strong><code>0</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>bijective functions</span> from a set of <span class='kw' data-k='2'>6 elements</span> to a set of <span class='kw' data-k='3'>7 elements</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm song ánh</span> từ tập <span class='kw' data-k='2'>6 phần tử</span> vào tập <span class='kw' data-k='3'>7 phần tử</span>?</p>",
    "options": {
      "A": "0",
      "B": "1",
      "C": "7",
      "D": "6",
      "E": "5040"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(|A| \\ne |B|\\) thì không tồn tại song ánh nào giữa \\(A\\) và \\(B\\) (vì không thể vừa đơn ánh vừa toàn ánh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(6 \\ne 7\\), số song ánh là \\(0\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính \\(P(7, 6) = 5040\\) (E):</strong> \\(P(7, 6)\\) là số <em>đơn ánh</em> (one-to-one), không phải <em>song ánh</em> (bijective)!</li>\n</ul>"
  },
  {
    "id": 430,
    "code": "[C6-CNT-03]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm chuỗi 4 chữ số thập phân có đúng hai chữ số 0.",
    "cheat": "Chọn 2 trong 4 vị trí đặt số <code>0</code>: \\(\\binom{4}{2} = 6\\) cách. Hai vị trí còn lại mỗi chỗ chọn 1 trong <strong>9</strong> chữ số khác 0 (<code>1..9</code>): \\(9^2 = 81\\).<br>Tổng = \\(6 \\times 81 = \\mathbf{486}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strings of four decimal digits</span> have <span class='kw' data-k='2'>exactly two digits that are 0s</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>chuỗi gồm bốn chữ số thập phân</span> có <span class='kw' data-k='2'>đúng hai chữ số là số 0</span>?</p>",
    "options": {
      "A": "486",
      "B": "560",
      "C": "600",
      "D": "None of them."
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lưu ý: đề hỏi <em>strings of four decimal digits</em> (chuỗi 4 chữ số, cho phép số 0 đứng đầu), không phải số tự nhiên 4 chữ số!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn 2 vị trí cho chữ số 0: \\(\\binom{4}{2} = 6\\) cách.</li>\n<li>Điền 2 vị trí còn lại bằng các chữ số \\(1..9\\): \\(9^2 = 81\\) cách.</li>\n<li>Tổng = \\(6 \\times 81 = 486\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy trừ đi trường hợp số 0 đứng đầu:</strong> Với <em>string</em> (chuỗi), ký tự <code>0</code> được phép đứng ở vị trí đầu tiên (ví dụ <code>0012</code> hợp lệ)!</li>\n</ul>"
  },
  {
    "id": 431,
    "code": "[C4-BAS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Chuyển đổi số từ hệ cơ số 9 sang hệ cơ số 3.",
    "cheat": "Vì \\(9 = 3^2\\), đổi thẳng <strong>từng chữ số hệ 9 thành 2 chữ số hệ 3</strong>:<br>• <code>1₉ = 01₃</code><br>• <code>2₉ = 02₃</code><br>• <code>3₉ = 10₃</code><br>Ghép lại (bỏ số 0 đầu): <strong><code>(10210)₃</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>base 3 expansion</span> of <span class='kw' data-k='2'>\\((123)_9\\)</span>.</p><p>(i) \\((1210)_3\\)<br>(ii) \\((10201)_3\\)<br>(iii) \\((10210)_3\\)<br>(iv) \\((100210)_3\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu diễn cơ số 3</span> của <span class='kw' data-k='2'>\\((123)_9\\)</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì \\(9 = 3^2\\), mỗi chữ số ở hệ 9 tương ứng chính xác với một cặp 2 chữ số ở hệ 3.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(1_9 = 01_3,\\; 2_9 = 02_3,\\; 3_9 = 10_3\\).</li>\n<li>Ghép lại: \\(10210_3\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra lại qua hệ 10:</strong> \\(1\\cdot 81 + 2\\cdot 9 + 3 = 102\\), và \\(1\\cdot 81 + 2\\cdot 9 + 1\\cdot 3 = 102\\) (khớp!).</li>\n</ul>"
  },
  {
    "id": 432,
    "code": "[C3-ALG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh trong thuật toán tìm kiếm.",
    "cheat": "Mỗi vòng <code>while (i ≤ n and x &gt; aᵢ)</code> làm <strong>2 phép so sánh</strong>. Với <code>x = 10</code> và dãy <code>1, 3, 5, 7, 9, 11</code> (6 phần tử):<br>• <code>i = 1..5</code>: thỏa cả 2 điều kiện (\\(5 \\times 2 = 10\\) phép).<br>• <code>i = 6</code>: kiểm tra <code>6 ≤ 6</code> (11) và <code>10 &gt; 11</code> sai (12) rồi thoát (không có <code>if</code> ở sau!).<br>Tổng = <strong><code>12</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the following <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure LS(x, a₁, ..., aₙ: integer)\ni := 1\nwhile (i ≤ n and x &gt; aᵢ)\n    i := i + 1</pre>\n<p>How many <span class='kw' data-k='2'>comparisons</span> used in the algorithm with input \\(x = 10\\) and the sequence <code>1, 3, 5, 7, 9, 11</code>?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Có bao nhiêu <span class='kw' data-k='2'>phép so sánh</span> được dùng với đầu vào \\(x = 10\\) và dãy <code>1, 3, 5, 7, 9, 11</code>?</p>",
    "options": {
      "A": "11",
      "B": "10",
      "C": "12",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần kiểm tra điều kiện <code>while (i ≤ n and x &gt; aᵢ)</code> thực hiện 2 phép so sánh cho tới khi gặp phần tử đầu tiên \\(a_i \\ge x\\) (hoặc \\(i > n\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>i = 1, 2, 3, 4, 5</code>: mỗi bước 2 phép so sánh (10 phép).</li>\n<li><code>i = 6</code>: <code>6 ≤ 6</code> (đúng, 11), <code>10 &gt; 11</code> (sai, 12) \\(\\to\\) dừng vòng lặp.</li>\n<li>Không có lệnh <code>if</code> phía sau, nên tổng cộng là \\(12\\) phép so sánh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cộng thêm 1 (chọn 13 hoặc 11):</strong> Phải nhìn kỹ đoạn code xem có dòng <code>if i ≤ n</code> ở cuối hay không — bài này <em>không</em> có!</li>\n</ul>"
  },
  {
    "id": 433,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Kiểm tra cặp số nguyên tố cùng nhau (\\(\\gcd(a, b) = 1\\)).",
    "cheat": "Soi nhanh ước chung của từng cặp:<br>• A <code>(143, 22)</code>: cùng chia hết cho <strong>11</strong> (\\(143 = 11\\times 13\\))<br>• B <code>(81, 63)</code>: cùng chia hết cho <strong>9</strong><br>• D <code>(21, 93)</code>: cùng chia hết cho <strong>3</strong><br>Không cặp nào có \\(\\gcd = 1\\) \\(\\implies\\) <strong><code>None of the other choices is correct</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Two integers \\(a\\) and \\(b\\) are <span class='kw' data-k='1'>relatively prime</span> if \\(\\gcd(a, b) = 1\\). Which of the following <span class='kw' data-k='2'>pairs of numbers</span> is relatively prime?</p>",
    "viQ": "<p>Hai số nguyên \\(a, b\\) là <span class='kw' data-k='1'>nguyên tố cùng nhau</span> nếu \\(\\gcd(a, b) = 1\\). <span class='kw' data-k='2'>Cặp số</span> nào sau đây nguyên tố cùng nhau?</p>",
    "options": {
      "A": "(143, 22)",
      "B": "(81, 63)",
      "C": "None of the other choices is correct",
      "D": "(21, 93)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai số nguyên tố cùng nhau khi không có ước chung nào lớn hơn 1.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(143, 22) = 11\\), \\(\\gcd(81, 63) = 9\\), \\(\\gcd(21, 93) = 3\\).</li>\n<li>Không có cặp nào nguyên tố cùng nhau. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn số 143 tưởng nguyên tố rồi chọn A:</strong> Nhớ mẹo kiểm tra chia hết cho 11: \\(1 - 4 + 3 = 0 \\implies 143\\) chia hết cho 11!</li>\n</ul>"
  },
  {
    "id": 434,
    "code": "[C11-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính tổng trọng số cây khung nhỏ nhất (<em>Minimum Spanning Tree</em>).",
    "cheat": "Nhặt 7 cạnh nhỏ nhất không tạo chu trình (8 đỉnh):<br><code>ce(1) + ad(2) + ch(3) + hf(4) + dc(5) + ab(6) + fg(7)</code><br>Tổng = \\(1 + 2 + 3 + 4 + 5 + 6 + 7 = \\mathbf{28}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>total weight</span> of a <span class='kw' data-k='2'>minimum spanning tree</span> in the following undirected weighted graph.<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"150\" viewBox=\"0 0 310 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"35\" y1=\"35\" x2=\"105\" y2=\"42\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"112\"/>\n    <line x1=\"105\" y1=\"42\" x2=\"35\" y2=\"112\"/><line x1=\"105\" y1=\"42\" x2=\"105\" y2=\"115\"/>\n    <line x1=\"35\" y1=\"112\" x2=\"105\" y2=\"115\"/><line x1=\"105\" y1=\"115\" x2=\"180\" y2=\"45\"/>\n    <line x1=\"105\" y1=\"115\" x2=\"175\" y2=\"120\"/><line x1=\"180\" y1=\"45\" x2=\"175\" y2=\"120\"/>\n    <line x1=\"180\" y1=\"45\" x2=\"265\" y2=\"52\"/><line x1=\"180\" y1=\"45\" x2=\"260\" y2=\"125\"/>\n    <line x1=\"175\" y1=\"120\" x2=\"260\" y2=\"125\"/><line x1=\"265\" y1=\"52\" x2=\"260\" y2=\"125\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"35\" cy=\"35\" r=\"3\"/><circle cx=\"105\" cy=\"42\" r=\"3\"/>\n    <circle cx=\"35\" cy=\"112\" r=\"3\"/><circle cx=\"105\" cy=\"115\" r=\"3\"/>\n    <circle cx=\"180\" cy=\"45\" r=\"3\"/><circle cx=\"175\" cy=\"120\" r=\"3\"/>\n    <circle cx=\"265\" cy=\"52\" r=\"3\"/><circle cx=\"260\" cy=\"125\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"20\" y=\"30\">a</text><text x=\"108\" y=\"35\">b</text>\n    <text x=\"22\" y=\"130\">d</text><text x=\"102\" y=\"134\">c</text>\n    <text x=\"178\" y=\"32\">h</text><text x=\"170\" y=\"138\">e</text>\n    <text x=\"272\" y=\"52\">g</text><text x=\"262\" y=\"142\">f</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"68\" y=\"32\">6</text><text x=\"22\" y=\"76\">2</text><text x=\"64\" y=\"72\">9</text>\n    <text x=\"90\" y=\"84\">12</text><text x=\"66\" y=\"109\">5</text><text x=\"136\" y=\"74\">3</text>\n    <text x=\"140\" y=\"112\">1</text><text x=\"166\" y=\"84\">8</text><text x=\"220\" y=\"42\">10</text>\n    <text x=\"226\" y=\"84\">4</text><text x=\"214\" y=\"136\">11</text><text x=\"270\" y=\"92\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>tổng trọng số</span> của <span class='kw' data-k='2'>cây khung nhỏ nhất</span> trong đồ thị vô hướng có trọng số sau.</p>",
    "options": {
      "A": "28",
      "B": "30",
      "C": "27",
      "D": "29",
      "E": "31"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Kruskal chọn 7 cạnh nhỏ nhất không tạo chu trình cho 8 đỉnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn lần lượt: <code>ce(1)</code>, <code>ad(2)</code>, <code>ch(3)</code>, <code>hf(4)</code>, <code>dc(5)</code>, <code>ab(6)</code>, <code>fg(7)</code>.</li>\n<li>Tổng = \\(1 + 2 + 3 + 4 + 5 + 6 + 7 = 28\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo cực đẹp:</strong> 7 cạnh được chọn có trọng số đúng từ 1 đến 7 liên tiếp!</li>\n</ul>"
  },
  {
    "id": 435,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ \"Mỗi số nguyên đều là số lẻ hoặc số chẵn\".",
    "cheat": "\"Với mọi số nguyên \\(m\\), tồn tại số nguyên \\(n\\) sao cho \\(m = 2n+1\\) hoặc \\(m = 2n\\)\" \\(\\implies\\) <strong><code>∀m ∃n [(m = 2n+1) ∨ (m = 2n)]</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(m, n\\) be integers. <span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span></p><p><em>\"Each integer is either odd or even\"</em></p><p>(i) \\(\\forall m\\, \\forall n\\, [(m = 2n + 1) \\lor (m = 2n)]\\)<br>(ii) \\(\\forall m\\, \\exists n\\, [(m = 2n + 1) \\lor (m = 2n)]\\)<br>(iii) \\(\\exists m\\, \\exists n\\, [(m = 2n + 1) \\lor (m = 2n)]\\)<br>(iv) \\(\\exists m\\, \\forall n\\, [(m = 2n + 1) \\lor (m = 2n)]\\)</p>",
    "viQ": "<p>Cho \\(m, n\\) là số nguyên. <span class='kw' data-k='1'>Dịch</span> câu <em>\"Mỗi số nguyên đều là số lẻ hoặc số chẵn\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mỗi số nguyên \\(m\\) cho trước (\\(\\forall m\\)), chỉ cần tồn tại một số nguyên \\(n\\) tương ứng (\\(\\exists n\\)) biểu diễn được \\(m\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall m\\, \\exists n\\, [(m = 2n + 1) \\lor (m = 2n)]\\), khớp <strong>(ii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn \\(\\forall m \\forall n\\) (i):</strong> Đưa \\(\\forall n\\) vào sẽ thành \\(m\\) bằng \\(2n\\) với <em>mọi</em> \\(n\\) (vô lý)!</li>\n</ul>"
  },
  {
    "id": 436,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm công thức tổng quát của tập hợp xác định đệ quy.",
    "cheat": "Xuất phát từ <code>2</code>, mỗi bước nhân đôi: <code>2, 4, 8, 16, ...</code> = <strong><code>{2ⁿ | n = 1, 2, ...}</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(S\\) be the set <span class='kw' data-k='1'>defined recursively</span> as follows:<br><strong>Basis step:</strong> \\(2 \\in S\\)<br><strong>Recursive step:</strong> If \\(x \\in S\\) then \\(2x \\in S\\)</p><p>What is \\(S\\)?</p><p>(i) \\(S = \\{2^n \\mid n = 1, 2, \\dots\\}\\)<br>(ii) \\(S = \\{2^{2n} \\mid n = 1, 2, \\dots\\}\\)<br>(iii) \\(S = \\{2n \\mid n = 1, 2, \\dots\\}\\)</p>",
    "viQ": "<p>Cho tập \\(S\\) được <span class='kw' data-k='1'>định nghĩa đệ quy</span> bởi \\(2 \\in S\\) và nếu \\(x \\in S\\) thì \\(2x \\in S\\). Tập \\(S\\) là gì?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Liệt kê các phần tử đầu tiên: \\(2, 4, 8, 16, \\dots = 2^1, 2^2, 2^3, 2^4, \\dots\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tập \\(S = \\{2^n \\mid n = 1, 2, \\dots\\}\\), khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với \\(2n\\) (iii):</strong> Tập (iii) là các số chẵn (có số 6), còn bước đệ quy nhân 2 không bao giờ sinh ra 6!</li>\n</ul>"
  },
  {
    "id": 437,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Kiểm tra cặp số thuộc tập hợp đệ quy theo tính chẵn/lẻ.",
    "cheat": "Mỗi bước cộng <code>+2</code> vào một tọa độ nên <strong>tính chẵn/lẻ của \\((a, b)\\) không đổi</strong>! 3 cặp gốc là <code>(1,1)</code> (lẻ, lẻ), <code>(1,2)</code> (lẻ, chẵn), <code>(2,1)</code> (chẵn, lẻ) — <strong>KHÔNG có cặp (chẵn, chẵn)</strong>! B, C, D đều (chẵn, chẵn) \\(\\to\\) Loại! Chỉ có <strong>A <code>(5, 4)</code></strong> (lẻ, chẵn) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the set \\(S\\) <span class='kw' data-k='1'>defined recursively</span> as follows:<br>\\((1, 1), (1, 2), (2, 1)\\) is in \\(S\\)<br>If \\((a, b)\\) is in \\(S\\) then \\((a + 2, b)\\) and \\((a, b + 2)\\) are also in \\(S\\).</p><p>Which of the following <span class='kw' data-k='2'>pairs</span> is in \\(S\\)?</p>",
    "viQ": "<p>Cho tập \\(S\\) <span class='kw' data-k='1'>định nghĩa đệ quy</span> từ \\((1,1), (1,2), (2,1)\\) với bước sinh \\((a+2, b)\\) và \\((a, b+2)\\). <span class='kw' data-k='2'>Cặp</span> nào thuộc \\(S\\)?</p>",
    "options": {
      "A": "(5, 4)",
      "B": "(4, 4)",
      "C": "(2, 6)",
      "D": "(4, 6)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép cộng 2 giữ nguyên tính chẵn lẻ của cả hai tọa độ, nên \\(S\\) không bao giờ chứa cặp (chẵn, chẵn).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>B <code>(4,4)</code>, C <code>(2,6)</code>, D <code>(4,6)</code> đều là (chẵn, chẵn) nên loại.</li>\n<li>Từ <code>(1, 2)</code> cộng hai lần <code>(2, 0)</code> và một lần <code>(0, 2)</code> được <code>(5, 4)</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn tính chẵn lẻ trong 2 giây:</strong> Thấy 3 đáp án đều toàn số chẵn là chọn ngay đáp án lẻ còn lại!</li>\n</ul>"
  },
  {
    "id": 438,
    "code": "[C11-MAR-07]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính chiều cao nhỏ nhất của cây 3-phân đầy đủ có 40 đỉnh trong.",
    "cheat": "Cây 3-phân đầy đủ có \\(i = 40\\) đỉnh trong \\(\\implies\\) số lá \\(l = (3 - 1)\\cdot 40 + 1 = \\mathbf{81}\\) lá.<br>Chiều cao nhỏ nhất: \\(h_{\\min} = \\lceil \\log_3(81) \\rceil = \\mathbf{4}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>minimum value of the height</span> of a <span class='kw' data-k='2'>full 3-ary tree</span> with <span class='kw' data-k='3'>40 internal vertices</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Giá trị nhỏ nhất của chiều cao</span> một <span class='kw' data-k='2'>cây 3-phân đầy đủ</span> có <span class='kw' data-k='3'>40 đỉnh trong</span> là bao nhiêu?</p>",
    "options": {
      "A": "4",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "5"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây \\(m\\)-phân đầy đủ có \\(i\\) đỉnh trong thì có \\(l = (m - 1)i + 1\\) lá.</li>\n<li>Chiều cao tối thiểu đạt được khi cây cân bằng hoàn toàn: \\(h_{\\min} = \\lceil \\log_m l \\rceil\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số lá: \\(l = 2 \\times 40 + 1 = 81\\).</li>\n<li>\\(h_{\\min} = \\lceil \\log_3(81) \\rceil = 4\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra ngược:</strong> Cây 3-phân hoàn chỉnh cao 4 có số đỉnh trong ở các tầng 0..3 là \\(1 + 3 + 9 + 27 = 40\\) (khớp vừa khít 40 đỉnh trong!).</li>\n</ul>"
  },
  {
    "id": 439,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính tổng \\(1 + 2 + \\dots + n\\) bằng đệ quy.",
    "cheat": "<code>tt(1) = 1</code>, <code>tt(n) = tt(n-1) + n</code> \\(\\implies tt(7) = 1 + 2 + 3 + 4 + 5 + 6 + 7 = \\frac{7 \\times 8}{2} = \\mathbf{28}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>algorithm</span> if input \\(n = 7\\).</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure tt(n: integer)\nif n=1 then tt(n)=1\nelse tt(n)=tt(n-1)+n;</pre>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>đầu ra</span> của <span class='kw' data-k='2'>thuật toán</span> trên nếu đầu vào \\(n = 7\\).</p>",
    "options": {
      "A": "35",
      "B": "21",
      "C": "40",
      "D": "28",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm tính tổng các số nguyên dương đầu tiên \\(\\sum_{k=1}^n k = \\frac{n(n+1)}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 7\\): \\(\\frac{7 \\times 8}{2} = 28\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cộng thiếu số 7 (ra 21 ở B):</strong> Đếm đủ từ 1 tới 7!</li>\n</ul>"
  },
  {
    "id": 440,
    "code": "[C6-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Nguyên lý bù trừ đếm số chia hết cho 3 hoặc 4 nhỏ hơn 100.",
    "cheat": "Xét tập \\(\\{1, 2, \\dots, 99\\}\\) (nhỏ hơn 100!):<br>\\(\\lfloor 99/3 \\rfloor + \\lfloor 99/4 \\rfloor - \\lfloor 99/12 \\rfloor = 33 + 24 - 8 = \\mathbf{49}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers less than 100</span> that are <span class='kw' data-k='2'>divisible by either 3 or 4</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương nhỏ hơn 100</span> mà <span class='kw' data-k='2'>chia hết cho 3 hoặc 4</span>?</p>",
    "options": {
      "A": "49",
      "B": "48",
      "C": "63",
      "D": "77",
      "E": "45"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nguyên lý bù trừ: \\(|A \\cup B| = |A| + |B| - |A \\cap B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số chia hết cho 3 (\\(\\le 99\\)): \\(\\lfloor 99 / 3 \\rfloor = 33\\).</li>\n<li>Số chia hết cho 4 (\\(\\le 99\\)): \\(\\lfloor 99 / 4 \\rfloor = 24\\).</li>\n<li>Số chia hết cho cả 3 và 4 (tức chia hết cho 12): \\(\\lfloor 99 / 12 \\rfloor = 8\\).</li>\n<li>Tổng = \\(33 + 24 - 8 = 49\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tới 100 (<code>100/4 = 25</code> ra 50):</strong> Đề nói <em>less than 100</em> (nhỏ hơn hẳn 100) nên chỉ xét tới 99!</li>\n</ul>"
  },
  {
    "id": 441,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề lượng từ SAI trên tập số nguyên \\(\\mathbb{Z}\\).",
    "cheat": "Soi 3 câu với \\(x, y, z \\in \\mathbb{Z}\\):<br>• (i) Lấy \\(z = x \\implies y = x\\) (Đúng)<br>• <strong>(ii) <code>∀x ∃y (x = y²⁰¹¹)</code></strong>: thử <code>x = 2</code>, không có số nguyên \\(y\\) nào thỏa \\(y^{2011} = 2\\) (<strong>SAI</strong>!)<br>• (iii) Lấy \\(x = 0\\) (Đúng)<br><strong>Chọn B</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>propositions</span> is <span class='kw' data-k='2'>False</span>, where \\(x, y, z\\) represent <span class='kw' data-k='3'>integers</span>.</p><p>(i) \\(\\forall x \\exists y \\exists z (y = (x + z)/2)\\)<br>(ii) \\(\\forall x \\exists y (x = y^{2011})\\)<br>(iii) \\(\\exists x \\forall y ((y \\ne 0) \\to (y \\ne x^2))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mệnh đề</span> nào sau đây <span class='kw' data-k='2'>SAI</span>, với \\(x, y, z\\) là <span class='kw' data-k='3'>các số nguyên</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề \\(\\forall x P(x)\\) sai chỉ cần tồn tại 1 phản ví dụ \\(x \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Đúng: với mọi \\(x\\), chọn \\(z = x, y = x \\in \\mathbb{Z}\\).</li>\n<li>(ii) Sai: với \\(x = 2\\), không có số nguyên \\(y\\) nào thỏa \\(y^{2011} = 2\\).</li>\n<li>(iii) Đúng: chọn \\(x = 0\\), khi đó mọi \\(y \\ne 0\\) đều khác \\(0^2\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm miền số thực \\(\\mathbb{R}\\) ở (ii):</strong> Nếu trên \\(\\mathbb{R}\\) thì \\(y = \\sqrt[2011]{x}\\) luôn tồn tại, nhưng trên \\(\\mathbb{Z}\\) thì sai!</li>\n</ul>"
  },
  {
    "id": 442,
    "code": "[C1-LOG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm bộ chân trị làm mệnh đề phức hợp SAI.",
    "cheat": "Để <code>(p → q) ∧ (r → s)</code> <strong>SAI</strong>, chỉ cần 1 trong 2 vế là <code>T → F</code>! Soi đáp án B: <code>p = T, q = F</code> làm <code>(p → q) = F</code> \\(\\implies\\) cả phép <code>∧</code> sai ngay \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Choose values of \\(p, q, r, s\\) such that the <span class='kw' data-k='1'>proposition</span> <span class='kw' data-k='2'>\\((p \\to q) \\land (r \\to s)\\) is False</span>.</p>",
    "viQ": "<p>Chọn bộ giá trị \\(p, q, r, s\\) sao cho <span class='kw' data-k='1'>mệnh đề</span> <span class='kw' data-k='2'>\\((p \\to q) \\land (r \\to s)\\) có giá trị Sai</span>.</p>",
    "options": {
      "A": "None of the mentioned",
      "B": "\\(p = s = T, q = r = F\\)",
      "C": "\\(p = q = T, r = s = F\\)",
      "D": "\\(p = r = s = F, q = T\\)",
      "E": "\\(p = q = r = F, s = T\\)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép hội \\(A \\land B\\) sai khi ít nhất một trong hai vế sai; \\(p \\to q\\) sai khi \\(p = T, q = F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử B (\\(p=T, q=F, r=F, s=T\\)): \\((T \\to F) \\land (F \\to T) \\equiv F \\land T \\equiv F\\).</li>\n<li>C, D, E đều cho kết quả \\(T \\land T \\equiv T\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Chỉ tìm đáp án nào có cặp <code>T → F</code> ở <code>(p, q)</code> hoặc <code>(r, s)</code>!</li>\n</ul>"
  },
  {
    "id": 443,
    "code": "[C11-MAR-03]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số đỉnh trong của cây 3-phân đầy đủ có 101 lá.",
    "cheat": "Công thức cây \\(m\\)-phân đầy đủ: \\(l = (m - 1)i + 1\\). Thay \\(m = 3, l = 101\\):<br>\\(101 = 2i + 1 \\implies i = \\frac{100}{2} = \\mathbf{50}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>internal vertices</span> in a <span class='kw' data-k='2'>full 3-ary tree</span> with <span class='kw' data-k='3'>101 leaves</span>?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây 3-phân đầy đủ</span> có <span class='kw' data-k='3'>101 lá</span> thì có bao nhiêu <span class='kw' data-k='1'>đỉnh trong</span>?</p>",
    "options": {
      "A": "151",
      "B": "104",
      "C": "50",
      "D": "None of the other choices is correct",
      "E": "51"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong cây \\(m\\)-phân đầy đủ: \\(l = (m - 1)i + 1 \\implies i = \\frac{l - 1}{m - 1}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(i = \\frac{101 - 1}{3 - 1} = \\frac{100}{2} = 50\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm công thức tổng số đỉnh (\\(151\\) ở A):</strong> \\(n = 3(50) + 1 = 151\\) là tổng số đỉnh, còn đề hỏi số <em>đỉnh trong</em> (\\(i = 50\\))!</li>\n</ul>"
  },
  {
    "id": 444,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Xét tính đơn ánh và toàn ánh của hàm \\(f(n) = \\lfloor \\sqrt{n} \\rfloor\\).",
    "cheat": "• <strong>Không đơn ánh:</strong> \\(f(1) = \\lfloor 1 \\rfloor = 1\\) và \\(f(2) = \\lfloor \\sqrt{2} \\rfloor = 1\\) (trùng ảnh!).<br>• <strong>Toàn ánh:</strong> Với mọi \\(k \\in \\mathbb{N}\\), luôn chọn được \\(n = k^2\\) để \\(f(k^2) = k\\)!<br>\\(\\implies\\) <strong><code>f is onto but not one-to-one</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>function</span> \\(f: \\mathbb{N} \\to \\mathbb{N}\\) is given by <span class='kw' data-k='2'>\\(f(n) = \\lfloor \\sqrt{n} \\rfloor\\)</span>. Which statement is TRUE?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>hàm số</span> \\(f: \\mathbb{N} \\to \\mathbb{N}\\) xác định bởi <span class='kw' data-k='2'>\\(f(n) = \\lfloor \\sqrt{n} \\rfloor\\)</span>. Phát biểu nào ĐÚNG?</p>",
    "options": {
      "A": "f is one-to-one but not onto",
      "B": "f is onto but not one-to-one",
      "C": "f is bijection",
      "D": "f is neither one-to-one nor onto"
    },
    "viOptions": {
      "A": "f đơn ánh nhưng không toàn ánh",
      "B": "f toàn ánh nhưng không đơn ánh",
      "C": "f là song ánh",
      "D": "f không đơn ánh cũng không toàn ánh"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đơn ánh: mọi giá trị đích có tối đa 1 tạo ảnh. Toàn ánh: mọi giá trị đích có ít nhất 1 tạo ảnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1) = f(2) = f(3) = 1\\) \\(\\implies\\) không đơn ánh.</li>\n<li>Với mọi \\(k \\in \\mathbb{N}\\), chọn \\(n = k^2 \\in \\mathbb{N}\\) thì \\(f(k^2) = k\\) \\(\\implies\\) toàn ánh. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ nhanh với hàm \\(\\lfloor \\cdot \\rfloor\\):</strong> Hàm làm tròn xuống (như \\(\\lfloor n/2 \\rfloor\\) hay \\(\\lfloor \\sqrt{n} \\rfloor\\)) từ \\(\\mathbb{N} \\to \\mathbb{N}\\) thường gộp nhiều số vào 1 giá trị nên <em>toàn ánh nhưng không đơn ánh</em>!</li>\n</ul>"
  },
  {
    "id": 445,
    "code": "[C10-DEG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính số đỉnh từ số cạnh và bậc đều của đồ thị.",
    "cheat": "Định lý bắt tay: \\(4n = 2 \\times 10 = 20 \\implies n = \\mathbf{5}\\) đỉnh (đồ thị \\(K_5\\)) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>vertices</span> are needed to construct a graph with <span class='kw' data-k='2'>10 edges</span> in which every vertex is of <span class='kw' data-k='3'>degree 4</span>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>đỉnh</span> để dựng một đồ thị có <span class='kw' data-k='2'>10 cạnh</span> sao cho mọi đỉnh đều có <span class='kw' data-k='3'>bậc 4</span>?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý bắt tay: \\(\\sum_{v \\in V} \\deg(v) = 2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(4 \\cdot |V| = 2 \\cdot 10 = 20 \\implies |V| = 5\\) (ví dụ đồ thị đầy đủ \\(K_5\\)). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra khả thi:</strong> Với 5 đỉnh, bậc tối đa của đơn đồ thị là \\(5 - 1 = 4\\) nên hoàn toàn dựng được (\\(K_5\\))!</li>\n</ul>"
  },
  {
    "id": 446,
    "code": "[C11-COD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Mã hóa Huffman theo bảng tần suất cho trước.",
    "cheat": "Gộp 2 tần suất nhỏ nhất liên tiếp:<br>1. <code>B(0.1) + E(0.1) = 0.2</code><br>2. <code>D(0.15) + A(0.2) = 0.35</code><br>3. <code>0.2 + 0.35 = 0.55</code><br>4. <code>C(0.45) + 0.55 = 1.0</code><br>Độ dài bit: <code>C</code> dài 1 bit; <code>A, B, D, E</code> đều dài 3 bit.<br>Trung bình = \\(0.45(1) + 0.55(3) = 0.45 + 1.65 = \\mathbf{2.10}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Huffman coding</span> to encode these symbols with given <span class='kw' data-k='2'>frequencies</span></p><p><code>A: 0.2 &nbsp; B: 0.1 &nbsp; C: 0.45 &nbsp; D: 0.15 &nbsp; E: 0.1</code></p><p>What is the <span class='kw' data-k='3'>average number of bits</span> required to encode a character?</p>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>mã hóa Huffman</span> với <span class='kw' data-k='2'>tần suất</span> <code>A:0.2, B:0.1, C:0.45, D:0.15, E:0.1</code>. <span class='kw' data-k='3'>Số bit trung bình</span> cho mỗi ký tự là bao nhiêu?</p>",
    "options": {
      "A": "2.20",
      "B": "2.25",
      "C": "2.10",
      "D": "2.05"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Luôn gộp hai nút có tần suất nhỏ nhất hiện tại vào một nút cha mới có tần suất bằng tổng hai nút con.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>B(0.1) + E(0.1) = BE(0.2)</code>.</li>\n<li><code>D(0.15) + A(0.2) = DA(0.35)</code>.</li>\n<li><code>BE(0.2) + DA(0.35) = 0.55</code>, rồi gộp với <code>C(0.45)</code> thành gốc <code>1.0</code>.</li>\n<li><code>C</code> sâu 1; <code>A, B, D, E</code> sâu 3 \\(\\implies\\) trung bình = \\(0.45\\cdot 1 + (0.2 + 0.1 + 0.15 + 0.1)\\cdot 3 = 2.10\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gộp <code>BE(0.2)</code> với <code>D(0.15)</code> (cùng ra 0.35 rồi gộp với A):</strong> Thực tế cách nào cũng cho cây độ sâu <code>C(1), A(2 or 3)</code>? Chú ý nếu gộp <code>BE(0.2)+D(0.15)=0.35</code> rồi gộp với <code>A(0.2)</code> thì <code>B,E,D</code> sâu 4, <code>A</code> sâu 2, tổng = \\(0.45(1)+0.2(2)+0.35(4) = 2.25\\), nhưng theo thuật toán tham lam chuẩn phải gộp hai số <em>nhỏ nhất</em> là <code>D(0.15)</code> và <code>A(0.2)</code> (hoặc <code>BE(0.2)</code>) ở bước 2, không gộp 0.35 với 0.45 trước — ở bước 2 cặp nhỏ nhất là <code>(0.15, 0.2)</code> nên <code>0.15 + 0.2 = 0.35</code> và bước 3 gộp <code>0.2 + 0.35 = 0.55</code> cho tổng tối ưu <strong><code>2.10</code></strong>!</li>\n</ul>"
  },
  {
    "id": 447,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị \\(f(81)\\) từ hệ thức đệ quy chia 3.",
    "cheat": "Thế 4 nấc:<br>• \\(f(3) = 2(2) + 3 = 7\\)<br>• \\(f(9) = 2(7) + 9 = 23\\)<br>• \\(f(27) = 2(23) + 27 = 73\\)<br>• \\(f(81) = 2(73) + 81 = \\mathbf{227}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(f(81)\\) where \\(f\\) satisfies the <span class='kw' data-k='2'>recurrence relation</span></p><p>\\[f(n) = 2f(n/3) + n \\text{ with } f(1) = 2\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(f(81)\\) biết \\(f\\) thỏa mãn <span class='kw' data-k='2'>hệ thức truy hồi</span> \\(f(n) = 2f(n/3) + n\\) với \\(f(1) = 2\\).</p>",
    "options": {
      "A": "195",
      "B": "135",
      "C": "227",
      "D": "253",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tuần tự theo lũy thừa của 3: \\(f(1) \\to f(3) \\to f(9) \\to f(27) \\to f(81)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(3) = 2(2) + 3 = 7\\).</li>\n<li>\\(f(9) = 2(7) + 9 = 23\\).</li>\n<li>\\(f(27) = 2(23) + 27 = 73\\).</li>\n<li>\\(f(81) = 2(73) + 81 = 146 + 81 = 227\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(f(1) = 1\\):</strong> Nhớ đọc kỹ điều kiện đầu \\(f(1) = 2\\)!</li>\n</ul>"
  },
  {
    "id": 448,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Rút ra kết luận logic hợp lệ từ các tiền đề.",
    "cheat": "Lisa học cả Toán <strong>và</strong> Khoa học máy tính (CS). Mọi sinh viên CS đều có máy tính \\(\\implies\\) <strong><code>Lisa has a computer</code></strong>! (Còn \"Một số\" sinh viên Toán nói tiếng Pháp giỏi không suy ra được cho Lisa). <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>premises</span>:</p><p>\"Lisa is a mathematics and computer science major\",<br>\"Every computer science major has a computer\",<br>\"Some mathematics majors speak French very well\"</p><p>Which <span class='kw' data-k='2'>conclusion</span> can be implied?</p>",
    "viQ": "<p>Cho các <span class='kw' data-k='1'>tiền đề</span> về Lisa. <span class='kw' data-k='2'>Kết luận</span> nào được suy ra hợp lệ?</p>",
    "options": {
      "A": "Lisa has a computer",
      "B": "Lisa has a computer and speaks French very well",
      "C": "Lisa cannot speak French",
      "D": "Lisa has not a computer but speaks French very well"
    },
    "viOptions": {
      "A": "Lisa có một chiếc máy tính",
      "B": "Lisa có máy tính và nói tiếng Pháp rất giỏi",
      "C": "Lisa không thể nói tiếng Pháp",
      "D": "Lisa không có máy tính nhưng nói tiếng Pháp rất giỏi"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ lượng từ phổ biến (<em>Every</em>) kết hợp với cá thể cụ thể (Lisa) suy ra tính chất cho cá thể đó (<em>Universal Instantiation</em>).</li>\n<li>Từ lượng từ tồn tại (<em>Some</em>) không suy ra được cho một cá thể bất kỳ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lisa học ngành CS, mà mọi sinh viên CS đều có máy tính \\(\\implies\\) Lisa có máy tính.</li>\n<li>Chỉ có \"một số\" sinh viên Toán nói tiếng Pháp giỏi nên không kết luận được Lisa có nói tiếng Pháp giỏi hay không. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn B:</strong> Nhầm lẫn \"Some\" (tồn tại) thành \"Every\" (mọi).</li>\n</ul>"
  },
  {
    "id": 449,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Thứ tự 4 đỉnh đầu tiên được chọn trong thuật toán Dijkstra từ \\(G\\) đến \\(M\\).",
    "cheat": "Dijkstra từ <code>G</code>:<br>1. Chọn <strong><code>G(0)</code></strong> \\(\\to\\) cập nhật <code>H(1), K(4)</code>.<br>2. Chọn <strong><code>H(1)</code></strong> \\(\\to\\) cập nhật <code>K(1+1=2), I(1+8=9)</code>.<br>3. Chọn <strong><code>K(2)</code></strong> \\(\\to\\) cập nhật <code>I(2+1=3), L(2+3=5), J(2+5=7)</code>.<br>4. Chọn <strong><code>I(3)</code></strong> (nhỏ nhất trong <code>I(3), L(5), J(7)</code>).<br>4 đỉnh đầu tiên: <strong><code>G - H - K - I</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which are the <span class='kw' data-k='1'>first 4 vertices chosen</span> when using <span class='kw' data-k='2'>Dijkstra algorithm</span> to find the shortest path from <code>G</code> to <code>M</code>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"290\" height=\"170\" viewBox=\"0 0 290 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#312e81\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"26\" x2=\"95\" y2=\"28\"/><line x1=\"25\" y1=\"26\" x2=\"95\" y2=\"76\"/>\n    <line x1=\"95\" y1=\"28\" x2=\"155\" y2=\"30\"/><line x1=\"95\" y1=\"28\" x2=\"95\" y2=\"76\"/>\n    <line x1=\"95\" y1=\"76\" x2=\"155\" y2=\"30\"/><line x1=\"95\" y1=\"76\" x2=\"152\" y2=\"78\"/>\n    <line x1=\"155\" y1=\"30\" x2=\"152\" y2=\"78\"/><line x1=\"95\" y1=\"76\" x2=\"92\" y2=\"128\"/>\n    <line x1=\"152\" y1=\"78\" x2=\"92\" y2=\"128\"/><line x1=\"155\" y1=\"30\" x2=\"262\" y2=\"138\"/>\n    <line x1=\"152\" y1=\"78\" x2=\"262\" y2=\"138\"/><line x1=\"92\" y1=\"128\" x2=\"262\" y2=\"138\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"25\" cy=\"26\" r=\"3\"/><circle cx=\"95\" cy=\"28\" r=\"3\"/><circle cx=\"155\" cy=\"30\" r=\"3\"/>\n    <circle cx=\"95\" cy=\"76\" r=\"3\"/><circle cx=\"152\" cy=\"78\" r=\"3\"/>\n    <circle cx=\"92\" cy=\"128\" r=\"3\"/><circle cx=\"262\" cy=\"138\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-weight=\"bold\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"10\" y=\"26\">G</text><text x=\"92\" y=\"18\">H</text><text x=\"152\" y=\"20\">I</text>\n    <text x=\"76\" y=\"88\">K</text><text x=\"158\" y=\"82\">J</text>\n    <text x=\"76\" y=\"142\">L</text><text x=\"266\" y=\"152\">M</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" fill=\"#0f172a\">\n    <text x=\"58\" y=\"20\">1</text><text x=\"50\" y=\"64\">4</text><text x=\"122\" y=\"22\">8</text>\n    <text x=\"84\" y=\"56\">1</text><text x=\"120\" y=\"52\">1</text><text x=\"120\" y=\"72\">5</text>\n    <text x=\"159\" y=\"56\">2</text><text x=\"80\" y=\"106\">3</text><text x=\"118\" y=\"108\">6</text>\n    <text x=\"212\" y=\"80\">3</text><text x=\"200\" y=\"114\">3</text><text x=\"164\" y=\"148\">2</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Khi dùng <span class='kw' data-k='2'>thuật toán Dijkstra</span> tìm đường đi ngắn nhất từ <code>G</code> đến <code>M</code>, <span class='kw' data-k='1'>4 đỉnh đầu tiên được chọn</span> là gì?</p>",
    "options": {
      "A": "G - H - K - I",
      "B": "G - K - H - J",
      "C": "G - H - K - L",
      "D": "G - K - H - M",
      "E": "G - H - K - M"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dijkstra luôn chốt đỉnh chưa thăm có nhãn khoảng cách từ gốc nhỏ nhất ở mỗi bước.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. Chốt <code>G(0)</code> \\(\\to\\) <code>H(1), K(4)</code>.</li>\n<li>2. Chốt <code>H(1)</code> \\(\\to\\) <code>K(min(4, 1+1)=2), I(9)</code>.</li>\n<li>3. Chốt <code>K(2)</code> \\(\\to\\) <code>I(min(9, 2+1)=3), L(5), J(7)</code>.</li>\n<li>4. Chốt <code>I(3)</code>. Vậy thứ tự là <code>G - H - K - I</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không cập nhật lại nhãn cho <code>I</code> qua <code>K</code> (<code>I = 3</code>):</strong> Nếu giữ <code>I = 9</code> thì sẽ chọn nhầm <code>L(5)</code> thành đáp án C!</li>\n</ul>"
  },
  {
    "id": 450,
    "code": "[C4-GCD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Chạy tay thuật toán Euclid sau 2 vòng lặp.",
    "cheat": "Khởi tạo <code>x = 16, y = 573</code>:<br>• <strong>Lần 1:</strong> <code>r = 16 mod 573 = 16</code> \\(\\implies\\) <code>x = 573, y = 16</code>.<br>• <strong>Lần 2:</strong> <code>r = 573 mod 16 = 13</code> (vì \\(573 = 35\\cdot 16 + 13\\)) \\(\\implies\\) <strong><code>x = 16, y = 13</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Euclidean Algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure gcd(a, b: positive integers)\nx:= a\ny:= b\nwhile y &gt; 0\n    r:= x mod y\n    x:= y\n    y:= r\nreturn x {x is gcd(a, b)}</pre>\n<p>If \\(a = 16, b = 573\\), after the <span class='kw' data-k='2'>second iteration</span> of the loop, ____________</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán Euclid</span> trên. Nếu \\(a = 16, b = 573\\), sau <span class='kw' data-k='2'>lần lặp thứ hai</span> của vòng lặp thì giá trị <code>x, y</code> là gì?</p>",
    "options": {
      "A": "\\(x = 35, y = 13\\)",
      "B": "\\(x = 13, y = 3\\)",
      "C": "\\(x = 35, y = 16\\)",
      "D": "\\(x = 16, y = 13\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần lặp hoán đổi <code>(x, y) ← (y, x mod y)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ban đầu: <code>(16, 573)</code>.</li>\n<li>Sau lần 1: <code>(573, 16)</code>.</li>\n<li>Sau lần 2: <code>(16, 13)</code> vì \\(573 = 35\\cdot 16 + 13\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy thương 35 thay cho số bị chia 16 (chọn A):</strong> Gán <code>x := y</code> tức <code>x</code> nhận giá trị cũ của <code>y</code> (16), không phải thương 35!</li>\n</ul>"
  },
  {
    "id": 451,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính tiến và tính lùi từ hệ thức đệ quy.",
    "cheat": "Từ \\(f(3) = 18\\):<br>• Tính lùi \\(f(2)\\): \\(18 = 3f(2) + 6 \\implies 3f(2) = 12 \\implies f(2) = \\mathbf{4}\\).<br>• Tính tiến \\(f(4)\\): \\(f(4) = 3(18) + 6 = 54 + 6 = \\mathbf{60}\\).<br><strong>Chọn C</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(f(2)\\) and \\(f(4)\\) if <span class='kw' data-k='2'>\\(f(n) = 3f(n - 1) + 6\\)</span> and \\(f(3) = 18\\).</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(f(2)\\) và \\(f(4)\\) biết <span class='kw' data-k='2'>\\(f(n) = 3f(n - 1) + 6\\)</span> và \\(f(3) = 18\\).</p>",
    "options": {
      "A": "\\(f(2) = 4, f(4) = 54\\)",
      "B": "\\(f(2) = 6, f(4) = 54\\)",
      "C": "\\(f(2) = 4, f(4) = 60\\)",
      "D": "\\(f(2) = 6, f(4) = 60\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay \\(n = 3\\) để giải ngược ra \\(f(2)\\), và thay \\(n = 4\\) để tính \\(f(4)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(3) = 3f(2) + 6 \\implies 18 = 3f(2) + 6 \\implies f(2) = 4\\).</li>\n<li>\\(f(4) = 3f(3) + 6 = 3(18) + 6 = 60\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên cộng 6 ở \\(f(2)\\) hoặc \\(f(4)\\):</strong> Làm thiếu số hạng `+ 6` sẽ ra 6 hoặc 54!</li>\n</ul>"
  },
  {
    "id": 452,
    "code": "[C6-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số có 3 chữ số chia hết cho 2 hoặc 3.",
    "cheat": "Có đúng <strong>900</strong> số có 3 chữ số (<code>100..999</code>):<br>• Chia hết cho 2: \\(900/2 = 450\\)<br>• Chia hết cho 3: \\(900/3 = 300\\)<br>• Chia hết cho 6: \\(900/6 = 150\\)<br>Tổng = \\(450 + 300 - 150 = \\mathbf{600}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>3-digit numbers</span> that are <span class='kw' data-k='2'>divisible by 2 or 3</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số có 3 chữ số</span> <span class='kw' data-k='2'>chia hết cho 2 hoặc 3</span>?</p>",
    "options": {
      "A": "300",
      "B": "None of the other choices is correct",
      "C": "150",
      "D": "600",
      "E": "200"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong đoạn liên tiếp có độ dài chia hết cho \\(d\\), số các bội của \\(d\\) đúng bằng độ dài đoạn chia \\(d\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tập số có 3 chữ số \\(\\{100, \\dots, 999\\}\\) có \\(900\\) số.</li>\n<li>Số chia hết cho 2: \\(450\\); cho 3: \\(300\\); cho cả 2 và 3 (tức 6): \\(150\\).</li>\n<li>Theo bù trừ: \\(450 + 300 - 150 = 600\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo siêu nhanh:</strong> Cứ 6 số liên tiếp có 4 số chia hết cho 2 hoặc 3 (\\(\\frac{2}{3}\\) tổng số), nên \\(900 \\times \\frac{2}{3} = 600\\)!</li>\n</ul>"
  },
  {
    "id": 453,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm 3 đỉnh đầu tiên được chọn trong thuật toán Dijkstra từ \\(A\\) đến \\(Z\\).",
    "cheat": "Dijkstra từ <code>A</code>:<br>1. Chọn <strong><code>A(0)</code></strong> \\(\\to\\) cập nhật <code>B(2), C(9)</code>.<br>2. Chọn <strong><code>B(2)</code></strong> \\(\\to\\) cập nhật <code>E(2+3=5), D(2+7=9)</code>.<br>3. Chọn <strong><code>E(5)</code></strong> (nhỏ hơn <code>D(9), C(9)</code>).<br>3 đỉnh đầu tiên: <strong><code>A, B, E</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>Dijkstra algorithm</span> to find the shortest path from <code>A</code> to <code>Z</code>. What are the <span class='kw' data-k='2'>first three vertices chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"25\"/><line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"125\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"125\"/><line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"30\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"128\"/><line x1=\"75\" y1=\"125\" x2=\"175\" y2=\"128\"/>\n    <line x1=\"175\" y1=\"30\" x2=\"175\" y2=\"128\"/><line x1=\"175\" y1=\"30\" x2=\"225\" y2=\"78\"/>\n    <line x1=\"175\" y1=\"128\" x2=\"225\" y2=\"78\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"75\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"125\" r=\"3.5\"/>\n    <circle cx=\"175\" cy=\"30\" r=\"3.5\"/><circle cx=\"175\" cy=\"128\" r=\"3.5\"/><circle cx=\"225\" cy=\"78\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"11\" y=\"79\">A</text><text x=\"70\" y=\"16\">B</text><text x=\"64\" y=\"136\">C</text>\n    <text x=\"174\" y=\"21\">D</text><text x=\"181\" y=\"138\">E</text><text x=\"232\" y=\"82\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"42\" y=\"45\">2</text><text x=\"40\" y=\"112\">9</text><text x=\"63\" y=\"78\">8</text>\n    <text x=\"122\" y=\"21\">7</text><text x=\"112\" y=\"82\">3</text><text x=\"122\" y=\"139\">3</text>\n    <text x=\"163\" y=\"82\">4</text><text x=\"206\" y=\"48\">2</text><text x=\"206\" y=\"112\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm đường đi ngắn nhất từ <code>A</code> đến <code>Z</code>. <span class='kw' data-k='2'>Ba đỉnh đầu tiên được chọn</span> là gì?</p>",
    "options": {
      "A": "A, B, E",
      "B": "A, B, C",
      "C": "A, C, E",
      "D": "A, B, D",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước chốt đỉnh chưa thăm có khoảng cách tạm thời nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. <code>A(0)</code> \\(\\to\\) <code>B(2), C(9)</code>.</li>\n<li>2. <code>B(2)</code> \\(\\to\\) <code>E(5), D(9)</code>.</li>\n<li>3. <code>E(5)</code> (nhỏ nhất). Vậy 3 đỉnh đầu tiên là <code>A, B, E</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 3 giây:</strong> Từ <code>A</code> đi cạnh 2 sang <code>B</code>, từ <code>B</code> đi cạnh 3 sang <code>E</code> là nhẹ nhất!</li>\n</ul>"
  },
  {
    "id": 454,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ \"Mọi sinh viên lớp CS150 đều đã học Giải tích\".",
    "cheat": "\"Mọi sinh viên (<code>∀x</code>) thuộc lớp CS150 (<code>S(x, CS150)</code>) đều đã học Calculus (<code>→ Q(x, Calculus)</code>)\" \\(\\implies\\) <strong><code>∀x(S(x, CS150) → Q(x, Calculus))</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(Q(x, y)\\) be the statement \"Student \\(x\\) has studied subject \\(y\\)\", \\(S(x, z)\\) the statement \"Student \\(x\\) is in class \\(z\\)\".</p><p><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Every student in class CS150 has studied Calculus\"?</em></p><p>(i) \\(\\forall x(Q(x, \\text{Calculus}) \\to S(x, \\text{CS150}))\\)<br>(ii) \\(\\forall x(S(x, \\text{CS150}) \\to Q(x, \\text{Calculus}))\\)<br>(iii) \\(\\exists x(Q(x, \\text{Calculus}) \\to S(x, \\text{CS150}))\\)<br>(iv) \\(\\exists x(S(x, \\text{CS150}) \\to Q(x, \\text{Calculus}))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Mọi sinh viên trong lớp CS150 đều đã học Giải tích\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cấu trúc \"Mọi A đều là B\": \\(\\forall x (A(x) \\to B(x))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A(x)\\): \"trong lớp CS150\" = \\(S(x, \\text{CS150})\\).</li>\n<li>\\(B(x)\\): \"đã học Calculus\" = \\(Q(x, \\text{Calculus})\\).</li>\n<li>Suy ra \\(\\forall x(S(x, \\text{CS150}) \\to Q(x, \\text{Calculus}))\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược chiều kéo theo ở (i):</strong> Câu (i) nói \"Ai học Giải tích thì đều ở lớp CS150\" (sai nghĩa)!</li>\n</ul>"
  },
  {
    "id": 455,
    "code": "[C3-CMP-04]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đánh giá độ phức tạp hệ thức chia để trị bằng Định lý Thợ (<em>Master Theorem</em>).",
    "cheat": "\\(T(n) = 2T(n/2) + n^3\\):<br>• \\(a = 2, b = 2 \\implies n^{\\log_2 2} = n^1\\).<br>• Phần cộng thêm \\(n^3\\) lớn hơn hẳn \\(n^1\\) (trường hợp 3 Định lý Thợ) \\(\\implies T(n) = \\mathbf{O(n^3)}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(T(n)\\) be an increasing function such that <span class='kw' data-k='1'>\\(T(n) = 2T(n/2) + n^3\\)</span>. Choose the <span class='kw' data-k='2'>best answer</span>.</p><p>(i) \\(T(n) = O(n)\\)<br>(ii) \\(T(n) = O(n^2)\\)<br>(iii) \\(T(n) = O(n^3)\\)<br>(iv) \\(T(n) = O(n^2 \\log n)\\)</p>",
    "viQ": "<p>Cho hàm tăng \\(T(n)\\) thỏa <span class='kw' data-k='1'>\\(T(n) = 2T(n/2) + n^3\\)</span>. Chọn <span class='kw' data-k='2'>đáp án đúng nhất</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo Định lý Thợ (<em>Master Theorem</em>) cho \\(T(n) = aT(n/b) + f(n)\\): nếu \\(f(n) = \\Omega(n^{\\log_b a + \\varepsilon})\\) và thỏa điều kiện chính quy thì \\(T(n) = \\Theta(f(n))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = 2, b = 2 \\implies \\log_2 2 = 1\\).</li>\n<li>\\(f(n) = n^3\\) trội hơn hẳn \\(n^1\\), suy ra \\(T(n) = \\Theta(n^3) = O(n^3)\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 2 giây:</strong> Phần tự do \\(n^3\\) to hơn \\(n^{\\log_b a}\\) là lấy luôn \\(O(n^3)\\)!</li>\n</ul>"
  },
  {
    "id": 456,
    "code": "[C10-SCC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra tính liên thông mạnh (<em>Strongly Connected</em>) của đồ thị có hướng.",
    "cheat": "• <strong>\\(G_1\\)</strong> gồm 2 tam giác có hướng <strong>rời nhau hoàn toàn</strong> (chỗ cắt nhau không có đỉnh) \\(\\implies\\) không liên thông, nói gì liên thông mạnh!<br>• <strong>\\(G_2\\)</strong> là ngôi sao 5 cánh tạo thành đúng <strong>1 chu trình có hướng 5 đỉnh</strong> khép kín (<code>Đỉnh → Phải-dưới → Trái-trên → Phải-trên → Trái-dưới → Đỉnh</code>) \\(\\implies\\) <strong>Liên thông mạnh</strong>!<br>\\(\\implies\\) <strong><code>(ii) only</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>(See picture)<br>Which statement is <span class='kw' data-k='1'>correct</span>?</p><p>(i) \\(G_1\\) is <span class='kw' data-k='2'>strongly connected</span><br>(ii) \\(G_2\\) is strongly connected</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;flex-direction:column;gap:10px;align-items:center;\">\n<svg width=\"170\" height=\"175\" viewBox=\"0 0 170 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs><marker id=\"arr456a\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 2 L 8 5 L 1 8\" fill=\"none\" stroke=\"#115e59\" stroke-width=\"1.6\"/></marker></defs>\n  <g stroke=\"#115e59\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"85\" y1=\"16\" x2=\"148\" y2=\"122\" marker-end=\"url(#arr456a)\"/>\n    <line x1=\"148\" y1=\"122\" x2=\"22\" y2=\"122\" marker-end=\"url(#arr456a)\"/>\n    <line x1=\"22\" y1=\"122\" x2=\"85\" y2=\"16\" marker-end=\"url(#arr456a)\"/>\n    <line x1=\"22\" y1=\"46\" x2=\"148\" y2=\"46\" marker-end=\"url(#arr456a)\"/>\n    <line x1=\"148\" y1=\"46\" x2=\"85\" y2=\"152\" marker-end=\"url(#arr456a)\"/>\n    <line x1=\"85\" y1=\"152\" x2=\"22\" y2=\"46\" marker-end=\"url(#arr456a)\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"85\" cy=\"16\" r=\"3\"/><circle cx=\"148\" cy=\"122\" r=\"3\"/><circle cx=\"22\" cy=\"122\" r=\"3\"/>\n    <circle cx=\"22\" cy=\"46\" r=\"3\"/><circle cx=\"148\" cy=\"46\" r=\"3\"/><circle cx=\"85\" cy=\"152\" r=\"3\"/>\n  </g>\n  <text x=\"85\" y=\"170\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">G₁</text>\n</svg>\n<svg width=\"170\" height=\"175\" viewBox=\"0 0 170 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs><marker id=\"arr456b\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 2 L 8 5 L 1 8\" fill=\"none\" stroke=\"#115e59\" stroke-width=\"1.6\"/></marker></defs>\n  <g stroke=\"#115e59\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"85\" y1=\"16\" x2=\"144\" y2=\"128\" marker-end=\"url(#arr456b)\"/>\n    <line x1=\"144\" y1=\"128\" x2=\"24\" y2=\"54\" marker-end=\"url(#arr456b)\"/>\n    <line x1=\"24\" y1=\"54\" x2=\"148\" y2=\"56\" marker-end=\"url(#arr456b)\"/>\n    <line x1=\"148\" y1=\"56\" x2=\"24\" y2=\"126\" marker-end=\"url(#arr456b)\"/>\n    <line x1=\"24\" y1=\"126\" x2=\"85\" y2=\"16\" marker-end=\"url(#arr456b)\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"85\" cy=\"16\" r=\"3\"/><circle cx=\"144\" cy=\"128\" r=\"3\"/><circle cx=\"24\" cy=\"54\" r=\"3\"/>\n    <circle cx=\"148\" cy=\"56\" r=\"3\"/><circle cx=\"24\" cy=\"126\" r=\"3\"/>\n  </g>\n  <text x=\"85\" y=\"170\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">G₂</text>\n</svg>\n</div>",
    "viQ": "<p>Phát biểu nào <span class='kw' data-k='1'>đúng</span>? (i) \\(G_1\\) <span class='kw' data-k='2'>liên thông mạnh</span>; (ii) \\(G_2\\) liên thông mạnh.</p>",
    "options": {
      "A": "(i) only",
      "B": "(ii) only",
      "C": "None of the statements is correct",
      "D": "Both (i) and (ii)"
    },
    "viOptions": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Không có phát biểu nào đúng",
      "D": "Cả (i) và (ii)"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có hướng liên thông mạnh khi mọi cặp đỉnh đều có đường đi có hướng qua lại lẫn nhau (ví dụ tạo thành một chu trình có hướng qua tất cả các đỉnh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(G_1\\): gồm 2 tam giác tách rời nhau (giao điểm cạnh không có chấm đỏ đỉnh) \\(\\implies\\) không liên thông mạnh.</li>\n<li>\\(G_2\\): 5 cung tạo thành một chu trình có hướng khép kín đi qua cả 5 đỉnh \\(\\implies\\) liên thông mạnh. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng giao điểm ở ngôi sao 6 cánh là đỉnh:</strong> Chỉ chấm đỏ mới là đỉnh!</li>\n</ul>"
  },
  {
    "id": 457,
    "code": "[C6-CNT-04]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số phép cộng (<em>Additions</em>) trong thuật toán tìm giá trị lớn nhất.",
    "cheat": "Biến <code>t := t + 1</code> (1 phép cộng) chỉ chạy khi <code>aᵢ ≥ m</code> (tức gặp phần tử <strong>lớn hơn hoặc bằng</strong> kỷ lục hiện tại, tính từ <code>i = 2</code>)!<br>Dãy <code>[1, 2, 3, 6, 7, 7, 4, 8, 8, 6]</code>:<br>Các số phá/bằng kỷ lục từ vị trí thứ 2: <code>2, 3, 6, 7, 7, 8, 8</code> \\(\\implies\\) đúng <strong><code>7</code></strong> lần \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span>.</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure la (a₁, a₂, ..., aₙ: integers)\nm := a₁;\nt := 0\nfor i:= 2 to n\n    if (aᵢ ≥ m) then\n        m:=aᵢ;\n        t := t + 1</pre>\n<p>If input is the list <code>[1, 2, 3, 6, 7, 7, 4, 8, 8, 6]</code> then how many <span class='kw' data-k='2'>additions</span> are used?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên với đầu vào <code>[1, 2, 3, 6, 7, 7, 4, 8, 8, 6]</code>. Có bao nhiêu <span class='kw' data-k='2'>phép cộng</span> được thực hiện?</p>",
    "options": {
      "A": "5",
      "B": "None of the other choices is correct",
      "C": "7",
      "D": "8",
      "E": "10"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần điều kiện <code>aᵢ ≥ m</code> đúng, lệnh <code>t := t + 1</code> thực hiện 1 phép cộng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo <code>m = 1</code>. Duyệt từ <code>i = 2</code> đến <code>10</code>:</li>\n<li><code>2≥1</code> (1), <code>3≥2</code> (2), <code>6≥3</code> (3), <code>7≥6</code> (4), <code>7≥7</code> (5), <code>4≥7</code> (bỏ), <code>8≥7</code> (6), <code>8≥8</code> (7), <code>6≥8</code> (bỏ).</li>\n<li>Tổng = \\(7\\) phép cộng. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy bỏ qua dấu bằng ở <code>7 ≥ 7</code> và <code>8 ≥ 8</code> (ra 5 ở A):</strong> Chú ý dấu <code>≥</code> lấy cả trường hợp bằng!</li>\n</ul>"
  },
  {
    "id": 458,
    "code": "[C10-DEG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính số đỉnh từ số cạnh và bậc đều 3.",
    "cheat": "Định lý bắt tay: \\(3n = 2 \\times 6 = 12 \\implies n = \\mathbf{4}\\) đỉnh (đồ thị \\(K_4\\)) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>vertices</span> are needed to construct a graph with <span class='kw' data-k='2'>6 edges</span> in which every vertex is of <span class='kw' data-k='3'>degree 3</span>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>đỉnh</span> để dựng một đồ thị có <span class='kw' data-k='2'>6 cạnh</span> mà mọi đỉnh đều có <span class='kw' data-k='3'>bậc 3</span>?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý bắt tay: \\(\\sum \\deg(v) = 2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(3 \\cdot |V| = 2 \\cdot 6 = 12 \\implies |V| = 4\\) (\\(K_4\\)). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Đồ thị \\(K_4\\) là tứ diện: 4 đỉnh, 6 cạnh, mọi đỉnh bậc 3!</li>\n</ul>"
  },
  {
    "id": 459,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Nhận biết cây (<em>Tree</em>) và chu trình đơn (<em>Simple Circuit</em>) qua hình vẽ.",
    "cheat": "Soi từng hình:<br>• <strong>\\(T_1\\)</strong>: 4 đỉnh <code>Trên-trái, Giữa-dưới, Trên-phải, Phải-dưới</code> tạo thành một <strong>chu trình 4 cạnh</strong> khép kín \\(\\implies T_1\\) có chu trình đơn nên <strong>không phải cây</strong>!<br>• <strong>\\(T_2\\)</strong>: 6 đỉnh, 5 cạnh, liên thông và không có chu trình (là cây).<br>\\(\\implies\\) <strong><code>T₁ has a simple circuit, so it is not a tree</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which statement is <span class='kw' data-k='1'>true</span> about the following <span class='kw' data-k='2'>graphs</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;flex-direction:column;gap:10px;align-items:center;\">\n<svg width=\"200\" height=\"115\" viewBox=\"0 0 200 115\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"25\" y1=\"20\" x2=\"25\" y2=\"80\"/><line x1=\"25\" y1=\"20\" x2=\"100\" y2=\"80\"/><line x1=\"25\" y1=\"20\" x2=\"175\" y2=\"80\"/>\n    <line x1=\"100\" y1=\"20\" x2=\"25\" y2=\"80\"/><line x1=\"100\" y1=\"20\" x2=\"175\" y2=\"20\"/>\n    <line x1=\"175\" y1=\"20\" x2=\"100\" y2=\"80\"/><line x1=\"175\" y1=\"20\" x2=\"175\" y2=\"80\"/>\n    <line x1=\"25\" y1=\"80\" x2=\"100\" y2=\"80\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"25\" cy=\"20\" r=\"3\"/><circle cx=\"100\" cy=\"20\" r=\"3\"/><circle cx=\"175\" cy=\"20\" r=\"3\"/>\n    <circle cx=\"25\" cy=\"80\" r=\"3\"/><circle cx=\"100\" cy=\"80\" r=\"3\"/><circle cx=\"175\" cy=\"80\" r=\"3\"/>\n  </g>\n  <text x=\"100\" y=\"106\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">T₁</text>\n</svg>\n<svg width=\"200\" height=\"115\" viewBox=\"0 0 200 115\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"25\" y1=\"20\" x2=\"25\" y2=\"80\"/><line x1=\"25\" y1=\"20\" x2=\"175\" y2=\"80\"/>\n    <line x1=\"100\" y1=\"20\" x2=\"25\" y2=\"80\"/><line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"80\"/>\n    <line x1=\"175\" y1=\"20\" x2=\"100\" y2=\"80\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"25\" cy=\"20\" r=\"3\"/><circle cx=\"100\" cy=\"20\" r=\"3\"/><circle cx=\"175\" cy=\"20\" r=\"3\"/>\n    <circle cx=\"25\" cy=\"80\" r=\"3\"/><circle cx=\"100\" cy=\"80\" r=\"3\"/><circle cx=\"175\" cy=\"80\" r=\"3\"/>\n  </g>\n  <text x=\"100\" y=\"106\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">T₂</text>\n</svg>\n</div>",
    "viQ": "<p>Phát biểu nào <span class='kw' data-k='1'>đúng</span> về hai <span class='kw' data-k='2'>đồ thị</span> sau?</p>",
    "options": {
      "A": "\\(T_1\\) is connected and has no simple circuits, so it is a tree.",
      "B": "\\(T_2\\) has a simple circuit, so it is not a tree.",
      "C": "\\(T_2\\) is not connected, so it is not a tree.",
      "D": "\\(T_1\\) has a simple circuit, so it is not a tree."
    },
    "viOptions": {
      "A": "T₁ liên thông và không có chu trình đơn nên là một cây.",
      "B": "T₂ có chu trình đơn nên không phải là cây.",
      "C": "T₂ không liên thông nên không phải là cây.",
      "D": "T₁ có chu trình đơn nên không phải là cây."
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây là đồ thị vô hướng <strong>liên thông</strong> và <strong>không có chu trình đơn</strong> (với \\(n\\) đỉnh thì luôn có đúng \\(n - 1\\) cạnh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(T_1\\) có 6 đỉnh nhưng có tới 6 cạnh (chứa chu trình 4 đỉnh <code>TL - BM - TR - BR - TL</code>) \\(\\implies\\) không phải cây.</li>\n<li>\\(T_2\\) có 6 đỉnh, 5 cạnh, liên thông và không chu trình \\(\\implies\\) là cây. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đếm số cạnh:</strong> 6 đỉnh mà có 6 cạnh (\\(T_1\\)) thì chắc chắn có ít nhất 1 chu trình!</li>\n</ul>"
  },
  {
    "id": 460,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra tính đẳng cấu (<em>Isomorphism</em>) giữa các cặp đồ thị.",
    "cheat": "• <strong>(i) \\(G_1, G_2\\):</strong> Đếm bậc đỉnh! \\(G_1\\) có đỉnh giữa-trái bậc <strong>4</strong>, còn \\(G_2\\) có bậc tối đa là <strong>3</strong> (dãy bậc <code>3,3,3,3,2</code>) \\(\\implies\\) <strong>KHÔNG</strong> đẳng cấu!<br>• <strong>(ii) \\(H_1, H_2\\):</strong> Cả hai đều có 6 đỉnh, 7 cạnh, đúng 2 đỉnh bậc 3 (<code>BL, TR</code>) nối với nhau bởi <strong>2 đường dài 2</strong> và <strong>1 đường dài 3</strong> \\(\\implies\\) <strong>ĐẲNG CẤU</strong>!<br>\\(\\implies\\) Chỉ có <strong>(ii)</strong> đúng \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>(See picture)<br>Which <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>correct</span>?</p>\n<p>(i) \\(G_1\\) and \\(G_2\\) are <span class='kw' data-k='3'>isomorphic</span><br>(ii) \\(H_1\\) and \\(H_2\\) are isomorphic</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:grid;grid-template-columns:repeat(2,144px);gap:10px;justify-content:center;\">\n<svg width=\"144\" height=\"142\" viewBox=\"0 0 144 142\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"72\" y1=\"16\" x2=\"22\" y2=\"58\"/><line x1=\"72\" y1=\"16\" x2=\"122\" y2=\"58\"/>\n    <line x1=\"22\" y1=\"58\" x2=\"122\" y2=\"58\"/><line x1=\"22\" y1=\"58\" x2=\"22\" y2=\"108\"/>\n    <line x1=\"122\" y1=\"58\" x2=\"122\" y2=\"108\"/><line x1=\"22\" y1=\"108\" x2=\"122\" y2=\"108\"/>\n    <line x1=\"22\" y1=\"58\" x2=\"122\" y2=\"108\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"72\" cy=\"16\" r=\"3\"/><circle cx=\"22\" cy=\"58\" r=\"3\"/><circle cx=\"122\" cy=\"58\" r=\"3\"/>\n    <circle cx=\"22\" cy=\"108\" r=\"3\"/><circle cx=\"122\" cy=\"108\" r=\"3\"/>\n  </g>\n  <text x=\"72\" y=\"132\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">G<tspan dy=\"3\" font-size=\"11\">1</tspan></text>\n</svg>\n<svg width=\"144\" height=\"142\" viewBox=\"0 0 144 142\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"72\" y1=\"16\" x2=\"22\" y2=\"58\"/><line x1=\"72\" y1=\"16\" x2=\"122\" y2=\"58\"/>\n    <line x1=\"22\" y1=\"58\" x2=\"22\" y2=\"108\"/><line x1=\"122\" y1=\"58\" x2=\"122\" y2=\"108\"/>\n    <line x1=\"22\" y1=\"108\" x2=\"122\" y2=\"108\"/>\n    <line x1=\"22\" y1=\"58\" x2=\"122\" y2=\"108\"/><line x1=\"122\" y1=\"58\" x2=\"22\" y2=\"108\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"72\" cy=\"16\" r=\"3\"/><circle cx=\"22\" cy=\"58\" r=\"3\"/><circle cx=\"122\" cy=\"58\" r=\"3\"/>\n    <circle cx=\"22\" cy=\"108\" r=\"3\"/><circle cx=\"122\" cy=\"108\" r=\"3\"/>\n  </g>\n  <text x=\"72\" y=\"132\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">G<tspan dy=\"3\" font-size=\"11\">2</tspan></text>\n</svg>\n<svg width=\"144\" height=\"142\" viewBox=\"0 0 144 142\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"24\" y1=\"16\" x2=\"120\" y2=\"16\"/><line x1=\"120\" y1=\"16\" x2=\"120\" y2=\"106\"/>\n    <line x1=\"120\" y1=\"106\" x2=\"24\" y2=\"106\"/><line x1=\"24\" y1=\"106\" x2=\"24\" y2=\"16\"/>\n    <line x1=\"24\" y1=\"106\" x2=\"48\" y2=\"40\"/><line x1=\"48\" y1=\"40\" x2=\"74\" y2=\"82\"/>\n    <line x1=\"74\" y1=\"82\" x2=\"120\" y2=\"16\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"24\" cy=\"16\" r=\"3\"/><circle cx=\"120\" cy=\"16\" r=\"3\"/>\n    <circle cx=\"120\" cy=\"106\" r=\"3\"/><circle cx=\"24\" cy=\"106\" r=\"3\"/>\n    <circle cx=\"48\" cy=\"40\" r=\"3\"/><circle cx=\"74\" cy=\"82\" r=\"3\"/>\n  </g>\n  <text x=\"72\" y=\"132\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">H<tspan dy=\"3\" font-size=\"11\">1</tspan></text>\n</svg>\n<svg width=\"144\" height=\"142\" viewBox=\"0 0 144 142\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"24\" y1=\"106\" x2=\"24\" y2=\"16\"/><line x1=\"24\" y1=\"16\" x2=\"42\" y2=\"40\"/>\n    <line x1=\"42\" y1=\"40\" x2=\"120\" y2=\"16\"/><line x1=\"24\" y1=\"106\" x2=\"120\" y2=\"16\"/>\n    <line x1=\"24\" y1=\"106\" x2=\"120\" y2=\"106\"/><line x1=\"120\" y1=\"106\" x2=\"120\" y2=\"16\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"24\" cy=\"16\" r=\"3\"/><circle cx=\"120\" cy=\"16\" r=\"3\"/>\n    <circle cx=\"120\" cy=\"106\" r=\"3\"/><circle cx=\"24\" cy=\"106\" r=\"3\"/>\n    <circle cx=\"42\" cy=\"40\" r=\"3\"/><circle cx=\"84\" cy=\"49.75\" r=\"3\"/>\n  </g>\n  <text x=\"72\" y=\"132\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">H<tspan dy=\"3\" font-size=\"11\">2</tspan></text>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào sau đây <span class='kw' data-k='2'>đúng</span>?<br>(i) \\(G_1\\) và \\(G_2\\) <span class='kw' data-k='3'>đẳng cấu</span><br>(ii) \\(H_1\\) và \\(H_2\\) đẳng cấu</p>",
    "options": {
      "A": "(i) and (ii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the statements is correct"
    },
    "viOptions": {
      "A": "(i) và (ii)",
      "D": "Không có phát biểu nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu phải có cùng số đỉnh, cùng số cạnh và <strong>cùng dãy bậc đỉnh</strong> (bảo toàn cấu trúc đường đi).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Xét \\(G_1, G_2\\): \\(G_1\\) có dãy bậc \\((4, 3, 3, 2, 2)\\) còn \\(G_2\\) có dãy bậc \\((3, 3, 3, 3, 2)\\) \\(\\implies\\) <strong>(i) Sai</strong>.</li>\n<li>Xét \\(H_1, H_2\\): Cả hai đều có 6 đỉnh, 7 cạnh, 2 đỉnh bậc 3 là góc dưới-trái (<code>BL</code>) và góc trên-phải (<code>TR</code>), giữa chúng có 2 đường đi độ dài 2 và 1 đường đi độ dài 3 \\(\\implies\\) <strong>(ii) Đúng</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn hình \\(H_2\\) tưởng mất cạnh trên cùng nên không đẳng cấu với \\(H_1\\):</strong> Thực chất cạnh trên-trái→trên-phải trong \\(H_1\\) tương ứng với cạnh chéo có 1 đỉnh chia đôi trong \\(H_2\\), còn đường gấp khúc 3 cạnh trong \\(H_1\\) tương ứng với đường viền trên-trái của \\(H_2\\)!</li>\n</ul>"
  },
  {
    "id": 461,
    "code": "[C10-ISO-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đơn đồ thị không đẳng cấu với 5 đỉnh và 3 cạnh.",
    "cheat": "Liệt kê đủ 4 dãy bậc đỉnh có tổng \\(2 \\times 3 = 6\\) trên 5 đỉnh:<br>1. <code>(3,1,1,1,0)</code>: sao \\(K_{1,3} \\cup K_1\\)<br>2. <code>(2,2,2,0,0)</code>: tam giác \\(K_3 \\cup 2K_1\\)<br>3. <code>(2,2,1,1,0)</code>: đường đi \\(P_4 \\cup K_1\\)<br>4. <code>(2,1,1,1,1)</code>: \\(P_3 \\cup P_2\\)<br>Tổng cộng = <strong><code>4</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>non-isomorphic simple graphs</span> with <span class='kw' data-k='2'>5 vertices and 3 edges</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đơn đồ thị không đẳng cấu</span> với <span class='kw' data-k='2'>5 đỉnh và 3 cạnh</span>?</p>",
    "options": {
      "A": "3",
      "B": "None of the other choices is correct",
      "C": "2",
      "D": "1",
      "E": "4"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phân hoạch tổng bậc \\(2|E| = 6\\) thành tối đa 5 số nguyên dương (mỗi bậc \\(\\le 4\\)) sao cho tạo được đơn đồ thị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bậc lớn nhất 3: <code>(3, 1, 1, 1, 0)</code> \\(\\to K_{1,3} \\cup K_1\\).</li>\n<li>Bậc lớn nhất 2: <code>(2, 2, 2, 0, 0)</code> \\(\\to K_3 \\cup 2K_1\\); <code>(2, 2, 1, 1, 0)</code> \\(\\to P_4 \\cup K_1\\); <code>(2, 1, 1, 1, 1)</code> \\(\\to P_3 \\cup P_2\\).</li>\n<li>Bậc lớn nhất 1 cần ít nhất 6 đỉnh cho 3 cạnh (loại). Tổng có \\(4\\) đồ thị. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đồ thị không liên thông (chỉ đếm 2 hoặc 3):</strong> Đề chỉ nói <em>simple graphs</em>, không yêu cầu liên thông!</li>\n</ul>"
  },
  {
    "id": 462,
    "code": "[C4-PRG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính số giả ngẫu nhiên theo công thức đồng dư tuyến tính.",
    "cheat": "Tính từng bước mod 13:<br>• \\(x_0 = 4\\)<br>• \\(x_1 = (6\\cdot 4 + 5) \\bmod 13 = 29 \\bmod 13 = 3\\)<br>• \\(x_2 = (6\\cdot 3 + 5) \\bmod 13 = 23 \\bmod 13 = 10\\)<br>• \\(x_3 = (6\\cdot 10 + 5) \\bmod 13 = 65 \\bmod 13 = 0\\)<br>• \\(x_4 = (6\\cdot 0 + 5) \\bmod 13 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>A <span class='kw' data-k='1'>sequence of pseudorandom numbers</span> is generated as follows<br>\\(x_0 = 4\\)<br>\\(x_n = (6x_{n-1} + 5) \\bmod 13\\) for \\(n &gt; 0\\)<br>Find <span class='kw' data-k='2'>\\(x_4\\)</span>.</p>",
    "viQ": "<p>Một <span class='kw' data-k='1'>dãy số giả ngẫu nhiên</span> được sinh bởi \\(x_0 = 4\\), \\(x_n = (6x_{n-1} + 5) \\bmod 13\\). Tìm <span class='kw' data-k='2'>\\(x_4\\)</span>.</p>",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng tuần tự công thức truy hồi \\(x_n = (6x_{n-1} + 5) \\bmod 13\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x_1 = 29 \\bmod 13 = 3\\), \\(x_2 = 23 \\bmod 13 = 10\\), \\(x_3 = 65 \\bmod 13 = 0\\), \\(x_4 = 5 \\bmod 13 = 5\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra nhanh:</strong> \\(65 = 5 \\times 13 \\implies x_3 = 0\\), nên bước cuối ra thẳng hằng số cộng \\(5\\)!</li>\n</ul>"
  },
  {
    "id": 463,
    "code": "[C4-LCM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm bội chung nhỏ nhất \\(\\operatorname{lcm}(m, n)\\) khi biết \\(m\\) và tích \\(mn\\).",
    "cheat": "Tính \\(n = \\frac{mn}{m} = 2^4 \\cdot 7^{8-5} \\cdot 11^{26-12} \\cdot 13^{90-90} = 2^4 \\cdot 7^3 \\cdot 11^{14}\\).<br>Lấy <strong>số mũ MAX</strong> từng thừa số của \\(m\\) và \\(n\\):<br>\\(\\operatorname{lcm}(m, n) = \\mathbf{2^4 \\cdot 7^5 \\cdot 11^{14} \\cdot 13^{90}}\\).<br>Không khớp (i)–(iv) nào \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Let \\(m = 7^5 \\cdot 11^{12} \\cdot 13^{90}\\) and \\(mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}\\). Find <span class='kw' data-k='1'>\\(\\operatorname{lcm}(m, n)\\)</span>.</p><p>(i) \\(2^4 \\cdot 7^8 \\cdot 11^{12} \\cdot 13^{90}\\)<br>(ii) \\(7^8 \\cdot 11^{18} \\cdot 13^{90}\\)<br>(iii) \\(7^5 \\cdot 11^{12} \\cdot 13^{90}\\)<br>(iv) \\(2^4 \\cdot 7^5 \\cdot 11^{20} \\cdot 13^{90}\\)</p>",
    "viQ": "<p>Cho \\(m = 7^5 \\cdot 11^{12} \\cdot 13^{90}\\) và \\(mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}\\). Tìm <span class='kw' data-k='1'>\\(\\operatorname{lcm}(m, n)\\)</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ \\(mn\\) và \\(m\\), suy ra \\(n\\) bằng cách lấy hiệu số mũ, rồi lấy \\(\\max\\) số mũ từng thừa số nguyên tố để tìm \\(\\operatorname{lcm}(m, n)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = 2^4 \\cdot 7^3 \\cdot 11^{14}\\).</li>\n<li>\\(\\operatorname{lcm}(m, n) = 2^{\\max(0,4)} \\cdot 7^{\\max(5,3)} \\cdot 11^{\\max(12,14)} \\cdot 13^{\\max(90,0)} = 2^4 \\cdot 7^5 \\cdot 11^{14} \\cdot 13^{90}\\).</li>\n<li>Cả (i), (ii), (iii), (iv) đều sai số mũ. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tích \\(mn\\) làm \\(\\operatorname{lcm}\\) hoặc nhầm số mũ 11:</strong> Phải chia lấy \\(n\\) trước rồi mới so sánh \\(\\max\\) từng cơ số!</li>\n</ul>"
  },
  {
    "id": 464,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Kiểm tra hàm KHÔNG thuộc lớp độ phức tạp \\(O(x^3)\\).",
    "cheat": "So sánh bậc tăng khi \\(x \\to \\infty\\):<br>• (i) \\(\\log^{2010} x\\): hàm log luôn nhỏ hơn mọi lũy thừa \\(x^\\epsilon\\) \\(\\implies O(x^3)\\)<br>• <strong>(ii) \\(\\frac{x^5 + 2}{x \\log x - 4} \\sim \\frac{x^4}{\\log x}\\)</strong>: bậc \\(x^4/\\log x\\) lớn hơn hẳn \\(x^3\\) \\(\\implies\\) <strong>KHÔNG</strong> là \\(O(x^3)\\)!<br>• (iii) \\(2x^2 + x - 1 = O(x^2) \\subseteq O(x^3)\\)<br><strong>Chọn C</strong>!",
    "q": "<p>Which function is <span class='kw' data-k='1'>NOT \\(O(x^3)\\)</span>?</p><p>(i) \\(\\log^{2010} x\\)<br>(ii) \\(\\frac{x^5 + 2}{x \\log x - 4}\\)<br>(iii) \\(2x^2 + x - 1\\)</p>",
    "viQ": "<p>Hàm nào sau đây <span class='kw' data-k='1'>KHÔNG phải \\(O(x^3)\\)</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(f(x) = O(x^3)\\) khi và chỉ khi \\(\\limsup_{x \\to \\infty} \\frac{|f(x)|}{x^3} < \\infty\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lim_{x \\to \\infty} \\frac{\\log^{2010} x}{x^3} = 0\\) \\(\\implies\\) (i) là \\(O(x^3)\\).</li>\n<li>\\(\\lim_{x \\to \\infty} \\frac{x^5 + 2}{x^3(x \\log x - 4)} = \\lim_{x \\to \\infty} \\frac{x}{\\log x} = \\infty\\) \\(\\implies\\) (ii) không là \\(O(x^3)\\).</li>\n<li>(iii) là đa thức bậc 2 \\(\\implies O(x^3)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy số mũ 2010 ở (i) tưởng to hơn \\(x^3\\):</strong> \\(\\log^{2010} x\\) vẫn là đa thức của \\(\\log x\\), luôn thua cả \\(x^{0.001}\\) khi \\(x\\) đủ lớn!</li>\n</ul>"
  },
  {
    "id": 465,
    "code": "[C3-ALG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép cộng trong vòng lặp lồng nhau (biến \\(j\\) không reset).",
    "cheat": "Với \\(n = 9 \\implies \\sqrt{n} = 3,\\; \\sqrt{n}/2 = 1.5\\). Chú ý <strong><code>j := 0</code> nằm NGOÀI</strong> vòng lặp!<br>• Vòng ngoài <code>i = 0, 1, 2</code> (3 lần): mỗi lần có 2 phép cộng (<code>sum+1</code>, <code>i+1</code>) \\(\\to 3 \\times 2 = 6\\).<br>• Vòng trong chỉ chạy ở lần đầu khi <code>j = 0, 1</code> (2 lần): mỗi lần 2 phép cộng (<code>j+1</code>, <code>sum+1</code>) \\(\\to 2 \\times 2 = 4\\).<br>Tổng = \\(6 + 4 = \\mathbf{10}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure TT(n: integer)\nsum:=0\ni:=0\nj:=0\nwhile (i &lt; √n)\n    sum:=sum+1\n    i:=i+1\n    while (j &lt; √n / 2)\n        j:=j+1\n        sum:=sum+1\nPrint(sum)</pre>\n<p>If \\(n = 9\\), how many <span class='kw' data-k='2'>additions</span> are required?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Nếu \\(n = 9\\), cần bao nhiêu <span class='kw' data-k='2'>phép cộng</span>?</p>",
    "options": {
      "A": "10",
      "B": "8",
      "C": "6",
      "D": "12",
      "E": "14"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì <code>j := 0</code> không nằm trong vòng lặp ngoài nên vòng lặp trong chỉ thực thi khi \\(j\\) chưa đạt ngưỡng \\(\\sqrt{n}/2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\sqrt{9} = 3\\), \\(\\sqrt{9}/2 = 1.5\\).</li>\n<li>Vòng ngoài chạy 3 lần (\\(i = 0, 1, 2\\)): \\(3 \\times 2 = 6\\) phép cộng.</li>\n<li>Vòng trong chạy 2 lần ở lượt \\(i = 0\\) (\\(j = 0 \\to 1 \\to 2\\)): \\(2 \\times 2 = 4\\) phép cộng. Các lượt \\(i = 1, 2\\) có \\(j = 2 \\not< 1.5\\) nên bỏ qua.</li>\n<li>Tổng = \\(6 + 4 = 10\\) phép cộng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng <code>j</code> được reset mỗi vòng ngoài:</strong> Nhìn kỹ vị trí dòng <code>j:=0</code> nằm trước cả <code>while (i &lt; √n)</code>!</li>\n</ul>"
  },
  {
    "id": 466,
    "code": "[C10-SCC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số thành phần liên thông mạnh (<em>Strongly Connected Components</em>) của đồ thị có hướng.",
    "cheat": "Soi vòng khép kín mũi tên:<br>1. <strong><code>{a, d, e}</code></strong>: \\(a \\to e \\to d \\to e \\to a\\) (đi qua lại hết được) \\(\\to\\) 1 SCC.<br>2. <strong><code>{c}</code></strong>: từ \\(d \\to c\\) được nhưng \\(c\\) chỉ đi tới \\(b\\), không quay lại được \\(\\to\\) 1 SCC.<br>3. <strong><code>{b}</code></strong>: đỉnh chìm (chỉ có mũi tên đi vào) \\(\\to\\) 1 SCC.<br>Tổng = <strong><code>3</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strongly connected components</span> does this <span class='kw' data-k='2'>directed graph</span> have?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"170\" viewBox=\"0 0 260 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs>\n    <marker id=\"arr466\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\">\n      <polygon points=\"0,1 6,3.5 0,6\" fill=\"#0f172a\"/>\n    </marker>\n  </defs>\n  <g stroke=\"#0f172a\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arr466)\">\n    <line x1=\"45\" y1=\"36\" x2=\"114\" y2=\"38\"/>\n    <line x1=\"210\" y1=\"40\" x2=\"128\" y2=\"38\"/>\n    <line x1=\"120\" y1=\"120\" x2=\"206\" y2=\"45\"/>\n    <path d=\"M 42,42 Q 30,80 42,114\"/>\n    <path d=\"M 48,114 Q 60,80 48,42\"/>\n    <path d=\"M 50,124 Q 82,135 114,124\"/>\n    <path d=\"M 114,116 Q 82,105 50,116\"/>\n    <path d=\"M 42,122 C 22,122 22,148 42,144 C 50,142 50,132 46,125\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"45\" cy=\"36\" r=\"3.2\"/><circle cx=\"121\" cy=\"38\" r=\"3.2\"/><circle cx=\"210\" cy=\"40\" r=\"3.2\"/>\n    <circle cx=\"45\" cy=\"120\" r=\"3.2\"/><circle cx=\"120\" cy=\"120\" r=\"3.2\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"48\" y=\"24\">a</text><text x=\"122\" y=\"54\">b</text><text x=\"205\" y=\"25\">c</text>\n    <text x=\"48\" y=\"140\">e</text><text x=\"118\" y=\"142\">d</text>\n    <text x=\"72\" y=\"160\" font-size=\"15\">G</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='2'>Đồ thị có hướng</span> này có bao nhiêu <span class='kw' data-k='1'>thành phần liên thông mạnh</span>?</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thành phần liên thông mạnh (SCC) là tập con cực đại các đỉnh mà mọi cặp đỉnh trong đó đều có đường đi tới nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a \\leftrightarrow e \\leftrightarrow d\\) tạo thành 1 SCC: <code>{a, d, e}</code>.</li>\n<li>\\(c\\) nhận cạnh từ \\(d\\) nhưng chỉ đi ra \\(b\\), không quay lại được \\(\\{a,d,e\\}\\) \\(\\implies\\) <code>{c}</code> là 1 SCC.</li>\n<li>\\(b\\) không có cạnh đi ra \\(\\implies\\) <code>{b}</code> là 1 SCC.</li>\n<li>Tổng cộng có 3 SCC. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gộp <code>c</code> và <code>b</code> thành 1 SCC:</strong> Giữa <code>c</code> và <code>b</code> chỉ có cạnh 1 chiều \\(c \\to b\\) nên không thể liên thông mạnh!</li>\n</ul>"
  },
  {
    "id": 467,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Kiểm tra phần tử thuộc tập hợp đệ quy bằng bất biến chia hết.",
    "cheat": "Mỗi bước cộng <code>(2, 3)</code> hoặc <code>(3, 2)</code> đều làm tổng hai tọa độ <strong><code>a + b</code> tăng thêm 5</strong>! Từ <code>(0, 0)</code> \\(\\implies a + b\\) bắt buộc phải <strong>chia hết cho 5</strong>:<br>• A <code>8+15=23</code> (Loại)<br>• B <code>12+15=27</code> (Loại)<br>• <strong>C <code>10+15=25</code></strong> (Chia hết cho 5! Chọn \\(5 \\times (2, 3)\\))<br>• D <code>9+15=24</code> (Loại)<br><strong>Chọn C</strong>!",
    "q": "<p>Let \\(S\\) be the subset of the set of ordered pairs of integers <span class='kw' data-k='1'>defined recursively</span> by<br><strong>Basis step:</strong> \\((0, 0) \\in S\\).<br><strong>Recursive step:</strong> If \\((a, b) \\in S\\), then \\((a + 2, b + 3) \\in S\\) and \\((a + 3, b + 2) \\in S\\).</p><p>Which <span class='kw' data-k='2'>element</span> is in \\(S\\)?</p>",
    "viQ": "<p>Cho tập \\(S\\) <span class='kw' data-k='1'>định nghĩa đệ quy</span> từ \\((0, 0) \\in S\\) với bước sinh \\((a+2, b+3)\\) và \\((a+3, b+2)\\). <span class='kw' data-k='2'>Phần tử</span> nào thuộc \\(S\\)?</p>",
    "options": {
      "A": "(8, 15)",
      "B": "(12, 15)",
      "C": "(10, 15)",
      "D": "(9, 15)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bất biến: \\(5 \\mid (a + b)\\) với mọi \\((a, b) \\in S\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cộng hai tọa độ của 4 đáp án: \\(23, 27, 25, 24\\). Chỉ có \\((10, 15)\\) có tổng \\(25\\) chia hết cho 5.</li>\n<li>Thử lại: áp dụng 5 lần bước \\((+2, +3)\\) từ \\((0, 0)\\) thu được \\((10, 15)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 2 giây:</strong> Thấy \\((+2, +3)\\) và \\((+3, +2)\\) là cộng ngay hai tọa độ của từng đáp án xem số nào chia hết cho \\(2+3=5\\)!</li>\n</ul>"
  },
  {
    "id": 468,
    "code": "[C2-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sequences</em>)",
    "topic": "Tính các số hạng đầu tiên của dãy chứa hàm sàn \\(\\lfloor \\cdot \\rfloor\\) và trần \\(\\lceil \\cdot \\rceil\\).",
    "cheat": "Thay lần lượt \\(n = 0, 1, 2, 3, 4\\) vào \\(\\lfloor 2n/3 \\rfloor + \\lceil 2n/3 \\rceil\\):<br>• \\(n=0\\): \\(0 + 0 = 0\\)<br>• \\(n=1\\): \\(0 + 1 = 1\\)<br>• \\(n=2\\): \\(1 + 2 = 3\\)<br>• \\(n=3\\): \\(2 + 2 = 4\\)<br>• \\(n=4\\): \\(2 + 3 = 5\\)<br>Dãy: <strong><code>0, 1, 3, 4, 5</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>terms</span> \\(a_0, a_1, a_2, a_3\\), and \\(a_4\\) of the sequence \\(\\{a_n\\}\\), where<br><span class='kw' data-k='2'>\\(a_n = \\lfloor 2n/3 \\rfloor + \\lceil 2n/3 \\rceil\\)</span></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>các số hạng</span> \\(a_0, a_1, a_2, a_3, a_4\\) của dãy với <span class='kw' data-k='2'>\\(a_n = \\lfloor 2n/3 \\rfloor + \\lceil 2n/3 \\rceil\\)</span>.</p>",
    "options": {
      "A": "0, 1, 2, 3, 4",
      "B": "0, 2, 3, 4, 5",
      "C": "0, 1, 3, 4, 5",
      "D": "0, 1, 2, 4, 5",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor x \\rfloor\\) là số nguyên lớn nhất \\(\\le x\\); \\(\\lceil x \\rceil\\) là số nguyên nhỏ nhất \\(\\ge x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_0 = 0 + 0 = 0\\).</li>\n<li>\\(a_1 = \\lfloor 2/3 \\rfloor + \\lceil 2/3 \\rceil = 0 + 1 = 1\\).</li>\n<li>\\(a_2 = \\lfloor 4/3 \\rfloor + \\lceil 4/3 \\rceil = 1 + 2 = 3\\).</li>\n<li>\\(a_3 = 2 + 2 = 4\\); \\(a_4 = \\lfloor 8/3 \\rfloor + \\lceil 8/3 \\rceil = 2 + 3 = 5\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Khi \\(x\\) không nguyên thì \\(\\lfloor x \\rfloor + \\lceil x \\rceil = 2\\lfloor x \\rfloor + 1\\) (luôn lẻ), còn khi \\(x\\) nguyên thì bằng \\(2x\\)!</li>\n</ul>"
  },
  {
    "id": 469,
    "code": "[C11-EXP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix Expression</em>).",
    "cheat": "Dùng ngăn xếp từ trái sang phải:<br>• <code>6 3 /</code> \\(\\to 6 / 3 = 2\\)<br>• <code>2 5 +</code> \\(\\to 2 + 5 = 7\\)<br>• <code>7 2 -</code> \\(\\to 7 - 2 = 5\\)<br>• <code>7 5 *</code> \\(\\to 7 \\times 5 = \\mathbf{35}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>postfix expression</span><br><code>6 3 / 5 + 7 2 - *</code></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức hậu tố</span> <code>6 3 / 5 + 7 2 - *</code>.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "-32",
      "C": "28",
      "D": "35",
      "E": "-30"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khi gặp toán tử, lấy hai phần tử đỉnh ngăn xếp (phần tử lấy ra sau làm toán hạng trái) để thực hiện phép tính.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>(6 / 3 + 5) * (7 - 2) = (2 + 5) * 5 = 7 * 5 = 35</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý thứ tự phép chia và trừ:</strong> <code>6 3 /</code> là \\(6/3\\) và <code>7 2 -</code> là \\(7-2\\) (số đứng trước trừ/chia số đứng sau).</li>\n</ul>"
  },
  {
    "id": 470,
    "code": "[C5-IND-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Bài toán đồng xu Frobenius (<em>Chicken McNugget Theorem</em>) cho \\(6x + 7y\\).",
    "cheat": "Với hai số nguyên tố cùng nhau \\(p = 6, q = 7\\):<br>Số lớn nhất <strong>không</strong> biểu diễn được là \\(pq - p - q = 42 - 6 - 7 = 29\\).<br>Vậy mọi \\(n \\ge 29 + 1 = \\mathbf{30}\\) đều biểu diễn được \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(a\\)</span> such that for all integer \\(n \\ge a\\) we have<br><span class='kw' data-k='2'>\\(n = 6x + 7y\\)</span>,<br>with \\(x\\) and \\(y\\) non-negative integers.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên nhỏ nhất \\(a\\)</span> sao cho với mọi số nguyên \\(n \\ge a\\) ta viết được <span class='kw' data-k='2'>\\(n = 6x + 7y\\)</span> với \\(x, y \\ge 0\\) nguyên.</p>",
    "options": {
      "A": "30",
      "B": "13",
      "C": "24",
      "D": "50"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý Frobenius (Chicken McNugget): với \\(\\gcd(p, q) = 1\\), mọi \\(n \\ge (p - 1)(q - 1)\\) đều viết được dưới dạng \\(px + qy\\) (\\(x, y \\in \\mathbb{N}\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = (6 - 1)(7 - 1) = 5 \\times 6 = 30\\).</li>\n<li>Thử lại: \\(29\\) không viết được bằng \\(6x + 7y\\), còn \\(30..35\\) đều viết được nên mọi \\(n \\ge 30\\) đều thỏa mãn. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức 1 giây:</strong> Nhớ thẳng <strong>\\((p - 1)(q - 1)\\)</strong> thay vì \\(pq - p - q\\) khỏi phải cộng thêm 1!</li>\n</ul>"
  },
  {
    "id": 471,
    "code": "[C10-EUL-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kết hợp chân trị phép kéo theo với đường đi/chu trình Euler và Hamilton.",
    "cheat": "Soi chân trị từng phép kéo theo:<br>• (i) \\(K_{1,2}\\) có Hamilton path (<strong>T</strong>) \\(\\to K_2\\) có Hamilton circuit (<strong>F</strong>, vì chỉ có 2 đỉnh!) \\(\\implies\\) <strong>F</strong>.<br>• (ii) \\(W_4\\) có Hamilton path (<strong>T</strong>) \\(\\to K_{4,3}\\) có Euler path (<strong>F</strong>, có 4 đỉnh bậc lẻ 3!) \\(\\implies\\) <strong>F</strong>.<br>• <strong>(iii)</strong> \\(K_{4,5}\\) có Euler path (<strong>F</strong>, có 4 đỉnh bậc lẻ 5!) \\(\\to Q_3\\) có Hamilton circuit (<strong>T</strong>) \\(\\implies \\mathbf{F \\to T = T}\\)!<br><strong>Chọn C</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>propositions</span> is <span class='kw' data-k='2'>TRUE</span>:</p><p>(i) If \\(K_{1,2}\\) has a Hamilton path, then \\(K_2\\) has an Hamilton circuit<br>(ii) If \\(W_4\\) has a Hamilton path, then \\(K_{4,3}\\) has an Euler path<br>(iii) If \\(K_{4,5}\\) has an Euler path, then \\(Q_3\\) has a Hamilton circuit</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mệnh đề</span> nào sau đây <span class='kw' data-k='2'>ĐÚNG</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có Euler path khi có đúng 0 hoặc 2 đỉnh bậc lẻ.</li>\n<li>\\(K_n\\) có Hamilton circuit khi \\(n \\ge 3\\); \\(Q_n\\) luôn có Hamilton circuit với \\(n \\ge 2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) \\(T \\to F \\equiv F\\) (\\(K_2\\) chỉ có 2 đỉnh nên không có chu trình đơn).</li>\n<li>(ii) \\(T \\to F \\equiv F\\) (\\(K_{4,3}\\) có 4 đỉnh bậc 3 là bậc lẻ).</li>\n<li>(iii) \\(K_{4,5}\\) có 4 đỉnh bậc 5 nên không có Euler path (\\(F\\)), và \\(Q_3\\) có Hamilton circuit (\\(T\\)) \\(\\implies F \\to T \\equiv T\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng (iii) sai vì \\(K_{4,5}\\) không có Euler path:</strong> Với phép kéo theo \\(P \\to Q\\), khi giả thiết \\(P\\) sai thì cả mệnh đề mặc định <strong>ĐÚNG</strong>!</li>\n</ul>"
  },
  {
    "id": 472,
    "code": "[C10-REP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số phần tử 0 trong ma trận kề của đồ thị hai phía đầy đủ \\(K_{m,n}\\).",
    "cheat": "Ma trận kề kích thước \\((m+n)\\times(m+n)\\) có tổng cộng \\((m+n)^2 = m^2 + 2mn + n^2\\) ô.<br>\\(K_{m,n}\\) có \\(mn\\) cạnh \\(\\implies\\) có \\(2mn\\) số <code>1</code>.<br>Số số <code>0</code> = \\((m+n)^2 - 2mn = \\mathbf{m^2 + n^2}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>0s</span> are there in the <span class='kw' data-k='2'>adjacency matrix</span> of the graph <span class='kw' data-k='3'>\\(K_{m,n}\\)</span>?</p><p>(i) \\(mn\\)<br>(ii) \\(2mn\\)<br>(iii) \\(m^2 + n^2\\)<br>(iv) \\(m^2 + n^2 + mn\\)</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số 0</span> trong <span class='kw' data-k='2'>ma trận kề</span> của đồ thị <span class='kw' data-k='3'>\\(K_{m,n}\\)</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số ô của ma trận kề là \\(|V|^2\\), trong đó số phần tử 1 bằng \\(2|E|\\) (với đồ thị vô hướng không khuyên).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|V| = m + n\\), \\(|E| = mn\\).</li>\n<li>Số số 0 = \\((m + n)^2 - 2mn = m^2 + n^2\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Giải thích trực quan:</strong> Các đỉnh trong cùng tập \\(m\\) không nối nhau (khối \\(m \\times m\\) toàn số 0) và trong cùng tập \\(n\\) không nối nhau (khối \\(n \\times n\\) toàn số 0) \\(\\implies m^2 + n^2\\)!</li>\n</ul>"
  },
  {
    "id": 473,
    "code": "[C11-BFS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chiều cao cây khung BFS bắt đầu từ đỉnh tâm của đồ thị bánh xe \\(W_n\\).",
    "cheat": "Đỉnh tâm của bánh xe \\(W_n\\) nối trực tiếp với <strong>TẤT CẢ</strong> \\(n\\) đỉnh vành ngoài!<br>Do đó BFS từ tâm chỉ mất đúng <strong>1 bước</strong> là thăm hết toàn bộ đồ thị \\(\\implies\\) chiều cao = <strong><code>1</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>What is the <span class='kw' data-k='1'>height</span> of the <span class='kw' data-k='2'>spanning tree</span> obtained from \\(W_n\\) by the <span class='kw' data-k='3'>breadth-first search</span>, starting at the central vertex of \\(W_n\\)?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao</span> của <span class='kw' data-k='2'>cây khung</span> thu được từ \\(W_n\\) bằng <span class='kw' data-k='3'>tìm kiếm theo chiều rộng (BFS)</span> bắt đầu tại đỉnh trung tâm của \\(W_n\\) là bao nhiêu?</p>",
    "options": {
      "A": "1",
      "B": "n",
      "C": "n-1",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>BFS duyệt theo từng mức khoảng cách từ gốc; đỉnh tâm của \\(W_n\\) kề với mọi đỉnh còn lại nên khoảng cách tới mọi đỉnh đều là 1.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Gốc ở mức 0, toàn bộ \\(n\\) đỉnh ngoài nằm ở mức 1 \\(\\implies\\) cây khung hình sao có chiều cao bằng \\(1\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt BFS vs DFS:</strong> Nếu dùng <em>DFS</em> từ tâm của \\(W_n\\), cây khung sẽ đi dọc theo vành ngoài nên chiều cao là \\(n\\), còn <em>BFS</em> thì chỉ là \\(1\\)!</li>\n</ul>"
  },
  {
    "id": 474,
    "code": "[C11-SPT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số cây khung (<em>Spanning Trees</em>) bằng quy tắc nhân.",
    "cheat": "Chia đồ thị thành 3 khối nối tiếp nhau:<br>1. Ngũ giác trái <code>a-b-c-d-e</code>: bỏ 1 trong 5 cạnh \\(\\to \\mathbf{5}\\) cách.<br>2. Cặp cạnh song song <code>c-f</code>: giữ 1 trong 2 cạnh \\(\\to \\mathbf{2}\\) cách.<br>3. Tứ giác phải <code>f-g-h-i</code>: bỏ 1 trong 4 cạnh \\(\\to \\mathbf{4}\\) cách.<br>Tổng = \\(5 \\times 2 \\times 4 = \\mathbf{40}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>spanning trees</span> does the following <span class='kw' data-k='2'>graph</span> have?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"290\" height=\"150\" viewBox=\"0 0 290 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#0f172a\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"62,25 22,62 38,122 86,122 102,66\"/>\n    <line x1=\"102\" y1=\"66\" x2=\"184\" y2=\"66\"/>\n    <path d=\"M 102,66 Q 143,96 184,66\"/>\n    <polygon points=\"184,66 226,26 266,66 226,118\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#0f172a\">\n    <text x=\"58\" y=\"18\">b</text><text x=\"10\" y=\"65\">a</text><text x=\"26\" y=\"136\">e</text>\n    <text x=\"90\" y=\"136\">d</text><text x=\"102\" y=\"56\">c</text><text x=\"178\" y=\"56\">f</text>\n    <text x=\"223\" y=\"18\">g</text><text x=\"272\" y=\"70\">h</text><text x=\"224\" y=\"136\">i</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị sau đây có bao nhiêu <span class='kw' data-k='1'>cây khung</span>?</p>",
    "options": {
      "A": "30",
      "B": "42",
      "C": "36",
      "D": "32",
      "E": "40",
      "F": "48"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với đồ thị gồm các khối (chu trình) ghép nối tiếp qua cầu hoặc khớp, số cây khung bằng <strong>tích số cây khung của từng khối</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chu trình \\(C_5\\) bên trái: 5 cây khung.</li>\n<li>Cặp cạnh song song \\(c-f\\) (chu trình \\(C_2\\)): 2 cây khung.</li>\n<li>Chu trình \\(C_4\\) bên phải: 4 cây khung.</li>\n<li>Tổng = \\(5 \\times 2 \\times 4 = 40\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm cạnh song song <code>c-f</code>:</strong> Nhìn kỹ giữa <code>c</code> và <code>f</code> có tới 2 cạnh (1 thẳng, 1 cong) nên phải nhân thêm 2!</li>\n</ul>"
  },
  {
    "id": 475,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ chú ý chiều của vị từ \\(M(x,y)\\) và \\(T(x,y)\\).",
    "cheat": "Đọc kỹ định nghĩa:<br><code>M(x, y) = \"x sent an email to y\"</code> (<code>x</code> là người <strong>GỬI</strong>, <code>y</code> là người <strong>NHẬN</strong>!)<br><code>T(x, y) = \"x called y\"</code> (<code>x</code> gọi <code>y</code>)<br>Câu cần dịch là <em>\"Mỗi sinh viên đều <strong>NHẬN</strong> email hoặc cuộc gọi từ sinh viên khác\"</em> \\(\\implies\\) phải viết <strong><code>M(y, x) ∨ T(y, x)</code></strong>!<br>Cả (i), (ii), (iii), (iv) đều viết ngược chiều <code>M(x, y) ∨ T(x, y)</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(x, y\\) represent students in a class. Let<br>\\(M(x, y) =\\) \"\\(x\\) sent an email to \\(y\\)\"<br>\\(T(x, y) =\\) \"\\(x\\) called \\(y\\)\"</p><p><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Each student in class either received an email or a call from some other student in class\"</em></p><p>(i) \\(\\forall x \\forall y [(x \\ne y) \\land (M(x, y) \\lor T(x, y))]\\)<br>(ii) \\(\\forall x \\exists y [(x \\ne y) \\land (M(x, y) \\lor T(x, y))]\\)<br>(iii) \\(\\forall x \\exists y [(x \\ne y) \\to (M(x, y) \\lor T(x, y))]\\)<br>(iv) \\(\\forall x \\exists y [(x \\ne y) \\lor (M(x, y) \\land T(x, y))]\\)</p>",
    "viQ": "<p>Cho \\(M(x, y) =\\) \"\\(x\\) gửi email cho \\(y\\)\", \\(T(x, y) =\\) \"\\(x\\) gọi cho \\(y\\)\". <span class='kw' data-k='1'>Dịch</span> câu <em>\"Mỗi sinh viên đều nhận email hoặc cuộc gọi từ một sinh viên khác\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "(i)",
      "D": "(iv)",
      "E": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chiều đúng của câu \"\\(x\\) nhận được email/cuộc gọi từ \\(y\\)\" phải là \\(\\forall x \\exists y [(x \\ne y) \\land (M(y, x) \\lor T(y, x))]\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tất cả các biểu thức (i)–(iv) đều viết \\(M(x, y) \\lor T(x, y)\\) (tức là \\(x\\) <em>gửi</em> cho \\(y\\) chứ không phải <em>nhận</em> từ \\(y\\)).</li>\n<li>Do đó không có biểu thức nào đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy kinh điển chọn (ii) (B):</strong> Thấy cấu trúc \\(\\forall x \\exists y [(x \\ne y) \\land (...)]\\) quá quen mắt mà quên kiểm tra thứ tự tham số \\((y, x)\\) hay \\((x, y)\\)!</li>\n</ul>"
  },
  {
    "id": 476,
    "code": "[C1-LOG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Nhận diện mệnh đề hằng sai (<em>Contradiction</em>).",
    "cheat": "Hằng sai là mệnh đề <strong>LUÔN SAI</strong> với mọi giá trị chân trị:<br>• (i) \\(p \\land q\\): Đúng khi \\(p=T, q=T\\) (Không phải hằng sai)<br>• (ii) \\(p \\to q\\): Đúng khi \\(p=T, q=T\\) (Không phải hằng sai)<br>• (iii) \\((p \\to q) \\land (q \\to p) \\equiv p \\leftrightarrow q\\): Đúng khi \\(p=T, q=T\\) (Không phải hằng sai)<br>Không có câu nào là hằng sai \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>proposition</span> is <span class='kw' data-k='2'>contradiction</span>?</p><p>(i) \\(p \\land q\\)<br>(ii) \\(p \\to q\\)<br>(iii) \\((p \\to q) \\land (q \\to p)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mệnh đề</span> nào sau đây là <span class='kw' data-k='2'>mệnh đề hằng sai</span> (mâu thuẫn)?</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "None of the other choices is correct",
      "D": "(i)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề hằng sai (<em>contradiction</em>) phải nhận giá trị <code>F</code> ở <strong>tất cả</strong> các dòng của bảng chân trị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(p = T, q = T\\): cả (i), (ii), (iii) đều nhận giá trị <code>T</code> nên không có mệnh đề nào là hằng sai. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh:</strong> Chỉ cần thay 1 bộ \\(p = T, q = T\\) là loại sạch cả 3 biểu thức!</li>\n</ul>"
  },
  {
    "id": 477,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm số dư đồng dư của 130 theo modulo 6.",
    "cheat": "\\(130 = 6 \\times 21 + \\mathbf{4} \\implies 130 \\equiv \\mathbf{4} \\pmod{6}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following integers is <span class='kw' data-k='1'>congruent to 130 modulo 6</span>?</p>",
    "viQ": "<p>Số nguyên nào sau đây <span class='kw' data-k='1'>đồng dư với 130 theo modulo 6</span>?</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(a \\equiv b \\pmod{m}\\) khi và chỉ khi \\(a - b\\) chia hết cho \\(m\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(130 = 6 \\times 21 + 4\\), suy ra số dư là \\(4\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhẩm:</strong> \\(120\\) chia hết cho 6, lấy \\(130 - 120 = 10 \\equiv 4 \\pmod 6\\).</li>\n</ul>"
  },
  {
    "id": 478,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Biểu diễn phép hợp hai tập hợp bằng chuỗi bit.",
    "cheat": "\\(A \\cup B = \\{a, c, d, e, f, g, h, i, j\\}\\) — chỉ thiếu duy nhất phần tử thứ 2 là <code>b</code>!<br>Chuỗi bit 10 vị trí: <code>10 1111 1111</code> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\).<br>Given the subsets \\(A = \\{a, c, d, e, i\\}, B = \\{a, f, g, h, j\\}\\). The <span class='kw' data-k='1'>bit string</span> representing the <span class='kw' data-k='2'>union of \\(A\\) and \\(B\\)</span> is ___________</p>",
    "viQ": "<p>Cho \\(U = \\{a..j\\}\\), \\(A = \\{a, c, d, e, i\\}\\), \\(B = \\{a, f, g, h, j\\}\\). <span class='kw' data-k='1'>Chuỗi bit</span> biểu diễn <span class='kw' data-k='2'>hợp của \\(A\\) và \\(B\\)</span> là gì?</p>",
    "options": {
      "A": "11 0111 1111",
      "B": "10 1111 1111",
      "C": "10 1011 1111",
      "D": "10 1111 1011",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bit thứ \\(k\\) của \\(A \\cup B\\) bằng 1 khi và chỉ khi phần tử thứ \\(k\\) của \\(U\\) thuộc \\(A\\) hoặc thuộc \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A \\cup B = U \\setminus \\{b\\}\\).</li>\n<li>Vị trí <code>b</code> (bit thứ 2) bằng 0, 9 bit còn lại đều bằng 1: <code>10 1111 1111</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo soi cực nhanh:</strong> Chỉ cần kiểm tra xem phần tử nào của \\(U\\) <em>không</em> nằm trong cả \\(A\\) lẫn \\(B\\) — đó là <code>b</code> (vị trí số 2) \\(\\implies\\) số 0 duy nhất ở vị trí 2!</li>\n</ul>"
  },
  {
    "id": 479,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Xét tính đơn ánh và toàn ánh của \\(f(x) = x^2 - 2x + 1\\) trên \\(\\mathbb{N}\\).",
    "cheat": "\\(f(x) = (x - 1)^2\\) trên \\(\\mathbb{N} = \\{0, 1, 2, \\dots\\}\\):<br>• <strong>Không đơn ánh:</strong> \\(f(0) = 1\\) và \\(f(2) = 1\\) (trùng!).<br>• <strong>Không toàn ánh:</strong> Giá trị chỉ là các số chính phương \\(0, 1, 4, 9, \\dots\\) (không bao giờ ra <code>2</code>!).<br>\\(\\implies\\) Không đơn ánh cũng không toàn ánh \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(\\mathbb{N} = \\{0, 1, 2, \\dots\\}\\)<br>Let <span class='kw' data-k='1'>\\(f: \\mathbb{N} \\to \\mathbb{N}\\)</span> be the function defined by <span class='kw' data-k='2'>\\(f(x) = x^2 - 2x + 1\\)</span>.<br>Choose correct statement.</p>",
    "viQ": "<p>Cho \\(\\mathbb{N} = \\{0, 1, 2, \\dots\\}\\) và hàm <span class='kw' data-k='1'>\\(f: \\mathbb{N} \\to \\mathbb{N}\\)</span> xác định bởi <span class='kw' data-k='2'>\\(f(x) = x^2 - 2x + 1\\)</span>. Chọn phát biểu đúng.</p>",
    "options": {
      "A": "f is onto but not one-to-one",
      "B": "f is a bijection",
      "C": "f is one-to-one but not onto",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "f toàn ánh nhưng không đơn ánh",
      "B": "f là song ánh",
      "C": "f đơn ánh nhưng không toàn ánh",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phân tích \\(f(x) = (x - 1)^2\\) để kiểm tra cả tính đơn ánh và tập giá trị trên \\(\\mathbb{N}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(0) = (-1)^2 = 1 = f(2)\\) \\(\\implies\\) không đơn ánh.</li>\n<li>Không có \\(x \\in \\mathbb{N}\\) nào để \\((x - 1)^2 = 2\\) \\(\\implies\\) không toàn ánh.</li>\n<li>Do đó không có lựa chọn A, B, C nào đúng. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không thử \\(x = 0\\):</strong> Với \\(\\mathbb{N} = \\{0, 1, 2, \\dots\\}\\), đỉnh parabol ở \\(x = 1\\) khiến \\(f(0) = f(2) = 1\\)!</li>\n</ul>"
  },
  {
    "id": 480,
    "code": "[C11-PRI-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Thuật toán Prim tìm cây khung nhỏ nhất (ưu tiên thứ tự chữ cái).",
    "cheat": "Bắt đầu từ cạnh <code>{A, C}</code> (1):<br>1. Từ <code>{A, C}</code>: nhỏ nhất trọng số 2 là <code>{A,B}, {A,D}, {B,C}, {C,D}</code> \\(\\xrightarrow{\\text{ABC}}\\) chọn <strong><code>{A, B}</code></strong>.<br>2. Thêm <code>B</code>: có cạnh <strong><code>{B, E}</code></strong> trọng số 1 \\(\\to\\) chọn ngay!<br>3. Tiếp theo trọng số 2 nhỏ nhất theo ABC: <strong><code>{A, D}</code></strong>.<br>4. Thêm <code>D</code>: có <strong><code>{D, F}</code></strong> (1) \\(\\to\\) chọn ngay!<br>5. Cuối cùng: <strong><code>{F, G}</code></strong> (2).<br>Khớp <strong>A</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Prim's algorithm</span> to find the <span class='kw' data-k='2'>minimum spanning tree</span> for the given weighted graph with the first edges \\(\\{A, C\\}\\). Assume that the vertices are ordered alphabetically<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"160\" viewBox=\"0 0 240 160\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"35\" y1=\"30\" x2=\"115\" y2=\"30\"/><line x1=\"115\" y1=\"30\" x2=\"195\" y2=\"30\"/>\n    <line x1=\"35\" y1=\"30\" x2=\"35\" y2=\"85\"/><line x1=\"35\" y1=\"85\" x2=\"35\" y2=\"140\"/>\n    <line x1=\"35\" y1=\"30\" x2=\"115\" y2=\"85\"/><line x1=\"35\" y1=\"85\" x2=\"115\" y2=\"85\"/>\n    <line x1=\"115\" y1=\"30\" x2=\"115\" y2=\"85\"/><line x1=\"195\" y1=\"30\" x2=\"195\" y2=\"85\"/>\n    <line x1=\"115\" y1=\"85\" x2=\"195\" y2=\"85\"/><line x1=\"35\" y1=\"140\" x2=\"115\" y2=\"85\"/>\n  </g>\n  <g fill=\"#2563eb\">\n    <circle cx=\"35\" cy=\"30\" r=\"3\"/><circle cx=\"115\" cy=\"30\" r=\"3\"/><circle cx=\"195\" cy=\"30\" r=\"3\"/>\n    <circle cx=\"35\" cy=\"85\" r=\"3\"/><circle cx=\"115\" cy=\"85\" r=\"3\"/><circle cx=\"195\" cy=\"85\" r=\"3\"/>\n    <circle cx=\"35\" cy=\"140\" r=\"3\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"34\" y=\"21\">A</text><text x=\"113\" y=\"21\">D</text><text x=\"193\" y=\"21\">F</text>\n    <text x=\"20\" y=\"88\">B</text><text x=\"113\" y=\"100\">C</text><text x=\"193\" y=\"100\">G</text>\n    <text x=\"20\" y=\"144\">E</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"73\" y=\"24\">2</text><text x=\"153\" y=\"24\">1</text>\n    <text x=\"22\" y=\"60\">2</text><text x=\"22\" y=\"115\">1</text>\n    <text x=\"78\" y=\"54\">1</text><text x=\"68\" y=\"98\">2</text>\n    <text x=\"122\" y=\"60\">2</text><text x=\"202\" y=\"60\">2</text>\n    <text x=\"153\" y=\"98\">3</text><text x=\"78\" y=\"120\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span> bắt đầu với cạnh đầu tiên \\(\\{A, C\\}\\) (ưu tiên theo thứ tự chữ cái).</p>",
    "options": {
      "A": "{A,C},{A,B},{B,E},{A,D},{D,F},{F,G}",
      "B": "{A,C},{D,F},{B,E},{A,D},{A,B},{F,G}",
      "C": "{A,C},{A,B},{A,D},{B,E},{D,F},{F,G}",
      "D": "{A,C},{A,D},{A,B},{B,E},{D,F},{F,G}"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở mỗi bước Prim, luôn chọn cạnh có trọng số nhỏ nhất nối giữa tập đỉnh đã chọn và phần còn lại (cùng trọng số thì chọn theo thứ tự bảng chữ cái).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo: <code>{A,C}</code>. Cây có <code>{A, C}</code>.</li>\n<li>Cạnh nhỏ nhất tiếp theo (trọng số 2): <code>{A,B}</code> đứng trước <code>{A,D}, {B,C}, {C,D}</code>.</li>\n<li>Sau khi thêm <code>B</code>, xuất hiện <code>{B,E}</code> trọng số 1 \\(\\to\\) chọn <code>{B,E}</code> ngay!</li>\n<li>Tiếp theo chọn <code>{A,D}</code> (2) \\(\\to\\) mở ra <code>{D,F}</code> (1) \\(\\to\\) cuối cùng <code>{F,G}</code> (2). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn <code>{A,D}</code> trước <code>{B,E}</code> (đáp án C):</strong> Sau khi thêm <code>B</code>, cạnh <code>{B,E}</code> có trọng số <strong>1</strong> nhỏ hơn <code>{A,D}</code> (trọng số 2) nên phải chọn <code>{B,E}</code> trước!</li>\n</ul>"
  },
  {
    "id": 481,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Kiểm tra tính hợp lệ của suy luận (<em>Modus Tollens</em>).",
    "cheat": "Soi 4 suy luận:<br>• A: \\(p \\to q, q \\therefore p\\) (Ngụy biện khẳng định hậu tố — Sai)<br>• B: \\(p \\to q, \\neg p \\therefore \\neg q\\) (Ngụy biện phủ định tiền đề — Sai)<br>• <strong>C</strong>: <em>\"Ai tập thể dục mỗi ngày đều khỏe mạnh. Tùng không khỏe mạnh. Vậy Tùng đã không tập thể dục mỗi ngày.\"</em> \\(\\equiv p \\to q, \\neg q \\therefore \\neg p\\) (<strong>Modus Tollens — ĐÚNG</strong>!)<br>• D: \\(p \\to q, q \\therefore p\\) (Sai)<br><strong>Chọn C</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>argument</span> is <span class='kw' data-k='2'>valid</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Suy luận</span> nào sau đây là <span class='kw' data-k='2'>hợp lệ</span>?</p>",
    "options": {
      "A": "I will miss the class if it is raining. I missed class today. Therefore it was raining.",
      "B": "All parrots can speak. My bird is not a parrot. Therefore my bird can not speak.",
      "C": "Anyone who exersices everyday is healthy. Tung is not healthy. Therefore Tung has not exercised everyday.",
      "D": "Any student can borrow books. Nam can borrow books. Therefore Nam is a student."
    },
    "viOptions": {
      "A": "Tôi sẽ nghỉ học nếu trời mưa. Hôm nay tôi nghỉ học. Vậy trời đã mưa.",
      "B": "Mọi con vẹt đều biết nói. Con chim của tôi không phải vẹt. Vậy nó không biết nói.",
      "C": "Ai tập thể dục mỗi ngày đều khỏe mạnh. Tùng không khỏe mạnh. Vậy Tùng đã không tập mỗi ngày.",
      "D": "Mọi sinh viên đều mượn được sách. Nam mượn được sách. Vậy Nam là sinh viên."
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy tắc <strong>Modus Tollens</strong>: từ \\(p \\to q\\) và \\(\\neg q\\), suy ra được \\(\\neg p\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A và D đều mắc lỗi khẳng định hậu tố (\\(p \\to q, q \\therefore p\\)).</li>\n<li>B mắc lỗi phủ định giả thiết (\\(p \\to q, \\neg p \\therefore \\neg q\\)).</li>\n<li>C dùng đúng Modus Tollens (\\(\\forall x(E(x)\\to H(x)), \\neg H(\\text{Tung}) \\therefore \\neg E(\\text{Tung})\\)). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> A, B, D đều có cấu trúc ngụy biện rất dễ nhận ra, chỉ có C là phủ định kết quả để suy ra phủ định nguyên nhân!</li>\n</ul>"
  },
  {
    "id": 482,
    "code": "[C2-FUN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra ánh xạ nào là một hàm số hợp lệ từ \\(\\mathbb{Z}\\times\\mathbb{Z} \\to \\mathbb{Z}\\).",
    "cheat": "Miền nguồn là <strong>\\(\\mathbb{Z} \\times \\mathbb{Z}\\)</strong> (có cả số <strong>ÂM</strong>!) và miền đích là <strong>\\(\\mathbb{Z}\\)</strong>:<br>• (i) \\(\\sqrt{m+n}\\) không xác định khi \\(m+n < 0\\) (Loại)<br>• (ii) \\(m/2 + n\\) không nguyên khi \\(m\\) lẻ (Loại)<br>• <strong>(iii) \\(\\lfloor (m+n)/2 \\rfloor\\)</strong> luôn xác định và luôn ra số nguyên với mọi \\(m, n \\in \\mathbb{Z}\\)! (<strong>ĐÚNG</strong>)<br>• (iv) \\(\\sqrt{m}\\) không xác định khi \\(m < 0\\) (Loại)<br><strong>Chọn A</strong>!",
    "q": "<p>Which of the following is a <span class='kw' data-k='1'>function</span>?</p><p>(i) \\(f: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z},\\; f(m, n) = \\lceil \\sqrt{m + n} \\rceil\\)<br>(ii) \\(f: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z},\\; f(m, n) = \\frac{m}{2} + n\\)<br>(iii) \\(f: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z},\\; f(m, n) = \\lfloor \\frac{m + n}{2} \\rfloor\\)<br>(iv) \\(f: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z},\\; f(m, n) = \\lfloor \\sqrt{m} \\rfloor + \\lceil \\sqrt{n} \\rceil\\)</p>",
    "viQ": "<p>Phép gán nào sau đây là một <span class='kw' data-k='1'>hàm số</span> hợp lệ?</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Để \\(f: A \\to B\\) là hàm số, mọi phần tử thuộc \\(A\\) đều phải cho ra một giá trị xác định, duy nhất và <strong>nằm trong \\(B\\)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) và (iv) lấy căn bậc hai trên \\(\\mathbb{Z}\\) nên lỗi với số âm.</li>\n<li>(ii) cho kết quả bán nguyên khi \\(m\\) lẻ (không nằm trong \\(\\mathbb{Z}\\)).</li>\n<li>(iii) luôn xác định và nhận giá trị nguyên với mọi \\(m, n \\in \\mathbb{Z}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo soi miền \\(\\mathbb{Z}\\):</strong> Gặp \\(\\mathbb{Z}\\) mà thấy dấu căn \\(\\sqrt{\\cdot}\\) là loại ngay lập tức vì có số âm!</li>\n</ul>"
  },
  {
    "id": 483,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính các giá trị đầu tiên của hàm xác định đệ quy.",
    "cheat": "• \\(f(0) = 3\\)<br>• \\(f(1) = 2(3) + 3 = \\mathbf{9}\\)<br>• \\(f(2) = 2(9) + 3 = \\mathbf{21}\\)<br>• \\(f(3) = 2(21) + 3 = \\mathbf{45}\\)<br>\\(\\implies\\) <strong><code>9, 21, 45</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Suppose that \\(f(n)\\) is <span class='kw' data-k='1'>defined recursively</span> by:<br>\\(f(0) = 3,\\)<br>\\(f(n + 1) = 2f(n) + 3,\\; n = 0, 1, 2, \\dots\\)<br>Find <span class='kw' data-k='2'>\\(f(1), f(2), f(3)\\)</span>.</p>",
    "viQ": "<p>Giả sử \\(f(n)\\) <span class='kw' data-k='1'>định nghĩa đệ quy</span> bởi \\(f(0) = 3\\), \\(f(n+1) = 2f(n) + 3\\). Tìm <span class='kw' data-k='2'>\\(f(1), f(2), f(3)\\)</span>.</p>",
    "options": {
      "A": "9, 21, 45",
      "B": "12, 21, 45",
      "C": "18, 21, 45",
      "D": "24, 45, 93"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay tuần tự \\(n = 0, 1, 2\\) vào công thức \\(f(n + 1) = 2f(n) + 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1) = 2(3) + 3 = 9\\).</li>\n<li>\\(f(2) = 2(9) + 3 = 21\\).</li>\n<li>\\(f(3) = 2(21) + 3 = 45\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Chỉ cần tính mỗi \\(f(1) = 9\\) là thấy duy nhất đáp án A bắt đầu bằng 9!</li>\n</ul>"
  },
  {
    "id": 484,
    "code": "[C10-DEG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm dãy bậc của đồ thị bánh xe \\(W_7\\).",
    "cheat": "Đồ thị bánh xe \\(W_7\\) gồm 1 đỉnh tâm bậc <strong>7</strong> và 7 đỉnh vành ngoài mỗi đỉnh bậc <strong>3</strong> (tổng 8 đỉnh).<br>Dãy bậc: <strong><code>7, 3, 3, 3, 3, 3, 3, 3</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>degree sequence</span> of <span class='kw' data-k='2'>\\(W_7\\)</span> is ____________</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dãy bậc</span> của đồ thị bánh xe <span class='kw' data-k='2'>\\(W_7\\)</span> là ____________</p>",
    "options": {
      "A": "7, 3, 3, 3, 3, 3, 3, 3",
      "B": "6, 1, 1, 1, 1, 1, 1",
      "C": "7, 2, 2, 2, 2, 2, 2, 2",
      "D": "6, 2, 2, 2, 2, 2, 2",
      "E": "6, 3, 3, 3, 3, 3, 3"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị bánh xe \\(W_n\\) có \\(n + 1\\) đỉnh: 1 đỉnh tâm bậc \\(n\\) và \\(n\\) đỉnh vành ngoài bậc \\(3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 7\\): có 1 đỉnh bậc 7 và 7 đỉnh bậc 3 \\(\\implies\\) <code>7, 3, 3, 3, 3, 3, 3, 3</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(W_7\\) có 7 đỉnh (chọn E):</strong> \\(W_n\\) là chu trình \\(C_n\\) thêm 1 đỉnh tâm nên có \\(n + 1 = 8\\) đỉnh!</li>\n</ul>"
  },
  {
    "id": 485,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số đơn ánh từ tập \\(Y\\) vào \\(X\\) (chú ý phần tử trùng trong tập hợp).",
    "cheat": "Đếm số phần tử phân biệt:<br>• \\(|X| = |\\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\}| = \\mathbf{3}\\)<br>• \\(Y = \\{y, \\{z, z\\}, y\\} = \\{y, \\{z\\}\\} \\implies |Y| = \\mathbf{2}\\) (vì <code>y</code> bị lặp 2 lần!)<br>Số đơn ánh từ \\(Y \\to X\\) = \\(P(3, 2) = 3 \\times 2 = \\mathbf{6}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\},\\; Y = \\{y, \\{z, z\\}, y\\}\\).<br>How many <span class='kw' data-k='1'>one-to-one functions</span> are there <span class='kw' data-k='2'>from \\(Y\\) to \\(X\\)</span>?</p>",
    "viQ": "<p>Cho \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, c\\}\\},\\; Y = \\{y, \\{z, z\\}, y\\}\\). Có bao nhiêu <span class='kw' data-k='1'>hàm đơn ánh</span> <span class='kw' data-k='2'>từ \\(Y\\) vào \\(X\\)</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "3",
      "C": "6",
      "D": "2",
      "E": "1"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong tập hợp, phần tử liệt kê trùng nhau chỉ tính 1 lần.</li>\n<li>Số đơn ánh từ tập \\(m\\) phần tử vào tập \\(n\\) phần tử là \\(P(n, m) = \\frac{n!}{(n-m)!}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|X| = 3\\); \\(Y = \\{y, \\{z\\}\\}\\) nên \\(|Y| = 2\\).</li>\n<li>Số đơn ánh từ \\(Y \\to X\\): \\(P(3, 2) = 3 \\times 2 = 6\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm \\(|Y| = 3\\) rồi tính \\(3! = 6\\) (trùng hợp đúng) hoặc nhầm chiều:</strong> Phải gút gọn tập \\(Y\\) trước khi đếm lực lượng!</li>\n</ul>"
  },
  {
    "id": 486,
    "code": "[C11-TRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Duyệt cây theo thứ tự trước (<em>Preorder Traversal</em>).",
    "cheat": "Preorder = <strong>Gốc → Trái → Phải</strong>:<br>Gốc <code>a</code> → nhánh trái (<code>b → d → e → f → g</code>) → nhánh phải (<code>c</code>)<br>Kết quả: <strong><code>a, b, d, e, f, g, c</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Determine the order in which a <span class='kw' data-k='1'>preorder traversal</span> visits the vertices of the given <span class='kw' data-k='2'>rooted tree</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"160\" height=\"175\" viewBox=\"0 0 160 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#0f172a\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"82\" y1=\"26\" x2=\"54\" y2=\"66\"/><line x1=\"82\" y1=\"26\" x2=\"112\" y2=\"66\"/>\n    <line x1=\"54\" y1=\"66\" x2=\"26\" y2=\"108\"/><line x1=\"54\" y1=\"66\" x2=\"82\" y2=\"108\"/>\n    <line x1=\"82\" y1=\"108\" x2=\"54\" y2=\"150\"/><line x1=\"82\" y1=\"108\" x2=\"112\" y2=\"150\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"82\" cy=\"26\" r=\"3\"/><circle cx=\"54\" cy=\"66\" r=\"3\"/><circle cx=\"112\" cy=\"66\" r=\"3\"/>\n    <circle cx=\"26\" cy=\"108\" r=\"3\"/><circle cx=\"82\" cy=\"108\" r=\"3\"/>\n    <circle cx=\"54\" cy=\"150\" r=\"3\"/><circle cx=\"112\" cy=\"150\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-weight=\"700\" font-size=\"13\" fill=\"#0f172a\">\n    <text x=\"80\" y=\"17\">a</text><text x=\"42\" y=\"64\">b</text><text x=\"108\" y=\"80\">c</text>\n    <text x=\"22\" y=\"124\">d</text><text x=\"89\" y=\"110\">e</text>\n    <text x=\"51\" y=\"165\">f</text><text x=\"109\" y=\"165\">g</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Xác định thứ tự <span class='kw' data-k='1'>duyệt tiền tự (preorder)</span> các đỉnh của <span class='kw' data-k='2'>cây có gốc</span> đã cho.</p>",
    "options": {
      "A": "None of the choices is correct",
      "B": "a,b,c,d,e,f,g",
      "C": "a,b,d,e,f,g,c",
      "D": "f,g,d,e,b,c,a",
      "E": "a,b,d,e,f,g"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Duyệt tiền tự (Preorder): thăm <strong>Gốc</strong> trước, sau đó duyệt đệ quy cây con <strong>Trái</strong> rồi tới cây con <strong>Phải</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ <code>a</code> đi hết nhánh trái: <code>a → b → d → e → f → g</code>.</li>\n<li>Cuối cùng quay về nhánh phải của <code>a</code>: <code>c</code>.</li>\n<li>Thứ tự đầy đủ: <code>a, b, d, e, f, g, c</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn E (<code>a,b,d,e,f,g</code>):</strong> Thiếu mất đỉnh <code>c</code>!</li>\n</ul>"
  },
  {
    "id": 487,
    "code": "[C11-DEC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Bài toán cân đồng xu giả (4 đồng xu, không cần biết nặng/nhẹ hơn).",
    "cheat": "4 đồng xu, 1 đồng giả (nặng hoặc nhẹ hơn), <strong>KHÔNG</strong> cần biết nặng hay nhẹ:<br>• Cân 1: đặt <code>1</code> vs <code>2</code>.<br>  — Nếu bằng nhau \\(\\to\\) <code>1, 2</code> thật! Cân 2 lấy <code>3</code> vs <code>1</code> (đã biết thật): lệch là <code>3</code> giả, bằng là <code>4</code> giả.<br>  — Nếu lệch \\(\\to\\) <code>3, 4</code> thật! Cân 2 lấy <code>1</code> vs <code>3</code> (thật): lệch là <code>1</code> giả, bằng là <code>2</code> giả.<br>Chỉ cần đúng <strong><code>2</code></strong> lần cân \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>There are <span class='kw' data-k='1'>4 coins</span> among which there is a <span class='kw' data-k='2'>counterfeit coin</span> that is either heavier or lighter than the others. With a <span class='kw' data-k='3'>balance scale</span>, how many weighings are needed to determine the counterfeit coin? (No need to determine the weight of the counterfeit coin.)</p>",
    "viQ": "<p>Có <span class='kw' data-k='1'>4 đồng xu</span> trong đó có 1 <span class='kw' data-k='2'>đồng xu giả</span> nặng hơn hoặc nhẹ hơn. Dùng <span class='kw' data-k='3'>cân đĩa</span>, cần ít nhất bao nhiêu lần cân để tìm ra đồng xu giả (không cần biết nó nặng hay nhẹ hơn)?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "2",
      "C": "1",
      "D": "3",
      "E": "4"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>1 lần cân cho tối đa 3 nhánh kết quả nên không đủ phân biệt 4 đồng xu (\\(3^1 < 4\\)); 2 lần cân phân biệt được tới 4 đồng xu khi không cần xác định nặng/nhẹ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lần 1: cân đồng 1 và đồng 2.</li>\n<li>Nếu thăng bằng \\(\\to\\) lấy đồng 3 cân với đồng 1 (thật) ở lần 2 để phân biệt 3 và 4.</li>\n<li>Nếu lệch \\(\\to\\) lấy đồng 1 cân với đồng 3 (thật) ở lần 2 để phân biệt 1 và 2. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý:</strong> Nếu 4 đồng xu mà bắt xác định thêm cả <em>nặng hay nhẹ hơn</em> thì mới cần 3 lần cân (vì 8 trường hợp), còn đề ghi rõ <em>no need to determine the weight</em> nên chỉ cần <strong>2 lần</strong>!</li>\n</ul>"
  },
  {
    "id": 488,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ \"Mọi sinh viên khoa Kinh doanh đều biết tiếng Nga hoặc Java\".",
    "cheat": "<code>Every student of Business</code> \\(\\implies \\forall x (F(x) \\to \\dots)\\)<br><code>either speaks Russian or knows Java</code> \\(\\implies (J(x) \\lor R(x))\\)<br>Ghép lại: <strong><code>∀x (F(x) → (J(x) ∨ R(x)))</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(x\\) represent a student of the university.<br>Let \\(F(x) =\\) \"\\(x\\) is a student of the Business department\",<br>\\(J(x) =\\) \"\\(x\\) knows the computer language Java\",<br>\\(R(x) =\\) \"\\(x\\) can speak Russian\".</p><p><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Every student of the Business department either can speak Russian or knows Java\"</em></p><p>(i) \\(\\forall x(F(x) \\to (J(x) \\lor R(x)))\\)<br>(ii) \\(\\forall x(F(x) \\to (J(x) \\land R(x)))\\)<br>(iii) \\(\\exists x(F(x) \\land (J(x) \\lor R(x)))\\)<br>(iv) \\(\\exists x(F(x) \\lor (J(x) \\lor R(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Mọi sinh viên khoa Kinh doanh đều biết nói tiếng Nga hoặc biết Java\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với lượng từ phổ biến (<code>Every</code>) có điều kiện giới hạn miền (\\(F(x)\\)), luôn dùng phép kéo theo \\(\\forall x(F(x) \\to \\dots)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x(F(x) \\to (J(x) \\lor R(x)))\\), khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> <code>Every</code> dùng \\(\\forall\\) với \\(\\to\\), <code>either ... or ...</code> dùng \\(\\lor\\).</li>\n</ul>"
  },
  {
    "id": 489,
    "code": "[C3-CMP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Ước lượng Big-O cho số phép toán trong vòng lặp lồng nhau.",
    "cheat": "Số lần lặp của vòng trong: \\(\\sum_{i=1}^{n-1} 2i = 2 \\cdot \\frac{(n-1)n}{2} = n(n - 1)\\).<br>Mỗi lần có 2 phép toán (<code>+</code> và <code>*</code>) \\(\\implies 2n(n-1) = \\mathbf{O(n^2)}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>big-O estimate</span> for the <span class='kw' data-k='2'>number of operations</span> (where an operation is an addition or a multiplication) used in this segment of an algorithm.</p><pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">k := 0\nfor i := 1 to n - 1\n    for j := 1 to 2 * i\n        k := k + i * j\n    end\nend</pre><p>(i) \\(O(n)\\)<br>(ii) \\(O(n \\log n)\\)<br>(iii) \\(O(n^2)\\)<br>(iv) \\(O(n^4)\\)</p>",
    "viQ": "<p>Đưa ra <span class='kw' data-k='1'>ước lượng Big-O</span> cho <span class='kw' data-k='2'>số phép toán</span> (cộng hoặc nhân) trong đoạn mã giả trên.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai vòng lặp lồng nhau chạy tuyến tính theo \\(n\\) có tổng số bước bậc \\(n^2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng số lần thực hiện dòng <code>k := k + i * j</code> là \\(\\sum_{i=1}^{n-1} 2i = n(n-1)\\).</li>\n<li>Số phép toán là \\(2n(n-1) = O(n^2)\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý:</strong> Đề chỉ hỏi <em>big-O</em> (chặt nhất ở đây là \\(O(n^2)\\)).</li>\n</ul>"
  },
  {
    "id": 490,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị \\(f(4)\\) của dãy truy hồi bậc 2.",
    "cheat": "Tính lần lượt từ \\(f(0)=-1, f(1)=2\\):<br>• \\(f(2) = f(1) + 3f(0) = 2 + 3(-1) = -1\\)<br>• \\(f(3) = f(2) + 3f(1) = -1 + 3(2) = 5\\)<br>• \\(f(4) = f(3) + 3f(2) = 5 + 3(-1) = \\mathbf{2}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(f(4)\\)</span> if<br>\\(f(0) = -1,\\; f(1) = 2\\), and<br><span class='kw' data-k='2'>\\(f(n + 1) = f(n) + 3f(n - 1)\\)</span> for \\(n = 1, 2, 3, \\dots\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(f(4)\\)</span> nếu \\(f(0) = -1, f(1) = 2\\) và <span class='kw' data-k='2'>\\(f(n+1) = f(n) + 3f(n-1)\\)</span>.</p>",
    "options": {
      "A": "2",
      "B": "5",
      "C": "-3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay tuần tự \\(n = 1, 2, 3\\) vào hệ thức truy hồi bậc hai.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(2) = 2 + 3(-1) = -1\\).</li>\n<li>\\(f(3) = -1 + 3(2) = 5\\).</li>\n<li>\\(f(4) = 5 + 3(-1) = 2\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận dấu trừ ở \\(f(0) = -1\\) và \\(f(2) = -1\\):</strong> Khi thay vào \\(3f(n-1)\\) nhớ giữ dấu âm!</li>\n</ul>"
  },
  {
    "id": 491,
    "code": "[C1-LOG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Phân loại mệnh đề phức hợp \\((p \\land q) \\to (p \\lor q)\\).",
    "cheat": "Khi \\(p \\land q\\) đúng (cả \\(p, q\\) đều đúng) thì hiển nhiên \\(p \\lor q\\) cũng đúng! Không bao giờ xảy ra \\(T \\to F\\) \\(\\implies\\) luôn đúng (<strong><code>a tautology</code></strong>) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(p, q\\) be propositions. The <span class='kw' data-k='1'>compound proposition</span><br><span class='kw' data-k='2'>\\((p \\land q) \\to (p \\lor q)\\)</span><br>is ___________</p>",
    "viQ": "<p>Cho \\(p, q\\) là các mệnh đề. <span class='kw' data-k='1'>Mệnh đề phức hợp</span> <span class='kw' data-k='2'>\\((p \\land q) \\to (p \\lor q)\\)</span> là ___________</p>",
    "options": {
      "A": "a tautology",
      "B": "None of the other choices is correct",
      "C": "a contingency",
      "D": "a contradiction"
    },
    "viOptions": {
      "A": "một hằng đúng (tautology)",
      "B": "Không có lựa chọn nào đúng",
      "C": "một mệnh đề tiếp liên (contingency)",
      "D": "một hằng sai (contradiction)"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\((p \\land q) \\to (p \\lor q)\\) là một hằng đúng (<em>tautology</em>) vì giả thiết mạnh hơn kết luận.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có thể sai nếu \\(p \\land q = T\\) và \\(p \\lor q = F\\), điều này vô lý vì \\(p \\land q = T \\implies p = T, q = T \\implies p \\lor q = T\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Luôn đúng với mọi chân trị là <em>tautology</em>, luôn sai là <em>contradiction</em>, lúc đúng lúc sai là <em>contingency</em>.</li>\n</ul>"
  },
  {
    "id": 492,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Điều kiện để tích Descartes \\(A \\times B = \\emptyset\\).",
    "cheat": "\\(A \\times B = \\emptyset\\) khi và chỉ khi <strong>ít nhất một trong hai tập rỗng</strong>: <strong><code>(A = ∅) ∨ (B = ∅)</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(A, B\\) be sets. Assume that <span class='kw' data-k='1'>\\(A \\times B = \\emptyset\\)</span><br>Choose the best answer.</p><p>(i) \\(A = \\emptyset\\)<br>(ii) \\((A = \\emptyset) \\land (B = \\emptyset)\\)<br>(iii) \\((A = \\emptyset) \\oplus (B = \\emptyset)\\)<br>(iv) \\((A = \\emptyset) \\lor (B = \\emptyset)\\)</p>",
    "viQ": "<p>Cho hai tập \\(A, B\\) thỏa mãn <span class='kw' data-k='1'>\\(A \\times B = \\emptyset\\)</span>. Chọn đáp án đúng nhất.</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(|A \\times B| = |A| \\cdot |B| = 0 \\iff |A| = 0\\) hoặc \\(|B| = 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A \\times B = \\emptyset \\iff (A = \\emptyset) \\lor (B = \\emptyset)\\), khớp <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn \\((A=\\emptyset) \\land (B=\\emptyset)\\) (ii):</strong> Chỉ cần <em>một</em> tập rỗng là tích Descartes đã rỗng rồi, không cần cả hai!</li>\n</ul>"
  },
  {
    "id": 493,
    "code": "[C1-LOG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Nhận diện hằng đúng (<em>Tautology</em>) và hằng sai (<em>Contradiction</em>).",
    "cheat": "• <strong>(i)</strong> \\(p \\lor \\neg p\\) luôn đúng \\(\\implies\\) là <em>tautology</em> (<strong>Đúng</strong>)<br>• <strong>(iv)</strong> \\(p \\land \\neg p\\) luôn sai \\(\\implies\\) là <em>contradiction</em> (<strong>Đúng</strong>)<br>\\(\\implies\\) <strong><code>(i), (iv)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(p\\) and \\(q\\) be propositions. Which <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>correct</span>?</p><p>(i) \\(p \\lor \\neg p\\) is a tautology.<br>(ii) \\(p \\land \\neg p\\) is a tautology.<br>(iii) \\(p \\lor \\neg p\\) is a contradiction.<br>(iv) \\(p \\land \\neg p\\) is a contradiction.</p>",
    "viQ": "<p>Cho \\(p, q\\) là các mệnh đề. <span class='kw' data-k='1'>Phát biểu</span> nào sau đây <span class='kw' data-k='2'>đúng</span>?</p>",
    "options": {
      "A": "(i), (iv)",
      "B": "(ii), (iii)",
      "C": "(iii), (iv)",
      "D": "(iv)",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Luật bài trung: \\(p \\lor \\neg p \\equiv T\\) (tautology); Luật mâu thuẫn: \\(p \\land \\neg p \\equiv F\\) (contradiction).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Đúng và (iv) Đúng; (ii) và (iii) Sai. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ nhanh:</strong> Phép <code>∨</code> (hoặc) với phủ định luôn là <code>T</code> (tautology); phép <code>∧</code> (và) với phủ định luôn là <code>F</code> (contradiction).</li>\n</ul>"
  },
  {
    "id": 494,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đếm số nguyên dương nhỏ hơn 5 nguyên tố cùng nhau với 5 (hàm Euler \\(\\phi(5)\\)).",
    "cheat": "Vì 5 là <strong>số nguyên tố</strong> nên mọi số nguyên dương nhỏ hơn 5 (<code>1, 2, 3, 4</code>) đều nguyên tố cùng nhau với 5 \\(\\implies \\phi(5) = 5 - 1 = \\mathbf{4}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers less than 5</span> are <span class='kw' data-k='2'>relatively prime to 5</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương nhỏ hơn 5</span> <span class='kw' data-k='2'>nguyên tố cùng nhau với 5</span>?</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "2",
      "D": "5",
      "E": "None of the other choices is correct."
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với số nguyên tố \\(p\\), hàm phi Euler là \\(\\phi(p) = p - 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các số thỏa mãn là \\(\\{1, 2, 3, 4\\}\\), gồm 4 số. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy loại số 1 (chọn 3):</strong> \\(\\gcd(1, 5) = 1\\) nên số <code>1</code> luôn được tính là nguyên tố cùng nhau với mọi số!</li>\n</ul>"
  },
  {
    "id": 495,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính chất Hamilton của đồ thị đầy đủ \\(K_n\\) (\\(n \\ge 3\\)).",
    "cheat": "Với mọi \\(n \\ge 3\\), đồ thị đầy đủ \\(K_n\\) nối mọi cặp đỉnh với nhau nên luôn có <strong>chu trình Hamilton</strong> (<code>It has a Hamilton circuit.</code>) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Consider the graph <span class='kw' data-k='1'>\\(K_n\\) (\\(n \\ge 3\\))</span>. Choose the <span class='kw' data-k='2'>correct answer</span>.</p>",
    "viQ": "<p>Xét đồ thị đầy đủ <span class='kw' data-k='1'>\\(K_n\\) (\\(n \\ge 3\\))</span>. Chọn <span class='kw' data-k='2'>đáp án đúng</span>.</p>",
    "options": {
      "A": "It has does not have Hamilton paths.",
      "B": "It has a Hamilton path but does not have Hamilton circuits.",
      "C": "It has a Hamilton circuit."
    },
    "viOptions": {
      "A": "Nó không có đường đi Hamilton.",
      "B": "Nó có đường đi Hamilton nhưng không có chu trình Hamilton.",
      "C": "Nó có chu trình Hamilton."
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong \\(K_n\\) (\\(n \\ge 3\\)), mọi đỉnh đều có bậc \\(n - 1 \\ge n/2\\) (thỏa định lý Dirac), nên luôn có chu trình Hamilton.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bất kỳ hoán vị nào của \\(n\\) đỉnh trong \\(K_n\\) (\\(n \\ge 3\\)) đều tạo thành một chu trình Hamilton. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý điều kiện \\(n \\ge 3\\):</strong> \\(K_2\\) chỉ có 2 đỉnh nên chưa có chu trình Hamilton, nhưng từ \\(n \\ge 3\\) trở đi luôn có!</li>\n</ul>"
  },
  {
    "id": 496,
    "code": "[C11-SPT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số cạnh cần bỏ đi để thu được cây khung từ đồ thị liên thông.",
    "cheat": "Đếm số đỉnh và số cạnh:<br>• <strong>Số đỉnh:</strong> 5 đỉnh ngoài (<code>F,G,H,I,J</code>) + 5 đỉnh trong (<code>A,B,C,D,E</code>) = <strong>10 đỉnh</strong> \\(\\implies\\) cây khung cần \\(10 - 1 = \\mathbf{9}\\) cạnh.<br>• <strong>Số cạnh:</strong> vòng ngoài <code>5</code> cạnh + 5 nan hoa + khối trong là đồ thị đầy đủ \\(K_5\\) (<code>10</code> cạnh) = <strong>20 cạnh</strong>.<br>Số cạnh cần bỏ = \\(20 - 9 = \\mathbf{11}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>edges must be removed</span> from a connected graph to produce a <span class='kw' data-k='2'>spanning tree</span>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"230\" viewBox=\"0 0 240 230\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <!-- Outer pentagon F,G,H,I,J -->\n    <polygon points=\"32,88 112,24 212,68 182,196 62,190\"/>\n    <!-- Spokes -->\n    <line x1=\"32\" y1=\"88\" x2=\"88\" y2=\"86\"/>\n    <line x1=\"112\" y1=\"24\" x2=\"162\" y2=\"82\"/>\n    <line x1=\"212\" y1=\"68\" x2=\"178\" y2=\"144\"/>\n    <line x1=\"182\" y1=\"196\" x2=\"124\" y2=\"174\"/>\n    <line x1=\"62\" y1=\"190\" x2=\"66\" y2=\"132\"/>\n    <!-- Inner K5: A(66,132), B(88,86), C(162,82), D(178,144), E(124,174) -->\n    <line x1=\"66\" y1=\"132\" x2=\"88\" y2=\"86\"/><line x1=\"88\" y1=\"86\" x2=\"162\" y2=\"82\"/>\n    <line x1=\"162\" y1=\"82\" x2=\"178\" y2=\"144\"/><line x1=\"178\" y1=\"144\" x2=\"124\" y2=\"174\"/>\n    <line x1=\"124\" y1=\"174\" x2=\"66\" y2=\"132\"/>\n    <line x1=\"66\" y1=\"132\" x2=\"162\" y2=\"82\"/><line x1=\"66\" y1=\"132\" x2=\"178\" y2=\"144\"/>\n    <line x1=\"88\" y1=\"86\" x2=\"178\" y2=\"144\"/><line x1=\"88\" y1=\"86\" x2=\"124\" y2=\"174\"/>\n    <line x1=\"162\" y1=\"82\" x2=\"124\" y2=\"174\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"32\" cy=\"88\" r=\"2.6\"/><circle cx=\"112\" cy=\"24\" r=\"2.6\"/><circle cx=\"212\" cy=\"68\" r=\"2.6\"/>\n    <circle cx=\"182\" cy=\"196\" r=\"2.6\"/><circle cx=\"62\" cy=\"190\" r=\"2.6\"/>\n    <circle cx=\"66\" cy=\"132\" r=\"2.6\"/><circle cx=\"88\" cy=\"86\" r=\"2.6\"/><circle cx=\"162\" cy=\"82\" r=\"2.6\"/>\n    <circle cx=\"178\" cy=\"144\" r=\"2.6\"/><circle cx=\"124\" cy=\"174\" r=\"2.6\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"18\" y=\"88\">F</text><text x=\"114\" y=\"18\">G</text><text x=\"218\" y=\"68\">H</text>\n    <text x=\"188\" y=\"206\">I</text><text x=\"54\" y=\"206\">J</text>\n    <text x=\"52\" y=\"128\">A</text><text x=\"86\" y=\"76\">B</text><text x=\"165\" y=\"76\">C</text>\n    <text x=\"183\" y=\"140\">D</text><text x=\"118\" y=\"190\">E</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Phải <span class='kw' data-k='1'>bỏ đi bao nhiêu cạnh</span> từ đồ thị liên thông trong hình để thu được một <span class='kw' data-k='2'>cây khung</span>?</p>",
    "options": {
      "A": "10",
      "B": "12",
      "C": "13",
      "D": "11",
      "E": "None of the other answers are correct"
    },
    "viOptions": {
      "E": "Không có đáp án nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có \\(|V|\\) đỉnh và \\(|E|\\) cạnh cần bỏ đi đúng \\(|E| - (|V| - 1)\\) cạnh để thành cây khung.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số đỉnh: \\(|V| = 10\\) (<code>A..J</code>).</li>\n<li>Số cạnh: \\(5\\) (vòng ngoài) + \\(5\\) (nối trong-ngoài) + \\(\\binom{5}{2} = 10\\) (khối \\(K_5\\) bên trong) = \\(20\\) cạnh.</li>\n<li>Số cạnh cần bỏ = \\(20 - (10 - 1) = 11\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng đây là đồ thị Petersen (15 cạnh → bỏ 6):</strong> Nhìn kỹ khối trong <code>A, B, C, D, E</code> có đủ cả 5 cạnh ngũ giác lẫn 5 đường chéo (tức là \\(K_5\\) có 10 cạnh, không phải chỉ 5 cạnh sao)!</li>\n</ul>"
  },
  {
    "id": 497,
    "code": "[C5-IND-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Kiểm tra mệnh đề bất đẳng thức \\(3^n < n!\\).",
    "cheat": "Thử các giá trị nhỏ của \\(n\\):<br>• \\(n=5: 3^5 = 243 \\not< 120\\)<br>• \\(n=6: 3^6 = 729 \\not< 720\\) (xém chút!)<br>• <strong>\\(n=7: 3^7 = 2187 < 5040 = 7!\\)</strong> (<strong>ĐÚNG</strong> từ \\(n \\ge 7\\) trở đi!)<br>\\(\\implies\\) <strong><code>P(7), P(10) are true</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(P(n)\\) be the statement that <span class='kw' data-k='1'>\\(3^n < n!\\)</span>. Choose the <span class='kw' data-k='2'>correct answer</span>.</p>",
    "viQ": "<p>Cho \\(P(n)\\) là mệnh đề <span class='kw' data-k='1'>\\(3^n < n!\\)</span>. Chọn <span class='kw' data-k='2'>đáp án đúng</span>.</p>",
    "options": {
      "A": "\\(P(4), P(7)\\) are true",
      "B": "\\(P(5), P(8)\\) are true",
      "C": "\\(P(7), P(10)\\) are true",
      "D": "\\(P(6), P(9)\\) are true"
    },
    "viOptions": {
      "A": "\\(P(4), P(7)\\) đúng",
      "B": "\\(P(5), P(8)\\) đúng",
      "C": "\\(P(7), P(10)\\) đúng",
      "D": "\\(P(6), P(9)\\) đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tìm giá trị cơ sở \\(n_0\\) nhỏ nhất sao cho \\(3^n < n!\\), từ đó bằng quy nạp suy ra đúng với mọi \\(n \\ge n_0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(P(6): 3^6 = 729 > 720 = 6!\\) (Sai).</li>\n<li>\\(P(7): 3^7 = 2187 < 5040 = 7!\\) (Đúng), suy ra đúng với mọi \\(n \\ge 7\\), bao gồm cả \\(P(10)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đoán \\(P(6)\\) đúng (chọn D):</strong> \\(6! = 720\\) chỉ kém \\(3^6 = 729\\) đúng 9 đơn vị, phải lên tới \\(n = 7\\) mới bắt đầu vượt!</li>\n</ul>"
  },
  {
    "id": 498,
    "code": "[C11-TRA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Duyệt cây theo thứ tự sau (<em>Postorder Traversal</em>).",
    "cheat": "Postorder = <strong>Con (Trái → Phải) → Gốc</strong>:<br>• Nhánh trái <code>b</code>: <code>a - c - f - g - e - b</code><br>• Nhánh phải <code>h</code>: <code>i - j - k - n - m - o - p - l - h</code><br>• Cuối cùng gốc <code>d</code>!<br>Khớp <strong>A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>postorder traversal</span> of the <span class='kw' data-k='2'>tree</span></p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"320\" height=\"190\" viewBox=\"0 0 320 190\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#0f172a\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"145\" y1=\"22\" x2=\"72\" y2=\"54\"/><line x1=\"145\" y1=\"22\" x2=\"220\" y2=\"62\"/>\n    <line x1=\"72\" y1=\"54\" x2=\"40\" y2=\"100\"/><line x1=\"72\" y1=\"54\" x2=\"72\" y2=\"100\"/><line x1=\"72\" y1=\"54\" x2=\"106\" y2=\"100\"/>\n    <line x1=\"106\" y1=\"100\" x2=\"88\" y2=\"140\"/><line x1=\"106\" y1=\"100\" x2=\"124\" y2=\"140\"/>\n    <line x1=\"220\" y1=\"62\" x2=\"188\" y2=\"104\"/><line x1=\"220\" y1=\"62\" x2=\"252\" y2=\"104\"/>\n    <line x1=\"252\" y1=\"104\" x2=\"210\" y2=\"140\"/><line x1=\"252\" y1=\"104\" x2=\"236\" y2=\"140\"/>\n    <line x1=\"252\" y1=\"104\" x2=\"266\" y2=\"140\"/><line x1=\"252\" y1=\"104\" x2=\"294\" y2=\"140\"/>\n    <line x1=\"236\" y1=\"140\" x2=\"224\" y2=\"176\"/><line x1=\"236\" y1=\"140\" x2=\"250\" y2=\"176\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.5\">\n    <circle cx=\"145\" cy=\"22\" r=\"2.8\"/><circle cx=\"72\" cy=\"54\" r=\"2.8\"/><circle cx=\"220\" cy=\"62\" r=\"2.8\"/>\n    <circle cx=\"40\" cy=\"100\" r=\"2.8\"/><circle cx=\"72\" cy=\"100\" r=\"2.8\"/><circle cx=\"106\" cy=\"100\" r=\"2.8\"/>\n    <circle cx=\"88\" cy=\"140\" r=\"2.8\"/><circle cx=\"124\" cy=\"140\" r=\"2.8\"/>\n    <circle cx=\"188\" cy=\"104\" r=\"2.8\"/><circle cx=\"252\" cy=\"104\" r=\"2.8\"/>\n    <circle cx=\"210\" cy=\"140\" r=\"2.8\"/><circle cx=\"236\" cy=\"140\" r=\"2.8\"/><circle cx=\"266\" cy=\"140\" r=\"2.8\"/><circle cx=\"294\" cy=\"140\" r=\"2.8\"/>\n    <circle cx=\"224\" cy=\"176\" r=\"2.8\"/><circle cx=\"250\" cy=\"176\" r=\"2.8\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"142\" y=\"36\">d</text><text x=\"61\" y=\"52\">b</text><text x=\"225\" y=\"60\">h</text>\n    <text x=\"29\" y=\"102\">a</text><text x=\"61\" y=\"102\">c</text><text x=\"111\" y=\"102\">e</text>\n    <text x=\"77\" y=\"142\">f</text><text x=\"129\" y=\"142\">g</text>\n    <text x=\"178\" y=\"106\">i</text><text x=\"257\" y=\"104\">l</text>\n    <text x=\"200\" y=\"144\">j</text><text x=\"242\" y=\"138\">m</text><text x=\"271\" y=\"144\">o</text><text x=\"299\" y=\"144\">p</text>\n    <text x=\"213\" y=\"178\">k</text><text x=\"255\" y=\"178\">n</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm thứ tự <span class='kw' data-k='1'>duyệt hậu tự (postorder)</span> của <span class='kw' data-k='2'>cây</span> trên.</p>",
    "options": {
      "A": "a - c - f - g - e - b - i - j - k - n - m - o - p - l - h - d",
      "B": "d - b - a - c - e - f - g - h - i - l - j - m - k - n - o - p",
      "C": "a - b - c - f - e - g - d - i - h - j - l - k - m - n - o - p",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Duyệt hậu tự (Postorder): duyệt hết tất cả các cây con từ trái sang phải rồi mới thăm gốc ở cuối cùng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cây con <code>b</code>: <code>a - c - f - g - e - b</code>.</li>\n<li>Cây con <code>h</code>: <code>i - j - k - n - m - o - p - l - h</code>.</li>\n<li>Thăm gốc <code>d</code> cuối cùng \\(\\implies\\) khớp A. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Duyệt hậu tự bắt buộc phải kết thúc bằng đỉnh gốc <code>d</code> — chỉ duy nhất đáp án A kết thúc bằng <code>d</code>!</li>\n</ul>"
  },
  {
    "id": 499,
    "code": "[C4-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Phân tích thừa số nguyên tố của \\(326700000\\).",
    "cheat": "Tách phần <code>10⁵</code> ra trước:<br>\\(326700000 = 3267 \\times 10^5 = 3267 \\times 2^5 \\times 5^5\\).<br>Chia tiếp \\(3267\\): chia hết cho 9 (\\(3+2+6+7=18\\)) \\(\\to 3267 = 9 \\times 363 = 27 \\times 121 = 3^3 \\times 11^2\\).<br>Các thừa số nguyên tố phân biệt: <code>2, 3, 5, 11</code>.<br>Tổng = \\(2 + 3 + 5 + 11 = \\mathbf{21}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>The number <span class='kw' data-k='1'>\\(n = 326700000\\)</span> can be written uniquely as a <span class='kw' data-k='2'>product of powers of distinct primes</span>,<br>\\(n = a^x b^y c^z d^t\\), where \\(a, b, c, d\\) are primes and \\(x, y, z, t &gt; 0\\).<br>Find <span class='kw' data-k='3'>\\(a + b + c + d\\)</span>.</p>",
    "viQ": "<p>Số <span class='kw' data-k='1'>\\(n = 326700000\\)</span> phân tích thành <span class='kw' data-k='2'>tích lũy thừa các số nguyên tố phân biệt</span> \\(a^x b^y c^z d^t\\). Tìm <span class='kw' data-k='3'>\\(a + b + c + d\\)</span>.</p>",
    "options": {
      "A": "21",
      "B": "23",
      "C": "28",
      "D": "19"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý cơ bản của số học: mọi số nguyên \\(> 1\\) đều phân tích duy nhất thành tích các thừa số nguyên tố.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(326700000 = 10^5 \\times 3267 = 2^5 \\cdot 5^5 \\cdot 3^3 \\cdot 11^2\\).</li>\n<li>\\(a + b + c + d = 2 + 3 + 5 + 11 = 21\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo tách số 0 cuối:</strong> 5 chữ số 0 ở cuối cho ngay hai thừa số <code>2</code> và <code>5</code>, chỉ cần chia nốt phần đầu <code>3267</code>!</li>\n</ul>"
  },
  {
    "id": 500,
    "code": "[C1-BIT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tính phép toán bit <code>XOR</code> giữa hai chuỗi bit.",
    "cheat": "So từng bit (giống nhau ra <code>0</code>, khác nhau ra <code>1</code>):<br><code>1011001</code><br><code>0111011</code> (XOR)<br>= <strong><code>1100010</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Compute<br><span class='kw' data-k='1'><code>1011001 XOR 0111011</code></span></p>",
    "viQ": "<p>Tính phép toán bit <span class='kw' data-k='1'><code>1011001 XOR 0111011</code></span>.</p>",
    "options": {
      "A": "1100001",
      "B": "None of the other choices is correct",
      "C": "1100110",
      "D": "1100010"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép <code>XOR</code> từng bit trả về <code>1</code> nếu hai bit khác nhau và <code>0</code> nếu giống nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>1^0=1, 0^1=1, 1^1=0, 1^1=0, 0^0=0, 0^1=1, 1^1=0</code> \\(\\implies\\) <code>1100010</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra bit đầu và bit cuối:</strong> Bit đầu <code>1^0 = 1</code>, bit cuối <code>1^1 = 0</code>; bit áp chót <code>0^1 = 1</code> \\(\\implies\\) đuôi <code>10</code> (loại A).</li>\n</ul>"
  }
];
