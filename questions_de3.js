window.DE3_QUESTIONS = [
  {
    "id": 201,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 36, 91, 144",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức trung tố sang dạng tiền tố (<em>Prefix Notation</em>).",
    "cheat": "Tách từ ngoặc trong ra ngoài: <code>(x + y)</code> \\(\\to\\) <code>+ x y</code>; nâng mũ <code>↑ 3</code> \\(\\to\\) <code>↑ + x y 3</code>; trừ <code>2</code> \\(\\to\\) <strong><code>- ↑ + x y 3 2</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>prefix form</span> of the <span class='kw' data-k='2'>expression</span> \\(((x + y) \\uparrow 3) - 2\\).</p><p>(i) \\(- + \\uparrow x\\; y\\; 2\\; 3\\)<br>(ii) \\(- x + y \\uparrow 2\\; 3\\)<br>(iii) \\(- \\uparrow + x\\; y\\; 3\\; 2\\)<br>(iv) \\(- x\\; y + 2 \\uparrow 3\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>dạng tiền tố</span> của <span class='kw' data-k='2'>biểu thức</span> \\(((x + y) \\uparrow 3) - 2\\).</p><p>(i) \\(- + \\uparrow x\\; y\\; 2\\; 3\\)<br>(ii) \\(- x + y \\uparrow 2\\; 3\\)<br>(iii) \\(- \\uparrow + x\\; y\\; 3\\; 2\\)<br>(iv) \\(- x\\; y + 2 \\uparrow 3\\)</p>",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the other choices is correct",
      "E": "(iii)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Prefix:</strong> Đưa dấu phép toán lên <strong>trước</strong> hai toán hạng của nó theo thứ tự ưu tiên từ trong ngoặc ra ngoài.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. <code>(x + y)</code> \\(\\to\\) <code>+ x y</code>.</li>\n<li>2. <code>((x + y) ↑ 3)</code> \\(\\to\\) <code>↑ (+ x y) 3</code>.</li>\n<li>3. <code>((x + y) ↑ 3) - 2</code> \\(\\to\\) <code>- ↑ + x y 3 2</code> (mục <strong>(iii)</strong>). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo thứ tự <code>3</code> và <code>2</code>:</strong> Số <code>3</code> thuộc phép mũ nên đứng trước số <code>2</code> của phép trừ ngoài cùng!</li>\n</ul>"
  },
  {
    "id": 202,
    "code": "[C1-TRA-02]",
    "codeNote": "Cùng khuôn với Câu 110, 173",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Dịch câu tiếng Anh sang biểu thức logic (<em>Although ...</em>).",
    "cheat": "Từ nối <strong><code>Although A, B</code></strong> (<em>Mặc dù A, nhưng B</em>) trong logic nghĩa là <strong>cả A và B đều xảy ra</strong> (<code>∧</code>)! Ở đây <code>A = p</code>, <code>B = ¬q</code> (doesn't spend less) \\(\\implies\\) <strong><code>p ∧ ¬q</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(p, q\\) be the <span class='kw' data-k='1'>propositions</span>:<br>\\(p =\\) \"She is out of work\"<br>\\(q =\\) \"She spends less on clothes\"<br><span class='kw' data-k='2'>Translate</span> the sentence into <span class='kw' data-k='3'>logical expression</span>:<br><em>\"Although she is out of work, she doesn't spend less on clothes.\"</em></p><p>(i) \\(p \\to \\neg q\\) &nbsp; (ii) \\(p \\land \\neg q\\) &nbsp; (iii) \\(p \\lor \\neg q\\) &nbsp; (iv) \\(p \\leftrightarrow \\neg q\\) &nbsp; (v) \\(\\neg q \\to p\\)</p>",
    "viQ": "<p>Cho các <span class='kw' data-k='1'>mệnh đề</span> \\(p, q\\) như trên. <span class='kw' data-k='2'>Dịch</span> câu sau sang <span class='kw' data-k='3'>biểu thức logic</span>:<br><em>\"Mặc dù cô ấy thất nghiệp, cô ấy không chi tiêu ít hơn cho quần áo.\"</em></p>",
    "options": {
      "A": "(v)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Các từ nối đối lập trong tiếng Anh như <em>but, although, however, yet</em> đều tương đương phép hội <strong>AND (\\(\\land\\))</strong> trong logic mệnh đề.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\"She is out of work\" = \\(p\\).</li>\n<li>\"She doesn't spend less on clothes\" = \\(\\neg q\\).</li>\n<li>Nối bằng \"Although\": \\(p \\land \\neg q\\) (mục <strong>(ii)</strong>). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dịch nhầm sang dấu suy ra <code>→</code> (chọn nhầm D: <code>p → ¬q</code>):</strong> Câu không có \"if... then...\"; cả hai vế đều đang khẳng định sự thật nên dùng <code>∧</code>!</li>\n</ul>"
  },
  {
    "id": 203,
    "code": "[C6-INC-01]",
    "codeNote": "Cùng khuôn với Câu 130, 185",
    "chapterTitle": "Chương 6 - Đếm &amp; Tổ hợp (<em>Counting &amp; Inclusion-Exclusion</em>)",
    "topic": "Đếm số nguyên dương không vượt quá 200 chia hết cho 5 hoặc 7.",
    "cheat": "Bấm Casio: <kbd class=\"casio-key\">200</kbd><kbd class=\"casio-key\">÷</kbd><kbd class=\"casio-key\">5</kbd><kbd class=\"casio-key\">=</kbd> (<code>40</code>); <kbd class=\"casio-key\">200</kbd><kbd class=\"casio-key\">÷</kbd><kbd class=\"casio-key\">7</kbd><kbd class=\"casio-key\">=</kbd> (lấy phần nguyên <code>28</code>); <kbd class=\"casio-key\">200</kbd><kbd class=\"casio-key\">÷</kbd><kbd class=\"casio-key\">35</kbd><kbd class=\"casio-key\">=</kbd> (lấy phần nguyên <code>5</code>). Cộng trừ: <code>40 + 28 - 5 = 63</code>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers</span> <span class='kw' data-k='2'>not exceeding 200</span> and <span class='kw' data-k='3'>divisible by 5 or 7</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương</span> <span class='kw' data-k='2'>không vượt quá 200</span> và <span class='kw' data-k='3'>chia hết cho 5 hoặc 7</span>?</p>",
    "options": {
      "A": "65",
      "B": "64",
      "C": "66",
      "D": "63",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Nguyên lý bù trừ:</strong> \\(\\lfloor 200/5 \\rfloor + \\lfloor 200/7 \\rfloor - \\lfloor 200/35 \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor 200/5 \\rfloor = 40\\), \\(\\lfloor 200/7 \\rfloor = 28\\), \\(\\lfloor 200/35 \\rfloor = 5\\).</li>\n<li>Tổng: \\(40 + 28 - 5 = \\mathbf{63}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy làm tròn lên <code>200/7 = 28.57</code> thành 29:</strong> Luôn lấy <strong>phần nguyên dưới (floor)</strong>!</li>\n</ul>"
  },
  {
    "id": 204,
    "code": "[C10-CUT-01]",
    "codeNote": "Cùng khuôn với Câu 149",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đỉnh cắt (<em>cut vertices</em>) và cạnh cắt (<em>cut edges</em>) của đồ thị.",
    "cheat": "Nhìn kỹ hình: đây là một <strong>đường thẳng (Path) gồm 7 đỉnh và 6 cạnh</strong> nối nối tiếp nhau không có vòng nào! Do đó: mọi cạnh đều là cạnh cắt (<strong>6</strong>), mọi đỉnh trừ 2 đầu mút đều là đỉnh cắt (<strong>5</strong>) \\(\\implies\\) <strong><code>5 and 6</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>cut vertices</span> and <span class='kw' data-k='2'>cut edges</span> in this <span class='kw' data-k='3'>graph</span>? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"175\" viewBox=\"0 0 310 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"2\" fill=\"none\">\n    <polyline points=\"42,145 35,28 145,28 98,82 215,82 272,140 158,140\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"42\" cy=\"145\" r=\"7\"/><circle cx=\"35\" cy=\"28\" r=\"7\"/>\n    <circle cx=\"145\" cy=\"28\" r=\"7\"/><circle cx=\"98\" cy=\"82\" r=\"7\"/>\n    <circle cx=\"215\" cy=\"82\" r=\"7\"/><circle cx=\"272\" cy=\"140\" r=\"7\"/>\n    <circle cx=\"158\" cy=\"140\" r=\"7\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đỉnh cắt</span> và <span class='kw' data-k='2'>cạnh cắt</span> trong <span class='kw' data-k='3'>đồ thị</span> này?</p>",
    "options": {
      "A": "6 and 6",
      "B": "5 and 5",
      "C": "5 and 6",
      "D": "7 and 6"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị dạng đường đi đơn \\(P_n\\) (hoặc cây có \\(n\\) đỉnh):\n  <br>— Mọi cạnh đều là <strong>cạnh cắt</strong> (\\(n - 1\\) cạnh).\n  <br>— Mọi đỉnh có bậc \\(\\ge 2\\) (tức trừ 2 đỉnh lá ở hai đầu) đều là <strong>đỉnh cắt</strong> (\\(n - 2\\) đỉnh).\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đếm trên hình: có <strong>7 đỉnh</strong> và <strong>6 cạnh</strong> nối thành một dây liên tục.</li>\n<li>Số đỉnh cắt = \\(7 - 2 = \\mathbf{5}\\).</li>\n<li>Số cạnh cắt = \\(\\mathbf{6}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính cả 2 đỉnh đầu mút vào đỉnh cắt (chọn nhầm D: 7 and 6):</strong> Xóa đỉnh bậc 1 (đầu mút) thì phần còn lại vẫn liên thông nên <em>không phải</em> đỉnh cắt!</li>\n</ul>"
  },
  {
    "id": 205,
    "code": "[C4-LCG-01]",
    "codeNote": "Dạng mới — Sinh số giả ngẫu nhiên Linear Congruential Method",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính số hạng của dãy số giả ngẫu nhiên theo công thức đồng dư tuyến tính.",
    "cheat": "Thay nối tiếp từng bước: <code>x_0 = 1</code> \\(\\to x_1 = (3\\cdot 1 + 4)\\bmod 7 = \\mathbf{0}\\) \\(\\to x_2 = (3\\cdot 0 + 4)\\bmod 7 = \\mathbf{4}\\) \\(\\to x_3 = (3\\cdot 4 + 4)\\bmod 7 = 16 \\bmod 7 = \\mathbf{2}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>A <span class='kw' data-k='1'>sequence</span> of <span class='kw' data-k='2'>pseudo-random numbers</span> are generated using the <span class='kw' data-k='3'>Linear congruential method</span>: \\[x_0 = 1,\\quad x_{n+1} = (3x_n + 4) \\bmod 7\\] Find \\(x_3\\).</p>",
    "viQ": "<p>Một <span class='kw' data-k='1'>dãy</span> <span class='kw' data-k='2'>số giả ngẫu nhiên</span> được sinh bởi <span class='kw' data-k='3'>phương pháp đồng dư tuyến tính</span> như trên. Tìm \\(x_3\\).</p>",
    "options": {
      "A": "7",
      "B": "16",
      "C": "None of the other choices is correct",
      "D": "4",
      "E": "2"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng công thức truy hồi \\(x_{n+1} = (3x_n + 4) \\bmod 7\\) lần lượt từ \\(n = 0\\) đến \\(n = 2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x_1 = (3\\times 1 + 4) \\bmod 7 = 7 \\bmod 7 = 0\\).</li>\n<li>\\(x_2 = (3\\times 0 + 4) \\bmod 7 = 4 \\bmod 7 = 4\\).</li>\n<li>\\(x_3 = (3\\times 4 + 4) \\bmod 7 = 16 \\bmod 7 = \\mathbf{2}\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên lấy <code>mod 7</code> (chọn nhầm B: 16) hoặc dừng sớm ở <code>x_2 = 4</code> (chọn nhầm D):</strong> Phải tính đủ tới \\(x_3\\) và luôn chia lấy dư cho 7!</li>\n</ul>"
  },
  {
    "id": 206,
    "code": "[C2-SET-01]",
    "codeNote": "Cùng khuôn với Câu 120",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "So sánh lực lượng (số phần tử) của các phép toán tập hợp.",
    "cheat": "<code>X ∩ Y = {3}</code> (chỉ có <strong>1 phần tử</strong>), trong khi <code>X - Y = {1,2,4,5}</code> (4 phần tử) và <code>Y - X = {0,6,9}</code> (3 phần tử) \\(\\implies\\) nhỏ nhất là <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(X = \\{1, 2, 3, 4, 5\\},\\; Y = \\{0, 3, 6, 9\\}\\). Which of the following <span class='kw' data-k='1'>sets</span> has the <span class='kw' data-k='2'>minimal cardinality</span>?</p><p>(i) \\(X \\cap Y\\) &nbsp; (ii) \\(X - Y\\) &nbsp; (iii) \\(Y - X\\)</p>",
    "viQ": "<p>Cho \\(X = \\{1, 2, 3, 4, 5\\},\\; Y = \\{0, 3, 6, 9\\}\\). <span class='kw' data-k='1'>Tập hợp</span> nào sau đây có <span class='kw' data-k='2'>lực lượng nhỏ nhất</span>?</p><p>(i) \\(X \\cap Y\\) &nbsp; (ii) \\(X - Y\\) &nbsp; (iii) \\(Y - X\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Lực lượng (<em>Cardinality</em>):</strong> Là số phần tử của tập hợp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i)</strong> \\(X \\cap Y = \\{3\\} \\implies |X \\cap Y| = \\mathbf{1}\\).</li>\n<li><strong>(ii)</strong> \\(X - Y = \\{1, 2, 4, 5\\} \\implies |X - Y| = 4\\).</li>\n<li><strong>(iii)</strong> \\(Y - X = \\{0, 6, 9\\} \\implies |Y - X| = 3\\).</li>\n<li>Nhỏ nhất là <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không hiểu từ <em>cardinality</em>:</strong> <em>Minimal cardinality</em> nghĩa là <em>ít phần tử nhất</em>.</li>\n</ul>"
  },
  {
    "id": 207,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 54, 117, 153",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra sự tồn tại của đường đi/chu trình Euler trên đồ thị cho trước.",
    "cheat": "Đếm số đỉnh <strong>bậc lẻ</strong> trên hình: (1) góc trên-phải vòng ngoài (bậc 3), (2) góc trên-phải hình vuông trong (bậc 3), (3) góc dưới-phải hình vuông trong (bậc 3), (4) góc trái hình thoi (bậc 3) \\(\\implies\\) có tới <strong>4 đỉnh bậc lẻ</strong> (&gt; 2) \\(\\implies\\) <strong>KHÔNG có đường đi Euler</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Choose the <span class='kw' data-k='1'>correct statement</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"240\" viewBox=\"0 0 240 240\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <!-- Outer square -->\n    <rect x=\"20\" y=\"20\" width=\"200\" height=\"200\"/>\n    <!-- Inner square -->\n    <rect x=\"65\" y=\"65\" width=\"110\" height=\"110\"/>\n    <!-- Tilted diamond -->\n    <polygon points=\"120,40 200,120 120,200 40,120\"/>\n    <!-- Extra edges matching the figure -->\n    <line x1=\"175\" y1=\"65\" x2=\"220\" y2=\"20\"/>\n    <line x1=\"40\" y1=\"120\" x2=\"120\" y2=\"120\"/>\n    <line x1=\"120\" y1=\"120\" x2=\"175\" y2=\"175\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"20\" cy=\"20\" r=\"5\"/><circle cx=\"220\" cy=\"20\" r=\"5\" fill=\"#fecaca\"/>\n    <circle cx=\"220\" cy=\"220\" r=\"5\"/><circle cx=\"20\" cy=\"220\" r=\"5\"/>\n    <circle cx=\"65\" cy=\"65\" r=\"5\"/><circle cx=\"175\" cy=\"65\" r=\"5\" fill=\"#fecaca\"/>\n    <circle cx=\"175\" cy=\"175\" r=\"5\" fill=\"#fecaca\"/><circle cx=\"65\" cy=\"175\" r=\"5\"/>\n    <circle cx=\"120\" cy=\"40\" r=\"5\"/><circle cx=\"200\" cy=\"120\" r=\"5\"/>\n    <circle cx=\"120\" cy=\"200\" r=\"5\"/><circle cx=\"40\" cy=\"120\" r=\"5\" fill=\"#fecaca\"/>\n    <circle cx=\"120\" cy=\"120\" r=\"5\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Chọn <span class='kw' data-k='1'>phát biểu đúng</span> về đồ thị trên.</p>",
    "options": {
      "A": "The graph has Euler paths",
      "B": "The graph does not have Euler paths",
      "C": "The graph has Euler paths but not Euler circuits",
      "D": "The graph has Euler circuits"
    },
    "viOptions": {
      "A": "Đồ thị có đường đi Euler",
      "B": "Đồ thị không có đường đi Euler",
      "C": "Đồ thị có đường đi Euler nhưng không có chu trình Euler",
      "D": "Đồ thị có chu trình Euler"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý Euler:</strong> Đồ thị liên thông có:\n  <br>— <strong>Chu trình Euler</strong> \\(\\iff\\) 0 đỉnh bậc lẻ.\n  <br>— <strong>Đường đi Euler</strong> \\(\\iff\\) 0 hoặc đúng 2 đỉnh bậc lẻ.\n  <br>— Nếu có <strong>từ 4 đỉnh bậc lẻ trở lên</strong> \\(\\implies\\) không có đường đi Euler.\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đếm bậc tại các giao điểm (các điểm tô hồng trên hình đều có <strong>bậc 3</strong>):\n  <br>1. Góc trên-phải hình vuông ngoài (bậc 3).\n  <br>2. Góc trên-phải hình vuông trong (bậc 3).\n  <br>3. Góc dưới-phải hình vuông trong (bậc 3).\n  <br>4. Góc trái hình thoi (bậc 3).</li>\n<li>Vì có <strong>4 đỉnh bậc lẻ</strong> (&gt; 2) nên đồ thị không có đường đi Euler. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm chỗ giao nhau không phải đỉnh:</strong> Các đường cắt nhau của hình vuông trong và hình thoi <em>không có khoanh tròn</em> thì không phải đỉnh nhé!</li>\n</ul>"
  },
  {
    "id": 208,
    "code": "[C3-TIM-01]",
    "codeNote": "Dạng mới — Tìm n lớn nhất giải được trong 1 giây",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Tìm kích thước đầu vào \\(n\\) lớn nhất chạy kịp trong 1 giây.",
    "cheat": "1 giây thực hiện được \\(10^{12}\\) phép toán bit: \\(2^{n^2} \\le 10^{12} \\approx 2^{40}\\). Lấy căn 40: \\(6^2 = 36 \\le 39.86\\), còn \\(7^2 = 49 &gt; 39.86\\) \\(\\implies n_{\\max} = \\mathbf{6}\\)! <strong>Cheat Lỏ:</strong> <em>\"Nhớ mốc <code>10^3 ≈ 2^10</code> nên <code>10^12 ≈ 2^40</code>; giải <code>n² ≤ 39</code> lấy ngay <strong>6</strong>!\"</em>",
    "q": "<p>What is the <span class='kw' data-k='1'>largest</span> \\(n\\) for which one can solve within <span class='kw' data-k='2'>one second</span> using an algorithm that requires \\(f(n) = 2^{n^2}\\) <span class='kw' data-k='3'>bit operations</span>, where each bit operation is carried out in \\(10^{-12}\\) seconds?</p>",
    "viQ": "<p>Giá trị \\(n\\) <span class='kw' data-k='1'>lớn nhất</span> có thể giải quyết trong <span class='kw' data-k='2'>1 giây</span> bằng thuật toán cần \\(f(n) = 2^{n^2}\\) <span class='kw' data-k='3'>phép toán bit</span>, biết mỗi phép tốn \\(10^{-12}\\) giây là bao nhiêu?</p>",
    "options": {
      "A": "6",
      "B": "7",
      "C": "39",
      "D": "40",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Điều kiện thời gian: \\(f(n) \\cdot 10^{-12} \\le 1 \\iff 2^{n^2} \\le 10^{12}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lấy \\(\\log_2\\) hai vế: \\(n^2 \\le \\log_2(10^{12}) \\approx 39.86\\).</li>\n<li>Thử \\(n = 6 \\implies 6^2 = 36 \\le 39.86\\) (đạt).</li>\n<li>Thử \\(n = 7 \\implies 7^2 = 49 &gt; 39.86\\) (vượt quá 1 giây).</li>\n<li>Vậy \\(n_{\\max} = \\mathbf{6}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên lấy căn bậc hai (chọn nhầm C: 39 hoặc D: 40):</strong> Đề cho số mũ là \\(n^2\\) chứ không phải \\(n\\)!</li>\n</ul>"
  },
  {
    "id": 209,
    "code": "[C11-SPN-01]",
    "codeNote": "Dạng mới — Đếm số cây khung của đồ thị",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số cây khung khác nhau của đồ thị lưỡng phân đầy đủ \\(K_{2,2}\\).",
    "cheat": "\\(K_{2,2}\\) chính là hình vuông <strong><code>C_4</code></strong> (4 đỉnh, 4 cạnh). Bỏ bớt đúng 1 cạnh bất kỳ trong 4 cạnh sẽ thành cây khung \\(\\implies\\) có <strong><code>4</code></strong> cây khung! <strong>Cheat Lỏ:</strong> <em>\"<code>K_{2,2} = C_4</code> có 4 cạnh \\(\\implies\\) bỏ 1 cạnh có <strong>4</strong> cây khung!\"</em>",
    "q": "<p>How many <span class='kw' data-k='1'>different spanning trees</span> does \\(K_{2,2}\\) have?</p>",
    "viQ": "<p>Đồ thị \\(K_{2,2}\\) có bao nhiêu <span class='kw' data-k='1'>cây khung khác nhau</span>?</p>",
    "options": {
      "A": "4",
      "B": "2",
      "C": "1",
      "D": "3"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị lưỡng phân đầy đủ \\(K_{2,2}\\) gồm 4 đỉnh (2 đỉnh mỗi phe) và 4 cạnh nối chéo nhau, đẳng cấu với chu trình \\(C_4\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cây khung của đồ thị 4 đỉnh cần đúng \\(4 - 1 = 3\\) cạnh.</li>\n<li>Từ 4 cạnh của \\(C_4\\), chọn bỏ 1 cạnh bất kỳ đều cho một cây khung hợp lệ \\(\\implies \\binom{4}{1} = \\mathbf{4}\\) cây khung. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy hiểu nhầm \"different spanning trees\" là không đẳng cấu (chọn nhầm C: 1):</strong> Trong bài toán đếm cây khung trên tập đỉnh gán nhãn, hai cây khác tập cạnh được tính là hai cây khung khác nhau!</li>\n</ul>"
  },
  {
    "id": 210,
    "code": "[C10-MAT-01]",
    "codeNote": "Dạng mới — Kích thước ma trận kề của đồ thị bánh xe Wn",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định số hàng của ma trận kề của đồ thị bánh xe \\(W_5\\).",
    "cheat": "Đồ thị bánh xe \\(W_n\\) có <strong><code>n + 1</code> đỉnh</strong> (5 đỉnh vành + 1 đỉnh tâm = <strong>6 đỉnh</strong>). Ma trận kề có kích thước <code>|V| × |V|</code> nên có <strong><code>6</code> hàng</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>rows</span> are there in the <span class='kw' data-k='2'>adjacency matrix</span> of \\(W_5\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàng</span> trong <span class='kw' data-k='2'>ma trận kề</span> của đồ thị \\(W_5\\)?</p>",
    "options": {
      "A": "6",
      "B": "9",
      "C": "8",
      "D": "7",
      "E": "10"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ma trận kề (<em>adjacency matrix</em>) của đồ thị có \\(|V|\\) đỉnh là ma trận vuông cấp \\(|V| \\times |V|\\).</li>\n<li>Đồ thị bánh xe \\(W_n\\) được tạo từ chu trình \\(C_n\\) thêm 1 đỉnh tâm ở giữa nên có \\(n + 1\\) đỉnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(W_5\\) có \\(5 + 1 = 6\\) đỉnh \\(\\implies\\) ma trận kề kích thước \\(6 \\times 6\\) có <strong>6</strong> hàng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với ma trận liên thuộc (Incidence matrix) hay quên đỉnh tâm:</strong> <em>Adjacency matrix</em> luôn tính theo <code>số đỉnh × số đỉnh</code>, và \\(W_5\\) có 6 đỉnh (không phải 5).</li>\n</ul>"
  },
  {
    "id": 211,
    "code": "[C2-BIT-01]",
    "codeNote": "Dạng mới — Biểu diễn tập con bằng xâu bit",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Biểu diễn tập con của tập vũ trụ \\(U\\) bằng xâu nhị phân.",
    "cheat": "Ghi 10 chữ cái <code>a b | c d e f | g h i j</code>, chữ nào có trong <code>{a, c, d, g, h, i}</code> thì điền <code>1</code>, thiếu điền <code>0</code>: <code>10 | 1100 | 1110</code> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\). The <span class='kw' data-k='1'>bit string</span> representing the <span class='kw' data-k='2'>subset</span> \\(\\{a, c, d, g, h, i\\}\\) is ____________</p>",
    "viQ": "<p>Cho \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\). <span class='kw' data-k='1'>Xâu bit</span> biểu diễn <span class='kw' data-k='2'>tập con</span> \\(\\{a, c, d, g, h, i\\}\\) là ____________</p>",
    "options": {
      "A": "10 1110 1110",
      "B": "10 1101 1110",
      "C": "10 1100 1011",
      "D": "10 1100 1110",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bit thứ \\(k\\) bằng <code>1</code> nếu phần tử thứ \\(k\\) của \\(U\\) thuộc tập con, và bằng <code>0</code> nếu không thuộc.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>a(1) b(0) | c(1) d(1) e(0) f(0) | g(1) h(1) i(1) j(0)</code> \\(\\implies\\) <code>10 1100 1110</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm chữ <code>e, f</code> thành 1:</strong> Tập con nhảy cóc từ <code>d</code> sang <code>g</code> nên <code>e, f</code> đều là <code>00</code>!</li>\n</ul>"
  },
  {
    "id": 212,
    "code": "[C2-SEQ-02]",
    "codeNote": "Dạng mới — Tìm phần tử thứ n của dãy khối tăng dần",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sequences</em>)",
    "topic": "Tìm phần tử \\(a_{100}\\) và \\(a_{201}\\) của dãy số nhị phân theo quy luật độ dài khối.",
    "cheat": "<strong>Casio <kbd class=\"casio-key\">SHIFT SOLVE</kbd> 5 giây:</strong> Nhóm <strong>lẻ → <code>1</code></strong>, nhóm <strong>chẵn → <code>0</code></strong>.<br>• Nhập <code>X(X+1) ÷ 2 = 100</code> → <code>SHIFT SOLVE</code> ra <code>13.65</code> → làm tròn lên = nhóm <strong>14 (chẵn → <code>0</code>)</strong>.<br>• Sửa thành <code>= 201</code> → <code>SHIFT SOLVE</code> ra <code>19.55</code> → làm tròn lên = nhóm <strong>20 (chẵn → <code>0</code>)</strong>.<br>⇒ <strong><code>0 and 0</code></strong> ⇒ <strong>Chọn A</strong>!",
    "q": "<p>Let \\(a_1, a_2, \\dots\\) be the <span class='kw' data-k='1'>sequence</span> <code>1, 0, 0, 1, 1, 1, 0, 0, 0, 0, ...</code>. Find \\(a_{100}\\) and \\(a_{201}\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy số</span> \\(a_1, a_2, \\dots\\) là <code>1, 0, 0, 1, 1, 1, 0, 0, 0, 0, ...</code>. Tìm \\(a_{100}\\) và \\(a_{201}\\).</p>",
    "options": {
      "A": "0 and 0",
      "B": "0 and 1",
      "C": "1 and 0",
      "D": "1 and 1"
    },
    "viOptions": {
      "A": "0 và 0",
      "B": "0 và 1",
      "C": "1 và 0",
      "D": "1 và 1"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khối thứ \\(k\\) có độ dài \\(k\\), mang giá trị <code>1</code> nếu \\(k\\) lẻ và <code>0</code> nếu \\(k\\) chẵn.</li>\n<li>Tổng số phần tử đến hết khối \\(k\\) là \\(S_k = \\frac{k(k+1)}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Tìm \\(a_{100}\\):</strong> \\(S_{13} = \\frac{13\\times 14}{2} = 91 &lt; 100 \\le S_{14} = 105 \\implies a_{100}\\) thuộc khối thứ 14 (chẵn) \\(\\implies a_{100} = \\mathbf{0}\\).</li>\n<li><strong>Tìm \\(a_{201}\\):</strong> \\(S_{19} = \\frac{19\\times 20}{2} = 190 &lt; 201 \\le S_{20} = 210 \\implies a_{201}\\) thuộc khối thứ 20 (chẵn) \\(\\implies a_{201} = \\mathbf{0}\\).</li>\n<li>Vậy đáp án là <code>0 and 0</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm vị trí bắt đầu từ 0:</strong> Dãy đề bài đánh chỉ số từ \\(a_1\\) nên \\(S_k = \\frac{k(k+1)}{2}\\) cho đúng chỉ số kết thúc của khối \\(k\\)!</li>\n</ul>"
  },
  {
    "id": 213,
    "code": "[C1-BIT-01]",
    "codeNote": "Dạng mới — Phép toán bit OR (∨) và XOR (⊕)",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Bitwise Operations</em>)",
    "topic": "Tính giá trị biểu thức bitwise <code>∨</code> (OR) và <code>⊕</code> (XOR).",
    "cheat": "Tính từng cột từ trái sang phải: <code>101101 ∨ 110001 = 111101</code> (chỉ cần có 1 số 1 là ra 1). Sau đó <code>111101 ⊕ 001101 = 110000</code> (giống nhau ra 0, khác nhau ra 1) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>expression</span>: \\((101101 \\lor 110001) \\oplus 001101\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức</span>: \\((101101 \\lor 110001) \\oplus 001101\\)</p>",
    "options": {
      "A": "101100",
      "B": "110000",
      "C": "001101",
      "D": "111101",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Bitwise OR (\\(\\lor\\)):</strong> Bằng <code>1</code> nếu ít nhất 1 trong 2 bit bằng <code>1</code>.</li>\n<li><strong>Bitwise XOR (\\(\\oplus\\)):</strong> Bằng <code>1</code> nếu 2 bit <em>khác nhau</em>, bằng <code>0</code> nếu <em>giống nhau</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>101101 ∨ 110001 = 111101</code>.</li>\n<li><code>111101 ⊕ 001101 = 110000</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm <code>⊕</code> thành <code>∧</code> (AND):</strong> Nếu lấy <code>∧</code> sẽ ra <code>001101</code> (lựa chọn C); còn <code>⊕</code> là XOR (<code>1 ⊕ 1 = 0</code>)!</li>\n</ul>"
  },
  {
    "id": 214,
    "code": "[C2-SET-02]",
    "codeNote": "Cùng khuôn với Câu 120, 206",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Thực hiện phép hợp (\\(\\cup\\)) và giao (\\(\\cap\\)) tập hợp.",
    "cheat": "Gộp <code>A ∪ B = {0,1,2,3,4,5,6,8,10}</code>; giao với <code>C = {1,2,3,4,5,7,8,9}</code> chỉ giữ những số có mặt ở cả hai: <strong><code>{1, 2, 3, 4, 5, 8}</code></strong> (số <code>6</code> không có trong <code>C</code>!) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(A = \\{0, 2, 4, 6, 8, 10\\},\\; B = \\{1, 2, 3, 4, 5, 6\\}\\) and \\(C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}\\). <span class='kw' data-k='1'>Find</span> \\((A \\cup B) \\cap C\\).</p>",
    "viQ": "<p>Cho \\(A = \\{0, 2, 4, 6, 8, 10\\},\\; B = \\{1, 2, 3, 4, 5, 6\\}\\) và \\(C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}\\). <span class='kw' data-k='1'>Tìm</span> \\((A \\cup B) \\cap C\\).</p>",
    "options": {
      "A": "{1, 2, 3, 4, 5, 6, 8}",
      "B": "{1, 2, 3, 4, 5}",
      "C": "{1, 2, 3, 4, 5, 8}",
      "D": "{0, 1, 2, 3, 4, 5, 6}"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính hợp \\(A \\cup B\\) trước (lấy tất cả phần tử thuộc \\(A\\) hoặc \\(B\\)), sau đó giao với \\(C\\) (chỉ giữ phần tử chung).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A \\cup B = \\{0, 1, 2, 3, 4, 5, 6, 8, 10\\}\\).</li>\n<li>Giao với \\(C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}\\): loại <code>0, 6, 10</code> (không thuộc \\(C\\)) và loại <code>7, 9</code> (không thuộc \\(A \\cup B\\)).</li>\n<li>Kết quả: <code>{1, 2, 3, 4, 5, 8}</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ lại số <code>6</code> (chọn nhầm A) hoặc quên số <code>8</code> (chọn nhầm B):</strong> Tập \\(C\\) nhảy từ <code>5</code> lên <code>7</code> (không có <code>6</code>), nhưng có số <code>8</code> trùng với \\(A\\)!</li>\n</ul>"
  },
  {
    "id": 215,
    "code": "[C4-GCD-01]",
    "codeNote": "Dạng mới — Tìm ước chung lớn nhất bằng thuật toán Euclid",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tìm \\(\\gcd(899, 941)\\) bằng thuật toán Euclid.",
    "cheat": "Bấm Casio fx-580VN X: <kbd class=\"casio-key\">ALPHA</kbd> <kbd class=\"casio-key\">×</kbd> (<code>GCD(</code>) <kbd class=\"casio-key\">899</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">)</kbd> (<code>,</code>) <kbd class=\"casio-key\">941</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>1</code></strong>! Không có trong A, B, C, D \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(\\gcd(899, 941)\\).</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(\\gcd(899, 941)\\).</p>",
    "options": {
      "A": "13",
      "B": "17",
      "C": "29",
      "D": "31",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán Euclid:</strong> \\(\\gcd(a, b) = \\gcd(b, a \\bmod b)\\) lặp lại đến khi số dư bằng 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(941 = 899 \\times 1 + 42\\)</li>\n<li>\\(899 = 42 \\times 21 + 17\\)</li>\n<li>\\(42 = 17 \\times 2 + 8\\)</li>\n<li>\\(17 = 8 \\times 2 + 1 \\implies \\gcd(899, 941) = \\mathbf{1}\\).</li>\n<li>Vì đáp án là <code>1</code> (không có trong A, B, C, D) nên <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy phân tích <code>899 = 29 × 31</code> rồi chọn nhầm C (29) hoặc D (31):</strong> Số <code>941</code> là số nguyên tố (không chia hết cho 29 hay 31), nên ƯCLN phải là <strong>1</strong>!</li>\n</ul>"
  },
  {
    "id": 216,
    "code": "[C10-BFS-01]",
    "codeNote": "Cùng khuôn với Câu 2",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Duyệt đồ thị theo chiều rộng (<em>Breadth First Search - BFS</em>) từ đỉnh \\(a\\).",
    "cheat": "BFS loang từng lớp theo bảng chữ cái: Lớp 0 (<code>a</code>) \\(\\to\\) Lớp 1 hàng xóm của <code>a</code> (<code>b, c, d</code>) \\(\\to\\) Lớp 2 từ <code>c</code> có <code>e</code>, từ <code>d</code> có <code>f, g</code> (xếp chữ cái: <code>e, f, g</code>) \\(\\to\\) Lớp 3 từ <code>g</code> có <code>h</code> \\(\\implies\\) <strong><code>a, b, c, d, e, f, g, h</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given a graph \\(G\\) as shown below. What is the <span class='kw' data-k='1'>order of vertices</span> traversed by <span class='kw' data-k='2'>Breadth First Search</span> algorithm from the vertex \\(a\\)? Assume that at each level, the vertices are ordered <span class='kw' data-k='3'>alphabetically</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"350\" height=\"150\" viewBox=\"0 0 350 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"35\" y1=\"30\" x2=\"35\" y2=\"115\"/>\n    <line x1=\"35\" y1=\"30\" x2=\"88\" y2=\"72\"/>\n    <line x1=\"35\" y1=\"30\" x2=\"145\" y2=\"30\"/>\n    <line x1=\"35\" y1=\"115\" x2=\"88\" y2=\"72\"/>\n    <line x1=\"88\" y1=\"72\" x2=\"145\" y2=\"115\"/>\n    <line x1=\"145\" y1=\"30\" x2=\"230\" y2=\"30\"/>\n    <line x1=\"145\" y1=\"30\" x2=\"230\" y2=\"115\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"230\" y2=\"30\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"230\" y2=\"115\"/>\n    <line x1=\"230\" y1=\"30\" x2=\"230\" y2=\"115\"/>\n    <line x1=\"230\" y1=\"115\" x2=\"315\" y2=\"115\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"35\" cy=\"30\" r=\"14\"/><circle cx=\"35\" cy=\"115\" r=\"14\"/>\n    <circle cx=\"88\" cy=\"72\" r=\"14\"/><circle cx=\"145\" cy=\"30\" r=\"14\"/>\n    <circle cx=\"145\" cy=\"115\" r=\"14\"/><circle cx=\"230\" cy=\"30\" r=\"14\"/>\n    <circle cx=\"230\" cy=\"115\" r=\"14\"/><circle cx=\"315\" cy=\"115\" r=\"14\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">\n    <text x=\"35\" y=\"35\">a</text><text x=\"35\" y=\"120\">b</text>\n    <text x=\"88\" y=\"77\">c</text><text x=\"145\" y=\"35\">d</text>\n    <text x=\"145\" y=\"120\">e</text><text x=\"230\" y=\"35\">f</text>\n    <text x=\"230\" y=\"120\">g</text><text x=\"315\" y=\"120\">h</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Cho đồ thị \\(G\\) như hình dưới. <span class='kw' data-k='1'>Thứ tự các đỉnh</span> được duyệt bởi thuật toán <span class='kw' data-k='2'>tìm kiếm theo chiều rộng (BFS)</span> từ đỉnh \\(a\\) là gì? (Giả sử ở mỗi mức các đỉnh được xét theo <span class='kw' data-k='3'>thứ tự bảng chữ cái</span>).</p>",
    "options": {
      "A": "a, b, c, d, e, f, g, h",
      "B": "a, b, c, e, g, h, d, f",
      "C": "a, b, c, d, e, g, f, h",
      "D": "a, b, c, e, f, g, h, d"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thuật toán BFS:</strong> Dùng hàng đợi (Queue), thăm hết tất cả hàng xóm kề trực tiếp (mức 1) theo thứ tự chữ cái trước khi sang mức 2, mức 3...</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Mức 0:</strong> <code>a</code>.</li>\n<li><strong>Mức 1</strong> (kề <code>a</code>): <code>b, c, d</code>.</li>\n<li><strong>Mức 2:</strong> từ <code>b</code> (không còn), từ <code>c</code> có <code>e</code>, từ <code>d</code> có <code>f, g</code> \\(\\implies\\) <code>e, f, g</code>.</li>\n<li><strong>Mức 3:</strong> từ <code>g</code> có <code>h</code>.</li>\n<li>Thứ tự duyệt: <code>a, b, c, d, e, f, g, h</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang DFS (chọn nhầm B):</strong> DFS đi sâu một nhánh <code>a → b → c → e → g → h</code> trước, còn BFS phải loang đều từng tầng!</li>\n</ul>"
  },
  {
    "id": 217,
    "code": "[C5-REC-01]",
    "codeNote": "Cùng khuôn với Câu 106",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Kiểm tra phần tử thuộc tập cặp số nguyên định nghĩa đệ quy.",
    "cheat": "Mỗi bước cộng <code>(2, 3)</code> hoặc <code>(3, 2)</code>. Thử giải hệ \\(2x + 3y = a,\\; 3x + 2y = b\\) với \\(x, y \\ge 0\\):<br>— <code>(10, 15)</code>: \\(x=5, y=0\\) (Đạt)<br>— <code>(10, 10)</code>: \\(x=2, y=2\\) (Đạt)<br>— <code>(5, 5)</code>: \\(x=1, y=1\\) (Đạt)<br>— <strong><code>(10, 5)</code></strong>: tỷ lệ 10:5 vượt quá tỷ lệ tối đa 3:2 \\(\\implies\\) <strong>KHÔNG thuộc S</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(S\\) be the <span class='kw' data-k='1'>subset</span> of the set of <span class='kw' data-k='2'>ordered pairs</span> of integers <span class='kw' data-k='3'>defined recursively</span> by:<br><strong>Basis step:</strong> \\((0, 0) \\in S\\).<br><strong>Recursive step:</strong> If \\((a, b) \\in S\\), then \\((a + 2, b + 3) \\in S\\) and \\((a + 3, b + 2) \\in S\\).<br>Which element is <strong>NOT</strong> in \\(S\\)?</p>",
    "viQ": "<p>Cho \\(S\\) là <span class='kw' data-k='1'>tập con</span> của các <span class='kw' data-k='2'>cặp số nguyên có thứ tự</span> được <span class='kw' data-k='3'>định nghĩa đệ quy</span> như trên. Phần tử nào <strong>KHÔNG</strong> thuộc \\(S\\)?</p>",
    "options": {
      "A": "(10, 15)",
      "B": "(10, 10)",
      "C": "(10, 5)",
      "D": "(5, 5)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi phần tử \\((a, b) \\in S\\) đều có dạng \\((2x + 3y,\\; 3x + 2y)\\) với \\(x, y \\in \\mathbb{N}\\).</li>\n<li>Suy ra tỷ số \\(\\frac{2}{3} \\le \\frac{a}{b} \\le \\frac{3}{2}\\) (với \\(b &gt; 0\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với <code>(10, 5)</code>: giải hệ \\(2x + 3y = 10\\) và \\(3x + 2y = 5 \\implies x = -1 &lt; 0\\) (vô lý), đồng thời \\(\\frac{10}{5} = 2 &gt; \\frac{3}{2}\\).</li>\n<li>Còn <code>(10, 15)</code> (\\(x=5,y=0\\)), <code>(10, 10)</code> (\\(x=2,y=2\\)), <code>(5, 5)</code> (\\(x=1,y=1\\)) đều thuộc \\(S\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ kiểm tra tổng <code>a + b</code> chia hết cho 5:</strong> Cả 4 đáp án đều có tổng chia hết cho 5, nhưng <code>(10, 5)</code> lệch tỷ lệ tối đa <code>3:2</code>!</li>\n</ul>"
  },
  {
    "id": 218,
    "code": "[C2-SET-03]",
    "codeNote": "Cùng khuôn với Câu 120, 206, 214",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Phân biệt quan hệ thuộc (\\(\\in\\)), tập con (\\(\\subseteq\\)) và tích Đề-các với tập rỗng.",
    "cheat": "Soi từng câu:<br>1. <code>a ∈ {a}</code> (Đúng!)<br>2. <code>{a} ∈ {a}</code> (Sai, phải là <code>⊆</code>)<br>3. <code>a ⊆ {a, b}</code> (Sai, <code>a</code> là phần tử)<br>4. <code>{a, b} ∈ {a, b, c, d}</code> (Sai, phải là <code>⊆</code>)<br>5. <code>∅ ⊆ {∅}</code> (Đúng, <code>∅</code> là con mọi tập)<br>6. <code>∅ × {a} = ∅</code> (Đúng!) \\(\\implies\\) <strong><code>1, 5, 6</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Determine the <span class='kw' data-k='1'>true statements</span>:</p><p>1. \\(a \\in \\{a\\}\\)<br>2. \\(\\{a\\} \\in \\{a\\}\\)<br>3. \\(a \\subseteq \\{a, b\\}\\)<br>4. \\(\\{a, b\\} \\in \\{a, b, c, d\\}\\)<br>5. \\(\\varnothing \\subseteq \\{\\varnothing\\}\\)<br>6. \\(\\varnothing \\times \\{a\\} = \\varnothing\\)</p>",
    "viQ": "<p>Xác định các <span class='kw' data-k='1'>mệnh đề đúng</span>:</p><p>1. \\(a \\in \\{a\\}\\)<br>2. \\(\\{a\\} \\in \\{a\\}\\)<br>3. \\(a \\subseteq \\{a, b\\}\\)<br>4. \\(\\{a, b\\} \\in \\{a, b, c, d\\}\\)<br>5. \\(\\varnothing \\subseteq \\{\\varnothing\\}\\)<br>6. \\(\\varnothing \\times \\{a\\} = \\varnothing\\)</p>",
    "options": {
      "A": "1,2,3",
      "B": "1,5,6",
      "C": "1,4,6",
      "D": "2,3,5"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\in\\) nối <em>phần tử</em> với <em>tập hợp</em>; \\(\\subseteq\\) nối <em>tập hợp</em> với <em>tập hợp</em>.</li>\n<li>\\(\\varnothing\\) là tập con của mọi tập hợp; tích Đề-các với \\(\\varnothing\\) luôn bằng \\(\\varnothing\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Câu <strong>1</strong> (\\(a\\) là phần tử của \\(\\{a\\}\\)), câu <strong>5</strong> (tập rỗng là con của mọi tập), và câu <strong>6</strong> (tích với rỗng bằng rỗng) đều <strong>ĐÚNG</strong>.</li>\n<li>Các câu 2, 3, 4 dùng nhầm ký hiệu \\(\\in\\) và \\(\\subseteq\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm <code>∅ ⊆ {∅}</code>:</strong> Dù <code>∅</code> cũng tình cờ là phần tử của <code>{∅}</code>, nhưng với tư cách tập rỗng, <code>∅ ⊆ S</code> luôn đúng với MỌI tập <code>S</code>!</li>\n</ul>"
  },
  {
    "id": 219,
    "code": "[C11-KRU-01]",
    "codeNote": "Cùng khuôn với Câu 114, 161, 176",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung nhỏ nhất (<em>MST</em>) bằng thuật toán Kruskal theo thứ tự chữ cái.",
    "cheat": "Nhặt cạnh trọng số <code>1</code> theo chữ cái: <code>{A,C}, {B,E}, {D,F}</code> (loại ngay A, D!). Sang trọng số <code>2</code>: xét <code>{A,B}</code> trước <code>{A,D}</code> theo thứ tự từ điển, rồi cuối cùng thêm <code>{F,G}</code> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Kruskal's algorithm</span> to find a <span class='kw' data-k='2'>minimum spanning tree</span> for the weighted graph with the first edge being \\(\\{A, C\\}\\). Assume that the vertices are ordered <span class='kw' data-k='3'>alphabetically</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"205\" viewBox=\"0 0 310 205\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"45\" y1=\"40\" x2=\"155\" y2=\"40\"/>\n    <line x1=\"155\" y1=\"40\" x2=\"255\" y2=\"40\"/>\n    <line x1=\"45\" y1=\"40\" x2=\"45\" y2=\"110\"/>\n    <line x1=\"45\" y1=\"110\" x2=\"45\" y2=\"180\"/>\n    <line x1=\"45\" y1=\"40\" x2=\"155\" y2=\"110\"/>\n    <line x1=\"45\" y1=\"110\" x2=\"155\" y2=\"110\"/>\n    <line x1=\"155\" y1=\"40\" x2=\"155\" y2=\"110\"/>\n    <line x1=\"155\" y1=\"110\" x2=\"255\" y2=\"110\"/>\n    <line x1=\"255\" y1=\"40\" x2=\"255\" y2=\"110\"/>\n    <line x1=\"45\" y1=\"180\" x2=\"155\" y2=\"110\"/>\n  </g>\n  <g fill=\"#1d4ed8\">\n    <circle cx=\"45\" cy=\"40\" r=\"4\"/><circle cx=\"155\" cy=\"40\" r=\"4\"/><circle cx=\"255\" cy=\"40\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"110\" r=\"4\"/><circle cx=\"155\" cy=\"110\" r=\"4\"/><circle cx=\"255\" cy=\"110\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"180\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e3a8a\">\n    <text x=\"40\" y=\"28\">A</text><text x=\"150\" y=\"28\">D</text><text x=\"255\" y=\"28\">F</text>\n    <text x=\"25\" y=\"114\">B</text><text x=\"150\" y=\"130\">C</text><text x=\"258\" y=\"128\">G</text>\n    <text x=\"25\" y=\"185\">E</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"98\" y=\"30\">2</text><text x=\"204\" y=\"30\">1</text>\n    <text x=\"30\" y=\"78\">2</text><text x=\"102\" y=\"70\">1</text>\n    <text x=\"163\" y=\"78\">2</text><text x=\"263\" y=\"78\">2</text>\n    <text x=\"95\" y=\"126\">2</text><text x=\"204\" y=\"128\">3</text>\n    <text x=\"30\" y=\"148\">1</text><text x=\"108\" y=\"160\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Kruskal</span> tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span> bắt đầu từ cạnh \\(\\{A, C\\}\\), ưu tiên theo <span class='kw' data-k='3'>thứ tự bảng chữ cái</span>.</p>",
    "options": {
      "A": "{A,C}, {D,F}, {B,E}, {A,D}, {A,B}, {F,G}",
      "B": "{A,C}, {B,E}, {D,F}, {A,D}, {A,B}, {F,G}",
      "C": "{A,C}, {B,E}, {D,F}, {A,B}, {A,D}, {F,G}",
      "D": "{B,E}, {A,C}, {D,F}, {A,D}, {A,B}, {F,G}"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Xếp cạnh theo trọng số tăng dần; nếu bằng trọng số thì ưu tiên theo thứ tự từ điển (<code>{A,B}</code> trước <code>{A,D}</code>, <code>{B,E}</code> trước <code>{D,F}</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Trọng số 1:</strong> <code>{A,C}, {B,E}, {D,F}</code>.</li>\n<li><strong>Trọng số 2:</strong> <code>{A,B}</code> (nối <code>{A,C}</code> và <code>{B,E}</code>), tiếp theo <code>{A,D}</code> (nối sang <code>{D,F}</code>), bỏ <code>{B,C}, {C,D}</code> (tạo chu trình), chọn <code>{F,G}</code>.</li>\n<li>Thứ tự: <code>{A,C}, {B,E}, {D,F}, {A,B}, {A,D}, {F,G}</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo thứ tự <code>{A,B}</code> và <code>{A,D}</code> (chọn nhầm B):</strong> Theo bảng chữ cái, chữ <code>B</code> đứng trước chữ <code>D</code> nên <code>{A,B}</code> phải được chọn trước!</li>\n</ul>"
  },
  {
    "id": 220,
    "code": "[C4-BAS-02]",
    "codeNote": "Cùng khuôn với Câu 46, 51, 87, 150",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory &amp; Bases</em>)",
    "topic": "Chuyển đổi số từ cơ số 5 sang cơ số 3.",
    "cheat": "Đổi sang thập phân: \\(4\\cdot 25 + 3\\cdot 5 + 4 = \\mathbf{119}\\). Chia liên tiếp cho 3 lấy dư ngược lên: <code>119 ÷ 3 = 39 dư 2</code> \\(\\to\\) <code>39 ÷ 3 = 13 dư 0</code> \\(\\to\\) <code>13 ÷ 3 = 4 dư 1</code> \\(\\to\\) <code>4 ÷ 3 = 1 dư 1</code> \\(\\to\\) <code>1</code> \\(\\implies\\) <strong><code>11102</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>base 3 expansion</span> of \\((434)_5\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu diễn cơ số 3</span> của \\((434)_5\\).</p>",
    "options": {
      "A": "10211",
      "B": "11112",
      "C": "11102",
      "D": "11002",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bước 1: Đổi từ cơ số 5 sang hệ thập phân (cơ số 10).</li>\n<li>Bước 2: Chia liên tiếp cho 3 và đọc các số dư từ dưới lên.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((434)_5 = 4\\times 5^2 + 3\\times 5^1 + 4 = 100 + 15 + 4 = 119\\).</li>\n<li>\\(119 = 3\\times 39 + 2\\); \\(39 = 3\\times 13 + 0\\); \\(13 = 3\\times 4 + 1\\); \\(4 = 3\\times 1 + 1\\); \\(1 = 3\\times 0 + 1\\).</li>\n<li>Đọc ngược từ dưới lên: <code>11102</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc xuôi số dư từ trên xuống (<code>20111</code>):</strong> Luôn nhớ đọc số dư từ phép chia cuối cùng ngược lên trên!</li>\n</ul>"
  },
  {
    "id": 221,
    "code": "[C2-CMP-01]",
    "codeNote": "Dạng mới — Tính giá trị hàm hợp (g ∘ f)(x)",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Tính giá trị hàm hợp \\((g \\circ f)(n) = g(f(n))\\).",
    "cheat": "Thay từ phải sang trái: tính <code>f(2) = 2×2 = 4</code> trước, rồi nhét vào <code>g(4) = 3×4 - 1 = 11</code>! Bấm Casio: <kbd class=\"casio-key\">3</kbd><kbd class=\"casio-key\">×</kbd><kbd class=\"casio-key\">(</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">×</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">)</kbd><kbd class=\"casio-key\">-</kbd><kbd class=\"casio-key\">1</kbd><kbd class=\"casio-key\">=</kbd> ra <strong><code>11</code></strong>!",
    "q": "<p>Let \\(f, g : \\mathbb{N} \\to \\mathbb{N}\\) be two <span class='kw' data-k='1'>functions</span> defined respectively by \\(f(n) = 2n\\) and \\(g(n) = 3n - 1\\). The <span class='kw' data-k='2'>value of the composition</span> \\(g \\circ f\\) at \\(n = 2\\) is ____________</p>",
    "viQ": "<p>Cho hai <span class='kw' data-k='1'>hàm số</span> \\(f, g : \\mathbb{N} \\to \\mathbb{N}\\) cho bởi \\(f(n) = 2n\\) và \\(g(n) = 3n - 1\\). <span class='kw' data-k='2'>Giá trị của hàm hợp</span> \\(g \\circ f\\) tại \\(n = 2\\) là ____________</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "20",
      "D": "11",
      "E": "10"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định nghĩa hàm hợp:</strong> \\((g \\circ f)(n) = g(f(n))\\) (tính hàm bên phải \\(f\\) trước, rồi thay vào hàm bên trái \\(g\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(2) = 2 \\times 2 = 4\\).</li>\n<li>\\((g \\circ f)(2) = g(4) = 3 \\times 4 - 1 = \\mathbf{11}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính ngược <code>f(g(2)) = 10</code> (chọn nhầm E):</strong> Đề hỏi \\(g \\circ f\\) (\\(g(f(2))\\)), không phải \\(f \\circ g\\)!</li>\n</ul>"
  },
  {
    "id": 222,
    "code": "[C4-LCM-01]",
    "codeNote": "Dạng mới — Tỷ số lcm(a, b) / gcd(a, b) theo thừa số nguyên tố",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính \\(\\frac{\\text{lcm}(a, b)}{\\gcd(a, b)}\\) từ phân tích thừa số nguyên tố.",
    "cheat": "Số mũ của từng thừa số nguyên tố trong \\(\\frac{\\text{lcm}}{\\gcd}\\) chính là <strong>hiệu tuyệt đối 2 số mũ</strong>: cơ số <code>2</code> (\\(|3-2|=1\\)), cơ số <code>3</code> (\\(|3-3|=0\\)), cơ số <code>5</code> (\\(|2-4|=2\\)), cơ số <code>7</code> (\\(|1-1|=0\\)) \\(\\implies\\) <strong><code>2¹ 5²</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Suppose \\(a = 2^3 3^3 5^2 7^1\\) and \\(b = 2^2 3^3 5^4 7^1\\). <span class='kw' data-k='1'>Find</span> \\(\\frac{\\text{lcm}(a, b)}{\\gcd(a, b)}\\).</p><p>(i) \\(2^1 3^1 5^1 7^1\\)<br>(ii) \\(2^1 5^2\\)<br>(iii) \\(2^1 3^1 5^2\\)<br>(iv) \\(2^2 3^1 5^2\\)</p>",
    "viQ": "<p>Giả sử \\(a = 2^3 3^3 5^2 7^1\\) và \\(b = 2^2 3^3 5^4 7^1\\). <span class='kw' data-k='1'>Tìm</span> \\(\\frac{\\text{lcm}(a, b)}{\\gcd(a, b)}\\).</p><p>(i) \\(2^1 3^1 5^1 7^1\\)<br>(ii) \\(2^1 5^2\\)<br>(iii) \\(2^1 3^1 5^2\\)<br>(iv) \\(2^2 3^1 5^2\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(a,b)\\) lấy <strong>mũ nhỏ nhất</strong> (\\(\\min\\)); \\(\\text{lcm}(a,b)\\) lấy <strong>mũ lớn nhất</strong> (\\(\\max\\)).</li>\n<li>Do đó thương \\(\\frac{\\text{lcm}(a,b)}{\\gcd(a,b)}\\) lấy hiệu số mũ \\(\\max - \\min = |e_1 - e_2|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\text{lcm}(a,b) = 2^3 3^3 5^4 7^1\\); \\(\\gcd(a,b) = 2^2 3^3 5^2 7^1\\).</li>\n<li>Chia nhau: \\(2^{3-2} 3^{3-3} 5^{4-2} 7^{1-1} = 2^1 5^2\\) (mục <strong>(ii)</strong>). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ lại <code>3¹</code> (chọn nhầm C):</strong> Số mũ của 3 bằng nhau (cùng là 3) nên khi chia sẽ triệt tiêu hết (\\(3^0 = 1\\))!</li>\n</ul>"
  },
  {
    "id": 223,
    "code": "[C4-LCG-01]",
    "codeNote": "Cùng khuôn với Câu 205",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính dãy số giả ngẫu nhiên \\(x_1, \\dots, x_5\\) với công thức đồng dư tuyến tính.",
    "cheat": "Thay nối tiếp từ \\(x_0 = 3\\): \\(x_1 = (15+1)\\bmod 9 = \\mathbf{7}\\) (chỉ có <strong>đáp án D</strong> bắt đầu bằng <code>7</code>!) \\(\\implies\\) chốt luôn <strong>Chọn D</strong>!",
    "q": "<p>Find \\(x_1, x_2, x_3, x_4, x_5\\) of the <span class='kw' data-k='1'>sequence of pseudorandom numbers</span> generated by the <span class='kw' data-k='2'>linear congruential generator</span>: \\[x_{n+1} = (5x_n + 1) \\bmod 9 \\quad \\text{with seed } x_0 = 3\\]</p>",
    "viQ": "<p>Tìm \\(x_1, x_2, x_3, x_4, x_5\\) của <span class='kw' data-k='1'>dãy số giả ngẫu nhiên</span> sinh bởi <span class='kw' data-k='2'>bộ sinh đồng dư tuyến tính</span> trên với \\(x_0 = 3\\).</p>",
    "options": {
      "A": "4, 3, 7, 5, 1",
      "B": "6, 4, 3, 7, 0",
      "C": "4, 7, 3, 1, 5",
      "D": "7, 0, 1, 6, 4"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng lần lượt \\(x_{n+1} = (5x_n + 1) \\bmod 9\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x_1 = (5\\cdot 3 + 1) \\bmod 9 = 16 \\bmod 9 = 7\\).</li>\n<li>\\(x_2 = (5\\cdot 7 + 1) \\bmod 9 = 36 \\bmod 9 = 0\\).</li>\n<li>\\(x_3 = (5\\cdot 0 + 1) \\bmod 9 = 1\\).</li>\n<li>\\(x_4 = (5\\cdot 1 + 1) \\bmod 9 = 6\\).</li>\n<li>\\(x_5 = (5\\cdot 6 + 1) \\bmod 9 = 31 \\bmod 9 = 4\\).</li>\n<li>Dãy là <code>7, 0, 1, 6, 4</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm <code>x_0</code> là số đầu tiên:</strong> Đề hỏi <code>x_1, ..., x_5</code>, không in lại seed <code>x_0 = 3</code>!</li>\n</ul>"
  },
  {
    "id": 224,
    "code": "[C8-REC-01]",
    "codeNote": "Dạng mới — Đếm xâu nhị phân chứa hai số 1 liên tiếp",
    "chapterTitle": "Chương 8 - Hệ thức truy hồi (<em>Recurrence Relations</em>)",
    "topic": "Đếm xâu nhị phân độ dài 5 chứa ít nhất hai bit 1 đứng cạnh nhau.",
    "cheat": "<strong>Cách trượt cặp <code>11</code> trực tiếp qua 5 ô (trước <code>11</code> bắt buộc là <code>0</code>):</strong><br>• <code>11 _ _ _</code> = 2³ = <strong>8</strong> · <code>011 _ _</code> = 2² = <strong>4</strong> · <code>_ 011 _</code> = 2² = <strong>4</strong> · <code>_ _ 011</code> (2 ô đầu bỏ 11) = <strong>3</strong><br>⇒ Cộng lại: <code>8 + 4 + 4 + 3 = </code><strong><code>19</code></strong>! <em>(Hoặc dãy <code>2, 3, 5, 8, 13</code> → <code>2⁵ - 13 = 19</code>)</em> ⇒ <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>binary strings</span> of <span class='kw' data-k='2'>length 5</span> that <span class='kw' data-k='3'>contain two consecutive 1s</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>xâu nhị phân</span> có <span class='kw' data-k='2'>độ dài 5</span> <span class='kw' data-k='3'>chứa hai số 1 liên tiếp</span>?</p>",
    "options": {
      "A": "18",
      "B": "19",
      "C": "22",
      "D": "16",
      "E": "24",
      "F": "None of the choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Gọi \\(b_n\\) là số xâu nhị phân độ dài \\(n\\) <strong>không</strong> chứa hai bit <code>1</code> liên tiếp: \\(b_n = b_{n-1} + b_{n-2}\\) với \\(b_1 = 2, b_2 = 3\\).</li>\n<li>Số xâu chứa ít nhất một cặp <code>11</code> là \\(2^n - b_n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(b_1 = 2, b_2 = 3, b_3 = 5, b_4 = 8, b_5 = 13\\).</li>\n<li>Số xâu thỏa yêu cầu: \\(2^5 - 13 = 32 - 13 = \\mathbf{19}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm từng vị trí cặp <code>11</code> rồi nhân <code>4 × 2³ = 32</code>:</strong> Sẽ bị đếm trùng các xâu có từ ba số 1 trở lên như <code>11100</code>!</li>\n</ul>"
  },
  {
    "id": 225,
    "code": "[C11-TRA-01]",
    "codeNote": "Cùng khuôn với Câu 11, 21",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Xác định vị trí của một đỉnh khi duyệt cây theo thứ tự trước (<em>Preorder</em>).",
    "cheat": "Preorder = <strong>Cha trước, Con sau (từ trái sang phải)</strong>: <code>1.a → 2.b → 3.d → 4.e → 5.i → 6.j → 7.m → 8.n</code> \\(\\implies\\) vị trí thứ <strong><code>8</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>position</span> of the letter \\(n\\) when using the <span class='kw' data-k='2'>preorder traversal</span>? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"215\" viewBox=\"0 0 310 215\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"125\" y1=\"22\" x2=\"72\" y2=\"62\"/><line x1=\"125\" y1=\"22\" x2=\"180\" y2=\"62\"/>\n    <line x1=\"72\" y1=\"62\" x2=\"35\" y2=\"108\"/><line x1=\"72\" y1=\"62\" x2=\"110\" y2=\"108\"/>\n    <line x1=\"110\" y1=\"108\" x2=\"75\" y2=\"152\"/><line x1=\"110\" y1=\"108\" x2=\"145\" y2=\"152\"/>\n    <line x1=\"145\" y1=\"152\" x2=\"112\" y2=\"192\"/><line x1=\"145\" y1=\"152\" x2=\"145\" y2=\"192\"/><line x1=\"145\" y1=\"152\" x2=\"180\" y2=\"192\"/>\n    <line x1=\"180\" y1=\"62\" x2=\"145\" y2=\"108\"/><line x1=\"180\" y1=\"62\" x2=\"180\" y2=\"108\"/><line x1=\"180\" y1=\"62\" x2=\"218\" y2=\"108\"/>\n    <line x1=\"218\" y1=\"108\" x2=\"182\" y2=\"152\"/><line x1=\"218\" y1=\"108\" x2=\"255\" y2=\"152\"/>\n    <line x1=\"255\" y1=\"152\" x2=\"255\" y2=\"192\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"125\" cy=\"22\" r=\"3.5\"/><circle cx=\"72\" cy=\"62\" r=\"3.5\"/><circle cx=\"180\" cy=\"62\" r=\"3.5\"/>\n    <circle cx=\"35\" cy=\"108\" r=\"3.5\"/><circle cx=\"110\" cy=\"108\" r=\"3.5\"/><circle cx=\"145\" cy=\"108\" r=\"3.5\"/>\n    <circle cx=\"180\" cy=\"108\" r=\"3.5\"/><circle cx=\"218\" cy=\"108\" r=\"3.5\"/>\n    <circle cx=\"75\" cy=\"152\" r=\"3.5\"/><circle cx=\"145\" cy=\"152\" r=\"3.5\"/><circle cx=\"182\" cy=\"152\" r=\"3.5\"/>\n    <circle cx=\"255\" cy=\"152\" r=\"3.5\"/><circle cx=\"112\" cy=\"192\" r=\"3.5\"/><circle cx=\"145\" cy=\"192\" r=\"3.5\"/>\n    <circle cx=\"180\" cy=\"192\" r=\"3.5\"/><circle cx=\"255\" cy=\"192\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"122\" y=\"13\">a</text><text x=\"58\" y=\"63\">b</text><text x=\"188\" y=\"63\">c</text>\n    <text x=\"29\" y=\"122\">d</text><text x=\"116\" y=\"110\">e</text><text x=\"142\" y=\"122\">f</text>\n    <text x=\"177\" y=\"122\">g</text><text x=\"225\" y=\"110\">h</text><text x=\"72\" y=\"166\">i</text>\n    <text x=\"152\" y=\"154\">j</text><text x=\"178\" y=\"166\">k</text><text x=\"262\" y=\"154\">l</text>\n    <text x=\"106\" y=\"206\">m</text><text x=\"142\" y=\"206\">n</text><text x=\"177\" y=\"206\">o</text>\n    <text x=\"252\" y=\"206\">p</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Vị trí</span> của chữ cái \\(n\\) khi dùng phép <span class='kw' data-k='2'>duyệt tiền thứ tự (Preorder)</span> là thứ mấy?</p>",
    "options": {
      "A": "8",
      "B": "7",
      "C": "6",
      "D": "10",
      "E": "11",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Duyệt Preorder (Tiền thứ tự):</strong> Thăm <strong>Gốc</strong> trước, rồi duyệt đệ quy từng cây con từ <strong>trái sang phải</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự thăm nhánh trái từ gốc <code>a</code>: <code>1. a → 2. b → 3. d → 4. e → 5. i → 6. j → 7. m → 8. n</code>.</li>\n<li>Chữ <code>n</code> đứng ở vị trí thứ <strong>8</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm từ 0 (chọn nhầm B: 7):</strong> Vị trí trong thứ tự duyệt cây luôn đếm từ 1 (phần tử đầu tiên là vị trí 1).</li>\n</ul>"
  },
  {
    "id": 226,
    "code": "[C3-BIG-01]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128, 151, 193",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "So sánh tốc độ tăng Big-O giữa \\(x^2 \\log x\\) và \\(x \\log(x^4)\\).",
    "cheat": "<strong>Casio fx-580VN X (<kbd class=\"casio-key\">MENU 1</kbd>) bấm y hệt đề bằng <kbd class=\"casio-key\">CALC</kbd> <code>1000</code>:</strong><br>• <code>X² log(X)</code> → <strong><code>3,000,000</code></strong> (TO) · <code>X log(X^4)</code> → <strong><code>12,000</code></strong> (NHỎ)<br>• Nhớ: <strong><code>Nhỏ = O(To)</code></strong> ⇒ <strong><code>g(x) = O(f(x))</code></strong> đúng (<strong>(ii)</strong>) ⇒ <strong>Chọn B</strong>!",
    "q": "<p>Let \\(f(x) = x^2 \\log(x)\\) and \\(g(x) = x \\log(x^4)\\). Choose the <span class='kw' data-k='1'>correct statements</span>:</p><p>(i) \\(f(x) = O(g(x))\\)<br>(ii) \\(g(x) = O(f(x))\\)</p>",
    "viQ": "<p>Cho \\(f(x) = x^2 \\log(x)\\) và \\(g(x) = x \\log(x^4)\\). Chọn các <span class='kw' data-k='1'>phát biểu đúng</span>:</p><p>(i) \\(f(x) = O(g(x))\\)<br>(ii) \\(g(x) = O(f(x))\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "Both (i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "C": "Cả (i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính chất logarit: \\(\\log(x^4) = 4 \\log(x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(g(x) = 4 x \\log x\\), \\(f(x) = x^2 \\log x\\).</li>\n<li>Với \\(x \\ge 1\\), \\(g(x) \\le 4 f(x)\\) nên \\(g(x) = O(f(x))\\) là <strong>ĐÚNG</strong>.</li>\n<li>Ngược lại, \\(\\frac{f(x)}{g(x)} = \\frac{x}{4} \\to \\infty\\) nên \\(f(x) \\neq O(g(x))\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn số mũ 4 trong <code>log(x⁴)</code> tưởng to hơn <code>x²</code>:</strong> Số mũ bên trong <code>log</code> chỉ là hằng số nhân ra ngoài (<code>4</code>), không làm tăng bậc đa thức!</li>\n</ul>"
  },
  {
    "id": 227,
    "code": "[C10-EUL-02]",
    "codeNote": "Cùng khuôn với Câu 54, 117, 153, 207",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện đường đi/chu trình Euler trên đồ thị có hướng theo bậc vào/bậc ra.",
    "cheat": "<strong>Mẹo trừ từng cặp (trước − sau):</strong> <code>(3,2)→+1</code>, <code>(2,2)→0</code>, <code>(2,2)→0</code>, <code>(1,2)→-1</code> ⇒ dãy <strong><code>[+1, 0, 0, -1]</code></strong>.<br>• Toàn <code>0</code> → có <em>circuit</em> · Đúng một <code>+1</code>, một <code>-1</code>, còn lại <code>0</code> → <strong>chỉ có <em>path</em>, không có <em>circuit</em></strong> (<strong>(iii)</strong>) ⇒ <strong>Chọn C</strong>!",
    "q": "<p>Let \\(S\\) be the set of all <span class='kw' data-k='1'>directed graphs</span> with the given <span class='kw' data-k='2'>(in-degree, out-degree) sequence</span>: <code>[(3, 2), (2, 2), (2, 2), (1, 2)]</code>. Which of the following is <span class='kw' data-k='3'>TRUE</span>?</p><p>(i) \\(\\forall G \\in S : G\\) has no Euler paths<br>(ii) \\(\\exists G \\in S : G\\) has an Euler circuit<br>(iii) \\(\\exists G \\in S : G\\) has an Euler path, but no Euler circuits</p>",
    "viQ": "<p>Cho \\(S\\) là tập hợp tất cả các <span class='kw' data-k='1'>đồ thị có hướng</span> có <span class='kw' data-k='2'>dãy (bậc vào, bậc ra)</span> là <code>[(3, 2), (2, 2), (2, 2), (1, 2)]</code>. Mệnh đề nào sau đây <span class='kw' data-k='3'>ĐÚNG</span>?</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đồ thị có hướng liên thông yếu:</strong>\n  <br>— Có <strong>chu trình Euler</strong> \\(\\iff\\) mọi đỉnh có \\(\\deg^-(v) = \\deg^+(v)\\).\n  <br>— Có <strong>đường đi Euler</strong> (không phải chu trình) \\(\\iff\\) có đúng 1 đỉnh \\(\\deg^+ - \\deg^- = 1\\) (xuất phát), đúng 1 đỉnh \\(\\deg^- - \\deg^+ = 1\\) (kết thúc), các đỉnh còn lại \\(\\deg^- = \\deg^+\\).\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đỉnh <code>(1, 2)</code> có \\(\\deg^+ - \\deg^- = 1\\); đỉnh <code>(3, 2)</code> có \\(\\deg^- - \\deg^+ = 1\\); hai đỉnh còn lại <code>(2, 2)</code> cân bằng.</li>\n<li>Dễ dàng vẽ được một đồ thị liên thông thỏa dãy bậc này \\(\\implies\\) tồn tại \\(G \\in S\\) có đường đi Euler nhưng không có chu trình Euler (mục <strong>(iii)</strong>). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn tổng bậc bằng 8 rồi tưởng có chu trình Euler (chọn nhầm B):</strong> Tổng in-degree luôn bằng tổng out-degree, nhưng để có <em>chu trình</em> Euler thì TỪNG ĐỈNH một phải có <code>in = out</code>!</li>\n</ul>"
  },
  {
    "id": 228,
    "code": "[C3-BIG-01]",
    "codeNote": "Cùng khuôn với Câu 26, 40, 128, 151, 193, 226",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Xác định các hàm thuộc lớp \\(O(x^3)\\).",
    "cheat": "(i) bậc 3 (<code>8x³</code>) \\(\\implies\\) <strong>Đạt!</strong> (ii) <code>x² × x² = x⁴</code> (bậc 4, loại!). (iii) <code>x³ log x</code> (lớn hơn <code>x³</code>, loại!). Chỉ có <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>functions</span> are \\(O(x^3)\\)?</p><p>(i) \\(f(x) = 8x^3 + 13x^2 + 98x \\log x\\)<br>(ii) \\(f(x) = \\lfloor x^2 + 1 \\rfloor \\lfloor x^2 - 1 \\rfloor\\)<br>(iii) \\(f(x) = 2x^2 + x^3 \\log x\\)</p>",
    "viQ": "<p>Những <span class='kw' data-k='1'>hàm số</span> nào thuộc lớp \\(O(x^3)\\)?</p><p>(i) \\(f(x) = 8x^3 + 13x^2 + 98x \\log x\\)<br>(ii) \\(f(x) = \\lfloor x^2 + 1 \\rfloor \\lfloor x^2 - 1 \\rfloor\\)<br>(iii) \\(f(x) = 2x^2 + x^3 \\log x\\)</p>",
    "options": {
      "A": "(ii)",
      "B": "(i) and (ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(i)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm thuộc \\(O(x^3)\\) khi tốc độ tăng không vượt quá \\(C \\cdot x^3\\) với \\(x\\) đủ lớn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Bậc cao nhất là \\(8x^3 \\implies O(x^3)\\) (<strong>Đúng</strong>).</li>\n<li><strong>(ii):</strong> Tích hai nhân tử bậc 2 cho bậc \\(x^4\\) (<strong>Sai</strong>).</li>\n<li><strong>(iii):</strong> Số hạng \\(x^3 \\log x\\) tăng nhanh hơn \\(x^3\\) (<strong>Sai</strong>).</li>\n<li><strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm <code>x³ log x</code> là <code>O(x³)</code>:</strong> Vì \\(\\log x \\to \\infty\\) nên \\(x^3 \\log x\\) lớn hơn \\(O(x^3)\\)!</li>\n</ul>"
  },
  {
    "id": 229,
    "code": "[C3-PSE-03]",
    "codeNote": "Cùng khuôn với Câu 146, 182, 186",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Theo dõi tất cả các giá trị của biến <code>Max</code> khi chạy thuật toán tìm giá trị lớn nhất.",
    "cheat": "Dãy <code>1, 4, 5, 2, 7, 9, 3</code>: khởi đầu <code>Max = 1</code>, gặp <code>4</code> (đổi 4), gặp <code>5</code> (đổi 5), gặp <code>2</code> (bỏ), gặp <code>7</code> (đổi 7), gặp <code>9</code> (đổi 9), gặp <code>3</code> (bỏ) \\(\\implies\\) <strong><code>1, 4, 5, 7, 9</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span> to find the <span class='kw' data-k='2'>maximum element</span> of a list:</p><pre class='code-box'>Procedure Max(a_1, a_2, ..., a_n: integers)\n    Max := a_1\n    for i := 2 to n do\n        if Max &lt; a_i then Max := a_i</pre><p>If the input is the sequence <code>1, 4, 5, 2, 7, 9, 3</code>, then all the <span class='kw' data-k='3'>values of the variable Max</span> are ___________________</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> tìm <span class='kw' data-k='2'>phần tử lớn nhất</span> của danh sách. Nếu đầu vào là dãy <code>1, 4, 5, 2, 7, 9, 3</code>, tất cả các <span class='kw' data-k='3'>giá trị của biến Max</span> lần lượt là ___________________</p>",
    "options": {
      "A": "4, 5, 7, 9",
      "B": "1, 4, 5, 7, 9",
      "C": "1, 5, 7, 9",
      "D": "1, 4, 5, 2, 7, 9"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biến <code>Max</code> được gán khởi tạo bằng <code>a_1 = 1</code>, sau đó chỉ cập nhật khi gặp phần tử <code>a_i</code> lớn hơn nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo: <code>Max = 1</code>.</li>\n<li><code>i = 2 (4)</code>: <code>1 &lt; 4</code> \\(\\to\\) <code>Max = 4</code>.</li>\n<li><code>i = 3 (5)</code>: <code>4 &lt; 5</code> \\(\\to\\) <code>Max = 5</code>.</li>\n<li><code>i = 4 (2)</code>: giữ nguyên <code>5</code>.</li>\n<li><code>i = 5 (7)</code>: <code>5 &lt; 7</code> \\(\\to\\) <code>Max = 7</code>.</li>\n<li><code>i = 6 (9)</code>: <code>7 &lt; 9</code> \\(\\to\\) <code>Max = 9</code>.</li>\n<li><code>i = 7 (3)</code>: giữ nguyên <code>9</code>.</li>\n<li>Tập giá trị: <code>1, 4, 5, 7, 9</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên giá trị khởi tạo <code>1</code> (chọn nhầm A: <code>4, 5, 7, 9</code>):</strong> Lệnh đầu tiên <code>Max := a_1</code> đã gán <code>Max = 1</code> rồi!</li>\n</ul>"
  },
  {
    "id": 230,
    "code": "[C10-MAT-02]",
    "codeNote": "Cùng khuôn với Câu 210",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính tổng các phần tử trên hàng thứ 3 của ma trận kề đa đồ thị có khuyên.",
    "cheat": "Hàng thứ 3 theo thứ tự <code>a, b, c, d</code> ứng với đỉnh <strong><code>c</code></strong>! Đếm số cạnh nối vào <code>c</code>: <strong>3 cạnh</strong> nối <code>a</code> + <strong>1 cạnh</strong> nối <code>b</code> + <strong>1 khuyên</strong> tại <code>c</code> + <strong>2 cạnh</strong> nối <code>d</code> = <code>3 + 1 + 1 + 2 = 7</code> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>sum of the numbers</span> in the <span class='kw' data-k='2'>third row</span> of the <span class='kw' data-k='3'>adjacency matrix</span>, in the order <code>a, b, c, d</code> of the given graph? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"220\" viewBox=\"0 0 240 220\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1d4ed8\" stroke-width=\"1.6\" fill=\"none\">\n    <!-- a-b (2 edges) -->\n    <line x1=\"45\" y1=\"45\" x2=\"175\" y2=\"45\"/>\n    <path d=\"M 45 45 Q 110 22 175 45\"/>\n    <!-- b-c (1 edge) -->\n    <line x1=\"175\" y1=\"45\" x2=\"175\" y2=\"165\"/>\n    <!-- a-d (1 edge) -->\n    <line x1=\"45\" y1=\"45\" x2=\"45\" y2=\"165\"/>\n    <!-- d-c (2 edges) -->\n    <line x1=\"45\" y1=\"165\" x2=\"175\" y2=\"165\"/>\n    <path d=\"M 45 165 Q 110 185 175 165\"/>\n    <!-- a-c (3 edges) -->\n    <line x1=\"45\" y1=\"45\" x2=\"175\" y2=\"165\"/>\n    <path d=\"M 45 45 Q 135 80 175 165\"/>\n    <path d=\"M 45 45 Q 85 130 175 165\"/>\n    <!-- loops at b, c, d -->\n    <circle cx=\"192\" cy=\"30\" r=\"15\"/>\n    <circle cx=\"192\" cy=\"180\" r=\"15\"/>\n    <circle cx=\"30\" cy=\"180\" r=\"15\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"45\" cy=\"45\" r=\"3.5\"/><circle cx=\"175\" cy=\"45\" r=\"3.5\"/>\n    <circle cx=\"175\" cy=\"165\" r=\"3.5\"/><circle cx=\"45\" cy=\"165\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"28\" y=\"34\">a</text><text x=\"190\" y=\"65\">b</text>\n    <text x=\"206\" y=\"198\">c</text><text x=\"58\" y=\"194\">d</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tổng các số ở <span class='kw' data-k='2'>hàng thứ ba</span> của <span class='kw' data-k='3'>ma trận kề</span> (theo thứ tự <code>a, b, c, d</code>) của đồ thị đã cho là bao nhiêu?</p>",
    "options": {
      "A": "5",
      "B": "6",
      "C": "7",
      "D": "8"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong ma trận kề của đa đồ thị có khuyên (theo giáo trình Rosen): phần tử \\(A_{ij}\\) (với \\(i \\neq j\\)) là số cạnh nối \\(i\\) và \\(j\\); còn phần tử trên đường chéo \\(A_{ii}\\) là <strong>số khuyên</strong> tại đỉnh \\(i\\) (mỗi khuyên tính là <code>1</code> trong ma trận kề!).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hàng 3 ứng với đỉnh <code>c</code>:\n  <br>— Số cạnh <code>c - a</code> = <code>3</code>.\n  <br>— Số cạnh <code>c - b</code> = <code>1</code>.\n  <br>— Số khuyên tại <code>c</code> = <code>1</code>.\n  <br>— Số cạnh <code>c - d</code> = <code>2</code>.</li>\n<li>Hàng 3 là <code>[3, 1, 1, 2]</code> \\(\\implies\\) Tổng = \\(3 + 1 + 1 + 2 = \\mathbf{7}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính khuyên bằng 2 (chọn nhầm D: 8):</strong> Khi tính <em>bậc</em> (degree) thì khuyên tính 2, nhưng trong <em>ma trận kề</em> (adjacency matrix), 1 khuyên ghi số <strong>1</strong> ở vị trí \\(A_{cc}\\)!</li>\n</ul>"
  },
  {
    "id": 231,
    "code": "[C6-CNT-01]",
    "codeNote": "Dạng mới — Đếm xâu 4 chữ số thập phân chứa đúng ba số 9",
    "chapterTitle": "Chương 6 - Đếm &amp; Tổ hợp (<em>Counting</em>)",
    "topic": "Đếm xâu 4 chữ số thập phân có đúng 3 chữ số 9.",
    "cheat": "Chọn 1 chỗ cho chữ số khác 9: <strong>4 vị trí</strong>; chữ số đó có <strong>9 cách chọn</strong> (<code>0..8</code>) \\(\\implies 4 \\times 9 = \\mathbf{36}\\)! Bấm Casio: <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">9</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>36</code></strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strings of four decimal digits</span> in which there are <span class='kw' data-k='2'>exactly three 9s</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>xâu gồm 4 chữ số thập phân</span> trong đó có <span class='kw' data-k='2'>đúng ba chữ số 9</span>?</p>",
    "options": {
      "A": "27",
      "B": "36",
      "C": "45",
      "D": "56"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng quy tắc nhân: chọn vị trí cho chữ số không phải <code>9</code> (\\(\\binom{4}{1} = 4\\) cách), rồi chọn giá trị khác <code>9</code> từ <code>{0, 1, ..., 8}</code> (9 cách).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số xâu = \\(4 \\times 9 = \\mathbf{36}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy loại số 0 ở đầu (chọn nhầm A: 27):</strong> Đề nói <em>strings of four decimal digits</em> (xâu ký tự số), nên <code>0999</code> hoàn toàn hợp lệ!</li>\n</ul>"
  },
  {
    "id": 232,
    "code": "[C2-FUN-02]",
    "codeNote": "Cùng khuôn với Câu 180",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Kiểm tra quy tắc \\(f(n) = \\sqrt{n}\\) nào là hàm số hợp lệ.",
    "cheat": "(i) \\(\\sqrt{2} \\notin \\mathbb{N}\\) (loại!). (iii) \\(\\sqrt{-1}\\) không xác định trên \\(\\mathbb{R}\\) (loại!). Chỉ có <strong>(ii) \\(\\mathbb{N} \\to \\mathbb{R}\\)</strong> hợp lệ \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following is a <span class='kw' data-k='1'>function</span>?</p><p>(i) \\(f : \\mathbb{N} \\to \\mathbb{N},\\quad f(n) = \\sqrt{n}\\)<br>(ii) \\(f : \\mathbb{N} \\to \\mathbb{R},\\quad f(n) = \\sqrt{n}\\)<br>(iii) \\(f : \\mathbb{R} \\to \\mathbb{N},\\quad f(n) = \\sqrt{n}\\)</p>",
    "viQ": "<p>Quy tắc nào sau đây là một <span class='kw' data-k='1'>hàm số</span>?</p><p>(i) \\(f : \\mathbb{N} \\to \\mathbb{N},\\quad f(n) = \\sqrt{n}\\)<br>(ii) \\(f : \\mathbb{N} \\to \\mathbb{R},\\quad f(n) = \\sqrt{n}\\)<br>(iii) \\(f : \\mathbb{R} \\to \\mathbb{N},\\quad f(n) = \\sqrt{n}\\)</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "None of the other choices is correct",
      "D": "(i)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(f: A \\to B\\) là hàm số khi mọi \\(n \\in A\\) đều cho ra giá trị xác định thuộc \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> \\(f(2) = \\sqrt{2} \\notin \\mathbb{N}\\) \\(\\implies\\) sai tập đích.</li>\n<li><strong>(ii):</strong> Với mọi \\(n \\in \\mathbb{N}\\) (\\(n \\ge 0\\)), \\(\\sqrt{n} \\in \\mathbb{R}\\) luôn xác định \\(\\implies\\) <strong>hàm số hợp lệ</strong>!</li>\n<li><strong>(iii):</strong> Với \\(n = -1 \\in \\mathbb{R}\\), \\(\\sqrt{-1}\\) không tồn tại trong \\(\\mathbb{N}\\) \\(\\implies\\) loại. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm tập đích \\(\\mathbb{N}\\) và \\(\\mathbb{R}\\):</strong> Căn bậc hai của số tự nhiên không phải lúc nào cũng nguyên, nên tập đích phải là \\(\\mathbb{R}\\)!</li>\n</ul>"
  },
  {
    "id": 233,
    "code": "[C10-MAT-03]",
    "codeNote": "Cùng khuôn với Câu 210, 230",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số chữ số 1 trong ma trận liên thuộc (<em>Incidence Matrix</em>) của \\(K_3\\).",
    "cheat": "Mỗi cạnh của đồ thị vô hướng luôn nối <strong>2 đỉnh</strong>, nên mỗi cột trong ma trận liên thuộc có đúng <strong>2 số 1</strong>! Đồ thị \\(K_3\\) có <strong>3 cạnh</strong> \\(\\implies 3 \\times 2 = \\mathbf{6}\\) số 1 \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>1s</span> are there in the <span class='kw' data-k='2'>incident matrix</span> of the graph \\(K_3\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số 1</span> trong <span class='kw' data-k='2'>ma trận liên thuộc</span> của đồ thị \\(K_3\\)?</p>",
    "options": {
      "A": "6",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "9"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Ma trận liên thuộc (<em>Incidence matrix</em>):</strong> Hàng là đỉnh, cột là cạnh; ô \\((v, e) = 1\\) nếu đỉnh \\(v\\) nối với cạnh \\(e\\).</li>\n<li>Trong đơn đồ thị có \\(|E|\\) cạnh, tổng số số 1 bằng \\(2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(K_3\\) là hình tam giác có \\(|E| = \\binom{3}{2} = 3\\) cạnh.</li>\n<li>Số lượng số 1 = \\(2 \\times 3 = \\mathbf{6}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang ma trận kề (Adjacency matrix):</strong> Trong ma trận kề của \\(K_3\\) cũng có 6 số 1, nhưng đừng nhầm khái niệm hàng×cột giữa hai loại ma trận!</li>\n</ul>"
  },
  {
    "id": 234,
    "code": "[C2-SET-04]",
    "codeNote": "Cùng khuôn với Câu 120, 206, 214, 218",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Suy luận bao hàm tập hợp từ tích Đề-các \\(A \\times B \\subseteq B \\times C\\).",
    "cheat": "Lấy cặp bất kỳ <code>(a, b) ∈ A × B</code> \\(\\implies (a, b) ∈ B × C\\) \\(\\implies a ∈ B\\) và \\(b ∈ C\\) \\(\\implies\\) <strong><code>A ⊆ B</code> và <code>B ⊆ C</code></strong> \\(\\implies\\) <strong><code>A ⊆ B ⊆ C</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(A, B, C\\) be <span class='kw' data-k='1'>nonempty sets</span> such that \\(A \\times B \\subseteq B \\times C\\). Choose the <span class='kw' data-k='2'>correct statement</span>.</p><p>(i) \\(A \\subseteq B \\subseteq C\\)<br>(ii) \\(B \\subseteq C \\subseteq A\\)<br>(iii) \\(C \\subseteq B \\subseteq A\\)</p>",
    "viQ": "<p>Cho \\(A, B, C\\) là các <span class='kw' data-k='1'>tập khác rỗng</span> thỏa \\(A \\times B \\subseteq B \\times C\\). Chọn <span class='kw' data-k='2'>phát biểu đúng</span>.</p><p>(i) \\(A \\subseteq B \\subseteq C\\)<br>(ii) \\(B \\subseteq C \\subseteq A\\)<br>(iii) \\(C \\subseteq B \\subseteq A\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với \\(A, B\\) khác rỗng: \\(A \\times B \\subseteq B \\times C \\iff A \\subseteq B\\) và \\(B \\subseteq C\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(B \\neq \\varnothing\\), lấy cố định \\(b_0 \\in B\\). Với mọi \\(a \\in A\\), \\((a, b_0) \\in A \\times B \\subseteq B \\times C \\implies a \\in B\\), suy ra \\(A \\subseteq B\\).</li>\n<li>Tương tự, lấy cố định \\(a_0 \\in A\\). Với mọi \\(b \\in B\\), \\((a_0, b) \\in A \\times B \\subseteq B \\times C \\implies b \\in C\\), suy ra \\(B \\subseteq C\\).</li>\n<li>Vậy \\(A \\subseteq B \\subseteq C\\) (mục <strong>(i)</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc ngược chiều bao hàm (chọn nhầm D):</strong> Tập bên trái luôn là tập con của tập tương ứng bên phải!</li>\n</ul>"
  },
  {
    "id": 235,
    "code": "[C1-INF-01]",
    "codeNote": "Dạng mới — Suy luận logic từ các tiền đề (Rules of Inference)",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Rules of Inference</em>)",
    "topic": "Rút ra kết luận đúng bằng quy tắc suy diễn Modus Tollens và Disjunctive Syllogism.",
    "cheat": "An <strong>không</strong> học Discrete Math \\(\\implies\\) An không phải CS \\(\\implies\\) An là <strong>Math major (ii)</strong>! Bình <strong>không</strong> học Calculus \\(\\implies\\) Bình không phải Math \\(\\implies\\) Bình là <strong>CS major (iii)</strong>! Chốt <strong>(ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>premises</span>:<br>\"Every student in this class is either a Computer Science major or a Math major\",<br>\"Every Computer Science major studies Discrete Mathematics\",<br>\"Every Math major studies Calculus\",<br>\"An, a student in this class, does not study Discrete Mathematics\",<br>\"Binh, a student in this class, does not study Calculus\".<br>Which <span class='kw' data-k='2'>conclusion</span> can be drawn?</p><p>(i) An is a Computer Science major<br>(ii) An is a Math major<br>(iii) Binh is a Computer Science major<br>(iv) Binh is a Math major</p>",
    "viQ": "<p>Từ các <span class='kw' data-k='1'>tiền đề</span> trên, có thể rút ra <span class='kw' data-k='2'>kết luận</span> nào?</p><p>(i) An học ngành Khoa học máy tính<br>(ii) An học ngành Toán<br>(iii) Bình học ngành Khoa học máy tính<br>(iv) Bình học ngành Toán</p>",
    "options": {
      "A": "(i) and (iii)",
      "B": "(ii) and (iii)",
      "C": "(i) and (iv)",
      "D": "(ii) and (iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Modus Tollens:</strong> Từ \\(P \\to Q\\) và \\(\\neg Q\\), suy ra \\(\\neg P\\).</li>\n<li><strong>Disjunctive Syllogism:</strong> Từ \\(P \\lor Q\\) và \\(\\neg P\\), suy ra \\(Q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Với An:</strong> An không học Discrete Math \\(\\implies\\) không phải ngành CS \\(\\implies\\) An học <strong>Math major</strong> (<strong>ii</strong>).</li>\n<li><strong>Với Bình:</strong> Bình không học Calculus \\(\\implies\\) không phải ngành Math \\(\\implies\\) Bình học <strong>CS major</strong> (<strong>iii</strong>).</li>\n<li>Vậy <strong>(ii) and (iii)</strong> đúng. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy ghép nhầm tên An và Bình:</strong> Đọc kỹ câu phủ định đi với từng tên!</li>\n</ul>"
  },
  {
    "id": 236,
    "code": "[C10-PTH-01]",
    "codeNote": "Cùng khuôn với Câu 209",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài 3 giữa hai đỉnh khác phe của \\(K_{2,2}\\).",
    "cheat": "Theo giáo trình Rosen (tính bằng lũy thừa ma trận kề \\(A^3\\)): từ \\(u\\) (bên trái) đi sang bên phải (<strong>2 cách</strong>), quay lại bên trái (<strong>2 cách</strong>), rồi sang đúng \\(v\\) bên phải (<strong>1 cách</strong>) \\(\\implies 2 \\times 2 \\times 1 = \\mathbf{4}\\) đường đi! <strong>Chọn A</strong>!",
    "q": "<p>Let \\(u, v\\) be two vertices on <span class='kw' data-k='1'>different sides</span> of the <span class='kw' data-k='2'>bipartite graph</span> \\(K_{2,2}\\). How many <span class='kw' data-k='3'>paths of length 3</span> from \\(u\\) to \\(v\\)?</p>",
    "viQ": "<p>Cho \\(u, v\\) là hai đỉnh ở <span class='kw' data-k='1'>hai phía khác nhau</span> của <span class='kw' data-k='2'>đồ thị lưỡng phân</span> \\(K_{2,2}\\). Có bao nhiêu <span class='kw' data-k='3'>đường đi độ dài 3</span> từ \\(u\\) đến \\(v\\)?</p>",
    "options": {
      "A": "4",
      "B": "2",
      "C": "0",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong giáo trình Rosen (mục 10.4), số đường đi (<em>paths</em>, cho phép lặp đỉnh/cạnh) độ dài \\(r\\) từ \\(u\\) đến \\(v\\) chính là phần tử \\((A^r)_{u,v}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Gọi hai phe là \\(\\{u, u'\\}\\) và \\(\\{v, v'\\}\\). Hành trình độ dài 3 từ \\(u\\) đến \\(v\\) có dạng: \\(u \\to \\text{Phe phải (2 cách)} \\to \\text{Phe trái (2 cách)} \\to v \\text{ (1 cách)}\\).</li>\n<li>Tổng số đường đi: \\(2 \\times 2 \\times 1 = \\mathbf{4}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng chỉ có 1 đường đi đơn (<em>simple path</em>):</strong> Đề dùng từ <em>paths</em> (theo nghĩa walk/A³ trong sách Rosen), không phải <em>simple paths</em>!</li>\n</ul>"
  },
  {
    "id": 237,
    "code": "[C10-DEG-02]",
    "codeNote": "Cùng khuôn với Câu 19, 108, 177",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Áp dụng Định lý Bắt tay tính số cạnh của đồ thị 6 đỉnh.",
    "cheat": "Bấm Casio: <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">4</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>8</code></strong>! <strong>Chọn B</strong>!",
    "q": "<p>Let \\(G\\) be an <span class='kw' data-k='1'>undirected graph</span> with <span class='kw' data-k='2'>6 vertices</span>, in which 2 vertices are of <span class='kw' data-k='3'>degree 4</span> and 4 vertices are of <span class='kw' data-k='4'>degree 2</span>. How many <span class='kw' data-k='5'>edges</span> does \\(G\\) have?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>đồ thị vô hướng</span> \\(G\\) có <span class='kw' data-k='2'>6 đỉnh</span>, trong đó 2 đỉnh có <span class='kw' data-k='3'>bậc 4</span> và 4 đỉnh có <span class='kw' data-k='4'>bậc 2</span>. \\(G\\) có bao nhiêu <span class='kw' data-k='5'>cạnh</span>?</p>",
    "options": {
      "A": "7",
      "B": "8",
      "C": "9",
      "D": "10",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý Bắt tay:</strong> \\(|E| = \\frac{1}{2} \\sum \\deg(v)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng bậc = \\(2 \\times 4 + 4 \\times 2 = 16\\).</li>\n<li>Số cạnh = \\(16 / 2 = \\mathbf{8}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên chia 2:</strong> Tổng bậc là 16, nhớ chia đôi ra 8 cạnh!</li>\n</ul>"
  },
  {
    "id": 238,
    "code": "[C3-SRT-02]",
    "codeNote": "Cùng khuôn với Câu 107, 192, 196",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số lần đổi chỗ (<em>swaps</em>) của thuật toán Bubble Sort.",
    "cheat": "Số lần swap của Bubble Sort bằng đúng <strong>số cặp nghịch thế</strong> (số đứng trước lớn hơn số đứng sau) trong <code>{4, 2, 3, 1}</code>: <code>(4,2), (4,3), (4,1), (2,1), (3,1)</code> = <strong>5 cặp</strong> \\(\\implies\\) <strong>5 swaps</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>In the <span class='kw' data-k='1'>bubble sort algorithm</span>:</p><pre class='code-box'>procedure bubble sort (a_1, a_2, ..., a_n integers)\n    for i = 1 to n - 1\n        for j = 1 to n - i\n            if a_j &gt; a_{j+1} then\n                swap(a_j, a_{j+1})</pre><p>If the input is the list <code>{4, 2, 3, 1}</code>, how many <span class='kw' data-k='2'>swaps</span> are used?</p>",
    "viQ": "<p>Trong <span class='kw' data-k='1'>thuật toán sắp xếp nổi bọt (Bubble Sort)</span>, nếu đầu vào là <code>{4, 2, 3, 1}</code> thì cần bao nhiêu <span class='kw' data-k='2'>lần đổi chỗ (swap)</span>?</p>",
    "options": {
      "A": "3",
      "B": "5",
      "C": "4",
      "D": "None of the other choices is correct",
      "E": "6"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần <code>swap</code> khử đúng 1 cặp nghịch thế (\\(a_u &gt; a_v\\) với \\(u &lt; v\\)), nên tổng số lần <code>swap</code> bằng đúng tổng số cặp nghịch thế ban đầu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vòng <code>i = 1</code>: <code>[4,2,3,1]</code> \\(\\to\\) <code>[2,4,3,1]</code> (1) \\(\\to\\) <code>[2,3,4,1]</code> (2) \\(\\to\\) <code>[2,3,1,4]</code> (3).</li>\n<li>Vòng <code>i = 2</code>: <code>[2,3,1,4]</code> \\(\\to\\) <code>[2,1,3,4]</code> (4).</li>\n<li>Vòng <code>i = 3</code>: <code>[2,1,3,4]</code> \\(\\to\\) <code>[1,2,3,4]</code> (5).</li>\n<li>Tổng cộng <strong>5</strong> lần swap. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dùng công thức worst-case <code>n(n-1)/2 = 6</code> (chọn nhầm E):</strong> Ở đây <code>2 &lt; 3</code> đã đúng thứ tự sẵn nên không tốn swap cho cặp <code>(2,3)</code>!</li>\n</ul>"
  },
  {
    "id": 239,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 36, 91, 144, 201",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức trung tố sang dạng tiền tố (<em>Prefix Notation</em>).",
    "cheat": "Tách hai vế dấu <code>+</code> chính: vế trái <code>(x - y) ↑ 2</code> \\(\\to\\) <code>↑ - x y 2</code>; vế phải <code>x * (y + 5)</code> \\(\\to\\) <code>* x + y 5</code>. Ghép dấu <code>+</code> ra đầu: <strong><code>+ ↑ - x y 2 * x + y 5</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>prefix notation</span> for the <span class='kw' data-k='2'>expression</span> \\((x - y) \\uparrow 2 + x * (y + 5)\\).</p><p>(i) \\(x - y \\uparrow 2 + x * y + 5\\)<br>(ii) \\(x\\; y - 2 \\uparrow x\\; y\\; 5 + * +\\)<br>(iii) \\(+ \\uparrow - x\\; y\\; 2 * x + y\\; 5\\)<br>(iv) \\(+ \\uparrow - x\\; y\\; 2 * x\\; 5 + y\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>ký pháp tiền tố</span> của <span class='kw' data-k='2'>biểu thức</span> \\((x - y) \\uparrow 2 + x * (y + 5)\\).</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(iv)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc Prefix:</strong> Đưa dấu phép toán lên trước 2 toán hạng của nó (theo thứ tự ưu tiên: ngoặc \\(\\to\\) lũy thừa \\(\\to\\) nhân \\(\\to\\) cộng).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>(x - y) ↑ 2</code> \\(\\to\\) <code>↑ - x y 2</code>.</li>\n<li><code>x * (y + 5)</code> \\(\\to\\) <code>* x + y 5</code>.</li>\n<li>Cộng hai vế: <code>+ ↑ - x y 2 * x + y 5</code> (mục <strong>(iii)</strong>). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm (ii) (đây là dạng Postfix) hoặc (iv) (đảo <code>5 + y</code> thay vì <code>+ y 5</code>):</strong> Tiền tố thì dấu <code>+</code> phải đứng trước cả <code>y</code> và <code>5</code>!</li>\n</ul>"
  },
  {
    "id": 240,
    "code": "[C1-QNT-02]",
    "codeNote": "Cùng khuôn với Câu 7, 148, 157, 166",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Predicates &amp; Quantifiers</em>)",
    "topic": "Nhận diện biểu thức nào đã trở thành mệnh đề (<em>Proposition</em>).",
    "cheat": "Hàm vị từ \\(P(x)\\) trở thành <strong>mệnh đề</strong> (xác định được Đúng/Sai) khi <strong>không còn biến tự do</strong> (hoặc đã thay bằng hằng số <code>a, b, c</code>, hoặc đã gắn lượng từ <code>∀, ∃</code>). Cả <strong>(i), (ii), (iii)</strong> đều không còn biến tự do \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(P(x)\\) be a <span class='kw' data-k='1'>propositional function</span> on \\(\\{a, b, c\\}\\). Which <span class='kw' data-k='2'>statements</span> are <span class='kw' data-k='3'>proposition</span>?</p><p>(i) \\(P(c)\\)<br>(ii) \\(\\forall x P(x)\\)<br>(iii) \\(\\neg P(a) \\lor P(b)\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\) là một <span class='kw' data-k='1'>hàm mệnh đề</span> trên \\(\\{a, b, c\\}\\). Những <span class='kw' data-k='2'>phát biểu</span> nào là <span class='kw' data-k='3'>mệnh đề</span>?</p><p>(i) \\(P(c)\\)<br>(ii) \\(\\forall x P(x)\\)<br>(iii) \\(\\neg P(a) \\lor P(b)\\)</p>",
    "options": {
      "A": "(i) and (ii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(i), (ii) and (iii)",
      "E": "(iii)",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Có 2 cách biến hàm vị từ \\(P(x)\\) thành mệnh đề:\n  <br>1. Gán giá trị cụ thể cho biến (như \\(P(c), P(a), P(b)\\)).\n  <br>2. Ràng buộc biến bằng lượng từ (như \\(\\forall x P(x), \\exists x P(x)\\)).\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) \\(P(c)\\):</strong> đã thay \\(x = c\\) \\(\\implies\\) là mệnh đề.</li>\n<li><strong>(ii) \\(\\forall x P(x)\\):</strong> đã gắn lượng từ \\(\\forall x\\) \\(\\implies\\) là mệnh đề.</li>\n<li><strong>(iii) \\(\\neg P(a) \\lor P(b)\\):</strong> hợp của hai mệnh đề \\(\\neg P(a)\\) và \\(P(b)\\) \\(\\implies\\) là mệnh đề.</li>\n<li>Vậy cả 3 đều là mệnh đề. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng tổ hợp logic (iii) không phải mệnh đề:</strong> Phủ định và tuyển của các mệnh đề vẫn là mệnh đề!</li>\n</ul>"
  },
  {
    "id": 241,
    "code": "[C2-BIT-01]",
    "codeNote": "Cùng khuôn với Câu 211",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Biểu diễn tập con của \\(\\{0, 1, \\dots, 10\\}\\) bằng xâu bit.",
    "cheat": "Đánh số 11 vị trí từ <code>0</code> đến <code>10</code>: có mặt trong <code>{0, 1, 4, 5, 8, 9}</code> thì điền <code>1</code>, thiếu điền <code>0</code> \\(\\implies\\) <code>11 00 11 00 11 0</code> = <strong><code>11001100110</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}\\). The <span class='kw' data-k='1'>bit string</span> representing the <span class='kw' data-k='2'>subset</span> \\(\\{0, 1, 4, 5, 8, 9\\}\\) is _____________________</p>",
    "viQ": "<p>Cho \\(U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}\\). <span class='kw' data-k='1'>Xâu bit</span> biểu diễn <span class='kw' data-k='2'>tập con</span> \\(\\{0, 1, 4, 5, 8, 9\\}\\) là _____________________</p>",
    "options": {
      "A": "11001100110",
      "B": "11001100111",
      "C": "11101100110",
      "D": "11011101110",
      "E": "10011001100"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tập \\(U\\) có 11 phần tử (từ 0 đến 10), ứng với xâu độ dài 11 bit.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>0(1) 1(1) 2(0) 3(0) 4(1) 5(1) 6(0) 7(0) 8(1) 9(1) 10(0)</code> \\(\\implies\\) <code>11001100110</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm phần tử cuối <code>10</code> (chọn nhầm B):</strong> Số <code>10</code> không nằm trong tập con nên bit cuối cùng phải là <code>0</code>!</li>\n</ul>"
  },
  {
    "id": 242,
    "code": "[C6-INC-02]",
    "codeNote": "Cùng khuôn với Câu 130, 185, 203",
    "chapterTitle": "Chương 6 - Đếm &amp; Tổ hợp (<em>Counting &amp; Inclusion-Exclusion</em>)",
    "topic": "Đếm số nguyên dương \\(\\le 100\\) chia hết cho <strong>đúng một</strong> trong hai số 6 hoặc 9.",
    "cheat": "Đề hỏi <strong>exactly one</strong> (chia hết cho đúng 1 số, <em>bỏ phần chung</em>!).<br>— Chia hết 6: \\(\\lfloor 100/6 \\rfloor = 16\\)<br>— Chia hết 9: \\(\\lfloor 100/9 \\rfloor = 11\\)<br>— Chia hết cả 6 &amp; 9 (BCNN = 18): \\(\\lfloor 100/18 \\rfloor = 5\\)<br>Bấm Casio: <kbd class=\"casio-key\">16</kbd> <kbd class=\"casio-key\">+</kbd> <kbd class=\"casio-key\">11</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>17</code></strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers</span> <span class='kw' data-k='2'>not exceeding 100</span> and <span class='kw' data-k='3'>divisible by exactly one of 6 or 9</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương</span> <span class='kw' data-k='2'>không vượt quá 100</span> và <span class='kw' data-k='3'>chia hết cho đúng một trong hai số 6 hoặc 9</span>?</p>",
    "options": {
      "A": "17",
      "B": "22",
      "C": "26",
      "D": "27",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức hiệu đối xứng (chỉ thuộc đúng 1 tập):</strong> \\(|A \\oplus B| = |A| + |B| - 2|A \\cap B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|A_6| = \\lfloor 100/6 \\rfloor = 16\\); \\(|A_9| = \\lfloor 100/9 \\rfloor = 11\\).</li>\n<li>\\(|A_6 \\cap A_9| = \\lfloor 100/18 \\rfloor = 5\\).</li>\n<li>Số phần tử chia hết cho đúng một trong hai số: \\(16 + 11 - 2 \\times 5 = \\mathbf{17}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy trừ 1 lần phần giao (chọn nhầm B: 22):</strong> Chữ <strong>exactly one</strong> buộc phải trừ <strong>2 lần</strong> phần giao (vì cả hai tập đều đang chứa phần giao mà ta phải loại bỏ hoàn toàn)!</li>\n</ul>"
  },
  {
    "id": 243,
    "code": "[C10-SCC-01]",
    "codeNote": "Dạng mới — Đếm số thành phần liên thông mạnh (SCC) của đồ thị có hướng",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số thành phần liên thông mạnh (<em>Strongly Connected Components - SCC</em>).",
    "cheat": "Tìm vòng tròn mũi tên đi qua lại được: 4 đỉnh <code>TL, TR, M, R</code> chạy kín theo 2 vòng <code>TL → TR → M → TL</code> và <code>TR → M → R → TR</code> tạo thành <strong>1 SCC</strong>! Đỉnh góc dưới-trái (<code>BL</code>) chỉ có mũi tên đi VÀO (<strong>1 SCC</strong>). Đỉnh góc dưới-phải (<code>BR</code>) chỉ có mũi tên đi RA (<strong>1 SCC</strong>) \\(\\implies\\) Tổng cộng <strong><code>3</code> SCC</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strongly connected components</span> does this <span class='kw' data-k='2'>graph</span> have?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"190\" viewBox=\"0 0 260 190\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs>\n    <marker id=\"arr243\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\">\n      <polygon points=\"0 0, 7 3.5, 0 7\" fill=\"#1e293b\"/>\n    </marker>\n  </defs>\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"35\" y1=\"25\" x2=\"122\" y2=\"25\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"35\" y1=\"25\" x2=\"35\" y2=\"155\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"130\" y1=\"165\" x2=\"43\" y2=\"165\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"130\" y1=\"165\" x2=\"130\" y2=\"33\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"130\" y1=\"165\" x2=\"88\" y2=\"102\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"82\" y1=\"95\" x2=\"41\" y2=\"33\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"130\" y1=\"25\" x2=\"88\" y2=\"88\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"82\" y1=\"95\" x2=\"192\" y2=\"95\" marker-end=\"url(#arr243)\"/>\n    <line x1=\"200\" y1=\"95\" x2=\"136\" y2=\"31\" marker-end=\"url(#arr243)\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\">\n    <circle cx=\"35\" cy=\"25\" r=\"7\"/><circle cx=\"130\" cy=\"25\" r=\"7\"/>\n    <circle cx=\"82\" cy=\"95\" r=\"7\"/><circle cx=\"200\" cy=\"95\" r=\"7\"/>\n    <circle cx=\"35\" cy=\"165\" r=\"7\"/><circle cx=\"130\" cy=\"165\" r=\"7\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị có hướng trên có bao nhiêu <span class='kw' data-k='1'>thành phần liên thông mạnh</span>?</p>",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Thành phần liên thông mạnh (SCC):</strong> Là tập con cực đại các đỉnh sao cho giữa hai đỉnh bất kỳ đều có đường đi có hướng qua lại lẫn nhau.</li>\n</ul>",
    "stepsHtml": "<div class=\"svg-wrap\" style=\"margin:8px 0 10px;text-align:center;\">\n<svg width=\"320\" height=\"225\" viewBox=\"0 0 320 225\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;max-width:100%;\">\n  <defs>\n    <marker id=\"arr243b\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><polygon points=\"0 0, 7 3.5, 0 7\" fill=\"#2563eb\"/></marker>\n    <marker id=\"arr243g\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><polygon points=\"0 0, 7 3.5, 0 7\" fill=\"#64748b\"/></marker>\n  </defs>\n  <!-- SCC 1 region (blue) -->\n  <path d=\"M 22,12 L 152,12 L 228,88 L 228,118 L 76,118 L 22,52 Z\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <text x=\"218\" y=\"26\" font-size=\"11.5\" font-weight=\"800\" fill=\"#2563eb\" text-anchor=\"middle\">SCC 1 (4 đỉnh)</text>\n  <text x=\"218\" y=\"40\" font-size=\"10\" fill=\"#1d4ed8\" text-anchor=\"middle\">1→2→3→1 &amp; 2→3→4→2</text>\n  <!-- SCC 2 region (orange) -->\n  <circle cx=\"45\" cy=\"175\" r=\"20\" fill=\"rgba(245,158,11,0.16)\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <text x=\"45\" y=\"210\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">SCC 2 (chỉ VÀO)</text>\n  <!-- SCC 3 region (red) -->\n  <circle cx=\"140\" cy=\"175\" r=\"20\" fill=\"rgba(239,68,68,0.14)\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <text x=\"225\" y=\"180\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\" text-anchor=\"middle\">SCC 3 (chỉ RA)</text>\n  <line x1=\"162\" y1=\"175\" x2=\"182\" y2=\"175\" stroke=\"#dc2626\" stroke-width=\"1.2\"/>\n  <!-- Non-SCC connecting edges (gray) -->\n  <g stroke=\"#64748b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"45\" y1=\"35\" x2=\"45\" y2=\"163\" marker-end=\"url(#arr243g)\"/>\n    <line x1=\"140\" y1=\"175\" x2=\"57\" y2=\"175\" marker-end=\"url(#arr243g)\"/>\n    <line x1=\"140\" y1=\"175\" x2=\"140\" y2=\"47\" marker-end=\"url(#arr243g)\"/>\n    <line x1=\"140\" y1=\"175\" x2=\"99\" y2=\"114\" marker-end=\"url(#arr243g)\"/>\n  </g>\n  <!-- SCC 1 cycle edges (blue) -->\n  <g stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\">\n    <line x1=\"45\" y1=\"35\" x2=\"128\" y2=\"35\" marker-end=\"url(#arr243b)\"/>\n    <line x1=\"140\" y1=\"35\" x2=\"99\" y2=\"96\" marker-end=\"url(#arr243b)\"/>\n    <line x1=\"92\" y1=\"105\" x2=\"52\" y2=\"45\" marker-end=\"url(#arr243b)\"/>\n    <line x1=\"92\" y1=\"105\" x2=\"198\" y2=\"105\" marker-end=\"url(#arr243b)\"/>\n    <line x1=\"210\" y1=\"105\" x2=\"149\" y2=\"44\" marker-end=\"url(#arr243b)\"/>\n  </g>\n  <!-- Vertices -->\n  <g stroke-width=\"2\">\n    <circle cx=\"45\" cy=\"35\" r=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n    <circle cx=\"140\" cy=\"35\" r=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n    <circle cx=\"92\" cy=\"105\" r=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n    <circle cx=\"210\" cy=\"105\" r=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n    <circle cx=\"45\" cy=\"175\" r=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n    <circle cx=\"140\" cy=\"175\" r=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n  </g>\n  <g font-size=\"11\" font-weight=\"800\" text-anchor=\"middle\" dominant-baseline=\"central\">\n    <text x=\"45\" y=\"35\" fill=\"#1e3a8a\">1</text><text x=\"140\" y=\"35\" fill=\"#1e3a8a\">2</text>\n    <text x=\"92\" y=\"105\" fill=\"#1e3a8a\">3</text><text x=\"210\" y=\"105\" fill=\"#1e3a8a\">4</text>\n    <text x=\"45\" y=\"175\" fill=\"#92400e\">5</text><text x=\"140\" y=\"175\" fill=\"#991b1b\">6</text>\n  </g>\n</svg>\n</div>\n<ul class=\"sol-list\">\n<li><strong>SCC 1 (vùng xanh):</strong> 4 đỉnh <code>1, 2, 3, 4</code> nối kín qua 2 vòng xoay <code>1 → 2 → 3 → 1</code> và <code>2 → 3 → 4 → 2</code> (đi tới nhau hết).</li>\n<li><strong>SCC 2 (vùng cam):</strong> Đỉnh <code>5</code> (dưới-trái) chỉ có mũi tên đi VÀO, không đi ra được.</li>\n<li><strong>SCC 3 (vùng đỏ):</strong> Đỉnh <code>6</code> (dưới-phải) chỉ có mũi tên đi RA, không quay về được.</li>\n<li>Tổng cộng có <strong>3</strong> thành phần liên thông mạnh ⇒ <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không để ý chiều mũi tên ở 2 đỉnh đáy:</strong> Đỉnh dưới-trái và dưới-phải không nằm trong chu trình nào nên mỗi đỉnh là 1 SCC đứng riêng!</li>\n</ul>"
  },
  {
    "id": 244,
    "code": "[C8-REC-02]",
    "codeNote": "Dạng mới — Truy hồi căn bậc hai f(n) = 2f(√n) + 1",
    "chapterTitle": "Chương 8 - Hệ thức truy hồi (<em>Recurrence Relations</em>)",
    "topic": "Tính giá trị \\(f(256)\\) từ hệ thức truy hồi \\(f(n) = 2f(\\sqrt{n}) + 1\\).",
    "cheat": "Nhảy bình phương từ <code>2</code> lên <code>256</code>: <code>f(2)=1</code> \\(\\to f(4)=2(1)+1=\\mathbf{3}\\) \\(\\to f(16)=2(3)+1=\\mathbf{7}\\) \\(\\to f(256)=2(7)+1=\\mathbf{15}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Suppose that the <span class='kw' data-k='1'>function</span> \\(f\\) satisfies the <span class='kw' data-k='2'>recurrence relation</span> \\[f(n) = 2f(\\sqrt{n}) + 1,\\quad f(2) = 1.\\] Find \\(f(256)\\).</p>",
    "viQ": "<p>Giả sử <span class='kw' data-k='1'>hàm</span> \\(f\\) thỏa mãn <span class='kw' data-k='2'>hệ thức truy hồi</span> \\[f(n) = 2f(\\sqrt{n}) + 1,\\quad f(2) = 1.\\] Tìm \\(f(256)\\).</p>",
    "options": {
      "A": "15",
      "B": "17",
      "C": "19",
      "D": "21",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính ngược từ giá trị cơ sở \\(f(2) = 1\\) bằng cách bình phương dần đối số: \\(2 \\to 4 \\to 16 \\to 256\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(2) = 1\\).</li>\n<li>\\(f(4) = 2f(2) + 1 = 2(1) + 1 = 3\\).</li>\n<li>\\(f(16) = 2f(4) + 1 = 2(3) + 1 = 7\\).</li>\n<li>\\(f(256) = 2f(16) + 1 = 2(7) + 1 = \\mathbf{15}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính thiếu hoặc dư 1 bước nhảy (chọn nhầm B: 17 hoặc D: 21):</strong> Nhớ kiểm tra lại: \\(\\sqrt{256} = 16\\), \\(\\sqrt{16} = 4\\), \\(\\sqrt{4} = 2\\) (đúng 3 bước!).</li>\n</ul>"
  },
  {
    "id": 245,
    "code": "[C5-IND-02]",
    "codeNote": "Cùng khuôn với Câu 67, 132, 189",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Tìm lỗi sai trong chứng minh quy nạp ngụy biện (<em>3^n = 1</em>).",
    "cheat": "Chứng minh sai kinh điển! Bước <code>(iii)</code> viết <code>3^{k+1} = 3^k · 3^k / 3^{k-1}</code>: khi <code>k = 0</code> (để chứng minh <code>P(1)</code>), chỉ số <code>k - 1 = -1</code> <strong>văng ra ngoài tập số nguyên không âm</strong> (không có <code>P(-1)</code>)! Vậy lỗi nằm ở bước <strong><code>(iii)</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(P(n)\\) be the statement \"\\(3^n = 1\\)\". The domain consists of all non-negative integers. A <span class='kw' data-k='1'>proof</span> of \\(\\forall n P(n)\\) is as follows:<br>(i) \\(P(0)\\) is clearly true.<br>(ii) Assume that \\(P(0), \\dots, P(k)\\) are true for some non-negative integer \\(k\\).<br>(iii) We have: \\(3^{k+1} = 3^{2k}/3^{k-1} = 3^k \\cdot 3^k / 3^{k-1} = 1 \\cdot 1 / 1 = 1\\).<br>Thus \\(P(k+1)\\) is true. By strong induction, we conclude \\(\\forall n P(n)\\).<br>Which <span class='kw' data-k='2'>step is wrong</span> in this proof?</p>",
    "viQ": "<p>Cho \\(P(n)\\) là phát biểu \"\\(3^n = 1\\)\" trên tập số nguyên không âm. <span class='kw' data-k='2'>Bước nào sai</span> trong <span class='kw' data-k='1'>chứng minh</span> quy nạp mạnh ở trên?</p>",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(ii)",
      "D": "None of the other choices"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong bước quy nạp mạnh, ta chỉ được phép dùng \\(P(0), \\dots, P(k)\\) khi tất cả các chỉ số xuất hiện đều nằm trong miền xác định (\\(\\ge 0\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ở bước <strong>(iii)</strong>, công thức sử dụng \\(3^{k-1} = 1\\) (tức dùng \\(P(k-1)\\)).</li>\n<li>Khi \\(k = 0\\) (để suy ra \\(P(1)\\)), \\(k - 1 = -1 &lt; 0\\) không thuộc miền số nguyên không âm và giả thiết quy nạp ở (ii) không hề có \\(P(-1)\\)!</li>\n<li>Do đó bước <strong>(iii)</strong> sai. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng bước (ii) sai:</strong> Việc đặt giả thiết quy nạp mạnh ở (ii) là hoàn toàn hợp lệ về mặt hình thức; lỗi xảy ra ở bước (iii) khi áp dụng công thức cho \\(k = 0\\)!</li>\n</ul>"
  },
  {
    "id": 246,
    "code": "[C2-SEQ-02]",
    "codeNote": "Cùng khuôn với Câu 212",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sequences</em>)",
    "topic": "Tìm phần tử \\(a_{100}\\) và \\(a_{110}\\) của dãy khối tăng dần `0, 1, 1, 0, 0, 0, ...`.",
    "cheat": "Khối lẻ = <code>0</code>, khối chẵn = <code>1</code>. Cuối khối \\(k\\) là \\(S_k = \\frac{k(k+1)}{2}\\).<br>— Với 100: \\(S_{13}=91 &lt; 100 \\le S_{14}=105\\) (khối <strong>14 chẵn</strong> \\(\\to \\mathbf{1}\\))<br>— Với 110: \\(S_{14}=105 &lt; 110 \\le S_{15}=120\\) (khối <strong>15 lẻ</strong> \\(\\to \\mathbf{0}\\)) \\(\\implies\\) <strong><code>1 and 0</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(a_1, a_2, \\dots\\) be the <span class='kw' data-k='1'>sequence</span> <code>0, 1, 1, 0, 0, 0, 1, 1, 1, 1, ...</code>. Find \\(a_{100}\\) and \\(a_{110}\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy số</span> \\(a_1, a_2, \\dots\\) là <code>0, 1, 1, 0, 0, 0, 1, 1, 1, 1, ...</code>. Tìm \\(a_{100}\\) và \\(a_{110}\\).</p>",
    "options": {
      "A": "0 and 1",
      "B": "1 and 1",
      "C": "1 and 0",
      "D": "0 and 0"
    },
    "viOptions": {
      "A": "0 và 1",
      "B": "1 và 1",
      "C": "1 và 0",
      "D": "0 và 0"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khối thứ \\(k\\) có độ dài \\(k\\), mang giá trị <code>0</code> nếu \\(k\\) lẻ và <code>1</code> nếu \\(k\\) chẵn.</li>\n<li>Tổng độ dài hết khối \\(k\\) là \\(S_k = \\frac{k(k+1)}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(S_{13} = 91 &lt; 100 \\le S_{14} = 105 \\implies a_{100}\\) nằm ở khối 14 (chẵn) \\(\\implies a_{100} = \\mathbf{1}\\).</li>\n<li>\\(S_{14} = 105 &lt; 110 \\le S_{15} = 120 \\implies a_{110}\\) nằm ở khối 15 (lẻ) \\(\\implies a_{110} = \\mathbf{0}\\).</li>\n<li>Đáp án: <code>1 and 0</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm quy luật chẵn/lẻ với Câu 212:</strong> Câu 212 bắt đầu bằng số <code>1</code> (khối lẻ = 1), còn câu này bắt đầu bằng số <code>0</code> (khối lẻ = 0)!</li>\n</ul>"
  },
  {
    "id": 247,
    "code": "[C10-CUT-02]",
    "codeNote": "Cùng khuôn với Câu 149, 204",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "So sánh số đỉnh cắt (<em>cut vertices</em>) giữa hai đồ thị \\(X\\) và \\(Y\\).",
    "cheat": "Hình <strong>X</strong> (ngôi sao 5 cánh) thực chất chỉ là 1 vòng tròn khép kín 5 đỉnh (\\(C_5\\)) \\(\\implies\\) <strong>0 đỉnh cắt</strong>! Hình <strong>Y</strong> (đồng hồ cát) có 2 tam giác chạm nhau tại đúng <strong>1 đỉnh tâm</strong> \\(\\implies\\) xóa đỉnh tâm là gãy đôi (<strong>1 đỉnh cắt</strong>)! Vậy <strong>Y</strong> nhiều hơn \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>graph</span> has more <span class='kw' data-k='2'>cut vertices</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"160\" height=\"155\" viewBox=\"0 0 160 155\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\">\n    <polygon points=\"80,15 112,118 22,52 138,52 48,118\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"80\" cy=\"15\" r=\"3\"/><circle cx=\"138\" cy=\"52\" r=\"3\"/>\n    <circle cx=\"112\" cy=\"118\" r=\"3\"/><circle cx=\"48\" cy=\"118\" r=\"3\"/><circle cx=\"22\" cy=\"52\" r=\"3\"/>\n  </g>\n  <text x=\"80\" y=\"145\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">X</text>\n</svg>\n<svg width=\"130\" height=\"155\" viewBox=\"0 0 130 155\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\">\n    <polygon points=\"25,20 65,70 25,120\"/>\n    <polygon points=\"105,20 65,70 105,120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"25\" cy=\"20\" r=\"3\"/><circle cx=\"25\" cy=\"120\" r=\"3\"/>\n    <circle cx=\"65\" cy=\"70\" r=\"3.8\" fill=\"#dc2626\"/>\n    <circle cx=\"105\" cy=\"20\" r=\"3\"/><circle cx=\"105\" cy=\"120\" r=\"3\"/>\n  </g>\n  <text x=\"65\" y=\"145\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">Y</text>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Đồ thị</span> nào có nhiều <span class='kw' data-k='2'>đỉnh cắt</span> hơn?</p>",
    "options": {
      "A": "Y",
      "B": "X",
      "C": "They have the same number of cut vertices"
    },
    "viOptions": {
      "C": "Chúng có số đỉnh cắt bằng nhau"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đỉnh cắt là đỉnh mà khi xóa nó đi làm đồ thị mất tính liên thông.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Đồ thị X:</strong> Gồm 5 đỉnh nối nhau thành 1 chu trình đơn \\(C_5\\) (các chỗ dây cắt nhau ở giữa <em>không có chấm tròn</em> nên không phải đỉnh). Xóa bất kỳ đỉnh nào đồ thị vẫn liên thông \\(\\implies\\) <strong>0 đỉnh cắt</strong>.</li>\n<li><strong>Đồ thị Y:</strong> Gồm 2 tam giác chung nhau đúng 1 đỉnh tâm (tô đỏ). Xóa đỉnh tâm sẽ tách 2 tam giác rời nhau \\(\\implies\\) <strong>1 đỉnh cắt</strong>.</li>\n<li>Vậy <strong>Y</strong> có nhiều đỉnh cắt hơn. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng giao điểm các cạnh ở hình X là đỉnh:</strong> Chỉ những điểm có dấu chấm tròn mới là đỉnh của đồ thị!</li>\n</ul>"
  },
  {
    "id": 248,
    "code": "[C2-SET-05]",
    "codeNote": "Cùng khuôn với Câu 120, 206, 214, 218",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "Tính số phần tử của tập lũy thừa \\(P(\\{a, a, b\\})\\).",
    "cheat": "Tập hợp <strong>loại bỏ phần tử trùng</strong>: <code>{a, a, b} = {a, b}</code> chỉ có <strong>2</strong> phần tử! Vậy số phần tử của tập lũy thừa là \\(2^2 = \\mathbf{4}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>elements</span> does the set \\(P(\\{a, a, b\\})\\) have?</p>",
    "viQ": "<p>Tập hợp \\(P(\\{a, a, b\\})\\) có bao nhiêu <span class='kw' data-k='1'>phần tử</span>?</p>",
    "options": {
      "A": "4",
      "B": "2",
      "C": "8",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số phần tử của tập lũy thừa \\(P(S)\\) là \\(2^{|S|}\\), trong đó \\(|S|\\) là số phần tử <em>phân biệt</em> của \\(S\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\{a, a, b\\} = \\{a, b\\}\\) có \\(|S| = 2\\) phần tử.</li>\n<li>\\(|P(S)| = 2^2 = \\mathbf{4}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm luôn chữ <code>a</code> lặp lại thành <code>2³ = 8</code> (chọn nhầm C):</strong> Tập hợp không tính phần tử trùng lặp!</li>\n</ul>"
  },
  {
    "id": 249,
    "code": "[C11-TER-02]",
    "codeNote": "Cùng khuôn với Câu 151",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số đỉnh trong (<em>internal vertices</em>) của cây có gốc.",
    "cheat": "Đỉnh trong = đỉnh <strong>có ít nhất 1 con</strong> (không phải lá!). Nhìn hình chỉ có 4 đỉnh đẻ nhánh là <strong><code>a, b, c, e</code></strong> \\(\\implies\\) <strong><code>4</code></strong> đỉnh trong \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>internal vertices</span> in this <span class='kw' data-k='2'>tree</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"200\" viewBox=\"0 0 340 200\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"170\" y1=\"30\" x2=\"85\" y2=\"75\"/>\n    <line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"75\"/>\n    <line x1=\"170\" y1=\"30\" x2=\"255\" y2=\"75\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"55\" y2=\"125\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"90\" y2=\"125\"/>\n    <line x1=\"85\" y1=\"75\" x2=\"120\" y2=\"125\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"30\" y2=\"175\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"60\" y2=\"175\"/>\n    <line x1=\"55\" y1=\"125\" x2=\"90\" y2=\"175\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"220\" y2=\"125\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"260\" y2=\"125\"/>\n    <line x1=\"255\" y1=\"75\" x2=\"300\" y2=\"125\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"170\" cy=\"30\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"85\" cy=\"75\" r=\"4\" fill=\"#dc2626\"/>\n    <circle cx=\"170\" cy=\"75\" r=\"4\"/><circle cx=\"255\" cy=\"75\" r=\"4\" fill=\"#dc2626\"/>\n    <circle cx=\"55\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"90\" cy=\"125\" r=\"4\"/>\n    <circle cx=\"120\" cy=\"125\" r=\"4\"/><circle cx=\"30\" cy=\"175\" r=\"4\"/>\n    <circle cx=\"60\" cy=\"175\" r=\"4\"/><circle cx=\"90\" cy=\"175\" r=\"4\"/>\n    <circle cx=\"220\" cy=\"125\" r=\"4\"/><circle cx=\"260\" cy=\"125\" r=\"4\"/>\n    <circle cx=\"300\" cy=\"125\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"166\" y=\"18\">a</text><text x=\"72\" y=\"72\">b</text>\n    <text x=\"155\" y=\"74\">d</text><text x=\"262\" y=\"72\">c</text>\n    <text x=\"38\" y=\"125\">e</text><text x=\"95\" y=\"128\">h</text>\n    <text x=\"126\" y=\"130\">g</text><text x=\"16\" y=\"178\">i</text>\n    <text x=\"45\" y=\"178\">n</text><text x=\"75\" y=\"178\">k</text>\n    <text x=\"206\" y=\"130\">f</text><text x=\"247\" y=\"130\">l</text>\n    <text x=\"306\" y=\"128\">m</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Cây này có bao nhiêu <span class='kw' data-k='1'>đỉnh trong</span> (<span class='kw' data-k='2'>cây</span>)?</p>",
    "options": {
      "A": "4",
      "B": "7",
      "C": "10",
      "D": "13",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đỉnh trong (<em>Internal vertex</em>):</strong> Là đỉnh có ít nhất một đỉnh con (tức là không phải đỉnh lá).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các đỉnh có con (tô đỏ): <code>a, b, c, e</code> \\(\\implies\\) có <strong>4</strong> đỉnh trong.</li>\n<li>9 đỉnh còn lại (<code>d, h, g, i, n, k, f, l, m</code>) đều là lá. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy loại nhầm đỉnh gốc <code>a</code>:</strong> Theo định nghĩa chuẩn trong Rosen, gốc của cây có từ 2 đỉnh trở lên luôn là một <em>đỉnh trong</em>!</li>\n</ul>"
  },
  {
    "id": 250,
    "code": "[C5-REC-02]",
    "codeNote": "Dạng mới — Tìm công thức truy hồi của dãy a_n = 1/n",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Tìm công thức truy hồi cho dãy \\(a_n = \\frac{1}{n}\\).",
    "cheat": "Thử nhanh \\(a_1 = 1, a_2 = 1/2, a_3 = 1/3\\) vào <code>(iii) a_{n+1} = a_n / (a_n + 1)</code>: \\(a_2 = \\frac{1}{1+1} = \\frac{1}{2}\\), \\(a_3 = \\frac{1/2}{1/2+1} = \\frac{1}{3}\\) (khớp 100%!) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive formula</span> for the <span class='kw' data-k='2'>sequence</span> \\[a_n = \\frac{1}{n},\\quad n = 1, 2, 3, \\dots\\]</p><p>(i) \\(a_1 = 1,\\quad a_{n+1} = a_n + \\frac{1}{n+1}\\)<br>(ii) \\(a_1 = 1,\\quad a_{n+1} = \\frac{1}{a_n + 1}\\)<br>(iii) \\(a_1 = 1,\\quad a_{n+1} = \\frac{a_n}{a_n + 1}\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>công thức truy hồi</span> cho <span class='kw' data-k='2'>dãy số</span> \\[a_n = \\frac{1}{n},\\quad n = 1, 2, 3, \\dots\\]</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ta có \\(\\frac{1}{a_n} = n \\implies a_{n+1} = \\frac{1}{n+1} = \\frac{1}{\\frac{1}{a_n} + 1} = \\frac{a_n}{1 + a_n}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra <strong>(iii)</strong>: với \\(a_n = \\frac{1}{n}\\), \\(a_{n+1} = \\frac{1/n}{1/n + 1} = \\frac{1}{n+1}\\) (Đúng với mọi \\(n \\ge 1\\)!).</li>\n<li><strong>(i)</strong> cho \\(a_2 = 3/2\\) (sai); <strong>(ii)</strong> cho \\(a_3 = 2/3\\) (sai). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ thử 1 bước <code>n = 1</code> rồi chọn (ii):</strong> Ở bước <code>n = 1</code> thì cả (ii) và (iii) đều ra <code>1/2</code>, phải thử tới <code>n = 2</code> (ra <code>1/3</code>) mới loại được (ii)!</li>\n</ul>"
  },
  {
    "id": 251,
    "code": "[C3-MRG-01]",
    "codeNote": "Cùng khuôn với Câu 140, 168, 178, 181",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh khi trộn hai danh sách đã sắp xếp (<em>Merge</em>).",
    "cheat": "Tổng <code>6 + 4 = 10</code> số; danh sách 1 kết thúc ở <code>22</code> nên danh sách 2 chỉ còn thừa đúng <strong>1 số</strong> <code>25</code> không cần so sánh \\(\\implies 10 - 1 = \\mathbf{9}\\)! <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are required to <span class='kw' data-k='2'>merge</span> this pair of <span class='kw' data-k='3'>lists</span> <code>[2, 3, 5, 6, 9, 22]</code> and <code>[1, 4, 7, 25]</code>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>trộn</span> cặp <span class='kw' data-k='3'>danh sách</span> <code>[2, 3, 5, 6, 9, 22]</code> và <code>[1, 4, 7, 25]</code>?</p>",
    "options": {
      "A": "7",
      "B": "9",
      "C": "8",
      "D": "10",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số phép so sánh = Tổng số phần tử − Số phần tử đuôi còn sót lại khi danh sách kia cạn sạch.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng cộng \\(6 + 4 = 10\\) phần tử.</li>\n<li>Sau phép so sánh <code>22</code> vs <code>25</code>, danh sách 1 hết, danh sách 2 còn đúng 1 phần tử <code>25</code> chép thẳng.</li>\n<li>Số phép so sánh = \\(10 - 1 = \\mathbf{9}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tổng 10:</strong> Phần tử cuối cùng <code>25</code> không bao giờ cần so sánh với ai nữa!</li>\n</ul>"
  },
  {
    "id": 252,
    "code": "[C11-KRU-02]",
    "codeNote": "Cùng khuôn với Câu 114, 158, 161, 176, 219",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính tổng trọng số của cây khung nhỏ nhất (<em>MST Weight</em>).",
    "cheat": "Nhặt cạnh từ nhỏ đến lớn (9 đỉnh cần <strong>8 cạnh</strong>):<br>— Trọng số 1: <code>AF(1), BC(1), GI(1)</code> (3 cạnh, tổng = 3)<br>— Trọng số 2: <code>AG(2), CH(2), DH(2)</code> (bỏ <code>FI</code> vì tạo vòng! Thêm 3 cạnh, tổng = 9)<br>— Trọng số 3: <code>BG(3), EI(3)</code> (bỏ <code>GH</code> vì tạo vòng! Thêm 2 cạnh, đủ 8 cạnh!) \\(\\implies 9 + 6 = \\mathbf{15}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>weight</span> of a <span class='kw' data-k='2'>minimum spanning tree</span> of the following <span class='kw' data-k='3'>graph</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"280\" height=\"230\" viewBox=\"0 0 280 230\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"90\" y1=\"35\" x2=\"45\" y2=\"95\"/>\n    <line x1=\"90\" y1=\"35\" x2=\"145\" y2=\"62\"/>\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"132\"/>\n    <line x1=\"145\" y1=\"62\" x2=\"105\" y2=\"132\"/>\n    <line x1=\"145\" y1=\"62\" x2=\"195\" y2=\"25\"/>\n    <line x1=\"195\" y1=\"25\" x2=\"245\" y2=\"62\"/>\n    <line x1=\"245\" y1=\"62\" x2=\"195\" y2=\"112\"/>\n    <line x1=\"145\" y1=\"62\" x2=\"195\" y2=\"112\"/>\n    <line x1=\"105\" y1=\"132\" x2=\"195\" y2=\"112\"/>\n    <line x1=\"105\" y1=\"132\" x2=\"110\" y2=\"200\"/>\n    <line x1=\"195\" y1=\"112\" x2=\"190\" y2=\"195\"/>\n    <line x1=\"110\" y1=\"200\" x2=\"190\" y2=\"195\"/>\n  </g>\n  <g fill=\"#1d4ed8\">\n    <circle cx=\"90\" cy=\"35\" r=\"3.5\"/><circle cx=\"195\" cy=\"25\" r=\"3.5\"/>\n    <circle cx=\"245\" cy=\"62\" r=\"3.5\"/><circle cx=\"145\" cy=\"62\" r=\"3.5\"/>\n    <circle cx=\"45\" cy=\"95\" r=\"3.5\"/><circle cx=\"195\" cy=\"112\" r=\"3.5\"/>\n    <circle cx=\"105\" cy=\"132\" r=\"3.5\"/><circle cx=\"110\" cy=\"200\" r=\"3.5\"/><circle cx=\"190\" cy=\"195\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">\n    <text x=\"82\" y=\"25\">A</text><text x=\"192\" y=\"16\">B</text><text x=\"252\" y=\"65\">C</text>\n    <text x=\"142\" y=\"50\">G</text><text x=\"30\" y=\"98\">F</text><text x=\"204\" y=\"118\">H</text>\n    <text x=\"90\" y=\"138\">I</text><text x=\"98\" y=\"216\">E</text><text x=\"194\" y=\"212\">D</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"55\" y=\"60\">1</text><text x=\"115\" y=\"42\">2</text><text x=\"164\" y=\"38\">3</text>\n    <text x=\"224\" y=\"38\">1</text><text x=\"226\" y=\"92\">2</text><text x=\"174\" y=\"84\">3</text>\n    <text x=\"116\" y=\"94\">1</text><text x=\"64\" y=\"122\">2</text><text x=\"150\" y=\"114\">4</text>\n    <text x=\"95\" y=\"172\">3</text><text x=\"200\" y=\"158\">2</text><text x=\"148\" y=\"214\">4</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng trọng số</span> của <span class='kw' data-k='2'>cây khung nhỏ nhất</span> của <span class='kw' data-k='3'>đồ thị</span> sau là bao nhiêu?</p>",
    "options": {
      "A": "16",
      "B": "14",
      "C": "17",
      "D": "15"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có 9 đỉnh nên cây khung nhỏ nhất gồm đúng 8 cạnh không tạo chu trình có tổng trọng số nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dùng Kruskal:\n  <br>1. Lấy 3 cạnh trọng số 1: <code>AF(1), GI(1), BC(1)</code>.\n  <br>2. Lấy cạnh trọng số 2: <code>AG(2), CH(2), DH(2)</code> (bỏ <code>FI</code> vì tạo vòng <code>A-F-I-G</code>).\n  <br>3. Lấy cạnh trọng số 3: <code>BG(3), EI(3)</code> (bỏ <code>GH</code> vì tạo vòng).</li>\n<li>Tổng trọng số = \\((1+1+1) + (2+2+2) + (3+3) = \\mathbf{15}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy nhầm <code>FI(2)</code> hoặc <code>GH(3)</code>:</strong> Luôn kiểm tra xem 2 đầu mút đã liên thông chưa để tránh tạo chu trình!</li>\n</ul>"
  },
  {
    "id": 253,
    "code": "[C3-SRC-01]",
    "codeNote": "Cùng khuôn với Câu 259",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán tìm kiếm nhị phân (<em>Binary Search</em>) sau lần chia thứ 3.",
    "cheat": "Dãy 8 số <code>2, 4, 5, 7, 8, 9, 10, 13</code>, tìm <code>x = 11</code>:<br>— Lần 1: giữa là vị trí 4 (<code>7</code>), <code>11 &gt; 7</code> \\(\\to\\) giữ nửa phải <code>8, 9, 10, 13</code><br>— Lần 2: giữa là vị trí 6 (<code>9</code>), <code>11 &gt; 9</code> \\(\\to\\) giữ <code>10, 13</code><br>— Lần 3: giữa là vị trí 7 (<code>10</code>), <code>11 &gt; 10</code> \\(\\to\\) chỉ còn <strong><code>13</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Binary search algorithm</span>:</p><pre class='code-box'>procedure Binarysearch(a_1 &lt; a_2 &lt; ... &lt; a_n, x: integer)\n    i := 1\n    j := n\n    while (i &lt; j)\n        m := floor((i + j) / 2)\n        if x &gt; a_m then i := m + 1\n        else j := m\n    if x = a_i then location := i\n    else location := 0</pre><p>If <code>input = 2, 4, 5, 7, 8, 9, 10, 13</code> and <code>x = 11</code>, after the <span class='kw' data-k='2'>third time of dividing</span> into sublists, the <span class='kw' data-k='3'>sublist to be considered</span> is ______</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán tìm kiếm nhị phân (Binary Search)</span>. Với dãy <code>2, 4, 5, 7, 8, 9, 10, 13</code> và <code>x = 11</code>, sau <span class='kw' data-k='2'>lần chia đôi thứ ba</span>, <span class='kw' data-k='3'>danh sách con cần xét</span> là ______</p>",
    "options": {
      "A": "13",
      "B": "10",
      "C": "10, 13",
      "D": "9, 10"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần chia đôi tính \\(m = \\lfloor (i + j) / 2 \\rfloor\\): nếu \\(x &gt; a_m\\) thì thu hẹp thành <code>[m + 1 .. j]</code>, ngược lại thành <code>[i .. m]</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ban đầu: <code>i = 1, j = 8</code>.</li>\n<li><strong>Lần 1:</strong> \\(m = \\lfloor 9/2 \\rfloor = 4\\) (\\(a_4 = 7\\)). Vì \\(11 &gt; 7 \\implies i = 5, j = 8\\) (<code>8, 9, 10, 13</code>).</li>\n<li><strong>Lần 2:</strong> \\(m = \\lfloor 13/2 \\rfloor = 6\\) (\\(a_6 = 9\\)). Vì \\(11 &gt; 9 \\implies i = 7, j = 8\\) (<code>10, 13</code>).</li>\n<li><strong>Lần 3:</strong> \\(m = \\lfloor 15/2 \\rfloor = 7\\) (\\(a_7 = 10\\)). Vì \\(11 &gt; 10 \\implies i = 8, j = 8\\) (chỉ còn <strong><code>13</code></strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng ở lần 2 (chọn nhầm C: <code>10, 13</code>):</strong> Đề hỏi sau lần chia thứ <strong>3</strong>, lúc đó đoạn <code>[10, 13]</code> đã bị chia tiếp chỉ còn <code>13</code>!</li>\n</ul>"
  },
  {
    "id": 254,
    "code": "[C4-PHI-01]",
    "codeNote": "Cùng khuôn với Câu 34, 145",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đếm số nguyên dương nhỏ hơn 15 nguyên tố cùng nhau với 15 (\\(\\varphi(15)\\)).",
    "cheat": "\\(15 = 3 \\times 5 \\implies \\varphi(15) = (3 - 1)(5 - 1) = 2 \\times 4 = \\mathbf{8}\\)! Bấm Casio: <kbd class=\"casio-key\">15</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">(</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">1</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">5</kbd> <kbd class=\"casio-key\">)</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>8</code></strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers</span> less than 15 are <span class='kw' data-k='2'>relatively prime</span> to 15?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương</span> nhỏ hơn 15 <span class='kw' data-k='2'>nguyên tố cùng nhau</span> với 15?</p>",
    "options": {
      "A": "6",
      "B": "10",
      "C": "9",
      "D": "8",
      "E": "7",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Phi hàm Euler:</strong> Với hai số nguyên tố phân biệt \\(p, q\\), \\(\\varphi(p\\cdot q) = (p-1)(q-1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(15 = 3 \\times 5 \\implies \\varphi(15) = (3 - 1)(5 - 1) = 2 \\times 4 = \\mathbf{8}\\) *(gồm <code>1, 2, 4, 7, 8, 11, 13, 14</code>)*. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên số <code>1</code> (chọn nhầm E: 7):</strong> \\(\\gcd(1, 15) = 1\\) nên số <code>1</code> luôn được tính!</li>\n</ul>"
  },
  {
    "id": 255,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 54, 117, 153, 207, 227",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra chu trình/đường đi Euler của đồ thị siêu lập phương \\(Q_4\\).",
    "cheat": "Đồ thị siêu lập phương \\(Q_n\\) có mỗi đỉnh bậc \\(n\\)! Với \\(Q_4\\), mọi đỉnh đều có bậc <strong>4 (số chẵn)</strong> và đồ thị liên thông \\(\\implies\\) <strong>Có chu trình Euler (Euler circuit)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Consider the <span class='kw' data-k='1'>graph</span> \\(Q_4\\). Choose the <span class='kw' data-k='2'>correct answer</span>.</p>",
    "viQ": "<p>Xét <span class='kw' data-k='1'>đồ thị</span> \\(Q_4\\). Chọn <span class='kw' data-k='2'>đáp án đúng</span>.</p>",
    "options": {
      "A": "It has an Euler circuit.",
      "B": "It does not have Euler circuits but it has an Euler path.",
      "C": "It has no Euler paths"
    },
    "viOptions": {
      "A": "Nó có một chu trình Euler.",
      "B": "Nó không có chu trình Euler nhưng có đường đi Euler.",
      "C": "Nó không có đường đi Euler."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(Q_n\\) (<em>n-cube</em>) là đồ thị liên thông \\(n\\)-chính quy (mọi đỉnh đều có bậc \\(n\\)).</li>\n<li>Đồ thị liên thông có chu trình Euler khi và chỉ khi mọi đỉnh có bậc chẵn (tức \\(n\\) chẵn).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(Q_4\\), mỗi đỉnh có bậc \\(4\\) (chẵn) \\(\\implies\\) <strong>có chu trình Euler</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang \\(K_4\\) (mỗi đỉnh bậc 3):</strong> \\(K_4\\) bậc 3 (lẻ) mới không có Euler; còn \\(Q_4\\) bậc 4 (chẵn) nên có chu trình Euler!</li>\n</ul>"
  },
  {
    "id": 256,
    "code": "[C5-REC-03]",
    "codeNote": "Dạng mới — Lý thuyết về thuật toán đệ quy",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Kiểm tra các phát biểu đúng về định nghĩa và tính chất thuật toán đệ quy.",
    "cheat": "Cả 3 câu <code>(i), (ii), (iii)</code> đều trích nguyên văn từ định nghĩa thuật toán đệ quy trong giáo trình Rosen (mục 5.4) \\(\\implies\\) <strong><code>all of them</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>TRUE</span>?</p><p>(i) An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem.<br>(ii) The value of a recursively defined function can be obtained by a recursive algorithm.<br>(iii) If a problem can be solved utilizing solutions to smaller versions of the same problem, and the smaller versions reduce to easily solvable cases, then one can use a recursive algorithm to solve that problem.</p>",
    "viQ": "<p>Những <span class='kw' data-k='1'>phát biểu</span> nào sau đây là <span class='kw' data-k='2'>ĐÚNG</span>?</p><p>(i) Thuật toán gọi là đệ quy nếu nó giải bài toán bằng cách quy về một thể hiện của chính bài toán đó.<br>(ii) Giá trị của hàm định nghĩa đệ quy có thể tính bằng thuật toán đệ quy.<br>(iii) Nếu bài toán giải được qua phiên bản nhỏ hơn và giảm về trường hợp cơ sở dễ giải thì có thể dùng thuật toán đệ quy.</p>",
    "options": {
      "A": "all of them",
      "B": "(i) and (ii) only",
      "C": "(i) and (iii) only",
      "D": "(ii) and (iii) only",
      "E": "none of them"
    },
    "viOptions": {
      "A": "tất cả các phát biểu trên",
      "E": "không có phát biểu nào"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đây là 3 phát biểu lý thuyết chuẩn trong sách giáo khoa Rosen (Section 5.4: <em>Recursive Algorithms</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả <strong>(i)</strong>, <strong>(ii)</strong>, và <strong>(iii)</strong> đều đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc vội tưởng (ii) sai:</strong> Mọi hàm định nghĩa đệ quy hợp lệ đều có thể cài đặt trực tiếp bằng một thuật toán đệ quy tương ứng.</li>\n</ul>"
  },
  {
    "id": 257,
    "code": "[C10-CUT-03]",
    "codeNote": "Cùng khuôn với Câu 149, 204, 247",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm tổng số cạnh cắt (<em>cut-edges</em>) sau khi xóa 1 cạnh ở mỗi đồ thị \\(X\\) và \\(Y\\).",
    "cheat": "— Hình <strong>X</strong> (\\(C_5\\), 5 cạnh): xóa 1 cạnh thành dây thẳng <strong>4 cạnh</strong> \\(\\implies\\) cả <strong>4 cạnh</strong> đều thành cạnh cắt!<br>— Hình <strong>Y</strong> (2 tam giác chung đỉnh): xóa 1 cạnh ở một tam giác thì tam giác đó bung ra thành <strong>2 cạnh cắt</strong> (tam giác kia vẫn kín = 0).<br>Tổng = <code>4 + 2 = 6</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Delete one edge from each graph to obtain 2 new graphs. How many <span class='kw' data-k='1'>cut-edges in total</span> of the <span class='kw' data-k='2'>new graphs</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"160\" height=\"155\" viewBox=\"0 0 160 155\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\">\n    <polygon points=\"80,15 112,118 22,52 138,52 48,118\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"80\" cy=\"15\" r=\"3\"/><circle cx=\"138\" cy=\"52\" r=\"3\"/>\n    <circle cx=\"112\" cy=\"118\" r=\"3\"/><circle cx=\"48\" cy=\"118\" r=\"3\"/><circle cx=\"22\" cy=\"52\" r=\"3\"/>\n  </g>\n  <text x=\"80\" y=\"145\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">X</text>\n</svg>\n<svg width=\"130\" height=\"155\" viewBox=\"0 0 130 155\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\">\n    <polygon points=\"25,20 65,70 25,120\"/>\n    <polygon points=\"105,20 65,70 105,120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"25\" cy=\"20\" r=\"3\"/><circle cx=\"25\" cy=\"120\" r=\"3\"/>\n    <circle cx=\"65\" cy=\"70\" r=\"3\"/><circle cx=\"105\" cy=\"20\" r=\"3\"/><circle cx=\"105\" cy=\"120\" r=\"3\"/>\n  </g>\n  <text x=\"65\" y=\"145\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">Y</text>\n</svg>\n</div>",
    "viQ": "<p>Xóa một cạnh từ mỗi đồ thị để được 2 đồ thị mới. Có <span class='kw' data-k='1'>tổng cộng bao nhiêu cạnh cắt</span> trong các <span class='kw' data-k='2'>đồ thị mới</span>?</p>",
    "options": {
      "A": "6",
      "B": "4",
      "C": "5",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một cạnh là <em>cạnh cắt (bridge)</em> khi và chỉ khi nó <strong>không nằm trên bất kỳ chu trình nào</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Đồ thị X mới:</strong> \\(C_5\\) bỏ 1 cạnh thành đường đi \\(P_5\\) (không chu trình) \\(\\implies\\) có <strong>4 cạnh cắt</strong>.</li>\n<li><strong>Đồ thị Y mới:</strong> Một tam giác bỏ 1 cạnh còn 2 cạnh mở (cả 2 đều thành cạnh cắt); tam giác còn lại giữ nguyên (0 cạnh cắt) \\(\\implies\\) có <strong>2 cạnh cắt</strong>.</li>\n<li>Tổng số cạnh cắt = \\(4 + 2 = \\mathbf{6}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nghĩ bỏ 1 cạnh chỉ tạo ra 1 cạnh cắt:</strong> Phá vỡ một chu trình đơn độ dài \\(k\\) sẽ làm TẤT CẢ \\(k - 1\\) cạnh còn lại của chu trình đó biến thành cạnh cắt!</li>\n</ul>"
  },
  {
    "id": 258,
    "code": "[C4-BAS-03]",
    "codeNote": "Cùng khuôn với Câu 46, 51, 87, 150, 220",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory &amp; Bases</em>)",
    "topic": "Chuyển đổi số từ hệ thập lục phân (Hex) sang hệ nhị phân (Binary).",
    "cheat": "Tách từng chữ số Hex thành <strong>4 bit</strong>:<br><code>B (11) = 1011</code> | <code>C (12) = 1100</code> | <code>1 = 0001</code> \\(\\implies\\) <strong><code>101111000001</code></strong>! Bấm Casio: <kbd class=\"casio-key\">MENU</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">^</kbd> (HEX) nhập <code>BC1 =</code> rồi bấm <kbd class=\"casio-key\">log</kbd> (BIN)!",
    "q": "<p>Convert <code>BC1</code> in <span class='kw' data-k='1'>hexadecimal representation</span> to <span class='kw' data-k='2'>binary representation</span>.</p>",
    "viQ": "<p>Chuyển <code>BC1</code> từ <span class='kw' data-k='1'>biểu diễn thập lục phân</span> sang <span class='kw' data-k='2'>biểu diễn nhị phân</span>.</p>",
    "options": {
      "A": "101111000001",
      "B": "1011110001",
      "C": "101111001001",
      "D": "111111001"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi ký tự hệ 16 (Hex) tương ứng chính xác với một nhóm <strong>4 bit</strong> nhị phân.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>B</code> (11) = <code>1011</code></li>\n<li><code>C</code> (12) = <code>1100</code></li>\n<li><code>1</code> (1) = <code>0001</code></li>\n<li>Ghép lại: <code>101111000001</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy viết thiếu số <code>0</code> đệm ở cụm <code>1 = 0001</code> (chọn nhầm B: <code>1011110001</code>):</strong> Ký tự <code>1</code> ở cuối bắt buộc phải đủ 4 bit là <code>0001</code>!</li>\n</ul>"
  },
  {
    "id": 259,
    "code": "[C3-SRC-02]",
    "codeNote": "Cùng khuôn với Câu 253",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số lần lặp (<em>iterations</em>) của Binary Search khi tìm số 10 trong dãy 7 phần tử.",
    "cheat": "<strong>Mẹo xé đôi tờ giấy tới khi còn 1 số</strong> <em>(số lẻ thì số giữa nằm bên TRÁI)</em>:<br>• Lần 1: <s>1, 4, 5, 7</s> | <strong>8, 10, 12</strong><br>• Lần 2: <strong>8, 10</strong> | <s>12</s><br>• Lần 3: <s>8</s> | <strong>10</strong> (còn đúng 1 số → DỪNG!)<br>⇒ Tổng cộng <strong><code>3</code></strong> nhát xé (vòng lặp) ⇒ <strong>Chọn A</strong>!",
    "q": "<p>Use the <span class='kw' data-k='1'>binary search algorithm</span> to find the <span class='kw' data-k='2'>location</span> of 10 in the sequence <code>{1, 4, 5, 7, 8, 10, 12}</code>. How many <span class='kw' data-k='3'>iterations</span> are needed?</p><pre class='code-box'>procedure binary search (x: integer, a_1, ..., a_n: increasing integers)\n    i := 1, j := n\n    while i &lt; j\n        m := floor((i + j) / 2)\n        if x &gt; a_m then i := m + 1\n        else j := m</pre>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán tìm kiếm nhị phân</span> để tìm <span class='kw' data-k='2'>vị trí</span> của 10 trong dãy <code>{1, 4, 5, 7, 8, 10, 12}</code>. Cần bao nhiêu <span class='kw' data-k='3'>vòng lặp (iterations)</span>?</p>",
    "options": {
      "A": "3",
      "B": "2",
      "C": "None of the other choices is correct",
      "D": "4",
      "E": "5"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán Binary Search chuẩn Rosen chỉ kết thúc vòng <code>while i &lt; j</code> khi hai đầu mút chập làm một (<code>i = j</code>), chứ không thoát sớm khi gặp <code>x = a_m</code>!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Lần 1:</strong> \\(i=1, j=7 \\implies m=4\\) (\\(a_4=7 &lt; 10\\)) \\(\\implies i=5, j=7\\).</li>\n<li><strong>Lần 2:</strong> \\(i=5, j=7 \\implies m=6\\) (\\(a_6=10 \\not&lt; 10\\)) \\(\\implies j=6\\) (\\(i=5, j=6\\)).</li>\n<li><strong>Lần 3:</strong> \\(i=5, j=6 \\implies m=5\\) (\\(a_5=8 &lt; 10\\)) \\(\\implies i=6, j=6\\) (thoát <code>while</code>).</li>\n<li>Vậy cần <strong>3</strong> vòng lặp. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng sớm ở lần 2 (chọn nhầm B: 2):</strong> Mã giả không có câu lệnh <code>if x = a_m return m</code>, nên ở lần 2 dù <code>a_6 = 10</code> vẫn phải chạy thêm lần 3 để thu hẹp <code>i = j = 6</code>!</li>\n</ul>"
  },
  {
    "id": 260,
    "code": "[C1-LOG-03]",
    "codeNote": "Cùng khuôn với Câu 110, 173, 184",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Kiểm tra mệnh đề nào là hằng đúng (<em>Tautology</em>).",
    "cheat": "— Xét <strong>(i)</strong>: giả sử \\(p \\land q = T \\implies p = T\\) nên vế phải \\(q \\to p\\) chắc chắn là \\(T\\)! Không bao giờ có chuyện vế trái T mà vế phải F \\(\\implies\\) <strong>Hằng đúng!</strong><br>— Xét <strong>(ii)</strong>: thử \\(p=T, q=F\\) \\(\\implies (T \\lor F) \\to (T \\land F) \\equiv T \\to F = F\\) (Loại!).<br>Chốt <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>propositions</span> are <span class='kw' data-k='2'>tautology</span>?</p><p>(i) \\((p \\land q) \\to (q \\to p)\\)<br>(ii) \\((p \\lor q) \\to (p \\land q)\\)</p>",
    "viQ": "<p>Những <span class='kw' data-k='1'>mệnh đề</span> nào là <span class='kw' data-k='2'>hằng đúng (Tautology)</span>?</p><p>(i) \\((p \\land q) \\to (q \\to p)\\)<br>(ii) \\((p \\lor q) \\to (p \\land q)\\)</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i) and (ii)",
      "C": "(i)",
      "D": "(ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "(i) và (ii)"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Hằng đúng (<em>Tautology</em>):</strong> Biểu thức luôn nhận giá trị <code>T</code> với mọi bộ chân trị của \\(p, q\\).</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng 4 dòng cho (i) <code>(p ∧ q) → (q → p)</code>:</strong></p><div class=\"sol-table-wrap\"><table class=\"sol-table\"><tr><th>p</th><th>q</th><th>p ∧ q</th><th>q → p</th><th>(p ∧ q) → (q → p)</th></tr><tr><td>T</td><td>T</td><td>T</td><td>T</td><td><strong>T</strong></td></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td><td><strong>T</strong></td></tr><tr><td>F</td><td>T</td><td>F</td><td>F</td><td><strong>T</strong></td></tr><tr><td>F</td><td>F</td><td>F</td><td>T</td><td><strong>T</strong></td></tr></table></div><ul class=\"sol-list\"><li>Cả 4 dòng đều là <strong>T</strong> ⇒ <strong>(i) là Tautology</strong>.</li><li><strong>(ii)</strong> thử <code>p = T, q = F</code>: <code>(T ∨ F) → (T ∧ F) = T → F = F</code> ⇒ <strong>Loại</strong>. <strong>Chọn C</strong>.</li></ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lập bảng chân trị chậm:</strong> Với phép kéo theo \\(A \\to B\\), chỉ cần kiểm tra duy nhất trường hợp \\(A = T\\) xem \\(B\\) có thể bằng \\(F\\) được không!</li>\n</ul>"
  },
  {
    "id": 261,
    "code": "[C11-DFS-01]",
    "codeNote": "Cùng khuôn với Câu 210",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm chiều cao cây khung DFS xuất phát từ đỉnh tâm của đồ thị bánh xe \\(W_{100}\\).",
    "cheat": "\\(W_{100}\\) có 1 tâm bậc 100 nối với vòng 100 đỉnh. DFS từ tâm sẽ đi 1 bước ra vành, rồi <strong>đi vòng hết cả 100 đỉnh trên vành</strong> thành một đường thẳng dài <strong>100 cạnh</strong> (101 đỉnh)! Vậy chiều cao cây khung DFS = <strong><code>100</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>height of spanning tree</span> obtained from \\(W_{100}\\) by the <span class='kw' data-k='2'>Depth-first search</span>, starting at the <span class='kw' data-k='3'>vertex of degree 100</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao của cây khung</span> thu được từ \\(W_{100}\\) bằng <span class='kw' data-k='2'>tìm kiếm theo chiều sâu (DFS)</span>, bắt đầu tại <span class='kw' data-k='3'>đỉnh bậc 100</span> là bao nhiêu?</p>",
    "options": {
      "A": "1",
      "B": "100",
      "C": "None of the choices is correct",
      "D": "99",
      "E": "0",
      "F": "2"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(W_{100}\\) gồm 1 đỉnh tâm (bậc 100) và chu trình vành ngoài \\(C_{100}\\) (100 đỉnh).</li>\n<li>Thuật toán DFS luôn đi sâu hết mức có thể trước khi quay lui.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bắt đầu từ tâm \\(c\\): đi sang đỉnh vành \\(v_1\\) (cạnh 1), rồi đi dọc liên tiếp qua \\(v_2, v_3, \\dots, v_{100}\\) (thêm 99 cạnh nữa).</li>\n<li>Lúc này cả 101 đỉnh đã được thăm \\(\\implies\\) cây khung là một đường thẳng gồm 101 đỉnh, có chiều cao = số cạnh = \\(\\mathbf{100}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với BFS (chọn nhầm A: 1):</strong> Nếu dùng <em>BFS</em> từ tâm thì cây khung mới cao 1 (hình sao); còn <em>DFS</em> đi sâu một mạch hết vòng nên cao 100!</li>\n</ul>"
  },
  {
    "id": 262,
    "code": "[C11-EXP-03]",
    "codeNote": "Cùng khuôn với Câu 24, 36, 91, 144, 183",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức hậu tố (<em>Postfix / RPN</em>).",
    "cheat": "Đọc từ trái sang phải: <code>2 1 ↑</code> = <code>2</code> \\(\\to\\) <code>2 3 +</code> = <code>5</code> \\(\\to\\) <code>4 5 -</code> = <code>-1</code> \\(\\to\\) <code>5 (-1) -</code> = <code>6</code> \\(\\to\\) <code>7 8 +</code> = <code>15</code> \\(\\to\\) <code>6 15 +</code> = <code>21</code> \\(\\to\\) <code>6 21 -</code> = <strong><code>-15</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>postfix expression</span>: <code>2 1 ↑ 3 + 4 5 - - 6 7 8 + + -</code></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức hậu tố</span>: <code>2 1 ↑ 3 + 4 5 - - 6 7 8 + + -</code></p>",
    "options": {
      "A": "-15",
      "B": "-16",
      "C": "4",
      "D": "7",
      "E": "8"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biểu thức có 8 con số và 7 toán tử hai ngôi (kể cả 2 dấu <code>-</code> đứng liền nhau đều là phép trừ nhị phân).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>2 1 ↑</code> \\(= 2^1 = 2\\) \\(\\to\\) <code>2 3 +</code> \\(= 5\\).</li>\n<li><code>4 5 -</code> \\(= 4 - 5 = -1\\) \\(\\to\\) <code>5 (-1) -</code> \\(= 5 - (-1) = 6\\).</li>\n<li><code>7 8 +</code> \\(= 15\\) \\(\\to\\) <code>6 15 +</code> \\(= 21\\).</li>\n<li>Cuối cùng: <code>6 21 -</code> \\(= 6 - 21 = \\mathbf{-15}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm dấu <code>5 - (-1)</code> thành <code>5 - 1 = 4</code>:</strong> Trừ đi số âm <code>-1</code> phải đổi dấu thành cộng (<code>5 + 1 = 6</code>)!</li>\n</ul>"
  },
  {
    "id": 263,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133, 174, 190",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định đỉnh được chọn tiếp theo sau `O, A, B, C` trong thuật toán Dijkstra.",
    "cheat": "Sau khi chọn <code>O(0), A(2), B(4), C(4)</code>: khoảng cách tới các đỉnh còn lại là <code>E = min(4+3, 4+4) = 7</code>, <code>D = min(2+7, 4+4) = 8</code>, <code>F = 2+12 = 14</code>. Nhỏ nhất là <strong><code>E (7)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>next vertex chosen</span> after choosing <code>O, A, B, C</code> when using <span class='kw' data-k='2'>Dijkstra's algorithm</span> to find the <span class='kw' data-k='3'>shortest path</span> from <code>O</code> to <code>T</code>? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"350\" height=\"175\" viewBox=\"0 0 350 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"35\" y1=\"88\" x2=\"105\" y2=\"30\"/><line x1=\"35\" y1=\"88\" x2=\"135\" y2=\"100\"/><line x1=\"35\" y1=\"88\" x2=\"105\" y2=\"150\"/>\n    <line x1=\"105\" y1=\"30\" x2=\"135\" y2=\"100\"/><line x1=\"105\" y1=\"30\" x2=\"200\" y2=\"108\"/><line x1=\"105\" y1=\"30\" x2=\"245\" y2=\"30\"/>\n    <line x1=\"135\" y1=\"100\" x2=\"105\" y2=\"150\"/><line x1=\"135\" y1=\"100\" x2=\"200\" y2=\"108\"/><line x1=\"135\" y1=\"100\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"150\" x2=\"215\" y2=\"155\"/><line x1=\"200\" y1=\"108\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"200\" y1=\"108\" x2=\"295\" y2=\"95\"/><line x1=\"215\" y1=\"155\" x2=\"295\" y2=\"95\"/><line x1=\"245\" y1=\"30\" x2=\"295\" y2=\"95\"/>\n  </g>\n  <g fill=\"#2563eb\">\n    <circle cx=\"35\" cy=\"88\" r=\"12\"/><circle cx=\"105\" cy=\"30\" r=\"12\"/><circle cx=\"135\" cy=\"100\" r=\"12\"/>\n    <circle cx=\"105\" cy=\"150\" r=\"12\"/><circle cx=\"200\" cy=\"108\" r=\"12\"/><circle cx=\"215\" cy=\"155\" r=\"12\"/>\n    <circle cx=\"245\" cy=\"30\" r=\"12\"/><circle cx=\"295\" cy=\"95\" r=\"12\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#ffffff\">\n    <text x=\"35\" y=\"92\">O</text><text x=\"105\" y=\"34\">A</text><text x=\"135\" y=\"104\">B</text>\n    <text x=\"105\" y=\"154\">C</text><text x=\"200\" y=\"112\">D</text><text x=\"215\" y=\"159\">E</text>\n    <text x=\"245\" y=\"34\">F</text><text x=\"295\" y=\"99\">T</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"64\" y=\"54\">2</text><text x=\"82\" y=\"88\">5</text><text x=\"64\" y=\"128\">4</text>\n    <text x=\"114\" y=\"70\">2</text><text x=\"158\" y=\"66\">7</text><text x=\"172\" y=\"24\">12</text>\n    <text x=\"124\" y=\"130\">1</text><text x=\"166\" y=\"98\">4</text><text x=\"178\" y=\"126\">3</text>\n    <text x=\"158\" y=\"148\">4</text><text x=\"213\" y=\"134\">1</text><text x=\"246\" y=\"96\">5</text>\n    <text x=\"262\" y=\"134\">7</text><text x=\"275\" y=\"60\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đỉnh nào được chọn tiếp theo sau khi đã chọn <code>O, A, B, C</code> khi dùng <span class='kw' data-k='2'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='3'>đường đi ngắn nhất</span> từ <code>O</code> đến <code>T</code>?</p>",
    "options": {
      "A": "The vertex E",
      "B": "The vertex D",
      "C": "The vertex F",
      "D": "The vertex T"
    },
    "viOptions": {
      "A": "Đỉnh E",
      "B": "Đỉnh D",
      "C": "Đỉnh F",
      "D": "Đỉnh T"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tại mỗi bước của Dijkstra, ta chọn đỉnh <em>chưa chốt</em> có nhãn khoảng cách tạm thời nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đã chốt: <code>O(0)</code>, <code>A(2)</code>, <code>B(4)</code> (qua <code>O-A-B</code>), <code>C(4)</code> (qua <code>O-C</code>).</li>\n<li>Nhãn các đỉnh kề còn lại:\n  <br>— <code>E</code>: \\(\\min(4 + 3,\\; 4 + 4) = \\mathbf{7}\\) (qua <code>B-E</code>).\n  <br>— <code>D</code>: \\(\\min(2 + 7,\\; 4 + 4) = 8\\) (qua <code>B-D</code>).\n  <br>— <code>F</code>: \\(2 + 12 = 14\\).</li>\n<li>Nhỏ nhất là <strong>đỉnh E</strong> (nhãn 7). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên cộng đường <code>B → E (3)</code>:</strong> Nhiều bạn chỉ nhìn <code>C → E (4)</code> ra <code>8</code> mà quên mất <code>B → E (3)</code> chỉ tốn <code>4 + 3 = 7</code>!</li>\n</ul>"
  },
  {
    "id": 264,
    "code": "[C4-CRY-01]",
    "codeNote": "Dạng mới — Mã hóa Affine Cipher f(p) = (7p + 3) mod 26",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory &amp; Cryptography</em>)",
    "topic": "Mã hóa thông điệp bằng hàm đồng dư tuyến tính (<em>Affine Cipher</em>).",
    "cheat": "Đánh số <code>A=0 .. Z=25</code>: <code>N = 13</code>, <code>O = 14</code>.<br>Bấm Casio: <kbd class=\"casio-key\">7</kbd><kbd class=\"casio-key\">×</kbd><kbd class=\"casio-key\">13</kbd><kbd class=\"casio-key\">+</kbd><kbd class=\"casio-key\">3</kbd><kbd class=\"casio-key\">ALPHA</kbd><kbd class=\"casio-key\">÷R</kbd><kbd class=\"casio-key\">26</kbd><kbd class=\"casio-key\">=</kbd> ra dư <code>16</code> (<strong>Q</strong>); bấm tiếp với <code>14</code> ra dư <code>23</code> (<strong>X</strong>) \\(\\implies\\) <strong><code>QX</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Consider an <span class='kw' data-k='1'>encryption scheme</span> using the function \\[f(p) = 7p + 3 \\bmod 26.\\] <span class='kw' data-k='2'>Encrypt</span> the message <code>\"NO\"</code>.</p>",
    "viQ": "<p>Xét <span class='kw' data-k='1'>hệ mã hóa</span> dùng hàm \\[f(p) = 7p + 3 \\bmod 26.\\] <span class='kw' data-k='2'>Mã hóa</span> thông điệp <code>\"NO\"</code>.</p>",
    "options": {
      "A": "QB",
      "B": "QX",
      "C": "ZX",
      "D": "DB",
      "E": "DH"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy ước bảng chữ cái tiếng Anh: <code>A=0, B=1, ..., N=13, O=14, ..., Q=16, ..., X=23, Y=24, Z=25</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>N</code> (13): \\(f(13) = (7 \\times 13 + 3) \\bmod 26 = 94 \\bmod 26 = 16 \\to\\) <strong><code>Q</code></strong>.</li>\n<li><code>O</code> (14): \\(f(14) = (7 \\times 14 + 3) \\bmod 26 = 101 \\bmod 26 = 23 \\to\\) <strong><code>X</code></strong>.</li>\n<li>Kết quả: <code>QX</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đánh số <code>A = 1</code> thay vì <code>A = 0</code>:</strong> Trong mật mã học chuẩn MAD101, luôn đánh số từ <code>A = 0</code> đến <code>Z = 25</code>!</li>\n</ul>"
  },
  {
    "id": 265,
    "code": "[C10-BIP-02]",
    "codeNote": "Cùng khuôn với Câu 171",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số cạnh tối đa của đồ thị lưỡng phân đầy đủ có 10 đỉnh.",
    "cheat": "Đồ thị lưỡng phân 10 đỉnh chia 2 phe \\(m + n = 10\\) có \\(m \\cdot n\\) cạnh. Chia đều 2 phe <strong><code>5 × 5 = 25</code></strong> là lớn nhất! <strong>Chọn C</strong>!",
    "q": "<p>A <span class='kw' data-k='1'>complete bipartite graph</span> with <span class='kw' data-k='2'>10 vertices</span> can have <span class='kw' data-k='3'>at most</span> ________ edges.</p>",
    "viQ": "<p>Một <span class='kw' data-k='1'>đồ thị lưỡng phân đầy đủ</span> có <span class='kw' data-k='2'>10 đỉnh</span> có thể có <span class='kw' data-k='3'>tối đa</span> ________ cạnh.</p>",
    "options": {
      "A": "21 edges",
      "B": "24 edges",
      "C": "25 edges",
      "D": "28 edges",
      "E": "None of the other choices"
    },
    "viOptions": {
      "A": "21 cạnh",
      "B": "24 cạnh",
      "C": "25 cạnh",
      "D": "28 cạnh",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị lưỡng phân đầy đủ \\(K_{m,n}\\) với \\(m + n = N\\) có \\(m\\cdot n\\) cạnh; theo BĐT Cauchy, \\(m\\cdot n \\le \\lfloor N^2 / 4 \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(N = 10\\), chia làm 2 phe đều nhau \\(m = n = 5\\) (\\(K_{5,5}\\)).</li>\n<li>Số cạnh tối đa = \\(5 \\times 5 = \\mathbf{25}\\) cạnh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dùng công thức đồ thị đầy đủ \\(K_{10}\\) (<code>10×9/2 = 45</code>):</strong> Đề hỏi <em>complete bipartite graph</em> (lưỡng phân đầy đủ), nên không có cạnh nối giữa các đỉnh cùng phe!</li>\n</ul>"
  },
  {
    "id": 266,
    "code": "[C3-PSE-03]",
    "codeNote": "Cùng khuôn với Câu 229",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Theo dõi tất cả các giá trị của biến <code>Max</code> trên dãy `4, 1, 5, 2, 3, 9, 7`.",
    "cheat": "Khởi đầu <code>4</code>, qua <code>1</code> (giữ 4), gặp <code>5</code> (đổi <strong>5</strong>), qua <code>2, 3</code> (giữ 5), gặp <code>9</code> (đổi <strong>9</strong>), qua <code>7</code> (giữ 9) \\(\\implies\\) <strong><code>4, 5, 9</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span> to find the <span class='kw' data-k='2'>maximum element</span> of a list:</p><pre class='code-box'>Procedure Max(a_1, a_2, ..., a_n: integers)\n    Max := a_1\n    for i := 2 to n do\n        if Max &lt; a_i then Max := a_i</pre><p>If the input is the sequence <code>4, 1, 5, 2, 3, 9, 7</code>, then all the <span class='kw' data-k='3'>values of the variable Max</span> are ___________________</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> tìm <span class='kw' data-k='2'>phần tử lớn nhất</span>. Nếu đầu vào là <code>4, 1, 5, 2, 3, 9, 7</code> thì tất cả các <span class='kw' data-k='3'>giá trị của biến Max</span> là ___________________</p>",
    "options": {
      "A": "1, 4, 5, 2, 9, 7",
      "B": "4, 1, 5, 9",
      "C": "4, 5, 9",
      "D": "4, 5, 9, 7"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biến <code>Max</code> nhận giá trị ban đầu <code>a_1 = 4</code> và chỉ đổi khi gặp số lớn hơn hẳn nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>Max = 4</code> \\(\\to\\) gặp <code>5</code> đổi thành <code>5</code> \\(\\to\\) gặp <code>9</code> đổi thành <code>9</code>.</li>\n<li>Các giá trị: <code>4, 5, 9</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy liệt kê cả số nhỏ hơn (chọn nhầm B hoặc D):</strong> Số <code>1</code> và <code>7</code> nhỏ hơn <code>Max</code> hiện tại nên không làm thay đổi biến <code>Max</code>!</li>\n</ul>"
  },
  {
    "id": 267,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 27, 47, 141, 147",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix Notation</em>).",
    "cheat": "Đọc từ <strong>phải sang trái</strong>: <code>+ 1 1 = 2</code> \\(\\to\\) <code>+ 2 2 = 4</code>. Nửa bên trái: <code>+ 1 1 = 2</code> \\(\\to\\) <code>- 7 2 = 5</code> \\(\\to\\) <code>/ 15 5 = 3</code> \\(\\to\\) <code>* 3 3 = 9</code>. Cuối cùng: <code>- 9 4 = 5</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Compute the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>prefix notation</span>: <code>- * / 15 - 7 + 1 1 3 + 2 + 1 1</code></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span>: <code>- * / 15 - 7 + 1 1 3 + 2 + 1 1</code></p>",
    "options": {
      "A": "5",
      "B": "-1",
      "C": "-15",
      "D": "0",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đổi sang trung tố tương đương: \\((15 / (7 - (1 + 1))) \\times 3 - (2 + (1 + 1))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nhánh trái: \\((15 / (7 - 2)) \\times 3 = (15 / 5) \\times 3 = 3 \\times 3 = 9\\).</li>\n<li>Nhánh phải: \\(2 + (1 + 1) = 4\\).</li>\n<li>Kết quả: \\(9 - 4 = \\mathbf{5}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy ghép nhầm số <code>3</code> vào nhánh phải:</strong> Phép chia <code>/ 15 5</code> ra <code>3</code> làm toán hạng thứ 1 của <code>*</code>, còn số <code>3</code> đứng sau là toán hạng thứ 2 của <code>*</code>!</li>\n</ul>"
  },
  {
    "id": 268,
    "code": "[C4-MOD-02]",
    "codeNote": "Cùng khuôn với Câu 10, 112, 136",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính phép chia lấy dư với số dương và số âm \\(a - b\\).",
    "cheat": "Số dư <code>mod 9</code> luôn nằm từ <code>0..8</code>!<br>— \\(134 = 9 \\times 14 + 8 \\implies a = \\mathbf{8}\\)<br>— \\(-121 = 9 \\times (-14) + 5 \\implies b = \\mathbf{5}\\) (cộng thêm bội 9 vừa đủ để dương: \\(-121 + 126 = 5\\))<br>Suy ra \\(a - b = 8 - 5 = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(a = 134 \\bmod 9\\) and \\(b = -121 \\bmod 9\\). <span class='kw' data-k='1'>Find</span> \\(a - b\\).</p>",
    "viQ": "<p>Cho \\(a = 134 \\bmod 9\\) và \\(b = -121 \\bmod 9\\). <span class='kw' data-k='1'>Tìm</span> \\(a - b\\).</p>",
    "options": {
      "A": "3",
      "B": "-4",
      "C": "12",
      "D": "9",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo định lý chia Euclid trong MAD101, số dư \\(r = x \\bmod m\\) luôn thỏa mãn \\(0 \\le r &lt; m\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = 134 \\bmod 9 = 8\\) (vì \\(134 = 9\\times 14 + 8\\)).</li>\n<li>\\(b = -121 \\bmod 9 = 5\\) (vì \\(-121 = 9\\times (-14) + 5\\)).</li>\n<li>\\(a - b = 8 - 5 = \\mathbf{3}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy <code>b = -4</code> (chọn nhầm C: <code>8 - (-4) = 12</code>):</strong> Số dư của phép chia <code>mod 9</code> không bao giờ âm (phải lấy <code>-4 + 9 = 5</code>)!</li>\n</ul>"
  },
  {
    "id": 269,
    "code": "[C11-KRU-02]",
    "codeNote": "Cùng khuôn với Câu 252",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính tổng trọng số cây khung nhỏ nhất của đồ thị 10 đỉnh.",
    "cheat": "10 đỉnh cần <strong>9 cạnh</strong>:<br>— Trọng số 1: <code>cd(1), bf(1)</code> (2 cạnh, tổng 2)<br>— Trọng số 2: <code>ab(2), cg(2), fj(2)</code> (3 cạnh, tổng 8)<br>— Trọng số 3: <code>ae(3), bc(3), gh(3), ij(3)</code> (bỏ <code>fg</code> vì tạo vòng! Thêm 4 cạnh, đủ 9 cạnh!) \\(\\implies 8 + 12 = \\mathbf{20}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>total weight</span> of the <span class='kw' data-k='2'>minimum spanning tree</span> produced by the <span class='kw' data-k='3'>graph</span> below?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"290\" height=\"205\" viewBox=\"0 0 290 205\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"40\" y1=\"30\" x2=\"115\" y2=\"30\"/><line x1=\"115\" y1=\"30\" x2=\"190\" y2=\"30\"/><line x1=\"190\" y1=\"30\" x2=\"265\" y2=\"30\"/>\n    <line x1=\"40\" y1=\"100\" x2=\"115\" y2=\"100\"/><line x1=\"115\" y1=\"100\" x2=\"190\" y2=\"100\"/><line x1=\"190\" y1=\"100\" x2=\"265\" y2=\"100\"/>\n    <line x1=\"40\" y1=\"170\" x2=\"115\" y2=\"170\"/>\n    <line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"170\"/><line x1=\"115\" y1=\"30\" x2=\"115\" y2=\"170\"/>\n    <line x1=\"190\" y1=\"30\" x2=\"190\" y2=\"100\"/><line x1=\"265\" y1=\"30\" x2=\"265\" y2=\"100\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"40\" cy=\"30\" r=\"3.5\"/><circle cx=\"115\" cy=\"30\" r=\"3.5\"/><circle cx=\"190\" cy=\"30\" r=\"3.5\"/><circle cx=\"265\" cy=\"30\" r=\"3.5\"/>\n    <circle cx=\"40\" cy=\"100\" r=\"3.5\"/><circle cx=\"115\" cy=\"100\" r=\"3.5\"/><circle cx=\"190\" cy=\"100\" r=\"3.5\"/><circle cx=\"265\" cy=\"100\" r=\"3.5\"/>\n    <circle cx=\"40\" cy=\"170\" r=\"3.5\"/><circle cx=\"115\" cy=\"170\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"36\" y=\"19\">a</text><text x=\"111\" y=\"19\">b</text><text x=\"186\" y=\"19\">c</text><text x=\"261\" y=\"19\">d</text>\n    <text x=\"25\" y=\"104\">e</text><text x=\"103\" y=\"92\">f</text><text x=\"178\" y=\"92\">g</text><text x=\"272\" y=\"104\">h</text>\n    <text x=\"36\" y=\"188\">i</text><text x=\"111\" y=\"188\">j</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"76\" y=\"23\">2</text><text x=\"151\" y=\"23\">3</text><text x=\"226\" y=\"23\">1</text>\n    <text x=\"27\" y=\"68\">3</text><text x=\"102\" y=\"68\">1</text><text x=\"177\" y=\"68\">2</text><text x=\"252\" y=\"68\">5</text>\n    <text x=\"76\" y=\"93\">4</text><text x=\"151\" y=\"93\">3</text><text x=\"226\" y=\"93\">3</text>\n    <text x=\"27\" y=\"138\">4</text><text x=\"102\" y=\"138\">2</text><text x=\"76\" y=\"164\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng trọng số</span> của <span class='kw' data-k='2'>cây khung nhỏ nhất</span> tạo bởi <span class='kw' data-k='3'>đồ thị</span> dưới đây là bao nhiêu?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "17",
      "C": "23",
      "D": "20",
      "E": "18"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có 10 đỉnh nên cây khung gồm đúng 9 cạnh có tổng trọng số nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trọng số 1: <code>cd(1), bf(1)</code>.</li>\n<li>Trọng số 2: <code>ab(2), cg(2), fj(2)</code>.</li>\n<li>Trọng số 3: <code>ae(3), bc(3), gh(3), ij(3)</code> (bỏ <code>fg(3)</code> vì tạo chu trình <code>b-c-g-f</code>).</li>\n<li>Tổng = \\((1+1) + (2+2+2) + (3+3+3+3) = 2 + 6 + 12 = \\mathbf{20}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy nhầm <code>fg(3)</code> thay vì <code>bc(3)</code> hoặc quên <code>ae(3)</code>:</strong> Đủ 9 cạnh nối hết 10 đỉnh mới dừng!</li>\n</ul>"
  },
  {
    "id": 270,
    "code": "[C10-DEG-03]",
    "codeNote": "Cùng khuôn với Câu 160",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính số cạnh tối đa của đơn đồ thị vô hướng có 20 đỉnh.",
    "cheat": "Đơn đồ thị có tối đa số cạnh bằng đồ thị đầy đủ \\(K_{20}\\): \\(\\frac{20 \\times 19}{2} = \\mathbf{190}\\)! Bấm Casio: <kbd class=\"casio-key\">20</kbd> <kbd class=\"casio-key\">SHIFT</kbd> <kbd class=\"casio-key\">÷</kbd> (<code>C</code>) <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>190</code></strong>!",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>simple undirected graph</span> with <span class='kw' data-k='2'>20 vertices</span>. Find the <span class='kw' data-k='3'>maximum number of edges</span> of \\(G\\).</p>",
    "viQ": "<p>Cho \\(G\\) là <span class='kw' data-k='1'>đơn đồ thị vô hướng</span> có <span class='kw' data-k='2'>20 đỉnh</span>. Tìm <span class='kw' data-k='3'>số cạnh tối đa</span> của \\(G\\).</p>",
    "options": {
      "A": "190",
      "B": "400",
      "C": "380",
      "D": "20",
      "E": "200"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số cạnh tối đa của đơn đồ thị \\(n\\) đỉnh là \\(\\binom{n}{2} = \\frac{n(n-1)}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|E|_{\\max} = \\frac{20 \\times 19}{2} = \\mathbf{190}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên chia 2 (chọn nhầm C: 380):</strong> Đồ thị vô hướng nên cạnh <code>(u,v)</code> và <code>(v,u)</code> chỉ tính là 1!</li>\n</ul>"
  },
  {
    "id": 271,
    "code": "[C2-SET-06]",
    "codeNote": "Cùng khuôn với Câu 206, 248",
    "chapterTitle": "Chương 2 - Tập hợp &amp; Hàm (<em>Sets &amp; Functions</em>)",
    "topic": "So sánh lực lượng của các tập lũy thừa và tích Đề-các.",
    "cheat": "Tính nhanh từng đáp án:<br>— <strong>A:</strong> \\(|\\{a\\}|=1 \\to 2^1=2 \\to 2^2=4 \\to 2^4 = \\mathbf{16}\\)!<br>— B: \\(2 \\times 2 = 4\\)<br>— C: \\(2^1 = 2\\)<br>— D: \\(3 \\times 2 = 6\\)<br>Lớn nhất là <strong>A (16)</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>set</span> has the <span class='kw' data-k='2'>maximal cardinality</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tập hợp</span> nào có <span class='kw' data-k='2'>lực lượng lớn nhất</span>?</p>",
    "options": {
      "A": "\\(P(P(P(\\{a\\})))\\)",
      "B": "\\(P(\\{a\\}) \\times P(\\{b\\})\\)",
      "C": "\\(P(\\{a\\} \\times \\{b\\})\\)",
      "D": "\\(\\{a, b, c\\} \\times \\{a, b\\}\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(|P(S)| = 2^{|S|}\\) và \\(|A \\times B| = |A| \\cdot |B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>A:</strong> \\(|P(\\{a\\})|=2 \\implies |P(P(\\{a\\}))|=2^2=4 \\implies |P(P(P(\\{a\\})))|=2^4=\\mathbf{16}\\).</li>\n<li><strong>B:</strong> \\(2^1 \\times 2^1 = 4\\).</li>\n<li><strong>C:</strong> \\(2^{1\\times 1} = 2\\).</li>\n<li><strong>D:</strong> \\(3 \\times 2 = 6\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy <code>{a}</code> nhỏ hơn <code>{a,b,c}</code> nên chọn D:</strong> Lũy thừa tầng 3 (\\(2^{2^{2^1}} = 16\\)) bùng nổ rất nhanh!</li>\n</ul>"
  },
  {
    "id": 272,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133, 174, 190, 263",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm đỉnh được chọn tiếp theo sau `E` khi chạy Dijkstra từ `A` đến `Z`.",
    "cheat": "Chạy Dijkstra từ <code>A(0)</code>: chốt <code>B(2)</code> \\(\\to\\) chốt <code>E(5)</code> (qua <code>A-B-E</code>). Sau khi chốt <code>E(5)</code>, nhãn các đỉnh còn lại là <code>D = 2 + 5 = 7</code>, <code>C = 5 + 3 = 8</code>, <code>Z = 5 + 3 = 8</code>. Nhỏ nhất là <strong><code>D (7)</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>Dijkstra algorithm</span> to find the <span class='kw' data-k='2'>shortest path</span> from <code>A</code> to <code>Z</code>. What is the <span class='kw' data-k='3'>next vertex chosen</span> after <code>E</code>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"320\" height=\"175\" viewBox=\"0 0 320 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"40\" y1=\"88\" x2=\"100\" y2=\"30\"/><line x1=\"40\" y1=\"88\" x2=\"100\" y2=\"145\"/>\n    <line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"145\"/><line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"30\"/>\n    <line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"145\"/><line x1=\"100\" y1=\"145\" x2=\"210\" y2=\"145\"/>\n    <line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"145\"/><line x1=\"210\" y1=\"30\" x2=\"275\" y2=\"88\"/>\n    <line x1=\"210\" y1=\"145\" x2=\"275\" y2=\"88\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\">\n    <circle cx=\"40\" cy=\"88\" r=\"5\"/><circle cx=\"100\" cy=\"30\" r=\"5\"/><circle cx=\"100\" cy=\"145\" r=\"5\"/>\n    <circle cx=\"210\" cy=\"30\" r=\"5\"/><circle cx=\"210\" cy=\"145\" r=\"5\"/><circle cx=\"275\" cy=\"88\" r=\"5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"92\">A</text><text x=\"86\" y=\"22\">B</text><text x=\"84\" y=\"152\">C</text>\n    <text x=\"218\" y=\"24\">D</text><text x=\"220\" y=\"152\">E</text><text x=\"285\" y=\"92\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"62\" y=\"54\">2</text><text x=\"62\" y=\"128\">9</text><text x=\"87\" y=\"92\">8</text>\n    <text x=\"152\" y=\"22\">5</text><text x=\"140\" y=\"98\">3</text><text x=\"152\" y=\"160\">3</text>\n    <text x=\"195\" y=\"92\">4</text><text x=\"248\" y=\"54\">2</text><text x=\"248\" y=\"128\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='2'>đường đi ngắn nhất</span> từ <code>A</code> đến <code>Z</code>. <span class='kw' data-k='3'>Đỉnh được chọn tiếp theo</span> sau <code>E</code> là đỉnh nào?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "D",
      "C": "C",
      "D": "Z"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Luôn chọn đỉnh chưa chốt có khoảng cách nhỏ nhất từ <code>A</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chốt <code>A(0)</code> \\(\\to\\) chốt <code>B(2)</code> \\(\\to\\) chốt <code>E(5)</code>.</li>\n<li>Sau <code>E(5)</code>, khoảng cách các đỉnh còn lại: <code>D = 7</code> (qua <code>A-B-D</code>), <code>C = 8</code> (qua <code>A-B-E-C</code>), <code>Z = 8</code> (qua <code>A-B-E-Z</code>).</li>\n<li>Nhỏ nhất là <strong><code>D</code></strong> (7). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhảy thẳng tới <code>Z</code> (chọn nhầm D):</strong> Từ <code>E(5)</code> sang <code>Z</code> mất <code>5 + 3 = 8</code>, vẫn lớn hơn <code>D(7)</code> nên phải chốt <code>D</code> trước!</li>\n</ul>"
  },
  {
    "id": 273,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133, 174, 190, 263, 272",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm đỉnh được chọn thứ 4 khi chạy Dijkstra từ `A` đến `D`.",
    "cheat": "Chạy từ <code>A(0)</code>:<br>1. <strong><code>A (0)</code></strong><br>2. <strong><code>B (7)</code></strong> (nhỏ hơn 9 và 14)<br>3. <strong><code>F (9)</code></strong> (cập nhật <code>E = 9+2 = 11</code>, <code>C = 9+6 = 15</code>)<br>4. Nhỏ nhất giữa <code>E(11)</code> và <code>C(15)</code> là <strong><code>E (11)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>fourth vertex chosen</span> when using <span class='kw' data-k='2'>Dijkstra's algorithm</span> to find the <span class='kw' data-k='3'>shortest path</span> from <code>A</code> to <code>D</code> in this weighted graph?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"250\" height=\"220\" viewBox=\"0 0 250 220\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"135\" y1=\"30\" x2=\"45\" y2=\"85\"/><line x1=\"135\" y1=\"30\" x2=\"205\" y2=\"80\"/>\n    <line x1=\"45\" y1=\"85\" x2=\"110\" y2=\"105\"/><line x1=\"45\" y1=\"85\" x2=\"60\" y2=\"185\"/>\n    <line x1=\"205\" y1=\"80\" x2=\"110\" y2=\"105\"/><line x1=\"205\" y1=\"80\" x2=\"145\" y2=\"185\"/>\n    <line x1=\"110\" y1=\"105\" x2=\"60\" y2=\"185\"/><line x1=\"110\" y1=\"105\" x2=\"145\" y2=\"185\"/>\n    <line x1=\"60\" y1=\"185\" x2=\"145\" y2=\"185\"/>\n  </g>\n  <g fill=\"#fef9c3\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"135\" cy=\"30\" r=\"15\"/><circle cx=\"45\" cy=\"85\" r=\"15\"/><circle cx=\"205\" cy=\"80\" r=\"15\"/>\n    <circle cx=\"110\" cy=\"105\" r=\"15\"/><circle cx=\"60\" cy=\"185\" r=\"15\"/><circle cx=\"145\" cy=\"185\" r=\"15\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">\n    <text x=\"135\" y=\"35\">D</text><text x=\"45\" y=\"90\">E</text><text x=\"205\" y=\"85\">C</text>\n    <text x=\"110\" y=\"110\">F</text><text x=\"60\" y=\"190\">A</text><text x=\"145\" y=\"190\">B</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"80\" y=\"50\">9</text><text x=\"174\" y=\"48\">4</text><text x=\"76\" y=\"88\">2</text>\n    <text x=\"155\" y=\"88\">6</text><text x=\"36\" y=\"140\">14</text><text x=\"76\" y=\"150\">9</text>\n    <text x=\"135\" y=\"145\">8</text><text x=\"186\" y=\"140\">15</text><text x=\"102\" y=\"202\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Đỉnh được chọn thứ 4</span> khi dùng <span class='kw' data-k='2'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='3'>đường đi ngắn nhất</span> từ <code>A</code> đến <code>D</code> là đỉnh nào?</p>",
    "options": {
      "A": "The vertex E",
      "B": "The vertex D",
      "C": "The vertex C",
      "D": "The vertex F"
    },
    "viOptions": {
      "A": "Đỉnh E",
      "B": "Đỉnh D",
      "C": "Đỉnh C",
      "D": "Đỉnh F"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính cả đỉnh xuất phát <code>A</code> là đỉnh được chọn đầu tiên (thứ 1).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1st: <code>A(0)</code> (cập nhật <code>B=7, F=9, E=14</code>).</li>\n<li>2nd: <code>B(7)</code> (cập nhật <code>C=22</code>).</li>\n<li>3rd: <code>F(9)</code> (cập nhật <code>E = 9+2 = 11</code>, <code>C = 9+6 = 15</code>).</li>\n<li>4th: <strong><code>E(11)</code></strong> (nhỏ hơn <code>C(15)</code>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không tính đỉnh xuất phát <code>A</code> là đỉnh thứ 1:</strong> Trong các câu hỏi chuẩn MAD101 (cả Câu 133, 263, 273), đỉnh xuất phát luôn là đỉnh được chọn thứ 1!</li>\n</ul>"
  },
  {
    "id": 274,
    "code": "[C11-SPN-02]",
    "codeNote": "Cùng khuôn với Câu 16, 156, 164",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Mối quan hệ tương đương giữa tính liên thông và sự tồn tại cây khung.",
    "cheat": "Định lý kinh điển: <em>\"Đơn đồ thị liên thông <strong>khi và chỉ khi</strong> có cây khung\"</em> (<code>Connected ⇔ Spanning Tree</code>). Cả (i), (ii) (đảo), và (iii) (phản đảo) đều là hệ quả trực tiếp \\(\\implies\\) <strong>Đúng hết</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>correct</span>?</p><p>(i) If a simple graph is connected, then it has a spanning tree.<br>(ii) If a simple graph is not connected, then it does not have a spanning tree.<br>(iii) If a simple graph does not have a spanning tree, then it is not connected.</p>",
    "viQ": "<p>Những <span class='kw' data-k='1'>phát biểu</span> nào sau đây <span class='kw' data-k='2'>đúng</span>?</p><p>(i) Nếu đơn đồ thị liên thông thì nó có cây khung.<br>(ii) Nếu đơn đồ thị không liên thông thì nó không có cây khung.<br>(iii) Nếu đơn đồ thị không có cây khung thì nó không liên thông.</p>",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "None of them.",
      "E": "All of (i), (ii) and (iii)"
    },
    "viOptions": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Chỉ (iii)",
      "D": "Không câu nào đúng.",
      "E": "Tất cả (i), (ii) và (iii)"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý (Rosen 11.4):</strong> Một đơn đồ thị là liên thông <strong>khi và chỉ khi</strong> nó có một cây khung (\\(P \\iff Q\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(P \\iff Q\\), cả \\(P \\to Q\\) (i), \\(\\neg P \\to \\neg Q\\) (ii), và \\(\\neg Q \\to \\neg P\\) (iii) đều <strong>ĐÚNG</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đây là mệnh đề tương đương 2 chiều:</strong> Cả 2 chiều xuôi và ngược đều đúng!</li>\n</ul>"
  },
  {
    "id": 275,
    "code": "[C3-SRT-01]",
    "codeNote": "Cùng khuôn với Câu 107, 192, 196",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán Insertion Sort trên `{5, 3, 4, 9, 6}` ở bước `j = 3`.",
    "cheat": "Tới <code>j = 3</code> là sắp tăng dần <strong>3 số đầu tiên</strong> của <code>{5, 3, 4 | 9, 6}</code> \\(\\implies\\) <strong><code>{3, 4, 5, 9, 6}</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>insertion sort</span> to the sequence <code>{5, 3, 4, 9, 6}</code>. What is the <span class='kw' data-k='2'>result</span> obtained after the <span class='kw' data-k='3'>iteration when j = 3</span>?</p><pre class='code-box'>procedure insertion sort(a_1, a_2, ..., a_n: real numbers with n &gt;= 2)\nfor j := 2 to n\nbegin\n    i := 1\n    while a_j &gt; a_i\n        i := i + 1\n    m := a_j\n    for k := 0 to j - i - 1\n        a_{j-k} := a_{j-k-1}\n    a_i := m\nend</pre>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>sắp xếp chèn (Insertion Sort)</span> cho dãy <code>{5, 3, 4, 9, 6}</code>. <span class='kw' data-k='2'>Kết quả</span> thu được sau <span class='kw' data-k='3'>vòng lặp khi j = 3</span> là gì?</p>",
    "options": {
      "A": "{3, 4, 5, 9, 6}",
      "B": "{3, 5, 4, 6, 9}",
      "C": "{3, 4, 5, 6, 9}",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau bước \\(j = 3\\), 3 phần tử đầu tiên đã được sắp xếp tăng dần, 2 phần tử cuối (<code>9, 6</code>) giữ nguyên.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>j = 2</code> (chèn <code>3</code>): <code>{3, 5, 4, 9, 6}</code>.</li>\n<li><code>j = 3</code> (chèn <code>4</code>): <code>{3, 4, 5, 9, 6}</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy sắp hết cả dãy (chọn nhầm C: <code>{3, 4, 5, 6, 9}</code>):</strong> Đề chỉ hỏi sau bước <code>j = 3</code>, chưa đụng tới số <code>6</code> ở cuối!</li>\n</ul>"
  },
  {
    "id": 276,
    "code": "[C10-DIJ-01]",
    "codeNote": "Cùng khuôn với Câu 5, 42, 133, 174, 190, 263, 272, 273",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm độ dài đường đi ngắn nhất từ \\(A\\) đến \\(F\\) trên đồ thị có trọng số.",
    "cheat": "Nhìn hình tìm đường đi qua cạnh nhỏ: <code>A → E (1) → C (3) → F (2)</code> = <code>1 + 3 + 2 = 6</code>! Kiểm tra đường khác: <code>A → B → C → F = 2+3+2 = 7</code>; <code>A → E → D → F = 1+5+1 = 7</code>. Ngắn nhất là <strong><code>6</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>length</span> of the <span class='kw' data-k='2'>shortest path</span> from \\(A\\) to \\(F\\). (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"175\" viewBox=\"0 0 310 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e3a8a\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"35\" y1=\"88\" x2=\"105\" y2=\"30\"/><line x1=\"35\" y1=\"88\" x2=\"105\" y2=\"145\"/>\n    <line x1=\"105\" y1=\"30\" x2=\"105\" y2=\"145\"/><line x1=\"105\" y1=\"30\" x2=\"195\" y2=\"30\"/>\n    <line x1=\"105\" y1=\"145\" x2=\"195\" y2=\"30\"/><line x1=\"105\" y1=\"145\" x2=\"195\" y2=\"145\"/>\n    <line x1=\"195\" y1=\"30\" x2=\"195\" y2=\"145\"/><line x1=\"195\" y1=\"30\" x2=\"270\" y2=\"88\"/>\n    <line x1=\"195\" y1=\"145\" x2=\"270\" y2=\"88\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"35\" cy=\"88\" r=\"4\"/><circle cx=\"105\" cy=\"30\" r=\"4\"/><circle cx=\"105\" cy=\"145\" r=\"4\"/>\n    <circle cx=\"195\" cy=\"30\" r=\"4\"/><circle cx=\"195\" cy=\"145\" r=\"4\"/><circle cx=\"270\" cy=\"88\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"16\" y=\"92\">A</text><text x=\"98\" y=\"19\">B</text><text x=\"191\" y=\"19\">C</text>\n    <text x=\"98\" y=\"166\">E</text><text x=\"191\" y=\"166\">D</text><text x=\"278\" y=\"92\">F</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"62\" y=\"54\">2</text><text x=\"62\" y=\"128\">1</text><text x=\"90\" y=\"92\">1</text>\n    <text x=\"148\" y=\"22\">3</text><text x=\"140\" y=\"84\">3</text><text x=\"148\" y=\"164\">5</text>\n    <text x=\"202\" y=\"92\">4</text><text x=\"236\" y=\"54\">2</text><text x=\"236\" y=\"128\">1</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>độ dài</span> của <span class='kw' data-k='2'>đường đi ngắn nhất</span> từ \\(A\\) đến \\(F\\).</p>",
    "options": {
      "A": "7",
      "B": "9",
      "C": "5",
      "D": "8",
      "E": "6"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Dijkstra từ đỉnh \\(A\\) để tìm đường đi có tổng trọng số nhỏ nhất đến \\(F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ <code>A(0)</code>: <code>E = 1</code>, <code>B = 2</code>.</li>\n<li>Chốt <code>E(1)</code>: cập nhật <code>C = 1 + 3 = 4</code>, <code>D = 1 + 5 = 6</code>.</li>\n<li>Chốt <code>B(2)</code>: <code>C = min(4, 2 + 3) = 4</code>.</li>\n<li>Chốt <code>C(4)</code>: cập nhật <code>F = 4 + 2 = 6</code>.</li>\n<li>Chốt <code>D(6)</code>: <code>6 + 1 = 7 &gt; 6</code> (không đổi).</li>\n<li>Đường ngắn nhất: <code>A → E → C → F</code> có độ dài <strong>6</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đi đường trên <code>A → B → C → F</code>:</strong> Đường trên tốn <code>2 + 3 + 2 = 7</code>, dài hơn đường chéo <code>A → E → C → F</code> (6)!</li>\n</ul>"
  },
  {
    "id": 277,
    "code": "[C1-TRA-03]",
    "codeNote": "Cùng khuôn với Câu 58, 118, 139, 202",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Predicates &amp; Quantifiers</em>)",
    "topic": "Dịch câu có từ chỉ sự tồn tại (<em>There is a student...</em>) sang biểu thức vị từ.",
    "cheat": "Thấy <strong><code>There is ...</code></strong> \\(\\implies\\) dùng lượng từ tồn tại <strong><code>∃x</code></strong> kết hợp với phép hội <strong><code>∧</code></strong> (<em>không bao giờ đi với <code>→</code></em>)!<br>\"Business dept AND speak Russian AND not Java\" = <strong><code>∃x(F(x) ∧ (¬J(x) ∧ R(x)))</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Let \\(x\\) represent a student of the university.<br>\\(F(x) =\\) \"\\(x\\) is a student of the Bussiness department\",<br>\\(J(x) =\\) \"\\(x\\) knows the computer language Java\",<br>\\(R(x) =\\) \"\\(x\\) is can speak Russian\".<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span>:<br><em>\"There is a student of the Bussiness department who can speak Russian, but doesn't know Java\"</em></p><p>(i) \\(\\forall x(F(x) \\to (J(x) \\lor R(x)))\\)<br>(ii) \\(\\forall x(F(x) \\to (J(x) \\land R(x)))\\)<br>(iii) \\(\\exists x(F(x) \\land (\\neg J(x) \\land R(x)))\\)<br>(iv) \\(\\exists x(F(x) \\lor (\\neg J(x) \\land R(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu sau sang <span class='kw' data-k='2'>biểu thức logic</span>: <em>\"Có một sinh viên khoa Kinh doanh biết nói tiếng Nga nhưng không biết Java.\"</em></p>",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc vàng lượng từ:</strong>\n  <br>— <strong>\\(\\forall x\\)</strong> (Every/All) đi với dấu <strong>\\(\\to\\)</strong>.\n  <br>— <strong>\\(\\exists x\\)</strong> (There is/Some) đi với dấu <strong>\\(\\land\\)</strong>.\n</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Sinh viên khoa Kinh doanh: \\(F(x)\\).</li>\n<li>Nói tiếng Nga nhưng không biết Java: \\(R(x) \\land \\neg J(x)\\).</li>\n<li>Ghép với \"There is\": \\(\\exists x(F(x) \\land (\\neg J(x) \\land R(x)))\\) (mục <strong>(iii)</strong>). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm dấu <code>∨</code> trong (iv):</strong> Nếu dùng <code>F(x) ∨ ...</code> thì một sinh viên ngoài khoa Kinh doanh không biết gì cũng làm mệnh đề đúng — sai nghĩa!</li>\n</ul>"
  },
  {
    "id": 278,
    "code": "[C5-REC-03]",
    "codeNote": "Cùng khuôn với Câu 256",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction &amp; Recursion</em>)",
    "topic": "Nhận diện thuật toán đệ quy (<em>Recursive Algorithm</em>).",
    "cheat": "Thuật toán đệ quy là hàm <strong>tự gọi lại chính nó</strong> bên trong thân hàm! Đoạn <strong>(i)</strong> có dòng <code>A(n) := A(n-2) * 3</code> (tự gọi lại <code>A</code>); đoạn <strong>(ii)</strong> chỉ dùng vòng <code>for</code> tính lặp (không gọi lại <code>A</code>) \\(\\implies\\) Chỉ có <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>algorithms</span> are <span class='kw' data-k='2'>recursive</span>?</p><p><strong>(i)</strong></p><pre class='code-box'>procedure A(n: nonnegative even integer)\n    if n = 0 then A(n) := 1;\n    else A(n) := A(n-2)*3</pre><p><strong>(ii)</strong></p><pre class='code-box'>procedure A(n: nonnegative even integer)\n    if n = 0 then y := 1;\n    else\n    begin\n        y := 1; m = n div 2;\n        for i := 1 to m\n            y := y * 3;\n    end</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Thuật toán</span> nào sau đây là <span class='kw' data-k='2'>đệ quy</span>?</p>",
    "options": {
      "A": "Only (i)",
      "B": "Both of them",
      "C": "Only (ii)",
      "D": "None of them"
    },
    "viOptions": {
      "A": "Chỉ (i)",
      "B": "Cả hai",
      "C": "Chỉ (ii)",
      "D": "Không thuật toán nào"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán đệ quy (<em>Recursive</em>) phải gọi lại chính thủ tục/hàm đó với đầu vào nhỏ hơn; còn dùng vòng lặp <code>for/while</code> là thuật toán lặp (<em>Iterative</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i):</strong> Gọi lại <code>A(n - 2)</code> \\(\\implies\\) <strong>đệ quy</strong>.</li>\n<li><strong>(ii):</strong> Tính bằng vòng lặp <code>for</code> \\(\\implies\\) <strong>không đệ quy</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy 2 hàm cho ra cùng kết quả <code>3^(n/2)</code> rồi chọn B:</strong> Cùng tính một giá trị nhưng cách (ii) là lặp (<em>iterative</em>), không phải đệ quy!</li>\n</ul>"
  },
  {
    "id": 279,
    "code": "[C11-PRI-02]",
    "codeNote": "Cùng khuôn với Câu 114, 158, 161",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Thuật toán Prim với quy tắc ưu tiên thứ tự từ điển ngược — tìm cạnh thứ 7 và 8.",
    "cheat": "Prim bắt đầu từ cạnh nhỏ nhất <code>ef(1)</code>:<br>1. <code>ef</code> (1) \\(\\to\\) 2. <code>eh</code> (3, vì <code>eh &gt; cf</code>) \\(\\to\\) 3. <code>hi</code> (2) \\(\\to\\) 4. <code>cf</code> (3) \\(\\to\\) 5. <code>gh</code> (4, vì <code>gh &gt; bc</code>) \\(\\to\\) 6. <code>bc</code> (4) \\(\\to\\) <strong>7. <code>bd</code> (3)</strong> \\(\\to\\) <strong>8. <code>ad</code> (2)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>If we use the <span class='kw' data-k='1'>Prim algorithm</span> to find a <span class='kw' data-k='2'>minimum tree</span>, what are the <span class='kw' data-k='3'>seventh and eighth edges</span> added? (Edge endpoints in alphabetical order; ties broken in <strong>reverse dictionary order</strong>).</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"270\" height=\"245\" viewBox=\"0 0 270 245\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <rect x=\"45\" y=\"35\" width=\"180\" height=\"170\"/>\n    <line x1=\"135\" y1=\"35\" x2=\"135\" y2=\"205\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"225\" y2=\"120\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"135\" y2=\"35\"/>\n    <line x1=\"135\" y1=\"35\" x2=\"225\" y2=\"120\"/>\n    <line x1=\"45\" y1=\"120\" x2=\"135\" y2=\"205\"/>\n    <line x1=\"225\" y1=\"120\" x2=\"135\" y2=\"205\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"45\" cy=\"35\" r=\"4\"/><circle cx=\"135\" cy=\"35\" r=\"4\"/><circle cx=\"225\" cy=\"35\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"120\" r=\"4\"/><circle cx=\"135\" cy=\"120\" r=\"4\"/><circle cx=\"225\" cy=\"120\" r=\"4\"/>\n    <circle cx=\"45\" cy=\"205\" r=\"4\"/><circle cx=\"135\" cy=\"205\" r=\"4\"/><circle cx=\"225\" cy=\"205\" r=\"4\"/>\n  </g>\n  <g font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"32\" y=\"28\">a</text><text x=\"131\" y=\"23\">b</text><text x=\"228\" y=\"28\">c</text>\n    <text x=\"26\" y=\"124\">d</text><text x=\"122\" y=\"113\">e</text><text x=\"231\" y=\"124\">f</text>\n    <text x=\"38\" y=\"226\">g</text><text x=\"131\" y=\"226\">h</text><text x=\"224\" y=\"226\">i</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"86\" y=\"28\">5</text><text x=\"176\" y=\"28\">4</text>\n    <text x=\"30\" y=\"80\">2</text><text x=\"76\" y=\"74\">3</text><text x=\"121\" y=\"80\">5</text><text x=\"186\" y=\"74\">6</text><text x=\"231\" y=\"80\">3</text>\n    <text x=\"86\" y=\"114\">7</text><text x=\"176\" y=\"114\">1</text>\n    <text x=\"30\" y=\"166\">6</text><text x=\"76\" y=\"172\">8</text><text x=\"121\" y=\"166\">3</text><text x=\"186\" y=\"172\">4</text><text x=\"231\" y=\"166\">4</text>\n    <text x=\"86\" y=\"220\">4</text><text x=\"176\" y=\"220\">2</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span>, <span class='kw' data-k='3'>cạnh thứ 7 và thứ 8</span> được thêm vào là gì? (Ưu tiên <strong>thứ tự từ điển ngược</strong> khi bằng trọng số).</p>",
    "options": {
      "A": "bd, ad",
      "B": "ad, hi",
      "C": "ad, cf",
      "D": "bd, cf",
      "E": "gh, ab",
      "F": "gh, be"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Prim luôn mở rộng từ 1 cụm liên thông duy nhất, chọn cạnh nhỏ nhất nối đỉnh <em>trong cây</em> với đỉnh <em>ngoài cây</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. <code>ef(1)</code> \\(\\to\\) 2. <code>eh(3)</code> (do <code>eh &gt; cf</code>) \\(\\to\\) 3. <code>hi(2)</code> \\(\\to\\) 4. <code>cf(3)</code>.</li>\n<li>5. <code>gh(4)</code> (do <code>gh &gt; bc</code>) \\(\\to\\) 6. <code>bc(4)</code>.</li>\n<li>7. Mở khóa đỉnh <code>b</code> nên thấy ngay cạnh <strong><code>bd(3)</code></strong> \\(\\to\\) 8. Mở khóa đỉnh <code>d</code> nên thấy ngay cạnh <strong><code>ad(2)</code></strong>!</li>\n<li>Cạnh thứ 7 và 8 là <code>bd, ad</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Kruskal với Prim (nhầm Câu 161):</strong> Trong Prim, <code>ad(2)</code> chưa chạm tới được ở đầu nên tận bước cuối mới lấy sau <code>bd(3)</code>!</li>\n</ul>"
  },
  {
    "id": 280,
    "code": "[C10-PTH-01]",
    "codeNote": "Cùng khuôn với Câu 236",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài chẵn (4) giữa hai đỉnh khác phe của đồ thị lưỡng phân \\(K_{2,2}\\).",
    "cheat": "\\(K_{2,2}\\) là đồ thị lưỡng phân! Mọi bước đi độ dài <strong>chẵn (4)</strong> xuất phát từ phe trái (\\(u\\)) chắc chắn quay lại <strong>phe trái</strong>, không thể nào dừng ở phe phải (\\(v\\))! Do đó có <strong><code>0</code></strong> đường đi \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(u, v\\) be two vertices of the graph \\(K_{2,2}\\), <span class='kw' data-k='1'>one on each side</span>. How many <span class='kw' data-k='2'>paths of length 4</span> between \\(u\\) and \\(v\\)?</p>",
    "viQ": "<p>Cho \\(u, v\\) là hai đỉnh của đồ thị \\(K_{2,2}\\), <span class='kw' data-k='1'>mỗi đỉnh ở một phía</span>. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 4</span> giữa \\(u\\) và \\(v\\)?</p>",
    "options": {
      "A": "0",
      "B": "2",
      "C": "4",
      "D": "8",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong đồ thị lưỡng phân, đường đi giữa hai đỉnh ở <strong>hai phe khác nhau</strong> luôn phải có độ dài <strong>lẻ</strong>; đường đi độ dài <strong>chẵn</strong> luôn nối hai đỉnh ở <strong>cùng một phe</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì độ dài \\(4\\) là số chẵn còn \\(u, v\\) nằm ở 2 phe khác nhau \\(\\implies\\) không tồn tại đường đi nào (<strong>0</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính mũ <code>2⁴</code> hay nhầm với Câu 236 (độ dài 3):</strong> Độ dài 3 (lẻ) ra 4, còn độ dài 4 (chẵn) thì ra <strong>0</strong>!</li>\n</ul>"
  },
  {
    "id": 281,
    "code": "[C3-PSE-04]",
    "codeNote": "Cùng khuôn với Câu 229, 266",
    "chapterTitle": "Chương 3 - Thuật toán &amp; Độ phức tạp (<em>Algorithms</em>)",
    "topic": "Đếm số phép cộng (<code>t := t + 1</code>) thực hiện trong vòng lặp.",
    "cheat": "Mỗi lần gặp phần tử <strong>lớn hơn hẳn Max hiện tại</strong> (<code>a_i &gt; m</code>) thì mới tăng <code>t := t + 1</code> (1 phép cộng)! Dãy <code>[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]</code> có <code>m</code> tăng từ <code>1</code> \\(\\to\\) <strong>6</strong> (1) \\(\\to\\) <strong>7</strong> (2) \\(\\to\\) <strong>8</strong> (3) \\(\\implies\\) <strong><code>3</code> phép cộng</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span>:</p><pre class='code-box'>procedure la (a_1, a_2, ..., a_n integers)\n    m := a_1\n    t := 0\n    for i := 2 to n\n        if (a_i &gt; m) then\n            m := a_i\n            t := t + 1</pre><p>If the input is the list <code>[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]</code>, how many <span class='kw' data-k='2'>additions</span> are used?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Nếu đầu vào là danh sách <code>[1, 6, 2, 3, 7, 7, 4, 8, 8, 6]</code> thì có bao nhiêu <span class='kw' data-k='2'>phép cộng</span> được thực hiện?</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "8",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép cộng duy nhất trong thân vòng lặp là <code>t := t + 1</code>, chỉ chạy khi điều kiện <code>a_i &gt; m</code> đúng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>m = 1</code> ban đầu.</li>\n<li><code>a_2 = 6 &gt; 1</code> \\(\\to t = 1\\) (1 phép cộng).</li>\n<li><code>a_5 = 7 &gt; 6</code> \\(\\to t = 2\\) (2 phép cộng; <code>a_6 = 7</code> không lớn hơn 7).</li>\n<li><code>a_8 = 8 &gt; 7</code> \\(\\to t = 3\\) (3 phép cộng; <code>a_9 = 8</code> không lớn hơn 8).</li>\n<li>Tổng cộng <strong>3</strong> phép cộng. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm luôn số bằng nhau (<code>7 = 7</code>, <code>8 = 8</code>):</strong> Điều kiện là dấu <code>&gt;</code> (lớn hơn ngặt), không phải <code>≥</code>!</li>\n</ul>"
  },
  {
    "id": 282,
    "code": "[C10-ISO-01]",
    "codeNote": "Cùng khuôn với Câu 13, 38, 127, 154, 170, 187",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị 5 đỉnh (<em>Graph Isomorphism</em>).",
    "cheat": "Cả hai hình đều có <strong>5 đỉnh, 7 cạnh</strong>, dãy bậc <code>3, 3, 3, 3, 2</code> và cùng có 2 tam giác! Đỉnh bậc 2 (góc trên-phải hình 1) ứng với đỉnh tâm bậc 2 (hình 2), 4 đỉnh bậc 3 còn lại ghép thành chu trình 4 + 1 đường chéo giống hệt nhau \\(\\implies\\) <strong>Yes, they are isomorphic</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>isomorphic</span>? If not, what is the <span class='kw' data-k='3'>reason</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"160\" height=\"175\" viewBox=\"0 0 160 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <rect x=\"28\" y=\"20\" width=\"104\" height=\"88\"/>\n    <line x1=\"28\" y1=\"108\" x2=\"80\" y2=\"155\"/><line x1=\"132\" y1=\"108\" x2=\"80\" y2=\"155\"/>\n    <line x1=\"28\" y1=\"20\" x2=\"80\" y2=\"155\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"28\" cy=\"20\" r=\"3.2\"/><circle cx=\"132\" cy=\"20\" r=\"3.2\"/>\n    <circle cx=\"28\" cy=\"108\" r=\"3.2\"/><circle cx=\"132\" cy=\"108\" r=\"3.2\"/>\n    <circle cx=\"80\" cy=\"155\" r=\"3.2\"/>\n  </g>\n</svg>\n<svg width=\"160\" height=\"175\" viewBox=\"0 0 160 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <rect x=\"28\" y=\"25\" width=\"104\" height=\"120\"/>\n    <line x1=\"28\" y1=\"145\" x2=\"132\" y2=\"25\"/>\n    <path d=\"M 28 25 Q 45 75 68 88\"/>\n    <path d=\"M 68 88 Q 92 128 132 145\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"28\" cy=\"25\" r=\"3.2\"/><circle cx=\"132\" cy=\"25\" r=\"3.2\"/>\n    <circle cx=\"68\" cy=\"88\" r=\"3.2\"/>\n    <circle cx=\"28\" cy=\"145\" r=\"3.2\"/><circle cx=\"132\" cy=\"145\" r=\"3.2\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị</span> này có <span class='kw' data-k='2'>đẳng cấu</span> không? Nếu không, <span class='kw' data-k='3'>lý do</span> là gì?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "No, they are not isomorphic because they do not have the same number of triangles",
      "C": "Yes, they are isomorphic",
      "D": "No, they are not isomorphic because they do not have the same number of edges",
      "E": "No, they are not isomorphic because they do not have the same number of vertices of degree 2"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Không đẳng cấu vì không có cùng số tam giác",
      "C": "Có, chúng đẳng cấu",
      "D": "Không đẳng cấu vì không có cùng số cạnh",
      "E": "Không đẳng cấu vì không có cùng số đỉnh bậc 2"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu nếu có thể lập song ánh bảo toàn cạnh nối giữa các đỉnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả hai đồ thị đều có 5 đỉnh, <strong>7 cạnh</strong>, dãy bậc <code>3, 3, 3, 3, 2</code> và 2 tam giác.</li>\n<li>Ghép đỉnh bậc 2 của hình 1 (góc trên-phải) với đỉnh bậc 2 của hình 2 (đỉnh giữa), 4 đỉnh bậc 3 còn lại tạo thành chu trình 4 đỉnh kèm 1 đường chéo nối 2 đỉnh kề với đỉnh bậc 2 và đỉnh đối diện \\(\\implies\\) hoàn toàn đẳng cấu. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn hình khác nhau rồi tưởng không đẳng cấu:</strong> Trong hình 2, cạnh cong đi qua đỉnh tâm chỉ là 2 cạnh (tổng vẫn là 7 cạnh, không phải 8 cạnh).</li>\n</ul>"
  },
  {
    "id": 283,
    "code": "[C10-MAT-04]",
    "codeNote": "Cùng khuôn với Câu 210, 230, 233",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra tính hợp lệ của bảng danh sách kề (<em>Adjacency List</em>) biểu diễn đồ thị vô hướng.",
    "cheat": "Mẹo siêu nhanh không cần nhìn hết hình: trong đồ thị vô hướng, nếu <code>a</code> kề <code>d</code> thì <code>d</code> PHẢI kề <code>a</code> (đối xứng)! Soi cả 4 bảng:<br>— <strong>(i)</strong>: <code>f</code> có <code>e</code> nhưng <code>e</code> thiếu <code>f</code> (Loại)<br>— <strong>(ii)</strong>: <code>b</code> có <code>c</code> nhưng <code>c</code> thiếu <code>b</code> (Loại)<br>— <strong>(iii)</strong>: <code>b</code> có <code>c</code> nhưng <code>c</code> thiếu <code>b</code> (Loại)<br>— <strong>(iv)</strong>: <code>a</code> có <code>d</code> nhưng <code>d</code> thiếu <code>a</code> (Loại)<br>Cả 4 bảng đều vô lý \\(\\implies\\) <strong><code>None of the other choices is correct</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>(See picture)<br>The <span class='kw' data-k='1'>adjacency list</span> to <span class='kw' data-k='2'>represent</span> the given <span class='kw' data-k='3'>graph</span> is ____________</p>\n<div class=\"svg-wrap\" style=\"margin:8px 0;\">\n<svg width=\"260\" height=\"58\" viewBox=\"0 0 260 58\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\">\n  <line x1=\"0\" y1=\"8\" x2=\"260\" y2=\"8\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"0\" y1=\"13\" x2=\"260\" y2=\"13\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"42\" y1=\"13\" x2=\"20\" y2=\"30\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n  <line x1=\"92\" y1=\"13\" x2=\"20\" y2=\"30\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n  <line x1=\"20\" y1=\"30\" x2=\"220\" y2=\"34\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n  <line x1=\"226\" y1=\"13\" x2=\"220\" y2=\"34\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n  <circle cx=\"20\" cy=\"30\" r=\"3\" fill=\"#dc2626\"/>\n  <circle cx=\"220\" cy=\"34\" r=\"3\" fill=\"#dc2626\"/>\n  <text x=\"12\" y=\"50\" font-family=\"serif\" font-style=\"italic\" font-size=\"18\" fill=\"#111827\">e</text>\n  <text x=\"224\" y=\"52\" font-family=\"serif\" font-style=\"italic\" font-size=\"18\" fill=\"#111827\">d</text>\n</svg>\n</div>",
    "viQ": "<p>(Xem hình)<br><span class='kw' data-k='1'>Danh sách kề</span> để <span class='kw' data-k='2'>biểu diễn</span> <span class='kw' data-k='3'>đồ thị</span> đã cho là ____________</p>",
    "options": {
      "A": "<div>(iv)</div><div style=\"display:inline-flex;align-items:center;gap:10px;border:1px solid #cbd5e1;border-radius:6px;padding:8px 12px;margin-top:6px;background:#fff;\"><strong>(iv)</strong><table class=\"tt-table\" style=\"margin:0;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td><em>a</em></td><td><em>b, d</em></td></tr><tr><td><em>b</em></td><td><em>a, c</em></td></tr><tr><td><em>c</em></td><td><em>d, e, f</em></td></tr><tr><td><em>d</em></td><td><em>c, e</em></td></tr><tr><td><em>e</em></td><td><em>c, d</em></td></tr><tr><td><em>f</em></td><td><em>a, c</em></td></tr></tbody></table></div>",
      "B": "<div>(iii)</div><div style=\"display:inline-flex;align-items:center;gap:10px;border:1px solid #cbd5e1;border-radius:6px;padding:8px 12px;margin-top:6px;background:#fff;\"><strong>(iii)</strong><table class=\"tt-table\" style=\"margin:0;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td><em>a</em></td><td><em>b, f</em></td></tr><tr><td><em>b</em></td><td><em>a, c</em></td></tr><tr><td><em>c</em></td><td><em>d, e, f</em></td></tr><tr><td><em>d</em></td><td><em>c, e</em></td></tr><tr><td><em>e</em></td><td><em>c, d</em></td></tr><tr><td><em>f</em></td><td><em>a, c</em></td></tr></tbody></table></div>",
      "C": "None of the other choices is correct",
      "D": "<div>(ii)</div><div style=\"display:inline-flex;align-items:center;gap:10px;border:1px solid #cbd5e1;border-radius:6px;padding:8px 12px;margin-top:6px;background:#fff;\"><strong>(ii)</strong><table class=\"tt-table\" style=\"margin:0;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td><em>a</em></td><td><em>b, f</em></td></tr><tr><td><em>b</em></td><td><em>a, c</em></td></tr><tr><td><em>c</em></td><td><em>d, f</em></td></tr><tr><td><em>d</em></td><td><em>c, e</em></td></tr><tr><td><em>e</em></td><td><em>c, d</em></td></tr><tr><td><em>f</em></td><td><em>a, c</em></td></tr></tbody></table></div>",
      "E": "<div>(i)</div><div style=\"display:flex;flex-direction:column;gap:8px;margin-top:6px;\">\n<div><strong>(i)</strong><table class=\"tt-table\" style=\"margin-top:4px;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td>a</td><td>b, f</td></tr><tr><td>b</td><td>a, c</td></tr><tr><td>c</td><td>d, e, f</td></tr><tr><td>d</td><td>c, e</td></tr><tr><td>e</td><td>c, d</td></tr><tr><td>f</td><td>a, c, e</td></tr></tbody></table></div>\n<div><strong>(ii)</strong><table class=\"tt-table\" style=\"margin-top:4px;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td>a</td><td>b, f</td></tr><tr><td>b</td><td>a, c</td></tr><tr><td>c</td><td>d, f</td></tr><tr><td>d</td><td>c, e</td></tr><tr><td>e</td><td>c, d</td></tr><tr><td>f</td><td>a, c</td></tr></tbody></table></div>\n<div><strong>(iii)</strong><table class=\"tt-table\" style=\"margin-top:4px;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td>a</td><td>b, f</td></tr><tr><td>b</td><td>a, c</td></tr><tr><td>c</td><td>d, e, f</td></tr><tr><td>d</td><td>c, e</td></tr><tr><td>e</td><td>c, d</td></tr><tr><td>f</td><td>a, c</td></tr></tbody></table></div>\n<div><strong>(iv)</strong><table class=\"tt-table\" style=\"margin-top:4px;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td>a</td><td>b, d</td></tr><tr><td>b</td><td>a, c</td></tr><tr><td>c</td><td>d, e, f</td></tr><tr><td>d</td><td>c, e</td></tr><tr><td>e</td><td>c, d</td></tr><tr><td>f</td><td>a, c</td></tr></tbody></table></div>\n<div style=\"display:inline-flex;align-items:center;gap:10px;border:1px solid #cbd5e1;border-radius:6px;padding:8px 12px;background:#fff;width:fit-content;\"><strong>(i)</strong><table class=\"tt-table\" style=\"margin:0;\"><thead><tr><th>Vertex</th><th>Adjacent Vertices</th></tr></thead><tbody><tr><td><em>a</em></td><td><em>b, f</em></td></tr><tr><td><em>b</em></td><td><em>a, c</em></td></tr><tr><td><em>c</em></td><td><em>d, e, f</em></td></tr><tr><td><em>d</em></td><td><em>c, e</em></td></tr><tr><td><em>e</em></td><td><em>c, d</em></td></tr><tr><td><em>f</em></td><td><em>a, c, e</em></td></tr></tbody></table></div>\n</div>"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Tính chất đối xứng của danh sách kề đồ thị vô hướng:</strong> Đỉnh \\(u\\) nằm trong danh sách kề của \\(v\\) khi và chỉ khi đỉnh \\(v\\) cũng nằm trong danh sách kề của \\(u\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra đối xứng từng bảng:\n  <br>— <strong>(i):</strong> <code>f</code> liệt kê <code>e</code> nhưng <code>e</code> chỉ có <code>c, d</code> (thiếu <code>f</code>) \\(\\implies\\) sai.\n  <br>— <strong>(ii):</strong> <code>b</code> liệt kê <code>c</code> nhưng <code>c</code> chỉ có <code>d, f</code> (thiếu <code>b</code>) \\(\\implies\\) sai.\n  <br>— <strong>(iii):</strong> <code>b</code> liệt kê <code>c</code> nhưng <code>c</code> chỉ có <code>d, e, f</code> (thiếu <code>b</code>) \\(\\implies\\) sai.\n  <br>— <strong>(iv):</strong> <code>a</code> liệt kê <code>d</code> nhưng <code>d</code> chỉ có <code>c, e</code> (thiếu <code>a</code>) \\(\\implies\\) sai.</li>\n<li>Không có bảng nào hợp lệ \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không kiểm tra đối xứng hai chiều:</strong> Chỉ cần 1 cặp đỉnh không đối xứng là cả bảng danh sách kề đó bị loại ngay!</li>\n</ul>"
  },
  {
    "id": 284,
    "code": "[C11-MAR-04]",
    "codeNote": "Cùng khuôn với Câu 28, 63, 195",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số lá của cây 6-phân đầy đủ có 66 cạnh.",
    "cheat": "66 cạnh \\(\\implies n = 66 + 1 = \\mathbf{67}\\) đỉnh. Cây 6-phân đầy đủ: \\(67 = 6i + 1 \\implies i = 11\\) đỉnh trong. Số lá = \\(67 - 11 = \\mathbf{56}\\)! Bấm Casio: <kbd class=\"casio-key\">67</kbd> <kbd class=\"casio-key\">-</kbd> <kbd class=\"casio-key\">66</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">6</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>56</code></strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>leaves</span> does a <span class='kw' data-k='2'>full 6-ary tree</span> with <span class='kw' data-k='3'>66 edges</span> have?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây 6-phân đầy đủ</span> có <span class='kw' data-k='3'>66 cạnh</span> thì có bao nhiêu <span class='kw' data-k='1'>lá</span>?</p>",
    "options": {
      "A": "56",
      "B": "66",
      "C": "76",
      "D": "50",
      "E": "60"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây có \\(e\\) cạnh luôn có \\(n = e + 1\\) đỉnh.</li>\n<li>Cây \\(m\\)-phân đầy đủ có \\(n = m \\cdot i + 1\\), suy ra số đỉnh trong \\(i = e / m\\), và số lá \\(l = n - i\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số đỉnh \\(n = 66 + 1 = 67\\).</li>\n<li>Số đỉnh trong \\(i = 66 / 6 = 11\\).</li>\n<li>Số lá \\(l = 67 - 11 = \\mathbf{56}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm 66 là số đỉnh (thay vì số cạnh):</strong> Đề cho <em>66 edges</em> nên phải cộng 1 thành 67 đỉnh trước!</li>\n</ul>"
  },
  {
    "id": 285,
    "code": "[C4-GCD-02]",
    "codeNote": "Cùng khuôn với Câu 222",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Tính \\(\\gcd(a, b)\\) từ phân tích thừa số nguyên tố.",
    "cheat": "ƯCLN lấy <strong>mũ nhỏ nhất (min)</strong> của các thừa số chung: \\(3^2 \\cdot 5^3 = 9 \\times 125 = \\mathbf{1125}\\)! Bấm Casio: <kbd class=\"casio-key\">3</kbd><kbd class=\"casio-key\">x²</kbd><kbd class=\"casio-key\">×</kbd><kbd class=\"casio-key\">5</kbd><kbd class=\"casio-key\">x³</kbd><kbd class=\"casio-key\">=</kbd> ra <strong><code>1125</code></strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>greatest common divisor</span> of \\(a = 2^3 \\cdot 3^2 \\cdot 5^7,\\; b = 3^4 \\cdot 5^3 \\cdot 7^2\\)?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Ước chung lớn nhất</span> của \\(a = 2^3 \\cdot 3^2 \\cdot 5^7\\) và \\(b = 3^4 \\cdot 5^3 \\cdot 7^2\\) là bao nhiêu?</p>",
    "options": {
      "A": "375",
      "B": "None of the other choices is true",
      "C": "1125",
      "D": "2250",
      "E": "225"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(a, b)\\) lấy tích các thừa số nguyên tố <strong>chung</strong> với số mũ <strong>nhỏ nhất</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(a, b) = 2^0 \\cdot 3^{\\min(2,4)} \\cdot 5^{\\min(7,3)} \\cdot 7^0 = 3^2 \\cdot 5^3 = 9 \\times 125 = \\mathbf{1125}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy nhầm thừa số <code>2</code> (chọn nhầm D: 2250):</strong> Số \\(b\\) không có thừa số 2 (tức \\(2^0\\)) nên 2 không xuất hiện trong ƯCLN!</li>\n</ul>"
  },
  {
    "id": 286,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 36, 91, 144, 201, 239",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức \\((x + x * y) + (x / y)\\) sang dạng tiền tố (<em>Prefix</em>).",
    "cheat": "Nhánh trái <code>x + x * y</code> \\(\\to\\) <code>+ x * x y</code>; nhánh phải <code>x / y</code> \\(\\to\\) <code>/ x y</code>. Ghép dấu <code>+</code> ngoài cùng ra đầu: <strong><code>+ + x * x y / x y</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>prefix notation</span> of the <span class='kw' data-k='2'>expression</span> \\((x + x * y) + (x / y)\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>ký pháp tiền tố</span> của <span class='kw' data-k='2'>biểu thức</span> \\((x + x * y) + (x / y)\\)</p>",
    "options": {
      "A": "+ + x * x y / x y",
      "B": "+ x / + * x y x y",
      "C": "x x y * x + y / +",
      "D": "None of the other choices is correct",
      "E": "x x y * + x y / +"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đưa toán tử lên trước hai toán hạng theo thứ tự ưu tiên: <code>*, /</code> trước, <code>+</code> sau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>x * y</code> \\(\\to\\) <code>* x y</code> \\(\\implies (x + x * y)\\) \\(\\to\\) <code>+ x * x y</code>.</li>\n<li><code>(x / y)</code> \\(\\to\\) <code>/ x y</code>.</li>\n<li>Cộng hai vế: <code>+ + x * x y / x y</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý lỗi hiển thị đề gốc:</strong> Trên web đề thi gốc, dấu <code>+</code> đầu tiên bị lỗi font hiển thị thành dấu chấm <code>•</code> (<code>• + x * x y / x y</code>), đáp án đúng chuẩn vẫn là <strong>A</strong>!</li>\n</ul>"
  },
  {
    "id": 287,
    "code": "[C11-EXP-04]",
    "codeNote": "Cùng khuôn với Câu 24, 27, 47, 141, 201, 239, 286",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức tiền tố (<em>Prefix</em>) ngược lại thành biểu thức đại số.",
    "cheat": "Đọc từ phải sang trái: <code>↑ - x y 2</code> = <code>(x - y)²</code>; tiếp <code>* 3 + x y</code> = <code>3(x + y)</code>; cộng 2 cụm lại = <strong><code>3(x + y) + (x - y)²</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>algebraic expression</span> whose <span class='kw' data-k='2'>prefix notation</span> is given as: <code>+ * 3 + x y ↑ - x y 2</code></p><p>(i) \\((3x + y) + (x - y)^2\\)<br>(ii) \\(3((x + y) + (x - y)^2)\\)<br>(iii) \\(3(x + y) + (x - y)^2\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu thức đại số</span> có <span class='kw' data-k='2'>ký pháp tiền tố</span> là: <code>+ * 3 + x y ↑ - x y 2</code></p><p>(i) \\((3x + y) + (x - y)^2\\)<br>(ii) \\(3((x + y) + (x - y)^2)\\)<br>(iii) \\(3(x + y) + (x - y)^2\\)</p>",
    "options": {
      "A": "(iii)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đọc từ phải sang trái, mỗi toán tử ghép với 2 biểu thức đứng ngay sau nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>- x y</code> = \\((x - y)\\) \\(\\implies\\) <code>↑ - x y 2</code> = \\((x - y)^2\\).</li>\n<li><code>+ x y</code> = \\((x + y)\\) \\(\\implies\\) <code>* 3 + x y</code> = \\(3(x + y)\\).</li>\n<li><code>+</code> ngoài cùng ghép lại: \\(3(x + y) + (x - y)^2\\) (mục <strong>(iii)</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang (i) hoặc (ii):</strong> Số <code>3</code> nhân với cả tổng <code>+ x y</code> nên phải có ngoặc <code>3(x + y)</code>, và phép nhân kết thúc trước dấu <code>+</code> ngoài cùng nên không trùm sang <code>(x - y)²</code>!</li>\n</ul>"
  },
  {
    "id": 288,
    "code": "[C11-PRI-01]",
    "codeNote": "Cùng khuôn với Câu 114, 158, 279",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cạnh thứ 3 được thêm vào cây khung nhỏ nhất theo thuật toán Prim.",
    "cheat": "Prim khởi đầu từ cạnh nhỏ nhất: <strong>1. <code>ce (1)</code></strong> \\(\\to\\) <strong>2. <code>ch (3)</code></strong> \\(\\to\\) từ cụm <code>{c, e, h}</code> thấy cạnh <strong><code>hf (4)</code></strong> nhỏ nhất \\(\\implies\\) <strong>3. <code>hf</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>third edge</span> added into the <span class='kw' data-k='2'>minimum spanning tree</span> in the following undirected weighted graph by using <span class='kw' data-k='3'>Prim's algorithm</span>? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"350\" height=\"175\" viewBox=\"0 0 350 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <rect x=\"40\" y=\"35\" width=\"75\" height=\"100\"/>\n    <line x1=\"40\" y1=\"135\" x2=\"115\" y2=\"35\"/>\n    <line x1=\"115\" y1=\"135\" x2=\"195\" y2=\"35\"/>\n    <line x1=\"115\" y1=\"135\" x2=\"275\" y2=\"135\"/>\n    <rect x=\"195\" y=\"35\" width=\"80\" height=\"100\"/>\n    <line x1=\"195\" y1=\"35\" x2=\"275\" y2=\"135\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"40\" cy=\"35\" r=\"3.5\"/><circle cx=\"115\" cy=\"35\" r=\"3.5\"/>\n    <circle cx=\"40\" cy=\"135\" r=\"3.5\"/><circle cx=\"115\" cy=\"135\" r=\"3.5\"/>\n    <circle cx=\"195\" cy=\"35\" r=\"3.5\"/><circle cx=\"195\" cy=\"135\" r=\"3.5\"/>\n    <circle cx=\"275\" cy=\"35\" r=\"3.5\"/><circle cx=\"275\" cy=\"135\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"26\" y=\"28\">a</text><text x=\"116\" y=\"26\">b</text><text x=\"195\" y=\"24\">h</text><text x=\"282\" y=\"34\">g</text>\n    <text x=\"26\" y=\"154\">d</text><text x=\"110\" y=\"154\">c</text><text x=\"191\" y=\"154\">e</text><text x=\"275\" y=\"154\">f</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"74\" y=\"26\">6</text><text x=\"25\" y=\"88\">2</text><text x=\"64\" y=\"88\">9</text>\n    <text x=\"100\" y=\"88\">12</text><text x=\"74\" y=\"128\">5</text><text x=\"148\" y=\"84\">3</text>\n    <text x=\"155\" y=\"128\">1</text><text x=\"182\" y=\"88\">8</text><text x=\"235\" y=\"26\">10</text>\n    <text x=\"242\" y=\"84\">4</text><text x=\"282\" y=\"88\">7</text><text x=\"232\" y=\"128\">11</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Cạnh thứ ba</span> được thêm vào <span class='kw' data-k='2'>cây khung nhỏ nhất</span> bằng <span class='kw' data-k='3'>thuật toán Prim</span> là cạnh nào?</p>",
    "options": {
      "A": "cd",
      "B": "ch",
      "C": "hf",
      "D": "ad",
      "E": "ab"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Prim luôn chọn cạnh nhỏ nhất nối 1 đỉnh trong cây hiện tại với 1 đỉnh ngoài cây.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>Cạnh 1:</strong> <code>ce</code> (trọng số 1). Cây: <code>{c, e}</code>.</li>\n<li><strong>Cạnh 2:</strong> <code>ch</code> (trọng số 3, nhỏ nhất nối ra từ <code>{c, e}</code>). Cây: <code>{c, e, h}</code>.</li>\n<li><strong>Cạnh 3:</strong> Các cạnh nối ra từ <code>{c, e, h}</code> có <code>hf(4), cd(5), gh(10), ef(11), bc(12)</code> \\(\\implies\\) chọn <strong><code>hf</code></strong> (4). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm Kruskal với Prim (chọn nhầm D: <code>ad(2)</code>):</strong> Trong Kruskal thì <code>ad(2)</code> là cạnh thứ 2, nhưng Prim phải đi liên thông từ cụm <code>{c,e}</code> nên chưa chạm tới <code>ad</code>!</li>\n</ul>"
  },
  {
    "id": 289,
    "code": "[C11-DFS-02]",
    "codeNote": "Cùng khuôn với Câu 261",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung DFS xuất phát từ đỉnh \\(A\\) theo thứ tự bảng chữ cái.",
    "cheat": "Đi sâu theo chữ cái từ <code>A</code>: <code>A → B</code> (<code>B &lt; C</code>) \\(\\to\\) <code>B → D</code> (<code>D &lt; E</code>) \\(\\to\\) <code>D → E</code> (<code>E &lt; Z</code>) \\(\\to\\) <code>E → C</code> (<code>C &lt; Z</code>), quay lui về <code>E</code> đi nốt <code>E → Z</code>! Khớp đúng hình <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Using <span class='kw' data-k='1'>depth-first search</span> to produce a <span class='kw' data-k='2'>spanning tree</span> for the given simple graph, and assume that the vertices are ordered <span class='kw' data-k='3'>alphabetically</span>. Choose the vertex <code>A</code> as the root of this spanning tree. What is the spanning tree that we obtain?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"140\" viewBox=\"0 0 240 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"70\" x2=\"75\" y2=\"25\"/><line x1=\"25\" y1=\"70\" x2=\"75\" y2=\"115\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"155\" y2=\"25\"/><line x1=\"75\" y1=\"25\" x2=\"155\" y2=\"115\"/>\n    <line x1=\"75\" y1=\"115\" x2=\"155\" y2=\"115\"/><line x1=\"155\" y1=\"25\" x2=\"155\" y2=\"115\"/>\n    <line x1=\"155\" y1=\"25\" x2=\"205\" y2=\"70\"/><line x1=\"155\" y1=\"115\" x2=\"205\" y2=\"70\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"70\" r=\"4\"/><circle cx=\"75\" cy=\"25\" r=\"4\"/><circle cx=\"75\" cy=\"115\" r=\"4\"/>\n    <circle cx=\"155\" cy=\"25\" r=\"4\"/><circle cx=\"155\" cy=\"115\" r=\"4\"/><circle cx=\"205\" cy=\"70\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"12\" y=\"74\">A</text><text x=\"72\" y=\"16\">B</text><text x=\"72\" y=\"132\">C</text>\n    <text x=\"152\" y=\"16\">D</text><text x=\"152\" y=\"132\">E</text><text x=\"212\" y=\"74\">Z</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>tìm kiếm theo chiều sâu (DFS)</span> để tạo <span class='kw' data-k='2'>cây khung</span> gốc <code>A</code> theo <span class='kw' data-k='3'>thứ tự bảng chữ cái</span>. Ta thu được cây khung nào?</p>",
    "options": {
      "A": "<div>(i)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><text x=\"12\" y=\"22\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(i)</text><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"25\"/><line x1=\"75\" y1=\"25\" x2=\"150\" y2=\"25\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"75\" y1=\"108\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"108\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>",
      "B": "<div>(ii)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><text x=\"196\" y=\"22\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(ii)</text><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"25\"/><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"25\" x2=\"150\" y2=\"25\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>",
      "C": "<div>(iii)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><text x=\"12\" y=\"116\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(iii)</text><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"25\"/><line x1=\"75\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"75\" y1=\"108\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"108\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>",
      "D": "<div>(iv)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><text x=\"196\" y=\"116\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(iv)</text><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"25\"/><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"25\" x2=\"150\" y2=\"25\"/><line x1=\"75\" y1=\"108\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở mỗi đỉnh đang đứng, DFS luôn chọn đỉnh kề chưa thăm có chữ cái nhỏ nhất để đi tiếp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>A</code> \\(\\to\\) <code>B</code> (vì <code>B &lt; C</code>).</li>\n<li><code>B</code> \\(\\to\\) <code>D</code> (vì <code>D &lt; E</code>).</li>\n<li><code>D</code> \\(\\to\\) <code>E</code> (vì <code>E &lt; Z</code>).</li>\n<li><code>E</code> \\(\\to\\) <code>C</code> (vì <code>C &lt; Z</code>); từ <code>C</code> hết đường nên lùi về <code>E</code> \\(\\to\\) <code>Z</code>.</li>\n<li>Các cạnh thu được: <code>A-B, B-D, D-E, E-C, E-Z</code> (hình <strong>(i)</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không lùi từ <code>C</code> về <code>E</code> mà nối <code>A-C</code>:</strong> Khi đi từ <code>E</code> sang <code>C</code>, cạnh <code>A-C</code> nối tới <code>A</code> đã thăm nên bị bỏ qua!</li>\n</ul>"
  },
  {
    "id": 290,
    "code": "[C11-PRI-01]",
    "codeNote": "Cùng khuôn với Câu 114, 158, 288",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm danh sách cạnh cây khung nhỏ nhất bằng thuật toán Prim.",
    "cheat": "Prim từ cạnh nhỏ nhất <code>CE(1)</code>: 1. <strong><code>CE(1)</code></strong> \\(\\to\\) 2. <strong><code>BC(2)</code></strong> \\(\\to\\) 3. <strong><code>AB(2)</code></strong> \\(\\to\\) 4. <strong><code>EZ(3)</code></strong> (rẻ hơn <code>BD=4</code>!) \\(\\to\\) 5. <strong><code>DZ(2)</code></strong> \\(\\implies\\) <code>CE, BC, AB, EZ, DZ</code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Using <span class='kw' data-k='1'>Prim's algorithm</span> to find a <span class='kw' data-k='2'>minimal spanning tree</span>. What is the <span class='kw' data-k='3'>list of edges chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"340\" height=\"190\" viewBox=\"0 0 340 190\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"35\"/><line x1=\"45\" y1=\"95\" x2=\"105\" y2=\"155\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"155\"/><line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"35\"/>\n    <line x1=\"105\" y1=\"35\" x2=\"215\" y2=\"155\"/><line x1=\"105\" y1=\"155\" x2=\"215\" y2=\"155\"/>\n    <line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"155\"/><line x1=\"215\" y1=\"35\" x2=\"285\" y2=\"95\"/>\n    <line x1=\"215\" y1=\"155\" x2=\"285\" y2=\"95\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <circle cx=\"45\" cy=\"95\" r=\"7\"/><circle cx=\"105\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"105\" cy=\"155\" r=\"7\"/><circle cx=\"215\" cy=\"35\" r=\"7\"/>\n    <circle cx=\"215\" cy=\"155\" r=\"7\"/><circle cx=\"285\" cy=\"95\" r=\"7\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"100\">A</text><text x=\"95\" y=\"22\">B</text><text x=\"95\" y=\"176\">C</text>\n    <text x=\"212\" y=\"22\">D</text><text x=\"214\" y=\"176\">E</text><text x=\"296\" y=\"100\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#b91c1c\">\n    <text x=\"64\" y=\"58\">2</text><text x=\"64\" y=\"138\">6</text><text x=\"90\" y=\"98\">2</text>\n    <text x=\"158\" y=\"28\">4</text><text x=\"148\" y=\"106\">3</text><text x=\"158\" y=\"172\">1</text>\n    <text x=\"200\" y=\"98\">4</text><text x=\"255\" y=\"58\">2</text><text x=\"255\" y=\"138\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm <span class='kw' data-k='2'>cây khung nhỏ nhất</span>. <span class='kw' data-k='3'>Danh sách các cạnh được chọn</span> là gì?</p>",
    "options": {
      "A": "CE, BC, AB, EZ, DZ",
      "B": "AB, BC, CE, BD, DZ",
      "C": "CE, BC, AB, BD, DZ",
      "D": "CE, BC, AB, DZ, EZ",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>So với Câu 158, trọng số của <code>BD = 4</code> và <code>EZ = 3</code> nên bước 4 sẽ đổi hướng đi qua <code>EZ</code> trước!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. <code>CE(1)</code> \\(\\to\\) 2. <code>BC(2)</code> \\(\\to\\) 3. <code>AB(2)</code>.</li>\n<li>4. Từ <code>{A,B,C,E}</code> có <code>EZ(3) &lt; BD(4), DE(4)</code> \\(\\implies\\) chọn <strong><code>EZ</code></strong>.</li>\n<li>5. Từ <code>Z</code> mở khóa được <strong><code>DZ(2)</code></strong>.</li>\n<li>Thứ tự: <code>CE, BC, AB, EZ, DZ</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy học thuộc đáp án Câu 158 (chọn nhầm C):</strong> Nhìn kỹ trọng số trên hình: <code>BD = 4</code> còn <code>EZ = 3</code>!</li>\n</ul>"
  },
  {
    "id": 291,
    "code": "[C1-TRA-02]",
    "codeNote": "Cùng khuôn với Câu 202",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Dịch câu có từ nối \"but\" sang biểu thức logic.",
    "cheat": "<code>\"You got a speeding ticket\"</code> = <code>q</code>; <code>\"but\"</code> = <code>∧</code>; <code>\"did not drive &gt; 60km/h\"</code> = <code>¬p</code> \\(\\implies\\) <strong><code>q ∧ ¬p</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>propositions</span>:<br>\\(p =\\) \"You drive at more than 60km/h\"<br>\\(q =\\) \"You get a speeding ticket\"<br><span class='kw' data-k='2'>Express</span> the sentence into a <span class='kw' data-k='3'>logical expression</span>:<br><em>\"You got a speeding ticket but you did not drive at more than 60km/h\"</em></p><p>(i) \\(q \\land \\neg p\\) &nbsp; (ii) \\(q \\to \\neg p\\) &nbsp; (iii) \\(p \\land \\neg q\\) &nbsp; (iv) \\(\\neg q \\land \\neg p\\)</p>",
    "viQ": "<p>Cho các <span class='kw' data-k='1'>mệnh đề</span> \\(p, q\\). <span class='kw' data-k='2'>Biểu diễn</span> câu trên thành <span class='kw' data-k='3'>biểu thức logic</span>: <em>\"Bạn bị phạt quá tốc độ nhưng bạn không chạy quá 60km/h\"</em>.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ nối <em>but</em> trong logic mệnh đề tương đương phép hội <strong>\\(\\land\\)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\"got a speeding ticket\" = \\(q\\); \"did not drive &gt; 60km/h\" = \\(\\neg p\\) \\(\\implies q \\land \\neg p\\) (mục <strong>(i)</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo nhầm <code>p</code> và <code>q</code> (chọn nhầm C):</strong> Đọc kỹ vế nào phủ định!</li>\n</ul>"
  },
  {
    "id": 292,
    "code": "[C11-DFS-02]",
    "codeNote": "Cùng khuôn với Câu 289",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung DFS gốc \\(A\\) trên đồ thị khuyết cạnh \\(B-D\\).",
    "cheat": "Từ <code>A</code> chỉ có 1 đường xuống <code>C</code>: <code>A → C → B</code> (<code>B &lt; E</code>) \\(\\to\\) <code>B → E → D</code> (<code>D &lt; Z</code>) \\(\\to\\) <code>D → Z</code>! Cây thu được gồm các cạnh <code>A-C, B-C, B-E, D-E, D-Z</code> (hình ở lựa chọn <strong>A</strong>)!",
    "q": "<p>Using <span class='kw' data-k='1'>depth-first search</span> to produce a <span class='kw' data-k='2'>spanning tree</span> for the given simple graph, and assume that the vertices are ordered <span class='kw' data-k='3'>alphabetically</span>. Choose the vertex <code>A</code> as the root of this spanning tree. What is the spanning tree that we obtain?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"140\" viewBox=\"0 0 240 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"70\" x2=\"75\" y2=\"115\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"115\"/><line x1=\"75\" y1=\"25\" x2=\"155\" y2=\"115\"/>\n    <line x1=\"75\" y1=\"115\" x2=\"155\" y2=\"115\"/><line x1=\"155\" y1=\"25\" x2=\"155\" y2=\"115\"/>\n    <line x1=\"155\" y1=\"25\" x2=\"205\" y2=\"70\"/><line x1=\"155\" y1=\"115\" x2=\"205\" y2=\"70\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"70\" r=\"4\"/><circle cx=\"75\" cy=\"25\" r=\"4\"/><circle cx=\"75\" cy=\"115\" r=\"4\"/>\n    <circle cx=\"155\" cy=\"25\" r=\"4\"/><circle cx=\"155\" cy=\"115\" r=\"4\"/><circle cx=\"205\" cy=\"70\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"12\" y=\"74\">A</text><text x=\"72\" y=\"16\">B</text><text x=\"72\" y=\"132\">C</text>\n    <text x=\"152\" y=\"16\">D</text><text x=\"152\" y=\"132\">E</text><text x=\"212\" y=\"74\">Z</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>tìm kiếm theo chiều sâu (DFS)</span> tạo <span class='kw' data-k='2'>cây khung</span> gốc <code>A</code> theo <span class='kw' data-k='3'>thứ tự bảng chữ cái</span>. Ta thu được cây khung nào?</p>",
    "options": {
      "A": "<div>(i)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><text x=\"12\" y=\"22\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(ii)</text><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>",
      "B": "(iv)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "<div>(ii)</div><div style=\"margin-top:6px;\"><svg width=\"230\" height=\"130\" viewBox=\"0 0 230 130\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\"><g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\"><line x1=\"30\" y1=\"65\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"108\"/><line x1=\"75\" y1=\"108\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"108\"/><line x1=\"150\" y1=\"108\" x2=\"198\" y2=\"65\"/></g><g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"><circle cx=\"30\" cy=\"65\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"108\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"108\" r=\"3.5\"/><circle cx=\"198\" cy=\"65\" r=\"3.5\"/></g><g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\"><text x=\"17\" y=\"69\">A</text><text x=\"71\" y=\"16\">B</text><text x=\"61\" y=\"112\">C</text><text x=\"146\" y=\"16\">D</text><text x=\"155\" y=\"118\">E</text><text x=\"204\" y=\"69\">Z</text></g></svg></div>"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị không có cạnh <code>A-B</code> và <code>B-D</code>; từ <code>A</code> bắt buộc đi xuống <code>C</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>A → C</code> (nhánh duy nhất từ <code>A</code>).</li>\n<li><code>C → B</code> (vì <code>B &lt; E</code>).</li>\n<li><code>B → E</code> (nhánh duy nhất chưa thăm từ <code>B</code>).</li>\n<li><code>E → D</code> (vì <code>D &lt; Z</code>).</li>\n<li><code>D → Z</code>.</li>\n<li>Cây khung là đường gấp khúc <code>A - C - B - E - D - Z</code> (ảnh đặt trong lựa chọn <strong>A</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý lỗi ảnh trên web gốc:</strong> Trên fuoverflow, nút A ghi nhãn chữ <code>(i)</code> nhưng ảnh bên trong nó lại in tiêu đề góc <code>(ii)</code> chính là đường zig-zag đúng <code>A-C-B-E-D-Z</code>! Chọn theo hình đúng là <strong>A</strong>.</li>\n</ul>"
  },
  {
    "id": 293,
    "code": "[C11-EXP-01]",
    "codeNote": "Cùng khuôn với Câu 24, 27, 47, 141, 147, 267",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố: `* + 2 + 2 ↑ 2 + 2 2 2`.",
    "cheat": "Đọc từ phải sang trái: <code>+ 2 2 = 4</code> \\(\\to\\) <code>↑ 2 4 = 16</code> \\(\\to\\) <code>+ 2 16 = 18</code> \\(\\to\\) <code>+ 2 18 = 20</code> \\(\\to\\) <code>* 20 2 = 40</code>! Bấm Casio: <kbd class=\"casio-key\">(</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">+</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">+</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">x^■</kbd><kbd class=\"casio-key\">4</kbd><kbd class=\"casio-key\">)</kbd><kbd class=\"casio-key\">×</kbd><kbd class=\"casio-key\">2</kbd><kbd class=\"casio-key\">=</kbd> ra <strong><code>40</code></strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>prefix expression</span>: <code>* + 2 + 2 ↑ 2 + 2 2 2</code></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span>: <code>* + 2 + 2 ↑ 2 + 2 2 2</code></p>",
    "options": {
      "A": "40",
      "B": "36",
      "C": "22",
      "D": "20",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biểu thức trung tố tương ứng: \\((2 + (2 + 2^{2+2})) \\times 2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>+ 2 2</code> \\(= 4\\) \\(\\to\\) <code>↑ 2 4</code> \\(= 2^4 = 16\\).</li>\n<li><code>+ 2 16</code> \\(= 18\\) \\(\\to\\) <code>+ 2 18</code> \\(= 20\\).</li>\n<li><code>* 20 2</code> \\(= 20 \\times 2 = \\mathbf{40}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên số <code>2</code> cuối cùng của phép nhân (chọn nhầm D: 20):</strong> Toán tử <code>*</code> đứng đầu tiên nên nhân với số <code>2</code> ngoài cùng bên phải!</li>\n</ul>"
  },
  {
    "id": 294,
    "code": "[C10-ISO-01]",
    "codeNote": "Cùng khuôn với Câu 13, 38, 127, 154, 170, 187, 282",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị 6 đỉnh qua tính chất đỉnh bậc 2 kề đỉnh bậc 4.",
    "cheat": "Cả 2 hình đều có <strong>2 đỉnh bậc 4</strong>, <strong>2 đỉnh bậc 3</strong> và <strong>2 đỉnh bậc 2</strong>! Soi 2 đỉnh bậc 2 ở hai đầu trái/phải:<br>• Hình trái: cả 2 đỉnh bậc 2 đều kề với ít nhất 1 đỉnh bậc 4.<br>• Hình phải: đỉnh bậc 2 bên trái chỉ kề 2 đỉnh bậc 3, không kề đỉnh bậc 4 nào \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>graphs</span> <span class='kw' data-k='2'>isomorphic</span>? If not, what is the <span class='kw' data-k='3'>reason</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"190\" height=\"140\" viewBox=\"0 0 190 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <polygon points=\"18,70 62,20 128,20 172,70 128,120 62,120\"/>\n    <line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"120\"/>\n    <line x1=\"62\" y1=\"20\" x2=\"128\" y2=\"120\"/>\n    <line x1=\"128\" y1=\"20\" x2=\"128\" y2=\"120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"18\" cy=\"70\" r=\"3.2\"/><circle cx=\"62\" cy=\"20\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"128\" cy=\"20\" r=\"3.2\"/>\n    <circle cx=\"172\" cy=\"70\" r=\"3.2\"/><circle cx=\"128\" cy=\"120\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"62\" cy=\"120\" r=\"3.2\"/>\n  </g>\n</svg>\n<svg width=\"190\" height=\"140\" viewBox=\"0 0 190 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#1e293b\" stroke-width=\"1.6\" fill=\"none\">\n    <polygon points=\"18,70 62,20 128,20 172,70 128,120 62,120\"/>\n    <line x1=\"62\" y1=\"20\" x2=\"128\" y2=\"120\"/>\n    <line x1=\"128\" y1=\"20\" x2=\"62\" y2=\"120\"/>\n    <line x1=\"128\" y1=\"20\" x2=\"128\" y2=\"120\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"18\" cy=\"70\" r=\"3.2\"/><circle cx=\"62\" cy=\"20\" r=\"3.2\"/><circle cx=\"128\" cy=\"20\" r=\"3.5\" fill=\"#dc2626\"/>\n    <circle cx=\"172\" cy=\"70\" r=\"3.2\"/><circle cx=\"128\" cy=\"120\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"62\" cy=\"120\" r=\"3.2\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị</span> này có <span class='kw' data-k='2'>đẳng cấu</span> không? Nếu không, <span class='kw' data-k='3'>lý do</span> là gì?</p>",
    "options": {
      "A": "Yes, they are isomorphic",
      "B": "No, they are not isomorphic because in the graph on the left, each vertex of degree 2 is adjacent to a vertex of degree 4, and the graph on the right does not have that property",
      "C": "None of the other choices is correct",
      "D": "No, they are not isomorphic because they do not have the same number of vertices of degree 3",
      "E": "No, they are not isomorphic because they do not have the same number of degree 4"
    },
    "viOptions": {
      "A": "Có, chúng đẳng cấu",
      "B": "Không đẳng cấu vì ở đồ thị trái, mỗi đỉnh bậc 2 đều kề với đỉnh bậc 4, còn đồ thị phải không có tính chất đó",
      "C": "Không có lựa chọn nào đúng",
      "D": "Không đẳng cấu vì không có cùng số đỉnh bậc 3",
      "E": "Không đẳng cấu vì không có cùng số đỉnh bậc 4"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu phải bảo toàn không chỉ dãy bậc đỉnh mà còn cả <strong>mối liên hệ kề nhau</strong> giữa các đỉnh có bậc tương ứng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả hai đồ thị đều có cùng dãy bậc <code>4, 4, 3, 3, 2, 2</code> (mỗi đồ thị có <strong>2 đỉnh bậc 4</strong>).</li>\n<li>Ở <strong>đồ thị trái</strong>: cả hai đỉnh bậc 2 (ngoài cùng trái và phải) đều kề với một đỉnh bậc 4 (trên-trái hoặc dưới-phải).</li>\n<li>Ở <strong>đồ thị phải</strong>: đỉnh bậc 2 bên trái chỉ kề hai đỉnh bậc 3, không kề đỉnh bậc 4 nào.</li>\n<li>Do đó không đẳng cấu. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm thiếu đỉnh bậc 4 rồi chọn E:</strong> Hình trái có 2 đỉnh bậc 4 (góc trên-trái và góc dưới-phải), bằng đúng với hình phải!</li>\n</ul>"
  },
  {
    "id": 295,
    "code": "[C10-EUL-01]",
    "codeNote": "Cùng khuôn với Câu 54, 117, 153, 207, 255",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định đồ thị nào không có chu trình Euler (\\(W_4, Q_4, C_4, K_5\\)).",
    "cheat": "Chu trình Euler đòi hỏi <strong>mọi đỉnh bậc chẵn</strong>! Nhìn nhanh:<br>— <code>W_4</code>: 4 đỉnh vành ngoài bậc <strong>3 (lẻ!)</strong> \\(\\implies\\) Tạch Euler!<br>— <code>Q_4</code> (bậc 4), <code>C_4</code> (bậc 2), <code>K_5</code> (bậc 4): toàn chẵn.<br>Chốt <strong><code>(i)</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>graph</span> has <span class='kw' data-k='2'>NO Euler circuits</span>?</p><p>(i) \\(W_4\\) &nbsp; (ii) \\(Q_4\\) &nbsp; (iii) \\(C_4\\) &nbsp; (iv) \\(K_5\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Đồ thị</span> nào <span class='kw' data-k='2'>KHÔNG có chu trình Euler</span>?</p><p>(i) \\(W_4\\) &nbsp; (ii) \\(Q_4\\) &nbsp; (iii) \\(C_4\\) &nbsp; (iv) \\(K_5\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(ii)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có chu trình Euler khi và chỉ khi <strong>mọi đỉnh đều có bậc chẵn</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) \\(W_4\\):</strong> Có 4 đỉnh ở vành ngoài mỗi đỉnh bậc <strong>3 (lẻ)</strong> \\(\\implies\\) không có chu trình Euler!</li>\n<li><strong>(ii) \\(Q_4\\):</strong> bậc 4; <strong>(iii) \\(C_4\\):</strong> bậc 2; <strong>(iv) \\(K_5\\):</strong> bậc 4 (đều chẵn). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(W_4\\) với \\(W_5\\):</strong> Bất kỳ đồ thị bánh xe \\(W_n\\) nào (\\(n \\ge 3\\)) thì các đỉnh vành ngoài LUÔN có bậc 3 (lẻ) nên \\(W_n\\) không bao giờ có chu trình Euler!</li>\n</ul>"
  },
  {
    "id": 296,
    "code": "[C10-DEG-02]",
    "codeNote": "Cùng khuôn với Câu 19, 108, 177, 237",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số đỉnh của đồ thị 3-chính quy có 30 cạnh.",
    "cheat": "Định lý Bắt tay: \\(3 \\cdot n = 2 \\times 30 = 60 \\implies n = 60 / 3 = \\mathbf{20}\\) đỉnh! Bấm Casio: <kbd class=\"casio-key\">2</kbd> <kbd class=\"casio-key\">×</kbd> <kbd class=\"casio-key\">30</kbd> <kbd class=\"casio-key\">÷</kbd> <kbd class=\"casio-key\">3</kbd> <kbd class=\"casio-key\">=</kbd> ra <strong><code>20</code></strong>!",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>simple graph</span> whose vertices all have <span class='kw' data-k='2'>degree 3</span>. If \\(G\\) has <span class='kw' data-k='3'>30 edges</span>, how many <span class='kw' data-k='4'>vertices</span> does \\(G\\) have?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>đơn đồ thị</span> \\(G\\) có tất cả các đỉnh đều có <span class='kw' data-k='2'>bậc 3</span>. Nếu \\(G\\) có <span class='kw' data-k='3'>30 cạnh</span> thì \\(G\\) có bao nhiêu <span class='kw' data-k='4'>đỉnh</span>?</p>",
    "options": {
      "A": "20",
      "B": "10",
      "C": "80",
      "D": "40",
      "E": "60"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Định lý Bắt tay:</strong> \\(\\sum \\deg(v) = 2|E| \\implies 3n = 2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(3n = 2 \\times 30 = 60 \\implies n = \\mathbf{20}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân 2 số cạnh (chọn nhầm B: 10):</strong> Tổng bậc luôn bằng <em>2 lần</em> số cạnh!</li>\n</ul>"
  },
  {
    "id": 297,
    "code": "[C11-BFS-02]",
    "codeNote": "Cùng khuôn với Câu 261",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm chiều cao cây khung BFS xuất phát từ đỉnh tâm bậc 100 của \\(W_{100}\\).",
    "cheat": "BFS từ tâm bậc 100 của \\(W_{100}\\): vì tâm nối trực tiếp với TẤT CẢ 100 đỉnh ngoài vành nên cả 100 đỉnh đều được thăm ngay ở <strong>mức 1</strong>! Chiều cao cây khung BFS = <strong><code>1</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>height of spanning tree</span> obtained from \\(W_{100}\\) by the <span class='kw' data-k='2'>Breadth-first search</span>, starting at the <span class='kw' data-k='3'>vertex of degree 100</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao của cây khung</span> thu được từ \\(W_{100}\\) bằng <span class='kw' data-k='2'>tìm kiếm theo chiều rộng (BFS)</span>, bắt đầu tại <span class='kw' data-k='3'>đỉnh bậc 100</span> là bao nhiêu?</p>",
    "options": {
      "A": "99",
      "B": "100",
      "C": "1",
      "D": "2",
      "E": "0",
      "F": "None of the choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>BFS thăm mọi đỉnh kề trực tiếp với đỉnh gốc ở mức 1 trước khi sang mức 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đỉnh tâm của \\(W_{100}\\) nối trực tiếp tới cả 100 đỉnh vành ngoài, nên cây khung BFS là hình sao tâm ở gốc với 100 lá ở mức 1 \\(\\implies\\) chiều cao = <strong>1</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với Câu 261 (DFS):</strong> <em>DFS</em> đi sâu vòng tròn nên cao <code>100</code>, còn <em>BFS</em> loang rộng từ tâm nên chỉ cao <code>1</code>!</li>\n</ul>"
  },
  {
    "id": 298,
    "code": "[C1-LOG-04]",
    "codeNote": "Cùng khuôn với Câu 110, 173, 184, 260",
    "chapterTitle": "Chương 1 - Logic &amp; Lượng từ (<em>Propositional Logic</em>)",
    "topic": "Tìm mệnh đề tương đương logic với \\((p \\land q) \\to \\neg p\\).",
    "cheat": "Biến đổi nhanh: \\((p \\land q) \\to \\neg p \\equiv \\neg(p \\land q) \\lor \\neg p \\equiv (\\neg p \\lor \\neg q) \\lor \\neg p \\equiv \\neg p \\lor \\neg q \\equiv\\) <strong><code>p → ¬q</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>proposition</span> is <span class='kw' data-k='2'>logically equivalent</span> to \\((p \\land q) \\to \\neg p\\)?</p><p>(i) \\(q \\lor \\neg p\\) &nbsp; (ii) \\(\\neg q \\lor p\\) &nbsp; (iii) \\(p \\to \\neg q\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mệnh đề</span> nào <span class='kw' data-k='2'>tương đương logic</span> với \\((p \\land q) \\to \\neg p\\)?</p><p>(i) \\(q \\lor \\neg p\\) &nbsp; (ii) \\(\\neg q \\lor p\\) &nbsp; (iii) \\(p \\to \\neg q\\)</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức biến đổi:</strong> \\(A \\to B \\equiv \\neg A \\lor B\\) và luật De Morgan \\(\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((p \\land q) \\to \\neg p \\equiv \\neg(p \\land q) \\lor \\neg p\\)</li>\n<li>\\(\\equiv (\\neg p \\lor \\neg q) \\lor \\neg p \\equiv \\neg p \\lor \\neg q \\equiv p \\to \\neg q\\) (mục <strong>(iii)</strong>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang (i) <code>q ∨ ¬p</code>:</strong> Biểu thức gốc chỉ sai khi \\(p = T, q = T\\) (lúc đó \\(T \\to F = F\\)); trong khi <code>q ∨ ¬p</code> sai ở \\(p = T, q = F\\)!</li>\n</ul>"
  },
  {
    "id": 299,
    "code": "[C11-COD-01]",
    "codeNote": "Dạng mới — Nhận diện mã tiền tố (Prefix Code)",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees &amp; Huffman Coding</em>)",
    "topic": "Kiểm tra bộ mã nào là mã tiền tố (<em>Prefix Code</em>).",
    "cheat": "Chia làm 2 phe: <strong>Phe NGẮN</strong> (2 chữ số) vs <strong>2 chữ ĐẦU của Phe DÀI</strong> (3 chữ số). Phe NGẮN đụng Phe DÀI là LOẠI (tụi Phe DÀI tự giống đầu nhau kệ nó!):<br>— A: Ngắn <code>10, 11</code> đụng đầu <code>10(1), 11(0)</code> ❌<br>— B: Ngắn <code>10</code> đụng đầu <code>10(1), 10(0)</code> ❌<br>— C: Ngắn <code>11</code> đụng đầu <code>11(0)</code> ❌<br>— D: Ngắn <code>11</code> đụng đầu <code>11(1)</code> ❌<br>— <strong>E:</strong> Ngắn <code>01</code> vs đầu dài <code>10, 10, 11</code> → Sạch trơn! ⇒ <strong>Chọn E</strong>!",
    "q": "<p>Which of these <span class='kw' data-k='1'>codes</span> is <span class='kw' data-k='2'>prefix code</span>?</p>",
    "viQ": "<p>Bộ <span class='kw' data-k='1'>mã</span> nào sau đây là <span class='kw' data-k='2'>mã tiền tố (prefix code)</span>?</p>",
    "options": {
      "A": "a: 101; b: 110; c: 10; d: 11",
      "B": "a: 101; b: 100; c: 10; d: 11",
      "C": "a: 101; b: 100; c: 110; d: 11",
      "D": "a: 101; b: 100; c: 11; d: 111",
      "E": "a: 101; b: 100; c: 01; d: 111"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Mã tiền tố (<em>Prefix code</em>):</strong> Không có từ mã (<em>codeword</em>) nào được phép là phần mở đầu (prefix) của một từ mã khác trong cùng bộ mã.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A, B có <code>10</code> mở đầu cho <code>101</code> (loại).</li>\n<li>C có <code>11</code> mở đầu cho <code>110</code> (loại).</li>\n<li>D có <code>11</code> mở đầu cho <code>111</code> (loại).</li>\n<li><strong>E</strong> (<code>101, 100, 01, 111</code>): không có từ mã nào làm tiền tố của từ mã khác. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không so sánh hết các cặp:</strong> Chỉ cần 1 từ mã ngắn làm đầu của 1 từ mã dài hơn là cả bộ mã đó bị loại ngay!</li>\n</ul>"
  },
  {
    "id": 300,
    "code": "[C4-PRI-01]",
    "codeNote": "Dạng mới — Đếm số nguyên tố trong khoảng",
    "chapterTitle": "Chương 4 - Số học &amp; Đồng dư (<em>Number Theory</em>)",
    "topic": "Đếm số nguyên tố trong khoảng từ 4 đến 18.",
    "cheat": "Liệt kê các số nguyên tố từ 4 đến 18: <strong><code>5, 7, 11, 13, 17</code></strong> \\(\\implies\\) có đúng <strong><code>5</code></strong> số \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>prime numbers</span> are there <span class='kw' data-k='2'>between 4 to 18</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên tố</span> <span class='kw' data-k='2'>từ 4 đến 18</span>?</p>",
    "options": {
      "A": "6",
      "B": "5",
      "C": "4",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số nguyên tố là số nguyên dương lớn hơn 1 chỉ chia hết cho 1 và chính nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các số nguyên tố nằm giữa 4 và 18 gồm: <code>5, 7, 11, 13, 17</code>.</li>\n<li>Tổng cộng có <strong>5</strong> số. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm số <code>9</code> hay <code>15</code> (chọn nhầm A hoặc D):</strong> <code>9 = 3×3</code> và <code>15 = 3×5</code> đều là hợp số!</li>\n</ul>"
  }
];
