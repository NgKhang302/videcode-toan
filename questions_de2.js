window.DE2_QUESTIONS = [
  {
    "id": 101,
    "code": "[C3-SORT-01]",
    "codeNote": "Cùng khuôn với Câu 60 — Bubble Sort",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Truy vết thuật toán Sắp xếp nổi bọt (<em>Bubble Sort</em>) sau lượt chạy đầu tiên (\\(i = 1\\)).",
    "cheat": "Lượt \\(i = 1\\) của Bubble Sort: quét từ trái qua phải, cứ <strong>trái &gt; phải</strong> thì đổi chỗ <kbd class=\"casio-key\">→</kbd> đẩy số LỚN NHẤT (<code>7</code>) trôi về cuối bảng! <strong>Cheat Lỏ:</strong> <em>\"Bubble Sort xong lượt 1: số lớn nhất nhảy về cuối, các số còn lại giữ nguyên thứ tự tương đối khi đi qua nó!\"</em>",
    "q": "<p>Given the <span class='kw'>Bubble sort</span> <span class='kw'>algorithm</span>:</p>\n<pre class=\"pseudo-block\"><b>Procedure</b> Bubblesort(a₁, a₂, …, aₙ: integer)\n<b>for</b> i = 1 <b>to</b> (n − 1) <b>do</b>\n    <b>for</b> j = 1 <b>to</b> (n − i) <b>do</b>\n        <b>if</b> aⱼ &gt; aⱼ₊₁ <b>then</b>\n            swap(aⱼ, aⱼ₊₁)</pre>\n<p>If input = <code>3, 2, 4, 7, 1, 6, 5</code>, <span class='kw'>find</span> the order of the elements after completing the first pass (\\(i = 1\\)).</p>",
    "viQ": "<p>Cho <span class='kw'>thuật toán</span> <span class='kw'>Bubble sort</span> (Sắp xếp nổi bọt). Với đầu vào <code>3, 2, 4, 7, 1, 6, 5</code>, hãy <span class='kw'>tìm</span> thứ tự các phần tử sau khi hoàn thành lượt duyệt đầu tiên (\\(i = 1\\)).</p>",
    "options": {
      "A": "<code>2, 3, 4, 1, 6, 5, 7</code>",
      "B": "<code>2, 3, 4, 1, 5, 6, 7</code>",
      "C": "<code>2, 3, 1, 4, 6, 5, 7</code>",
      "D": "<code>2, 3, 1, 4, 5, 6, 7</code>",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Ở lượt ngoài \\(i = 1\\), vòng lặp trong \\(j\\) chạy từ \\(1\\) đến \\(n - 1 = 6\\), lần lượt so sánh từng cặp kề nhau \\((a_j, a_{j+1})\\); nếu \\(a_j &gt; a_{j+1}\\) thì đổi chỗ.</li>\n<li>Sau đúng 1 lượt, phần tử lớn nhất chắc chắn nổi lên vị trí cuối cùng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Khởi tạo:</strong> <code>3, 2, 4, 7, 1, 6, 5</code></li>\n<li><strong>Chạy từng bước \\(j = 1 \\dots 6\\):</strong>\n  <ol class=\"sol-list\">\n    <li>\\(j=1\\): so <code>3 &gt; 2</code> (đổi) \\(\\to\\) <code><strong>2, 3</strong>, 4, 7, 1, 6, 5</code></li>\n    <li>\\(j=2\\): so <code>3 &lt; 4</code> (giữ) \\(\\to\\) <code>2, 3, 4, 7, 1, 6, 5</code></li>\n    <li>\\(j=3\\): so <code>4 &lt; 7</code> (giữ) \\(\\to\\) <code>2, 3, 4, 7, 1, 6, 5</code></li>\n    <li>\\(j=4\\): so <code>7 &gt; 1</code> (đổi) \\(\\to\\) <code>2, 3, 4, <strong>1, 7</strong>, 6, 5</code></li>\n    <li>\\(j=5\\): so <code>7 &gt; 6</code> (đổi) \\(\\to\\) <code>2, 3, 4, 1, <strong>6, 7</strong>, 5</code></li>\n    <li>\\(j=6\\): so <code>7 &gt; 5</code> (đổi) \\(\\to\\) <code>2, 3, 4, 1, 6, <strong>5, 7</strong></code></li>\n  </ol>\n</li>\n<li>Kết quả sau lượt 1: <code>2, 3, 4, 1, 6, 5, 7</code> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chạy luôn lượt 2 (chọn nhầm B):</strong> Đáp án B (<code>..., 5, 6, 7</code>) là kết quả sau khi chạy xong lượt 2 (\\(i=2\\)), đề chỉ hỏi lượt đầu tiên (\\(i=1\\)).</li>\n<li><strong>Bẫy nhầm sang Insertion Sort (chọn nhầm C/D):</strong> Ở lượt 1, số <code>1</code> không thể nhảy vọt lên trước số <code>4</code> trong Bubble Sort vì <code>4 &lt; 7</code> không bị đổi chỗ.</li>\n</ul>"
  },
  {
    "id": 102,
    "code": "[C1-QUA-03]",
    "codeNote": "Dạng mới — Khai triển lượng từ trên tập hữu hạn",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Khai triển mệnh đề lượng từ \\(\\forall x [(x \\ge 1) \\to P(x)]\\) trên miền hữu hạn.",
    "cheat": "Gặp \\(\\forall x [(điều\\ kiện) \\to P(x)]\\): lọc đúng các số thỏa điều kiện (<code>1, 2, 3</code>) rồi nối bằng dấu <strong>VÀ (\\(\\land\\))</strong>! <strong>Cheat Lỏ:</strong> <em>\"Với mọi (\\(\\forall\\)) kéo theo: bỏ phần sai điều kiện, phần đúng thì nối <strong>VÀ</strong> sạch!\"</em>",
    "q": "<p>Let \\(P(x)\\) be a propositional function on \\(\\{-2, -1, 0, 1, 2, 3\\}\\).</p>\n<p>Find a <span class='kw'>proposition</span> that is <span class='kw'>logically equivalent</span> to</p>\n<div class=\"math-display\">\\[\\forall x [(x \\ge 1) \\to P(x)]\\]</div>\n<p>(i) \\(P(1) \\to (P(2) \\land P(3))\\)<br>(ii) \\(P(1) \\lor P(2) \\lor P(3)\\)<br>(iii) \\(P(1) \\land P(2) \\land P(3)\\)<br>(iv) \\(P(1) \\to (P(2) \\lor P(3))\\)</p>",
    "viQ": "<p>Cho hàm <span class='kw'>mệnh đề</span> \\(P(x)\\) trên tập \\(\\{-2, -1, 0, 1, 2, 3\\}\\). Tìm mệnh đề <span class='kw'>tương đương logic</span> với \\(\\forall x [(x \\ge 1) \\to P(x)]\\).</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(iv)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Lượng từ \\(\\forall x\\) trên tập hữu hạn tương đương phép hội (\\(\\land\\)) của tất cả các phần tử trong miền.</li>\n<li>Với phép kéo theo \\(A \\to B\\), nếu giả thiết \\(A\\) <strong>Sai (F)</strong> thì \\((F \\to B) \\equiv T\\) (luôn đúng, không ảnh hưởng phép \\(\\land\\)). Nếu \\(A\\) <strong>Đúng (T)</strong> thì \\((T \\to B) \\equiv B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(x \\in \\{-2, -1, 0\\}\\): điều kiện \\(x \\ge 1\\) là <strong>Sai</strong> \\(\\implies (F \\to P(x)) \\equiv T\\) (triệt tiêu trong phép \\(\\land\\)).</li>\n<li>Với \\(x \\in \\{1, 2, 3\\}\\): điều kiện \\(x \\ge 1\\) là <strong>Đúng</strong> \\(\\implies (T \\to P(x)) \\equiv P(x)\\).</li>\n<li>Suy ra: \\(\\forall x [(x \\ge 1) \\to P(x)] \\equiv P(1) \\land P(2) \\land P(3)\\) \\(\\implies\\) Đúng là <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm dấu \\(\\lor\\) (Đáp án B):</strong> Lượng từ \\(\\forall\\) luôn khai triển thành phép <strong>VÀ (\\(\\land\\))</strong>, chỉ có \\(\\exists\\) mới khai triển thành <strong>HOẶC (\\(\\lor\\))</strong>.</li>\n</ul>"
  },
  {
    "id": 103,
    "code": "[C10-BIP-03]",
    "codeNote": "Dạng mới — Số cạnh tối đa của đơn đồ thị hai phía",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số cạnh tối đa của đơn đồ thị hai phía (<em>Bipartite simple graph</em>) có \\(v\\) đỉnh.",
    "cheat": "Bấm Casio <kbd class=\"casio-key\">MENU 1</kbd>: lấy bình phương số đỉnh chia 4 làm tròn xuống: <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>9</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Cạnh max của đồ thị 2 phía \\(v\\) đỉnh = chia đôi 2 phe (\\(3 \\times 3 = 9\\)) hoặc phang ngay \\(\\lfloor v^2 / 4 \\rfloor\\)!\"</em>",
    "q": "<p>Let \\(G\\) be a <span class='kw'>bipartite</span> <span class='kw'>simple graph</span> with 6 <span class='kw'>vertices</span>. Find the <span class='kw'>maximum</span> number of <span class='kw'>edges</span> of \\(G\\).</p>",
    "viQ": "<p>Cho \\(G\\) là một <span class='kw'>đơn đồ thị</span> <span class='kw'>hai phía</span> có 6 <span class='kw'>đỉnh</span>. Tìm số <span class='kw'>cạnh</span> <span class='kw'>lớn nhất</span> có thể của \\(G\\).</p>",
    "options": {
      "A": "9",
      "B": "10",
      "C": "8",
      "D": "11",
      "E": "12"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đồ thị hai phía chia \\(v\\) đỉnh thành 2 tập \\(V_1, V_2\\) có kích thước \\(a\\) và \\(b\\) (\\(a + b = v\\)). Để số cạnh tối đa, mọi đỉnh ở \\(V_1\\) nối với mọi đỉnh ở \\(V_2\\) (đồ thị \\(K_{a,b}\\)) \\(\\implies\\) số cạnh là \\(a \\cdot b\\).</li>\n<li>Tích \\(a \\cdot b\\) lớn nhất khi 2 tập cân bằng nhất: \\(a = \\lfloor v/2 \\rfloor, b = \\lceil v/2 \\rceil\\), tức \\(|E|_{\\max} = \\lfloor v^2 / 4 \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(v = 6\\), chia đều nhất là \\(a = 3, b = 3\\) (đồ thị \\(K_{3,3}\\)).</li>\n<li>Số cạnh tối đa: \\(3 \\times 3 = \\mathbf{9}\\) (hoặc \\(\\lfloor 6^2 / 4 \\rfloor = 9\\)).</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><code>9</code></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dùng nhầm công thức đồ thị đầy đủ \\(K_6\\):</strong> Đừng bấm \\(6 \\times 5 / 2 = 15\\)! Đồ thị <strong>hai phía</strong> không cho phép nối cạnh trong cùng một phe.</li>\n</ul>"
  },
  {
    "id": 104,
    "code": "[C1-NEG-01]",
    "codeNote": "Cùng khuôn với Câu 61",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Phủ định mệnh đề lượng từ chứa phép kéo theo \\(\\neg[\\exists x (P(x) \\to Q(x))]\\).",
    "cheat": "Đẩy dấu \\(\\neg\\) vào trong: <strong>đổi \\(\\exists \\to \\forall\\)</strong>, rồi lật kéo theo \\(\\neg(P \\to Q) \\equiv P \\land \\neg Q\\)! <strong>Cheat Lỏ:</strong> <em>\"Phủ định kéo theo = GIỮ ĐẦU + PHỦ ĐUÔI + nối VÀ (\\(P \\land \\neg Q\\))!\"</em>",
    "q": "<p>Find the <span class='kw'>negation</span> of the <span class='kw'>proposition</span></p>\n<div class=\"math-display\">\\[\\exists x (P(x) \\to Q(x))\\]</div>\n<p>(i) \\(\\forall x (Q(x) \\to P(x))\\)<br>(ii) \\(\\forall x (\\neg Q(x) \\to P(x))\\)<br>(iii) \\(\\forall x (\\neg Q(x) \\land P(x))\\)<br>(iv) \\(\\forall x (\\neg Q(x) \\land \\neg P(x))\\)</p>",
    "viQ": "<p>Tìm <span class='kw'>phủ định</span> của <span class='kw'>mệnh đề</span> \\(\\exists x (P(x) \\to Q(x))\\).</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(ii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc De Morgan cho lượng từ:</strong> \\(\\neg(\\exists x R(x)) \\equiv \\forall x \\neg R(x)\\).</li>\n<li><strong>Phủ định phép kéo theo:</strong> \\(\\neg(P \\to Q) \\equiv \\neg(\\neg P \\lor Q) \\equiv P \\land \\neg Q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bước 1: Đẩy \\(\\neg\\) qua \\(\\exists x\\) \\(\\to\\) \\(\\forall x \\, \\neg(P(x) \\to Q(x))\\).</li>\n<li>Bước 2: Phủ định \\(P(x) \\to Q(x)\\) thành \\(P(x) \\land \\neg Q(x)\\), giao hoán lại thành \\(\\forall x (\\neg Q(x) \\land P(x))\\).</li>\n<li>Khớp đúng mục <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ nguyên mũi tên \\(\\to\\) (chọn nhầm i hoặc ii):</strong> Phủ định của phép kéo theo <strong>không bao giờ</strong> còn dấu mũi tên \\(\\to\\), luôn biến thành dấu <strong>\\(\\land\\)</strong>!</li>\n<li><strong>Bẫy phủ định cả hai vế (chọn nhầm iv):</strong> Chỉ phủ định vế sau \\(Q(x)\\), giữ nguyên vế đầu \\(P(x)\\).</li>\n</ul>"
  },
  {
    "id": 105,
    "code": "[C4-BAS-01]",
    "codeNote": "Cùng khuôn với Câu 93",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Nhân hai số trong hệ nhị phân (<em>Binary multiplication</em>).",
    "cheat": "Mở Casio <kbd class=\"casio-key\">MENU 3</kbd> (Base-N), bấm <kbd class=\"casio-key\">log</kbd> (chuyển <strong>BIN</strong>) rồi nhân thẳng <code>1110 × 1011 =</code>! <strong>Cheat Lỏ:</strong> <em>\"Nhân/cộng nhị phân: vào <strong>MENU 3 → BIN</strong> bấm thẳng như hệ 10!\"</em>",
    "q": "<p>Find the <span class='kw'>product</span> of \\(a = (1110)_2\\) and \\(b = (1011)_2\\).</p>",
    "viQ": "<p>Tìm <span class='kw'>tích</span> của hai số nhị phân \\(a = (1110)_2\\) và \\(b = (1011)_2\\).</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "10001110",
      "C": "11001001",
      "D": "11110000",
      "E": "10011010"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đổi cả hai số sang hệ 10, nhân lại rồi đổi ngược về hệ 2 (hoặc bấm trực tiếp trong chế độ Base-N trên Casio).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Cách 1 — Casio (<kbd class=\"casio-key\">MENU 3</kbd> Base-N):</strong>\n  <ol class=\"sol-list\">\n    <li>Bấm <kbd class=\"casio-key\">MENU 3</kbd> <kbd class=\"casio-key\">log</kbd> (màn hình hiện chữ <code>Bin</code>).</li>\n    <li>Bấm <kbd class=\"casio-key\">1110</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">1011</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n    <li>Màn hình hiện <code>0000000010011010</code> \\(\\to\\) bỏ các số 0 đứng đầu được <strong><code>10011010</code></strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n  </ol>\n</li>\n<li><strong>Cách 2 — Nhẩm nhanh qua hệ 10:</strong> \\((1110)_2 = 14\\), \\((1011)_2 = 11 \\implies 14 \\times 11 = 154 = 128 + 16 + 8 + 2 = (10011010)_2\\).</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đổi sang chế độ BIN trước khi gõ:</strong> Nếu để chế độ <code>Dec</code> bấm <code>1110 × 1011</code> sẽ ra số thập phân chứ không phải nhị phân!</li>\n</ul>"
  },
  {
    "id": 106,
    "code": "[C3-BIN-01]",
    "codeNote": "Dạng mới — Truy vết Binary Search",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Truy vết danh sách con (<em>sublist</em>) trong thuật toán Tìm kiếm nhị phân (<em>Binary Search</em>).",
    "cheat": "Tính trung vị \\(m = \\lfloor (i+j)/2 \\rfloor\\): nếu \\(x &gt; a_m\\) thì bỏ nửa trái (lấy <strong>từ \\(m+1\\) đến \\(j\\)</strong>); ngược lại giữ nửa trái (<strong>từ \\(i\\) đến \\(m\\)</strong>)! <strong>Cheat Lỏ:</strong> <em>\"Binary Search chặt đôi: lớn hơn giữa thì nhảy sang <strong>m+1</strong>, nhỏ hơn hoặc bằng thì giữ tới <strong>m</strong>!\"</em>",
    "q": "<p>Given the Binary search <span class='kw'>algorithm</span>:</p>\n<pre class=\"pseudo-block\"><b>procedure</b> Binarysearch(a₁ &lt; a₂ &lt; … &lt; aₙ, x: integer)\ni := 1\nj := n\n<b>while</b> (i &lt; j)\n    m := ⌊(i + j)/2⌋\n    <b>if</b> x &gt; aₘ <b>then</b> i := m + 1\n    <b>else</b> j := m\n<b>if</b> x = aᵢ <b>then</b> location := i\n<b>else</b> location := 0</pre>\n<p>If input = <code>2, 4, 5, 7, 8, 9, 10, 13</code> and \\(x = 11\\), after the second time of dividing into sublists, the sublist to be considered is ___.</p>",
    "viQ": "<p>Cho <span class='kw'>thuật toán</span> Tìm kiếm nhị phân. Nếu đầu vào là <code>2, 4, 5, 7, 8, 9, 10, 13</code> và \\(x = 11\\), sau lần chia đôi thứ hai, danh sách con cần xét là ___.</p>",
    "options": {
      "A": "<code>10, 13</code>",
      "B": "<code>9, 10, 13</code>",
      "C": "<code>9, 10</code>",
      "D": "<code>10</code>"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đánh chỉ số từ \\(1\\) đến \\(n = 8\\): \\(a_1=2, a_2=4, a_3=5, a_4=7, a_5=8, a_6=9, a_7=10, a_8=13\\).</li>\n<li>Mỗi vòng <code>while</code> kiểm tra \\(m = \\lfloor(i+j)/2\\rfloor\\) và thu hẹp khoảng \\([i, j]\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Khởi tạo:</strong> \\(i = 1, j = 8\\) (xét cả 8 số).</li>\n<li><strong>Lần chia 1:</strong> \\(m = \\lfloor (1+8)/2 \\rfloor = 4 \\implies a_4 = 7\\). Vì \\(x = 11 &gt; 7\\) nên gán \\(i = 4 + 1 = 5\\), giữ \\(j = 8\\) \\(\\to\\) danh sách con: <code>8, 9, 10, 13</code>.</li>\n<li><strong>Lần chia 2:</strong> \\(m = \\lfloor (5+8)/2 \\rfloor = 6 \\implies a_6 = 9\\). Vì \\(x = 11 &gt; 9\\) nên gán \\(i = 6 + 1 = 7\\), giữ \\(j = 8\\) \\(\\to\\) danh sách con: <strong><code>10, 13</code></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ lại phần tử giữa \\(a_m\\) (chọn nhầm B: <code>9, 10, 13</code>):</strong> Khi \\(x &gt; a_m\\), code gán <code>i := m + 1</code> (loại bỏ luôn \\(a_6 = 9\\)), chỉ khi <code>else</code> (\\(x \\le a_m\\)) mới giữ lại \\(a_m\\).</li>\n</ul>"
  },
  {
    "id": 107,
    "code": "[C4-LEG-01]",
    "codeNote": "Cùng khuôn với Câu 85",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đếm số chữ số 0 tận cùng của \\(n!\\) (Công thức Legendre với \\(p = 5\\)).",
    "cheat": "Số số <code>0</code> tận cùng của \\(n!\\) = lấy \\(n\\) chia nguyên liên tiếp cho <code>5</code>, <code>25</code>, <code>125</code>... rồi cộng lại: \\(\\lfloor 24/5 \\rfloor = 4\\)! <strong>Cheat Lỏ:</strong> <em>\"Đếm số 0 đuôi \\(n!\\): cứ lấy \\(n\\) chia liên tiếp cho <strong>5</strong> (bỏ phần lẻ) rồi cộng sạch!\"</em>",
    "q": "<p>How many <span class='kw'>0s</span> are there <span class='kw'>at the end of</span> \\(24!\\) ?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>chữ số 0</span> <span class='kw'>ở tận cùng của</span> \\(24!\\) ?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mỗi chữ số <code>0</code> tận cùng sinh ra từ một cặp thừa số \\(2 \\times 5 = 10\\). Trong \\(n!\\), số lượng thừa số \\(2\\) luôn nhiều hơn số lượng thừa số \\(5\\), nên số chữ số <code>0</code> tận cùng bằng đúng <strong>số mũ của 5</strong> trong phân tích thừa số nguyên tố của \\(n!\\).</li>\n<li><strong>Công thức Legendre:</strong> \\(e_5(n!) = \\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\lfloor n/125 \\rfloor + \\dots\\)</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Áp dụng với \\(n = 24\\):\n  <div class=\"math-display\">\\[\\left\\lfloor \\frac{24}{5} \\right\\rfloor + \\left\\lfloor \\frac{24}{25} \\right\\rfloor = 4 + 0 = \\mathbf{4}\\]</div>\n</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">24</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to 4.8\\) (lấy phần nguyên <strong><code>4</code></strong>) \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy làm tròn lên thành 5 (Đáp án C):</strong> \\(24 / 5 = 4.8\\) phải lấy <strong>phần nguyên dưới (sàn)</strong> là <code>4</code>, không làm tròn lên 5! (Phải từ \\(25!\\) mới có thêm số 5 thứ hai ở 25).</li>\n</ul>"
  },
  {
    "id": 108,
    "code": "[C10-INC-01]",
    "codeNote": "Cùng khuôn với Câu 92",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính tổng phần tử trên một hàng của Ma trận liên thuộc (<em>Incidence matrix</em>).",
    "cheat": "Tổng các số trên hàng \\(v_4\\) của ma trận liên thuộc = <strong>BẬC của đỉnh \\(v_4\\)</strong>! Nhìn hình đỉnh \\(v_4\\) có 3 dây nối vào (\\(e_2, e_3, e_5\\)) \\(\\implies\\) <strong>3</strong>! <strong>Cheat Lỏ:</strong> <em>\"Tổng hàng \\(k\\) ma trận liên thuộc = đếm số dây cắm vào đỉnh \\(v_k\\)!\"</em>",
    "q": "<p>Let \\(M\\) be the <span class='kw'>incidence matrix</span> of the given <span class='kw'>graph</span> with the rows indexed by \\(v_1, v_2, v_3, v_4\\), and the columns indexed by \\(e_1, e_2, e_3, e_4, e_5\\). What is the sum of the entries in the fourth row of \\(M\\)?</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 280 220\" class=\"q-svg\" aria-label=\"Graph with vertices v1..v4 and edges e1..e5\">\n  <g stroke=\"#0f766e\" stroke-width=\"2.2\" fill=\"none\">\n    <line x1=\"65\" y1=\"45\" x2=\"215\" y2=\"45\"/>\n    <line x1=\"65\" y1=\"45\" x2=\"65\" y2=\"175\"/>\n    <line x1=\"215\" y1=\"45\" x2=\"65\" y2=\"175\"/>\n    <line x1=\"65\" y1=\"45\" x2=\"215\" y2=\"175\"/>\n    <line x1=\"65\" y1=\"175\" x2=\"215\" y2=\"175\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"140\" y=\"34\">e₁</text><text x=\"45\" y=\"114\">e₂</text><text x=\"122\" y=\"135\">e₃</text>\n    <text x=\"165\" y=\"122\">e₄</text><text x=\"140\" y=\"196\">e₅</text>\n  </g>\n  <g fill=\"#ef4444\" stroke=\"var(--bg-surface)\" stroke-width=\"1.5\">\n    <circle cx=\"65\" cy=\"45\" r=\"5.5\"/><circle cx=\"215\" cy=\"45\" r=\"5.5\"/>\n    <circle cx=\"65\" cy=\"175\" r=\"5.5\"/><circle cx=\"215\" cy=\"175\" r=\"5.5\"/>\n  </g>\n  <g font-size=\"14\" font-weight=\"800\" fill=\"currentColor\">\n    <text x=\"52\" y=\"30\">v₁</text><text x=\"210\" y=\"30\">v₂</text>\n    <text x=\"48\" y=\"198\">v₄</text><text x=\"214\" y=\"198\">v₃</text>\n  </g>\n</svg></div>",
    "viQ": "<p>Cho \\(M\\) là <span class='kw'>ma trận liên thuộc</span> của <span class='kw'>đồ thị</span> đã cho với các hàng đánh chỉ số \\(v_1, v_2, v_3, v_4\\) và các cột đánh chỉ số \\(e_1, e_2, e_3, e_4, e_5\\). Tổng các phần tử ở hàng thứ 4 của \\(M\\) là bao nhiêu?</p>",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "0"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Trong ma trận liên thuộc đỉnh–cạnh của đơn đồ thị, ô \\((i, j) = 1\\) nếu cạnh \\(e_j\\) nối vào đỉnh \\(v_i\\), ngược lại bằng \\(0\\).</li>\n<li>Do đó, tổng các số trên hàng thứ \\(i\\) chính bằng <strong>bậc của đỉnh \\(v_i\\)</strong> (\\(\\deg(v_i)\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hàng thứ 4 ứng với đỉnh <strong>\\(v_4\\)</strong> (góc dưới bên trái).</li>\n<li>Đếm các cạnh nối trực tiếp vào \\(v_4\\): có <strong>3 cạnh</strong> là \\(e_2, e_3, e_5\\) (hàng 4 là <code>[0, 1, 1, 0, 1]</code>).</li>\n<li>Tổng hàng 4 = \\(0 + 1 + 1 + 0 + 1 = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm vị trí đỉnh \\(v_3\\) và \\(v_4\\):</strong> Trên hình đỉnh góc dưới-trái là \\(v_4\\) (bậc 3), còn góc dưới-phải mới là \\(v_3\\) (bậc 2). Đừng đọc theo chiều kim đồng hồ mà nhầm sang \\(v_3\\) ra đáp án <code>2</code>!</li>\n</ul>"
  },
  {
    "id": 109,
    "code": "[C11-TRV-01]",
    "codeNote": "Cùng khuôn với Câu 17",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Duyệt cây nhị phân theo thứ tự giữa (<em>Inorder traversal</em>).",
    "cheat": "<strong>Inorder = Trái → Gốc → Phải</strong>! Nhìn gốc <code>a</code> nằm ở GIỮA: nhánh trái là <code>e-c-h</code>, rồi tới <code>a</code>, rồi nhánh phải! <strong>Cheat Lỏ:</strong> <em>\"Pre: Gốc đầu · In: Gốc giữa · Post: Gốc cuối! Thấy gốc <code>a</code> đứng giữa chỉ có đúng 1 đáp án B!\"</em>",
    "q": "<p>Find the inorder traversal of the <span class='kw'>tree</span>.</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 320 205\" class=\"q-svg\" aria-label=\"Binary tree for inorder traversal\">\n  <g stroke=\"currentColor\" stroke-width=\"1.9\" fill=\"none\">\n    <line x1=\"130\" y1=\"28\" x2=\"72\" y2=\"78\"/><line x1=\"130\" y1=\"28\" x2=\"195\" y2=\"78\"/>\n    <line x1=\"72\" y1=\"78\" x2=\"36\" y2=\"132\"/><line x1=\"72\" y1=\"78\" x2=\"108\" y2=\"132\"/>\n    <line x1=\"195\" y1=\"78\" x2=\"162\" y2=\"132\"/><line x1=\"195\" y1=\"78\" x2=\"235\" y2=\"132\"/>\n    <line x1=\"235\" y1=\"132\" x2=\"210\" y2=\"182\"/><line x1=\"235\" y1=\"132\" x2=\"264\" y2=\"182\"/>\n  </g>\n  <g font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" text-anchor=\"middle\">\n    <text x=\"130\" y=\"18\">a</text>\n    <text x=\"58\" y=\"75\">c</text><text x=\"208\" y=\"75\">m</text>\n    <text x=\"34\" y=\"150\">e</text><text x=\"110\" y=\"150\">h</text><text x=\"160\" y=\"150\">n</text><text x=\"247\" y=\"128\">t</text>\n    <text x=\"208\" y=\"198\">s</text><text x=\"266\" y=\"198\">y</text>\n  </g>\n</svg></div>",
    "viQ": "<p>Tìm thứ tự duyệt trung tố (Inorder: Trái – Gốc – Phải) của <span class='kw'>cây</span> trên.</p>",
    "options": {
      "A": "<code>e − h − c − n − s − y − t − m − a</code>",
      "B": "<code>e − c − h − a − n − m − s − t − y</code>",
      "C": "<code>e − c − h − n − m − s − t − y − a</code>",
      "D": "<code>a − c − e − h − m − n − t − s − y</code>",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>3 phép duyệt cây chuẩn:</strong>\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\"><strong>Preorder (Tiền tố):</strong> Gốc \\(\\to\\) Trái \\(\\to\\) Phải (gốc nằm ĐẦU).</li>\n    <li class=\"sub-li\"><strong>Inorder (Trung tố):</strong> Trái \\(\\to\\) Gốc \\(\\to\\) Phải (gốc nằm GIỮA hai nhánh).</li>\n    <li class=\"sub-li\"><strong>Postorder (Hậu tố):</strong> Trái \\(\\to\\) Phải \\(\\to\\) Gốc (gốc nằm CUỐI).</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Duyệt <strong>Inorder</strong> toàn cây gốc <code>a</code>:\n  <ol class=\"sol-list\">\n    <li>Cây con trái (gốc <code>c</code>): Trái <code>e</code> \\(\\to\\) Gốc <code>c</code> \\(\\to\\) Phải <code>h</code> = <code>e − c − h</code>.</li>\n    <li>Gốc lớn: <strong><code>a</code></strong>.</li>\n    <li>Cây con phải (gốc <code>m</code>): Trái <code>n</code> \\(\\to\\) Gốc <code>m</code> \\(\\to\\) Phải <code>t</code> (<code>s − t − y</code>) = <code>n − m − s − t − y</code>.</li>\n  </ol>\n</li>\n<li>Ghép lại: <strong><code>e − c − h − a − n − m − s − t − y</code></strong> \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo quét 2 giây:</strong> Nhánh trái của <code>a</code> có 3 đỉnh (<code>c, e, h</code>) nên gốc <code>a</code> bắt buộc đứng ở vị trí <strong>thứ 4</strong>! Chỉ duy nhất đáp án <strong>B</strong> có <code>a</code> ở vị trí thứ 4.</li>\n</ul>"
  },
  {
    "id": 110,
    "code": "[C10-SCC-01]",
    "codeNote": "Cùng khuôn với Câu 6, 71",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh trong thành phần liên thông mạnh (<em>Strongly Connected Component</em>) chứa đỉnh \\(A\\).",
    "cheat": "Soi xem có vòng mũi tên khép kín nào đi qua <strong>tất cả các đỉnh</strong> không: <code>A → R₁ → R₂ → T → L₂ → L₁ → A</code> đi vòng trọn vẹn cả <strong>6 đỉnh</strong>! <strong>Cheat Lỏ:</strong> <em>\"Tìm được 1 vòng khép kín đi qua hết 6 đỉnh thì cả 6 đỉnh thuộc chung 1 SCC!\"</em>",
    "q": "<p>How many <span class='kw'>vertices</span> in the <span class='kw'>strongly connected component</span> containing \\(A\\)?</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 340 225\" class=\"q-svg\" aria-label=\"Directed graph 6 vertices Hamiltonian cycle\">\n  <defs><marker id=\"arr110\" viewBox=\"0 0 10 10\" refX=\"17\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/></marker></defs>\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#arr110)\">\n    <line x1=\"52\" y1=\"192\" x2=\"45\" y2=\"85\"/>\n    <line x1=\"45\" y1=\"85\" x2=\"170\" y2=\"25\"/>\n    <line x1=\"170\" y1=\"25\" x2=\"295\" y2=\"85\"/>\n    <line x1=\"295\" y1=\"85\" x2=\"292\" y2=\"192\"/>\n    <line x1=\"52\" y1=\"192\" x2=\"292\" y2=\"192\"/>\n    <line x1=\"170\" y1=\"25\" x2=\"52\" y2=\"192\"/>\n    <line x1=\"292\" y1=\"192\" x2=\"170\" y2=\"25\"/>\n    <line x1=\"45\" y1=\"85\" x2=\"175\" y2=\"132\"/>\n    <line x1=\"292\" y1=\"192\" x2=\"175\" y2=\"132\"/>\n    <line x1=\"175\" y1=\"132\" x2=\"295\" y2=\"85\"/>\n    <line x1=\"175\" y1=\"132\" x2=\"52\" y2=\"192\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"170\" cy=\"25\" r=\"4.5\"/><circle cx=\"45\" cy=\"85\" r=\"4.5\"/><circle cx=\"295\" cy=\"85\" r=\"4.5\"/>\n    <circle cx=\"52\" cy=\"192\" r=\"4.5\"/><circle cx=\"292\" cy=\"192\" r=\"4.5\"/><circle cx=\"175\" cy=\"132\" r=\"5\" fill=\"var(--accent)\"/>\n  </g>\n  <text x=\"175\" y=\"114\" font-size=\"16\" font-weight=\"800\" font-style=\"italic\" text-anchor=\"middle\" fill=\"var(--accent)\">A</text>\n</svg></div>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>đỉnh</span> nằm trong <span class='kw'>thành phần liên thông mạnh</span> chứa đỉnh \\(A\\)?</p>",
    "options": {
      "A": "6",
      "B": "5",
      "C": "4",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mọi đỉnh nằm trên cùng một chu trình có hướng khép kín đều đi qua lại được với nhau, nên tất cả đều thuộc cùng <strong>1 thành phần liên thông mạnh (SCC)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đặt tên 5 đỉnh ngũ giác ngoài: Đỉnh trên \\(T\\), Phải-trên \\(R_1\\), Phải-dưới \\(R_2\\), Trái-dưới \\(L_2\\), Trái-trên \\(L_1\\), và tâm \\(A\\).</li>\n<li>Theo chiều các mũi tên trên hình, ta có 1 vòng khép kín đi qua <strong>cả 6 đỉnh</strong>:\n  <div class=\"math-display\">\\[A \\to R_1 \\to R_2 \\to T \\to L_2 \\to L_1 \\to A\\]</div>\n</li>\n<li>Vì cả 6 đỉnh cùng nằm trên 1 chu trình có hướng \\(\\implies\\) SCC chứa \\(A\\) có đủ <strong>6 đỉnh</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ nhìn vòng nhỏ quanh \\(A\\):</strong> Nhiều bạn chỉ thấy vòng tam giác <code>A → R₁ → R₂ → A</code> rồi chọn nhầm <code>3</code> (Đáp án D), mà quên kiểm tra mũi tên nối từ <code>R₂ → T → L₂ → L₁ → A</code> gom luôn cả 3 đỉnh còn lại!</li>\n</ul>"
  },
  {
    "id": 111,
    "code": "[C11-BST-01]",
    "codeNote": "Cùng khuôn với Câu 94",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh để tìm một từ trong Cây tìm kiếm nhị phân (<em>Binary Search Tree</em>).",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[lemon]</strong> lên trục ngang rồi quét từng từ — từ nào lọt vào khung kẹp thì đếm +1 và kéo tường sát lại gần mốc (đến khi gặp chính <code>lemon</code> thì đếm nốt rồi dừng)!<br>1. <code>mango</code> (m &gt; l) → Tường Phải = <code>mango</code> (<strong>1</strong>)<br>2. <code>banana</code> (b &lt; l) → Tường Trái = <code>banana</code> (<strong>2</strong>)<br>3. <code>apple</code> (&lt; banana), <code>pear</code> (&gt; mango) → ngoài khung → Bỏ<br>4. <code>coconut</code> (b &lt; c &lt; l) → kéo Tường Trái = <code>coconut</code> (<strong>3</strong>)<br>5. <code>strawberry</code> (&gt; mango) → ngoài khung → Bỏ<br>6. <code>lemon</code> → khớp mốc! (<strong>4</strong>)<br>\\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many comparisons are needed in order to locate the word <code>\"lemon\"</code> in the <span class='kw'>binary search tree</span> of the list</p><p><code>mango, banana, apple, pear, coconut, strawberry, lemon</code> ?</p>",
    "viQ": "<p>Cần bao nhiêu phép so sánh để tìm từ <code>\"lemon\"</code> trong <span class='kw'>cây tìm kiếm nhị phân</span> được tạo từ danh sách <code>mango, banana, apple, pear, coconut, strawberry, lemon</code>?</p>",
    "options": {
      "A": "3",
      "B": "None of the other choices is correct",
      "C": "7",
      "D": "4",
      "E": "5"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>lemon</code>, Phải nếu &gt; <code>lemon</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>lemon</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>lemon</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>lemon</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>lemon</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>lemon</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>mango</code></td><td>Lớn hơn (<code>M &gt; L</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>... &lt; [lemon] &lt; |mango|</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>banana</code></td><td>Nhỏ hơn (<code>B &lt; L</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|banana| &lt; [lemon] &lt; |mango|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>apple</code></td><td>Nhỏ hơn (<code>A &lt; L</code>)</td><td>So tường Trái <code>banana</code>: <code>apple &lt; banana</code> (<code>A &lt; B</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|banana| &lt; [lemon] &lt; |mango|</code></td><td><strong>2</strong></td></tr>\n<tr><td>4</td><td><code>pear</code></td><td>Lớn hơn (<code>P &gt; L</code>)</td><td>So tường Phải <code>mango</code>: <code>pear &gt; mango</code> (<code>P &gt; M</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|banana| &lt; [lemon] &lt; |mango|</code></td><td><strong>2</strong></td></tr>\n<tr><td>5</td><td><code>coconut</code></td><td>Nhỏ hơn (<code>C &lt; L</code>)</td><td>So tường Trái <code>banana</code>: <code>coconut &gt; banana</code> (<code>C &gt; B</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|coconut| &lt; [lemon] &lt; |mango|</code></td><td><strong>3</strong></td></tr>\n<tr><td>6</td><td><code>strawberry</code></td><td>Lớn hơn (<code>S &gt; L</code>)</td><td>So tường Phải <code>mango</code>: <code>strawberry &gt; mango</code> (<code>S &gt; M</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|coconut| &lt; [lemon] &lt; |mango|</code></td><td><strong>3</strong></td></tr>\n<tr><td>7</td><td><code>lemon</code></td><td><strong>Trùng khớp</strong> (<code>lemon == lemon</code>)</td><td>Nằm trong khung <code>|coconut| &lt; [lemon] &lt; |mango|</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|coconut| &lt; [lemon] &lt; |mango|</code></td><td><strong>4</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">apple   banana  ──▶ |coconut|   [lemon]   |mango|     pear   strawberry\nBỏ      Trái(2)     T.Trái(3)   MỐC(4)    T.Phải(1)   Bỏ     Bỏ        </pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>4</strong> lần lập/kéo tường (tính cả lần khớp mốc) \\(\\implies\\) <strong>Chọn D. 4</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên cộng lần so sánh cuối tại chính <code>lemon</code> (Đáp án A: 3):</strong> Phải so sánh với <code>lemon</code> để biết đã tìm thấy (<code>lemon == lemon</code>), nên phải đếm đủ <strong>4</strong>!</li>\n</ul>"
  },
  {
    "id": 112,
    "code": "[C4-DIV-01]",
    "codeNote": "Cùng khuôn với Câu 10",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính phép chia lấy dư (<code>mod</code>) cho số nguyên dương và số nguyên âm.",
    "cheat": "Casio <kbd class=\"casio-key\">MENU 1</kbd>: bấm <kbd class=\"casio-key\">131</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">37</kbd> <kbd class=\"casio-key\">=</kbd> ra dư <code>a = 20</code>; còn số âm thì lấy <code>37 - 20 = 17</code> \\(\\implies 20 - 17 = 3\\)! <strong>Cheat Lỏ:</strong> <em>\"(-X) mod m = m - (X mod m) (nếu không chia hết)!\"</em>",
    "q": "<p>Let \\(a = 131 \\bmod 37\\) and \\(b = -131 \\bmod 37\\). <span class='kw'>Find</span> \\(a - b\\).</p>",
    "viQ": "<p>Cho \\(a = 131 \\bmod 37\\) và \\(b = -131 \\bmod 37\\). <span class='kw'>Tìm</span> \\(a - b\\).</p>",
    "options": {
      "A": "3",
      "B": "-3",
      "C": "7",
      "D": "-21",
      "E": "17"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc chia lấy dư chuẩn:</strong> Số dư \\(r = x \\bmod m\\) luôn thỏa mãn \\(0 \\le r &lt; m\\) (không bao giờ âm).</li>\n<li>Với \\(x = 131\\): \\(131 = 3 \\times 37 + 20 \\implies a = 20\\).</li>\n<li>Với \\(-x = -131\\): \\(-131 = (-4) \\times 37 + 17 \\implies b = 17\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong>\n  <ol class=\"sol-list\">\n    <li>Bấm <kbd class=\"casio-key\">131</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">37</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) màn hình hiện <code>3, R = 20</code> \\(\\implies a = 20\\).</li>\n    <li>Vì \\(a = 20 \\neq 0\\), số dư của \\(-131 \\bmod 37\\) là: <kbd class=\"casio-key\">37</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">20</kbd> <kbd class=\"casio-key\">=</kbd> <code>17</code> \\(\\implies b = 17\\).</li>\n    <li>Tính hiệu: <kbd class=\"casio-key\">20</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">17</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>3</code></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n  </ol>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy số dư âm \\(b = -20\\):</strong> Trong Toán Rời Rạc (Rosen), phép <code>mod</code> luôn trả về số dư không âm \\(0 \\le r &lt; 37\\), nên tuyệt đối không lấy \\(b = -20\\)!</li>\n</ul>"
  },
  {
    "id": 113,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 32, 48",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Nhận diện Chu trình Euler (<em>Euler circuits</em>) trên các họ đồ thị đặc biệt.",
    "cheat": "<strong>Euler circuit = TẤT CẢ đỉnh bậc CHẴN!</strong> Vòng \\(C_n\\) luôn bậc <code>2</code> (chẵn); \\(K_n\\) cần \\(n\\) lẻ; \\(Q_n\\) cần \\(n\\) chẵn! <strong>Cheat Lỏ:</strong> <em>\"C_n auto có · K_n cần n LẺ · Q_n cần n CHẴN!\"</em>",
    "q": "<p>Which graphs have <span class='kw'>Euler circuits</span>?</p>\n<p>(i) \\(K_4\\) &nbsp; (ii) \\(C_4\\) &nbsp; (iii) \\(C_5\\) &nbsp; (iv) \\(Q_3\\)</p>",
    "viQ": "<p>Những đồ thị nào sau đây có <span class='kw'>chu trình Euler</span>? (i) \\(K_4\\) · (ii) \\(C_4\\) · (iii) \\(C_5\\) · (iv) \\(Q_3\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(ii) and (iii)",
      "D": "(i) and (ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý Euler:</strong> Đồ thị vô hướng liên thông có <strong>chu trình Euler</strong> khi và chỉ khi <strong>mọi đỉnh đều có bậc chẵn</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) \\(K_4\\):</strong> Đồ thị đầy đủ 4 đỉnh, mỗi đỉnh bậc \\(4 - 1 = 3\\) (lẻ) \\(\\to\\) <strong>Loại</strong>.</li>\n<li><strong>(ii) \\(C_4\\):</strong> Chu trình 4 đỉnh, mỗi đỉnh bậc \\(2\\) (chẵn) \\(\\to\\) <strong>Chọn</strong>.</li>\n<li><strong>(iii) \\(C_5\\):</strong> Chu trình 5 đỉnh, mỗi đỉnh bậc \\(2\\) (chẵn) \\(\\to\\) <strong>Chọn</strong>.</li>\n<li><strong>(iv) \\(Q_3\\):</strong> Khối lập phương 3 chiều, mỗi đỉnh bậc \\(3\\) (lẻ) \\(\\to\\) <strong>Loại</strong>.</li>\n<li>Vậy có <strong>(ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy loại nhầm \\(C_5\\) vì thấy số 5 lẻ:</strong> Trong đồ thị chu trình \\(C_n\\), mỗi đỉnh chỉ nối với 2 đỉnh kề nên bậc luôn bằng <strong>2 (chẵn)</strong> với mọi \\(n \\ge 3\\), không phụ thuộc \\(n\\) chẵn hay lẻ!</li>\n</ul>"
  },
  {
    "id": 114,
    "code": "[C11-DFS-01]",
    "codeNote": "Dạng mới — Chiều cao cây DFS trên đồ thị hai phía K_{m,n}",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính chiều cao (<em>height</em>) của cây khung DFS trên đồ thị hai phía đầy đủ \\(K_{m,n}\\).",
    "cheat": "DFS trên \\(K_{4,3}\\) cứ nhảy zíc-zắc qua lại giữa 2 phe: <strong>bắt đầu từ phe 3 đỉnh (bậc 4)</strong> sẽ đi hết: phe3(1) → phe4(1) → phe3(2) → phe4(2) → phe3(3) → phe4(3) [hết phe3, quay lui 1 bước sang phe4(4)] \\(\\implies\\) <strong>5 cạnh</strong>! <strong>Cheat Lỏ:</strong> <em>\"DFS trên \\(K_{m,n}\\): chiều cao = \\(2 \\times (\\text{số đỉnh phe kia}) - 1\\) hoặc \\(2 \\times \\min(m, n) - 1\\) nếu bắt đầu từ phe ít đỉnh hơn!\"</em>",
    "q": "<p>What is the <span class='kw'>height</span> of the <span class='kw'>spanning tree</span> obtained from the complete <span class='kw'>bipartite</span> <span class='kw'>graph</span> \\(K_{4,3}\\) by depth-first search, starting at a <span class='kw'>vertex</span> of <span class='kw'>degree</span> 4?</p>",
    "viQ": "<p><span class='kw'>Chiều cao</span> của <span class='kw'>cây khung</span> thu được từ <span class='kw'>đồ thị</span> <span class='kw'>hai phía</span> đầy đủ \\(K_{4,3}\\) bằng thuật toán tìm kiếm theo chiều sâu (DFS), bắt đầu tại một <span class='kw'>đỉnh</span> có <span class='kw'>bậc</span> 4 là bao nhiêu?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "None of the other choices"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> \\(K_{4,3}\\) gồm 2 tập đỉnh: tập \\(V\\) có 4 đỉnh (mỗi đỉnh bậc 3) và tập \\(U\\) có 3 đỉnh (mỗi đỉnh bậc 4).</li>\n<li>DFS đi sâu hết mức bằng cách luân phiên nhảy qua lại giữa \\(U\\) và \\(V\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Mô phỏng DFS từ đỉnh bậc 4 (tức \\(u_1 \\in U\\), phe 3 đỉnh):</strong>\n  <ol class=\"sol-list\">\n    <li>Mức 0 (Gốc): \\(u_1 \\in U\\)</li>\n    <li>Mức 1: \\(v_1 \\in V\\)</li>\n    <li>Mức 2: \\(u_2 \\in U\\)</li>\n    <li>Mức 3: \\(v_2 \\in V\\)</li>\n    <li>Mức 4: \\(u_3 \\in U\\)</li>\n    <li>Mức 5: \\(v_3 \\in V\\) — lúc này phe \\(U\\) đã hết sạch 3 đỉnh nên quay lui về \\(u_3\\) để thăm nốt \\(v_4 \\in V\\) (cũng ở mức 5).</li>\n  </ol>\n</li>\n<li>Độ sâu lớn nhất là mức <strong>5</strong> \\(\\implies\\) chiều cao = <strong>5</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm tổng số đỉnh trừ 1 (Đáp án D: 6):</strong> Vì \\(K_{4,3}\\) là đồ thị 2 phía (không nối cùng phe), không thể đi một dây thẳng qua hết cả 7 đỉnh để ra chiều cao 6 được!</li>\n</ul>"
  },
  {
    "id": 115,
    "code": "[C1-QUA-03]",
    "codeNote": "Cùng khuôn với Câu 102",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Khai triển mệnh đề lượng từ \\(\\forall x \\neg P(x)\\) trên tập hữu hạn.",
    "cheat": "Gặp <strong>\\(\\forall x\\)</strong> trên tập <code>{1, 2, 3}</code>: giữ nguyên \\(\\neg P(x)\\) rồi nối cả 3 cái bằng dấu <strong>VÀ (\\(\\land\\))</strong>! <strong>Cheat Lỏ:</strong> <em>\"Với mọi (\\(\\forall\\)) = dấu VÀ (\\(\\land\\)); Tồn tại (\\(\\exists\\)) = dấu HOẶC (\\(\\lor\\))!\"</em>",
    "q": "<p>Let \\(P(x)\\) be a propositional function on \\(\\{1, 2, 3\\}\\).</p>\n<p>Find a <span class='kw'>proposition</span> that is <span class='kw'>logically equivalent</span> to</p>\n<div class=\"math-display\">\\[\\forall x \\neg P(x)\\]</div>\n<p>(i) \\(P(1) \\land P(2) \\land P(3)\\)<br>(ii) \\(\\neg P(1) \\land \\neg P(2) \\land \\neg P(3)\\)<br>(iii) \\(P(1) \\lor P(2) \\lor P(3)\\)<br>(iv) \\(\\neg P(1) \\lor \\neg P(2) \\lor \\neg P(3)\\)</p>",
    "viQ": "<p>Cho hàm <span class='kw'>mệnh đề</span> \\(P(x)\\) trên tập \\(\\{1, 2, 3\\}\\). Tìm mệnh đề <span class='kw'>tương đương logic</span> với \\(\\forall x \\neg P(x)\\).</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Mệnh đề \\(\\forall x Q(x)\\) trên miền \\(\\{1, 2, 3\\}\\) tương đương \\(Q(1) \\land Q(2) \\land Q(3)\\). Ở đây \\(Q(x) = \\neg P(x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(x = 1, 2, 3\\) vào \\(\\neg P(x)\\) và nối bằng phép hội (\\(\\land\\)):\n  <div class=\"math-display\">\\[\\neg P(1) \\land \\neg P(2) \\land \\neg P(3)\\]</div>\n</li>\n<li>Khớp đúng mục <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm (iv) dùng dấu \\(\\lor\\):</strong> \\(\\neg P(1) \\lor \\neg P(2) \\lor \\neg P(3)\\) là khai triển của \\(\\exists x \\neg P(x)\\) (hoặc \\(\\neg \\forall x P(x)\\)), không phải \\(\\forall x \\neg P(x)\\)!</li>\n</ul>"
  },
  {
    "id": 116,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 32, 48, 113",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra chân trị mệnh đề kéo theo về Đường đi Euler (<em>Euler path</em>) &amp; Hamilton.",
    "cheat": "Nhớ nhanh <strong>Euler path = đúng 0 hoặc 2 đỉnh bậc LẺ</strong>! Ở (i): \\(Q_1\\) có đường đi (T), \\(K_6\\) có 6 đỉnh bậc 5 lẻ (F) \\(\\to T \\to F = F\\)! Ở (ii): \\(K_{5,2}\\) có đúng 2 đỉnh bậc 5 lẻ (T), \\(W_4\\) có 4 đỉnh vành bậc 3 lẻ (F) \\(\\to T \\to F = F\\)! <strong>Cheat Lỏ:</strong> <em>\"Cả (i) và (ii) đều dính T → F = SAI sạch!\"</em>",
    "q": "<p>Which of the following <span class='kw'>propositions</span> is <span class='kw'>TRUE</span>:</p>\n<p>(i) If \\(Q_1\\) has a <span class='kw'>Hamilton path</span>, then \\(K_6\\) has an <span class='kw'>Euler path</span><br>\n(ii) If \\(K_{5,2}\\) has an Euler path, then \\(W_4\\) has an Euler path</p>",
    "viQ": "<p><span class='kw'>Mệnh đề</span> nào sau đây là <span class='kw'>ĐÚNG</span>: (i) Nếu \\(Q_1\\) có <span class='kw'>đường đi Hamilton</span> thì \\(K_6\\) có <span class='kw'>đường đi Euler</span>; (ii) Nếu \\(K_{5,2}\\) có đường đi Euler thì \\(W_4\\) có đường đi Euler.</p>",
    "options": {
      "A": "(ii) only",
      "B": "Both (i) and (ii)",
      "C": "None of the other choices",
      "D": "(i) only"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Điều kiện Euler path:</strong> Đồ thị liên thông có đúng <strong>0 hoặc 2 đỉnh bậc lẻ</strong>.</li>\n<li><strong>Phép kéo theo \\(P \\to Q\\):</strong> Chỉ SAI duy nhất khi \\(P\\) Đúng (T) và \\(Q\\) Sai (F).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Xét (i):</strong> \\(Q_1\\) là đoạn thẳng 2 đỉnh nên có Hamilton path (<strong>T</strong>). \\(K_6\\) có 6 đỉnh đều bậc 5 (6 đỉnh bậc lẻ &gt; 2) nên KHÔNG có Euler path (<strong>F</strong>). Vậy \\(T \\to F = \\mathbf{F}\\).</li>\n<li><strong>Xét (ii):</strong> \\(K_{5,2}\\) gồm 5 đỉnh bậc 2 (chẵn) và 2 đỉnh bậc 5 (lẻ) \\(\\implies\\) đúng 2 đỉnh bậc lẻ nên CÓ Euler path (<strong>T</strong>). \\(W_4\\) có tâm bậc 4 và 4 đỉnh vành bậc 3 (4 đỉnh bậc lẻ &gt; 2) nên KHÔNG có Euler path (<strong>F</strong>). Vậy \\(T \\to F = \\mathbf{F}\\).</li>\n<li>Cả hai mệnh đề đều Sai \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(W_4\\) có 4 đỉnh:</strong> Bánh xe \\(W_n\\) có <strong>\\(n + 1\\)</strong> đỉnh (tâm + \\(n\\) đỉnh vành), trong đó tất cả \\(n\\) đỉnh vành đều bậc 3 (lẻ)! Vì \\(n = 4 &gt; 2\\) nên \\(W_4\\) không bao giờ có Euler path.</li>\n</ul>"
  },
  {
    "id": 117,
    "code": "[C2-BIT-01]",
    "codeNote": "Cùng khuôn với Câu 99",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Chuỗi bit (<em>Sets &amp; Bit Strings</em>)",
    "topic": "Biểu diễn tập giao \\(A \\cap B\\) bằng chuỗi bit (<em>Bit string</em>).",
    "cheat": "Tìm phần tử chung của \\(A\\) và \\(B\\): chỉ có <strong><code>a</code></strong> (vị trí 1) và <strong><code>g</code></strong> (vị trí 7)! Bật đúng bit 1 và bit 7 thành <code>1</code>: <code>10 0000 1000</code>! <strong>Cheat Lỏ:</strong> <em>\"Giao = chỉ lấy phần tử CHUNG, đối chiếu thứ tự U bật 1 còn lại 0!\"</em>",
    "q": "<p>Let \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\) and the <span class='kw'>subsets</span> \\(A = \\{a, c, d, e, g, i\\}\\), \\(B = \\{a, f, g, h, j\\}\\). Find <span class='kw'>bit string</span> representing the intersection of \\(A\\) and \\(B\\), in the given order of the elements of \\(U\\).</p>",
    "viQ": "<p>Cho tập vũ trụ \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\) và các <span class='kw'>tập con</span> \\(A = \\{a, c, d, e, g, i\\}\\), \\(B = \\{a, f, g, h, j\\}\\). Tìm <span class='kw'>chuỗi bit</span> biểu diễn phép giao \\(A \\cap B\\) theo đúng thứ tự của \\(U\\).</p>",
    "options": {
      "A": "<code>10 0000 0100</code>",
      "B": "<code>10 0000 0010</code>",
      "C": "<code>10 0000 1000</code>",
      "D": "<code>10 0001 0000</code>",
      "E": "None of the other choices"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Phép giao \\(A \\cap B\\) lấy các phần tử thuộc cả \\(A\\) và \\(B\\), ứng với phép <strong>AND</strong> từng bit giữa chuỗi bit của \\(A\\) và \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tìm giao: \\(A \\cap B = \\{a, g\\}\\).</li>\n<li>Đối chiếu thứ tự 10 phần tử của \\(U = (a, b, c, d, e, f, g, h, i, j)\\):\n  <ul>\n    <li><code>a</code> (1), <code>b</code> (0), <code>c</code> (0), <code>d</code> (0), <code>e</code> (0), <code>f</code> (0), <code>g</code> (1), <code>h</code> (0), <code>i</code> (0), <code>j</code> (0) \\(\\implies\\) <strong><code>10 0000 1000</code></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n  </ul>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm vị trí chữ <code>g</code>:</strong> Thứ tự bảng chữ cái là <code>a(1), b(2), c(3), d(4), e(5), f(6), g(7)</code> — bit <code>1</code> thứ hai phải nằm ở vị trí thứ <strong>7</strong> (đầu cụm 4 bit cuối), đừng đếm nhầm sang vị trí 6 hoặc 8!</li>\n</ul>"
  },
  {
    "id": 118,
    "code": "[C1-TRA-01]",
    "codeNote": "Cùng khuôn với Câu 58",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Dịch câu tiếng Anh sang biểu thức logic vị từ có 2 lượng từ lồng nhau.",
    "cheat": "Thấy <strong>\"Every student\"</strong> \\(\\to \\forall x\\) đi với <strong>mũi tên (\\(\\to\\))</strong>; thấy <strong>\"some programming language\"</strong> \\(\\to \\exists y\\) đứng sau! <strong>Cheat Lỏ:</strong> <em>\"Every (\\(\\forall\\)) đi với mũi tên (→), còn Some (\\(\\exists\\)) đứng sau — quét đúng <code>∀x∃y(P(x) → Q(x,y))</code>!\"</em>",
    "q": "<p>Let \\(P(x) =\\) \"x is a student\", \\(Q(x, y) =\\) \"x knows the programming language y\". Translate the sentence into a <span class='kw'>logical expression</span>:</p>\n<p><em>\"Every student knows some programming language\"</em></p>\n<p>(i) \\(\\forall y \\exists x (P(x) \\to Q(x, y))\\)<br>(ii) \\(\\forall x \\exists y (P(x) \\to Q(x, y))\\)<br>(iii) \\(\\forall x \\exists y (P(x) \\land Q(x, y))\\)<br>(iv) \\(\\forall y \\exists x (P(x) \\land Q(x, y))\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\) = \"x là sinh viên\", \\(Q(x, y)\\) = \"x biết ngôn ngữ lập trình y\". Dịch câu \"Mọi sinh viên đều biết một ngôn ngữ lập trình nào đó\" sang <span class='kw'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(ii)",
      "E": "(i)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc dịch chuẩn:</strong> Chủ ngữ <em>\"Every student\"</em> đặt điều kiện \\(P(x)\\) dưới dạng kéo theo \\(\\forall x (P(x) \\to \\exists y Q(x, y))\\), tương đương \\(\\forall x \\exists y (P(x) \\to Q(x, y))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Every student (\\(\\forall x\\))</strong> đứng trước <strong>some language (\\(\\exists y\\))</strong> (mỗi sinh viên biết ít nhất 1 ngôn ngữ của riêng mình).</li>\n<li>Điều kiện <em>\"là sinh viên\"</em> dùng phép kéo theo \\(P(x) \\to Q(x, y)\\) (không dùng \\(\\land\\) vì không phải mọi đối tượng \\(x\\) trên thế giới đều là sinh viên).</li>\n<li>Khớp đúng mục <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dùng dấu \\(\\land\\) (Đáp án A: (iii)):</strong> \\(\\forall x \\exists y (P(x) \\land Q(x, y))\\) mang nghĩa \"mọi thứ trên đời đều là sinh viên và biết lập trình\" — sai hoàn toàn!</li>\n</ul>"
  },
  {
    "id": 119,
    "code": "[C11-TRV-01]",
    "codeNote": "Cùng khuôn với Câu 17, 109",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Duyệt cây có gốc theo thứ tự sau (<em>Post-order traversal</em>).",
    "cheat": "<strong>Post-order = Trái → Phải → Gốc</strong> (gốc <code>a</code> nằm CUỐI)! Nhánh trái nhất là <code>d</code>, rồi tới nhánh <code>f, g, e</code>, rồi <code>b</code>, rồi <code>c</code>, cuối cùng <code>a</code>! <strong>Cheat Lỏ:</strong> <em>\"Post-order: lá trái nhất <code>d</code> mở màn, gốc <code>a</code> chốt sổ!\"</em>",
    "q": "<p>Determine the order in which a post-order traversal visits the <span class='kw'>vertices</span> of the given rooted <span class='kw'>tree</span>.</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 260 210\" class=\"q-svg\" aria-label=\"Rooted tree for post-order traversal\">\n  <g stroke=\"currentColor\" stroke-width=\"1.9\" fill=\"none\">\n    <line x1=\"130\" y1=\"25\" x2=\"82\" y2=\"78\"/><line x1=\"130\" y1=\"25\" x2=\"178\" y2=\"78\"/>\n    <line x1=\"82\" y1=\"78\" x2=\"40\" y2=\"132\"/><line x1=\"82\" y1=\"78\" x2=\"124\" y2=\"132\"/>\n    <line x1=\"124\" y1=\"132\" x2=\"88\" y2=\"185\"/><line x1=\"124\" y1=\"132\" x2=\"162\" y2=\"185\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"130\" cy=\"25\" r=\"4.5\"/><circle cx=\"82\" cy=\"78\" r=\"4.5\"/><circle cx=\"178\" cy=\"78\" r=\"4.5\"/>\n    <circle cx=\"40\" cy=\"132\" r=\"4.5\"/><circle cx=\"124\" cy=\"132\" r=\"4.5\"/>\n    <circle cx=\"88\" cy=\"185\" r=\"4.5\"/><circle cx=\"162\" cy=\"185\" r=\"4.5\"/>\n  </g>\n  <g font-size=\"14.5\" font-weight=\"800\" font-style=\"italic\" fill=\"currentColor\">\n    <text x=\"126\" y=\"15\">a</text><text x=\"66\" y=\"76\">b</text><text x=\"184\" y=\"88\">c</text>\n    <text x=\"34\" y=\"152\">d</text><text x=\"134\" y=\"136\">e</text>\n    <text x=\"84\" y=\"203\">f</text><text x=\"160\" y=\"203\">g</text>\n  </g>\n</svg></div>",
    "viQ": "<p>Xác định thứ tự duyệt hậu tố (Post-order: Trái – Phải – Gốc) qua các <span class='kw'>đỉnh</span> của <span class='kw'>cây</span> có gốc đã cho.</p>",
    "options": {
      "A": "<code>d,b,a,e,f,g,c</code>",
      "B": "<code>a,b,c,d,e,f,g</code>",
      "C": "<code>a,c,b,d,e,f,g</code>",
      "D": "<code>f,g,d,e,b,c,a</code>",
      "E": "<code>d,f,g,e,b,c,a</code>",
      "F": "None of the choices is correct"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Post-order:</strong> Duyệt hết cây con trái \\(\\to\\) duyệt hết cây con phải \\(\\to\\) cuối cùng mới thăm nút gốc.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Xét cây con trái (gốc <code>b</code>):</strong>\n  <ol class=\"sol-list\">\n    <li>Con trái của <code>b</code> là lá <strong><code>d</code></strong>.</li>\n    <li>Con phải của <code>b</code> là <code>e</code> (có 2 con <code>f, g</code>): duyệt <strong><code>f, g</code></strong> rồi mới tới <strong><code>e</code></strong>.</li>\n    <li>Cuối cùng thăm <strong><code>b</code></strong> \\(\\implies\\) <code>d, f, g, e, b</code>.</li>\n  </ol>\n</li>\n<li><strong>Xét cây con phải (gốc <code>a</code>):</strong> thăm <strong><code>c</code></strong>.</li>\n<li><strong>Chốt nút gốc:</strong> <strong><code>a</code></strong> \\(\\implies\\) Ghép lại: <strong><code>d,f,g,e,b,c,a</code></strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm thứ tự <code>f,g</code> và <code>d</code> (Đáp án D):</strong> Đỉnh <code>d</code> là con trái của <code>b</code> nên phải thăm <strong>trước</strong> cụm <code>e(f, g)</code>, không phải thăm lá tầng sâu nhất trước!</li>\n</ul>"
  },
  {
    "id": 120,
    "code": "[C4-LEG-01]",
    "codeNote": "Cùng khuôn với Câu 85, 107",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tìm số mũ của thừa số nguyên tố \\(p\\) trong phân tích \\(n!\\) (Công thức Legendre).",
    "cheat": "Lấy <code>10</code> chia nguyên liên tiếp cho <code>3</code> và <code>9</code> rồi cộng lại: \\(3 + 1 = 4\\)! <strong>Cheat Lỏ:</strong> <em>\"Số mũ của p trong n!: chia n cho p, p², p³... lấy phần nguyên cộng sạch!\"</em>",
    "q": "<p>Find the exponent of \\(3\\) in the <span class='kw'>prime factorization</span> of \\(10!\\).</p>",
    "viQ": "<p>Tìm số mũ của \\(3\\) trong <span class='kw'>phân tích thừa số nguyên tố</span> của \\(10!\\).</p>",
    "options": {
      "A": "5",
      "B": "3",
      "C": "2",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức Legendre:</strong> Số mũ của số nguyên tố \\(p\\) trong \\(n!\\) là:\n  <div class=\"math-display\">\\[e_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 10, p = 3\\):\n  <div class=\"math-display\">\\[\\left\\lfloor \\frac{10}{3} \\right\\rfloor + \\left\\lfloor \\frac{10}{9} \\right\\rfloor + \\left\\lfloor \\frac{10}{27} \\right\\rfloor = 3 + 1 + 0 = \\mathbf{4}\\]</div>\n</li>\n<li><strong>Kiểm tra nhanh:</strong> Các bội của 3 trong \\(1..10\\) là \\(3 (3^1), 6 (3^1), 9 (3^2) \\implies 1 + 1 + 2 = 4\\) \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm thêm một số 3 ở số <code>9 = 3²</code> (chọn nhầm B: 3):</strong> Số 9 góp tới <strong>2</strong> thừa số 3, không phải 1!</li>\n</ul>"
  },
  {
    "id": 121,
    "code": "[C2-SET-02]",
    "codeNote": "Cùng khuôn với Câu 87",
    "chapterTitle": "Chương 2 - Tập hợp (<em>Sets</em>)",
    "topic": "Tìm lực lượng tập hợp từ kích thước tích Descartes \\(|A \\times B|\\).",
    "cheat": "Tách <code>72</code> thành tích 2 số nguyên liên tiếp: <strong>8 × 9 = 72</strong> \\(\\implies n = 8\\)! <strong>Cheat Lỏ:</strong> <em>\"Bấm Casio căn bậc 2 của 72 (~8.48), số nhỏ hơn chính là n = 8!\"</em>",
    "q": "<p>The <span class='kw'>set</span> \\(A\\) has \\(n\\) <span class='kw'>elements</span>, \\(B\\) has \\(n + 1\\) elements. Assume that \\(A \\times B\\) has 72 elements. <span class='kw'>Find</span> \\(n\\).</p>",
    "viQ": "<p><span class='kw'>Tập hợp</span> \\(A\\) có \\(n\\) <span class='kw'>phần tử</span>, \\(B\\) có \\(n + 1\\) phần tử. Biết \\(A \\times B\\) có 72 phần tử. <span class='kw'>Tìm</span> \\(n\\).</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "8",
      "C": "7",
      "D": "9",
      "E": "10"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức:</strong> \\(|A \\times B| = |A| \\cdot |B| = n(n + 1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Giải \\(n(n + 1) = 72 \\iff 8 \\times 9 = 72 \\implies n = \\mathbf{8}\\).</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">√</kbd> <kbd class=\"casio-key\">72</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\approx 8.485\\) \\(\\to\\) lấy phần nguyên là <strong><code>8</code></strong> (thử lại \\(8 \\times 9 = 72\\) khớp chuẩn) \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm số lớn 9 (Đáp án D):</strong> Đề hỏi \\(n = |A|\\) (tập nhỏ hơn), còn 9 là \\(|B| = n + 1\\)!</li>\n</ul>"
  },
  {
    "id": 122,
    "code": "[C6-PIE-01]",
    "codeNote": "Dạng mới — Nguyên lý bù trừ chia hết (neither ... nor ...)",
    "chapterTitle": "Chương 6 - Phép đếm (<em>Counting</em>)",
    "topic": "Đếm số nguyên dương \\(\\le N\\) không chia hết cho cả \\(p\\) lẫn \\(q\\) (Nguyên lý Bù trừ).",
    "cheat": "Casio <kbd class=\"casio-key\">MENU 1</kbd>: lấy Tổng trừ (chia 7 + chia 9 − chia 63): <code>2016 − (288 + 224 − 32) = 1536</code>! <strong>Cheat Lỏ:</strong> <em>\"Neither p nor q = Tổng − (N/p + N/q − N/(p·q))!\"</em>",
    "q": "<p>How many <span class='kw'>positive integers</span> not exceeding 2016 and <span class='kw'>divisible</span> by neither 7 nor 9?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>số nguyên dương</span> không vượt quá 2016 và không <span class='kw'>chia hết</span> cho cả 7 lẫn 9?</p>",
    "options": {
      "A": "480",
      "B": "512",
      "C": "None of the other choices is correct",
      "D": "1504",
      "E": "1536"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nguyên lý Bù trừ (Inclusion–Exclusion):</strong>\n  <div class=\"math-display\">\\[|A \\cup B| = |A| + |B| - |A \\cap B|\\]</div>\n</li>\n<li>Số chia hết cho cả 7 và 9 là bội của \\(\\text{lcm}(7, 9) = 63\\).</li>\n<li>Số lượng <strong>neither A nor B</strong> = \\(2016 - |A \\cup B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong>\n  <ol class=\"sol-list\">\n    <li>Chia hết cho 7: <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">7</kbd> <kbd class=\"casio-key\">=</kbd> <code>288</code></li>\n    <li>Chia hết cho 9: <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">9</kbd> <kbd class=\"casio-key\">=</kbd> <code>224</code></li>\n    <li>Chia hết cho 63: <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">63</kbd> <kbd class=\"casio-key\">=</kbd> <code>32</code></li>\n    <li>Bấm tiếp: <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">288</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">224</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">32</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>1536</code></strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n  </ol>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng ở bước cộng <code>480</code> (Đáp án A):</strong> <code>480</code> là số lượng số <strong>chia hết</strong> cho 7 hoặc 9, đề hỏi <strong>neither... nor...</strong> (KHÔNG chia hết) nên phải lấy <code>2016 − 480 = 1536</code>!</li>\n</ul>"
  },
  {
    "id": 123,
    "code": "[C4-EUC-01]",
    "codeNote": "Dạng mới — Đếm số phép chia thuật toán Euclid",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đếm số phép chia trong thuật toán Euclid tìm ƯCLN (<em>Euclidean algorithm</em>).",
    "cheat": "Mở Casio <kbd class=\"casio-key\">MENU 1</kbd>, bấm <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> liên tiếp lấy <code>số chia</code> chia cho <code>số dư</code> đến khi nào hiện <strong>R = 0</strong> thì đếm số lần bấm! <strong>Cheat Lỏ:</strong> <em>\"Euclid đếm số lần chia: cứ lấy <code>b ÷ R</code> cho tới khi <code>R = 0</code> (tính cả lần ra R = 0 cuối)!\"</em>",
    "q": "<p>How many divisions are needed when using Euclidean <span class='kw'>algorithm</span> to <span class='kw'>find</span> the <span class='kw'>greatest common divisor</span> of 6468 and 3135 ?</p>",
    "viQ": "<p>Cần bao nhiêu phép chia khi dùng <span class='kw'>thuật toán</span> Euclid để <span class='kw'>tìm</span> <span class='kw'>ước chung lớn nhất</span> của 6468 và 3135?</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "6",
      "D": "7"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Euclid:</strong> Lặp phép chia có dư \\(a = q \\cdot b + r\\), sau đó thay \\((a, b) \\leftarrow (b, r)\\) cho đến khi \\(r = 0\\).</li>\n<li><strong>Lưu ý chuẩn Rosen:</strong> Đếm cả phép chia cuối cùng cho ra số dư \\(r = 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Thao tác Casio (<kbd class=\"casio-key\">MENU 1</kbd> dùng <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd>):</strong>\n  <ol class=\"sol-list\">\n    <li><code>6468 ÷R 3135 =</code> \\(\\to\\) thương <code>2</code>, dư <strong><code>198</code></strong> <em>(Phép chia 1)</em></li>\n    <li><code>3135 ÷R 198 =</code> \\(\\to\\) thương <code>15</code>, dư <strong><code>165</code></strong> <em>(Phép chia 2)</em></li>\n    <li><code>198 ÷R 165 =</code> \\(\\to\\) thương <code>1</code>, dư <strong><code>33</code></strong> <em>(Phép chia 3)</em></li>\n    <li><code>165 ÷R 33 =</code> \\(\\to\\) thương <code>5</code>, dư <strong><code>0</code></strong> (Dừng!) <em>(Phép chia 4)</em></li>\n  </ol>\n</li>\n<li>Tổng cộng <strong>4 phép chia</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên tính lần chia cuối cùng (dừng ở 3) hoặc đếm nhầm bước hoán đổi:</strong> Dừng ngay tại phép chia ra <code>R = 0</code>, tổng đúng là <strong>4</strong> phép chia.</li>\n</ul>"
  },
  {
    "id": 124,
    "code": "[C10-HAM-01]",
    "codeNote": "Cùng khuôn với Câu 16, 19",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra Chu trình Hamilton (<em>Hamilton circuits</em>) trên hình vẽ &amp; \\(K_{2,3}\\).",
    "cheat": "<strong>3 đòn loại nhanh Hamilton circuit:</strong> (1) Có đỉnh bậc 1 (Graph 2) \\(\\to\\) LOẠI; (2) Đồ thị hai phía số đỉnh 2 phe lệch nhau (Graph 3: \\(K_{2,3}\\) có \\(2 \\neq 3\\)) \\(\\to\\) LOẠI; (3) Đồ thị hai phía tổng đỉnh LẺ (Graph 1: lưới 3×3 có 9 đỉnh = 5 trắng + 4 đen) \\(\\to\\) LOẠI sạch! <strong>Cheat Lỏ:</strong> <em>\"Hai phía lệch phe (như K_{2,3} hay lưới 3×3 lẻ đỉnh) + đỉnh cụt bậc 1 = KHÔNG BAO GIỜ có vòng Hamilton!\"</em>",
    "q": "<p>Which graphs have <span class='kw'>Hamilton circuits</span>?</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 430 175\" class=\"q-svg\" aria-label=\"Graph 1 (3x3 grid), Graph 2 (pendant vertex), Graph 3 (K2,3)\">\n  <g font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">\n    <text x=\"72\" y=\"162\">Graph 1</text><text x=\"218\" y=\"162\">Graph 2</text><text x=\"362\" y=\"162\">Graph 3</text>\n  </g>\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <!-- Graph 1: 3x3 grid -->\n    <rect x=\"28\" y=\"25\" width=\"88\" height=\"106\"/>\n    <line x1=\"72\" y1=\"25\" x2=\"72\" y2=\"131\"/><line x1=\"28\" y1=\"78\" x2=\"116\" y2=\"78\"/>\n    <!-- Graph 2 -->\n    <line x1=\"175\" y1=\"25\" x2=\"175\" y2=\"131\"/><line x1=\"175\" y1=\"25\" x2=\"225\" y2=\"78\"/>\n    <line x1=\"175\" y1=\"78\" x2=\"225\" y2=\"78\"/><line x1=\"175\" y1=\"131\" x2=\"225\" y2=\"131\"/>\n    <line x1=\"225\" y1=\"78\" x2=\"225\" y2=\"131\"/><line x1=\"225\" y1=\"131\" x2=\"265\" y2=\"131\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"1.8\">\n    <circle cx=\"28\" cy=\"25\" r=\"4.5\"/><circle cx=\"72\" cy=\"25\" r=\"4.5\"/><circle cx=\"116\" cy=\"25\" r=\"4.5\"/>\n    <circle cx=\"28\" cy=\"78\" r=\"4.5\"/><circle cx=\"72\" cy=\"78\" r=\"4.5\"/><circle cx=\"116\" cy=\"78\" r=\"4.5\"/>\n    <circle cx=\"28\" cy=\"131\" r=\"4.5\"/><circle cx=\"72\" cy=\"131\" r=\"4.5\"/><circle cx=\"116\" cy=\"131\" r=\"4.5\"/>\n    <circle cx=\"175\" cy=\"25\" r=\"4.5\"/><circle cx=\"175\" cy=\"78\" r=\"4.5\"/><circle cx=\"175\" cy=\"131\" r=\"4.5\"/>\n    <circle cx=\"225\" cy=\"78\" r=\"4.5\"/><circle cx=\"225\" cy=\"131\" r=\"4.5\"/><circle cx=\"265\" cy=\"131\" r=\"4.5\"/>\n  </g>\n  <text x=\"362\" y=\"92\" font-size=\"24\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">K₂,₃</text>\n</svg></div>",
    "viQ": "<p>Đồ thị nào sau đây có <span class='kw'>chu trình Hamilton</span>? (Graph 1: lưới 3×3 · Graph 2: có đỉnh cụt bậc 1 · Graph 3: \\(K_{2,3}\\))</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Graph 2",
      "C": "Graph 3",
      "D": "Graph 1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Điều kiện cần của Chu trình Hamilton:</strong>\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\">Mọi đỉnh phải có bậc \\(\\ge 2\\) (có đỉnh bậc 1 là loại ngay).</li>\n    <li class=\"sub-li\">Nếu là đồ thị hai phía \\((V_1, V_2)\\), bắt buộc <strong>\\(|V_1| = |V_2|\\)</strong> (vì chu trình Hamilton đi xen kẽ 2 phe nên tổng số đỉnh phải chẵn và 2 phe bằng nhau).</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Graph 1 (Lưới 3×3):</strong> Có 9 đỉnh (số lẻ!), tô màu bàn cờ được 5 đỉnh trắng và 4 đỉnh đen (đồ thị hai phía lệch phe) \\(\\implies\\) <strong>Không có</strong> Hamilton circuit.</li>\n<li><strong>Graph 2:</strong> Đỉnh ngoài cùng góc dưới-phải có bậc 1 (ngõ cụt) \\(\\implies\\) <strong>Không có</strong> Hamilton circuit.</li>\n<li><strong>Graph 3 (\\(K_{2,3}\\)):</strong> Đồ thị hai phía có \\(2 \\neq 3\\) \\(\\implies\\) <strong>Không có</strong> Hamilton circuit.</li>\n<li>Không đồ thị nào có \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng lưới 3×3 (Graph 1) đối xứng là có vòng Hamilton:</strong> Mọi đồ thị hai phía có tổng số đỉnh <strong>lẻ</strong> (9 đỉnh) đều không thể tạo chu trình độ dài 9 (vì đồ thị hai phía chỉ có chu trình độ dài chẵn)!</li>\n</ul>"
  },
  {
    "id": 125,
    "code": "[C5-VAL-01]",
    "codeNote": "Cùng khuôn với Câu 30, 66, 86, 98",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số hạng \\(a_n\\) của hệ thức truy hồi phi thuần nhất.",
    "cheat": "Mở Casio <kbd class=\"casio-key\">MENU 1</kbd> bấm thẳng tổng dồn: <kbd class=\"casio-key\">-1</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">x</kbd> (phím \\(\\sum\\)) <code>(2^X, 1, 6) =</code> ra thẳng <strong><code>125</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"a_n = a_{n-1} + f(n) chính là lấy a₀ cộng tổng ∑ f(k) từ 1 đến n — phang Casio ∑ 1 phát ăn ngay!\"</em>",
    "q": "<p>Given a <span class='kw'>sequence</span> \\(\\{a_n\\}\\) satisfying the recurrence relation</p>\n<div class=\"math-display\">\\[a_0 = -1, \\quad a_n = a_{n-1} + 2^n \\text{ for } n = 1, 2, \\dots\\]</div>\n<p><span class='kw'>Find</span> \\(a_6\\).</p>",
    "viQ": "<p>Cho <span class='kw'>dãy</span> số \\(\\{a_n\\}\\) thỏa mãn hệ thức truy hồi \\(a_0 = -1, \\; a_n = a_{n-1} + 2^n\\). <span class='kw'>Tìm</span> \\(a_6\\).</p>",
    "options": {
      "A": "123",
      "B": "None of the other choices is correct",
      "C": "127",
      "D": "121",
      "E": "125"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Khai triển lùi từ \\(a_6\\) về \\(a_0\\):\n  <div class=\"math-display\">\\[a_6 = a_0 + 2^1 + 2^2 + 2^3 + 2^4 + 2^5 + 2^6 = -1 + (2^7 - 2) = 125\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong>\n  <ol class=\"sol-list\">\n    <li>Bấm <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">x</kbd> *(hiện \\(\\sum\\))*</li>\n    <li>Nhập biểu thức <code>2^X</code>, cận dưới <code>1</code>, cận trên <code>6</code> rồi bấm <kbd class=\"casio-key\">=</kbd>.</li>\n    <li>Màn hình hiện ngay <strong><code>125</code></strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n  </ol>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(2^7 - 1 = 127\\) (Đáp án C):</strong> Quên trừ số hạng \\(2^0 = 1\\) và quên cộng thêm \\(a_0 = -1\\) (tổng cộng phải trừ đi 2 so với 127)!</li>\n</ul>"
  },
  {
    "id": 126,
    "code": "[C4-BAS-01]",
    "codeNote": "Cùng khuôn với Câu 93, 105",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đổi số nguyên từ hệ thập phân sang hệ nhị phân (<em>Binary expansion</em>).",
    "cheat": "Casio <kbd class=\"casio-key\">MENU 3</kbd> (Base-N): gõ <code>243 =</code> rồi bấm <kbd class=\"casio-key\">log</kbd> (<strong>BIN</strong>) ra ngay <code>11110011</code>! <strong>Cheat Lỏ:</strong> <em>\"243 là số LẺ nên bit cuối phải là 1 (loại ngay i, ii); bấm MENU 3 → BIN chốt (iv)!\"</em>",
    "q": "<p>Find the <span class='kw'>binary expansion</span> of 243</p>\n<p>(i) \\((11110010)_2\\)<br>(ii) \\((11100010)_2\\)<br>(iii) \\((11010011)_2\\)<br>(iv) \\((11110011)_2\\)</p>",
    "viQ": "<p>Tìm <span class='kw'>biểu diễn nhị phân</span> của số 243.</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Phân tích \\(243\\) theo lũy thừa của 2: \\(243 = 128 + 64 + 32 + 16 + 2 + 1 = (11110011)_2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 3</kbd> Base-N):</strong>\n  <ol class=\"sol-list\">\n    <li>Bấm <kbd class=\"casio-key\">MENU 3</kbd> (mặc định ở <code>Dec</code>).</li>\n    <li>Nhập <kbd class=\"casio-key\">243</kbd> <kbd class=\"casio-key\">=</kbd>.</li>\n    <li>Bấm phím <kbd class=\"casio-key\">log</kbd> (chuyển sang <code>Bin</code>) \\(\\to\\) hiện <code>0000000011110011</code> \\(\\implies\\) <strong><code>(11110011)₂</code></strong> (mục <strong>(iv)</strong>) \\(\\implies\\) <strong>Chọn E</strong>.</li>\n  </ol>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn đuôi 1 giây:</strong> <code>243</code> là số lẻ nên bit cuối chắc chắn là <code>1</code>, loại thẳng (i) và (ii) có đuôi <code>0</code>!</li>\n</ul>"
  },
  {
    "id": 127,
    "code": "[C2-FUN-01]",
    "codeNote": "Cùng khuôn với Câu 64",
    "chapterTitle": "Chương 2 - Ánh xạ / Hàm số (<em>Functions</em>)",
    "topic": "Kiểm tra tính Đơn ánh (<em>1-1</em>) &amp; Toàn ánh (<em>Onto</em>) của hàm phân nhánh trên \\(\\mathbb{N} \\to \\mathbb{Z}\\).",
    "cheat": "Thay vài số đầu: <strong>chẵn</strong> \\(0,2,4,\\dots \\to 0,-1,-2,\\dots\\) (chỉ ra số \\(\\le 0\\)); <strong>lẻ</strong> \\(1,3,5,\\dots \\to 1,5,13,\\dots\\) (bỏ sót số <code>2, 3, 4</code>!) \\(\\implies\\) KHÔNG trùng giá trị (<strong>1-1</strong>) nhưng BỎ SÓT số (<strong>NOT onto</strong>)! <strong>Cheat Lỏ:</strong> <em>\"Thấy n² ở nhánh lẻ làm nhảy cóc 1 → 5 → 13 (mất số 2, 3, 4): chắc chắn KHÔNG toàn ánh!\"</em>",
    "q": "<p>Let \\(f: \\mathbb{N} \\to \\mathbb{Z}\\) be the <span class='kw'>function</span> defined as follows</p>\n<div class=\"math-display\">\\[f(n) = \\begin{cases} \\dfrac{-n}{2}, &amp; n \\text{ is even} \\\\ \\dfrac{n^2 + 1}{2}, &amp; n \\text{ is odd} \\end{cases}\\]</div>\n<p>Choose the correct answer.</p>",
    "viQ": "<p>Cho <span class='kw'>hàm</span> \\(f: \\mathbb{N} \\to \\mathbb{Z}\\) được định nghĩa như trên. Chọn khẳng định đúng về tính đơn ánh (one-to-one) và toàn ánh (onto).</p>",
    "options": {
      "A": "f is onto but not one-to-one.",
      "B": "f is one-to-one but not onto.",
      "C": "f is neither one-to-one nor onto.",
      "D": "f is both one-to-one and onto."
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Kiểm tra Đơn ánh (1-1):</strong>\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\">Nhánh chẵn (\\(n = 0, 2, 4, \\dots\\)): \\(f(n) = 0, -1, -2, \\dots \\le 0\\) (giảm ngặt, phân biệt hoàn toàn).</li>\n    <li class=\"sub-li\">Nhánh lẻ (\\(n = 1, 3, 5, \\dots\\)): \\(f(n) = 1, 5, 13, 25, \\dots &gt; 0\\) (tăng ngặt, phân biệt hoàn toàn).</li>\n    <li class=\"sub-li\">Hai nhánh nằm ở hai miền dấu khác nhau (\\(\\le 0\\) vs \\(&gt; 0\\)) nên không bao giờ đụng nhau \\(\\implies\\) <strong>1-1</strong>!</li>\n  </ul>\n</li>\n<li><strong>Kiểm tra Toàn ánh (Onto vào \\(\\mathbb{Z}\\)):</strong> Không tồn tại \\(n \\in \\mathbb{N}\\) nào để \\(f(n) = 2\\) (hay \\(3, 4\\)) \\(\\implies\\) <strong>Không Onto</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử giá trị mẫu: \\(f(0)=0, f(1)=1, f(2)=-1, f(3)=5, f(4)=-2\\).</li>\n<li>Tất cả đầu ra khác nhau đôi một (<strong>one-to-one</strong>), nhưng thiếu hẳn số <code>2</code> trong \\(\\mathbb{Z}\\) (<strong>not onto</strong>) \\(\\implies\\) <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với bài quen \\(f(n) = (n+1)/2\\) ở nhánh lẻ (Đáp án D):</strong> Nếu nhánh lẻ là bậc 1 \\(\\frac{n+1}{2}\\) thì mới ra đủ \\(1, 2, 3, \\dots\\) để thành Song ánh; còn ở đây đề gài <strong>\\(n^2 + 1\\)</strong> nên bị nhảy cóc mất \\(2, 3, 4\\)!</li>\n</ul>"
  },
  {
    "id": 128,
    "code": "[C10-CUT-01]",
    "codeNote": "Cùng khuôn với Câu 25, 68",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số cạnh cầu (<em>Cut-edges</em>) trong đồ thị.",
    "cheat": "Soi vòng tam giác kín ở giữa-dưới (<strong>3 cạnh đó KHÔNG phải cầu</strong>); toàn bộ <strong>3 cạnh đuôi trái + 2 cạnh đuôi phải</strong> thò ra ngoài vòng đều là CẦU \\(\\implies 3 + 2 = 5\\)! <strong>Cheat Lỏ:</strong> <em>\"Gạch bỏ vòng tam giác kín giữa đồ thị, còn lại bao nhiêu cạnh thò ra ngoài là bấy nhiêu CẦU (3 + 2 = 5)!\"</em>",
    "q": "<p>How many <span class='kw'>cut-edges</span> in this <span class='kw'>graph</span>?</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 300 200\" class=\"q-svg\" aria-label=\"Graph with 1 triangle and 5 cut-edges\">\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <!-- Triangle -->\n    <polygon points=\"122,95 190,30 122,175\"/>\n    <!-- Left tail (3 edges) -->\n    <polyline points=\"122,95 52,95 52,30 122,30\"/>\n    <!-- Right tail (2 edges) -->\n    <polyline points=\"190,30 190,95 258,95\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"52\" cy=\"30\" r=\"5\"/><circle cx=\"122\" cy=\"30\" r=\"5\"/><circle cx=\"190\" cy=\"30\" r=\"5\"/>\n    <circle cx=\"52\" cy=\"95\" r=\"5\"/><circle cx=\"122\" cy=\"95\" r=\"5\"/><circle cx=\"190\" cy=\"95\" r=\"5\"/><circle cx=\"258\" cy=\"95\" r=\"5\"/>\n    <circle cx=\"122\" cy=\"175\" r=\"5\"/>\n  </g>\n</svg></div>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>cạnh cầu</span> trong <span class='kw'>đồ thị</span> này?</p>",
    "options": {
      "A": "0",
      "B": "4",
      "C": "5",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Tính chất cạnh cầu:</strong> Một cạnh là cạnh cầu khi và chỉ khi nó <strong>không nằm trên bất kỳ chu trình nào</strong> của đồ thị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Tìm chu trình:</strong> Đồ thị chỉ có duy nhất 1 chu trình tam giác 3 cạnh ở giữa-dưới \\(\\implies\\) 3 cạnh này không phải cầu.</li>\n<li><strong>Đếm các cạnh còn lại (nằm ngoài chu trình):</strong>\n  <ul>\n    <li>Nhánh trái đi lên: <strong>3 cạnh</strong>.</li>\n    <li>Nhánh phải đi xuống rồi sang ngang: <strong>2 cạnh</strong>.</li>\n  </ul>\n</li>\n<li>Tổng số cạnh cầu = \\(3 + 2 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ đếm 2 cạnh mút ngoài cùng:</strong> Mọi cạnh nằm trên nhánh cây thò ra (kể cả cạnh nối sát vào tam giác) cắt đứt đều tách đồ thị thành 2 mảnh, nên phải đếm hết cả <strong>5 cạnh</strong>!</li>\n</ul>"
  },
  {
    "id": 129,
    "code": "[C1-LOG-01]",
    "codeNote": "Cùng khuôn với Câu 15, 39, 46, 49",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Tìm mệnh đề điều kiện / tương đương có giá trị Sai (<em>False</em>).",
    "cheat": "Quét nhanh 4 câu tìm đúng câu có dạng <strong>\"If ĐÚNG then SAI\" (T → F)</strong>: thấy ngay câu C <code>If 1 + 1 = 2 (T) then 2 + 2 = 3 (F)</code>! <strong>Cheat Lỏ:</strong> <em>\"Kéo theo chỉ chết duy nhất khi ĐÚNG kéo ra SAI (T → F)!\"</em>",
    "q": "<p>Which <span class='kw'>proposition</span> is <span class='kw'>False</span>?</p>",
    "viQ": "<p><span class='kw'>Mệnh đề</span> nào sau đây là <span class='kw'>Sai</span>?</p>",
    "options": {
      "A": "<code>2 + 2 = 4 if and only if 1 + 1 = 2</code>",
      "B": "<code>If 1 + 1 = 3 then space aliens exist</code>",
      "C": "<code>If 1 + 1 = 2 then 2 + 2 = 3</code>",
      "D": "<code>If 1 &lt; 0 then 3 = 4</code>"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bảng chân lý:</strong>\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\">\\(p \\leftrightarrow q\\): Đúng khi \\(p, q\\) cùng chân trị (cùng T hoặc cùng F).</li>\n    <li class=\"sub-li\">\\(p \\to q\\): Chỉ <strong>Sai</strong> khi \\(p = T\\) và \\(q = F\\); nếu \\(p = F\\) thì luôn <strong>Đúng</strong> bất chấp \\(q\\).</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A: \\(T \\leftrightarrow T \\equiv T\\)</li>\n<li>B: \\(F \\to \\text{?} \\equiv T\\)</li>\n<li>C: \\(1 + 1 = 2\\) (<strong>T</strong>) \\(\\to 2 + 2 = 3\\) (<strong>F</strong>) \\(\\equiv \\mathbf{F}\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n<li>D: \\(F \\to F \\equiv T\\)</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy câu B (người ngoài hành tinh):</strong> Giả thiết \\(1 + 1 = 3\\) đã Sai (F) rồi thì vế sau có phi lý đến đâu cả mệnh đề kéo theo vẫn mặc định là <strong>ĐÚNG (Vacuously true)</strong>!</li>\n</ul>"
  },
  {
    "id": 130,
    "code": "[C10-INC-01]",
    "codeNote": "Cùng khuôn với Câu 92, 108",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số khuyên (<em>Loops</em>) từ ma trận liên thuộc (<em>Incidence matrix</em>) của giả đồ thị.",
    "cheat": "Trong ma trận liên thuộc (0/1), mỗi cột là 1 cạnh: <strong>cạnh thường có 2 số 1</strong>, còn <strong>khuyên (loop) chỉ có ĐÚNG 1 SỐ 1</strong> trên cột! Soi 5 cột thấy cột 1, cột 3, cột 4 chỉ có một số <code>1</code> \\(\\implies\\) <strong>3 loops</strong>! <strong>Cheat Lỏ:</strong> <em>\"Đếm số cột chỉ có ĐÚNG 1 SỐ 1 trong ma trận liên thuộc = số khuyên (loops)!\"</em>",
    "q": "<p>Given a pseudo <span class='kw'>graph</span> \\(G\\) with incident matrix</p>\n<div class=\"math-display\">\\[\\begin{bmatrix} 0 &amp; 1 &amp; 0 &amp; 1 &amp; 0 \\\\ 1 &amp; 0 &amp; 0 &amp; 0 &amp; 1 \\\\ 0 &amp; 1 &amp; 1 &amp; 0 &amp; 1 \\end{bmatrix}\\]</div>\n<p>How many loops does \\(G\\) have?</p>",
    "viQ": "<p>Cho giả <span class='kw'>đồ thị</span> \\(G\\) có ma trận liên thuộc như trên. Hỏi \\(G\\) có bao nhiêu khuyên (loops)?</p>",
    "options": {
      "A": "0",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "1",
      "E": "5"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy ước ma trận liên thuộc (0/1) cho giả đồ thị:</strong> Mỗi cột biểu diễn 1 cạnh:\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\">Cạnh nối 2 đỉnh khác nhau: cột đó có đúng <strong>2 số <code>1</code></strong>.</li>\n    <li class=\"sub-li\"><strong>Khuyên (loop)</strong> nối 1 đỉnh với chính nó: cột đó chỉ có đúng <strong>1 số <code>1</code></strong> tại hàng của đỉnh đó.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đếm số lượng số <code>1</code> trên từng cột (từ trái sang phải):\n  <ul>\n    <li>Cột 1: <code>[0, 1, 0]ᵀ</code> \\(\\to\\) 1 số <code>1</code> (<strong>Loop</strong> tại đỉnh 2)</li>\n    <li>Cột 2: <code>[1, 0, 1]ᵀ</code> \\(\\to\\) 2 số <code>1</code> (cạnh thường)</li>\n    <li>Cột 3: <code>[0, 0, 1]ᵀ</code> \\(\\to\\) 1 số <code>1</code> (<strong>Loop</strong> tại đỉnh 3)</li>\n    <li>Cột 4: <code>[1, 0, 0]ᵀ</code> \\(\\to\\) 1 số <code>1</code> (<strong>Loop</strong> tại đỉnh 1)</li>\n    <li>Cột 5: <code>[0, 1, 1]ᵀ</code> \\(\\to\\) 2 số <code>1</code> (cạnh thường)</li>\n  </ul>\n</li>\n<li>Tổng cộng có <strong>3 khuyên (loops)</strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với ma trận kề (Adjacency matrix):</strong> Trong ma trận kề mới nhìn đường chéo chính; đây là <strong>ma trận liên thuộc (3×5, không vuông)</strong> nên phải nhìn theo từng <strong>CỘT</strong>!</li>\n</ul>"
  },
  {
    "id": 131,
    "code": "[C5-TRA-01]",
    "codeNote": "Cùng khuôn với Câu 41, 45",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Truy vết kết quả xuất ra (<em>Find output</em>) của thuật toán đệ quy.",
    "cheat": "Base case <code>f(1) = -2</code>, mỗi bước nhân thêm <code>n</code> \\(\\implies f(5) = -2 \\times 2 \\times 3 \\times 4 \\times 5 = -2 \\times 5! = -240\\)! Casio <kbd class=\"casio-key\">MENU 1</kbd>: <kbd class=\"casio-key\">-2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">x⁻¹</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>-240</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Thấy <code>f(n):=f(n-1)*n</code> là giai thừa <code>n!</code> nhân thêm giá trị đầu <code>f(1)</code>!\"</em>",
    "q": "<p><span class='kw'>Find</span> the output of the <span class='kw'>recursive</span> <span class='kw'>algorithm</span> if input \\(n = 5\\).</p>\n<pre class=\"pseudo-block\"><b>procedure</b> TT(n: integer);\n<b>If</b> n = 1 <b>then</b> f(1) := -2\n<b>else</b> f(n) := f(n-1) * n;</pre>",
    "viQ": "<p><span class='kw'>Tìm</span> kết quả đầu ra của <span class='kw'>thuật toán</span> <span class='kw'>đệ quy</span> nếu đầu vào \\(n = 5\\).</p>",
    "options": {
      "A": "120",
      "B": "0",
      "C": "-120",
      "D": "240",
      "E": "-240"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Với \\(f(1) = c\\) và \\(f(n) = f(n-1) \\cdot n\\), ta có công thức tổng quát \\(f(n) = c \\cdot n!\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tính từng bước: \\(f(1) = -2 \\to f(2) = -4 \\to f(3) = -12 \\to f(4) = -48 \\to f(5) = \\mathbf{-240}\\).</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">-2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">x⁻¹</kbd> *(dấu !)* <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><code>-240</code></strong> \\(\\implies\\) <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với <code>f(1) = -1</code> (Đáp án C: -120) hoặc quên dấu trừ (Đáp án D: 240):</strong> Đọc kỹ dòng base case ghi rõ <code>f(1) := -2</code>!</li>\n</ul>"
  },
  {
    "id": 132,
    "code": "[C5-IND-01]",
    "codeNote": "Cùng khuôn với Câu 67",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Bước quy nạp mạnh (<em>Strong Induction</em>) cho bài toán đổi tiền \\(n = 5a + 7b\\).",
    "cheat": "Muốn chứng minh \\(k + 1\\) bằng cách cộng thêm <strong>5</strong> (tờ 5 xu) hoặc <strong>7</strong> (tờ 7 xu), ta phải lùi về <strong>\\(k + 1 - 5 = k - 4\\)</strong>! <strong>Cheat Lỏ:</strong> <em>\"Strong induction 5a + 7b: chỉ được cộng thêm 5 hoặc 7 — nhìn vế phải đáp án nào có <code>+ 5</code> hoặc <code>+ 7</code> thì hốt ngay!\"</em>",
    "q": "<p>In the strong induction proof of the following problem:</p>\n<p><em>Problem: Prove that \\(P(n) =\\) \"for all \\(n \\ge 24\\) we have \\(n = 5a + 7b\\) with \\(a, b\\) non-negative <span class='kw'>integers</span>\"</em></p>\n<p>in order to prove \\(P(k+1)\\) is <span class='kw'>true</span>, we should _____________</p>",
    "viQ": "<p>Trong phép chứng minh quy nạp mạnh cho bài toán: \"với mọi \\(n \\ge 24\\) ta có \\(n = 5a + 7b\\) với \\(a, b\\) là các <span class='kw'>số nguyên</span> không âm\", để chứng minh \\(P(k+1)\\) là <span class='kw'>đúng</span>, ta cần _____________</p>",
    "options": {
      "A": "use \\(P(k - 4) =\\) \"\\(k - 4 = 5x + 7y,\\; (x, y \\text{ are in } \\mathbb{N})\\)\" is true and \\(k + 1 = k - 4 + 5\\).",
      "B": "use \\(P(k - 2) =\\) \"\\(k - 2 = 5x + 7y,\\; (x, y \\text{ are in } \\mathbb{N})\\)\" is true and \\(k + 1 = k - 2 + 3\\).",
      "C": "use \\(P(k - 1) =\\) \"\\(k - 1 = 5x + 7y,\\; (x, y \\text{ are in } \\mathbb{N})\\)\" is true and \\(k + 1 = k - 1 + 2\\).",
      "D": "use \\(P(k - 3) =\\) \"\\(k - 3 = 5x + 7y,\\; (x, y \\text{ are in } \\mathbb{N})\\)\" is true and \\(k + 1 = k - 3 + 4\\)."
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Để biểu diễn \\(k + 1 = 5a + 7b\\) từ giả thiết quy nạp mạnh trước đó, ta lấy \\(k + 1 - 5 = k - 4\\) đã biểu diễn được thành \\(5x + 7y\\), rồi cộng thêm <strong>5</strong> để được \\(5(x + 1) + 7y\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ta cần phần cộng thêm phải là bội của <code>5</code> hoặc <code>7</code>.</li>\n<li>Kiểm tra 4 đáp án: chỉ có <strong>A</strong> viết \\(k + 1 = (k - 4) + 5\\) (cộng thêm <code>5</code> hợp lệ) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy các số cộng thêm 2, 3, 4 (Đáp án B, C, D):</strong> Số <code>2, 3, 4</code> không thể đổi bằng đồng <code>5</code> và đồng <code>7</code> được!</li>\n</ul>"
  },
  {
    "id": 133,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm 3 đỉnh đầu tiên được chọn trong thuật toán Dijkstra từ \\(A\\) đến \\(Z\\).",
    "cheat": "Điền nhãn ngắn nhất từ <code>A</code>: <code>A(0)</code> → chốt min <strong><code>B(2)</code></strong> → cập nhật <code>E=2+3=5, D=2+7=9, C=9</code> → min tiếp theo là <strong><code>E(5)</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"A(0) → B(2) → E(5): quét 3 đỉnh đầu là A-B-E!\"</em>",
    "q": "<p>Find the first 3 <span class='kw'>vertices</span> when using Dijkstra's <span class='kw'>algorithm</span> to find the <span class='kw'>shortest path</span> from \\(A\\) to \\(Z\\).</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 380 200\" class=\"q-svg\" aria-label=\"Dijkstra weighted graph A to Z (Q133)\">\n  <g stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"48\" y1=\"100\" x2=\"130\" y2=\"36\"/><line x1=\"48\" y1=\"100\" x2=\"130\" y2=\"164\"/>\n    <line x1=\"130\" y1=\"36\" x2=\"130\" y2=\"164\"/><line x1=\"130\" y1=\"36\" x2=\"250\" y2=\"36\"/>\n    <line x1=\"130\" y1=\"36\" x2=\"250\" y2=\"164\"/><line x1=\"130\" y1=\"164\" x2=\"250\" y2=\"164\"/>\n    <line x1=\"250\" y1=\"36\" x2=\"250\" y2=\"164\"/><line x1=\"250\" y1=\"36\" x2=\"332\" y2=\"100\"/>\n    <line x1=\"250\" y1=\"164\" x2=\"332\" y2=\"100\"/>\n  </g>\n  <g font-size=\"13\" font-weight=\"800\" fill=\"var(--accent)\" text-anchor=\"middle\">\n    <text x=\"80\" y=\"60\">2</text><text x=\"80\" y=\"146\">9</text><text x=\"118\" y=\"104\">8</text>\n    <text x=\"190\" y=\"27\">7</text><text x=\"196\" y=\"94\">3</text><text x=\"190\" y=\"180\">3</text>\n    <text x=\"262\" y=\"104\">4</text><text x=\"298\" y=\"60\">2</text><text x=\"298\" y=\"146\">3</text>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"2\">\n    <circle cx=\"48\" cy=\"100\" r=\"12\"/><circle cx=\"130\" cy=\"36\" r=\"12\"/><circle cx=\"130\" cy=\"164\" r=\"12\"/>\n    <circle cx=\"250\" cy=\"36\" r=\"12\"/><circle cx=\"250\" cy=\"164\" r=\"12\"/><circle cx=\"332\" cy=\"100\" r=\"12\"/>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"48\" y=\"100\">A</text><text x=\"130\" y=\"36\">B</text><text x=\"130\" y=\"164\">C</text>\n    <text x=\"250\" y=\"36\">D</text><text x=\"250\" y=\"164\">E</text><text x=\"332\" y=\"100\">Z</text>\n  </g>\n</svg></div>",
    "viQ": "<p>Tìm 3 <span class='kw'>đỉnh</span> đầu tiên được chọn khi dùng <span class='kw'>thuật toán</span> Dijkstra tìm <span class='kw'>đường đi ngắn nhất</span> từ \\(A\\) đến \\(Z\\).</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "A-B-C",
      "C": "A-B-E",
      "D": "A-B-D",
      "E": "A-B-Z"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Dijkstra:</strong> Ở mỗi bước, chốt đỉnh chưa xét có tổng khoảng cách từ \\(A\\) nhỏ nhất, rồi cập nhật nhãn cho các đỉnh kề.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1:</strong> Chốt <strong><code>A</code> (0)</strong> \\(\\to\\) cập nhật <code>B = 2</code>, <code>C = 9</code>.</li>\n<li><strong>Bước 2:</strong> Nhỏ nhất là <strong><code>B</code> (2)</strong> \\(\\to\\) cập nhật <code>E = 2 + 3 = 5</code>, <code>D = 2 + 7 = 9</code>, <code>C = min(9, 2 + 8) = 9</code>.</li>\n<li><strong>Bước 3:</strong> So sánh các đỉnh chưa chốt <code>{E(5), C(9), D(9)}</code> \\(\\to\\) nhỏ nhất là <strong><code>E</code> (5)</strong>.</li>\n<li>Vậy 3 đỉnh đầu tiên là <strong><code>A-B-E</code></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn theo thứ tự chữ cái (A-B-C):</strong> Đỉnh <code>C</code> có nhãn tới <code>9</code>, lớn hơn <code>E(5)</code> nên <code>E</code> được chốt trước <code>C</code>!</li>\n</ul>"
  },
  {
    "id": 134,
    "code": "[C11-BAL-01]",
    "codeNote": "Cùng khuôn với Câu 63",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Số lá ít nhất của cây \\(m\\)-phân đầy đủ cân bằng (<em>Balanced full m-ary tree</em>).",
    "cheat": "Công thức khóa cứng: <strong>\\(l_{\\min} = m^{h-1} + (m - 1)\\)</strong>! Thay \\(m=4, h=3\\): <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>19</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Ít lá nhất cây m-phân cân bằng cao h: lấy <code>m^(h-1) + m - 1</code>!\"</em>",
    "q": "<p><span class='kw'>Find</span> the least number of <span class='kw'>leaves</span> in a balanced full 4-ary <span class='kw'>tree</span> of <span class='kw'>height</span> 3.</p>",
    "viQ": "<p><span class='kw'>Tìm</span> số <span class='kw'>lá</span> ít nhất trong một <span class='kw'>cây</span> 4-phân đầy đủ cân bằng có <span class='kw'>chiều cao</span> bằng 3.</p>",
    "options": {
      "A": "19",
      "B": "20",
      "C": "15",
      "D": "17",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất cây cân bằng (Balanced) chiều cao \\(h = 3\\):</strong> Mọi lá chỉ được nằm ở mức \\(h - 1 = 2\\) hoặc mức \\(h = 3\\).</li>\n<li>Do đó toàn bộ \\(4^2 = 16\\) nút ở mức 2 phải tồn tại; để ít lá nhất, chỉ cho <strong>1 nút</strong> ở mức 2 sinh ra 4 lá ở mức 3 (15 nút còn lại ở mức 2 làm lá).</li>\n<li><strong>Công thức tổng quát:</strong> \\(l_{\\min} = (m^{h-1} - 1) + m = m^{h-1} + m - 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thay \\(m = 4, h = 3\\): \\(4^{3-1} + 4 - 1 = 16 + 3 = \\mathbf{19}\\).</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <strong><code>19</code></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên cộng trừ 1 (chọn nhầm 15 hoặc 16 hoặc 20):</strong> Đừng lấy \\(4^2 = 16\\) mà quên tách 1 nút ở tầng 2 thành 4 lá tầng 3 (tăng thêm \\(4 - 1 = 3\\) lá)!</li>\n</ul>"
  },
  {
    "id": 135,
    "code": "[C4-MOD-01]",
    "codeNote": "Cùng khuôn với Câu 14",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính các số dư bình phương liên tiếp (<em>Modular exponentiation</em>) của \\(7^9 \\bmod 19\\).",
    "cheat": "Số mũ 9 = <code>(1001)₂</code> (4 bước bình phương): \\(7^1 \\equiv 7\\) → \\(7^2 = 49 \\equiv 11\\) → \\(11^2 = 121 \\equiv 7\\) → \\(7^2 \\equiv 11\\)! <strong>Cheat Lỏ:</strong> <em>\"Bình phương liên tiếp mod 19: cứ ra <code>7</code> rồi <code>11</code> xen kẽ <code>7, 11, 7, 11</code>!\"</em>",
    "q": "<p>When using the modular exponentiation <span class='kw'>algorithm</span> to compute \\(7^9 \\bmod 19\\), the <span class='kw'>remainders</span> computed by successively squaring are _____________</p>",
    "viQ": "<p>Khi dùng <span class='kw'>thuật toán</span> lũy thừa đồng dư để tính \\(7^9 \\bmod 19\\), các <span class='kw'>số dư</span> thu được khi bình phương liên tiếp lần lượt là _____________</p>",
    "options": {
      "A": "<code>7, 7, 11, 11</code>",
      "B": "<code>11, 11, 7, 7</code>",
      "C": "<code>11, 7, 11, 7</code>",
      "D": "<code>7, 11, 7, 11</code>"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Đổi số mũ \\(9 = (1001)_2\\) (4 bit), thuật toán tính lần lượt các lũy thừa \\(7^{2^0}, 7^{2^1}, 7^{2^2}, 7^{2^3} \\pmod{19}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd> dùng <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd>):</strong>\n  <ol class=\"sol-list\">\n    <li>\\(7^1 \\bmod 19 =\\) <strong><code>7</code></strong></li>\n    <li><code>7² ÷R 19</code> = <code>49 ÷R 19</code> \\(\\to\\) dư <strong><code>11</code></strong></li>\n    <li><code>11² ÷R 19</code> = <code>121 ÷R 19</code> \\(\\to\\) dư <strong><code>7</code></strong></li>\n    <li><code>7² ÷R 19</code> \\(\\to\\) dư <strong><code>11</code></strong></li>\n  </ol>\n</li>\n<li>Dãy số dư là <strong><code>7, 11, 7, 11</code></strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo thứ tự bắt đầu bằng 11 (Đáp án C):</strong> Luôn bắt đầu từ bit thấp nhất \\(7^{2^0} = 7^1 \\equiv 7\\) trước!</li>\n</ul>"
  },
  {
    "id": 136,
    "code": "[C4-DIV-01]",
    "codeNote": "Cùng khuôn với Câu 10, 112",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tìm thương nguyên (<code>div</code>) cho số dương và số âm.",
    "cheat": "Casio <kbd class=\"casio-key\">MENU 1</kbd>: bấm <kbd class=\"casio-key\">131</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">37</kbd> <kbd class=\"casio-key\">=</kbd> ra thương <code>a = 3</code> (có dư); với số âm <code>-131 div 37</code> thì lấy <strong><code>-a - 1 = -4</code></strong> \\(\\implies 3 - (-4) = 7\\)! <strong>Cheat Lỏ:</strong> <em>\"(-X) div m = -(X div m) - 1 (nếu không chia hết)!\"</em>",
    "q": "<p>Let \\(a = 131 \\operatorname{div} 37\\) and \\(b = -131 \\operatorname{div} 37\\). <span class='kw'>Find</span> \\(a - b\\).</p>",
    "viQ": "<p>Cho \\(a = 131 \\operatorname{div} 37\\) và \\(b = -131 \\operatorname{div} 37\\). <span class='kw'>Tìm</span> \\(a - b\\).</p>",
    "options": {
      "A": "7",
      "B": "-1",
      "C": "3",
      "D": "-4",
      "E": "5"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán chia:</strong> \\(x = q \\cdot m + r\\) với \\(0 \\le r &lt; m\\), trong đó \\(q = x \\operatorname{div} m = \\lfloor x / m \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(131 = 3 \\times 37 + 20 \\implies a = 3\\).</li>\n<li>\\(-131 = (-4) \\times 37 + 17 \\implies b = -4\\) (vì số dư phải không âm).</li>\n<li>Tính hiệu: \\(a - b = 3 - (-4) = \\mathbf{7}\\) \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy thương đối xứng \\(b = -3\\) (ra \\(3 - (-3) = 6\\) hoặc quên dấu trừ ra `-1`):</strong> Khi chia số âm không hết, luôn làm tròn <strong>xuống</strong> (âm thêm 1 đơn vị): \\(\\lfloor -3.54 \\rfloor = -4\\)!</li>\n</ul>"
  },
  {
    "id": 137,
    "code": "[C4-CON-01]",
    "codeNote": "Cùng khuôn với Câu 57",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính giá trị đồng dư tích \\(ab \\bmod m\\).",
    "cheat": "Thay trực tiếp <strong><code>a = 7</code></strong>, <strong><code>b = 2</code></strong> bấm Casio <kbd class=\"casio-key\">7</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">=</kbd> ra dư <strong><code>2</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Cho số dư sẵn thì lấy thẳng <code>a = 7, b = 2</code> nhân nhau rồi chia mod 4!\"</em>",
    "q": "<p>If \\(7 = a \\bmod 8,\\; 2 = b \\bmod 4\\) then the <span class='kw' data-k='1'>value</span> of \\(ab \\bmod 4\\) is _______</p>",
    "viQ": "<p>Nếu \\(7 = a \\bmod 8\\) và \\(2 = b \\bmod 4\\) thì <span class='kw' data-k='1'>giá trị</span> của \\(ab \\bmod 4\\) là _______</p>",
    "options": {
      "A": "5",
      "B": "3",
      "C": "2",
      "D": "1",
      "E": "0"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất:</strong> Vì \\(4 \\mid 8\\), từ \\(a \\equiv 7 \\pmod 8\\) suy ra \\(a \\equiv 7 \\equiv 3 \\pmod 4\\).</li>\n<li>Do đó \\(a \\cdot b \\equiv 3 \\times 2 = 6 \\equiv 2 \\pmod 4\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn trực tiếp \\(a = 7\\) và \\(b = 2\\) thỏa đề bài.</li>\n<li><strong>Casio (<kbd class=\"casio-key\">MENU 1</kbd>):</strong> Bấm <kbd class=\"casio-key\">14</kbd> <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">÷R</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">=</kbd> \\(\\to\\) <code>3, R = 2</code> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy nhầm thương <code>3</code> (Đáp án B):</strong> Nhớ đọc kỹ số dư <code>R = 2</code> ở cuối màn hình Casio!</li>\n</ul>"
  },
  {
    "id": 138,
    "code": "[C11-MAR-02]",
    "codeNote": "Dạng mới — Nhận diện cây m-phân đầy đủ",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Nhận diện cây \\(m\\)-phân đầy đủ (<em>Full 3-ary tree</em>) từ hình vẽ.",
    "cheat": "<strong>Full 3-ary = MỌI nút trong (nút có đẻ) phải đẻ ĐÚNG 3 CON!</strong> Soi hình (i): nút <code>E</code> chỉ đẻ 2 con <code>F, G</code> \\(\\to\\) LOẠI! Hình (ii) và (iii) mọi nút trong đều đủ 3 con \\(\\implies\\) <strong>(ii) and (iii)</strong>! <strong>Cheat Lỏ:</strong> <em>\"Full m-ary: nút nào không phải lá thì bắt buộc có đúng m con (không được thiếu dù chỉ 1 nhánh)!\"</em>",
    "q": "<p>Which rooted <span class='kw'>trees</span> are full 3-ary?</p>\n<div class=\"q-svg-wrap\"><svg viewBox=\"0 0 430 185\" class=\"q-svg\" aria-label=\"Three candidate rooted trees for full 3-ary check\">\n  <g font-size=\"13\" font-weight=\"800\" fill=\"currentColor\">\n    <text x=\"12\" y=\"48\">(i)</text><text x=\"148\" y=\"48\">(ii)</text><text x=\"305\" y=\"48\">(iii)</text>\n  </g>\n  <!-- (i): root B -> A, C, E; E -> F, G (only 2 children -> NOT full 3-ary) -->\n  <g stroke=\"currentColor\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"78\" y1=\"22\" x2=\"42\" y2=\"62\"/><line x1=\"78\" y1=\"22\" x2=\"78\" y2=\"62\"/><line x1=\"78\" y1=\"22\" x2=\"114\" y2=\"62\"/>\n    <line x1=\"114\" y1=\"62\" x2=\"96\" y2=\"108\"/><line x1=\"114\" y1=\"62\" x2=\"132\" y2=\"108\"/>\n  </g>\n  <g fill=\"var(--bg-surface)\" stroke=\"currentColor\" stroke-width=\"1.6\">\n    <circle cx=\"78\" cy=\"22\" r=\"8\"/><circle cx=\"42\" cy=\"62\" r=\"8\"/><circle cx=\"78\" cy=\"62\" r=\"8\"/><circle cx=\"114\" cy=\"62\" r=\"8\"/>\n    <circle cx=\"96\" cy=\"108\" r=\"8\"/><circle cx=\"132\" cy=\"108\" r=\"8\"/>\n  </g>\n  <g font-size=\"9.5\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"currentColor\">\n    <text x=\"78\" y=\"22\">B</text><text x=\"42\" y=\"62\">A</text><text x=\"78\" y=\"62\">C</text><text x=\"114\" y=\"62\">E</text>\n    <text x=\"96\" y=\"108\">F</text><text x=\"132\" y=\"108\">G</text>\n  </g>\n  <!-- (ii): root -> 3 blue -> each 3 green -->\n  <g stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"175\" y1=\"90\" x2=\"225\" y2=\"38\"/><line x1=\"175\" y1=\"90\" x2=\"225\" y2=\"90\"/><line x1=\"175\" y1=\"90\" x2=\"225\" y2=\"142\"/>\n    <line x1=\"225\" y1=\"38\" x2=\"275\" y2=\"20\"/><line x1=\"225\" y1=\"38\" x2=\"275\" y2=\"38\"/><line x1=\"225\" y1=\"38\" x2=\"275\" y2=\"56\"/>\n    <line x1=\"225\" y1=\"90\" x2=\"275\" y2=\"74\"/><line x1=\"225\" y1=\"90\" x2=\"275\" y2=\"90\"/><line x1=\"225\" y1=\"90\" x2=\"275\" y2=\"106\"/>\n    <line x1=\"225\" y1=\"142\" x2=\"275\" y2=\"124\"/><line x1=\"225\" y1=\"142\" x2=\"275\" y2=\"142\"/><line x1=\"225\" y1=\"142\" x2=\"275\" y2=\"160\"/>\n  </g>\n  <circle cx=\"175\" cy=\"90\" r=\"5\" fill=\"#ec4899\"/>\n  <g fill=\"#2563eb\"><circle cx=\"225\" cy=\"38\" r=\"5\"/><circle cx=\"225\" cy=\"90\" r=\"5\"/><circle cx=\"225\" cy=\"142\" r=\"5\"/></g>\n  <g fill=\"#22c55e\">\n    <circle cx=\"275\" cy=\"20\" r=\"4\"/><circle cx=\"275\" cy=\"38\" r=\"4\"/><circle cx=\"275\" cy=\"56\" r=\"4\"/>\n    <circle cx=\"275\" cy=\"74\" r=\"4\"/><circle cx=\"275\" cy=\"90\" r=\"4\"/><circle cx=\"275\" cy=\"106\" r=\"4\"/>\n    <circle cx=\"275\" cy=\"124\" r=\"4\"/><circle cx=\"275\" cy=\"142\" r=\"4\"/><circle cx=\"275\" cy=\"160\" r=\"4\"/>\n  </g>\n  <!-- (iii): root a -> 3 leaves -->\n  <g stroke=\"currentColor\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"370\" y1=\"45\" x2=\"330\" y2=\"115\"/><line x1=\"370\" y1=\"45\" x2=\"370\" y2=\"115\"/><line x1=\"370\" y1=\"45\" x2=\"410\" y2=\"115\"/>\n  </g>\n  <g fill=\"currentColor\">\n    <circle cx=\"370\" cy=\"45\" r=\"4.5\"/><circle cx=\"330\" cy=\"115\" r=\"4.5\"/><circle cx=\"370\" cy=\"115\" r=\"4.5\"/><circle cx=\"410\" cy=\"115\" r=\"4.5\"/>\n  </g>\n  <text x=\"370\" y=\"34\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">a</text>\n</svg></div>",
    "viQ": "<p>Những <span class='kw'>cây</span> có gốc nào sau đây là cây 3-phân đầy đủ (full 3-ary)?</p>",
    "options": {
      "A": "(ii) and (iii)",
      "B": "(ii)",
      "C": "(i), (ii) and (iii)",
      "D": "(i) and (iii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa cây \\(m\\)-phân đầy đủ (Full \\(m\\)-ary tree):</strong> Mọi đỉnh trong (đỉnh không phải lá) đều có <strong>đúng \\(m\\) con</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Nút <code>E</code> là nút trong nhưng chỉ có 2 con (<code>F, G</code>) \\(\\to\\) <strong>Không phải</strong> full 3-ary.</li>\n<li><strong>(ii):</strong> Gốc có 3 con, mỗi con lại có đúng 3 con \\(\\to\\) <strong>Đạt</strong>.</li>\n<li><strong>(iii):</strong> Gốc <code>a</code> có đúng 3 con lá \\(\\to\\) <strong>Đạt</strong>.</li>\n<li>Vậy có <strong>(ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy loại nhầm cây (iii) vì thấy nhỏ quá:</strong> Cây chỉ có 1 gốc và 3 lá vẫn là full 3-ary tree (vì nút trong duy nhất là gốc đã có đủ 3 con!).</li>\n</ul>"
  },
  {
    "id": 139,
    "code": "[C1-TRA-01]",
    "codeNote": "Cùng khuôn với Câu 58, 118",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic and Proofs</em>)",
    "topic": "Dịch biểu thức logic vị từ sang câu tiếng Anh tự nhiên.",
    "cheat": "Tách đúng vai của <code>x</code> và <code>x'</code>: <strong><code>x</code></strong> ở lớp CS120 (<code>S(x, CS120)</code>), <strong><code>x'</code></strong> là bạn của <code>x</code> và đã học Physics (<code>Q(x', Physics)</code>)! <strong>Cheat Lỏ:</strong> <em>\"Người học Physics là bạn <code>x'</code>, không phải <code>x</code>! Chọn đúng câu nói 'một người bạn của sinh viên lớp CS120 đã học Physics'!\"</em>",
    "q": "<p>Let \\(Q(x, y)\\) be the statement \"Student \\(x\\) has studied subject \\(y\\)\",<br>\n\\(S(x, z)\\) the statement \"Student \\(x\\) is in class \\(z\\)\",<br>\n\\(F(x, x')\\) the statement \"Students \\(x\\) and \\(x'\\) are friends\".</p>\n<p>Translate the <span class='kw'>logical expression</span></p>\n<div class=\"math-display\">\\[\\exists x \\exists x' (S(x, CS120) \\land F(x, x') \\land Q(x', Physics))\\]</div>\n<p>into a sentence.</p>",
    "viQ": "<p>Dịch <span class='kw'>biểu thức logic</span> \\(\\exists x \\exists x' (S(x, CS120) \\land F(x, x') \\land Q(x', Physics))\\) thành câu tiếng Anh tương ứng.</p>",
    "options": {
      "A": "There exists one student in class CS120 that has studied Physics and has a friend.",
      "B": "Every student in class CS120 has a friend that has studied Physics.",
      "C": "There exists a student who has a friend in class CS120 that has studied Physics.",
      "D": "There exists one friend of a student in class CS120 that has studied Physics.",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Phân tích từng vị từ:</strong>\n  <ul class=\"sol-list\">\n    <li class=\"sub-li\">\\(\\exists x \\exists x'\\): Tồn tại hai sinh viên \\(x, x'\\).</li>\n    <li class=\"sub-li\">\\(S(x, CS120)\\): \\(x\\) học lớp CS120.</li>\n    <li class=\"sub-li\">\\(F(x, x')\\): \\(x\\) và \\(x'\\) là bạn bè.</li>\n    <li class=\"sub-li\">\\(Q(x', Physics)\\): \\(x'\\) (người bạn của \\(x\\)) đã học môn Physics.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dịch sát nghĩa: <em>\"Có một người bạn (\\(x'\\)) của một sinh viên trong lớp CS120 (\\(x\\)) mà người bạn đó đã học môn Physics.\"</em></li>\n<li>Khớp chuẩn xác với đáp án <strong>D</strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy câu A và C:</strong> Câu A gán nhầm <code>Physics</code> cho <code>x</code>; Câu C gán nhầm lớp <code>CS120</code> cho người bạn <code>x'</code>.</li>\n</ul>"
  },
  {
    "id": 140,
    "code": "[C3-MRG-01]",
    "codeNote": "Dạng mới — Đếm số phép so sánh Merge 2 danh sách",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh khi trộn hai danh sách đã sắp xếp (<em>Merge</em>).",
    "cheat": "Gộp 2 danh sách tổng <code>6 + 5 = 11</code> số: phần tử lớn nhất ở bên kia là <code>12</code>, bên này còn thừa <strong>3 số</strong> <code>15, 20, 24</code> không cần so sánh nữa \\(\\implies 11 - 3 = 8\\)! <strong>Cheat Lỏ:</strong> <em>\"Số lần so sánh Merge = Tổng số phần tử (11) − Số phần tử đuôi còn sót lại khi danh sách kia cạn (3) = 8!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are needed to <span class='kw' data-k='2'>merge</span> two <span class='kw' data-k='3'>ordered lists</span> <code>[2, 8, 11, 15, 20, 24]</code> and <code>[1, 5, 6, 7, 12]</code> ?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>trộn (merge)</span> hai <span class='kw' data-k='3'>danh sách đã sắp xếp</span> <code>[2, 8, 11, 15, 20, 24]</code> và <code>[1, 5, 6, 7, 12]</code>?</p>",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bản chất thuật toán Merge:</strong> Mỗi phép so sánh giữa 2 phần tử đầu của 2 danh sách sẽ lấy ra đúng 1 phần tử nhỏ hơn. Khi một trong hai danh sách cạn sạch, các phần tử còn lại của danh sách kia được chép thẳng vào kết quả mà <strong>không cần so sánh thêm</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>8 lần so sánh lần lượt là:</strong> <code>(2,1)→1</code>, <code>(2,5)→2</code>, <code>(8,5)→5</code>, <code>(8,6)→6</code>, <code>(8,7)→7</code>, <code>(8,12)→8</code>, <code>(11,12)→11</code>, <code>(15,12)→12</code>.</li>\n<li>Sau bước 8, danh sách 2 đã rỗng, 3 số <code>15, 20, 24</code> tự động nối vào đuôi \\(\\implies\\) Tổng <strong>8 phép so sánh</strong> \\(\\implies\\) <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tổng trừ 1 (<code>11 - 1 = 10</code>):</strong> <code>m + n - 1</code> chỉ là số phép so sánh <strong>tối đa</strong>; ở đây danh sách 2 cạn sớm trước 3 phần tử nên chỉ tốn <code>11 - 3 = 8</code>!</li>\n</ul>"
  },
  {
    "id": 141,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 27, 47",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix notation</em>).",
    "cheat": "<strong>Prefix = quét từ PHẢI sang TRÁI</strong>, gặp dấu nào thì tính 2 số ngay bên phải nó: <code>+ 1 1 = 2</code> → <code>↑ 3 2 = 9</code> → <code>+ 3 9 = 12</code> → <code>+ 1 12 = 13</code> → <code>* 13 6 = 78</code>! <strong>Cheat Lỏ:</strong> <em>\"Prefix lùi từ PHẢI sang TRÁI, hễ đụng dấu là gom 2 số liền sau!\"</em>",
    "q": "<p><span class='kw'>Find</span> the value of the <span class='kw'>prefix notation</span></p>\n<div class=\"math-display\">\\[* \\; + \\; 1 \\; + \\; 3 \\uparrow 3 \\; + \\; 1 \\; 1 \\; 6\\]</div>",
    "viQ": "<p><span class='kw'>Tìm</span> giá trị của biểu thức <span class='kw'>ký pháp tiền tố</span> trên.</p>",
    "options": {
      "A": "48",
      "B": "180",
      "C": "78",
      "D": "396",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc tính Prefix:</strong> Quét từ <strong>phải sang trái</strong>, gặp toán tử nào thì áp dụng lên 2 toán hạng đứng ngay bên phải nó (số gần hơn đứng trước, số xa hơn đứng sau).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Rút gọn từng bước từ phải sang trái:\n  <ol class=\"sol-list\">\n    <li><code>+ 1 1</code> = <strong><code>2</code></strong> \\(\\to\\) <code>* + 1 + 3 ↑ 3 2 6</code></li>\n    <li><code>↑ 3 2</code> = \\(3^2 =\\) <strong><code>9</code></strong> \\(\\to\\) <code>* + 1 + 3 9 6</code></li>\n    <li><code>+ 3 9</code> = <strong><code>12</code></strong> \\(\\to\\) <code>* + 1 12 6</code></li>\n    <li><code>+ 1 12</code> = <strong><code>13</code></strong> \\(\\to\\) <code>* 13 6</code></li>\n    <li><code>* 13 6</code> = <strong><code>78</code></strong> \\(\\implies\\) <strong>Chọn C</strong>.</li>\n  </ol>\n</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm <code>↑ 3 2</code> thành \\(2^3 = 8\\):</strong> Khi gặp toán tử <code>op a b</code>, luôn lấy <code>a op b</code> (số gần dấu hơn làm cơ số `3`, số sau làm số mũ `2`).</li>\n</ul>"
  },
  {
    "id": 142,
    "code": "[C6-BIT-01]",
    "codeNote": "Dạng mới — Đếm chuỗi bit cố định đầu/đuôi",
    "chapterTitle": "Chương 6 - Phép đếm (<em>Counting</em>)",
    "topic": "Đếm số chuỗi bit độ dài \\(n\\) cố định đầu và đuôi.",
    "cheat": "Khóa cứng 2 bit đầu (<code>10</code>) + 2 bit cuối (<code>01</code>) = 4 bit cố định; còn <code>10 - 4 = 6</code> bit ở giữa \\(\\implies\\) bấm Casio <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">xⁿ</kbd> <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>64</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Chuỗi bit cố định k vị trí: lấy <code>2^(n - k)</code>!\"</em>",
    "q": "<p>How many <span class='kw'>bit strings</span> of length 10 that start with <code>10</code> and end with <code>01</code>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>chuỗi bit</span> độ dài 10 bắt đầu bằng <code>10</code> và kết thúc bằng <code>01</code>?</p>",
    "options": {
      "A": "10!",
      "B": "960",
      "C": "64",
      "D": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc nhân:</strong> Mỗi bit tự do có 2 lựa chọn (<code>0</code> hoặc <code>1</code>). Khóa 4 bit đầu/đuôi thì còn \\(10 - 4 = 6\\) bit tự do.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số chuỗi thỏa mãn: \\(2^{10 - 2 - 2} = 2^6 = \\mathbf{64}\\) \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(2^8\\) hoặc \\(10!\\):</strong> Đếm đủ số bit đã bị khóa ở cả hai đầu (2 đầu + 2 đuôi = 4 bit).</li>\n</ul>"
  },
  {
    "id": 143,
    "code": "[C11-BST-01]",
    "codeNote": "Cùng khuôn với Câu 94, 111",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh tìm/chèn từ trong Cây tìm kiếm nhị phân (<em>BST</em>).",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[SHARK]</strong> lên trục ngang rồi quét từng từ đề cho — từ nào lọt vào khung kẹp thì đếm +1 và kéo tường sát lại gần mốc, ngoài khung thì bỏ qua!<br>1. <code>SHE</code> (S-H-E &gt; S-H-A) → Tường Phải = <code>SHE</code> (<strong>1</strong>)<br>2. <code>SELLS</code> (S-E &lt; S-H) → lọt trái <code>SHE</code> → Tường Trái = <code>SELLS</code> (<strong>2</strong>)<br>3. 5 từ còn lại (<code>SEA, SHELLS, BY, THE, SEASHORE</code>) đều nằm ngoài khung <code>|SELLS| ... |SHE|</code> → Bỏ hết!<br>\\(\\implies\\) Chỉ lấy 2 từ đầu \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many comparisons are needed in order to locate/insert the word <code>\"SHARK\"</code> in the <span class='kw'>binary search tree</span> of the list</p><p><code>{SHE, SELLS, SEA, SHELLS, BY, THE, SEASHORE}</code> ?</p>",
    "viQ": "<p>Cần bao nhiêu phép so sánh để tìm/chèn từ <code>\"SHARK\"</code> vào <span class='kw'>cây tìm kiếm nhị phân</span> của danh sách <code>{SHE, SELLS, SEA, SHELLS, BY, THE, SEASHORE}</code>?</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "None of the other choices is correct",
      "E": "4"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>SHARK</code>, Phải nếu &gt; <code>SHARK</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>SHARK</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>SHARK</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>SHARK</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>SHARK</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>SHARK</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>SHE</code></td><td>Lớn hơn (<code>E &gt; A</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>... &lt; [SHARK] &lt; |SHE|</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>SELLS</code></td><td>Nhỏ hơn (<code>E &lt; H</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>SEA</code></td><td>Nhỏ hơn (<code>E &lt; H</code>)</td><td>So tường Trái <code>SELLS</code>: <code>SEA &lt; SELLS</code> (<code>A &lt; L</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n<tr><td>4</td><td><code>SHELLS</code></td><td>Lớn hơn (<code>E &gt; A</code>)</td><td>So tường Phải <code>SHE</code>: <code>SHELLS &gt; SHE</code> (<code>dài hơn</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n<tr><td>5</td><td><code>BY</code></td><td>Nhỏ hơn (<code>B &lt; S</code>)</td><td>So tường Trái <code>SELLS</code>: <code>BY &lt; SELLS</code> (<code>B &lt; S</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n<tr><td>6</td><td><code>THE</code></td><td>Lớn hơn (<code>T &gt; S</code>)</td><td>So tường Phải <code>SHE</code>: <code>THE &gt; SHE</code> (<code>T &gt; S</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n<tr><td>7</td><td><code>SEASHORE</code></td><td>Nhỏ hơn (<code>E &lt; H</code>)</td><td>So tường Trái <code>SELLS</code>: <code>SEASHORE &lt; SELLS</code> (<code>A &lt; L</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|SELLS| &lt; [SHARK] &lt; |SHE|</code></td><td><strong>2</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">BY   SEA   SEASHORE   |SELLS|     [SHARK]   |SHE|       SHELLS   THE\nBỏ   Bỏ    Bỏ         T.Trái(2)   MỐC       T.Phải(1)   Bỏ       Bỏ </pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>2</strong> lần lập/kéo tường \\(\\implies\\) <strong>Chọn B. 2</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cộng thêm 1 (chọn nhầm C: 3):</strong> <code>SHARK</code> chưa có trong cây nên khi rẽ phải khỏi <code>SELLS</code> gặp ô trống là dừng ngay ở 2 lần so sánh!</li>\n</ul>"
  },
  {
    "id": 144,
    "code": "[C11-EXP-02]",
    "codeNote": "Cùng khuôn với Câu 36, 91",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Chuyển biểu thức trung tố (<em>Infix</em>) sang hậu tố (<em>Postfix notation</em>).",
    "cheat": "Đẩy dấu ra SAU từng cặp ngoặc: <code>(1+2)</code> → <code>1 2 +</code>; nhân 4 → <code>1 2 + 4 *</code>; cộng 5 → <code>5 1 2 + 4 * +</code>; trừ 3 → <code>5 1 2 + 4 * + 3 -</code>! <strong>Cheat Lỏ:</strong> <em>\"Postfix: số giữ nguyên thứ tự từ trái sang phải (<code>5 1 2 4 3</code>), dấu đẩy ra sau ngoặc!\"</em>",
    "q": "<p><span class='kw'>Find</span> the post-fix notation for the expression</p>\n<div class=\"math-display\">\\[[5 + ((1 + 2) * 4)] - 3\\]</div>",
    "viQ": "<p><span class='kw'>Tìm</span> dạng ký pháp hậu tố (post-fix) cho biểu thức trên.</p>",
    "options": {
      "A": "<code>5 1 2 + 4 * + 3 -</code>",
      "B": "<code>- 3 + * 4 + 2 1 5</code>",
      "C": "<code>- + 5 * + 1 2 4 3</code>",
      "D": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc chuyển Infix \\(\\to\\) Postfix:</strong> Đẩy từng toán tử ra ngay phía sau hai toán hạng của nó theo thứ tự ưu tiên từ ngoặc trong ra ngoài.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((1 + 2) \\to\\) <code>1 2 +</code></li>\n<li>\\(((1 + 2) * 4) \\to\\) <code>1 2 + 4 *</code></li>\n<li>\\([5 + \\dots] \\to\\) <code>5 1 2 + 4 * +</code></li>\n<li>\\([\\dots] - 3 \\to\\) <strong><code>5 1 2 + 4 * + 3 -</code></strong> \\(\\implies\\) <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại 1 giây:</strong> Biểu thức <strong>Postfix</strong> luôn kết thúc bằng toán tử (dấu <code>-</code> ở cuối), còn B và C bắt đầu bằng dấu <code>-</code> (đó là Prefix!).</li>\n</ul>"
  },
  {
    "id": 145,
    "code": "[C4-PHI-01]",
    "codeNote": "Cùng khuôn với Câu 34",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đếm số nguyên dương nhỏ hơn \\(n\\) nguyên tố cùng nhau với \\(n\\) (Hàm Euler \\(\\varphi(n)\\)).",
    "cheat": "Phân tích \\(12 = 2^2 \\cdot 3\\) (bằng <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">FACT</kbd>): bấm <kbd class=\"casio-key\">12</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(1 - 1/2)</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(1 - 1/3)</kbd> <kbd class=\"casio-key\">=</kbd> <strong><code>4</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"φ(n) = n × ∏(1 − 1/p) với p là các ước nguyên tố phân biệt của n!\"</em>",
    "q": "<p>How many <span class='kw'>positive integers</span> less than 12 that are relatively <span class='kw'>prime</span> to 12?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw'>số nguyên dương</span> nhỏ hơn 12 và nguyên tố cùng nhau với 12?</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "5",
      "D": "6"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức Phi hàm Euler:</strong> Với \\(n = p_1^{k_1} p_2^{k_2} \\dots\\), ta có:\n  <div class=\"math-display\">\\[\\varphi(n) = n \\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right)\\dots\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(12 = 2^2 \\times 3 \\implies \\varphi(12) = 12 \\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right) = 12 \\times \\frac{1}{2} \\times \\frac{2}{3} = \\mathbf{4}\\) *(gồm <code>1, 5, 7, 11</code>)*.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm số <code>1</code> (chọn nhầm B: 3):</strong> Vì \\(\\gcd(1, 12) = 1\\) nên số <code>1</code> luôn nguyên tố cùng nhau với mọi số!</li>\n</ul>"
  },
  {
    "id": 146,
    "code": "[C3-PSE-01]",
    "codeNote": "Dạng mới — Đọc hiểu mã giả tìm vị trí cuối của Min",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đọc hiểu mã giả tìm phần tử nhỏ nhất và vị trí xuất hiện cuối cùng.",
    "cheat": "<code>for</code> tìm <code>d = min</code>; <code>while</code> cho <code>k</code> chạy ngược từ <code>n</code> lùi về gặp <code>a_k == d</code> thì dừng \\(\\implies\\) <strong>vị trí cuối cùng của số nhỏ nhất</strong>! <strong>Cheat Lỏ:</strong> <em>\"Thấy <code>if d > a_i</code> là tìm Min; thấy <code>k := n</code> chạy lùi <code>k - 1</code> là lấy <strong>last location</strong>!\"</em>",
    "q": "<p>What is the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>algorithm</span>?</p><pre class='code-box'>procedure tt(a_1, a_2, ..., a_n: integers)\n    d := a_1\n    for i := 1 to n do\n        if d > a_i then d := a_i\n    k := n\n    while (k >= 1) and (a_k > d)\n        k := k - 1\n    Print(k)</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Đầu ra</span> của <span class='kw' data-k='2'>thuật toán</span> sau là gì?</p><pre class='code-box'>procedure tt(a_1, a_2, ..., a_n: integers)\n    d := a_1\n    for i := 1 to n do\n        if d > a_i then d := a_i\n    k := n\n    while (k >= 1) and (a_k > d)\n        k := k - 1\n    Print(k)</pre>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "The first location of the smallest element in the list of integers",
      "C": "The smallest element in the list of integers",
      "D": "The last location of the smallest element in the list of integers"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Vị trí đầu tiên của phần tử nhỏ nhất trong danh sách số nguyên",
      "C": "Phần tử nhỏ nhất trong danh sách số nguyên",
      "D": "Vị trí cuối cùng của phần tử nhỏ nhất trong danh sách số nguyên"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Vòng lặp <code>for</code>:</strong> Khởi tạo <code>d := a_1</code>; mỗi khi <code>a_i &lt; d</code> thì cập nhật <code>d := a_i</code> \\(\\implies\\) sau vòng <code>for</code>, <code>d</code> chính là <strong>giá trị nhỏ nhất (Min)</strong> của dãy.</li>\n<li><strong>Vòng lặp <code>while</code>:</strong> Bắt đầu từ cuối dãy <code>k := n</code>, lùi dần <code>k := k - 1</code> chừng nào <code>a_k &gt; d</code>. Khi dừng, ta có <code>a_k = d</code> với <code>k</code> lớn nhất có thể.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử nhanh với dãy <code>[5, 2, 7, 2, 9]</code> (\\(n = 5\\)):</li>\n<li>Sau <code>for</code>: <code>d = 2</code>.</li>\n<li><code>while</code>: <code>k = 5</code> (<code>a_5 = 9 &gt; 2</code>) \\(\\to\\) <code>k = 4</code> (<code>a_4 = 2</code>, không lớn hơn 2 \\(\\to\\) dừng!).</li>\n<li><code>Print(4)</code>: đúng là <strong>vị trí cuối cùng của phần tử nhỏ nhất</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm B (first location):</strong> Nếu <code>k</code> chạy xuôi từ <code>1</code> đến <code>n</code> mới ra vị trí đầu tiên; ở đây <code>k := n</code> và <code>k := k - 1</code> nên phải là <strong>last location</strong>.</li>\n<li><strong>Bẫy nhầm C:</strong> Lệnh cuối là <code>Print(k)</code> (in chỉ số), không phải <code>Print(d)</code> (in giá trị).</li>\n</ul>"
  },
  {
    "id": 147,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 27, 47, 141",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix / Polish Notation</em>).",
    "cheat": "Quét từ <strong>phải sang trái</strong>! Chú ý <code>- 3 1</code> là phép <strong>trừ</strong> (<code>3 - 1 = 2</code>), không phải số âm! Bấm Casio: <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>22</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Đếm 5 dấu phép toán thì phải có 6 con số; <code>- 3 1</code> là phép trừ!\"</em>",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>prefix notation</span>: <code>+ ↑ - 3 1 2 * 3 + 1 5</code></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span>: <code>+ ↑ - 3 1 2 * 3 + 1 5</code></p>",
    "options": {
      "A": "35",
      "B": "22",
      "C": "20",
      "D": "None of the other choices is correct",
      "E": "-9"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Prefix:</strong> Đọc từ <strong>phải sang trái</strong>; mỗi toán tử hai ngôi lấy 2 toán hạng ngay bên phải nó theo thứ tự <em>(toán hạng thứ nhất) op (toán hạng thứ hai)</em>.</li>\n<li>Biểu thức có 5 toán tử (<code>+, ↑, -, *, +</code>) nên cần đúng 6 số (<code>3, 1, 2, 3, 1, 5</code>); do đó dấu <code>-</code> là <strong>phép trừ nhị phân</strong> <code>3 - 1</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bước 1 (ngoài cùng bên phải): <code>+ 1 5</code> \\(= 1 + 5 = 6\\).</li>\n<li>Bước 2: <code>* 3 6</code> \\(= 3 \\times 6 = 18\\).</li>\n<li>Bước 3: <code>- 3 1</code> \\(= 3 - 1 = 2\\).</li>\n<li>Bước 4: <code>↑ 2 2</code> \\(= 2^2 = 4\\).</li>\n<li>Bước 5: <code>+ 4 18</code> \\(= 4 + 18 = \\mathbf{22}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm <code>-3</code> là số âm:</strong> Trong đề in <code>-3 1</code> sát nhau nhưng nếu <code>-3</code> là số âm thì sẽ dư toán hạng ở cuối không ghép cặp được!</li>\n</ul>"
  },
  {
    "id": 148,
    "code": "[C1-QNT-01]",
    "codeNote": "Cùng khuôn với Câu 7, 158",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Predicates &amp; Quantifiers</em>)",
    "topic": "Kiểm tra chân trị của biểu thức lượng từ lồng nhau trên tập số nguyên \\(\\mathbb{Z}\\).",
    "cheat": "Cần <code>∀x∃y = F</code> (không phải mọi <code>x</code> đều tìm được <code>y</code>) VÀ <code>∃x∃y = T</code> (có ít nhất 1 cặp thỏa). Nhìn <code>(i) x² + y² = 5</code>: chọn <code>x=1, y=2</code> đúng (<code>∃x∃y=T</code>), chọn <code>x=10</code> vô nghiệm (<code>∀x∃y=F</code>)! <strong>Cheat Lỏ:</strong> <em>\"Phương trình <code>x² + y = c</code> luôn giải được <code>y = c - x²</code> nên <code>∀x∃y = T</code> (loại ii, iv); <code>x² + y² = -5</code> vô nghiệm (loại iii)!\"</em>",
    "q": "<p>Let \\(x, y\\) be <span class='kw' data-k='1'>integer numbers</span>. Choose the <span class='kw' data-k='2'>propositional function</span> \\(P(x, y)\\) such that \\(\\forall x\\exists y P(x, y) = F\\) and \\(\\exists x\\exists y P(x, y) = T\\).</p><p>(i) \\(P(x, y) = ''x^2 + y^2 = 5''\\)<br>(ii) \\(P(x, y) = ''x^2 + y = 5''\\)<br>(iii) \\(P(x, y) = ''x^2 + y^2 = -5''\\)<br>(iv) \\(P(x, y) = ''x^2 + y = -5''\\)</p>",
    "viQ": "<p>Cho \\(x, y\\) là các <span class='kw' data-k='1'>số nguyên</span>. Chọn <span class='kw' data-k='2'>hàm mệnh đề</span> \\(P(x, y)\\) sao cho \\(\\forall x\\exists y P(x, y) = F\\) và \\(\\exists x\\exists y P(x, y) = T\\).</p><p>(i) \\(P(x, y) = ''x^2 + y^2 = 5''\\)<br>(ii) \\(P(x, y) = ''x^2 + y = 5''\\)<br>(iii) \\(P(x, y) = ''x^2 + y^2 = -5''\\)<br>(iv) \\(P(x, y) = ''x^2 + y = -5''\\)</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists x\\exists y P(x,y) = T\\): Tồn tại ít nhất một cặp số nguyên \\((x,y)\\) làm mệnh đề đúng.</li>\n<li>\\(\\forall x\\exists y P(x,y) = F\\): Tồn tại ít nhất một \\(x \\in \\mathbb{Z}\\) mà không có \\(y \\in \\mathbb{Z}\\) nào thỏa mãn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Xét (i) \\(x^2 + y^2 = 5\\):</strong> Với \\(x=1, y=2\\) thì \\(1^2 + 2^2 = 5\\) (đúng \\(\\implies \\exists x\\exists y = T\\)). Nhưng với \\(x=10\\) thì \\(100 + y^2 = 5\\) vô nghiệm nguyên (\\(\\implies \\forall x\\exists y = F\\)). <strong>Thỏa cả hai!</strong></li>\n<li><strong>Xét (ii) &amp; (iv):</strong> Luôn chọn được \\(y = 5 - x^2 \\in \\mathbb{Z}\\) hoặc \\(y = -5 - x^2 \\in \\mathbb{Z}\\) với mọi \\(x\\) \\(\\implies \\forall x\\exists y = T\\) (loại).</li>\n<li><strong>Xét (iii):</strong> \\(x^2 + y^2 \\ge 0 &gt; -5\\) nên vô nghiệm \\(\\implies \\exists x\\exists y = F\\) (loại).</li>\n<li><strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc lướt:</strong> Đề hỏi cái nào có <code>∀x∃y = F</code> và <code>∃x∃y = T</code>, tức là <em>chỉ đúng cho một số x nhưng không đúng cho mọi x</em>.</li>\n</ul>"
  },
  {
    "id": 149,
    "code": "[C10-CUT-01]",
    "codeNote": "Dạng mới — Tìm đỉnh cắt (Cut Vertices) trên đồ thị",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm tất cả các đỉnh cắt (<em>cut vertices / articulation points</em>) của đồ thị.",
    "cheat": "Xóa thử từng đỉnh: đỉnh nào mà <strong>xóa đi làm đồ thị gãy thành từ 2 mảnh trở lên</strong> thì là đỉnh cắt! Nhìn hình: đỉnh lá <code>a, e, k</code> và đỉnh trong tam giác <code>h, g</code> xóa không gãy; các đỉnh cầu nối <code>b, c, d, f, i</code> xóa phát đứt ngay! <strong>Cheat Lỏ:</strong> <em>\"Đỉnh nào nằm trên đường độc đạo nối nhánh cụt (<code>b, d, i</code>) hoặc làm cầu nối giữa các cụm (<code>c, f</code>) đều là Cut Vertex!\"</em>",
    "q": "<p>Find all the <span class='kw' data-k='1'>cut vertices</span> of the <span class='kw' data-k='2'>given graph</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"200\" viewBox=\"0 0 340 200\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"50\" y1=\"40\" x2=\"110\" y2=\"40\"/>\n    <line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"100\"/>\n    <line x1=\"110\" y1=\"100\" x2=\"110\" y2=\"160\"/>\n    <line x1=\"50\" y1=\"160\" x2=\"110\" y2=\"160\"/>\n    <line x1=\"110\" y1=\"100\" x2=\"170\" y2=\"100\"/>\n    <line x1=\"170\" y1=\"100\" x2=\"170\" y2=\"40\"/>\n    <line x1=\"170\" y1=\"40\" x2=\"290\" y2=\"100\"/>\n    <line x1=\"170\" y1=\"100\" x2=\"290\" y2=\"100\"/>\n    <line x1=\"170\" y1=\"100\" x2=\"170\" y2=\"160\"/>\n    <line x1=\"170\" y1=\"160\" x2=\"290\" y2=\"160\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"50\" cy=\"40\" r=\"4\"/><circle cx=\"110\" cy=\"40\" r=\"4\"/>\n    <circle cx=\"110\" cy=\"100\" r=\"4\"/><circle cx=\"110\" cy=\"160\" r=\"4\"/>\n    <circle cx=\"50\" cy=\"160\" r=\"4\"/><circle cx=\"170\" cy=\"40\" r=\"4\"/>\n    <circle cx=\"170\" cy=\"100\" r=\"4\"/><circle cx=\"290\" cy=\"100\" r=\"4\"/>\n    <circle cx=\"170\" cy=\"160\" r=\"4\"/><circle cx=\"290\" cy=\"160\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\" font-weight=\"bold\">\n    <text x=\"42\" y=\"28\">a</text><text x=\"104\" y=\"28\">b</text>\n    <text x=\"93\" y=\"105\">c</text><text x=\"108\" y=\"182\">d</text>\n    <text x=\"42\" y=\"182\">e</text><text x=\"164\" y=\"28\">h</text>\n    <text x=\"150\" y=\"120\">f</text><text x=\"296\" y=\"114\">g</text>\n    <text x=\"165\" y=\"182\">i</text><text x=\"294\" y=\"182\">k</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm tất cả các <span class='kw' data-k='1'>đỉnh cắt (đỉnh khớp)</span> của <span class='kw' data-k='2'>đồ thị đã cho</span>.</p>",
    "options": {
      "A": "b, c, d, f, i",
      "B": "b, c, d, f",
      "C": "b, c, f",
      "D": "b, c, d, f, i, e, k"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa đỉnh cắt (<em>cut vertex</em>):</strong> Là đỉnh mà khi xóa nó cùng các cạnh liên thuộc sẽ làm <strong>tăng số thành phần liên thông</strong> của đồ thị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong><code>b</code>:</strong> Xóa <code>b</code> \\(\\implies\\) cô lập <code>a</code> (cut vertex).</li>\n<li><strong><code>c</code>:</strong> Xóa <code>c</code> \\(\\implies\\) tách nhánh <code>{a,b}</code>, <code>{d,e}</code>, <code>{f,g,h,i,k}</code> (cut vertex).</li>\n<li><strong><code>d</code>:</strong> Xóa <code>d</code> \\(\\implies\\) cô lập <code>e</code> (cut vertex).</li>\n<li><strong><code>f</code>:</strong> Xóa <code>f</code> \\(\\implies\\) tách cụm trái, tam giác <code>{h,g}</code>, và nhánh <code>{i,k}</code> (cut vertex).</li>\n<li><strong><code>i</code>:</strong> Xóa <code>i</code> \\(\\implies\\) cô lập <code>k</code> (cut vertex).</li>\n<li>Còn <code>a, e, k</code> (bậc 1) và <code>h, g</code> (nằm trên tam giác <code>f-h-g</code>) xóa đi đồ thị vẫn liên thông.</li>\n<li>Vậy tập đỉnh cắt là <code>b, c, d, f, i</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm B (thiếu <code>i</code>):</strong> Đỉnh <code>i</code> nối với lá <code>k</code> nên xóa <code>i</code> sẽ làm <code>k</code> bị cô lập!</li>\n<li><strong>Bẫy chọn nhầm D (thêm <code>e, k</code>):</strong> Đỉnh bậc 1 (đỉnh treo) không bao giờ là đỉnh cắt của đồ thị từ 3 đỉnh trở lên.</li>\n</ul>"
  },
  {
    "id": 150,
    "code": "[C4-BAS-01]",
    "codeNote": "Cùng khuôn với Câu 46, 51, 87",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory &amp; Bases</em>)",
    "topic": "Chuyển đổi số từ hệ nhị phân (cơ số 2) sang hệ thập phân (cơ số 10).",
    "cheat": "Gán lũy thừa của 2 từ phải sang trái: <code>32 + 0 + 8 + 0 + 2 + 1 = 43</code>! Bấm Casio: <kbd class=\"casio-key\">MENU</kbd> <kbd class=\"casio-key\">3</kbd> (BASE-N) <kbd class=\"casio-key\">log</kbd> (BIN) nhập <code>101011</code> <kbd class=\"casio-key\">=</kbd> rồi bấm <kbd class=\"casio-key\">x²</kbd> (DEC) ra ngay <strong><code>43</code></strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>decimal expansion</span> of the <span class='kw' data-k='2'>binary number</span> <code>101011</code>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu diễn thập phân</span> của <span class='kw' data-k='2'>số nhị phân</span> <code>101011</code>.</p>",
    "options": {
      "A": "53",
      "B": "49",
      "C": "47",
      "D": "43",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức đổi cơ số 2 sang 10:</strong> \\((b_k b_{k-1} \\dots b_1 b_0)_2 = \\sum_{i=0}^{k} b_i \\cdot 2^i\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(101011_2 = 1\\cdot 2^5 + 0\\cdot 2^4 + 1\\cdot 2^3 + 0\\cdot 2^2 + 1\\cdot 2^1 + 1\\cdot 2^0\\)</li>\n<li>\\(= 32 + 0 + 8 + 0 + 2 + 1 = \\mathbf{43}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm vị trí bit (<code>2^6</code> thay vì <code>2^5</code>):</strong> Xâu có 6 chữ số thì bit đầu tiên bên trái ứng với \\(2^{6-1} = 2^5 = 32\\)!</li>\n</ul>"
  },
  {
    "id": 151,
    "code": "[C11-TER-01]",
    "codeNote": "Cùng khuôn với Câu 11, 21",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số tổ tiên (<em>ancestors</em>) của một đỉnh trên cây có gốc.",
    "cheat": "Tổ tiên của <code>e</code> = đi ngược từ <code>e</code> lên tới gốc <code>a</code> (<strong>không tính chính nó</strong>): chỉ qua <code>b</code> và <code>a</code> \\(\\implies\\) <strong>2</strong> tổ tiên! <strong>Cheat Lỏ:</strong> <em>\"Số tổ tiên của một đỉnh = Độ sâu (level) của đỉnh đó = 2!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>ancestors</span> of the <span class='kw' data-k='2'>vertex</span> \\(e\\)?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"200\" viewBox=\"0 0 340 200\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"170\" y1=\"30\" x2=\"85\" y2=\"75\"/>\n    <line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"75\"/>\n    <line x1=\"170\" y1=\"30\" x2=\"255\" y2=\"75\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"55\" y2=\"125\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"90\" y2=\"125\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"120\" y2=\"125\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"30\" y2=\"175\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"60\" y2=\"175\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"90\" y2=\"175\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"220\" y2=\"125\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"260\" y2=\"125\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"300\" y2=\"125\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"170\" cy=\"30\" r=\"4\"/><circle cx=\"85\" cy=\"75\" r=\"4\"/>\n    <circle cx=\"170\" cy=\"75\" r=\"4\"/><circle cx=\"255\" cy=\"75\" r=\"4\"/>\n    <circle cx=\"55\" cy=\"125\" r=\"4\"/><circle cx=\"90\" cy=\"125\" r=\"4\"/>\n    <circle cx=\"120\" cy=\"125\" r=\"4\"/><circle cx=\"30\" cy=\"175\" r=\"4\"/>\n    <circle cx=\"60\" cy=\"175\" r=\"4\"/><circle cx=\"90\" cy=\"175\" r=\"4\"/>\n    <circle cx=\"220\" cy=\"125\" r=\"4\"/><circle cx=\"260\" cy=\"125\" r=\"4\"/>\n    <circle cx=\"300\" cy=\"125\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"166\" y=\"18\">a</text><text x=\"72\" y=\"72\">b</text>\n    <text x=\"155\" y=\"74\">d</text><text x=\"262\" y=\"72\">c</text>\n    <text x=\"38\" y=\"125\">e</text><text x=\"95\" y=\"128\">h</text>\n    <text x=\"126\" y=\"130\">g</text><text x=\"16\" y=\"178\">i</text>\n    <text x=\"45\" y=\"178\">n</text><text x=\"75\" y=\"178\">k</text>\n    <text x=\"206\" y=\"130\">f</text><text x=\"247\" y=\"130\">l</text>\n    <text x=\"306\" y=\"128\">m</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đỉnh \\(e\\) có bao nhiêu <span class='kw' data-k='1'>tổ tiên</span> (của <span class='kw' data-k='2'>đỉnh</span> \\(e\\))?</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "1",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa tổ tiên (<em>Ancestors</em>):</strong> Tổ tiên của một đỉnh \\(v\\) khác gốc là các đỉnh nằm trên đường đi từ gốc tới \\(v\\), <strong>bao gồm gốc và loại trừ chính \\(v\\)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đường đi từ gốc <code>a</code> tới <code>e</code> là: <code>a → b → e</code>.</li>\n<li>Loại trừ chính <code>e</code>, tập tổ tiên của <code>e</code> là <code>{a, b}</code> \\(\\implies\\) có <strong>2</strong> tổ tiên.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính luôn chính đỉnh <code>e</code> (chọn nhầm B: 3):</strong> Theo giáo trình Rosen (MAD101), tổ tiên của <code>v</code> <em>không</em> tính chính <code>v</code>.</li>\n</ul>"
  },
  {
    "id": 152,
    "code": "[C3-BIG-01]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Ước lượng Big-O tốt nhất cho tổ hợp hàm.",
    "cheat": "Thay nhanh: \\(f(n)=\\log n\\), \\(g(n)=1\\) (hằng số), \\(h(n)=n\\) \\(\\implies (\\log n)^1 + \\frac{n}{1} = \\log n + n\\). Số hạng \\(n\\) to hơn \\(\\log n\\) nên đáp án là <strong><code>O(n)</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Thấy <code>g(n)=O(1)</code> coi như bằng 1; lấy bậc lớn nhất giữa <code>log n</code> và <code>n</code> là <code>O(n)</code>!\"</em>",
    "q": "<p>Suppose that \\(f(n)\\) is \\(O(\\log n)\\), \\(g(n)\\) is \\(O(1)\\) and \\(h(n)\\) is \\(O(n)\\). Find the <span class='kw' data-k='1'>best big-O estimate</span> of \\[f(n)^{g(n)} + \\frac{h(n)}{g(n)}\\]</p><p>(i) \\(O(\\log n)\\)<br>(ii) \\(O(n)\\)<br>(iii) \\(O(n \\log n)\\)<br>(iv) \\(O(n^2)\\)<br>(v) \\(O(n^2 \\log n)\\)</p>",
    "viQ": "<p>Giả sử \\(f(n)\\) là \\(O(\\log n)\\), \\(g(n)\\) là \\(O(1)\\) và \\(h(n)\\) là \\(O(n)\\). Tìm <span class='kw' data-k='1'>ước lượng Big-O tốt nhất</span> của \\[f(n)^{g(n)} + \\frac{h(n)}{g(n)}\\]</p><p>(i) \\(O(\\log n)\\)<br>(ii) \\(O(n)\\)<br>(iii) \\(O(n \\log n)\\)<br>(iv) \\(O(n^2)\\)<br>(v) \\(O(n^2 \\log n)\\)</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(v)",
      "D": "(ii)",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc tổng Big-O:</strong> Nếu \\(A(n) = O(u(n))\\) và \\(B(n) = O(v(n))\\) thì \\(A(n) + B(n) = O(\\max(|u(n)|, |v(n)|))\\).</li>\n<li>Với \\(g(n)\\) là hằng số \\(c\\) (\\(O(1)\\)): \\((\\log n)^c\\) tăng chậm hơn mọi lũy thừa dương của \\(n\\), đặc biệt chậm hơn \\(n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(n)^{g(n)} = O((\\log n)^c)\\), luôn bị chặn bởi \\(O(n)\\).</li>\n<li>\\(\\frac{h(n)}{g(n)} = O(n)\\).</li>\n<li>Vậy tổng là \\(O(n)\\), ứng với mục <strong>(ii)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) <code>O(n log n)</code>:</strong> Phép <em>cộng</em> lấy bậc lớn nhất, không phải phép nhân!</li>\n</ul>"
  },
  {
    "id": 153,
    "code": "[C10-SUB-01]",
    "codeNote": "Dạng mới — Đếm số đồ thị con có k đỉnh của đồ thị đầy đủ Kn",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đồ thị con (<em>subgraphs</em>) có đúng \\(k\\) đỉnh của \\(K_n\\).",
    "cheat": "Chọn 2 đỉnh trong 3 đỉnh có \\(C_3^2 = 3\\) cách; giữa 2 đỉnh đó có 1 cạnh (hoặc vẽ cạnh đó hoặc bỏ trống = 2 cách) \\(\\implies 3 \\times 2 = \\mathbf{6}\\)! <strong>Cheat Lỏ:</strong> <em>\"Số đồ thị con <code>k</code> đỉnh của <code>K_n</code> = <code>C(n, k) × 2^(C(k, 2))</code> = <code>3 × 2 = 6</code>!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>subgraphs</span> with <span class='kw' data-k='2'>exactly 2 vertices</span> in the <span class='kw' data-k='3'>complete graph</span> \\(K_n\\) with \\(n = 3\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đồ thị con</span> có <span class='kw' data-k='2'>đúng 2 đỉnh</span> trong <span class='kw' data-k='3'>đồ thị đầy đủ</span> \\(K_n\\) với \\(n = 3\\)?</p>",
    "options": {
      "A": "6",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức tổng quát:</strong> Số đồ thị con (không bắt buộc cảm sinh) có đúng \\(k\\) đỉnh của \\(K_n\\) là:\n  <div class=\"math-display\">\\[\\binom{n}{k} \\cdot 2^{\\binom{k}{2}}\\]</div>\n</li>\n<li>Vì chọn \\(k\\) đỉnh có \\(\\binom{n}{k}\\) cách, và với mỗi cặp trong \\(k\\) đỉnh đó ta có 2 lựa chọn (lấy hoặc không lấy cạnh nối).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 3, k = 2\\):</li>\n<li>Chọn 2 đỉnh từ 3 đỉnh: \\(\\binom{3}{2} = 3\\) cách.</li>\n<li>Số cạnh tối đa giữa 2 đỉnh là \\(\\binom{2}{2} = 1 \\implies\\) có \\(2^1 = 2\\) cách chọn cạnh.</li>\n<li>Tổng số đồ thị con: \\(3 \\times 2 = \\mathbf{6}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trường hợp không có cạnh (chọn nhầm B: 3):</strong> Đề hỏi <em>subgraphs</em> (đồ thị con nói chung), không phải <em>induced subgraphs</em> (đồ thị con cảm sinh), nên đồ thị 2 đỉnh rời nhau vẫn được tính!</li>\n</ul>"
  },
  {
    "id": 154,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 54, 117",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Phân biệt chu trình Euler và chu trình Hamilton trên đồ thị chuẩn (\\(K_n, Q_n, C_n\\)).",
    "cheat": "Chu trình Euler cần <strong>mọi đỉnh bậc chẵn</strong>! Nhìn nhanh 4 hình: <code>K_4</code> mỗi đỉnh bậc <strong>3 (lẻ)</strong> \\(\\implies\\) không có Euler, nhưng vẫn có Hamilton \\(\\implies\\) <strong>(i)</strong>! <strong>Cheat Lỏ:</strong> <em>\"<code>K_n</code> bậc là <code>n-1</code>; <code>K_4</code> bậc 3 lẻ nên tạch Euler!\"</em>",
    "q": "<p>Which <span class='kw' data-k='1'>graph</span> has <span class='kw' data-k='2'>Hamilton circuits</span> but <span class='kw' data-k='3'>no Euler circuits</span>?</p><p>(i) \\(K_4\\) &nbsp; (ii) \\(Q_4\\) &nbsp; (iii) \\(C_4\\) &nbsp; (iv) \\(K_3\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Đồ thị</span> nào có <span class='kw' data-k='2'>chu trình Hamilton</span> nhưng <span class='kw' data-k='3'>không có chu trình Euler</span>?</p><p>(i) \\(K_4\\) &nbsp; (ii) \\(Q_4\\) &nbsp; (iii) \\(C_4\\) &nbsp; (iv) \\(K_3\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Chu trình Euler:</strong> Tồn tại khi và chỉ khi đồ thị liên thông và <strong>mọi đỉnh đều có bậc chẵn</strong>.</li>\n<li><strong>Chu trình Hamilton:</strong> Đều tồn tại với \\(K_n\\; (n \\ge 3)\\), \\(Q_n\\; (n \\ge 2)\\), và \\(C_n\\; (n \\ge 3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) \\(K_4\\):</strong> Có 4 đỉnh, mỗi đỉnh bậc \\(4 - 1 = 3\\) (<strong>lẻ</strong>) \\(\\implies\\) <strong>không có chu trình Euler</strong>, nhưng có chu trình Hamilton.</li>\n<li><strong>(ii) \\(Q_4\\):</strong> Mỗi đỉnh bậc 4 (chẵn) \\(\\implies\\) có cả hai.</li>\n<li><strong>(iii) \\(C_4\\):</strong> Mỗi đỉnh bậc 2 (chẵn) \\(\\implies\\) có cả hai.</li>\n<li><strong>(iv) \\(K_3\\):</strong> Mỗi đỉnh bậc 2 (chẵn) \\(\\implies\\) có cả hai.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm <code>Q_4</code>:</strong> Đồ thị siêu lập phương \\(Q_n\\) có mỗi đỉnh bậc \\(n\\), nên \\(Q_4\\) bậc 4 (chẵn, có Euler), chỉ \\(Q_n\\) với \\(n\\) lẻ như \\(Q_3\\) mới không có Euler.</li>\n</ul>"
  },
  {
    "id": 155,
    "code": "[C10-ISO-01]",
    "codeNote": "Cùng khuôn với Câu 13, 38, 127",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị (<em>Graph Isomorphism</em>) qua tính chất bất biến (cạnh cắt).",
    "cheat": "Nhìn đồ thị trên/trái: gồm 2 hình vuông lồng nhau nối bởi đúng <strong>1 cạnh thẳng đứng bên trái</strong> nối 2 đỉnh bậc 3 \\(\\implies\\) cắt cạnh đó là gãy làm 2 mảnh (<strong>cut edge</strong>)! Đồ thị dưới/phải không có cạnh cắt nào \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>isomorphic</span>? If not, what is the <span class='kw' data-k='3'>reason</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"200\" height=\"170\" viewBox=\"0 0 200 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <!-- Square 1: 75,20 -> 180,62 -> 135,152 -> 30,112 -->\n    <polygon points=\"75,20 180,62 135,152 30,112\"/>\n    <!-- Square 2: 135,20 -> 180,112 -> 75,152 -> 30,62 -->\n    <polygon points=\"135,20 180,112 75,152 30,62\"/>\n    <!-- Cut edge connecting the two degree-3 vertices on left -->\n    <line x1=\"30\" y1=\"62\" x2=\"30\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.4\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"75\" cy=\"20\" r=\"3.5\"/><circle cx=\"135\" cy=\"20\" r=\"3.5\"/>\n    <circle cx=\"180\" cy=\"62\" r=\"3.5\"/><circle cx=\"180\" cy=\"112\" r=\"3.5\"/>\n    <circle cx=\"135\" cy=\"152\" r=\"3.5\"/><circle cx=\"75\" cy=\"152\" r=\"3.5\"/>\n    <circle cx=\"30\" cy=\"112\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"30\" cy=\"62\" r=\"3.5\" fill=\"#dc2626\"/>\n  </g>\n</svg>\n<svg width=\"200\" height=\"170\" viewBox=\"0 0 200 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <!-- Two intersecting triangles/cycles forming 8-vertex star -->\n    <polygon points=\"25,52 175,52 70,152 70,20 175,120 25,120 130,20 130,152\"/>\n    <line x1=\"70\" y1=\"20\" x2=\"25\" y2=\"52\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"70\" cy=\"20\" r=\"3.5\"/><circle cx=\"130\" cy=\"20\" r=\"3.5\"/>\n    <circle cx=\"25\" cy=\"52\" r=\"3.5\"/><circle cx=\"175\" cy=\"52\" r=\"3.5\"/>\n    <circle cx=\"25\" cy=\"120\" r=\"3.5\"/><circle cx=\"175\" cy=\"120\" r=\"3.5\"/>\n    <circle cx=\"70\" cy=\"152\" r=\"3.5\"/><circle cx=\"130\" cy=\"152\" r=\"3.5\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị</span> này có <span class='kw' data-k='2'>đẳng cấu</span> không? Nếu không, <span class='kw' data-k='3'>lý do</span> là gì?</p>",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "B": "No, they are not isomorphic because the graph on the left is not connected, and the graph on the right is connected",
      "C": "Yes, they are isomorphic",
      "D": "None of the other choices is correct",
      "E": "No, they are not isomorphic because the edge connecting the two vertices of degree 3 in the graph on the left is a cut edge, and the graph on the right does not have that property"
    },
    "viOptions": {
      "A": "Không đẳng cấu vì chúng không có cùng số chu trình đơn độ dài 3",
      "B": "Không đẳng cấu vì đồ thị bên trái không liên thông, còn đồ thị bên phải liên thông",
      "C": "Có, chúng đẳng cấu",
      "D": "Không có lựa chọn nào đúng",
      "E": "Không đẳng cấu vì cạnh nối hai đỉnh bậc 3 ở đồ thị bên trái là một cạnh cắt (cut edge), còn đồ thị bên phải không có tính chất đó"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc nhìn hình:</strong> Dây cắt nhau <strong>KHÔNG có chấm tròn</strong> thì <strong>KHÔNG dính nhau</strong>. Hai đồ thị đẳng cấu phải giống nhau mọi đặc điểm (kể cả việc có hay không có <strong>cạnh cắt — cut edge</strong>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Hình trái:</strong> Gồm 2 hình vuông chồng nhau (chỗ cắt giữa không có chấm nên không dính nhau), chỉ nối bởi <strong>đúng 1 sợi dây</strong> ở mép trái (nối 2 đỉnh bậc 3) → cắt sợi dây đó là gãy làm 2 mảnh rời ⇒ <strong>có cạnh cắt (cut edge)</strong>.</li>\n<li><strong>Hình phải:</strong> Mọi đỉnh nằm trên vòng khép kín 8 đỉnh, cắt sợi dây nối 2 đỉnh bậc 3 vẫn liền 1 khối ⇒ <strong>không có cạnh cắt</strong>.</li>\n<li><strong>Chốt đáp án:</strong> Một bên có <code>cut edge</code> nối 2 đỉnh bậc 3, một bên không có ⇒ <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn B:</strong> Đồ thị bên trái vẫn liên thông (vì có cạnh nối 2 hình vuông ở mép trái!).</li>\n</ul>"
  },
  {
    "id": 156,
    "code": "[C11-BST-01]",
    "codeNote": "Cùng khuôn với Câu 94, 111, 143",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Dựng cây tìm kiếm nhị phân (BST) và đếm số phép so sánh để tìm một từ.",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[lazy]</strong> lên trục ngang rồi quét từng từ trong câu <code>'The quick brown fox jumps over the lazy dog'</code>:<br>1. <code>The</code> (t &gt; l) → Tường Phải = <code>The</code> (<strong>1</strong>)<br>2. <code>quick</code> (l &lt; q &lt; t) → Tường Phải = <code>quick</code> (<strong>2</strong>)<br>3. <code>brown</code> (b &lt; l) → Tường Trái = <code>brown</code> (<strong>3</strong>)<br>4. <code>fox</code> (b &lt; f &lt; l) → Tường Trái = <code>fox</code> (<strong>4</strong>)<br>5. <code>jumps</code> (f &lt; j &lt; l) → Tường Trái = <code>jumps</code> (<strong>5</strong>)<br>6. <code>over</code> (l &lt; o &lt; q) → Tường Phải = <code>over</code> (<strong>6</strong>)<br>7. <code>the</code> (&gt; over) → ngoài phải → Bỏ; <code>lazy</code> → khớp mốc! (<strong>7</strong>)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Draw a <span class='kw' data-k='1'>binary search tree</span> for the sentence <code>'The quick brown fox jumps over the lazy dog'</code>. How many <span class='kw' data-k='2'>comparisons</span> are needed to <span class='kw' data-k='3'>locate</span> the word <code>'lazy'</code>?</p>",
    "viQ": "<p>Vẽ <span class='kw' data-k='1'>cây tìm kiếm nhị phân</span> cho câu <code>'The quick brown fox jumps over the lazy dog'</code>. Cần bao nhiêu <span class='kw' data-k='2'>phép so sánh</span> để <span class='kw' data-k='3'>tìm</span> từ <code>'lazy'</code>?</p>",
    "options": {
      "A": "7",
      "B": "6",
      "C": "8",
      "D": "5",
      "E": "4"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>lazy</code>, Phải nếu &gt; <code>lazy</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>lazy</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>lazy</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>lazy</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>lazy</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>lazy</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>The</code></td><td>Lớn hơn (<code>T &gt; L</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>... &lt; [lazy] &lt; |The|</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>quick</code></td><td>Lớn hơn (<code>Q &gt; L</code>)</td><td>So tường Phải <code>The</code>: <code>quick &lt; The</code> (<code>Q &lt; T</code>)</td><td><strong>Kéo tường Phải</strong></td><td><code>... &lt; [lazy] &lt; |quick|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>brown</code></td><td>Nhỏ hơn (<code>B &lt; L</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|brown| &lt; [lazy] &lt; |quick|</code></td><td><strong>3</strong></td></tr>\n<tr><td>4</td><td><code>fox</code></td><td>Nhỏ hơn (<code>F &lt; L</code>)</td><td>So tường Trái <code>brown</code>: <code>fox &gt; brown</code> (<code>F &gt; B</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|fox| &lt; [lazy] &lt; |quick|</code></td><td><strong>4</strong></td></tr>\n<tr><td>5</td><td><code>jumps</code></td><td>Nhỏ hơn (<code>J &lt; L</code>)</td><td>So tường Trái <code>fox</code>: <code>jumps &gt; fox</code> (<code>J &gt; F</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|jumps| &lt; [lazy] &lt; |quick|</code></td><td><strong>5</strong></td></tr>\n<tr><td>6</td><td><code>over</code></td><td>Lớn hơn (<code>O &gt; L</code>)</td><td>So tường Phải <code>quick</code>: <code>over &lt; quick</code> (<code>O &lt; Q</code>)</td><td><strong>Kéo tường Phải</strong></td><td><code>|jumps| &lt; [lazy] &lt; |over|</code></td><td><strong>6</strong></td></tr>\n<tr><td>7</td><td><code>the</code></td><td>Lớn hơn (<code>T &gt; L</code>)</td><td>So tường Phải <code>over</code>: <code>the &gt; over</code> (<code>T &gt; O</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|jumps| &lt; [lazy] &lt; |over|</code></td><td><strong>6</strong></td></tr>\n<tr><td>8</td><td><code>lazy</code></td><td><strong>Trùng khớp</strong> (<code>lazy == lazy</code>)</td><td>Nằm trong khung <code>|jumps| &lt; [lazy] &lt; |over|</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|jumps| &lt; [lazy] &lt; |over|</code></td><td><strong>7</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">brown     dog       fox     ──▶ |jumps|     [lazy]   |over|    ◀── quick   ◀── The    \nTrái(3)   ChưaXét   Trái(4)     T.Trái(5)   MỐC(7)   T.Phải(6)     Phải(2)     Phải(1)</pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>7</strong> lần lập/kéo tường (tính cả lần khớp mốc) \\(\\implies\\) <strong>Chọn A. 7</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm số cạnh (chọn nhầm B: 6):</strong> Khi tìm kiếm, ở mỗi đỉnh (kể cả gốc và đích <code>lazy</code>) đều phải so sánh với khóa tại đỉnh đó, nên số phép so sánh = số cạnh + 1 = <strong>7</strong>!</li>\n</ul>"
  },
  {
    "id": 157,
    "code": "[C11-TRE-01]",
    "codeNote": "Cùng khuôn với Câu 16",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Nhận diện đồ thị nào là cây (<em>Tree</em>).",
    "cheat": "Cây = <strong>Đồ thị đơn + Liên thông + Không chu trình</strong>! Hình (i) có tam giác (chu trình); hình (ii) bị rời 1 cạnh ở góc phải (không liên thông); hình (iii) có cạnh song song cong ở trên (chu trình độ dài 2) \\(\\implies\\) <strong>KHÔNG hình nào là cây</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>graphs</span> are <span class='kw' data-k='2'>trees</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"135\" height=\"135\" viewBox=\"0 0 135 135\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"60\" y1=\"20\" x2=\"110\" y2=\"20\"/>\n    <line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"55\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"110\" y2=\"55\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"20\" y2=\"100\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"60\" y2=\"100\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"110\" y2=\"100\"/>\n    <line x1=\"60\" y1=\"100\" x2=\"110\" y2=\"100\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"60\" cy=\"20\" r=\"3\"/><circle cx=\"110\" cy=\"20\" r=\"3\"/>\n    <circle cx=\"60\" cy=\"55\" r=\"3\"/><circle cx=\"110\" cy=\"55\" r=\"3\"/>\n    <circle cx=\"20\" cy=\"100\" r=\"3\"/><circle cx=\"60\" cy=\"100\" r=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"3\"/>\n  </g>\n  <text x=\"60\" y=\"124\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(i)</text>\n</svg>\n<svg width=\"135\" height=\"135\" viewBox=\"0 0 135 135\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"50\" y1=\"20\" x2=\"95\" y2=\"20\"/>\n    <line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"55\"/>\n    <line x1=\"50\" y1=\"55\" x2=\"95\" y2=\"55\"/>\n    <line x1=\"50\" y1=\"55\" x2=\"18\" y2=\"100\"/>\n    <line x1=\"50\" y1=\"55\" x2=\"50\" y2=\"100\"/>\n    <line x1=\"88\" y1=\"95\" x2=\"122\" y2=\"95\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"50\" cy=\"20\" r=\"3\"/><circle cx=\"95\" cy=\"20\" r=\"3\"/>\n    <circle cx=\"50\" cy=\"55\" r=\"3\"/><circle cx=\"95\" cy=\"55\" r=\"3\"/>\n    <circle cx=\"18\" cy=\"100\" r=\"3\"/><circle cx=\"50\" cy=\"100\" r=\"3\"/>\n    <circle cx=\"88\" cy=\"95\" r=\"3\"/><circle cx=\"122\" cy=\"95\" r=\"3\"/>\n  </g>\n  <text x=\"67\" y=\"124\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(ii)</text>\n</svg>\n<svg width=\"135\" height=\"135\" viewBox=\"0 0 135 135\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"60\" y1=\"20\" x2=\"110\" y2=\"20\"/>\n    <path d=\"M 60 20 Q 85 38 110 20\"/>\n    <line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"55\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"110\" y2=\"55\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"20\" y2=\"100\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"60\" y2=\"100\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"110\" y2=\"100\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"60\" cy=\"20\" r=\"3\"/><circle cx=\"110\" cy=\"20\" r=\"3\"/>\n    <circle cx=\"60\" cy=\"55\" r=\"3\"/><circle cx=\"110\" cy=\"55\" r=\"3\"/>\n    <circle cx=\"20\" cy=\"100\" r=\"3\"/><circle cx=\"60\" cy=\"100\" r=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"3\"/>\n  </g>\n  <text x=\"67\" y=\"124\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(iii)</text>\n</svg>\n</div>",
    "viQ": "<p>Những <span class='kw' data-k='1'>đồ thị</span> nào sau đây là <span class='kw' data-k='2'>cây</span>?</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "All of (i), (ii) and (iii)",
      "D": "None of the other choices is correct",
      "E": "(i)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa Cây (<em>Tree</em>):</strong> Là đồ thị <strong>vô hướng, đơn (không có cạnh song song/khuyên), liên thông và không chứa chu trình</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Có chu trình tam giác ở đáy dưới bên phải \\(\\implies\\) không phải cây.</li>\n<li><strong>(ii):</strong> Bị tách làm 2 thành phần liên thông (rừng, không liên thông) \\(\\implies\\) không phải cây.</li>\n<li><strong>(iii):</strong> Có cặp cạnh song song (cạnh cong) ở hàng trên cùng \\(\\implies\\) không phải đồ thị đơn (có chu trình độ dài 2) \\(\\implies\\) không phải cây.</li>\n<li>Vậy không có đồ thị nào là cây. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn lướt (iii):</strong> Cạnh cong mảnh ở trên cùng rất dễ bị bỏ qua — đó chính là cạnh bội tạo thành chu trình!</li>\n</ul>"
  },
  {
    "id": 158,
    "code": "[C1-QNT-01]",
    "codeNote": "Cùng khuôn với Câu 7, 148",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Predicates &amp; Quantifiers</em>)",
    "topic": "Kiểm tra chân trị của các mệnh đề lượng từ trên tập hữu hạn.",
    "cheat": "Tập <code>{2, 4, 6, 7, 9}</code>: số <code>2</code> cộng với số nào trong tập cũng ra <code>4, 6, 8, 9, 11</code> (không số nào chia hết cho 5!) \\(\\implies\\) <code>∀x∃y</code> <strong>SAI</strong>! Nhưng <code>4 + 6 = 10</code> chia hết cho 5 \\(\\implies\\) chỉ có <strong><code>(iv) ∃x∃y</code> ĐÚNG</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(P(x, y) =\\) \"\\(x + y\\) is <span class='kw' data-k='1'>divisible by 5</span>\" on the set \\(\\{2, 4, 6, 7, 9\\}\\). Which <span class='kw' data-k='2'>propositions</span> are <span class='kw' data-k='3'>TRUE</span>?</p><p>(i) \\(\\forall x \\forall y P(x, y)\\)<br>(ii) \\(\\exists x \\forall y P(x, y)\\)<br>(iii) \\(\\forall x \\exists y P(x, y)\\)<br>(iv) \\(\\exists x \\exists y P(x, y)\\)</p>",
    "viQ": "<p>Cho \\(P(x, y) =\\) \"\\(x + y\\) <span class='kw' data-k='1'>chia hết cho 5</span>\" trên tập \\(\\{2, 4, 6, 7, 9\\}\\). Những <span class='kw' data-k='2'>mệnh đề</span> nào <span class='kw' data-k='3'>ĐÚNG</span>?</p><p>(i) \\(\\forall x \\forall y P(x, y)\\)<br>(ii) \\(\\exists x \\forall y P(x, y)\\)<br>(iii) \\(\\forall x \\exists y P(x, y)\\)<br>(iv) \\(\\exists x \\exists y P(x, y)\\)</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "None of the other choices is correct",
      "E": "(ii)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x \\exists y P(x,y)\\) đúng khi <em>mọi</em> \\(x\\) trong tập đều tìm được ít nhất 1 bạn cặp \\(y\\) để \\(5 \\mid (x+y)\\).</li>\n<li>\\(\\exists x \\exists y P(x,y)\\) đúng khi <em>chỉ cần có 1 cặp</em> \\((x,y)\\) thỏa mãn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(x = 2\\): \\(2+2=4, 2+4=6, 2+6=8, 2+7=9, 2+9=11\\) \\(\\implies\\) không số nào chia hết cho 5! Do đó <strong>(iii) SAI</strong> (kéo theo <strong>(i)</strong> và <strong>(ii)</strong> cũng <strong>SAI</strong>).</li>\n<li>Thử \\(x = 4, y = 6\\): \\(4 + 6 = 10\\) chia hết cho 5 \\(\\implies\\) <strong>(iv) ĐÚNG</strong>.</li>\n<li><strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không thử hết tập:</strong> Thấy <code>4+6=10</code> và <code>6+9=15</code> vội tưởng <code>∀x∃y</code> đúng, nhưng bỏ sót <code>x=2</code> và <code>x=7</code>!</li>\n</ul>"
  },
  {
    "id": 159,
    "code": "[C11-PRI-01]",
    "codeNote": "Cùng khuôn với Câu 114",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung nhỏ nhất (<em>MST</em>) bằng thuật toán Prim.",
    "cheat": "Prim luôn bắt đầu bằng cạnh nhỏ nhất: <strong><code>CE (1)</code></strong>! Từ cụm <code>{C,E}</code> kề cạnh nhỏ nhất là <strong><code>BC (2)</code></strong>; tiếp theo từ <code>{B,C,E}</code> là <strong><code>AB (2)</code></strong>, rồi <strong><code>BD (3)</code></strong>, cuối cùng <strong><code>DZ (2)</code></strong> \\(\\implies\\) <code>CE, BC, AB, BD, DZ</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Using <span class='kw' data-k='1'>Prim's algorithm</span> to find a <span class='kw' data-k='2'>minimal spanning tree</span>. What is the <span class='kw' data-k='3'>list of edges chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"190\" viewBox=\"0 0 340 190\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"35\"/>\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"35\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"155\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"215\" y1=\"35\" x2=\"285\" y2=\"95\"/>\n    <line x1=\"215\" y1=\"155\" x2=\"285\" y2=\"95\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"45\" cy=\"95\" r=\"7\"/><circle cx=\"105\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"105\" cy=\"155\" r=\"7\"/><circle cx=\"215\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"215\" cy=\"155\" r=\"7\"/><circle cx=\"285\" cy=\"95\" r=\"7\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"100\">A</text><text x=\"95\" y=\"22\">B</text>\n    <text x=\"95\" y=\"176\">C</text><text x=\"212\" y=\"22\">D</text>\n    <text x=\"214\" y=\"176\">E</text><text x=\"296\" y=\"100\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"64\" y=\"58\">2</text><text x=\"64\" y=\"138\">6</text>\n    <text x=\"90\" y=\"98\">2</text><text x=\"158\" y=\"28\">3</text>\n    <text x=\"148\" y=\"106\">3</text><text x=\"158\" y=\"172\">1</text>\n    <text x=\"200\" y=\"98\">4</text><text x=\"255\" y=\"58\">2</text>\n    <text x=\"255\" y=\"138\">4</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Sử dụng <span class='kw' data-k='1'>thuật toán Prim</span> để tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span>. <span class='kw' data-k='3'>Danh sách các cạnh được chọn</span> là gì?</p>",
    "options": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, AB, BC, DZ, BD",
      "D": "CE, AB, BC, BD, DZ",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Prim (theo Rosen):</strong> Chọn cạnh có trọng số nhỏ nhất đầu tiên, sau đó ở mỗi bước chọn cạnh có trọng số nhỏ nhất nối 1 đỉnh <em>đã trong cây</em> với 1 đỉnh <em>chưa trong cây</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Bước 1:</strong> Chọn cạnh nhỏ nhất toàn đồ thị: <strong><code>CE</code></strong> (trọng số 1). Cây: <code>{C, E}</code>.</li>\n<li><strong>Bước 2:</strong> Cạnh nối ra ngoài từ <code>{C, E}</code>: <code>BC(2), BE(3), DE(4), EZ(4), AC(6)</code> \\(\\implies\\) chọn <strong><code>BC</code></strong> (2). Cây: <code>{B, C, E}</code>.</li>\n<li><strong>Bước 3:</strong> Cạnh nối ra ngoài từ <code>{B, C, E}</code>: <code>AB(2), BD(3), DE(4), EZ(4)</code> \\(\\implies\\) chọn <strong><code>AB</code></strong> (2). Cây: <code>{A, B, C, E}</code>.</li>\n<li><strong>Bước 4:</strong> Cạnh nối ra ngoài: <code>BD(3), DE(4), EZ(4)</code> \\(\\implies\\) chọn <strong><code>BD</code></strong> (3). Cây: <code>{A, B, C, D, E}</code>.</li>\n<li><strong>Bước 5:</strong> Cạnh nối tới <code>Z</code>: <code>DZ(2), EZ(4)</code> \\(\\implies\\) chọn <strong><code>DZ</code></strong> (2).</li>\n<li>Thứ tự cạnh: <code>CE, BC, AB, BD, DZ</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Kruskal với Prim (chọn nhầm C hoặc D):</strong> Kruskal chọn rời rạc các cạnh nhỏ nhất trước (<code>CE, AB, BC, DZ, BD</code>), còn Prim phải <strong>liên thông dần từng bước</strong> nên sau <code>CE</code> chỉ lấy được <code>BC</code> (chưa chạm tới <code>AB</code> hay <code>DZ</code>)!</li>\n</ul>"
  },
  {
    "id": 160,
    "code": "[C2-FUN-01]",
    "codeNote": "Cùng khuôn với Câu 116",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Đếm số ánh xạ (hàm) từ tập có \\(m\\) phần tử vào tập có \\(n\\) phần tử.",
    "cheat": "Tập nguồn có <strong>5</strong> phần tử, tập đích có <strong>3</strong> phần tử \\(\\implies 3^5 = \\mathbf{243}\\)! Bấm Casio: <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">x^■</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>243</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Số hàm từ A vào B = <code>|Đích|^(|Nguồn|)</code> = <code>3^5 = 243</code>!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>functions</span> are there <span class='kw' data-k='2'>from the set</span> \\(\\{1, 2, 3, 4, 5\\}\\) <span class='kw' data-k='3'>to the set</span> \\(\\{0, 1, 2\\}\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm số</span> <span class='kw' data-k='2'>từ tập</span> \\(\\{1, 2, 3, 4, 5\\}\\) <span class='kw' data-k='3'>đến tập</span> \\(\\{0, 1, 2\\}\\)?</p>",
    "options": {
      "A": "125",
      "B": "60",
      "C": "243",
      "D": "15",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức:</strong> Số hàm từ tập \\(A\\) (\\(|A| = m\\)) vào tập \\(B\\) (\\(|B| = n\\)) là \\(n^m\\), vì mỗi phần tử của \\(A\\) có độc lập \\(n\\) lựa chọn giá trị trong \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|A| = 5\\), \\(|B| = 3\\).</li>\n<li>Số hàm là \\(3^5 = \\mathbf{243}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược cơ số và số mũ (chọn nhầm A: 125 = 5³):</strong> Nhớ quy tắc <em>\"Đích mũ Nguồn\"</em> (<code>3^5</code>), không phải <code>5^3</code>!</li>\n</ul>"
  },
  {
    "id": 161,
    "code": "[C10-CMP-01]",
    "codeNote": "Dạng mới — Đồ thị bù (Complementary Graph) tìm số đỉnh",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số đỉnh của đồ thị thông qua số cạnh của đồ thị và đồ thị bù \\(G'\\).",
    "cheat": "Tổng số cạnh của \\(G\\) và \\(G'\\) bằng số cạnh của đồ thị đầy đủ \\(K_n\\): <code>8 + 2 = 10</code>! Thử nhanh \\(n = 5 \\implies \\frac{5 \\times 4}{2} = 10\\) (khớp!). <strong>Cheat Lỏ:</strong> <em>\"Cộng 2 số cạnh rồi nhân đôi: <code>(8 + 2) × 2 = 20 = 5 × 4</code> \\(\\implies\\) lấy số lớn hơn là <strong>5 đỉnh</strong>!\"</em>",
    "q": "<p>Given a <span class='kw' data-k='1'>simple graph</span> \\(G\\) with 8 edges. The <span class='kw' data-k='2'>complementary graph</span> of \\(G\\), denoted by \\(G'\\), is the graph on the same vertices, and two vertices are adjacent in \\(G'\\) if and only if they are not adjacent in \\(G\\). If \\(G'\\) has 2 edges, how many <span class='kw' data-k='3'>vertices</span> does \\(G\\) have?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>đồ thị đơn</span> \\(G\\) có 8 cạnh. <span class='kw' data-k='2'>Đồ thị bù</span> của \\(G\\), ký hiệu \\(G'\\), là đồ thị trên cùng tập đỉnh sao cho hai đỉnh kề nhau trong \\(G'\\) khi và chỉ khi chúng không kề nhau trong \\(G\\). Nếu \\(G'\\) có 2 cạnh thì \\(G\\) có bao nhiêu <span class='kw' data-k='3'>đỉnh</span>?</p>",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "9"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Tính chất đồ thị bù:</strong> Hai đồ thị \\(G\\) và \\(G'\\) chia nhau toàn bộ các cạnh của đồ thị đầy đủ \\(K_n\\):\n  <div class=\"math-display\">\\[|E(G)| + |E(G')| = |E(K_n)| = \\frac{n(n-1)}{2}\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thay số: \\(8 + 2 = \\frac{n(n-1)}{2} \\iff n(n-1) = 20\\).</li>\n<li>Vì \\(5 \\times 4 = 20\\) nên \\(n = \\mathbf{5}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân đôi:</strong> Thấy tổng <code>8 + 2 = 10</code> nhầm sang <code>n = 4</code> hay <code>n = 6</code>, hãy nhớ thay ngược \\(\\frac{n(n-1)}{2}\\) để kiểm tra lại!</li>\n</ul>"
  },
  {
    "id": 162,
    "code": "[C11-KRU-01]",
    "codeNote": "Cùng khuôn với Câu 114",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Thuật toán Kruskal tìm cây khung nhỏ nhất với quy tắc ưu tiên thứ tự từ điển ngược.",
    "cheat": "Xếp cạnh tăng dần trọng số (trùng trọng số lấy <strong>từ điển ngược</strong>): <code>ef(1) → hi(2) → ad(2) → eh(3) → cf(3) → bd(3)</code> (đủ 6 cạnh). Sang trọng số 4 (<code>gh, fi, fh, bc</code>): lấy <strong><code>gh</code> (thứ 7)</strong>, bỏ <code>fi, fh</code> vì tạo chu trình, lấy <strong><code>bc</code> (thứ 8)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>If we use the <span class='kw' data-k='1'>Kruskal algorithm</span> to find a <span class='kw' data-k='2'>minimum tree</span>, what are the <span class='kw' data-k='3'>seventh and eighth edges</span> (in correct order) added? We always assume that an edge is written with two endpoints following the alphabet order (e.g., <code>ad</code> instead of <code>da</code>), and ties are broken in <strong>reverse dictionary order</strong>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"270\" height=\"245\" viewBox=\"0 0 270 245\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <rect x=\"45\" y=\"35\" width=\"180\" height=\"170\"/>\n    <line x1=\"135\" y1=\"35\" x2=\"135\" y2=\"205\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"225\" y2=\"120\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"135\" y2=\"35\"/>\n    <line x1=\"135\" y1=\"35\" x2=\"225\" y2=\"120\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"135\" y2=\"205\"/>\n    <line x1=\"225\" y1=\"120\" x2=\"135\" y2=\"205\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"45\" cy=\"35\" r=\"4\"/><circle cx=\"135\" cy=\"35\" r=\"4\"/><circle cx=\"225\" cy=\"35\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"120\" r=\"4\"/><circle cx=\"135\" cy=\"120\" r=\"4\"/><circle cx=\"225\" cy=\"120\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"205\" r=\"4\"/><circle cx=\"135\" cy=\"205\" r=\"4\"/><circle cx=\"225\" cy=\"205\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"32\" y=\"28\">a</text><text x=\"131\" y=\"23\">b</text><text x=\"228\" y=\"28\">c</text>\n    <text x=\"26\" y=\"124\">d</text><text x=\"122\" y=\"113\">e</text><text x=\"231\" y=\"124\">f</text>\n    <text x=\"38\" y=\"226\">g</text><text x=\"131\" y=\"226\">h</text><text x=\"224\" y=\"226\">i</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"86\" y=\"28\">5</text><text x=\"176\" y=\"28\">4</text>\n    <text x=\"30\" y=\"80\">2</text><text x=\"76\" y=\"74\">3</text><text x=\"121\" y=\"80\">5</text><text x=\"186\" y=\"74\">6</text><text x=\"231\" y=\"80\">3</text>\n    <text x=\"86\" y=\"114\">7</text><text x=\"176\" y=\"114\">1</text>\n    <text x=\"30\" y=\"166\">6</text><text x=\"76\" y=\"172\">8</text><text x=\"121\" y=\"166\">3</text><text x=\"186\" y=\"172\">4</text><text x=\"231\" y=\"166\">4</text>\n    <text x=\"86\" y=\"220\">4</text><text x=\"176\" y=\"220\">2</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Nếu dùng <span class='kw' data-k='1'>thuật toán Kruskal</span> để tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span>, <span class='kw' data-k='3'>cạnh thứ 7 và thứ 8</span> được thêm vào (đúng thứ tự) là gì? (Tên cạnh viết theo thứ tự chữ cái, nếu bằng trọng số thì ưu tiên theo <strong>thứ tự từ điển ngược</strong>).</p>",
    "options": {
      "A": "gh, bc",
      "B": "gh, bd",
      "C": "bc, be",
      "D": "bc, fi"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Kruskal:</strong> Sắp xếp toàn bộ cạnh theo trọng số tăng dần; nếu trùng trọng số thì ưu tiên <strong>thứ tự từ điển ngược</strong> (vd: <code>hi</code> trước <code>ad</code>). Lần lượt lấy cạnh không tạo chu trình cho đến khi đủ \\(n - 1 = 8\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Trọng số 1:</strong> (1) <code>ef</code>.</li>\n<li><strong>Trọng số 2 (<code>hi &gt; ad</code>):</strong> (2) <code>hi</code>, (3) <code>ad</code>.</li>\n<li><strong>Trọng số 3 (<code>eh &gt; cf &gt; bd</code>):</strong> (4) <code>eh</code>, (5) <code>cf</code>, (6) <code>bd</code>. Lúc này có 2 cụm liên thông: <code>{a,b,d}</code> và <code>{c,e,f,h,i}</code>.</li>\n<li><strong>Trọng số 4 (<code>gh &gt; fi &gt; fh &gt; bc</code>):</strong>\n  <br>— Lấy <strong>(7) <code>gh</code></strong> (nối <code>g</code> vào cụm lớn).\n  <br>— Bỏ <code>fi</code> và <code>fh</code> vì hai đầu mút đều đã nằm trong cụm <code>{c,e,f,g,h,i}</code> (tạo chu trình).\n  <br>— Lấy <strong>(8) <code>bc</code></strong> (nối 2 cụm lại thành cây khung hoàn chỉnh).</li>\n<li>Vậy cạnh thứ 7 và 8 là <code>gh, bc</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên bỏ cạnh tạo chu trình:</strong> Nếu không kiểm tra chu trình ở trọng số 4 sẽ lấy nhầm <code>fi</code> hoặc <code>fh</code>!</li>\n</ul>"
  },
  {
    "id": 163,
    "code": "[C11-REM-01]",
    "codeNote": "Dạng mới — Đếm số cạnh cần xóa để thu được cây khung",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số cạnh cần loại bỏ khỏi đồ thị liên thông để tạo cây khung.",
    "cheat": "Đếm số đỉnh \\(v = 14\\) (<code>a..n</code>) và đếm số cạnh \\(e = 20\\). Cây khung luôn có đúng \\(v - 1 = 13\\) cạnh \\(\\implies\\) cần xóa \\(20 - 13 = \\mathbf{7}\\) cạnh! <strong>Cheat Lỏ:</strong> <em>\"Số cạnh cần xóa = Số cạnh hiện có (<code>e</code>) − (Số đỉnh <code>v</code> − 1)!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>edges must be removed</span> from the <span class='kw' data-k='2'>graph</span> to get a <span class='kw' data-k='3'>spanning tree</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"360\" height=\"175\" viewBox=\"0 0 360 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"30\" y1=\"60\" x2=\"85\" y2=\"25\"/>\n    <line x1=\"30\" y1=\"60\" x2=\"85\" y2=\"95\"/>\n    <line x1=\"85\" y1=\"25\" x2=\"145\" y2=\"25\"/>\n    <line x1=\"205\" y1=\"25\" x2=\"265\" y2=\"25\"/>\n    <line x1=\"265\" y1=\"25\" x2=\"325\" y2=\"25\"/>\n    <line x1=\"85\" y1=\"95\" x2=\"145\" y2=\"95\"/>\n    <line x1=\"145\" y1=\"95\" x2=\"205\" y2=\"95\"/>\n    <line x1=\"205\" y1=\"95\" x2=\"265\" y2=\"95\"/>\n    <line x1=\"265\" y1=\"95\" x2=\"325\" y2=\"95\"/>\n    <line x1=\"85\" y1=\"25\" x2=\"85\" y2=\"150\"/>\n    <line x1=\"145\" y1=\"25\" x2=\"145\" y2=\"150\"/>\n    <line x1=\"205\" y1=\"25\" x2=\"205\" y2=\"95\"/>\n    <line x1=\"265\" y1=\"25\" x2=\"265\" y2=\"150\"/>\n    <line x1=\"325\" y1=\"25\" x2=\"325\" y2=\"95\"/>\n    <line x1=\"205\" y1=\"95\" x2=\"145\" y2=\"150\"/>\n    <line x1=\"205\" y1=\"95\" x2=\"265\" y2=\"25\"/>\n    <line x1=\"205\" y1=\"95\" x2=\"265\" y2=\"150\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"30\" cy=\"60\" r=\"3.5\"/>\n    <circle cx=\"85\" cy=\"25\" r=\"3.5\"/><circle cx=\"145\" cy=\"25\" r=\"3.5\"/><circle cx=\"205\" cy=\"25\" r=\"3.5\"/><circle cx=\"265\" cy=\"25\" r=\"3.5\"/><circle cx=\"325\" cy=\"25\" r=\"3.5\"/>\n    <circle cx=\"85\" cy=\"95\" r=\"3.5\"/><circle cx=\"145\" cy=\"95\" r=\"3.5\"/><circle cx=\"205\" cy=\"95\" r=\"3.5\"/><circle cx=\"265\" cy=\"95\" r=\"3.5\"/><circle cx=\"325\" cy=\"95\" r=\"3.5\"/>\n    <circle cx=\"85\" cy=\"150\" r=\"3.5\"/><circle cx=\"145\" cy=\"150\" r=\"3.5\"/><circle cx=\"265\" cy=\"150\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"20\" y=\"54\">a</text>\n    <text x=\"82\" y=\"16\">b</text><text x=\"142\" y=\"16\">c</text><text x=\"202\" y=\"16\">d</text><text x=\"262\" y=\"16\">e</text><text x=\"322\" y=\"16\">f</text>\n    <text x=\"72\" y=\"108\">g</text><text x=\"133\" y=\"88\">h</text><text x=\"195\" y=\"88\">i</text><text x=\"271\" y=\"88\">j</text><text x=\"320\" y=\"112\">k</text>\n    <text x=\"82\" y=\"168\">l</text><text x=\"140\" y=\"168\">m</text><text x=\"260\" y=\"168\">n</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Phải <span class='kw' data-k='1'>loại bỏ bao nhiêu cạnh</span> khỏi <span class='kw' data-k='2'>đồ thị</span> để thu được một <span class='kw' data-k='3'>cây khung</span>?</p>",
    "options": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "11",
      "E": "7",
      "F": "None of the choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một đồ thị liên thông có \\(v\\) đỉnh và \\(e\\) cạnh. Mọi cây khung của nó đều có đúng \\(v - 1\\) cạnh.</li>\n<li>Do đó, số cạnh cần xóa là: \\(e - (v - 1) = e - v + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đếm số đỉnh (<code>a..n</code>): \\(v = 14\\).</li>\n<li>Đếm số cạnh: \\(e = 20\\) (2 cạnh từ <code>a</code> + 3 ngang trên + 4 ngang giữa + 8 dọc + 3 chéo).</li>\n<li>Số cạnh cần loại bỏ: \\(20 - (14 - 1) = \\mathbf{7}\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm thiếu/dư cạnh ngang:</strong> Giữa <code>c</code> và <code>d</code> <strong>không có cạnh</strong> nối nhé!</li>\n</ul>"
  },
  {
    "id": 164,
    "code": "[C3-BIG-02]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128, 152",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho \\(f(x) = O(x^n)\\).",
    "cheat": "Mọi hàm <code>log</code> (kể cả <code>(log x)^2</code>) đều tăng chậm hơn <code>x^1</code> nhưng nhanh hơn hằng số <code>x^0 = 1</code> \\(\\implies\\) số nguyên \\(n\\) nhỏ nhất là <strong><code>1</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Hàm toàn <code>log</code> không có <code>x</code> đứng ngoài thì <code>n</code> nhỏ nhất luôn là <strong>1</strong>!\"</em>",
    "q": "<p>Find the <span class='kw' data-k='1'>least integer</span> \\(n\\) such that \\(f(x)\\) is \\(O(x^n)\\), where \\[f(x) = (\\log_8 x)^2 + \\log_2(\\log_{10} x).\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên nhỏ nhất</span> \\(n\\) sao cho \\(f(x)\\) là \\(O(x^n)\\), với \\[f(x) = (\\log_8 x)^2 + \\log_2(\\log_{10} x).\\]</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "8",
      "D": "0",
      "E": "10"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mọi \\(k &gt; 0\\) và \\(\\epsilon &gt; 0\\), ta luôn có \\((\\log x)^k = o(x^\\epsilon)\\), tức là hàm logarit lũy thừa luôn nhỏ hơn mọi lũy thừa dương của \\(x\\).</li>\n<li>Tuy nhiên \\(f(x) \\to +\\infty\\) khi \\(x \\to +\\infty\\) nên \\(f(x)\\) không bị chặn bởi hằng số \\(O(x^0) = O(1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = 0\\): \\(O(x^0) = O(1)\\) — không thỏa vì \\(f(x)\\) không bị chặn.</li>\n<li>\\(n = 1\\): \\((\\log_8 x)^2 + \\log_2(\\log_{10} x) = O(x^1)\\) — thỏa!</li>\n<li>Vậy số nguyên nhỏ nhất là \\(n = \\mathbf{1}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm B (2) vì thấy bình phương:</strong> Bình phương của \\(\\log x\\) vẫn chỉ là đa thức của \\(\\log x\\), thua xa \\(x^1\\)!</li>\n</ul>"
  },
  {
    "id": 165,
    "code": "[C11-TRE-01]",
    "codeNote": "Cùng khuôn với Câu 16, 157",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Nhận diện đồ thị nào là cây (<em>Tree</em>).",
    "cheat": "Cây = <strong>Liên thông + Không chu trình</strong>! Hình (i) tỏa nhánh không khép vòng \\(\\implies\\) <strong>Cây</strong>; hình (ii) có nhiều vòng khép kín \\(\\implies\\) Loại; hình (iii) đi một mạch 7 đỉnh 6 cạnh không vòng \\(\\implies\\) <strong>Cây</strong> \\(\\implies\\) <strong>(i) and (iii)</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>graphs</span> are <span class='kw' data-k='2'>trees</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"160\" height=\"125\" viewBox=\"0 0 160 125\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.4\" fill=\"none\">\n    <line x1=\"60\" y1=\"55\" x2=\"85\" y2=\"55\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"45\" y2=\"35\"/><line x1=\"60\" y1=\"55\" x2=\"45\" y2=\"75\"/>\n    <line x1=\"45\" y1=\"75\" x2=\"25\" y2=\"65\"/><line x1=\"25\" y1=\"65\" x2=\"12\" y2=\"50\"/><line x1=\"25\" y1=\"65\" x2=\"18\" y2=\"88\"/>\n    <line x1=\"45\" y1=\"75\" x2=\"42\" y2=\"98\"/>\n    <line x1=\"85\" y1=\"55\" x2=\"100\" y2=\"32\"/><line x1=\"100\" y1=\"32\" x2=\"90\" y2=\"14\"/><line x1=\"100\" y1=\"32\" x2=\"115\" y2=\"16\"/>\n    <line x1=\"85\" y1=\"55\" x2=\"95\" y2=\"78\"/><line x1=\"95\" y1=\"78\" x2=\"90\" y2=\"100\"/><line x1=\"95\" y1=\"78\" x2=\"118\" y2=\"78\"/>\n    <line x1=\"118\" y1=\"78\" x2=\"122\" y2=\"100\"/><line x1=\"118\" y1=\"78\" x2=\"138\" y2=\"68\"/>\n    <line x1=\"138\" y1=\"68\" x2=\"152\" y2=\"52\"/><line x1=\"138\" y1=\"68\" x2=\"148\" y2=\"90\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"60\" cy=\"55\" r=\"2.2\"/><circle cx=\"85\" cy=\"55\" r=\"2.2\"/><circle cx=\"45\" cy=\"35\" r=\"2.2\"/><circle cx=\"45\" cy=\"75\" r=\"2.2\"/>\n    <circle cx=\"25\" cy=\"65\" r=\"2.2\"/><circle cx=\"12\" cy=\"50\" r=\"2.2\"/><circle cx=\"18\" cy=\"88\" r=\"2.2\"/><circle cx=\"42\" cy=\"98\" r=\"2.2\"/>\n    <circle cx=\"100\" cy=\"32\" r=\"2.2\"/><circle cx=\"90\" cy=\"14\" r=\"2.2\"/><circle cx=\"115\" cy=\"16\" r=\"2.2\"/>\n    <circle cx=\"95\" cy=\"78\" r=\"2.2\"/><circle cx=\"90\" cy=\"100\" r=\"2.2\"/><circle cx=\"118\" cy=\"78\" r=\"2.2\"/>\n    <circle cx=\"122\" cy=\"100\" r=\"2.2\"/><circle cx=\"138\" cy=\"68\" r=\"2.2\"/><circle cx=\"152\" cy=\"52\" r=\"2.2\"/><circle cx=\"148\" cy=\"90\" r=\"2.2\"/>\n  </g>\n  <text x=\"80\" y=\"118\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(i)</text>\n</svg>\n<svg width=\"135\" height=\"125\" viewBox=\"0 0 135 125\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.4\" fill=\"none\">\n    <polygon points=\"32,34 75,20 112,58 68,66\"/>\n    <line x1=\"32\" y1=\"34\" x2=\"25\" y2=\"92\"/>\n    <line x1=\"75\" y1=\"20\" x2=\"25\" y2=\"92\"/>\n    <line x1=\"25\" y1=\"92\" x2=\"112\" y2=\"58\"/>\n    <line x1=\"68\" y1=\"66\" x2=\"98\" y2=\"88\"/>\n  </g>\n  <g fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.3\">\n    <circle cx=\"32\" cy=\"34\" r=\"7\"/><circle cx=\"75\" cy=\"20\" r=\"7\"/>\n    <circle cx=\"25\" cy=\"92\" r=\"7\"/><circle cx=\"68\" cy=\"66\" r=\"7\"/>\n    <circle cx=\"112\" cy=\"58\" r=\"7\"/><circle cx=\"98\" cy=\"88\" r=\"7\"/>\n  </g>\n  <g font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">\n    <text x=\"32\" y=\"37\">A</text><text x=\"75\" y=\"23\">B</text>\n    <text x=\"25\" y=\"95\">C</text><text x=\"68\" y=\"69\">D</text>\n    <text x=\"112\" y=\"61\">E</text><text x=\"98\" y=\"91\">F</text>\n  </g>\n  <text x=\"67\" y=\"118\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(ii)</text>\n</svg>\n<svg width=\"135\" height=\"125\" viewBox=\"0 0 135 125\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"35\" y1=\"22\" x2=\"28\" y2=\"60\"/>\n    <line x1=\"28\" y1=\"60\" x2=\"42\" y2=\"94\"/>\n    <line x1=\"28\" y1=\"60\" x2=\"65\" y2=\"42\"/>\n    <line x1=\"65\" y1=\"42\" x2=\"100\" y2=\"20\"/>\n    <line x1=\"65\" y1=\"42\" x2=\"102\" y2=\"62\"/>\n    <line x1=\"102\" y1=\"62\" x2=\"100\" y2=\"96\"/>\n  </g>\n  <g fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.3\">\n    <circle cx=\"35\" cy=\"22\" r=\"8\"/><circle cx=\"28\" cy=\"60\" r=\"8\"/><circle cx=\"42\" cy=\"94\" r=\"8\"/>\n    <circle cx=\"65\" cy=\"42\" r=\"8\"/><circle cx=\"100\" cy=\"20\" r=\"8\"/>\n    <circle cx=\"102\" cy=\"62\" r=\"8\"/><circle cx=\"100\" cy=\"96\" r=\"8\"/>\n  </g>\n  <g font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">\n    <text x=\"35\" y=\"26\">1</text><text x=\"28\" y=\"64\">2</text><text x=\"42\" y=\"98\">3</text>\n    <text x=\"65\" y=\"46\">4</text><text x=\"100\" y=\"24\">5</text>\n    <text x=\"102\" y=\"66\">6</text><text x=\"100\" y=\"100\">7</text>\n  </g>\n  <text x=\"67\" y=\"118\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(iii)</text>\n</svg>\n</div>",
    "viQ": "<p>Những <span class='kw' data-k='1'>đồ thị</span> nào sau đây là <span class='kw' data-k='2'>cây</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii) and (iii)",
      "C": "(i) and (iii)",
      "D": "(i)",
      "E": "(ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa:</strong> Đồ thị vô hướng là cây khi và chỉ khi nó <strong>liên thông và không chứa chu trình</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Liên thông và hoàn toàn không có vòng khép kín \\(\\implies\\) <strong>là cây</strong>.</li>\n<li><strong>(ii):</strong> Có nhiều chu trình (như <code>A-B-C-A</code>) \\(\\implies\\) không phải cây.</li>\n<li><strong>(iii):</strong> Có 7 đỉnh, 6 cạnh, liên thông và không có chu trình \\(\\implies\\) <strong>là cây</strong>.</li>\n<li>Vậy <strong>(i) and (iii)</strong> là cây. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng hình (i) không phải cây:</strong> Cây tự do (<em>unrooted tree</em>) có thể vẽ tỏa ngang như cấu trúc phân tử hóa học, miễn không có chu trình vẫn là cây!</li>\n</ul>"
  },
  {
    "id": 166,
    "code": "[C8-DIV-01]",
    "codeNote": "Dạng mới — Hệ thức truy hồi của thuật toán Merge Sort",
    "chapterTitle": "Chương 8 - Hệ thức truy hồi (<em>Recurrence Relations</em>)",
    "topic": "Xác định hệ số \\(a\\) trong hệ thức truy hồi chia để trị của Merge Sort.",
    "cheat": "Merge Sort chia mảng làm <strong>2 nửa</strong> kích thước \\(n/2\\), gọi đệ quy cả <strong>2 nửa</strong> \\(\\implies f(n) = \\mathbf{2}\\cdot f(n/2) + n\\) \\(\\implies a = \\mathbf{2}\\)! <strong>Cheat Lỏ:</strong> <em>\"Merge Sort chia đôi gọi lại 2 nhánh \\(\\implies a = 2\\)!\"</em>",
    "q": "<p>Let \\(f(n)\\) be the <span class='kw' data-k='1'>complexity</span> of the <span class='kw' data-k='2'>merge sort algorithm</span> on the sequence of size \\(n\\) in terms of the number of comparisons. The <span class='kw' data-k='3'>recurrence relation</span> of \\(f(n)\\) is as follows: \\(f(n) = a \\cdot f(n/2) + n\\), with \\(n\\) even. Determine \\(a\\).</p>",
    "viQ": "<p>Gọi \\(f(n)\\) là <span class='kw' data-k='1'>độ phức tạp</span> của <span class='kw' data-k='2'>thuật toán sắp xếp trộn (Merge Sort)</span> trên dãy kích thước \\(n\\) tính theo số phép so sánh. <span class='kw' data-k='3'>Hệ thức truy hồi</span> của \\(f(n)\\) có dạng: \\(f(n) = a \\cdot f(n/2) + n\\) với \\(n\\) chẵn. Xác định \\(a\\).</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Merge Sort:</strong> Chia dãy độ dài \\(n\\) thành <strong>2 dãy con</strong> độ dài \\(n/2\\), sắp xếp đệ quy từng dãy con (tốn \\(2 \\cdot f(n/2)\\) phép so sánh), rồi trộn 2 dãy con lại (tốn tối đa \\(n\\) phép so sánh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>So sánh với công thức \\(f(n) = a \\cdot f(n/2) + n\\), ta có ngay \\(a = \\mathbf{2}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với Binary Search (chọn A: 1):</strong> Binary Search chỉ gọi đệ quy <em>1 nửa</em> (\\(a = 1\\)), còn Merge Sort phải sắp xếp cả <em>2 nửa</em> (\\(a = 2\\))!</li>\n</ul>"
  },
  {
    "id": 167,
    "code": "[C1-QNT-01]",
    "codeNote": "Cùng khuôn với Câu 7, 148, 158",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Predicates &amp; Quantifiers</em>)",
    "topic": "Chọn hàm mệnh đề thỏa mãn \\(\\forall x\\exists y P(x,y)=T\\) và \\(\\exists y\\forall x P(x,y)=T\\).",
    "cheat": "<code>∃y∀x P(x,y) = T</code> nghĩa là có <strong>1 số <code>y</code> cố định</strong> (không phụ thuộc <code>x</code>) làm đúng với MỌI <code>x</code>! Nhìn <code>(iii) x + y = x - y</code> \\(\\iff 2y = 0 \\iff y = 0\\) (đúng với mọi <code>x</code>!) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(x, y\\) be <span class='kw' data-k='1'>integer numbers</span>. Choose the <span class='kw' data-k='2'>propositional function</span> \\(P(x, y)\\) such that \\(\\forall x\\exists y P(x, y) = T\\) and \\(\\exists y\\forall x P(x, y) = T\\).</p><p>(i) \\(P(x, y) = ''x + y = 0''\\)<br>(ii) \\(P(x, y) = ''x + y = -x - y''\\)<br>(iii) \\(P(x, y) = ''x + y = x - y''\\)<br>(iv) \\(P(x, y) = ''x = y''\\)</p>",
    "viQ": "<p>Cho \\(x, y\\) là các <span class='kw' data-k='1'>số nguyên</span>. Chọn <span class='kw' data-k='2'>hàm mệnh đề</span> \\(P(x, y)\\) sao cho \\(\\forall x\\exists y P(x, y) = T\\) và \\(\\exists y\\forall x P(x, y) = T\\).</p><p>(i) \\(P(x, y) = ''x + y = 0''\\)<br>(ii) \\(P(x, y) = ''x + y = -x - y''\\)<br>(iii) \\(P(x, y) = ''x + y = x - y''\\)<br>(iv) \\(P(x, y) = ''x = y''\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists y \\forall x P(x,y) = T\\) đòi hỏi phải tồn tại <strong>một giá trị \\(y\\) duy nhất cố định</strong> sao cho \\(P(x,y)\\) đúng với <em>mọi</em> \\(x \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(iii) \\(x + y = x - y \\iff 2y = 0 \\iff y = 0\\):</strong> Chọn cố định \\(y = 0\\), khi đó với mọi \\(x \\in \\mathbb{Z}\\) ta đều có \\(x + 0 = x - 0\\) (Đúng!). Suy ra cả \\(\\exists y\\forall x\\) và \\(\\forall x\\exists y\\) đều bằng \\(T\\).</li>\n<li><strong>(i), (ii), (iv):</strong> Đều cho \\(y = -x\\) hoặc \\(y = x\\) (phụ thuộc vào \\(x\\)) nên không thể chọn 1 số \\(y\\) cố định cho mọi \\(x\\) \\(\\implies \\exists y\\forall x = F\\).</li>\n<li><strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm thứ tự <code>∃y∀x</code> với <code>∀x∃y</code>:</strong> Trong <code>(i) x+y=0</code> thì <code>∀x∃y = T</code> nhưng <code>∃y∀x = F</code> vì mỗi <code>x</code> cần một <code>y = -x</code> khác nhau!</li>\n</ul>"
  },
  {
    "id": 168,
    "code": "[C10-DEG-01]",
    "codeNote": "Cùng khuôn với Câu 119",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra dãy bậc đỉnh hợp lệ của đơn đồ thị vô hướng (<em>Degree Sequence</em>).",
    "cheat": "Đơn đồ thị 6 đỉnh thì bậc tối đa chỉ là <code>6 - 1 = 5</code>! Loại ngay <strong>(ii)</strong> vì có đỉnh bậc <code>6</code>; loại <strong>(iii)</strong> vì có đỉnh bậc <code>0</code> (cô lập) mà lại có đỉnh bậc <code>5</code> (nối hết 5 đỉnh kia — vô lý!) \\(\\implies\\) Chỉ có <strong><code>(i)</code></strong> đúng \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>sequences</span> can be the <span class='kw' data-k='2'>degree sequence</span> of a <span class='kw' data-k='3'>simple undirected graph</span>?</p><p>(i) <code>3, 3, 3, 3, 3, 3</code><br>(ii) <code>2, 3, 3, 5, 3, 6</code><br>(iii) <code>0, 1, 1, 3, 4, 5</code></p>",
    "viQ": "<p><span class='kw' data-k='1'>Dãy số</span> nào sau đây có thể là <span class='kw' data-k='2'>dãy bậc</span> của một <span class='kw' data-k='3'>đơn đồ thị vô hướng</span>?</p><p>(i) <code>3, 3, 3, 3, 3, 3</code><br>(ii) <code>2, 3, 3, 5, 3, 6</code><br>(iii) <code>0, 1, 1, 3, 4, 5</code></p>",
    "options": {
      "A": "(ii)",
      "B": "(i) and (ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong đơn đồ thị vô hướng có \\(n\\) đỉnh:\n  <br>1. Bậc mỗi đỉnh không vượt quá \\(n - 1\\).\n  <br>2. Tổng các bậc phải chẵn.\n  <br>3. Nếu có đỉnh bậc \\(n - 1\\) (nối với tất cả đỉnh còn lại) thì không thể có đỉnh bậc \\(0\\).\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) <code>3,3,3,3,3,3</code>:</strong> 6 đỉnh, tổng bậc = 18 (chẵn), vẽ được ngay đồ thị lưỡng phân đầy đủ \\(K_{3,3}\\) (hoặc đồ thị lăng trụ tam giác) \\(\\implies\\) <strong>Hợp lệ!</strong></li>\n<li><strong>(ii) <code>2,3,3,5,3,6</code>:</strong> Có 6 đỉnh nên bậc tối đa là 5, không thể có đỉnh bậc 6 \\(\\implies\\) <strong>Loại</strong>.</li>\n<li><strong>(iii) <code>0,1,1,3,4,5</code>:</strong> Đỉnh bậc 5 phải nối với cả 5 đỉnh còn lại, mâu thuẫn với đỉnh bậc 0 \\(\\implies\\) <strong>Loại</strong>.</li>\n<li><strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ cộng tổng bậc:</strong> Dãy <code>(ii)</code> tổng bằng 22 (chẵn) và <code>(iii)</code> tổng bằng 14 (chẵn), nhưng đều vi phạm điều kiện đơn đồ thị 6 đỉnh!</li>\n</ul>"
  },
  {
    "id": 169,
    "code": "[C3-MRG-01]",
    "codeNote": "Cùng khuôn với Câu 140",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh khi trộn hai danh sách đã sắp xếp (<em>Merge</em>).",
    "cheat": "Tổng số phần tử = <code>6 + 3 = 9</code>. Số lớn nhất bên danh sách kia là <code>7</code>; bên này còn dư <strong>2 số</strong> <code>8, 21</code> lớn hơn <code>7</code> không cần so sánh nữa \\(\\implies 9 - 2 = \\mathbf{7}\\)! <strong>Cheat Lỏ:</strong> <em>\"Số so sánh Merge = Tổng phần tử (9) − Số phần tử đuôi còn sót (2) = 7!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are required to <span class='kw' data-k='2'>merge</span> this pair of <span class='kw' data-k='3'>lists</span> <code>[2, 3, 5, 6, 8, 21]</code> and <code>[1, 4, 7]</code>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>trộn</span> cặp <span class='kw' data-k='3'>danh sách</span> <code>[2, 3, 5, 6, 8, 21]</code> và <code>[1, 4, 7]</code>?</p>",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi phép so sánh giữa 2 phần tử đầu lấy ra đúng 1 phần tử đưa vào danh sách kết quả. Khi một danh sách hết trước, các phần tử còn lại của danh sách kia được chép thẳng vào cuối mà không tốn phép so sánh nào.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(1) <code>2</code> vs <code>1</code> \\(\\to\\) lấy <code>1</code></li>\n<li>(2) <code>2</code> vs <code>4</code> \\(\\to\\) lấy <code>2</code></li>\n<li>(3) <code>3</code> vs <code>4</code> \\(\\to\\) lấy <code>3</code></li>\n<li>(4) <code>5</code> vs <code>4</code> \\(\\to\\) lấy <code>4</code></li>\n<li>(5) <code>5</code> vs <code>7</code> \\(\\to\\) lấy <code>5</code></li>\n<li>(6) <code>6</code> vs <code>7</code> \\(\\to\\) lấy <code>6</code></li>\n<li>(7) <code>8</code> vs <code>7</code> \\(\\to\\) lấy <code>7</code> (danh sách 2 cạn sạch, chép thẳng <code>8, 21</code>).</li>\n<li>Tổng cộng <strong>7</strong> phép so sánh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy <code>m + n - 1 = 8</code>:</strong> Công thức <code>m + n - 1</code> chỉ là số phép so sánh <em>tối đa (worst case)</em>, còn ở đây <code>8, 21</code> đều lớn hơn <code>7</code> nên tiết kiệm được 1 phép so sánh!</li>\n</ul>"
  },
  {
    "id": 170,
    "code": "[C6-BIT-01]",
    "codeNote": "Cùng khuôn với Câu 142",
    "chapterTitle": "Chương 6 - Đếm &amp; Tổ hợp (<em>Counting</em>)",
    "topic": "Đếm xâu nhị phân bằng nguyên lý bù trừ (<em>Inclusion-Exclusion</em>).",
    "cheat": "Bắt đầu <code>000</code>: \\(2^{10-3} = 128\\). Kết thúc <code>00</code>: \\(2^{10-2} = 256\\). Vừa đầu <code>000</code> vừa đuôi <code>00</code>: \\(2^{10-5} = 32\\). Bấm Casio: <kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">x^■</kbd><kbd class=\"casio-key\">7</kbd><kbd class=\"casio-key\">+</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">x^■</kbd><kbd class=\"casio-key\">8</kbd><kbd class=\"casio-key\">-</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">x^■</kbd><kbd class=\"casio-key\">5</kbd><kbd class=\"casio-key\">=</kbd> ra <strong><code>352</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Thấy chữ <strong>either ... or ...</strong> nhớ <code>Cộng hai bên rồi TRỪ phần giao</code>!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>bit strings</span> of <span class='kw' data-k='2'>length 10</span> either <span class='kw' data-k='3'>begin with three 0s or end with two 0s</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>xâu nhị phân</span> có <span class='kw' data-k='2'>độ dài 10</span> hoặc <span class='kw' data-k='3'>bắt đầu bằng ba số 0 hoặc kết thúc bằng hai số 0</span>?</p>",
    "options": {
      "A": "384",
      "B": "352",
      "C": "192",
      "D": "186"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nguyên lý bù trừ:</strong> \\(|A \\cup B| = |A| + |B| - |A \\cap B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số xâu bắt đầu bằng <code>000</code>: còn 7 bit tự do \\(\\implies |A| = 2^7 = 128\\).</li>\n<li>Số xâu kết thúc bằng <code>00</code>: còn 8 bit tự do \\(\\implies |B| = 2^8 = 256\\).</li>\n<li>Số xâu vừa đầu <code>000</code> vừa cuối <code>00</code>: còn 5 bit tự do \\(\\implies |A \\cap B| = 2^5 = 32\\).</li>\n<li>Tổng cộng: \\(128 + 256 - 32 = \\mathbf{352}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trừ phần giao (chọn nhầm A: 384):</strong> Cộng <code>128 + 256 = 384</code> sẽ bị đếm trùng 32 xâu dạng <code>000xxxxx00</code>!</li>\n</ul>"
  },
  {
    "id": 171,
    "code": "[C10-ISO-01]",
    "codeNote": "Cùng khuôn với Câu 13, 38, 127, 155",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị 6 đỉnh qua số chu trình tam giác.",
    "cheat": "Nhìn đồ thị trên/trái: 2 cạnh thẳng đứng chia 2 đầu thành <strong>2 hình tam giác</strong> (chu trình độ dài 3). Đồ thị dưới/phải: 2 nét chéo tạo thành đồ thị lưỡng phân (<strong>không có hình tam giác nào</strong>) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>isomorphic</span>? If not, what is the <span class='kw' data-k='3'>reason</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"200\" height=\"140\" viewBox=\"0 0 200 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"20,70 68,20 132,20 180,70 132,120 68,120\"/>\n    <line x1=\"68\" y1=\"20\" x2=\"68\" y2=\"120\"/>\n    <line x1=\"132\" y1=\"20\" x2=\"132\" y2=\"120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"20\" cy=\"70\" r=\"3.5\"/><circle cx=\"68\" cy=\"20\" r=\"3.5\"/><circle cx=\"132\" cy=\"20\" r=\"3.5\"/>\n    <circle cx=\"180\" cy=\"70\" r=\"3.5\"/><circle cx=\"132\" cy=\"120\" r=\"3.5\"/><circle cx=\"68\" cy=\"120\" r=\"3.5\"/>\n  </g>\n</svg>\n<svg width=\"200\" height=\"140\" viewBox=\"0 0 200 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"20,70 68,20 132,20 180,70 132,120 68,120\"/>\n    <line x1=\"68\" y1=\"20\" x2=\"132\" y2=\"120\"/>\n    <line x1=\"132\" y1=\"20\" x2=\"68\" y2=\"120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"20\" cy=\"70\" r=\"3.5\"/><circle cx=\"68\" cy=\"20\" r=\"3.5\"/><circle cx=\"132\" cy=\"20\" r=\"3.5\"/>\n    <circle cx=\"180\" cy=\"70\" r=\"3.5\"/><circle cx=\"132\" cy=\"120\" r=\"3.5\"/><circle cx=\"68\" cy=\"120\" r=\"3.5\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị</span> này có <span class='kw' data-k='2'>đẳng cấu</span> không? Nếu không, <span class='kw' data-k='3'>lý do</span> là gì?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Yes, they are isomorphic",
      "C": "No, they are not isomorphic because they do not have the same number of vertices",
      "D": "No, they are not isomorphic because they do not have the same number of edges",
      "E": "No, they are not isomorphic because the graph on the right does not have a simple circuit of length 3"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Có, chúng đẳng cấu",
      "C": "Không đẳng cấu vì không có cùng số đỉnh",
      "D": "Không đẳng cấu vì không có cùng số cạnh",
      "E": "Không đẳng cấu vì đồ thị bên phải (dưới) không có chu trình đơn độ dài 3"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu phải có cùng số đỉnh, cùng số cạnh, cùng dãy bậc đỉnh và <strong>cùng số chu trình đơn độ dài 3 (tam giác)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả 2 đồ thị đều có 6 đỉnh, 8 cạnh, dãy bậc đều là <code>2, 2, 3, 3, 3, 3</code>.</li>\n<li><strong>Đồ thị thứ nhất (trên/trái):</strong> Có 2 chu trình độ dài 3 ở hai đầu trái và phải.</li>\n<li><strong>Đồ thị thứ hai (dưới/phải):</strong> Là đồ thị lưỡng phân (tô 2 màu xen kẽ quanh lục giác ngoài vẫn giữ nguyên 2 màu khác nhau ở 2 dây chéo) \\(\\implies\\) không chứa chu trình lẻ nào, đặc biệt <strong>không có chu trình độ dài 3</strong>!</li>\n<li><strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy giống số đỉnh, số cạnh, dãy bậc rồi chọn B:</strong> Luôn phải kiểm tra thêm <em>chu trình ngắn nhất (tam giác / tứ giác)</em>!</li>\n</ul>"
  },
  {
    "id": 172,
    "code": "[C10-BIP-01]",
    "codeNote": "Dạng mới — Nhận diện đồ thị lưỡng phân (Bipartite Graph)",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định đồ thị chuẩn nào là đồ thị lưỡng phân khi \\(n &gt; 3\\) lẻ.",
    "cheat": "Đồ thị siêu lập phương <strong><code>Q_n</code></strong> LUÔN là đồ thị lưỡng phân với mọi \\(n\\) (chia 2 phe: xâu có số bit 1 <em>chẵn</em> vs <em>lẻ</em>)! Còn \\(K_n, C_n, W_n\\) với \\(n\\) lẻ đều dính chu trình lẻ! <strong>Cheat Lỏ:</strong> <em>\"Thấy <code>n</code> lẻ hỏi lưỡng phân (Bipartite) thì chốt ngay <strong><code>Q_n</code></strong>!\"</em>",
    "q": "<p>Let \\(n &gt; 3\\), \\(n\\) is <span class='kw' data-k='1'>odd</span>. Which of the following <span class='kw' data-k='2'>graphs</span> is <span class='kw' data-k='3'>bipartite</span>?</p>",
    "viQ": "<p>Cho \\(n &gt; 3\\), \\(n\\) <span class='kw' data-k='1'>lẻ</span>. <span class='kw' data-k='2'>Đồ thị</span> nào sau đây là <span class='kw' data-k='3'>đồ thị lưỡng phân</span>?</p>",
    "options": {
      "A": "\\(Q_n\\)",
      "B": "\\(K_n\\)",
      "C": "\\(C_n\\)",
      "D": "\\(W_n\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý:</strong> Một đồ thị là lưỡng phân (<em>bipartite</em>) khi và chỉ khi nó <strong>không chứa chu trình độ dài lẻ</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>\\(Q_n\\):</strong> Chia các đỉnh (xâu nhị phân độ dài \\(n\\)) thành 2 tập: tập có số bit <code>1</code> chẵn và tập có số bit <code>1</code> lẻ. Mỗi cạnh đổi đúng 1 bit nên luôn nối đỉnh phe chẵn với đỉnh phe lẻ \\(\\implies\\) <strong>luôn lưỡng phân</strong>!</li>\n<li><strong>\\(K_n\\) (\\(n &gt; 3\\)):</strong> Luôn chứa tam giác \\(K_3\\) (chu trình độ dài 3) \\(\\implies\\) loại.</li>\n<li><strong>\\(C_n\\) (\\(n\\) lẻ):</strong> Chính nó là chu trình lẻ \\(\\implies\\) loại.</li>\n<li><strong>\\(W_n\\):</strong> Đồ thị bánh xe luôn chứa các hình tam giác ở vành \\(\\implies\\) loại.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(C_n\\) là lưỡng phân:</strong> \\(C_n\\) chỉ lưỡng phân khi \\(n\\) <em>chẵn</em>, đề cho \\(n\\) <em>lẻ</em> nên \\(C_n\\) bị loại!</li>\n</ul>"
  },
  {
    "id": 173,
    "code": "[C2-SEQ-01]",
    "codeNote": "Dạng mới — Tổng cấp số nhân lũy thừa của 2",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sequences &amp; Sums</em>)",
    "topic": "Tính tổng cấp số nhân \\(2 + 2^2 + \\dots + 2^9\\).",
    "cheat": "Nhớ nhanh \\(1 + 2 + \\dots + 2^9 = 2^{10} - 1 = 1023\\); ở đây thiếu số <code>1</code> ở đầu nên còn \\(1023 - 1 = \\mathbf{1022}\\)! Bấm Casio: <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">log (∑)</kbd> nhập <code>2^x</code> từ <code>x=1</code> tới <code>9</code> ra ngay <strong><code>1022</code></strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(2 + 2^2 + 2^3 + \\dots + 2^9\\).</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính</span> \\(2 + 2^2 + 2^3 + \\dots + 2^9\\).</p>",
    "options": {
      "A": "1021",
      "B": "1022",
      "C": "1023",
      "D": "1024"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức tổng cấp số nhân:</strong>\n  <div class=\"math-display\">\\[\\sum_{k=0}^{n} 2^k = 2^{n+1} - 1\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ta có \\(1 + 2 + 2^2 + \\dots + 2^9 = 2^{10} - 1 = 1024 - 1 = 1023\\).</li>\n<li>Trừ đi số hạng \\(2^0 = 1\\) ở đầu: \\(2 + 2^2 + \\dots + 2^9 = 1023 - 1 = \\mathbf{1022}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn nhầm C (1023):</strong> Tổng bắt đầu từ \\(2^1 = 2\\), không phải từ \\(2^0 = 1\\)!</li>\n</ul>"
  },
  {
    "id": 174,
    "code": "[C1-LOG-01]",
    "codeNote": "Cùng khuôn với Câu 110",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Phủ định mệnh đề hội (<em>De Morgan's Law</em>).",
    "cheat": "Mệnh đề gốc là <code>A AND B</code> (<em>both scored and assisted</em>). Phủ định De Morgan đổi <strong>AND thành OR</strong> và phủ định từng vế: <code>not score OR not assist</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>negation</span> of the following <span class='kw' data-k='2'>proposition</span>: \"Messi <span class='kw' data-k='3'>both scored and assisted</span> yesterday.\"</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>phủ định</span> của <span class='kw' data-k='2'>mệnh đề</span> sau: \"Hôm qua Messi <span class='kw' data-k='3'>vừa ghi bàn vừa kiến tạo</span>.\"</p>",
    "options": {
      "A": "Messi did not score or Messi did not assist yesterday.",
      "B": "Messi assisted but did not score yesterday.",
      "C": "Messi scored but did not assist yesterday.",
      "D": "Messi did not score and also did not assist yesterday."
    },
    "viOptions": {
      "A": "Hôm qua Messi không ghi bàn hoặc Messi không kiến tạo.",
      "B": "Hôm qua Messi có kiến tạo nhưng không ghi bàn.",
      "C": "Hôm qua Messi có ghi bàn nhưng không kiến tạo.",
      "D": "Hôm qua Messi không ghi bàn và cũng không kiến tạo."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Luật De Morgan:</strong> \\(\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đặt \\(p\\): \"Messi ghi bàn hôm qua\", \\(q\\): \"Messi kiến tạo hôm qua\".</li>\n<li>Mệnh đề gốc: \\(p \\land q\\).</li>\n<li>Phủ định: \\(\\neg p \\lor \\neg q\\) = \"Messi did not score <strong>or</strong> Messi did not assist yesterday.\" <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy phủ định kiểu đời thường (chọn nhầm D: <code>and</code>):</strong> Phủ định của <code>A và B</code> là <code>không A HOẶC không B</code>, không phải <code>không A VÀ không B</code>!</li>\n</ul>"
  },
  {
    "id": 175,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm độ dài đường đi ngắn nhất từ \\(G\\) đến \\(M\\) bằng thuật toán Dijkstra.",
    "cheat": "Nhìn hình tìm đường bậc thang toàn số <code>1</code>: <code>G → H (1) → K (1) → I (1) → M (3)</code> = <code>1 + 1 + 1 + 3 = 6</code>! Kiểm tra nhánh dưới <code>G→H(1)→K(1)→L(3)→M(2) = 7</code> (lâu hơn). Vậy ngắn nhất là <strong><code>6</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>length</span> of the <span class='kw' data-k='2'>shortest path</span> from \\(G\\) to \\(M\\).</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"350\" height=\"200\" viewBox=\"0 0 350 200\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e3a8a\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"45\" y1=\"32\" x2=\"115\" y2=\"32\"/>\n    <line x1=\"115\" y1=\"32\" x2=\"180\" y2=\"32\"/>\n    <line x1=\"45\" y1=\"32\" x2=\"118\" y2=\"85\"/>\n    <line x1=\"115\" y1=\"32\" x2=\"118\" y2=\"85\"/>\n    <line x1=\"118\" y1=\"85\" x2=\"180\" y2=\"32\"/>\n    <line x1=\"180\" y1=\"32\" x2=\"180\" y2=\"85\"/>\n    <line x1=\"118\" y1=\"85\" x2=\"180\" y2=\"85\"/>\n    <line x1=\"118\" y1=\"85\" x2=\"118\" y2=\"152\"/>\n    <line x1=\"180\" y1=\"85\" x2=\"118\" y2=\"152\"/>\n    <line x1=\"180\" y1=\"32\" x2=\"300\" y2=\"152\"/>\n    <line x1=\"180\" y1=\"85\" x2=\"300\" y2=\"152\"/>\n    <line x1=\"118\" y1=\"152\" x2=\"300\" y2=\"152\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"45\" cy=\"32\" r=\"4\"/><circle cx=\"115\" cy=\"32\" r=\"4\"/><circle cx=\"180\" cy=\"32\" r=\"4\"/>\n    <circle cx=\"118\" cy=\"85\" r=\"4\"/><circle cx=\"180\" cy=\"85\" r=\"4\"/>\n    <circle cx=\"118\" cy=\"152\" r=\"4\"/><circle cx=\"300\" cy=\"152\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"26\" y=\"34\">G</text><text x=\"110\" y=\"20\">H</text><text x=\"178\" y=\"20\">I</text>\n    <text x=\"98\" y=\"96\">K</text><text x=\"187\" y=\"84\">J</text>\n    <text x=\"104\" y=\"170\">L</text><text x=\"307\" y=\"165\">M</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"77\" y=\"26\">1</text><text x=\"145\" y=\"26\">8</text>\n    <text x=\"74\" y=\"70\">4</text><text x=\"104\" y=\"64\">1</text>\n    <text x=\"142\" y=\"54\">1</text><text x=\"186\" y=\"62\">2</text>\n    <text x=\"146\" y=\"80\">5</text><text x=\"105\" y=\"124\">3</text>\n    <text x=\"148\" y=\"128\">6</text><text x=\"242\" y=\"86\">3</text>\n    <text x=\"235\" y=\"128\">3</text><text x=\"208\" y=\"168\">2</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>độ dài</span> của <span class='kw' data-k='2'>đường đi ngắn nhất</span> từ \\(G\\) đến \\(M\\).</p>",
    "options": {
      "A": "6",
      "B": "8",
      "C": "7",
      "D": "9",
      "E": "5"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Dijkstra:</strong> Lần lượt cập nhật nhãn khoảng cách nhỏ nhất từ đỉnh xuất phát \\(G\\) và chốt đỉnh có khoảng cách nhỏ nhất ở mỗi bước.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo: \\(d(G) = 0\\).</li>\n<li>Từ <code>G</code>: \\(d(H)=1,\\; d(K)=4\\) \\(\\implies\\) chốt <strong><code>H (1)</code></strong>.</li>\n<li>Từ <code>H</code>: \\(d(K) = \\min(4, 1+1) = 2,\\; d(I) = 1+8 = 9\\) \\(\\implies\\) chốt <strong><code>K (2)</code></strong>.</li>\n<li>Từ <code>K</code>: \\(d(I) = \\min(9, 2+1) = 3,\\; d(J)=7,\\; d(L)=5\\) \\(\\implies\\) chốt <strong><code>I (3)</code></strong>.</li>\n<li>Từ <code>I</code>: \\(d(J) = \\min(7, 3+2)=5,\\; d(M) = 3 + 3 = \\mathbf{6}\\).</li>\n<li>Chốt <code>L (5)</code> và <code>J (5)</code> không cải thiện được \\(6\\) (vì \\(5+2=7 &gt; 6\\), \\(5+3=8 &gt; 6\\)).</li>\n<li>Vậy đường ngắn nhất là <code>G → H → K → I → M</code> có độ dài <strong>6</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đi chéo <code>K → I (1)</code>:</strong> Nhiều bạn đi thẳng <code>G → H → I</code> (<code>1 + 8 = 9</code>) hoặc <code>G → H → K → L → M</code> (<code>7</code>) mà bỏ mất cạnh chéo trọng số 1!</li>\n</ul>"
  },
  {
    "id": 176,
    "code": "[C11-MAR-03]",
    "codeNote": "Cùng khuôn với Câu 63, 134",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm số đỉnh trong (<em>internal vertices</em>) tối đa của cây 3-phân đầy đủ chiều cao 3.",
    "cheat": "Tối đa khi cây <strong>phủ kín mọi tầng</strong> từ 0 đến \\(h-1 = 2\\): \\(1 + 3 + 3^2 = \\mathbf{13}\\)! Bấm Casio: <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">x²</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>13</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Max internal vertices của cây m-phân cao h = <code>1 + m + ... + m^(h-1)</code>!\"</em>",
    "q": "<p>Find the <span class='kw' data-k='1'>maximum number</span> of <span class='kw' data-k='2'>internal vertices</span> of a <span class='kw' data-k='3'>full 3-ary tree of height 3</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số lượng tối đa</span> các <span class='kw' data-k='2'>đỉnh trong</span> của một <span class='kw' data-k='3'>cây 3-phân đầy đủ có chiều cao 3</span>.</p>",
    "options": {
      "A": "13",
      "B": "17",
      "C": "19",
      "D": "21"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một cây \\(m\\)-phân có chiều cao \\(h\\) đạt số đỉnh trong tối đa khi mọi đỉnh ở các mức \\(0, 1, \\dots, h-1\\) đều có đúng \\(m\\) con:\n  <div class=\"math-display\">\\[i_{\\max} = 1 + m + m^2 + \\dots + m^{h-1} = \\frac{m^h - 1}{m - 1}\\]</div>\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(m = 3, h = 3\\):</li>\n<li>\\(i_{\\max} = 1 + 3 + 3^2 = 1 + 3 + 9 = \\mathbf{13}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính luôn tầng lá (tầng 3):</strong> Nếu cộng thêm \\(3^3 = 27\\) sẽ ra <em>tổng số đỉnh</em> (40), còn đỉnh ở tầng cuối là <strong>lá</strong> chứ không phải đỉnh trong!</li>\n</ul>"
  },
  {
    "id": 177,
    "code": "[C11-KRU-01]",
    "codeNote": "Cùng khuôn với Câu 114, 159, 162",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung nhỏ nhất (<em>MST</em>) bằng thuật toán Kruskal.",
    "cheat": "Kruskal nhặt cạnh từ nhỏ đến lớn: <code>1</code> (<strong>CE</strong>, <strong>DZ</strong>) \\(\\to\\) <code>2</code> (<strong>AB</strong>, <strong>BC</strong>) \\(\\to\\) <code>3</code> (<strong>BD</strong> — đủ 5 cạnh nối 6 đỉnh, không tạo chu trình!) \\(\\implies\\) <strong>Chọn B</strong>! <strong>Cheat Lỏ:</strong> <em>\"Kruskal nhặt 2 cạnh số 1 trước là <code>CE, DZ</code> (loại ngay A, E); rồi tới <code>AB, BC</code>, cuối cùng nối 2 cụm bằng <code>BD</code> (BE đứng sau BD)!\"</em>",
    "q": "<p>Using <span class='kw' data-k='1'>Kruskal's algorithm</span> to find a <span class='kw' data-k='2'>minimal spanning tree</span>. What is the <span class='kw' data-k='3'>list of edges chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"190\" viewBox=\"0 0 340 190\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"35\"/>\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"35\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"155\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"215\" y1=\"35\" x2=\"285\" y2=\"95\"/>\n    <line x1=\"215\" y1=\"155\" x2=\"285\" y2=\"95\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"45\" cy=\"95\" r=\"7\"/><circle cx=\"105\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"105\" cy=\"155\" r=\"7\"/><circle cx=\"215\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"215\" cy=\"155\" r=\"7\"/><circle cx=\"285\" cy=\"95\" r=\"7\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"100\">A</text><text x=\"95\" y=\"22\">B</text>\n    <text x=\"95\" y=\"176\">C</text><text x=\"212\" y=\"22\">D</text>\n    <text x=\"214\" y=\"176\">E</text><text x=\"296\" y=\"100\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"64\" y=\"58\">2</text><text x=\"64\" y=\"138\">6</text>\n    <text x=\"90\" y=\"98\">2</text><text x=\"158\" y=\"28\">3</text>\n    <text x=\"148\" y=\"106\">3</text><text x=\"158\" y=\"172\">1</text>\n    <text x=\"200\" y=\"98\">4</text><text x=\"255\" y=\"58\">1</text>\n    <text x=\"255\" y=\"138\">4</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Sử dụng <span class='kw' data-k='1'>thuật toán Kruskal</span> để tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span>. <span class='kw' data-k='3'>Danh sách các cạnh được chọn</span> là gì?</p>",
    "options": {
      "A": "CE, BC, AB, BD, DZ",
      "B": "CE, DZ, AB, BC, BD",
      "C": "None of the other choices is correct",
      "D": "CE, DZ, AB, BC, BE",
      "E": "CE, BC, AB, DZ, BD"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Kruskal:</strong> Sắp xếp các cạnh theo trọng số tăng dần (nếu bằng trọng số thì ưu tiên thứ tự chữ cái), lần lượt thêm cạnh không tạo chu trình đến khi đủ \\(n - 1 = 5\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trọng số 1: chọn <strong><code>CE</code></strong>, <strong><code>DZ</code></strong>.</li>\n<li>Trọng số 2: chọn <strong><code>AB</code></strong>, <strong><code>BC</code></strong>.</li>\n<li>Trọng số 3 (<code>BD</code> đứng trước <code>BE</code> theo bảng chữ cái): chọn <strong><code>BD</code></strong> (nối 2 cụm <code>{A,B,C,E}</code> và <code>{D,Z}</code>).</li>\n<li>Danh sách cạnh: <code>CE, DZ, AB, BC, BD</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm hình với Câu 159 (Prim):</strong> Ở đây trọng số cạnh <code>DZ = 1</code> (không phải 2) và thuật toán là <strong>Kruskal</strong> nên <code>DZ</code> được chọn ngay sau <code>CE</code>!</li>\n</ul>"
  },
  {
    "id": 178,
    "code": "[C10-DEG-02]",
    "codeNote": "Cùng khuôn với Câu 19, 108",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Áp dụng Định lý Bắt tay (<em>Handshaking Theorem</em>) tính số cạnh.",
    "cheat": "12 đỉnh: 2 đỉnh bậc 3, còn lại 10 đỉnh bậc 4. Bấm Casio: <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">10</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>23</code></strong>! <strong>Cheat Lỏ:</strong> <em>\"Số cạnh = Tổng bậc chia 2 = <code>(6 + 40)/2 = 23</code>!\"</em>",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>graph</span> with <span class='kw' data-k='2'>12 vertices</span> such that two of the vertices are of <span class='kw' data-k='3'>degree 3</span> and the remaining vertices are of <span class='kw' data-k='4'>degree 4</span>. How many <span class='kw' data-k='5'>edges</span> does \\(G\\) have?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>đồ thị</span> \\(G\\) có <span class='kw' data-k='2'>12 đỉnh</span> sao cho có 2 đỉnh <span class='kw' data-k='3'>bậc 3</span> và các đỉnh còn lại có <span class='kw' data-k='4'>bậc 4</span>. \\(G\\) có bao nhiêu <span class='kw' data-k='5'>cạnh</span>?</p>",
    "options": {
      "A": "20",
      "B": "21",
      "C": "22",
      "D": "23",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý Bắt tay:</strong> \\(\\sum \\deg(v) = 2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng bậc: \\(2 \\times 3 + (12 - 2) \\times 4 = 6 + 40 = 46\\).</li>\n<li>Số cạnh: \\(|E| = \\frac{46}{2} = \\mathbf{23}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm số đỉnh còn lại:</strong> 12 đỉnh trừ 2 đỉnh bậc 3 còn <strong>10 đỉnh</strong> bậc 4 (không phải 12 đỉnh bậc 4).</li>\n</ul>"
  },
  {
    "id": 179,
    "code": "[C3-MRG-01]",
    "codeNote": "Cùng khuôn với Câu 140, 169",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh khi trộn hai danh sách đã sắp xếp (<em>Merge</em>).",
    "cheat": "Tổng <code>4 + 2 = 6</code> số; danh sách 2 kết thúc ở <code>4</code> nên bên danh sách 1 còn thừa <strong>2 số</strong> <code>5, 6</code> không cần so sánh \\(\\implies 6 - 2 = \\mathbf{4}\\)! <strong>Cheat Lỏ:</strong> <em>\"Tổng phần tử (6) − Số phần tử đuôi còn sót (2) = 4!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are needed to <span class='kw' data-k='2'>merge</span> two <span class='kw' data-k='3'>ordered lists</span>: <code>[2, 3, 5, 6]</code> and <code>[1, 4]</code> to an increasingly ordered list?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>trộn</span> hai <span class='kw' data-k='3'>danh sách đã sắp xếp</span>: <code>[2, 3, 5, 6]</code> và <code>[1, 4]</code> thành một danh sách tăng dần?</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi phép so sánh xuất ra 1 phần tử; phần đuôi còn lại sau khi 1 danh sách cạn không tốn phép so sánh nào.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(1) <code>2</code> vs <code>1</code> \\(\\to\\) lấy <code>1</code></li>\n<li>(2) <code>2</code> vs <code>4</code> \\(\\to\\) lấy <code>2</code></li>\n<li>(3) <code>3</code> vs <code>4</code> \\(\\to\\) lấy <code>3</code></li>\n<li>(4) <code>5</code> vs <code>4</code> \\(\\to\\) lấy <code>4</code> (danh sách 2 hết, chép thẳng <code>5, 6</code>).</li>\n<li>Tổng <strong>4</strong> phép so sánh. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy <code>m + n - 1 = 5</code>:</strong> Ở đây có 2 phần tử cuối <code>5, 6</code> không cần so sánh nên chỉ tốn 4 phép.</li>\n</ul>"
  },
  {
    "id": 180,
    "code": "[C2-INJ-01]",
    "codeNote": "Cùng khuôn với Câu 113",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Kiểm tra tính đơn ánh (<em>one-to-one</em>) và toàn ánh (<em>onto</em>) của hàm \\(\\mathbb{Z} \\to \\mathbb{N}\\).",
    "cheat": "<code>n ≤ 0</code> ra toàn số <strong>chẵn</strong> (<code>0, 2, 4...</code>); <code>n &gt; 0</code> ra số <strong>lẻ từ 3 trở lên</strong> (<code>3, 5, 7...</code>). Không bao giờ ra số <strong><code>1</code></strong> \\(\\implies\\) <strong>KHÔNG toàn ánh (not onto)</strong>, nhưng không trùng nhau nên <strong>đơn ánh (one-to-one)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(f : \\mathbb{Z} \\to \\mathbb{N}\\) be the <span class='kw' data-k='1'>function</span> defined as follows: \\[f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n + 1, & n > 0 \\end{cases}\\] Choose the <span class='kw' data-k='2'>correct answer</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>hàm số</span> \\(f : \\mathbb{Z} \\to \\mathbb{N}\\) được định nghĩa như sau: \\[f(n) = \\begin{cases} -2n, & n \\le 0 \\\\ 2n + 1, & n > 0 \\end{cases}\\] Chọn <span class='kw' data-k='2'>đáp án đúng</span>.</p>",
    "options": {
      "A": "f is one-to-one but not onto.",
      "B": "f is onto but not one-to-one.",
      "C": "f is both one-to-one and onto.",
      "D": "f is neither one-to-one nor onto."
    },
    "viOptions": {
      "A": "f đơn ánh nhưng không toàn ánh.",
      "B": "f toàn ánh nhưng không đơn ánh.",
      "C": "f vừa đơn ánh vừa toàn ánh (song ánh).",
      "D": "f không đơn ánh cũng không toàn ánh."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đơn ánh (1-1):</strong> Các đầu ra phân biệt với mọi \\(n_1 \\neq n_2\\).</li>\n<li><strong>Toàn ánh (Onto):</strong> Mọi phần tử trong tập đích \\(\\mathbb{N}\\) đều phải có ít nhất 1 tạo ảnh \\(n \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Xét đơn ánh:</strong> Nhánh \\(n \\le 0\\) chỉ cho số chẵn (\\(0, 2, 4, \\dots\\)); nhánh \\(n &gt; 0\\) chỉ cho số lẻ (\\(3, 5, 7, \\dots\\)). Hai nhánh không giao nhau và mỗi nhánh đều đơn điệu ngặt \\(\\implies\\) <strong>đơn ánh</strong>.</li>\n<li><strong>Xét toàn ánh:</strong> Xét phần tử \\(1 \\in \\mathbb{N}\\): không có \\(n \\in \\mathbb{Z}\\) nào để \\(-2n = 1\\) hay \\(2n + 1 = 1\\) (vì nhánh dưới đòi \\(n &gt; 0\\)) \\(\\implies\\) <strong>không toàn ánh</strong>!</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng song ánh (chọn nhầm C):</strong> Nếu đề viết \\(2n - 1\\) cho \\(n &gt; 0\\) thì mới phủ được số <code>1</code>; ở đây viết \\(2n + 1\\) nên bỏ sót mất số <code>1</code>!</li>\n</ul>"
  },
  {
    "id": 181,
    "code": "[C2-FUN-02]",
    "codeNote": "Dạng mới — Kiểm tra quy tắc nào là hàm số hợp lệ",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Kiểm tra điều kiện xác định và tập giá trị để một quy tắc là hàm số.",
    "cheat": "Muốn là hàm từ \\(\\mathbb{Z}\\) thì mẫu số không được bằng 0 tại số nguyên nào (loại <code>x² - 4</code> vì <code>x = ±2</code> chia cho 0!), và kết quả phải rơi đúng tập đích (loại <code>Z → Z</code> vì <code>1/(x²-5)</code> ra phân số!) \\(\\implies\\) Chỉ có <strong><code>(i)</code></strong> đúng \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>rules</span> are <span class='kw' data-k='2'>functions</span>?</p><p>(i) \\(f : \\mathbb{Z} \\to \\mathbb{R},\\quad f(x) = 1/(x^2 - 5)\\)<br>(ii) \\(f : \\mathbb{Z} \\to \\mathbb{Z},\\quad f(x) = 1/(x^2 - 5)\\)<br>(iii) \\(f : \\mathbb{Z} \\to \\mathbb{Z},\\quad f(x) = 1/(x^2 - 4)\\)<br>(iv) \\(f : \\mathbb{Z} \\to \\mathbb{R},\\quad f(x) = 1/(x^2 - 4)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Quy tắc</span> nào sau đây là <span class='kw' data-k='2'>hàm số</span>?</p><p>(i) \\(f : \\mathbb{Z} \\to \\mathbb{R},\\quad f(x) = 1/(x^2 - 5)\\)<br>(ii) \\(f : \\mathbb{Z} \\to \\mathbb{Z},\\quad f(x) = 1/(x^2 - 5)\\)<br>(iii) \\(f : \\mathbb{Z} \\to \\mathbb{Z},\\quad f(x) = 1/(x^2 - 4)\\)<br>(iv) \\(f : \\mathbb{Z} \\to \\mathbb{R},\\quad f(x) = 1/(x^2 - 4)\\)</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy tắc \\(f: A \\to B\\) là hàm số khi với <em>mọi</em> \\(x \\in A\\), \\(f(x)\\) đều xác định (mẫu khác 0) và cho ra duy nhất 1 giá trị thuộc \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Với mọi \\(x \\in \\mathbb{Z}\\), \\(x^2 \\neq 5\\) nên mẫu luôn khác 0, và \\(1/(x^2-5) \\in \\mathbb{R}\\) \\(\\implies\\) <strong>Hàm số hợp lệ!</strong></li>\n<li><strong>(ii):</strong> Tại \\(x = 0\\), \\(f(0) = -1/5 \\notin \\mathbb{Z}\\) \\(\\implies\\) loại.</li>\n<li><strong>(iii), (iv):</strong> Tại \\(x = 2 \\in \\mathbb{Z}\\), mẫu \\(2^2 - 4 = 0\\) (không xác định) \\(\\implies\\) loại.</li>\n<li><strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không kiểm tra tập đích \\(\\mathbb{Z}\\) vs \\(\\mathbb{R}\\):</strong> Nhớ kiểm tra cả 2 điều kiện: <em>không chia 0</em> và <em>kết quả nằm trong tập đích</em>.</li>\n</ul>"
  },
  {
    "id": 182,
    "code": "[C3-MRG-01]",
    "codeNote": "Cùng khuôn với Câu 140, 169, 179",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh khi trộn hai danh sách đã sắp xếp (<em>Merge</em>).",
    "cheat": "Tổng <code>6 + 4 = 10</code> số; danh sách 2 kết thúc ở <code>9</code> nên danh sách 1 chỉ còn thừa đúng <strong>1 số</strong> <code>10</code> không cần so sánh \\(\\implies 10 - 1 = \\mathbf{9}\\)! <strong>Cheat Lỏ:</strong> <em>\"Tổng phần tử (10) − Số phần tử đuôi còn sót (1) = 9!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are needed to <span class='kw' data-k='2'>merge</span> the two <span class='kw' data-k='3'>lists</span> <code>1, 3, 5, 7, 8, 10</code> and <code>2, 4, 6, 9</code>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>trộn</span> hai <span class='kw' data-k='3'>danh sách</span> <code>1, 3, 5, 7, 8, 10</code> và <code>2, 4, 6, 9</code>?</p>",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "10"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi phép so sánh đưa 1 phần tử vào kết quả; phần đuôi còn sót lại sau khi 1 trong 2 danh sách cạn sạch được chép thẳng không cần so sánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng số phần tử: \\(6 + 4 = 10\\).</li>\n<li>Khi phần tử cuối <code>9</code> của danh sách 2 được chọn (sau phép so sánh <code>10</code> vs <code>9</code>), danh sách 1 chỉ còn lại 1 phần tử <code>10</code> được chép thẳng.</li>\n<li>Số phép so sánh = \\(10 - 1 = \\mathbf{9}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy luôn tổng 10:</strong> Luôn trừ ít nhất 1 phần tử cuối cùng (vì luôn có ít nhất 1 phần tử còn sót lại khi danh sách kia hết).</li>\n</ul>"
  },
  {
    "id": 183,
    "code": "[C3-PSE-02]",
    "codeNote": "Cùng khuôn với Câu 146",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Chạy tay mã giả tìm vị trí đầu tiên có 2 phần tử liên tiếp bằng nhau.",
    "cheat": "<code>while (a_i != a_{i+1})</code> tức là lặp khi 2 số liên tiếp <em>khác nhau</em>; vừa gặp 2 số liên tiếp <strong>bằng nhau</strong> thì dừng và in <code>i</code>! Dãy <code>{1, 3, 5, 5, ...}</code> có <code>a_3 = a_4 = 5</code> \\(\\implies\\) dừng ở <code>i = 3</code> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span>:</p><pre class='code-box'>Procedure tt(a_1, a_2, ..., a_n integers)\n    i := 1\n    while (i <= n) and (a_i != a_{i+1}) do\n        i := i + 1\n    if i > n then print(0)\n    else print(i)</pre><p>If the <span class='kw' data-k='2'>input</span> is the list <code>{1, 3, 5, 5, 4, 4, 4, 6, 9}</code>, what is the <span class='kw' data-k='3'>output</span>?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span>:</p><pre class='code-box'>Procedure tt(a_1, a_2, ..., a_n integers)\n    i := 1\n    while (i <= n) and (a_i != a_{i+1}) do\n        i := i + 1\n    if i > n then print(0)\n    else print(i)</pre><p>Nếu <span class='kw' data-k='2'>đầu vào</span> là danh sách <code>{1, 3, 5, 5, 4, 4, 4, 6, 9}</code> thì <span class='kw' data-k='3'>đầu ra</span> là gì?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "4",
      "C": "1",
      "D": "3",
      "E": "5",
      "F": "0"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vòng lặp <code>while</code> tăng <code>i</code> chừng nào <code>a_i != a_{i+1}</code>. Khi gặp cặp đầu tiên thỏa <code>a_i = a_{i+1}</code>, vòng lặp dừng và in ra chỉ số <code>i</code> (đánh số từ 1).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>i = 1</code>: <code>a_1 = 1 != a_2 = 3</code> \\(\\to\\) <code>i = 2</code>.</li>\n<li><code>i = 2</code>: <code>a_2 = 3 != a_3 = 5</code> \\(\\to\\) <code>i = 3</code>.</li>\n<li><code>i = 3</code>: <code>a_3 = 5 == a_4 = 5</code> \\(\\to\\) dừng <code>while</code>!</li>\n<li>In ra <code>i = 3</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy in ra giá trị <code>5</code> (chọn nhầm E) hoặc đếm từ 0:</strong> Trong giả mã MAD101, mảng luôn đánh chỉ số từ <code>1</code> (<code>a_1, ..., a_n</code>) và lệnh là <code>print(i)</code> (chỉ số), không phải <code>print(a_i)</code>!</li>\n</ul>"
  },
  {
    "id": 184,
    "code": "[C11-EXP-03]",
    "codeNote": "Cùng khuôn với Câu 24, 36, 91, 144",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix / RPN</em>).",
    "cheat": "Đọc từ <strong>trái sang phải</strong>: gặp <code>6 7 -</code> là <code>6 - 7 = -1</code>; gặp <code>5 (-1) *</code> là <code>5 × (-1) = -5</code>! Bấm Casio: <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">7</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>-5</code></strong>!",
    "q": "<p>Compute the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>postfix notation</span>: <code>5 6 7 - *</code></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức hậu tố</span>: <code>5 6 7 - *</code></p>",
    "options": {
      "A": "5",
      "B": "-5",
      "C": "37",
      "D": "None of the other choices is correct",
      "E": "-37"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Postfix:</strong> Đọc từ trái sang phải; gặp toán tử thì lấy 2 toán hạng ngay trước nó theo đúng thứ tự trái-phải để tính.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bước 1: <code>6 7 -</code> \\(= 6 - 7 = -1\\).</li>\n<li>Bước 2: <code>5 (-1) *</code> \\(= 5 \\times (-1) = \\mathbf{-5}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược phép trừ (<code>7 - 6 = 1</code>):</strong> Trong Stack hậu tố, số đẩy vào trước (<code>6</code>) nằm bên <em>trái</em> dấu trừ!</li>\n</ul>"
  },
  {
    "id": 185,
    "code": "[C1-LOG-02]",
    "codeNote": "Cùng khuôn với Câu 110",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Tìm biểu thức logic tương ứng với bảng chân trị cho trước.",
    "cheat": "Bảng chỉ ra <code>F</code> duy nhất ở hàng <code>(F, F)</code> \\(\\implies\\) chính là phép tuyển <code>p ∨ q</code>! Nhớ công thức đổi: <code>p ∨ q ≡ ¬p → q</code> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>proposition</span> with the given <span class='kw' data-k='2'>truth table</span>:</p><table class='tt-table'><thead><tr><th>p</th><th>q</th><th>?</th></tr></thead><tbody><tr><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>F</td></tr></tbody></table><p>(i) \\(p \\to q\\) &nbsp; (ii) \\(q \\to p\\) &nbsp; (iii) \\(p \\to \\neg q\\) &nbsp; (iv) \\(\\neg p \\to q\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>mệnh đề</span> có <span class='kw' data-k='2'>bảng chân trị</span> như trên:</p>",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép kéo theo \\(A \\to B\\) chỉ sai khi \\(A = T\\) và \\(B = F\\).</li>\n<li>Bảng đã cho chỉ sai ở hàng \\(p = F, q = F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử <strong>(iv) \\(\\neg p \\to q\\)</strong>: chỉ sai khi \\(\\neg p = T\\) (tức \\(p = F\\)) và \\(q = F\\) \\(\\implies\\) khớp hoàn toàn với cả 4 hàng!</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang (i) \\(p \\to q\\):</strong> \\(p \\to q\\) sai ở hàng <code>(T, F)</code> chứ không phải <code>(F, F)</code>!</li>\n</ul>"
  },
  {
    "id": 186,
    "code": "[C6-INC-01]",
    "codeNote": "Cùng khuôn với Câu 130",
    "chapterTitle": "Chương 6 - Đếm &amp; Tổ hợp (<em>Counting &amp; Inclusion-Exclusion</em>)",
    "topic": "Đếm số nguyên dương không vượt quá 2016 chia hết cho 7 hoặc 9.",
    "cheat": "Bấm Casio: <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">7</kbd> <kbd class=\"casio-key\">=</kbd> (<code>288</code>); <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">9</kbd> <kbd class=\"casio-key\">=</kbd> (<code>224</code>); <kbd class=\"casio-key\">2016</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">63</kbd> <kbd class=\"casio-key\">=</kbd> (<code>32</code>). Rồi <kbd class=\"casio-key\">288</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">224</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">32</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>480</code></strong>!",
    "q": "<p>Find the number of <span class='kw' data-k='1'>positive integers</span> that <span class='kw' data-k='2'>do not exceed 2016</span> and are <span class='kw' data-k='3'>divisible by 7 or 9</span>.</p>",
    "viQ": "<p>Tìm số lượng <span class='kw' data-k='1'>số nguyên dương</span> <span class='kw' data-k='2'>không vượt quá 2016</span> và <span class='kw' data-k='3'>chia hết cho 7 hoặc 9</span>.</p>",
    "options": {
      "A": "512",
      "B": "288",
      "C": "224",
      "D": "480",
      "E": "64",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nguyên lý bù trừ:</strong> \\(|A_7 \\cup A_9| = \\lfloor N/7 \\rfloor + \\lfloor N/9 \\rfloor - \\lfloor N/\\text{lcm}(7,9) \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chia hết cho 7: \\(\\lfloor 2016 / 7 \\rfloor = 288\\).</li>\n<li>Chia hết cho 9: \\(\\lfloor 2016 / 9 \\rfloor = 224\\).</li>\n<li>Chia hết cho cả 7 và 9 (tức 63): \\(\\lfloor 2016 / 63 \\rfloor = 32\\).</li>\n<li>Tổng: \\(288 + 224 - 32 = \\mathbf{480}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trừ phần giao (chọn nhầm A: 512):</strong> <code>288 + 224 = 512</code> chưa trừ đi 32 bội chung của 63!</li>\n</ul>"
  },
  {
    "id": 187,
    "code": "[C3-PSE-01]",
    "codeNote": "Cùng khuôn với Câu 146, 183",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đọc hiểu mã giả đếm số phần tử âm trong dãy.",
    "cheat": "<code>if a_i &lt; 0 then d := d + 1</code>: cứ gặp số âm (<code>&lt; 0</code>) là tăng biến đếm <code>d</code> lên <code>1</code> \\(\\implies\\) <strong>Số lượng phần tử âm</strong> (<em>The number of negative elements</em>) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>algorithm</span>?</p><pre class='code-box'>procedure tt(a_1, a_2, ..., a_n: integers)\n    d := 0\n    For i := 1 to n do\n        if a_i < 0 then d := d + 1\n    Print(d)</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Đầu ra</span> của <span class='kw' data-k='2'>thuật toán</span> là gì?</p><pre class='code-box'>procedure tt(a_1, a_2, ..., a_n: integers)\n    d := 0\n    For i := 1 to n do\n        if a_i < 0 then d := d + 1\n    Print(d)</pre>",
    "options": {
      "A": "The number of elements in a list of integers",
      "B": "The sum of all negative elements in a list of integers",
      "C": "The number of negative elements in a list of integers",
      "D": "The sum of all numbers in a list of integers",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Số lượng phần tử trong danh sách số nguyên",
      "B": "Tổng của tất cả các phần tử âm trong danh sách số nguyên",
      "C": "Số lượng phần tử âm trong danh sách số nguyên",
      "D": "Tổng của tất cả các số trong danh sách số nguyên",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo <code>d := 0</code>, tăng <code>d := d + 1</code> mỗi khi điều kiện <code>a_i &lt; 0</code> thỏa mãn \\(\\implies\\) <code>d</code> đóng vai trò biến <strong>đếm</strong> số phần tử âm.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì cộng thêm <code>1</code> (chứ không phải cộng <code>a_i</code>) nên kết quả là <strong>số lượng</strong> các phần tử âm. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm B (The sum of...):</strong> Nếu tính tổng thì phải viết <code>d := d + a_i</code>, còn <code>d := d + 1</code> là đếm số lượng!</li>\n</ul>"
  },
  {
    "id": 188,
    "code": "[C10-ISO-01]",
    "codeNote": "Cùng khuôn với Câu 13, 38, 127, 155, 171",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị 7 đỉnh qua quan hệ kề của các đỉnh bậc 2.",
    "cheat": "Cả hai hình đều có đúng <strong>2 đỉnh bậc 2</strong>! Ở hình trái, 2 đỉnh bậc 2 nằm <strong>kề nhau</strong> (góc trên-phải và góc phải); ở hình phải, 2 đỉnh bậc 2 nằm <strong>đối diện nhau</strong> (không kề nhau!) \\(\\implies\\) <strong>Không đẳng cấu</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>isomorphic</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"175\" height=\"150\" viewBox=\"0 0 175 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"22,75 55,22 120,22 153,75 120,128 55,128\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"22\" y2=\"75\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"55\" y2=\"22\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"55\" y2=\"128\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"120\" y2=\"128\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"22\" cy=\"75\" r=\"3.5\"/><circle cx=\"55\" cy=\"22\" r=\"3.5\"/><circle cx=\"120\" cy=\"22\" r=\"3.5\"/>\n    <circle cx=\"153\" cy=\"75\" r=\"3.5\"/><circle cx=\"120\" cy=\"128\" r=\"3.5\"/><circle cx=\"55\" cy=\"128\" r=\"3.5\"/>\n    <circle cx=\"87\" cy=\"75\" r=\"3.5\"/>\n  </g>\n</svg>\n<svg width=\"175\" height=\"150\" viewBox=\"0 0 175 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"22,75 55,22 120,22 153,75 120,128 55,128\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"22\" y2=\"75\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"55\" y2=\"22\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"153\" y2=\"75\"/>\n    <line x1=\"87\" y1=\"75\" x2=\"120\" y2=\"128\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"22\" cy=\"75\" r=\"3.5\"/><circle cx=\"55\" cy=\"22\" r=\"3.5\"/><circle cx=\"120\" cy=\"22\" r=\"3.5\"/>\n    <circle cx=\"153\" cy=\"75\" r=\"3.5\"/><circle cx=\"120\" cy=\"128\" r=\"3.5\"/><circle cx=\"55\" cy=\"128\" r=\"3.5\"/>\n    <circle cx=\"87\" cy=\"75\" r=\"3.5\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị</span> này có <span class='kw' data-k='2'>đẳng cấu</span> không?</p>",
    "options": {
      "A": "They are not isomorphic",
      "B": "They are isomorphic because they have the same number of edges",
      "C": "They are isomorphic because they have the same number of vertices of degree 3",
      "D": "They are isomorphic because they have the same number of circuits of length 3"
    },
    "viOptions": {
      "A": "Chúng không đẳng cấu",
      "B": "Chúng đẳng cấu vì có cùng số cạnh",
      "C": "Chúng đẳng cấu vì có cùng số đỉnh bậc 3",
      "D": "Chúng đẳng cấu vì có cùng số chu trình độ dài 3"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu phải bảo toàn cấu trúc kề giữa các đỉnh cùng bậc (ví dụ: hai đỉnh bậc 2 kề nhau hay không).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả 2 đồ thị đều có dãy bậc <code>4, 3, 3, 3, 3, 2, 2</code>.</li>\n<li><strong>Hình trái:</strong> Hai đỉnh bậc 2 (góc trên-phải và góc phải) <strong>kề nhau</strong> (nối trực tiếp bởi 1 cạnh).</li>\n<li><strong>Hình phải:</strong> Hai đỉnh bậc 2 (góc trên-phải và góc dưới-trái) <strong>không kề nhau</strong> (nằm đối xứng qua tâm).</li>\n<li>Do đó chúng không đẳng cấu. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tin vào các điều kiện cần (B, C, D):</strong> Có cùng số cạnh, số đỉnh bậc 3 hay số tam giác không bao giờ <em>đủ</em> để kết luận hai đồ thị đẳng cấu!</li>\n</ul>"
  },
  {
    "id": 189,
    "code": "[C3-BIG-02]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128, 152, 164",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho phân thức hữu tỉ \\(f(x) = O(x^n)\\).",
    "cheat": "Nhìn bậc cao nhất: tử có \\((x^3)^2 = x^6\\), mẫu có \\((2x)^2 = 4x^2\\). Chia nhau: \\(x^6 / x^2 = x^4\\) \\(\\implies n = \\mathbf{4}\\)! <strong>Cheat Lỏ:</strong> <em>\"Lấy bậc to nhất của Tử trừ bậc to nhất của Mẫu: <code>3×2 - 1×2 = 4</code>!\"</em>",
    "q": "<p>Find the <span class='kw' data-k='1'>least integer</span> \\(n\\) such that \\(f(x) = O(x^n)\\), \\[f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên nhỏ nhất</span> \\(n\\) sao cho \\(f(x) = O(x^n)\\), \\[f(x) = \\frac{(x^3 + 7x^2 + 3)^2}{(2x + 1)^2}\\]</p>",
    "options": {
      "A": "1",
      "B": "3",
      "C": "4",
      "D": "None of the other choices is correct",
      "E": "2"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bậc của phân thức đa thức \\(\\frac{P(x)}{Q(x)}\\) bằng \\(\\deg(P) - \\deg(Q)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tử số có bậc cao nhất là \\((x^3)^2 = x^6\\) (bậc 6).</li>\n<li>Mẫu số có bậc cao nhất là \\((2x)^2 = 4x^2\\) (bậc 2).</li>\n<li>Do đó \\(f(x) \\sim \\frac{1}{4} x^{6-2} = \\frac{1}{4} x^4 = O(x^4)\\) \\(\\implies\\) số nguyên nhỏ nhất là \\(n = \\mathbf{4}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên bình phương ở tử hoặc mẫu:</strong> Phải nhân đôi số mũ bên trong ngoặc lên trước khi trừ!</li>\n</ul>"
  },
  {
    "id": 190,
    "code": "[C5-IND-01]",
    "codeNote": "Cùng khuôn với Câu 67, 132",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Sắp xếp đúng thứ tự các bước chứng minh bằng quy nạp mạnh.",
    "cheat": "Quy nạp chuẩn 4 bước: <strong>Base case (2)</strong> \\(\\to\\) <strong>Giả thiết quy nạp (1)</strong> \\(\\to\\) <strong>Bước quy nạp k+1 (4)</strong> \\(\\to\\) <strong>Kết luận So for all... (3)</strong> \\(\\implies\\) <code>2, 1, 4, 3</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>correct order</span> of the <span class='kw' data-k='2'>steps of the proof by induction</span> of the following problem:</p><p>Problem: Prove that for all \\(n \\ge 12\\) we have \\(n = 4a + 5b\\) with \\(a, b\\) non-negative integers.</p><p>Step 1: Suppose for some \\(k \\ge 16\\) we have \\(n = 4x + 5y\\) with \\(x, y\\) non-negative integers for all \\(n \\le k\\).<br>Step 2: \\(n = 12\\) we have \\(12 = 4\\times 3 + 5\\times 0\\), \\(n = 13 \\dots\\), \\(n = 14 \\dots\\), \\(n = 15 \\dots\\)<br>Step 3: So for all \\(n \\ge 12\\) we have \\(n = 4a + 5b\\) with \\(a, b\\) non-negative integers.<br>Step 4: For \\(n = k+1\\) we have \\(k+1 = 1\\times 4 + (k-3)\\). Since \\(12 \\le k-3 &lt; k\\), by induction hypothesis \\(k-3 = 4a + 5b\\), then \\(k+1 = 4(a+1) + 5b\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>thứ tự đúng</span> của các <span class='kw' data-k='2'>bước chứng minh quy nạp</span> cho bài toán trên.</p>",
    "options": {
      "A": "2, 1, 4, 3",
      "B": "1, 2, 4, 3",
      "C": "2, 1, 3, 4",
      "D": "1, 2, 3, 4"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Cấu trúc chứng minh quy nạp mạnh:</strong>\n  <br>1. <em>Bước cơ sở (Base cases):</em> Kiểm tra \\(n = 12, 13, 14, 15\\) (Step 2).\n  <br>2. <em>Giả thiết quy nạp (Inductive hypothesis):</em> Giả sử đúng tới \\(k\\) (Step 1).\n  <br>3. <em>Bước quy nạp (Inductive step):</em> Chứng minh đúng cho \\(k+1\\) (Step 4).\n  <br>4. <em>Kết luận (Conclusion):</em> \"So for all...\" (Step 3).\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự đúng là: <code>2, 1, 4, 3</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đặt Step 1 trước Step 2:</strong> Chứng minh quy nạp luôn phải kiểm tra bước cơ sở trước rồi mới đặt giả thiết quy nạp!</li>\n</ul>"
  },
  {
    "id": 191,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133, 175",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm đường đi ngắn nhất từ \\(c\\) đến \\(z\\) trên đồ thị có trọng số.",
    "cheat": "Nhìn hình tìm cạnh nhỏ: từ <code>c</code> đi chéo lên <strong><code>d</code> (3)</strong>, tụt xuống <strong><code>e</code> (1)</strong>, sang <strong><code>g</code> (5)</strong> rồi về <strong><code>z</code> (4)</strong> = <code>3 + 1 + 5 + 4 = 13</code> (ngắn nhất!) \\(\\implies\\) <strong><code>c, d, e, g, z</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>shortest path</span> between \\(c\\) and \\(z\\) in the following <span class='kw' data-k='2'>weighted graph</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"380\" height=\"175\" viewBox=\"0 0 380 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"35\" y1=\"88\" x2=\"115\" y2=\"35\"/>\n    <line x1=\"35\" y1=\"88\" x2=\"115\" y2=\"140\"/>\n    <line x1=\"115\" y1=\"35\" x2=\"115\" y2=\"140\"/>\n    <line x1=\"115\" y1=\"35\" x2=\"195\" y2=\"35\"/>\n    <line x1=\"115\" y1=\"140\" x2=\"195\" y2=\"35\"/>\n    <line x1=\"115\" y1=\"140\" x2=\"195\" y2=\"140\"/>\n    <line x1=\"195\" y1=\"35\" x2=\"195\" y2=\"140\"/>\n    <line x1=\"195\" y1=\"35\" x2=\"275\" y2=\"35\"/>\n    <line x1=\"195\" y1=\"140\" x2=\"275\" y2=\"140\"/>\n    <line x1=\"275\" y1=\"35\" x2=\"275\" y2=\"140\"/>\n    <line x1=\"275\" y1=\"35\" x2=\"345\" y2=\"88\"/>\n    <line x1=\"275\" y1=\"140\" x2=\"345\" y2=\"88\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"35\" cy=\"88\" r=\"4\"/><circle cx=\"115\" cy=\"35\" r=\"4\"/><circle cx=\"115\" cy=\"140\" r=\"4\"/>\n    <circle cx=\"195\" cy=\"35\" r=\"4\"/><circle cx=\"195\" cy=\"140\" r=\"4\"/>\n    <circle cx=\"275\" cy=\"35\" r=\"4\"/><circle cx=\"275\" cy=\"140\" r=\"4\"/><circle cx=\"345\" cy=\"88\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"20\" y=\"92\">a</text><text x=\"110\" y=\"22\">b</text><text x=\"110\" y=\"160\">c</text>\n    <text x=\"190\" y=\"22\">d</text><text x=\"190\" y=\"160\">e</text>\n    <text x=\"271\" y=\"22\">f</text><text x=\"271\" y=\"160\">g</text><text x=\"353\" y=\"92\">z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"68\" y=\"54\">4</text><text x=\"68\" y=\"128\">3</text>\n    <text x=\"100\" y=\"92\">2</text><text x=\"152\" y=\"26\">5</text>\n    <text x=\"142\" y=\"88\">3</text><text x=\"152\" y=\"156\">6</text>\n    <text x=\"202\" y=\"92\">1</text><text x=\"232\" y=\"26\">5</text>\n    <text x=\"232\" y=\"156\">5</text><text x=\"260\" y=\"92\">2</text>\n    <text x=\"315\" y=\"54\">7</text><text x=\"315\" y=\"128\">4</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm một <span class='kw' data-k='1'>đường đi ngắn nhất</span> từ \\(c\\) đến \\(z\\) trong <span class='kw' data-k='2'>đồ thị có trọng số</span> sau.</p>",
    "options": {
      "A": "c, b, d, e, g, z",
      "B": "c, d, f, g, z",
      "C": "c, d, e, g, z",
      "D": "c, e, g, z"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Dijkstra:</strong> Tính khoảng cách ngắn nhất từ đỉnh \\(c\\) tới các đỉnh còn lại để truy vết đường đi ngắn nhất về \\(z\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra các đường ứng viên từ <code>c</code> đến <code>z</code>:\n  <br>— <code>c → d → e → g → z</code>: \\(3 + 1 + 5 + 4 = \\mathbf{13}\\).\n  <br>— <code>c → d → f → g → z</code>: \\(3 + 5 + 2 + 4 = 14\\).\n  <br>— <code>c → e → g → z</code>: \\(6 + 5 + 4 = 15\\).\n  <br>— <code>c → b → d → e → g → z</code>: \\(2 + 5 + 1 + 5 + 4 = 17\\).</li>\n<li>Đường ngắn nhất là <code>c, d, e, g, z</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đi thẳng <code>c → e</code> (6) mà quên vòng qua <code>d</code> (<code>3 + 1 = 4</code>):</strong> Đường <code>c → d → e</code> tốn 4, rẻ hơn hẳn đi thẳng <code>c → e</code> (6)!</li>\n</ul>"
  },
  {
    "id": 192,
    "code": "[C8-INT-01]",
    "codeNote": "Dạng mới — Lãi kép ngân hàng (Compound Interest)",
    "chapterTitle": "Chương 8 - Hệ thức truy hồi (<em>Recurrence Relations</em>)",
    "topic": "Tính số tiền sau \\(n\\) năm với lãi kép hàng năm.",
    "cheat": "Công thức lãi kép: \\(P_n = P_0 (1 + r)^n = 16000 \\times (1.12)^{20}\\). Bấm Casio: <kbd class=\"casio-key\">16000</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">1.12</kbd> <kbd class=\"casio-key\">x^■</kbd> <kbd class=\"casio-key\">20</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>154340.69...</code></strong> \\(\\approx\\) <strong><code>154,341 USD</code></strong>!",
    "q": "<p>Suppose that a person <span class='kw' data-k='1'>deposits</span> 16,000 USD in a savings account at a bank yielding 12% per year with <span class='kw' data-k='2'>interest compounded annually</span>. How much will be in the account after <span class='kw' data-k='3'>20 years</span>? Round to the nearest dollar.</p>",
    "viQ": "<p>Giả sử một người <span class='kw' data-k='1'>gửi</span> 16,000 USD vào tài khoản tiết kiệm ngân hàng với lãi suất 12%/năm, <span class='kw' data-k='2'>lãi kép hàng năm</span>. Sau <span class='kw' data-k='3'>20 năm</span> trong tài khoản có bao nhiêu tiền? Làm tròn đến đô-la gần nhất.</p>",
    "options": {
      "A": "154,341 USD",
      "B": "160,001 USD",
      "C": "179,200 USD",
      "D": "192,000 USD",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Hệ thức truy hồi lãi kép:</strong> \\(P_n = (1 + r) P_{n-1} \\implies P_n = P_0 (1 + r)^n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(P_0 = 16000\\), \\(r = 0.12\\), \\(n = 20\\):</li>\n<li>\\(P_{20} = 16000 \\times (1.12)^{20} \\approx 154340.69 \\approx \\mathbf{154,341}\\text{ USD}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính lãi đơn (<code>16000 × (1 + 20 × 0.12)</code>):</strong> Đề ghi <em>compounded annually</em> (lãi kép), phải dùng lũy thừa \\((1.12)^{20}\\), không phải nhân tuyến tính!</li>\n</ul>"
  },
  {
    "id": 193,
    "code": "[C3-SRT-01]",
    "codeNote": "Cùng khuôn với Câu 107, 197",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán sắp xếp chèn (<em>Insertion Sort</em>) ở bước \\(i = 3\\).",
    "cheat": "Insertion Sort tới <code>i = 3</code> nghĩa là <strong>3 số đầu đã được sắp tăng dần</strong>, 4 số sau giữ nguyên! Dãy <code>7, 2, 4 | 3, 1, 6, 5</code> sắp 3 số đầu thành <code>2, 4, 7 | 3, 1, 6, 5</code> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Insertion sort algorithm</span>. If <code>input = 7, 2, 4, 3, 1, 6, 5</code>, after running the <span class='kw' data-k='2'>outer loop with i = 3</span>, the <span class='kw' data-k='3'>order of the elements</span> in the list is __________</p><pre class='code-box'>Procedure Insertionsort(a_1, a_2, ..., a_n: integer)\n    for i = 2 to n do\n        j := 1\n        while a_j &lt; a_i\n            j := j + 1\n        temp := a_i\n        for k := i down to j + 1\n            a_k := a_{k-1}\n        a_j := temp</pre>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán sắp xếp chèn (Insertion Sort)</span>. Nếu đầu vào là <code>7, 2, 4, 3, 1, 6, 5</code>, sau khi chạy <span class='kw' data-k='2'>vòng lặp ngoài với i = 3</span>, <span class='kw' data-k='3'>thứ tự các phần tử</span> trong danh sách là __________</p>",
    "options": {
      "A": "2, 3, 4, 7, 1, 6, 5",
      "B": "2, 4, 7, 3, 1, 6, 5",
      "C": "1, 2, 3, 4, 7, 6, 5",
      "D": "2, 4, 7, 1, 3, 6, 5"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở vòng lặp ngoài thứ \\(i\\), Insertion Sort chèn phần tử \\(a_i\\) vào đúng vị trí trong đoạn đã sắp xếp \\(a_1, \\dots, a_{i-1}\\), giữ nguyên các phần tử từ \\(a_{i+1}\\) đến \\(a_n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ban đầu: <code>[7, 2, 4, 3, 1, 6, 5]</code>.</li>\n<li><code>i = 2</code> (chèn <code>2</code>): <code>[2, 7, 4, 3, 1, 6, 5]</code>.</li>\n<li><code>i = 3</code> (chèn <code>4</code>): <code>[2, 4, 7, 3, 1, 6, 5]</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chạy lố sang <code>i = 4</code> (chọn nhầm A: <code>2, 3, 4, 7, 1, 6, 5</code>):</strong> Đề chỉ hỏi sau khi xong <code>i = 3</code>, số <code>3</code> ở vị trí thứ 4 vẫn chưa bị đụng tới!</li>\n</ul>"
  },
  {
    "id": 194,
    "code": "[C3-BIG-01]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128, 152",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số hàm thuộc lớp độ phức tạp \\(O(x^3)\\).",
    "cheat": "(i) bậc 3 (\\(2x^3\\)) \\(\\implies\\) Đạt! (ii) \\(\\approx x^2 \\log x &lt; x^3\\) \\(\\implies\\) Đạt! (iii) bậc 4 (\\(x^4\\)) \\(\\implies\\) Lố bậc 3 (Loại!). Có <strong>2</strong> hàm đạt \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>functions</span> are \\(O(x^3)\\)?</p><p>(i) \\(f(x) = (2x + 1)(x^2 + 1)\\)<br>(ii) \\(g(x) = \\lfloor x \\rfloor \\lceil x \\rceil \\log x\\)<br>(iii) \\(h(x) = x^4 + 2x\\)</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm số</span> thuộc lớp \\(O(x^3)\\)?</p><p>(i) \\(f(x) = (2x + 1)(x^2 + 1)\\)<br>(ii) \\(g(x) = \\lfloor x \\rfloor \\lceil x \\rceil \\log x\\)<br>(iii) \\(h(x) = x^4 + 2x\\)</p>",
    "options": {
      "A": "2",
      "B": "0",
      "C": "3",
      "D": "1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(f(x) = O(x^3)\\) nếu \\(f(x)\\) tăng không nhanh hơn bậc 3 (tức bậc \\(\\le 3\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> \\((2x+1)(x^2+1) = 2x^3 + x^2 + 2x + 1 = O(x^3)\\) \\(\\implies\\) <strong>Đúng</strong>.</li>\n<li><strong>(ii):</strong> \\(\\lfloor x \\rfloor \\lceil x \\rceil \\log x \\le (x+1)^2 \\log x = O(x^2 \\log x) \\implies O(x^3)\\) (vì \\(\\log x &lt; x\\)) \\(\\implies\\) <strong>Đúng</strong>.</li>\n<li><strong>(iii):</strong> \\(x^4 + 2x\\) có bậc 4 &gt; 3 \\(\\implies\\) <strong>Sai</strong>.</li>\n<li>Vậy có <strong>2</strong> hàm. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng <code>(ii)</code> không phải <code>O(x^3)</code>:</strong> Nhớ rằng \\(O(x^3)\\) là <em>chặn trên</em>, hàm \\(O(x^2 \\log x)\\) nhỏ hơn \\(x^3\\) nên vẫn là \\(O(x^3)\\)!</li>\n</ul>"
  },
  {
    "id": 195,
    "code": "[C10-DEG-01]",
    "codeNote": "Cùng khuôn với Câu 119, 168",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra sự tồn tại của đơn đồ thị từ dãy bậc 5 đỉnh.",
    "cheat": "5 đỉnh mà có tới <strong>2 đỉnh bậc 4</strong> trong <code>(ii) 1, 2, 3, 4, 4</code>: 2 đỉnh bậc 4 nối hết mọi đỉnh còn lại nên không thể nào có đỉnh bậc <code>1</code>! Loại (ii). Còn <code>(i) 3,3,3,3,2</code> tổng 14 chẵn, vẽ được \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Does there exist a <span class='kw' data-k='1'>simple graph</span> with <span class='kw' data-k='2'>5 vertices</span> whose <span class='kw' data-k='3'>degrees</span> are:</p><p>(i) <code>3, 3, 3, 3, 2</code><br>(ii) <code>1, 2, 3, 4, 4</code></p>",
    "viQ": "<p>Có tồn tại <span class='kw' data-k='1'>đơn đồ thị</span> gồm <span class='kw' data-k='2'>5 đỉnh</span> có <span class='kw' data-k='3'>bậc</span> lần lượt là:</p><p>(i) <code>3, 3, 3, 3, 2</code><br>(ii) <code>1, 2, 3, 4, 4</code></p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong đơn đồ thị 5 đỉnh, nếu có \\(k\\) đỉnh bậc \\(4\\) (nối với tất cả 4 đỉnh kia), thì mọi đỉnh khác đều phải có bậc ít nhất là \\(k\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) <code>3, 3, 3, 3, 2</code>:</strong> Lấy đồ thị đầy đủ \\(K_5\\) (mỗi đỉnh bậc 4), xóa 2 cạnh kề đỉnh \\(e\\) (còn bậc 2) và xóa 1 cạnh giữa 2 đỉnh còn lại \\(\\implies\\) thu được đúng dãy bậc <code>3, 3, 3, 3, 2</code> \\(\\implies\\) <strong>Tồn tại!</strong></li>\n<li><strong>(ii) <code>1, 2, 3, 4, 4</code>:</strong> Có 2 đỉnh bậc 4 nên mọi đỉnh còn lại phải có bậc \\(\\ge 2\\), mâu thuẫn với đỉnh bậc 1 \\(\\implies\\) <strong>Không tồn tại</strong>.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ cộng tổng bậc:</strong> Cả <code>(i)</code> (tổng 14) và <code>(ii)</code> (tổng 14) đều chẵn, nhưng <code>(ii)</code> vô lý về cấu trúc liên kết!</li>\n</ul>"
  },
  {
    "id": 196,
    "code": "[C11-MAR-04]",
    "codeNote": "Cùng khuôn với Câu 28, 63",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số lá của cây nhị phân đầy đủ biết tổng số đỉnh.",
    "cheat": "Công thức nhanh cây nhị phân đầy đủ (\\(m = 2\\)): <strong>Số lá = <code>(n + 1) / 2</code></strong>! Bấm Casio: <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">61</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>31</code></strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>leaves</span> in a <span class='kw' data-k='2'>full binary tree</span> with <span class='kw' data-k='3'>61 vertices</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>lá</span> trong một <span class='kw' data-k='2'>cây nhị phân đầy đủ</span> có <span class='kw' data-k='3'>61 đỉnh</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "31",
      "C": "61",
      "D": "30",
      "E": "60"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với cây \\(m\\)-phân đầy đủ có \\(n\\) đỉnh và \\(i\\) đỉnh trong: \\(n = m\\cdot i + 1\\) và số lá \\(l = n - i\\).</li>\n<li>Riêng cây nhị phân đầy đủ (\\(m = 2\\)): \\(l = \\frac{n + 1}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số đỉnh trong: \\(i = \\frac{61 - 1}{2} = 30\\).</li>\n<li>Số lá: \\(l = 61 - 30 = \\mathbf{31}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm số đỉnh trong với số lá (chọn nhầm D: 30):</strong> Số lá luôn nhiều hơn số đỉnh trong đúng 1 đơn vị ở cây nhị phân đầy đủ!</li>\n</ul>"
  },
  {
    "id": 197,
    "code": "[C3-SRT-01]",
    "codeNote": "Cùng khuôn với Câu 107, 193",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán sắp xếp chèn (<em>Insertion Sort</em>) ở bước \\(i = 4\\).",
    "cheat": "Tới <code>i = 4</code> là sắp tăng dần <strong>4 số đầu tiên</strong> của <code>7, 2, 4, 3 | 1, 6, 5</code> \\(\\implies\\) <code>2, 3, 4, 7 | 1, 6, 5</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Insertion sort algorithm</span>. If <code>input = 7, 2, 4, 3, 1, 6, 5</code>, after running the <span class='kw' data-k='2'>outer loop with i = 4</span>, the <span class='kw' data-k='3'>order of the elements</span> in the list is __________</p><pre class='code-box'>procedure Insertionsort(a_1, a_2, ..., a_n: integer)\n    for i = 2 to n do\n        j := 1\n        while a_j &lt; a_i\n            j := j + 1\n        temp := a_i\n        for k := i down to j + 1\n            a_k := a_{k-1}\n        a_j := temp</pre>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán sắp xếp chèn (Insertion Sort)</span>. Nếu đầu vào là <code>7, 2, 4, 3, 1, 6, 5</code>, sau khi chạy <span class='kw' data-k='2'>vòng lặp ngoài với i = 4</span>, <span class='kw' data-k='3'>thứ tự các phần tử</span> trong danh sách là __________</p>",
    "options": {
      "A": "2, 3, 4, 7, 1, 6, 5",
      "B": "2, 4, 7, 3, 1, 6, 5",
      "C": "2, 4, 7, 1, 3, 6, 5",
      "D": "1, 2, 3, 4, 7, 6, 5"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau bước \\(i = 4\\), 4 phần tử đầu tiên được sắp xếp theo thứ tự tăng dần, 3 phần tử cuối (<code>1, 6, 5</code>) giữ nguyên vị trí.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Sau <code>i = 3</code>: <code>[2, 4, 7, 3, 1, 6, 5]</code>.</li>\n<li><code>i = 4</code>: chèn <code>3</code> vào giữa <code>2</code> và <code>4</code> \\(\\implies\\) <code>[2, 3, 4, 7, 1, 6, 5]</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chạy luôn <code>i = 5</code> (chọn nhầm D):</strong> Số <code>1</code> ở vị trí thứ 5 chưa được chèn ở bước <code>i = 4</code>!</li>\n</ul>"
  },
  {
    "id": 198,
    "code": "[C11-BAL-01]",
    "codeNote": "Cùng khuôn với Câu 63, 134, 176",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm số lá ít nhất của một cây 3-phân đầy đủ chiều cao 3.",
    "cheat": "Mỗi tầng chỉ cho đúng 1 nút đẻ nhánh: tầng 0 (3 lá, giữ 1 nhánh đi tiếp còn 2 lá), tầng 1 (thêm 2 lá), tầng 2 (3 lá) \\(\\implies 2 + 2 + 3 = \\mathbf{7}\\)! <strong>Cheat Lỏ:</strong> <em>\"Least leaves của cây full m-phân cao h (không đòi balanced) = <code>(m - 1) × h + 1</code> = <code>2 × 3 + 1 = 7</code>!\"</em>",
    "q": "<p>Find the <span class='kw' data-k='1'>least number of leaves</span> of a <span class='kw' data-k='2'>full 3-ary tree of height 3</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số lượng lá ít nhất</span> của một <span class='kw' data-k='2'>cây 3-phân đầy đủ có chiều cao 3</span>.</p>",
    "options": {
      "A": "7",
      "B": "8",
      "C": "12",
      "D": "13",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Để số lá ít nhất mà cây vẫn đạt chiều cao \\(h\\) và <em>đầy đủ</em> (mọi đỉnh trong có đúng \\(m\\) con), ở mỗi mức \\(0, 1, \\dots, h-1\\) ta chỉ đặt đúng <strong>1 đỉnh trong</strong> (\\(i_{\\min} = h\\)).</li>\n<li>Số lá ít nhất: \\(l_{\\min} = (m - 1)\\cdot h + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(m = 3, h = 3\\): \\(l_{\\min} = (3 - 1)\\times 3 + 1 = \\mathbf{7}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với cây <em>balanced</em> (cân bằng):</strong> Đề <em>không</em> yêu cầu cân bằng như Câu 134, nên chỉ cần 1 nhánh kéo dài xuống độ sâu 3 là đủ!</li>\n</ul>"
  },
  {
    "id": 199,
    "code": "[C2-INJ-02]",
    "codeNote": "Cùng khuôn với Câu 116, 160",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Đếm số hàm đơn ánh (<em>one-to-one</em>) từ tập 5 phần tử vào tập 4 phần tử.",
    "cheat": "Tập nguồn có <strong>5</strong> phần tử mà tập đích chỉ có <strong>4</strong> chỗ! Theo nguyên lý Chuồng Bồ Câu, kiểu gì cũng có 2 con vào chung 1 chuồng \\(\\implies\\) <strong>KHÔNG có hàm đơn ánh nào (<code>0</code>)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>one-to-one functions</span> from a set of <span class='kw' data-k='2'>5 elements</span> to a set of <span class='kw' data-k='3'>4 elements</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm đơn ánh</span> từ một tập có <span class='kw' data-k='2'>5 phần tử</span> đến một tập có <span class='kw' data-k='3'>4 phần tử</span>?</p>",
    "options": {
      "A": "0",
      "B": "24",
      "C": "120",
      "D": "20",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nguyên lý Chuồng Bồ Câu (Pigeonhole Principle):</strong> Không thể có ánh xạ đơn ánh từ tập \\(A\\) vào tập \\(B\\) nếu \\(|A| &gt; |B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(|A| = 5 &gt; |B| = 4\\) nên số hàm đơn ánh là <strong>0</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính giai thừa <code>5! = 120</code> hay <code>4! = 24</code>:</strong> Công thức chỉnh hợp \\(P(n, m)\\) chỉ dùng khi \\(|\\text{Đích}| \\ge |\\text{Nguồn}|\\)!</li>\n</ul>"
  },
  {
    "id": 200,
    "code": "[C2-ONT-01]",
    "codeNote": "Cùng khuôn với Câu 113, 180",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Kiểm tra tính toàn ánh (<em>onto</em>) của các hàm \\(\\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z}\\).",
    "cheat": "Muốn toàn ánh lên \\(\\mathbb{Z}\\) thì với mọi số nguyên \\(k\\) (kể cả <strong>chẵn và lẻ</strong>) đều phải tạo ra được! Hàm <code>g(m,n) = 2(m+n) + 1</code> luôn ra <strong>SỐ LẺ</strong> (không bao giờ ra số chẵn như 0, 2) \\(\\implies\\) <code>g</code> tạch! Còn <code>f</code> và <code>h</code> chọn <code>n = 0, m = k</code> là ra ngay \\(k\\) \\(\\implies\\) <strong><code>f and h</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Consider the <span class='kw' data-k='1'>functions</span> from \\(\\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z}\\) given by: \\[f(m, n) = m + 2n\\] \\[g(m, n) = 2m + 2n + 1\\] \\[h(m, n) = m - n\\] Which functions are <span class='kw' data-k='2'>onto</span>?</p>",
    "viQ": "<p>Xét các <span class='kw' data-k='1'>hàm số</span> từ \\(\\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z}\\) cho bởi: \\[f(m, n) = m + 2n\\] \\[g(m, n) = 2m + 2n + 1\\] \\[h(m, n) = m - n\\] Những hàm nào là <span class='kw' data-k='2'>toàn ánh</span>?</p>",
    "options": {
      "A": "Only g",
      "B": "Only f",
      "C": "f and h",
      "D": "None of the other choices is correct",
      "E": "g and h"
    },
    "viOptions": {
      "A": "Chỉ g",
      "B": "Chỉ f",
      "C": "f và h",
      "D": "Không có lựa chọn nào đúng",
      "E": "g và h"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm \\(\\varphi: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z}\\) là toàn ánh (<em>onto</em>) nếu với mọi số nguyên \\(k \\in \\mathbb{Z}\\), luôn tồn tại cặp \\((m, n) \\in \\mathbb{Z} \\times \\mathbb{Z}\\) sao cho \\(\\varphi(m, n) = k\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>\\(f(m,n) = m + 2n\\):</strong> Với mọi \\(k \\in \\mathbb{Z}\\), chọn \\(m = k, n = 0 \\implies f(k, 0) = k\\) \\(\\implies\\) <strong>toàn ánh</strong>.</li>\n<li><strong>\\(g(m,n) = 2(m+n) + 1\\):</strong> Luôn là số lẻ, không thể nhận giá trị chẵn (như \\(0\\)) \\(\\implies\\) <strong>không toàn ánh</strong>.</li>\n<li><strong>\\(h(m,n) = m - n\\):</strong> Với mọi \\(k \\in \\mathbb{Z}\\), chọn \\(m = k, n = 0 \\implies h(k, 0) = k\\) \\(\\implies\\) <strong>toàn ánh</strong>.</li>\n<li>Vậy <strong>f and h</strong> toàn ánh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không để ý tính chẵn lẻ của <code>g(m, n)</code>:</strong> Thấy <code>2m + 2n + 1</code> có vẻ tạo được nhiều số nhưng thực chất chỉ tạo được mỗi số <em>lẻ</em>!</li>\n</ul>"
  }
];
