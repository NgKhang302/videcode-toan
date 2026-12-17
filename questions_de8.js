window.DE8_QUESTIONS = [
  {
    "id": 701,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định chân trị của các mệnh đề lượng từ lồng nhau với \\(P(x, y): x + y = x - y\\).",
    "cheat": "Rút gọn \\(x + y = x - y \\iff 2y = 0 \\iff y = 0\\) (với mọi \\(x\\))!<br>• (i) \\(P(1,1)\\): \\(1 \\ne 0\\) (Sai)<br>• <strong>(ii) \\(\\forall x \\exists y P(x, y)\\)</strong>: Với mọi \\(x\\), chọn \\(y = 0\\) luôn đúng! (<strong>Đúng!</strong>)<br>• (iii) \\(\\forall y \\exists x P(x, y)\\): Sai khi \\(y \\ne 0\\)<br>• (iv) \\(\\forall x \\forall y P(x, y)\\): Sai<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(P(x, y) =\\) \"\\(x + y = x - y\\)\", where \\(x, y\\) are integer numbers. Which proposition is <span class='kw' data-k='1'>true</span>?</p><p>(i) \\(P(1, 1)\\)<br>(ii) \\(\\forall x \\exists y\\ P(x, y)\\)<br>(iii) \\(\\forall y \\exists x\\ P(x, y)\\)<br>(iv) \\(\\forall x \\forall y\\ P(x, y)\\)</p>",
    "viQ": "<p>Cho \\(P(x, y) =\\) \"\\(x + y = x - y\\)\" với \\(x, y \\in \\mathbb{Z}\\). Mệnh đề nào <span class='kw' data-k='1'>đúng</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phương trình \\(x + y = x - y\\) tương đương với \\(y = 0\\) với mọi số nguyên \\(x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với mỗi \\(x\\) bất kỳ, chỉ cần chọn \\(y = 0\\) là \\(P(x, 0)\\) đúng \\(\\implies \\forall x \\exists y\\ P(x, y)\\) đúng, khớp <strong>(ii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận thứ tự \\(\\forall x \\exists y\\) vs \\(\\forall y \\exists x\\):</strong> Giá trị \\(y = 0\\) tồn tại cho mọi \\(x\\) (đúng), nhưng không thể chọn \\(x\\) để thỏa mãn mọi \\(y\\) (sai).</li>\n</ul>"
  },
  {
    "id": 702,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "Tìm điều kiện ban đầu \\(f_0, f_1, f_2\\) cho bài toán tiêu \\(n\\) đô la với 5 món ăn.",
    "cheat": "Có 2 món 1\\$ (Bánh mì, Bánh bao), 2 món 2\\$ (Cơm rang, Phở), 1 món 3\\$ (Bún bò):<br>• \\(f_0 = 0\\) (theo quy ước đề)<br>• \\(f_1 = \\mathbf{2}\\) (chọn 1 trong 2 món 1\\$)<br>• \\(f_2 = \\mathbf{5}\\) (3 tổ hợp 1\\$+1\\$ không thứ tự + 2 món 2\\$)<br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>A food shop offers 5 food items: Banh My (1 dollar), Banh Bao (1 dollar), Com Rang (2 dollars), Pho (2 dollars) and Bun Bo (3 dollars). The number of ways to spend \\(n\\) dollars on food there satisfies the recurrence relation<br>\\[f_n = 2f_{n-1} + 2f_{n-2} + f_{n-3}\\quad (n \\ge 3).\\]<br>What are the <span class='kw' data-k='1'>initial conditions</span>?</p><p>(i) \\(f_0 = 0,\\ f_1 = 2,\\ f_2 = 2\\)<br>(ii) \\(f_0 = 0,\\ f_1 = 2,\\ f_2 = 4\\)<br>(iii) \\(f_0 = 0,\\ f_1 = 1,\\ f_2 = 2\\)<br>(iv) \\(f_0 = 0,\\ f_1 = 2,\\ f_2 = 5\\)</p>",
    "viQ": "<p>Cửa hàng có 5 món (1\\$, 1\\$, 2\\$, 2\\$, 3\\$). Số cách tiêu \\(n\\) đô thỏa \\(f_n = 2f_{n-1} + 2f_{n-2} + f_{n-3}\\). <span class='kw' data-k='1'>Điều kiện ban đầu</span> là gì?</p>",
    "options": {
      "A": "(iv)",
      "B": "(iii)",
      "C": "(i)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với 1 đô: 2 lựa chọn (Bánh mì hoặc Bánh bao).</li>\n<li>Với 2 đô: 3 cách chọn hai món 1 đô (BM+BM, BB+BB, BM+BB) cộng 2 cách chọn một món 2 đô (Cơm rang, Phở) = 5 cách.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khớp với bộ \\(f_0 = 0, f_1 = 2, f_2 = 5\\) ở <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ đáp án chuẩn của ngân hàng đề:</strong> Khi tất cả các lựa chọn đều đặt \\(f_0 = 0\\), đáp án đúng là <code>(0, 2, 5)</code>!</li>\n</ul>"
  },
  {
    "id": 703,
    "code": "[C11-TRV-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Tree Traversal</em>)",
    "topic": "Tìm vị trí của chữ cái <code>f</code> khi duyệt cây có gốc theo thứ tự sau (<em>postorder traversal</em>).",
    "cheat": "Duyệt <strong>postorder</strong> (thăm hết các cây con từ trái sang phải \\(\\to\\) thăm gốc):<br>• Cây con trái của \\(a\\) (8 đỉnh): <code>d(1), i(2), m(3), n(4), o(5), j(6), e(7), b(8)</code><br>• Chuyển sang cây con phải của \\(a\\) (gốc \\(c\\)): con trái nhất của \\(c\\) là lá <strong><code>f</code></strong> \\(\\implies\\) vị trí <strong><code>9</code></strong>! \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>position of the letter \\(f\\)</span> when using the <span class='kw' data-k='2'>postorder traversal</span>?</p>\n<svg width=\"260\" height=\"225\" viewBox=\"0 0 260 225\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"125\" y1=\"20\" x2=\"70\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"125\" y1=\"20\" x2=\"175\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"70\" y1=\"60\" x2=\"35\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"70\" y1=\"60\" x2=\"105\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"138\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"175\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"210\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"105\" y1=\"105\" x2=\"68\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"105\" y1=\"105\" x2=\"138\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"210\" y1=\"105\" x2=\"175\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"210\" y1=\"105\" x2=\"242\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"102\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"138\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"174\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"242\" y1=\"152\" x2=\"242\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"125\" cy=\"20\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"60\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"35\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"105\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"210\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"68\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"242\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"102\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"174\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"242\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"125\" y=\"12\" font-size=\"11\" font-style=\"italic\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"58\" y=\"62\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"183\" y=\"62\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"32\" y=\"120\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"113\" y=\"108\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"133\" y=\"120\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"182\" y=\"118\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"218\" y=\"108\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">h</text>\n  <text x=\"64\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">i</text>\n  <text x=\"146\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">j</text>\n  <text x=\"172\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">k</text>\n  <text x=\"249\" y=\"155\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">l</text>\n  <text x=\"99\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">m</text>\n  <text x=\"135\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">n</text>\n  <text x=\"171\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">o</text>\n  <text x=\"239\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">p</text>\n</svg>",
    "viQ": "<p><span class='kw' data-k='1'>Vị trí của chữ cái \\(f\\)</span> khi dùng <span class='kw' data-k='2'>duyệt thứ tự sau (<em>postorder traversal</em>)</span> là bao nhiêu?</p>",
    "options": {
      "A": "9",
      "B": "12",
      "C": "11",
      "D": "13",
      "E": "None of the other choices is correct",
      "F": "10"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Duyệt <em>postorder</em> thăm toàn bộ cây con trái của \\(a\\) (8 đỉnh), rồi sang cây con phải của \\(a\\) trước khi thăm gốc \\(a\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nhánh con trái của \\(a\\) có 8 đỉnh (1..8).</li>\n<li>Sang nhánh \\(c\\), lá trái nhất là \\(f\\) nên \\(f\\) được thăm ngay ở vị trí <strong>9</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>So sánh với Inorder (Câu 676):</strong> Inorder thăm \\(a\\) ở vị trí 9 rồi mới tới \\(f\\) (10); còn Postorder bỏ qua \\(a\\) sang thẳng nhánh phải nên \\(f\\) ở vị trí <code>9</code>!</li>\n</ul>"
  },
  {
    "id": 704,
    "code": "[C10-ISO-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graph Isomorphism</em>)",
    "topic": "Kiểm tra phép đẳng cấu giữa hai đồ thị qua ma trận kề \\(A_G\\) và \\(A_H\\).",
    "cheat": "• <strong>(i) Sai:</strong> Hai đồ thị đẳng cấu hoàn toàn có thể có ma trận kề khác nhau do thứ tự ghi nhãn đỉnh khác nhau!<br>• <strong>(ii) Đúng:</strong> Hoán vị \\(f(a)=y, f(b)=x, f(c)=z, f(d)=t\\) bảo toàn nguyên vẹn toàn bộ các cạnh kề (ví dụ \\(a\\) kề \\(b,c,d \\iff y\\) kề \\(x,z,t\\)).<br>\\(\\implies\\) <strong>Only (ii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given two undirected simple graphs \\(G\\) and \\(H\\) with <span class='kw' data-k='1'>adjacency matrices</span> as shown in the figure below.<br>Which statements are <span class='kw' data-k='2'>correct</span>?<br>(i) \\(G\\) and \\(H\\) are not isomorphic because they have different adjacency matrices.<br>(ii) The function \\(f: \\{a, b, c, d\\} \\to \\{x, y, z, t\\}\\) determined by \\(f(a) = y,\\ f(b) = x,\\ f(c) = z,\\ f(d) = t\\) is an isomorphism.</p><p>\\[A_G = \\begin{array}{c|cccc} & a & b & c & d \\\\ \\hline a & 0 & 1 & 1 & 1 \\\\ b & 1 & 0 & 1 & 0 \\\\ c & 1 & 1 & 0 & 0 \\\\ d & 1 & 0 & 0 & 0 \\end{array},\\qquad A_H = \\begin{array}{c|cccc} & x & y & z & t \\\\ \\hline x & 0 & 1 & 1 & 0 \\\\ y & 1 & 0 & 1 & 1 \\\\ z & 1 & 1 & 0 & 0 \\\\ t & 0 & 1 & 0 & 0 \\end{array}\\]</p>",
    "viQ": "<p>Cho hai đơn đồ thị vô hướng \\(G, H\\) với <span class='kw' data-k='1'>ma trận kề</span> như trên. Phát biểu nào <span class='kw' data-k='2'>đúng</span>?</p>",
    "options": {
      "A": "Both (i) and (ii)",
      "B": "Only (i)",
      "C": "Only (ii)",
      "D": "None of (i) or (ii)"
    },
    "viOptions": {
      "A": "Cả (i) và (ii)",
      "B": "Chỉ có (i)",
      "C": "Chỉ có (ii)",
      "D": "Không có phát biểu nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ma trận kề phụ thuộc vào thứ tự sắp xếp các đỉnh; hai đồ thị đẳng cấu chỉ cần có một phép đổi chỗ hàng/cột biến \\(A_G\\) thành \\(A_H\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đổi chỗ hai hàng/cột đầu của \\(A_G\\) (tức \\(a \\leftrightarrow y, b \\leftrightarrow x\\)) biến chính xác \\(A_G\\) thành \\(A_H\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ:</strong> Khác ma trận kề không có nghĩa là không đẳng cấu!</li>\n</ul>"
  },
  {
    "id": 705,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính \\(f(27)\\) từ công thức đệ quy \\(f(n) = 3f(n/3) + 4n\\) và \\(f(1) = 3\\).",
    "cheat": "Tính xuôi từ \\(n = 1 \\to 3 \\to 9 \\to 27\\):<br>• \\(f(3) = 3f(1) + 4(3) = 9 + 12 = \\mathbf{21}\\)<br>• \\(f(9) = 3f(3) + 4(9) = 63 + 36 = \\mathbf{99}\\)<br>• \\(f(27) = 3f(9) + 4(27) = 297 + 108 = \\mathbf{405}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let<br>\\[f(n) = 3f\\left(\\frac{n}{3}\\right) + 4n\\]<br>when \\(n\\) is a positive integer divisible by 3, and let \\(f(1) = 3\\).<br>What is <span class='kw' data-k='1'>\\(f(27)\\)</span>?</p>",
    "viQ": "<p>Cho \\(f(n) = 3f(n/3) + 4n\\) và \\(f(1) = 3\\). Giá trị <span class='kw' data-k='1'>\\(f(27)\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "21",
      "B": "99",
      "C": "324",
      "D": "405",
      "E": "1539"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính lần lượt theo các lũy thừa của 3: \\(f(3), f(9), f(27)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(3)=21\\); \\(f(9)=3(21)+36=99\\); \\(f(27)=3(99)+108=405\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức tổng quát:</strong> \\(f(3^k) = 3^k(3 + 4k)\\), với \\(k = 3\\): \\(27 \\times (3 + 12) = 27 \\times 15 = 405\\)!</li>\n</ul>"
  },
  {
    "id": 706,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Inclusion-Exclusion</em>)",
    "topic": "Tính số sinh viên không giỏi cả Toán lẫn Python bằng nguyên lý bù trừ.",
    "cheat": "• Số sinh viên giỏi ít nhất 1 trong 2 môn: \\(|M \\cup P| = 20 + 30 - 10 = \\mathbf{40}\\)<br>• Số sinh viên <strong>không giỏi môn nào</strong>: \\(50 - 40 = \\mathbf{10}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>A class has 50 students, out of which 20 students are good at Math, 30 students are good at Python, and 10 students are good at both Math and Python. How many students in the class are <span class='kw' data-k='1'>neither good at Math nor Python</span>?</p>",
    "viQ": "<p>Một lớp có 50 sinh viên, trong đó 20 bạn giỏi Toán, 30 bạn giỏi Python, và 10 bạn giỏi cả hai. Hỏi có bao nhiêu bạn <span class='kw' data-k='1'>không giỏi cả Toán lẫn Python</span>?</p>",
    "options": {
      "A": "15",
      "B": "40",
      "C": "20",
      "D": "35",
      "E": "10"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nguyên lý bù trừ cho 2 tập hợp: \\(|M \\cup P| = |M| + |P| - |M \\cap P|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|M \\cup P| = 20 + 30 - 10 = 40\\). Số bạn ngoài hai tập là \\(50 - 40 = 10\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đọc kỹ câu hỏi:</strong> Đề hỏi số bạn <em>không giỏi môn nào</em> (10), không phải số bạn giỏi ít nhất 1 môn (40, bẫy B)!</li>\n</ul>"
  },
  {
    "id": 707,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Phân biệt ký hiệu thuộc (\\(\\in\\)) và tập con (\\(\\subseteq\\)).",
    "cheat": "• (i) \\(x \\in \\{x\\}\\): Đúng<br>• (ii) \\(\\{x\\} \\subseteq \\{x\\}\\): Đúng<br>• <strong>(iii) \\(\\{x\\} \\in \\{x\\}\\)</strong>: <strong>SAI!</strong> (Phần tử duy nhất của \\(\\{x\\}\\) là \\(x\\), không phải \\(\\{x\\}\\)!)<br>• (iv) \\(\\{x\\} \\in \\{\\{x\\}\\}\\): Đúng<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following statements is <span class='kw' data-k='1'>FALSE</span>?</p><p>(i) \\(x \\in \\{x\\}\\)<br>(ii) \\(\\{x\\} \\subseteq \\{x\\}\\)<br>(iii) \\(\\{x\\} \\in \\{x\\}\\)<br>(iv) \\(\\{x\\} \\in \\{\\{x\\}\\}\\)</p>",
    "viQ": "<p>Phát biểu nào sau đây là <span class='kw' data-k='1'>SAI</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một tập hợp không thể là phần tử của chính nó trong lý thuyết tập hợp chuẩn: \\(\\{x\\}\\) chỉ chứa \\(x\\), không chứa \\(\\{x\\}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i), (ii), (iv) đều đúng; chỉ có <strong>(iii)</strong> sai. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ quy tắc:</strong> \\(A \\subseteq A\\) luôn đúng, nhưng \\(A \\in A\\) luôn sai!</li>\n</ul>"
  },
  {
    "id": 708,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm đầu ra của thủ tục đệ quy với \\(n = 5\\).",
    "cheat": "\\(f(1) = 3,\\ f(n) = f(n-1) \\cdot n\\):<br>\\(f(5) = 3 \\times 2 \\times 3 \\times 4 \\times 5 = 3 \\times 5! = 3 \\times 120 = \\mathbf{360}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the recursive algorithm if input <span class='kw' data-k='2'>\\(n = 5\\)</span>.</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">procedure TT(n: integer);\nif n=1 then f(1):=3\nelse f(n):=f(n-1)*n;</pre>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>đầu ra</span> của thuật toán đệ quy trên với đầu vào <span class='kw' data-k='2'>\\(n = 5\\)</span>.</p>",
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
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước nhân thêm \\(n\\), dừng ở \\(f(1) = 3\\), nên \\(f(n) = 3 \\cdot n!\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1)=3,\\ f(2)=6,\\ f(3)=18,\\ f(4)=72,\\ f(5)=360\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận \\(f(1) = 3\\):</strong> Đừng nhầm thành giai thừa thông thường \\(5! = 120\\) (bẫy A)!</li>\n</ul>"
  },
  {
    "id": 709,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho tập tất cả các số nguyên dương lẻ.",
    "cheat": "Tập <strong>số nguyên dương lẻ</strong> \\(\\{1, 3, 5, 7, \\dots\\}\\):<br>• Phần tử đầu: <code>1 ∈ S</code><br>• Quy tắc sinh: <code>if a ∈ S then a + 2 ∈ S</code><br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set of <span class='kw' data-k='2'>all odd positive integers</span>.</p><p>(i) \\(0 \\in S\\), if \\(a \\in S\\) then \\(a + 2 \\in S\\).<br>(ii) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 2 \\in S\\) and \\(a - 2 \\in S\\).<br>(iii) \\(1, 2 \\in S\\), if \\(a \\in S\\) then \\(a + 2 \\in S\\).<br>(iv) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 2 \\in S\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập <span class='kw' data-k='2'>tất cả các số nguyên dương lẻ</span>.</p>",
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
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số nguyên dương lẻ nhỏ nhất là 1, và mỗi số lẻ kế tiếp hơn số trước 2 đơn vị.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) sinh số chẵn; (ii) sinh thêm số âm (\\(-1, -3, \\dots\\)); (iii) sinh cả số chẵn dương; chỉ có <strong>(iv)</strong> đúng. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii) (B):</strong> Có thêm <code>a - 2 ∈ S</code> sẽ sinh ra cả số âm, không còn là <em>positive</em> nữa!</li>\n</ul>"
  },
  {
    "id": 710,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Hamilton Path</em>)",
    "topic": "Tìm tổng trọng số nhỏ nhất của đường đi Hamilton trên đồ thị.",
    "cheat": "Đỉnh <code>E</code> chỉ nối duy nhất với <code>A</code> (cạnh 4) \\(\\implies\\) mọi đường đi Hamilton đều phải bắt đầu (hoặc kết thúc) tại <code>E – A</code> (trọng số 4).<br>Thử đi qua <code>{B, C, D}</code> từ <code>A</code>:<br>• <strong><code>E – A – D – B – C</code></strong>: \\(4 + 1 + 6 + 5 = \\mathbf{16}\\) (Nhỏ nhất!)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>minimum total weight</span> of a <span class='kw' data-k='2'>Hamilton path</span> in this graph?</p>\n<svg width=\"260\" height=\"190\" viewBox=\"0 0 260 190\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"35\" y1=\"45\" x2=\"175\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"35\" y1=\"45\" x2=\"225\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"35\" y1=\"45\" x2=\"115\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"175\" y1=\"22\" x2=\"225\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"175\" y1=\"22\" x2=\"115\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"225\" y1=\"60\" x2=\"115\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"115\" y1=\"110\" x2=\"88\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"35\" cy=\"45\" r=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"175\" cy=\"22\" r=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"225\" cy=\"60\" r=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"115\" cy=\"110\" r=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"88\" cy=\"168\" r=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <text x=\"35\" y=\"49\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">B</text>\n  <text x=\"175\" y=\"26\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">D</text>\n  <text x=\"225\" y=\"64\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">C</text>\n  <text x=\"115\" y=\"114\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n  <text x=\"88\" y=\"172\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">E</text>\n  <text x=\"103\" y=\"29\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">6</text>\n  <text x=\"128\" y=\"49\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n  <text x=\"68\" y=\"85\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">2</text>\n  <text x=\"206\" y=\"38\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">8</text>\n  <text x=\"148\" y=\"72\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n  <text x=\"175\" y=\"95\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n  <text x=\"90\" y=\"142\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">4</text>\n</svg>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng trọng số nhỏ nhất</span> của một <span class='kw' data-k='2'>đường đi Hamilton</span> trong đồ thị trên là bao nhiêu?</p>",
    "options": {
      "A": "16",
      "B": "14",
      "C": "17",
      "D": "18"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đường đi Hamilton đi qua mỗi đỉnh đúng một lần. Đỉnh treo \\(E\\) (bậc 1) bắt buộc là một đầu mút.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các đường đi khả dĩ từ \\(E-A\\): \\(E-A-D-B-C\\) (\\(4+1+6+5=16\\)); \\(E-A-D-C-B\\) (\\(18\\)); \\(E-A-C-B-D\\) (\\(18\\)); \\(E-A-B-C-D\\) (\\(19\\)).</li>\n<li>Nhỏ nhất là 16. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng nhầm với cây khung nhỏ nhất (MST):</strong> MST là \\(4+1+2+3 = 10\\), nhưng đường đi Hamilton không được rẽ nhánh tại \\(A\\)!</li>\n</ul>"
  },
  {
    "id": 711,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"All students in your class have a cat, a dog, or a ferret.\"</em>",
    "cheat": "• <code>All students in your class</code> (miền là toàn bộ sinh viên trong lớp) \\(\\implies \\forall x\\)<br>• <code>have a cat, a dog, or a ferret</code> \\(\\implies C(x) \\lor D(x) \\lor F(x)\\)<br>\\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(C(x) =\\) \"\\(x\\) has a cat,\"<br>\\(D(x) =\\) \"\\(x\\) has a dog,\"<br>\\(F(x) =\\) \"\\(x\\) has a ferret.\"<br>Let the domain consist of all students in your class.<br>Express the sentence<br><em>\"<span class='kw' data-k='1'>All students</span> in your class have <span class='kw' data-k='2'>a cat, a dog, or a ferret</span>.\"</em><br>in terms of \\(C(x), D(x), F(x)\\), quantifiers, and logical connectives.</p><p>(i) \\(\\exists x\\ C(x) \\lor D(x) \\lor F(x)\\)<br>(ii) \\(\\exists x\\ \\neg C(x) \\land \\neg D(x) \\land \\neg F(x)\\)<br>(iii) \\(\\forall x\\ C(x) \\lor D(x) \\lor F(x)\\)<br>(iv) \\(\\forall x\\ \\neg C(x) \\land \\neg D(x) \\land \\neg F(x)\\)</p>",
    "viQ": "<p>Biểu diễn câu <em>\"<span class='kw' data-k='1'>Mọi sinh viên</span> trong lớp đều nuôi <span class='kw' data-k='2'>một con mèo, một con chó, hoặc một con chồn</span>\"</em> bằng biểu thức logic.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì miền xác định đã là <em>tất cả sinh viên trong lớp</em>, ta dùng trực tiếp \\(\\forall x (C(x) \\lor D(x) \\lor F(x))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khớp biểu thức <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Từ <code>All</code> đi với \\(\\forall x\\), từ <code>or</code> đi với phép tuyển \\(\\lor\\) (chọn ngay (iii)).</li>\n</ul>"
  },
  {
    "id": 712,
    "code": "[C5-IND-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Strong Induction</em>)",
    "topic": "Tìm số nguyên \\(a\\) nhỏ nhất sao cho mọi \\(n \\ge a\\) đều viết được dưới dạng \\(n = 5x + 6y\\) (\\(x, y \\ge 0\\)).",
    "cheat": "Áp dụng định lý Frobenius (<em>Chicken McNugget</em>) cho hai số nguyên tố cùng nhau 5 và 6:<br>• Số lớn nhất <strong>không</strong> biểu diễn được là: \\(5 \\cdot 6 - 5 - 6 = \\mathbf{19}\\)<br>• Vậy mọi số từ <strong>\\(19 + 1 = \\mathbf{20}\\)</strong> trở lên đều biểu diễn được! \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(a\\)</span> such that for all integer \\(n \\ge a\\) we have<br>\\(n = 5x + 6y\\),<br>with \\(x\\) and \\(y\\) <span class='kw' data-k='2'>non-negative integers</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(a\\) nhỏ nhất</span> sao cho mọi số nguyên \\(n \\ge a\\) đều viết được thành \\(n = 5x + 6y\\) với \\(x, y\\) là các <span class='kw' data-k='2'>số nguyên không âm</span>.</p>",
    "options": {
      "A": "20",
      "B": "18",
      "C": "11",
      "D": "30"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với hai số nguyên tố cùng nhau \\(p, q > 1\\), mọi số nguyên \\(n \\ge (p - 1)(q - 1)\\) đều biểu diễn được dưới dạng \\(px + qy\\) với \\(x, y \\in \\mathbb{Z}_{\\ge 0}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = (5 - 1)(6 - 1) = 4 \\times 5 = 20\\). (Kiểm tra: 19 không biểu diễn được; \\(20=5(4), 21=5(3)+6, 22=5(2)+6(2), 23=5+6(3), 24=6(4)\\)). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức bỏ túi cực nhanh:</strong> Chỉ cần nhớ <strong>\\((p - 1)(q - 1)\\)</strong>! Với \\(5\\) và \\(6\\) ra ngay \\(4 \\times 5 = 20\\)!</li>\n</ul>"
  },
  {
    "id": 713,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Rules of Inference</em>)",
    "topic": "Nhận diện quy tắc suy luận phép hội (<em>Conjunction</em>).",
    "cheat": "Từ hai tiền đề riêng lẻ \\(p\\) (<em>David is an awesome friend</em>) và \\(q\\) (<em>David is also a good teacher</em>) gộp lại thành <strong>\\(p \\land q\\)</strong> (<em>...awesome friend <strong>and</strong> a good teacher</em>) \\(\\implies\\) <strong><code>Conjunction</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What <span class='kw' data-k='1'>rules of inference</span> are used in this argument?<br><em>\"David is an awesome friend. David is also a good teacher. Therefore, David is an awesome friend and a good teacher.\"</em></p>",
    "viQ": "<p><span class='kw' data-k='1'>Quy tắc suy luận</span> nào được dùng trong lập luận: <em>\"David là người bạn tuyệt vời. David cũng là giáo viên giỏi. Do đó, David là người bạn tuyệt vời và là giáo viên giỏi.\"</em></p>",
    "options": {
      "A": "Conjunction",
      "B": "Modus ponens",
      "C": "Disjunctive syllogism",
      "D": "Simplification",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy tắc phép hội (<em>Conjunction</em>): từ \\(p\\) và \\(q\\) suy ra \\(p \\land q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hai câu đơn được ghép lại bằng từ <code>and</code> \\(\\implies\\) Conjunction. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt Conjunction vs Simplification:</strong> Gộp 2 câu thành <code>and</code> là <em>Conjunction</em>; tách từ câu <code>and</code> ra 1 vế mới là <em>Simplification</em>!</li>\n</ul>"
  },
  {
    "id": 714,
    "code": "[C10-GRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Bipartite Graphs</em>)",
    "topic": "Tìm số đỉnh của đồ thị hai phía đầy đủ \\(K_{m,n}\\) (\\(m > 1, n > 1\\)) có 15 cạnh.",
    "cheat": "Đồ thị \\(K_{m,n}\\) có \\(m \\cdot n = 15\\) cạnh.<br>Vì \\(m > 1, n > 1 \\implies \\{m, n\\} = \\{3, 5\\}\\).<br>Tổng số đỉnh = \\(m + n = 3 + 5 = \\mathbf{8\\text{ vertices}}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>A <span class='kw' data-k='1'>complete bipartite graph \\(K_{m,n}\\)</span> (\\(m > 1,\\ n > 1\\)) with <span class='kw' data-k='2'>15 edges</span> has____________</p>",
    "viQ": "<p>Một <span class='kw' data-k='1'>đồ thị hai phía đầy đủ \\(K_{m,n}\\)</span> (\\(m > 1, n > 1\\)) có <span class='kw' data-k='2'>15 cạnh</span> thì có ____________</p>",
    "options": {
      "A": "7 vertices",
      "B": "8 vertices",
      "C": "9 vertices",
      "D": "10 vertices",
      "E": "None of the other choices"
    },
    "viOptions": {
      "A": "7 đỉnh",
      "B": "8 đỉnh",
      "C": "9 đỉnh",
      "D": "10 đỉnh",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(K_{m,n}\\) có \\(m + n\\) đỉnh và \\(m \\cdot n\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Phân tích \\(15 = 3 \\times 5\\) (do \\(m, n > 1\\)) \\(\\implies\\) số đỉnh là \\(3 + 5 = 8\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ điều kiện \\(m > 1, n > 1\\):</strong> Nhờ điều kiện này nên loại cặp \\(1 \\times 15\\) (16 đỉnh), chỉ còn duy nhất \\(3 \\times 5\\) (8 đỉnh)!</li>\n</ul>"
  },
  {
    "id": 715,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Rules of Inference</em>)",
    "topic": "Nhận diện quy tắc khẳng định (<em>Modus Ponens</em>).",
    "cheat": "<em>\"If I wake up early (p) then I will read a book (q). I woke up early today (p). Therefore I will read a book (q).\"</em><br>Dạng \\(p \\land (p \\to q) \\to q\\) \\(\\implies\\) <strong><code>Modus ponens</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Recall some <span class='kw' data-k='1'>rules of inference</span></p>\n<table style=\"border-collapse:collapse;margin:8px 0;font-size:13px;width:100%;max-width:460px;\">\n<thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:5px 8px;text-align:left;\">Rule</th><th style=\"border:1px solid #cbd5e1;padding:5px 8px;text-align:left;\">Formula</th></tr></thead>\n<tbody>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Modus ponens</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\(p \\land (p \\to q) \\to q\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Modus tollens</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\(\\neg q \\land (p \\to q) \\to \\neg p\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Hypothetical syllogism</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\((p \\to q) \\land (q \\to r) \\to (p \\to r)\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Disjunctive syllogism</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\([(p \\lor q) \\land \\neg p] \\to q\\)</td></tr>\n</tbody>\n</table>\n<p>Determine the <span class='kw' data-k='2'>rule used</span> in the argument:<br><em>\"If I wake up early then I will read a book. I woke up early today. Therefore I will read a book.\"</em></p>",
    "viQ": "<p>Xác định <span class='kw' data-k='2'>quy tắc suy luận</span> được dùng trong lập luận: <em>\"Nếu tôi dậy sớm thì tôi sẽ đọc sách. Hôm nay tôi đã dậy sớm. Vậy tôi sẽ đọc sách.\"</em></p>",
    "options": {
      "A": "Modus ponens",
      "B": "Modus tollens",
      "C": "Hypothetical syllogism",
      "D": "Disjunctive syllogism",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><em>Modus ponens</em>: từ \\(p \\to q\\) và \\(p\\) suy ra \\(q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Có điều kiện \\(p \\to q\\) và khẳng định \\(p\\) xảy ra để kết luận \\(q\\) \\(\\implies\\) Modus ponens. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 1 giây:</strong> Khẳng định vế trước \\(p\\) để suy ra vế sau \\(q\\) là <em>Modus ponens</em>!</li>\n</ul>"
  },
  {
    "id": 716,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Shortest Path</em>)",
    "topic": "Tìm đỉnh được chọn ngay sau \\(E\\) trong thuật toán Dijkstra từ \\(A\\) đến \\(Z\\).",
    "cheat": "• Bước 1: Chọn <code>A (0)</code> \\(\\to B=2, C=7\\)<br>• Bước 2: Chọn <code>B (2)</code> \\(\\to C=\\min(7,6)=6,\\ D=7,\\ E=5\\)<br>• Bước 3: Chọn <code>E (5)</code> \\(\\to C=\\min(6,8)=6,\\ D=\\min(7,7)=7,\\ Z=8\\)<br>• Bước 4 (ngay sau \\(E\\)): Đỉnh nhỏ nhất chưa thăm là <strong><code>C</code> (6)</strong>! \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Dijkstra's algorithm</span> to find the shortest path from \\(A\\) to \\(Z\\). What is the <span class='kw' data-k='2'>next chosen vertex after \\(E\\)</span>?<br>(See picture)</p>\n<svg width=\"320\" height=\"170\" viewBox=\"0 0 320 170\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"35\" y1=\"85\" x2=\"100\" y2=\"30\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"85\" x2=\"100\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"30\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"140\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"30\" x2=\"285\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"140\" x2=\"285\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <circle cx=\"35\" cy=\"85\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"100\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"100\" cy=\"140\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"210\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"210\" cy=\"140\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"285\" cy=\"85\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <text x=\"20\" y=\"89\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n  <text x=\"95\" y=\"18\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n  <text x=\"85\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n  <text x=\"210\" y=\"18\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n  <text x=\"218\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n  <text x=\"296\" y=\"89\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">Z</text>\n  <text x=\"60\" y=\"50\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"58\" y=\"125\" font-size=\"12\" fill=\"#0f172a\">7</text>\n  <text x=\"86\" y=\"89\" font-size=\"12\" fill=\"#0f172a\">4</text>\n  <text x=\"155\" y=\"22\" font-size=\"12\" fill=\"#0f172a\">5</text>\n  <text x=\"145\" y=\"95\" font-size=\"12\" fill=\"#0f172a\">3</text>\n  <text x=\"155\" y=\"156\" font-size=\"12\" fill=\"#0f172a\">3</text>\n  <text x=\"196\" y=\"89\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"255\" y=\"52\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"255\" y=\"125\" font-size=\"12\" fill=\"#0f172a\">3</text>\n</svg>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm đường đi ngắn nhất từ \\(A\\) đến \\(Z\\). <span class='kw' data-k='2'>Đỉnh được chọn ngay sau \\(E\\)</span> là đỉnh nào?</p>",
    "options": {
      "A": "The vertex C",
      "B": "The vertex D",
      "C": "The vertex Z",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Đỉnh C",
      "B": "Đỉnh D",
      "C": "Đỉnh Z",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau khi cố định \\(E (5)\\), các đỉnh chưa thăm có nhãn là \\(C = 6,\\ D = 7,\\ Z = 8\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nhãn nhỏ nhất thuộc về đỉnh <strong>C</strong> (6). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng nhảy thẳng tới D hay Z:</strong> Dijkstra luôn lấy đỉnh có tổng khoảng cách từ <code>A</code> nhỏ nhất trên toàn bộ tập chưa thăm (<code>C=6 &lt; D=7 &lt; Z=8</code>)!</li>\n</ul>"
  },
  {
    "id": 717,
    "code": "[C4-PRN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Pseudorandom Numbers</em>)",
    "topic": "Tìm \\(x_2\\) và \\(x_4\\) trong dãy đồng dư tuyến tính biết \\(x_3 = 9\\).",
    "cheat": "Với \\(x_{n+1} = (3x_n + 4) \\bmod 16\\) và \\(x_3 = 9\\):<br>• Tìm \\(x_4\\): \\(x_4 = (3 \\cdot 9 + 4) \\bmod 16 = 31 \\bmod 16 = \\mathbf{15}\\)<br>• Tìm \\(x_2\\): \\(3x_2 + 4 \\equiv 9 \\pmod{16} \\implies 3x_2 \\equiv 5 \\pmod{16}\\). Thử \\(x_2 = \\mathbf{7}\\): \\(3(7)+4 = 25 \\equiv 9 \\pmod{16}\\)!<br>\\(\\implies\\) <strong><code>7 and 15</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(\\{x_n\\}\\) be a sequence of <span class='kw' data-k='1'>pseudorandom numbers</span> such that<br>\\(x_{n+1} = (3x_n + 4) \\bmod 16\\) for \\(n > 0\\)<br>Suppose \\(x_3 = 9\\). Find <span class='kw' data-k='2'>\\(x_2\\) and \\(x_4\\)</span>.</p>",
    "viQ": "<p>Cho dãy <span class='kw' data-k='1'>số giả ngẫu nhiên</span> \\(x_{n+1} = (3x_n + 4) \\bmod 16\\) với \\(x_3 = 9\\). Tìm <span class='kw' data-k='2'>\\(x_2\\) và \\(x_4\\)</span>.</p>",
    "options": {
      "A": "7 and 1",
      "B": "6 and 15",
      "C": "3 and 15",
      "D": "7 and 15",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính xuôi \\(x_4\\) trực tiếp từ \\(x_3\\), và giải phương trình đồng dư bậc nhất tìm \\(x_2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x_4 = (27 + 4) \\bmod 16 = 15\\).</li>\n<li>\\(3x_2 \\equiv 5 \\pmod{16} \\implies x_2 \\equiv 11 \\cdot 5 = 55 \\equiv 7 \\pmod{16}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh:</strong> Thay các giá trị \\(x_2\\) ở đáp án (7, 6, 3) vào \\((3x_2 + 4) \\bmod 16\\) xem số nào ra đúng 9!</li>\n</ul>"
  },
  {
    "id": 718,
    "code": "[C10-GRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Cycle Graphs</em>)",
    "topic": "Tính chất của đồ thị chu trình \\(C_n\\).",
    "cheat": "Đồ thị chu trình \\(C_n\\) (\\(n \\ge 3\\)) có:<br>• (i) \\(n\\) đỉnh (Đúng)<br>• (ii) \\(n\\) cạnh (Đúng)<br>• (iii) Bậc mỗi đỉnh bằng 2 (Đúng)<br>\\(\\implies\\) <strong>(i), (ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Consider the following statements:<br>(i) \\(C_n\\) has \\(n\\) vertices.<br>(ii) \\(C_n\\) has \\(n\\) edges.<br>(iii) The degree of each vertex in \\(C_n\\) is 2.<br>Choose the <span class='kw' data-k='1'>correct statement(s)</span>:</p>",
    "viQ": "<p>Xét các phát biểu về đồ thị chu trình \\(C_n\\) trên. Chọn <span class='kw' data-k='1'>các phát biểu đúng</span>:</p>",
    "options": {
      "A": "(i)",
      "B": "(i) and (ii)",
      "C": "(i) and (iii)",
      "D": "(ii) and (iii)",
      "E": "(i), (ii) and (iii)"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị chu trình \\(C_n\\) gồm \\(n\\) đỉnh nối thành một vòng khép kín \\(n\\) cạnh, mọi đỉnh đều có bậc 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả 3 phát biểu (i), (ii), (iii) đều đúng. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng nhầm \\(C_n\\) với \\(W_n\\) (\\(W_n\\) có \\(n+1\\) đỉnh và \\(2n\\) cạnh).</li>\n</ul>"
  },
  {
    "id": 719,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch biểu thức lượng từ \\(\\forall x \\forall z \\exists y ((x \\ne z) \\to \\neg(T(x, y) \\land T(z, y)))\\) sang tiếng Anh.",
    "cheat": "• \\(\\forall x \\forall z (x \\ne z \\to \\dots)\\): <em>\"Với mọi 2 sinh viên khác nhau...\"</em><br>• \\(\\exists y\\): <em>\"...tồn tại một món ăn (cuisine)...\"</em><br>• \\(\\neg(T(x, y) \\land T(z, y))\\): <em>\"...mà không phải cả hai cùng thích\"</em> (tức <strong>một trong hai người không thích</strong>: <em>\"either of them does not like\"</em>)!<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(T(x, y)\\) mean that \"student \\(x\\) likes cuisine \\(y\\)\".<br><span class='kw' data-k='1'>Translate</span> the logical expression<br>\\(\\forall x \\forall z \\exists y ((x \\ne z) \\to \\neg(T(x, y) \\land T(z, y)))\\)<br>into a sentence.</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> biểu thức logic \\(\\forall x \\forall z \\exists y ((x \\ne z) \\to \\neg(T(x, y) \\land T(z, y)))\\) sang câu tự nhiên.</p>",
    "options": {
      "A": "Any two different students will like the same cuisine.",
      "B": "There exists two different students who don't like the same cuisine.",
      "C": "For every two different students, there will be a cuisine either of them does not like.",
      "D": "For every two different students, there will be a cuisine they both don't like.",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Hai sinh viên khác nhau bất kỳ đều thích cùng một món ăn.",
      "B": "Tồn tại hai sinh viên khác nhau không thích cùng một món ăn.",
      "C": "Với mọi hai sinh viên khác nhau, có ít nhất một món ăn mà một trong hai người không thích.",
      "D": "Với mọi hai sinh viên khác nhau, có một món ăn mà cả hai đều không thích.",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo De Morgan: \\(\\neg(T(x, y) \\land T(z, y)) \\equiv \\neg T(x, y) \\lor \\neg T(z, y)\\) (ít nhất một trong hai người không thích \\(y\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg T(x,y) \\lor \\neg T(z,y)\\) khớp chính xác với <em>\"either of them does not like\"</em> ở C. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn D:</strong> <em>\"they both don't like\"</em> là \\(\\neg T(x,y) \\land \\neg T(z,y)\\) (phép hội, không phải phủ định của phép hội)!</li>\n</ul>"
  },
  {
    "id": 720,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Division Algorithm</em>)",
    "topic": "Tính thương và số dư nguyên dương của phép chia số âm: \\(-112 \\operatorname{div} 19\\) và \\(-112 \\bmod 19\\).",
    "cheat": "Theo định lý chia Euclid, số dư \\(r\\) phải thỏa \\(0 \\le r < 19\\):<br>\\(-112 = \\mathbf{-6} \\times 19 + \\mathbf{2}\\) (vì \\(-114 + 2 = -112\\))<br>\\(\\implies\\) Thương = <strong><code>-6</code></strong>, Số dư = <strong><code>2</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Calculate <span class='kw' data-k='1'>\\(-112 \\div 19\\) and \\(-112 \\bmod 19\\)</span></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>\\(-112 \\operatorname{div} 19\\) và \\(-112 \\bmod 19\\)</span>.</p>",
    "options": {
      "A": "-5 and -17",
      "B": "-6 and 2",
      "C": "6 and 2",
      "D": "5 and 17"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong Toán rời rạc (Rosen), phép chia \\(a = q \\cdot d + r\\) luôn chọn thương \\(q = \\lfloor a / d \\rfloor\\) để số dư \\(r\\) không âm (\\(0 \\le r < d\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor -112 / 19 \\rfloor = \\lfloor -5.89 \\rfloor = -6\\), và \\(r = -112 - (-6)\\cdot 19 = 2\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn A (<code>-5 and -17</code>):</strong> Số dư trong phép toán <code>mod</code> của Rosen không bao giờ âm!</li>\n</ul>"
  },
  {
    "id": 721,
    "code": "[C2-SUM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Harmonic Numbers</em>)",
    "topic": "Tính số điều hòa \\(H(4)\\) và biểu thức \\(H(k+1)\\).",
    "cheat": "• \\(H(4) = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{12 + 6 + 4 + 3}{12} = \\mathbf{\\frac{25}{12}}\\)<br>• \\(H(k+1) = 1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{k} + \\frac{1}{k+1}\\)<br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>harmonic numbers</span> \\(H_j,\\ j = 1, 2, 3, \\dots\\), are defined by \\(H_j = 1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{j}\\).<br><span class='kw' data-k='2'>\\(H(4)\\) and \\(H(k+1)\\)</span> are ____________</p>",
    "viQ": "<p>Số điều hòa định nghĩa bởi \\(H_j = 1 + \\frac{1}{2} + \\dots + \\frac{1}{j}\\). Giá trị <span class='kw' data-k='2'>\\(H(4)\\) và \\(H(k+1)\\)</span> là ____________</p>",
    "options": {
      "A": "(i) \\(\\frac{21}{12}\\) and \\(1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{k} + \\frac{1}{k+1}\\)",
      "B": "(ii) \\(\\frac{25}{12}\\) and \\(1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{k-1} + \\frac{1}{k}\\)",
      "C": "(iii) \\(\\frac{25}{12}\\) and \\(1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{k-1} + \\frac{1}{k+2}\\)",
      "D": "(iv) \\(\\frac{25}{12}\\) and \\(1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{k} + \\frac{1}{k+1}\\)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay \\(j = 4\\) và \\(j = k + 1\\) trực tiếp vào định nghĩa tổng điều hòa.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(H(4) = \\frac{25}{12}\\) và \\(H(k+1)\\) kết thúc ở số hạng \\(\\frac{1}{k+1}\\), khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra cả hai vế: (i) sai tổng \\(\\frac{21}{12}\\), (ii) dừng ở \\(\\frac{1}{k}\\), (iii) nhảy cóc tới \\(\\frac{1}{k+2}\\).</li>\n</ul>"
  },
  {
    "id": 722,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Master Theorem</em>)",
    "topic": "Đánh giá Big-O bằng Định lý Thợ cho \\(f(n) = 7f(n/2) + 15n^2/4\\).",
    "cheat": "Áp dụng Định lý Thợ với \\(a = 7,\\ b = 2,\\ d = 2\\):<br>So sánh \\(a = 7\\) với \\(b^d = 2^2 = 4\\):<br>Vì \\(a > b^d\\) (\\(7 > 4\\)) \\(\\implies f(n) = \\mathbf{O(n^{\\log_2 7})}\\) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Suppose that<br>\\[f(n) = 7f(n/2) + 15n^2/4,\\]<br>when \\(n\\) is an even positive integer.<br>Give the <span class='kw' data-k='1'>best big-O estimate</span> for \\(f(n)\\) if \\(f\\) is an increasing function.</p><p>(i) \\(O(n^7)\\)<br>(ii) \\(O(n^2)\\)<br>(iii) \\(O(n^2 \\log n)\\)<br>(iv) \\(O(n^{\\log_2 7})\\)</p>",
    "viQ": "<p>Cho \\(f(n) = 7f(n/2) + 15n^2/4\\). Đưa ra <span class='kw' data-k='1'>đánh giá Big-O tốt nhất</span> cho \\(f(n)\\).</p>",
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
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý Thợ (<em>Master Theorem</em>) cho \\(f(n) = a f(n/b) + c n^d\\): nếu \\(a > b^d\\) thì \\(f(n) = O(n^{\\log_b a})\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = 7 > b^d = 2^2 = 4 \\implies f(n) = O(n^{\\log_2 7})\\), khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ quy tắc 3 trường hợp:</strong> \\(a < b^d \\to O(n^d)\\); \\(a = b^d \\to O(n^d \\log n)\\); \\(a > b^d \\to O(n^{\\log_b a})\\).</li>\n</ul>"
  },
  {
    "id": 723,
    "code": "[C2-SUM-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Summations</em>)",
    "topic": "Tính tổng \\(\\sum_{i=1}^{99} i(i+1)\\).",
    "cheat": "Công thức bỏ túi:<br>\\[\\sum_{i=1}^{n} i(i+1) = \\frac{n(n+1)(n+2)}{3}\\]<br>Thay \\(n = 99\\): \\(\\frac{99 \\times 100 \\times 101}{3} = 33 \\times 101 \\times 100 = \\mathbf{333{,}300}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p><span class='kw' data-k='1'>Compute</span> \\(\\displaystyle\\sum_{i=1}^{99} i(i+1)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính</span> \\(\\displaystyle\\sum_{i=1}^{99} i(i+1)\\).</p>",
    "options": {
      "A": "333333",
      "B": "333400",
      "C": "333300",
      "D": "343400"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng tổng sai phân (<em>telescoping</em>): \\(i(i+1) = \\frac{1}{3}[i(i+1)(i+2) - (i-1)i(i+1)]\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{i=1}^{99} i(i+1) = \\frac{99 \\cdot 100 \\cdot 101}{3} = 33 \\cdot 10100 = 333300\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 2 chữ số tận cùng:</strong> Có nhân với <code>100</code> nên kết quả chắc chắn tận cùng bằng <code>00</code> (loại ngay A)!</li>\n</ul>"
  },
  {
    "id": 724,
    "code": "[C1-PRP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Kiểm tra mệnh đề hằng đúng (<em>tautology</em>).",
    "cheat": "• <strong>(i)</strong> \\([p \\lor (p \\to q)] \\to q\\): Vì \\(p \\lor (\\neg p \\lor q) \\equiv \\mathbf{T}\\), nên \\(\\mathbf{T} \\to q \\equiv q\\) (Sai khi \\(q = F\\), không phải hằng đúng!).<br>• <strong>(ii)</strong> \\([p \\land (p \\to q)] \\to q\\): Chính là quy tắc <strong>Modus Ponens</strong> \\(\\implies\\) <strong>Hằng đúng!</strong><br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which propositions are <span class='kw' data-k='1'>tautology</span>?</p><p>(i) \\([p \\lor (p \\to q)] \\to q\\)<br>(ii) \\([p \\land (p \\to q)] \\to q\\)</p>",
    "viQ": "<p>Mệnh đề nào là <span class='kw' data-k='1'>hằng đúng</span> (<em>tautology</em>)?</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "C": "(i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\([p \\land (p \\to q)] \\to q\\) là dạng mệnh đề của quy tắc suy luận Modus Ponens, luôn đúng với mọi chân trị \\(p, q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai khi \\(p = F, q = F\\). (ii) Luôn đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 1 giây:</strong> Dấu hội \\(\\land\\) cho ra Modus Ponens (hằng đúng), còn dấu tuyển \\(\\lor\\) thì không!</li>\n</ul>"
  },
  {
    "id": 725,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>m-ary Trees</em>)",
    "topic": "Tính tổng số đỉnh của cây 4-phân đầy đủ có 50 đỉnh trong.",
    "cheat": "Áp dụng công thức cây \\(m\\)-phân đầy đủ với \\(m = 4,\\ i = 50\\):<br>\\[n = m \\cdot i + 1 = 4 \\times 50 + 1 = \\mathbf{201}\\]<br>\\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>vertices</span> in a <span class='kw' data-k='2'>full 4-ary tree</span> with <span class='kw' data-k='3'>50 internal vertices</span>?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây 4-phân đầy đủ</span> có <span class='kw' data-k='3'>50 đỉnh trong</span> thì có bao nhiêu <span class='kw' data-k='1'>đỉnh</span>?</p>",
    "options": {
      "A": "50",
      "B": "201",
      "C": "54",
      "D": "None of the other choices is correct",
      "E": "200"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong cây \\(m\\)-phân đầy đủ có \\(i\\) đỉnh trong, mỗi đỉnh trong có đúng \\(m\\) con và chỉ có gốc không phải con của đỉnh nào: \\(n = m\\cdot i + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = 4 \\times 50 + 1 = 201\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng quên +1 cho đỉnh gốc (bẫy E):</strong> \\(4 \\times 50 = 200\\) mới chỉ là tổng số đỉnh con, phải cộng thêm 1 gốc thành <code>201</code>!</li>\n</ul>"
  },
  {
    "id": 726,
    "code": "[C10-MST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Minimum Spanning Tree</em>)",
    "topic": "Tìm cạnh cuối cùng được thêm vào cây khung nhỏ nhất khi chạy thuật toán Prim.",
    "cheat": "Chạy Prim bắt đầu từ đỉnh <code>A</code> (bỏ qua khuyên <code>C–C</code>):<br>1. <strong><code>AD</code> (5)</strong> \\(\\to \\{A, D\\}\\)<br>2. <strong><code>AC</code> (7)</strong> \\(\\to \\{A, D, C\\}\\)<br>3. <strong><code>CF</code> (9)</strong> \\(\\to \\{A, D, C, F\\}\\)<br>4. <strong><code>CE</code> (10)</strong> \\(\\to \\{A, D, C, F, E\\}\\)<br>5. <strong><code>BE</code> (6)</strong> \\(\\to \\{A, D, C, F, E, B\\}\\) (Cạnh cuối cùng!)<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>If using the <span class='kw' data-k='1'>Prim's algorithm</span> to find a minimum spanning tree \\(T\\) from the graph below, which edge is <span class='kw' data-k='2'>added to \\(T\\) in the last step</span>?</p>\n<svg width=\"310\" height=\"190\" viewBox=\"0 0 310 190\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <path d=\"M 90 60 Q 155 5 245 48\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <path d=\"M 102 135 C 72 178 132 178 102 135\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"25\" y1=\"95\" x2=\"90\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"25\" y1=\"95\" x2=\"102\" y2=\"135\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"90\" y1=\"60\" x2=\"165\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"90\" y1=\"60\" x2=\"102\" y2=\"135\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"165\" y1=\"60\" x2=\"245\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"165\" y1=\"60\" x2=\"102\" y2=\"135\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"165\" y1=\"60\" x2=\"215\" y2=\"128\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"102\" y1=\"135\" x2=\"215\" y2=\"128\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"245\" y1=\"48\" x2=\"215\" y2=\"128\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"25\" cy=\"95\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"60\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"165\" cy=\"60\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"245\" cy=\"48\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"102\" cy=\"135\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"215\" cy=\"128\" r=\"11\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <text x=\"25\" y=\"99\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">F</text>\n  <text x=\"90\" y=\"64\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n  <text x=\"165\" y=\"64\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">B</text>\n  <text x=\"245\" y=\"52\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">D</text>\n  <text x=\"102\" y=\"139\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">C</text>\n  <text x=\"215\" y=\"132\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">E</text>\n  <text x=\"170\" y=\"23\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n  <text x=\"48\" y=\"70\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">10</text>\n  <text x=\"53\" y=\"128\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">9</text>\n  <text x=\"128\" y=\"54\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">12</text>\n  <text x=\"202\" y=\"47\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">16</text>\n  <text x=\"102\" y=\"98\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">7</text>\n  <text x=\"142\" y=\"106\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">15</text>\n  <text x=\"196\" y=\"88\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">6</text>\n  <text x=\"237\" y=\"94\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">15</text>\n  <text x=\"160\" y=\"146\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">10</text>\n  <text x=\"80\" y=\"172\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">8</text>\n</svg>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm cây khung nhỏ nhất \\(T\\) của đồ thị trên, cạnh nào <span class='kw' data-k='2'>được thêm vào \\(T\\) ở bước cuối cùng</span>?</p>",
    "options": {
      "A": "CE",
      "B": "CF",
      "C": "BE",
      "D": "DE"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán Prim chuẩn bắt đầu từ đỉnh <code>A</code>, mỗi bước chọn cạnh nhẹ nhất nối một đỉnh trong cây hiện tại với một đỉnh bên ngoài (bỏ qua khuyên <code>C–C</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự 5 cạnh được thêm: <code>AD (5)</code> \\(\\to\\) <code>AC (7)</code> \\(\\to\\) <code>CF (9)</code> \\(\\to\\) <code>CE (10)</code> \\(\\to\\) <strong><code>BE (6)</code></strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng nhầm với Kruskal:</strong> Trong Prim từ <code>A</code>, phải đi qua cầu nối <code>CE (10)</code> ở bước 4 trước thì mới chạm tới được <code>BE (6)</code> ở bước 5!</li>\n</ul>"
  },
  {
    "id": 727,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Expression Trees</em>)",
    "topic": "Chuyển biểu thức tiền tố (<em>Prefix</em>) sang hậu tố (<em>Postfix</em>).",
    "cheat": "Biểu thức tiền tố: <code>+ * 3 + x y ↑ - x y 2</code><br>Dịch sang trung tố: <code>3 * (x + y) + (x - y) ↑ 2</code><br>Chuyển sang hậu tố:<br>• <code>3 * (x + y)</code> \\(\\to\\) <code>3 x y + *</code><br>• <code>(x - y) ↑ 2</code> \\(\\to\\) <code>x y - 2 ↑</code><br>Ghép với dấu <code>+</code> cuối: <strong><code>3 x y + * x y - 2 ↑ +</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>prefix notation</span> of some expression<br><code>+ * 3 + x y ↑ - x y 2</code><br>Find the <span class='kw' data-k='2'>postfix notation</span>.</p><p>(i) <code>3 x y + * x y - 2 ↑ +</code><br>(ii) <code>3 * + x + y + x - y ↑ 2</code><br>(iii) <code>x 3 y + * x y - 2 ↑ +</code></p>",
    "viQ": "<p>Cho biểu thức <span class='kw' data-k='1'>tiền tố</span> <code>+ * 3 + x y ↑ - x y 2</code>. Tìm dạng <span class='kw' data-k='2'>hậu tố</span> tương ứng.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chuyển từ tiền tố về cây biểu thức (hoặc trung tố), giữ nguyên thứ tự toán hạng từ trái sang phải, rồi đẩy toán tử ra sau hai toán hạng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trung tố là \\(3(x+y) + (x-y)^2\\) \\(\\implies\\) hậu tố là <code>3 x y + * x y - 2 ↑ +</code>, khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo giữ thứ tự toán hạng:</strong> Tiền tố, trung tố và hậu tố luôn giữ nguyên thứ tự xuất hiện của các biến/số (<code>3, x, y, x, y, 2</code>) — loại ngay (iii) vì đảo <code>x 3</code>!</li>\n</ul>"
  },
  {
    "id": 728,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Expression Trees</em>)",
    "topic": "Chuyển biểu thức trung tố <code>[x + ((y - 5) * 4)] ↑ 3</code> sang hậu tố.",
    "cheat": "Làm từ trong ngoặc ra ngoài:<br>• <code>y - 5</code> \\(\\to\\) <code>y 5 -</code><br>• <code>(y - 5) * 4</code> \\(\\to\\) <code>y 5 - 4 *</code><br>• <code>x + (...)</code> \\(\\to\\) <code>x y 5 - 4 * +</code><br>• <code>[...] ↑ 3</code> \\(\\to\\) <strong><code>x y 5 - 4 * + 3 ↑</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>postfix notation</span> for the expression <code>[x + ((y - 5) * 4)] ↑ 3</code></p>",
    "viQ": "<p>Tìm dạng <span class='kw' data-k='1'>hậu tố</span> của biểu thức <code>[x + ((y - 5) * 4)] ↑ 3</code>.</p>",
    "options": {
      "A": "x + y - 5 * 4 ↑ 3",
      "B": "x 5 y - 4 * + ↑ 3",
      "C": "x y 5 - 4 * + 3 ↑",
      "D": "None of these other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong ký pháp hậu tố, không cần dấu ngoặc và toán tử luôn đứng ngay sau hai toán hạng của nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự toán hạng là <code>x, y, 5, 4, 3</code> và các toán tử lần lượt là <code>-, *, +, ↑</code> \\(\\implies\\) <code>x y 5 - 4 * + 3 ↑</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Loại ngay A và B:</strong> Hậu tố không có dấu <code>+</code> ở giữa như A, và không đảo thứ tự <code>y 5</code> thành <code>5 y</code> như B!</li>\n</ul>"
  },
  {
    "id": 729,
    "code": "[C10-GRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Hypercube Graphs</em>)",
    "topic": "Số đỉnh và số cạnh của đồ thị \\(n\\)-lập phương \\(Q_n\\).",
    "cheat": "Đồ thị \\(Q_n\\) có:<br>• Số đỉnh: \\(x = \\mathbf{2^n}\\)<br>• Số cạnh: \\(y = \\mathbf{n \\cdot 2^{n-1}}\\) (mỗi đỉnh trong \\(2^n\\) đỉnh có bậc \\(n\\), nên \\(\\frac{n \\cdot 2^n}{2} = n2^{n-1}\\))<br>\\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>\\(Q_n\\) has <span class='kw' data-k='1'>\\(x\\) vertices and \\(y\\) edges</span>. What are the values of \\(x\\) and \\(y\\)?</p><p>(i) \\(x = 2^n,\\ y = n 2^n\\)<br>(ii) \\(x = 2^n,\\ y = n 2^{n-1}\\)<br>(iii) \\(x = 2^n,\\ y = 2^{n-1}\\)<br>(iv) \\(x = 2^{n-1},\\ y = n 2^{n-1}\\)</p>",
    "viQ": "<p>Đồ thị lập phương \\(Q_n\\) có <span class='kw' data-k='1'>\\(x\\) đỉnh và \\(y\\) cạnh</span>. Giá trị của \\(x\\) và \\(y\\) là gì?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi đỉnh của \\(Q_n\\) ứng với một chuỗi nhị phân độ dài \\(n\\) (có \\(2^n\\) chuỗi) và nối với đúng \\(n\\) đỉnh khác nhau đúng 1 bit (bậc \\(n\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x = 2^n\\), và theo bổ đề bắt tay \\(y = \\frac{n \\cdot 2^n}{2} = n 2^{n-1}\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Kiểm tra nhanh với \\(Q_3\\):</strong> Khối lập phương 3D có 8 đỉnh (\\(2^3\\)) và 12 cạnh (\\(3 \\cdot 2^2 = 12\\)) — chỉ có (ii) khớp!</li>\n</ul>"
  },
  {
    "id": 730,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Binary Search Trees</em>)",
    "topic": "Dựng BST từ câu tiếng Anh và đếm số phép so sánh để tìm từ <code>\"hatched\"</code>.",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[hatched]</strong> lên trục ngang rồi quét từng từ trong câu <em>\"Do not count your chickens before they are hatched\"</em>:<br>1. <code>Do</code> (d &lt; h) → Tường Trái = <code>Do</code> (<strong>1</strong>)<br>2. <code>not</code> (n &gt; h) → Tường Phải = <code>not</code> (<strong>2</strong>)<br>3. <code>count, your, chickens, before, they, are</code> → đều nằm ngoài khung <code>|Do| ... |not|</code> → Bỏ hết!<br>4. <code>hatched</code> → khớp mốc! (<strong>3</strong>)<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Construct a <span class='kw' data-k='1'>binary search tree</span> for the sentence<br><em>\"Do not count your chickens before they are hatched\"</em><br>then find how many <span class='kw' data-k='2'>comparisons</span> are needed to search the word <span class='kw' data-k='3'>\"hatched\"</span>.</p>",
    "viQ": "<p>Dựng <span class='kw' data-k='1'>cây tìm kiếm nhị phân (BST)</span> cho câu <em>\"Do not count your chickens before they are hatched\"</em>, rồi tìm số <span class='kw' data-k='2'>phép so sánh</span> cần thiết để tìm từ <span class='kw' data-k='3'>\"hatched\"</span>.</p>",
    "options": {
      "A": "4",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "5",
      "E": "2"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>hatched</code>, Phải nếu &gt; <code>hatched</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>hatched</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>hatched</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>hatched</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>hatched</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>hatched</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>Do</code></td><td>Nhỏ hơn (<code>D &lt; H</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|Do| &lt; [hatched] &lt; ...</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>not</code></td><td>Lớn hơn (<code>N &gt; H</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>count</code></td><td>Nhỏ hơn (<code>C &lt; H</code>)</td><td>So tường Trái <code>Do</code>: <code>count &lt; Do</code> (<code>C &lt; D</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>4</td><td><code>your</code></td><td>Lớn hơn (<code>Y &gt; H</code>)</td><td>So tường Phải <code>not</code>: <code>your &gt; not</code> (<code>Y &gt; N</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>5</td><td><code>chickens</code></td><td>Nhỏ hơn (<code>C &lt; H</code>)</td><td>So tường Trái <code>Do</code>: <code>chickens &lt; Do</code> (<code>C &lt; D</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>6</td><td><code>before</code></td><td>Nhỏ hơn (<code>B &lt; H</code>)</td><td>So tường Trái <code>Do</code>: <code>before &lt; Do</code> (<code>B &lt; D</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>7</td><td><code>they</code></td><td>Lớn hơn (<code>T &gt; H</code>)</td><td>So tường Phải <code>not</code>: <code>they &gt; not</code> (<code>T &gt; N</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>8</td><td><code>are</code></td><td>Nhỏ hơn (<code>A &lt; H</code>)</td><td>So tường Trái <code>Do</code>: <code>are &lt; Do</code> (<code>A &lt; D</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>2</strong></td></tr>\n<tr><td>9</td><td><code>hatched</code></td><td><strong>Trùng khớp</strong> (<code>hatched == hatched</code>)</td><td>Nằm trong khung <code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|Do| &lt; [hatched] &lt; |not|</code></td><td><strong>3</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">are   before   chickens   count   |Do|        [hatched]   |not|       they   your\nBỏ    Bỏ       Bỏ         Bỏ      T.Trái(1)   MỐC(3)      T.Phải(2)   Bỏ     Bỏ  </pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>3</strong> lần lập/kéo tường (tính cả lần khớp mốc) \\(\\implies\\) <strong>Chọn C. 3</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ thứ tự chữ cái:</strong> <code>d &lt; h &lt; n</code>, nên <code>hatched</code> nằm ngay bên trái của <code>not</code> (mức 2 \\(\\implies 2 + 1 = 3\\) phép so sánh)!</li>\n</ul>"
  },
  {
    "id": 731,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Nhận diện các thuật toán đệ quy trong 4 thủ tục cho trước.",
    "cheat": "• (i) <code>tt1</code>, (iii) <code>tt3</code>: dùng vòng lặp <code>for</code> (thuật toán lặp).<br>• <strong>(ii) <code>tt2</code></strong> gọi lại <code>tt2(x, n-1)</code> và <strong>(iv) <code>tt4</code></strong> gọi lại <code>tt4(n-1)</code> \\(\\implies\\) <strong>Thuật toán đệ quy!</strong><br>\\(\\implies\\) <strong>(ii), (iv)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following procedures are <span class='kw' data-k='1'>recursive algorithms</span>?</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:12.5px;\">(i) procedure tt1(x: int, n: positive int)\n    d := 0\n    for i := 1 to n do\n        d := d + x\n    print(d)\n\n(ii) procedure tt2(x: int, n: positive int)\n    If n = 1 then tt2(x, n) := x\n    else tt2(x, n) := tt2(x, n - 1) + x\n\n(iii) procedure tt3(n: positive int)\n    s := 0\n    For i := 1 to n do\n        s := s + n\n    Print(s)\n\n(iv) procedure tt4(n: positive int)\n    If n = 1 then tt4(n) := 1\n    else tt4(n) := tt4(n - 1) + n;</pre>",
    "viQ": "<p>Thủ tục nào sau đây là <span class='kw' data-k='1'>thuật toán đệ quy</span>?</p>",
    "options": {
      "A": "(iii), (iv)",
      "B": "(i), (ii)",
      "C": "(ii), (iv)",
      "D": "(i), (iii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán đệ quy tự gọi lại chính nó trên đầu vào có kích thước nhỏ hơn (như <code>n - 1</code>) và có điểm dừng (<code>n = 1</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>tt2</code> và <code>tt4</code> gọi đệ quy chính nó; <code>tt1</code> và <code>tt3</code> dùng vòng lặp <code>for</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đọc kỹ đề hỏi <em>recursive</em> (đệ quy) hay <em>iterative</em> (lặp, như Câu 743)!</li>\n</ul>"
  },
  {
    "id": 732,
    "code": "[C2-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sequences</em>)",
    "topic": "Tìm 4 số hạng đầu của cấp số nhân có \\(a = 5,\\ r = -2\\).",
    "cheat": "Nhân liên tiếp với công bội \\(r = -2\\) từ \\(a_0 = 5\\):<br>\\(a_0 = 5,\\ a_1 = -10,\\ a_2 = 20,\\ a_3 = -40\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(\\{a_n\\}\\) be a <span class='kw' data-k='1'>geometric progression</span> with the initial term \\(a = 5\\) and the common ratio \\(r = -2\\). If we start at \\(n = 0\\), find the <span class='kw' data-k='2'>first four terms</span> \\(a_0, a_1, a_2, a_3\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>cấp số nhân</span> \\(\\{a_n\\}\\) với số hạng đầu \\(a = 5\\) và công bội \\(r = -2\\). Tìm <span class='kw' data-k='2'>4 số hạng đầu</span> \\(a_0, a_1, a_2, a_3\\).</p>",
    "options": {
      "A": "\\(5, -10, 20, -40\\)",
      "B": "\\(5, -10, -20, -40\\)",
      "C": "\\(5, 3, 1, -1\\)",
      "D": "\\(-10, 20, -40, 80\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cấp số nhân: \\(a_n = a \\cdot r^n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_0 = 5,\\ a_1 = -10,\\ a_2 = 20,\\ a_3 = -40\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ đổi dấu đan xen:</strong> Khi \\(r < 0\\), các số hạng phải đan dấu dương–âm–dương–âm (loại ngay B)!</li>\n</ul>"
  },
  {
    "id": 733,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Inclusion-Exclusion</em>)",
    "topic": "Tính số người dùng Spotify hoặc iTunes bằng nguyên lý bù trừ.",
    "cheat": "\\(|S \\cup I| = |S| + |I| - |S \\cap I| = 650 + 450 - 150 = \\mathbf{950}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>In a survey of 1250 people, 650 used Spotify to listen to music and 450 used iTunes to listen to music; of these, 150 used both. How many people used <span class='kw' data-k='1'>either Spotify or iTunes</span>?</p>",
    "viQ": "<p>Trong khảo sát 1250 người, có 650 người dùng Spotify, 450 người dùng iTunes và 150 người dùng cả hai. Có bao nhiêu người dùng <span class='kw' data-k='1'>Spotify hoặc iTunes</span>?</p>",
    "options": {
      "A": "1100",
      "B": "850",
      "C": "1200",
      "D": "950",
      "E": "1050",
      "F": "900"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nguyên lý bù trừ: \\(|S \\cup I| = |S| + |I| - |S \\cap I|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(650 + 450 - 150 = 950\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đọc kỹ câu hỏi:</strong> Hỏi <em>dùng Spotify hoặc iTunes</em> (tính \\(|S \\cup I| = 950\\)), không hỏi số người không dùng cái nào (\\(1250 - 950 = 300\\))!</li>\n</ul>"
  },
  {
    "id": 734,
    "code": "[C2-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sequences</em>)",
    "topic": "Tìm quy luật sai phân và tính \\(a_7\\) cho dãy \\(3, 5, 8, 12, 17, \\dots\\)",
    "cheat": "Hiệu liên tiếp tăng dần: <code>+2, +3, +4, +5, ...</code><br>• \\(a_0 = 3,\\ a_1 = 5,\\ a_2 = 8,\\ a_3 = 12,\\ a_4 = 17\\)<br>• \\(a_5 = 17 + 6 = 23\\)<br>• \\(a_6 = 23 + 7 = 30\\)<br>• \\(a_7 = 30 + 8 = \\mathbf{38}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Consider the sequence \\(\\{a_n\\} = 3, 5, 8, 12, 17\\dots\\), assuming that the pattern of the first few terms continues. If we start at \\(n = 0\\), what is <span class='kw' data-k='1'>\\(a_7\\)</span>?</p>",
    "viQ": "<p>Xét dãy \\(\\{a_n\\} = 3, 5, 8, 12, 17\\dots\\) bắt đầu từ \\(n = 0\\). Giá trị <span class='kw' data-k='1'>\\(a_7\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "38",
      "B": "47",
      "C": "30",
      "D": "None of the others",
      "E": "42"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy luật: \\(a_n = a_{n-1} + (n + 1)\\) với \\(a_0 = 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_4 = 17\\), \\(a_5 = 23\\), \\(a_6 = 30\\), \\(a_7 = 38\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận chỉ số bắt đầu \\(n = 0\\):</strong> Phần tử đầu <code>3</code> là \\(a_0\\) (nên <code>17</code> là \\(a_4\\)), nếu đếm nhầm từ \\(n = 1\\) sẽ ra \\(a_6 = 30\\) (bẫy C)!</li>\n</ul>"
  },
  {
    "id": 735,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Tree Terminology</em>)",
    "topic": "Đếm số tổ tiên (<em>ancestors</em>) của đỉnh \\(d\\) trong cây có gốc.",
    "cheat": "Trong hình, đỉnh <code>d</code> là con trực tiếp của gốc <code>a</code>.<br>Tổ tiên của <code>d</code> là các đỉnh nằm trên đường đi từ gốc <code>a</code> tới <code>d</code> (không tính chính <code>d</code>) \\(\\implies\\) chỉ có duy nhất gốc <strong><code>a</code></strong> \\(\\implies\\) <strong><code>1</code></strong> tổ tiên \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>ancestors</span> of the vertex \\(d\\) are there?</p>\n<svg width=\"240\" height=\"175\" viewBox=\"0 0 240 175\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"120\" y1=\"22\" x2=\"65\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"120\" y1=\"22\" x2=\"120\" y2=\"75\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"120\" y1=\"22\" x2=\"178\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"62\" x2=\"40\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"62\" x2=\"65\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"62\" x2=\"90\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"40\" y1=\"110\" x2=\"20\" y2=\"155\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"40\" y1=\"110\" x2=\"40\" y2=\"155\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"40\" y1=\"110\" x2=\"60\" y2=\"155\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"62\" x2=\"155\" y2=\"112\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"62\" x2=\"188\" y2=\"112\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"62\" x2=\"215\" y2=\"112\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"22\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"65\" cy=\"62\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"120\" cy=\"75\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"178\" cy=\"62\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"40\" cy=\"110\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"65\" cy=\"110\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"90\" cy=\"110\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"20\" cy=\"155\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"40\" cy=\"155\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"60\" cy=\"155\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"155\" cy=\"112\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"188\" cy=\"112\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"215\" cy=\"112\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"120\" y=\"13\" font-size=\"11\" font-style=\"italic\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"53\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"108\" y=\"79\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"187\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"27\" y=\"110\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"53\" y=\"113\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">h</text>\n  <text x=\"97\" y=\"113\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"10\" y=\"158\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">i</text>\n  <text x=\"30\" y=\"158\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">n</text>\n  <text x=\"48\" y=\"158\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">k</text>\n  <text x=\"145\" y=\"115\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"176\" y=\"115\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">l</text>\n  <text x=\"221\" y=\"115\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">m</text>\n</svg>",
    "viQ": "<p>Đỉnh \\(d\\) có bao nhiêu <span class='kw' data-k='1'>tổ tiên</span> (<em>ancestors</em>)?</p>",
    "options": {
      "A": "1",
      "B": "0",
      "C": "2",
      "D": "3"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổ tiên (<em>ancestors</em>) của một đỉnh \\(v\\) là các đỉnh (khác \\(v\\)) nằm trên đường đi duy nhất từ gốc đến \\(v\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đường đi từ gốc đến \\(d\\) là \\(a \\to d\\), nên tổ tiên duy nhất của \\(d\\) là \\(a\\) (1 đỉnh). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Số tổ tiên của một đỉnh bằng đúng <strong>mức (level)</strong> của đỉnh đó!</li>\n</ul>"
  },
  {
    "id": 736,
    "code": "[C4-BAS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Base Conversion</em>)",
    "topic": "Đổi số thập lục phân \\((D0A)_{16}\\) sang nhị phân.",
    "cheat": "Đổi từng chữ số hệ 16 sang cụm 4 bit:<br>• <code>D</code> (13) \\(\\to\\) <code>1101</code><br>• <code>0</code> \\(\\to\\) <code>0000</code><br>• <code>A</code> (10) \\(\\to\\) <code>1010</code><br>Ghép lại: <strong><code>(110100001010)₂</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>binary expansion</span> of <span class='kw' data-k='2'>\\((D0A)_{16}\\)</span></p><p>(i) \\((101100001101)_2\\)<br>(ii) \\((110001010)_2\\)<br>(iii) \\((110100001010)_2\\)<br>(iv) \\((101101101)_2\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu diễn nhị phân</span> của <span class='kw' data-k='2'>\\((D0A)_{16}\\)</span>.</p>",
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
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi chữ số hệ 16 tương ứng với 4 bit nhị phân: \\(D = 13 = 1101_2\\), \\(0 = 0000_2\\), \\(A = 10 = 1010_2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ghép 3 nhóm 4 bit thành \\((110100001010)_2\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ đủ 4 bit cho chữ số <code>0</code> ở giữa:</strong> Không được bỏ bớt các số 0 ở giữa!</li>\n</ul>"
  },
  {
    "id": 737,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Phủ định mệnh đề dạng <em>\"p only if q\"</em>.",
    "cheat": "Câu gốc: <em>\"I will remember (p) <strong>only if</strong> you send me an e-mail (q)\"</em> = <strong>\\(p \\to q\\)</strong>.<br>Phủ định: \\(\\neg(p \\to q) \\equiv p \\land \\neg q\\) = <em>\"You do not send me an e-mail (\\(\\neg q\\)) <strong>but</strong> I remember to send you the address (\\(p\\)).\"</em> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>negation</span> of the statement <em>\"I will remember to send you the address <span class='kw' data-k='2'>only if</span> you send me an e-mail message.\"</em></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>phủ định</span> của phát biểu: <em>\"Tôi sẽ nhớ gửi địa chỉ cho bạn <span class='kw' data-k='2'>chỉ khi</span> bạn gửi cho tôi một email.\"</em></p>",
    "options": {
      "A": "If I will not remember to send you the address, then you do not send me an e-mail message.",
      "B": "You do not send me an e-mail message and I will not remember to send you the address.",
      "C": "If you do not send me an e-mail message, then I will not remember to send you the address.",
      "D": "You do not send me an e-mail message but I remember to send you the address."
    },
    "viOptions": {
      "A": "Nếu tôi không nhớ gửi địa chỉ, thì bạn không gửi email.",
      "B": "Bạn không gửi email và tôi sẽ không nhớ gửi địa chỉ.",
      "C": "Nếu bạn không gửi email, thì tôi sẽ không nhớ gửi địa chỉ.",
      "D": "Bạn không gửi email nhưng tôi vẫn nhớ gửi địa chỉ cho bạn."
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><code>p only if q</code> dịch là \\(p \\to q\\).</li>\n<li>Phủ định của \\(p \\to q\\) là \\(p \\land \\neg q\\) (không phải câu điều kiện <code>If...then</code>!).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(p \\land \\neg q\\) nghĩa là <em>\"bạn không gửi email nhưng tôi vẫn nhớ gửi địa chỉ\"</em>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhận diện 1 giây:</strong> Phủ định của phép kéo theo luôn là một câu <strong>hội (<code>and</code> / <code>but</code>)</strong>, loại ngay hai câu <code>If...then</code> (A, C)!</li>\n</ul>"
  },
  {
    "id": 738,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính ngược \\(f(1)\\) từ \\(f(16) = 125\\) và \\(f(n) = 2f(n/2) + 3\\).",
    "cheat": "Giải ngược từ \\(n = 16 \\to 8 \\to 4 \\to 2 \\to 1\\):<br>• \\(f(8) = (125 - 3)/2 = 61\\)<br>• \\(f(4) = (61 - 3)/2 = 29\\)<br>• \\(f(2) = (29 - 3)/2 = 13\\)<br>• \\(f(1) = (13 - 3)/2 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Suppose that<br>\\(f(n) = 2f(n/2) + 3,\\)<br>when \\(n\\) is an even positive integer and \\(f(16) = 125\\).<br>Find <span class='kw' data-k='1'>\\(f(1)\\)</span>.</p>",
    "viQ": "<p>Cho \\(f(n) = 2f(n/2) + 3\\) với \\(n\\) chẵn dương và \\(f(16) = 125\\). Tìm <span class='kw' data-k='1'>\\(f(1)\\)</span>.</p>",
    "options": {
      "A": "5",
      "B": "13",
      "C": "29",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ \\(f(n) = 2f(n/2) + 3\\) suy ra \\(f(n/2) = \\frac{f(n) - 3}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(8)=61 \\to f(4)=29 \\to f(2)=13 \\to f(1)=5\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra xuôi lại: \\(5 \\to 13 \\to 29 \\to 61 \\to 125\\). Chuẩn xác!</li>\n</ul>"
  },
  {
    "id": 739,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính lực lượng của tập hiệu \\(B - (A \\cup C)\\).",
    "cheat": "Kiểm tra các phần tử của \\(B = \\{1, 2, 3, 4, 5, 6\\}\\):<br>• <code>1, 2, 3, 4, 5</code> đều nằm trong \\(C\\)<br>• <code>6</code> nằm trong \\(A\\)<br>\\(\\implies B \\subseteq (A \\cup C) \\implies B - (A \\cup C) = \\varnothing \\implies |B - (A \\cup C)| = \\mathbf{0}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let<br>\\(A = \\{0, 2, 4, 6, 8, 10\\},\\ B = \\{1, 2, 3, 4, 5, 6\\}\\) and \\(C = \\{1, 2, 3, 4, 5, 7, 8, 9\\}\\).<br>What is the <span class='kw' data-k='1'>cardinality</span> of the set <span class='kw' data-k='2'>\\(B - (A \\cup C)\\)</span>?</p>",
    "viQ": "<p>Cho 3 tập \\(A, B, C\\) như trên. <span class='kw' data-k='1'>Lực lượng</span> của tập <span class='kw' data-k='2'>\\(B - (A \\cup C)\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "1",
      "B": "0",
      "C": "2",
      "D": "3",
      "E": "4"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(B - (A \\cup C)\\) gồm các phần tử thuộc \\(B\\) nhưng không thuộc cả \\(A\\) lẫn \\(C\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Mọi phần tử của \\(B\\) đều đã có mặt trong \\(A \\cup C\\), nên hiệu bằng tập rỗng \\(\\varnothing\\), có lực lượng 0. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Không cần liệt kê cả \\(A \\cup C\\):</strong> Chỉ cần soát từng phần tử của \\(B\\) xem có nằm trong \\(A\\) hoặc \\(C\\) chưa là xong!</li>\n</ul>"
  },
  {
    "id": 740,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Simultaneous Recurrence</em>)",
    "topic": "Tính \\(a_3, b_3\\) từ hệ truy hồi đồng thời.",
    "cheat": "Tính xuôi từ \\(a_0 = 1, b_0 = 2\\):<br>• \\(n=1\\): \\(a_1 = 1 - 2 = -1,\\ b_1 = 3(1) + 5(2) = 13\\)<br>• \\(n=2\\): \\(a_2 = -1 - 13 = -14,\\ b_2 = 3(-1) + 5(13) = 62\\)<br>• \\(n=3\\): \\(a_3 = -14 - 62 = \\mathbf{-76},\\ b_3 = 3(-14) + 5(62) = \\mathbf{268}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Consider the <span class='kw' data-k='1'>simultaneous recurrence relations</span><br>\\[\\begin{cases} a_n = a_{n-1} - b_{n-1} \\\\ b_n = 3a_{n-1} + 5b_{n-1} \\end{cases}\\]<br>with the initial conditions \\(a_0 = 1,\\ b_0 = 2\\). What are the values of <span class='kw' data-k='2'>\\(a_3\\) and \\(b_3\\)</span>?</p><p>(i) \\(a_3 = -14,\\ b_3 = 62\\);<br>(ii) \\(a_3 = -1,\\ b_3 = 13\\);<br>(iii) \\(a_3 = -76,\\ b_3 = 268\\);<br>(iv) \\(a_3 = -59,\\ b_3 = 210\\).</p>",
    "viQ": "<p>Cho hệ truy hồi đồng thời trên với \\(a_0 = 1, b_0 = 2\\). Giá trị của <span class='kw' data-k='2'>\\(a_3\\) và \\(b_3\\)</span> là gì?</p>",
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
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính lần lượt từng cặp \\((a_1, b_1) \\to (a_2, b_2) \\to (a_3, b_3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((a_1, b_1) = (-1, 13)\\); \\((a_2, b_2) = (-14, 62)\\); \\((a_3, b_3) = (-76, 268)\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (i) hoặc (ii):</strong> (ii) là \\((a_1, b_1)\\) và (i) là \\((a_2, b_2)\\), đề hỏi tận <strong>\\((a_3, b_3)\\)</strong>!</li>\n</ul>"
  },
  {
    "id": 741,
    "code": "[C2-FUN-04]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra tính đơn ánh (<em>one-to-one</em>) và toàn ánh (<em>onto</em>) của \\(f(x) = \\lfloor x/2 \\rfloor\\) trên \\(\\mathbb{N} \\to \\mathbb{N}\\).",
    "cheat": "• <strong>Đơn ánh? KHÔNG:</strong> \\(f(0) = \\lfloor 0 \\rfloor = 0\\) và \\(f(1) = \\lfloor 0.5 \\rfloor = 0\\) (2 đầu vào trùng 1 đầu ra).<br>• <strong>Toàn ánh? CÓ:</strong> Với mọi \\(y \\in \\mathbb{N}\\), luôn có \\(x = 2y \\in \\mathbb{N}\\) để \\(f(2y) = y\\).<br>\\(\\implies\\) <strong>Toàn ánh nhưng không đơn ánh</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(f\\) be the function from \\(\\mathbf{N}\\) to \\(\\mathbf{N}\\) such that <span class='kw' data-k='1'>\\(f(x) = \\lfloor x/2 \\rfloor\\)</span>. Which of the following statements is <span class='kw' data-k='2'>true</span>?</p>",
    "viQ": "<p>Cho hàm \\(f: \\mathbb{N} \\to \\mathbb{N}\\) xác định bởi <span class='kw' data-k='1'>\\(f(x) = \\lfloor x/2 \\rfloor\\)</span>. Phát biểu nào <span class='kw' data-k='2'>đúng</span>?</p>",
    "options": {
      "A": "f is one-to-one but not onto",
      "B": "f is onto but not one-to-one",
      "C": "f is a bijection",
      "D": "f is neither one-to-one nor onto"
    },
    "viOptions": {
      "A": "f là đơn ánh nhưng không toàn ánh",
      "B": "f là toàn ánh nhưng không đơn ánh",
      "C": "f là song ánh",
      "D": "f không đơn ánh cũng không toàn ánh"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép chia lấy phần nguyên cho 2 gộp hai số liên tiếp \\(2k\\) và \\(2k+1\\) về cùng một giá trị \\(k\\), nên không đơn ánh nhưng phủ kín toàn bộ \\(\\mathbb{N}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(0) = f(1) = 0\\) (không đơn ánh); \\(\\forall y \\in \\mathbb{N}, f(2y) = y\\) (toàn ánh). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Mọi hàm sàn/trần dạng \\(\\lfloor x/k \\rfloor\\) (\\(k \\ge 2\\)) trên \\(\\mathbb{N} \\to \\mathbb{N}\\) đều là toàn ánh nhưng không đơn ánh!</li>\n</ul>"
  },
  {
    "id": 742,
    "code": "[C10-GRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Wheel Graphs</em>)",
    "topic": "Tìm các phát biểu SAI về đồ thị bánh xe \\(W_n\\).",
    "cheat": "Đồ thị bánh xe \\(W_n\\) có <strong>\\(n+1\\) đỉnh</strong>, <strong>\\(2n\\) cạnh</strong>, đỉnh tâm bậc \\(n\\) và \\(n\\) đỉnh vành bậc \\(3\\):<br>• (i) \\(W_n\\) có \\(n\\) đỉnh \\(\\to\\) <strong>SAI</strong> (phải là \\(n+1\\))<br>• (ii) \\(W_n\\) có \\(2n\\) cạnh \\(\\to\\) Đúng<br>• (iii) Bậc mọi đỉnh là 3 \\(\\to\\) <strong>SAI</strong> (đỉnh tâm bậc \\(n\\))<br>• (iv) Bậc mọi đỉnh là \\(n\\) \\(\\to\\) <strong>SAI</strong> (các đỉnh vành bậc 3)<br>\\(\\implies\\) Các câu sai: <strong>(i), (iii) and (iv)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Consider the following statements:<br>(i) \\(W_n\\) has \\(n\\) vertices.<br>(ii) \\(W_n\\) has \\(2n\\) edges.<br>(iii) The degree of each vertex in \\(W_n\\) is 3.<br>(iv) The degree of each vertex in \\(W_n\\) is \\(n\\).<br>Choose the <span class='kw' data-k='1'>incorrect statement(s)</span>:</p>",
    "viQ": "<p>Xét các phát biểu về đồ thị bánh xe \\(W_n\\) trên. Chọn <span class='kw' data-k='1'>các phát biểu SAI</span>:</p>",
    "options": {
      "A": "(ii) and (iii)",
      "B": "(i) and (ii)",
      "C": "(i), (iii) and (iv)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(W_n\\) được tạo bằng cách thêm 1 đỉnh tâm nối với tất cả \\(n\\) đỉnh của chu trình \\(C_n\\), nên có \\(n+1\\) đỉnh và \\(2n\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có (ii) đúng; cả 3 phát biểu (i), (iii), (iv) đều sai. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đọc kỹ chữ <em>incorrect</em>:</strong> Đề hỏi các câu <strong>SAI</strong>, không phải câu đúng!</li>\n</ul>"
  },
  {
    "id": 743,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Algorithms</em>)",
    "topic": "Nhận diện các thuật toán lặp (<em>iterative algorithms</em>) trong 4 thủ tục cho trước.",
    "cheat": "• <strong>(i) <code>tt1</code></strong> và <strong>(iii) <code>tt3</code></strong> dùng vòng lặp <code>for</code> \\(\\implies\\) <strong>Thuật toán lặp!</strong><br>• (ii) <code>tt2</code> và (iv) <code>tt4</code> gọi lại chính nó (đệ quy).<br>\\(\\implies\\) <strong>(i), (iii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which algorithms are <span class='kw' data-k='1'>iterative algorithms</span>?</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:12.5px;\">(i) procedure tt1(x: integer, n: positive integer)\n    d := 0\n    for i := 1 to n do\n        d := d + x\n    print(d)\n\n(ii) procedure tt2(x: integer, n: positive integer)\n    If n = 1 then tt2(x, n) := x\n    else tt2(x, n) := tt2(x, n - 1) + x\n\n(iii) procedure tt3(n: positive integer)\n    s := 0\n    for i := 1 to n do\n        s := s + n\n    Print(s)\n\n(iv) procedure tt4(n: positive integer)\n    If n = 1 then tt4(n) := 1\n    else tt4(n) := tt4(n - 1) + n</pre>",
    "viQ": "<p>Thuật toán nào sau đây là <span class='kw' data-k='1'>thuật toán lặp</span> (<em>iterative</em>)?</p>",
    "options": {
      "A": "(i), (ii)",
      "B": "(i), (iii)",
      "C": "(iii), (iv)",
      "D": "(ii), (iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán lặp dùng các cấu trúc vòng lặp (<code>for</code>, <code>while</code>) thay vì gọi đệ quy chính nó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>tt1</code> và <code>tt3</code> đều dùng vòng lặp <code>for i := 1 to n</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Câu này là phiên bản hỏi ngược lại của Câu 731 (Iterative vs Recursive).</li>\n</ul>"
  },
  {
    "id": 744,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính \\(f(1), f(2), f(3)\\) từ \\(f(0) = 1\\) và \\(f(n+1) = 3f(n)\\).",
    "cheat": "• \\(f(1) = 3 \\cdot 1 = \\mathbf{3}\\)<br>• \\(f(2) = 3 \\cdot 3 = \\mathbf{9}\\)<br>• \\(f(3) = 3 \\cdot 9 = \\mathbf{27}\\)<br>\\(\\implies\\) <strong><code>3, 9, 27</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Suppose that \\(f(n)\\) is defined <span class='kw' data-k='1'>recursively</span> by:<br>\\(f(0) = 1,\\)<br>\\(f(n + 1) = 3f(n),\\ n = 0, 1, 2, \\dots\\)<br>Find <span class='kw' data-k='2'>\\(f(1), f(2), f(3)\\)</span>.</p>",
    "viQ": "<p>Cho \\(f(0) = 1\\) và \\(f(n + 1) = 3f(n)\\). Tìm <span class='kw' data-k='2'>\\(f(1), f(2), f(3)\\)</span>.</p>",
    "options": {
      "A": "3, 9, 27",
      "B": "1, 3, 9",
      "C": "0, 1, 2",
      "D": "3, 3, 3"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước nhân thêm 3 bắt đầu từ \\(f(0) = 1\\), nên \\(f(n) = 3^n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1)=3,\\ f(2)=9,\\ f(3)=27\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn B (<code>1, 3, 9</code>):</strong> Đề hỏi từ <code>f(1)</code> chứ không phải từ <code>f(0)</code>!</li>\n</ul>"
  },
  {
    "id": 745,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Nhận diện tập hợp vô hạn (<em>infinite set</em>).",
    "cheat": "Với \\(x\\) là số nguyên:<br>• <strong>(i) \\(\\{x \\mid x < 2 \\lor x > 10\\}\\)</strong>: chứa vô hạn số (..., -1, 0, 1, 11, 12, ...) \\(\\implies\\) <strong>Vô hạn!</strong><br>• (ii) \\(\\{x \\mid x < 2 \\land x > 1\\} = \\varnothing\\) (0 phần tử)<br>• (iii) \\(\\{3, 4, 5, 6\\}\\) (4 phần tử)<br>• (iv) Bảng chữ cái (26 chữ cái)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following is an <span class='kw' data-k='1'>infinite set</span>? (\\(x\\) is an integer)</p><p>(i) \\(\\{x \\mid x < 2 \\lor x > 10\\}\\)<br>(ii) \\(\\{x \\mid x < 2 \\land x > 1\\}\\)<br>(iii) \\(\\{x \\mid x \\ge 3 \\land x \\le 6\\}\\)<br>(iv) \\(\\{\\text{letters in the alphabet}\\}\\)</p>",
    "viQ": "<p>Tập hợp nào sau đây là <span class='kw' data-k='1'>tập vô hạn</span> (với \\(x\\) là số nguyên)?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tập vô hạn là tập có vô số phần tử (không thể đếm hết bằng một số tự nhiên hữu hạn).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có (i) không bị chặn cả hai đầu (lấy mọi số nguyên \\(\\le 1\\) và mọi số nguyên \\(\\ge 11\\)). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn phép nối logic:</strong> (i) dùng phép tuyển \\(\\lor\\) mở rộng ra hai phía vô tận, còn (ii), (iii) dùng phép hội \\(\\land\\) khóa chặt trong khoảng hữu hạn!</li>\n</ul>"
  },
  {
    "id": 746,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Expression Trees</em>)",
    "topic": "Chuyển biểu thức trung tố <code>(x + y) ↑ 3 - x / (y - 4)</code> sang tiền tố (<em>Prefix</em>).",
    "cheat": "Tách hai vế của phép trừ <code>-</code> ở ngoài cùng:<br>• Vế trái: <code>(x + y) ↑ 3</code> \\(\\to\\) <code>↑ + x y 3</code><br>• Vế phải: <code>x / (y - 4)</code> \\(\\to\\) <code>/ x - y 4</code><br>Đặt dấu <code>-</code> lên đầu: <strong><code>- ↑ + x y 3 / x - y 4</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>prefix notation</span> for the expression <code>(x + y) ↑ 3 - x / (y - 4)</code></p>",
    "viQ": "<p>Tìm dạng <span class='kw' data-k='1'>tiền tố (<em>prefix</em>)</span> cho biểu thức <code>(x + y) ↑ 3 - x / (y - 4)</code>.</p>",
    "options": {
      "A": "x + y ↑ 3 - x / y - 4",
      "B": "- ↑ + x y 3 / x - y 4",
      "C": "↑ - + x y 3 / x - y 4",
      "D": "- ↑ + x y 3 / x 4 - y"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép toán có độ ưu tiên thấp nhất thực hiện cuối cùng (dấu <code>-</code> ở giữa) sẽ đứng đầu tiên trong ký pháp tiền tố.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>-</code> đứng đầu, theo sau bởi <code>↑ + x y 3</code> và <code>/ x - y 4</code> (giữ nguyên thứ tự <code>y</code> trước <code>4</code>). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo toán hạng (D):</strong> <code>- 4 y</code> là \\(4 - y\\), còn đề bài là \\(y - 4\\) nên phải viết <code>- y 4</code>!</li>\n</ul>"
  },
  {
    "id": 747,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định chân trị của 3 mệnh đề lượng từ về tính chẵn lẻ trên tập số tự nhiên.",
    "cheat": "• (i) Chẵn \\(\\times\\) Lẻ = Lẻ \\(\\to\\) <strong>SAI</strong> (tích phải chẵn).<br>• <strong>(ii)</strong> \\(\\forall x \\forall y ((P(x) \\land Q(y)) \\to P(xy))\\): Chẵn \\(\\times\\) Lẻ = Chẵn \\(\\to\\) <strong>ĐÚNG</strong>.<br>• <strong>(iii)</strong> \\(\\exists x \\exists y ((P(x) \\land Q(y)) \\to P(x+y))\\): Chọn \\(x=1, y=1\\) làm giả thiết \\(P(1) \\land Q(1)\\) <strong>Sai</strong> \\(\\implies\\) phép kéo theo <code>Sai → ...</code> tự động <strong>ĐÚNG</strong>!<br>\\(\\implies\\) <strong>(ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Let \\(P(x)\\) be the statement \"\\(x\\) is an even number\" and \\(Q(x)\\) be the statement \"\\(x\\) is an odd number\", where the domain is the set of all natural numbers.<br>Which propositions are <span class='kw' data-k='1'>true</span>?</p><p>(i) \\(\\forall x \\forall y ((P(x) \\land Q(y)) \\to Q(xy))\\)<br>(ii) \\(\\forall x \\forall y ((P(x) \\land Q(y)) \\to P(xy))\\)<br>(iii) \\(\\exists x \\exists y ((P(x) \\land Q(y)) \\to P(x + y))\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\): \"\\(x\\) chẵn\", \\(Q(x)\\): \"\\(x\\) lẻ\" trên tập số tự nhiên. Mệnh đề nào <span class='kw' data-k='1'>đúng</span>?</p>",
    "options": {
      "A": "Only (ii)",
      "B": "Only (iii)",
      "C": "(i) and (ii)",
      "D": "Only (i)",
      "E": "(ii) and (iii)"
    },
    "viOptions": {
      "A": "Chỉ có (ii)",
      "B": "Chỉ có (iii)",
      "C": "(i) và (ii)",
      "D": "Chỉ có (i)",
      "E": "(ii) và (iii)"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chẵn nhân lẻ luôn ra chẵn nên (ii) đúng và (i) sai.</li>\n<li>Với lượng từ tồn tại \\(\\exists x \\exists y (A \\to B)\\), chỉ cần tồn tại một cặp \\((x, y)\\) làm vế trái \\(A\\) sai là cả phép kéo theo đã đúng!</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(ii) Đúng; (iii) Đúng (chỉ cần chọn \\(x = 1, y = 1\\) thì \\(P(1) \\land Q(1)\\) sai nên kéo theo đúng). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cạm bẫy kinh điển của \\(\\exists x (A \\to B)\\):</strong> Đừng nhầm với \\(\\exists x (A \\land B)\\)! Vì (iii) dùng dấu \\(\\to\\) nên chỉ cần chọn <code>x=1, y=1</code> là làm giả thiết sai để thắng ngay!</li>\n</ul>"
  },
  {
    "id": 748,
    "code": "[C11-HUF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Prefix Codes</em>)",
    "topic": "Đọc mã nhị phân của chữ cái <code>\"n\"</code> từ cây mã hóa trên hình.",
    "cheat": "Đi từ nút gốc xuống lá <code>n</code>:<br>Phải (<code>1</code>) \\(\\to\\) Phải (<code>1</code>) \\(\\to\\) Trái (<code>0</code>) \\(\\to\\) Phải (<code>1</code>)<br>\\(\\implies\\) <strong><code>1101</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>encryption for the letter \"n\"</span> if the coding scheme is represented as in the following tree?</p>\n<svg width=\"240\" height=\"215\" viewBox=\"0 0 240 215\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"120\" y1=\"18\" x2=\"78\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"120\" y1=\"18\" x2=\"155\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"78\" y1=\"62\" x2=\"45\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"78\" y1=\"62\" x2=\"112\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"45\" y1=\"108\" x2=\"22\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"45\" y1=\"108\" x2=\"72\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"155\" y1=\"62\" x2=\"192\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"192\" y1=\"108\" x2=\"152\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"152\" y1=\"152\" x2=\"115\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"152\" y1=\"152\" x2=\"188\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"120\" cy=\"18\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"78\" cy=\"62\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"155\" cy=\"62\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"45\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"112\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"22\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"72\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"192\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"152\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"115\" cy=\"195\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"188\" cy=\"195\" r=\"3.5\" fill=\"#475569\"/>\n  <text x=\"86\" y=\"38\" font-size=\"12\" fill=\"#0f172a\">0</text>\n  <text x=\"148\" y=\"38\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"50\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">0</text>\n  <text x=\"102\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"184\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"23\" y=\"128\" font-size=\"12\" fill=\"#0f172a\">0</text>\n  <text x=\"66\" y=\"128\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"158\" y=\"128\" font-size=\"12\" fill=\"#0f172a\">0</text>\n  <text x=\"122\" y=\"172\" font-size=\"12\" fill=\"#0f172a\">0</text>\n  <text x=\"178\" y=\"172\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"22\" y=\"170\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">m</text>\n  <text x=\"72\" y=\"170\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"112\" y=\"126\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">p</text>\n  <text x=\"115\" y=\"211\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">k</text>\n  <text x=\"188\" y=\"211\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">n</text>\n</svg>",
    "viQ": "<p><span class='kw' data-k='1'>Mã hóa của chữ cái \"n\"</span> theo cây mã hóa trên là gì?</p>",
    "options": {
      "A": "1100",
      "B": "000",
      "C": "001",
      "D": "1101"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đọc lần lượt các nhãn bit trên đường đi từ gốc đến lá chứa chữ cái cần tìm.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đường đi tới <code>n</code> đi qua các cạnh nhãn <code>1</code>, <code>1</code>, <code>0</code>, <code>1</code> \\(\\implies\\) <code>1101</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt <code>k</code> và <code>n</code>:</strong> <code>k</code> là <code>1100</code> (A), còn <code>n</code> là <code>1101</code> (D)!</li>\n</ul>"
  },
  {
    "id": 749,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Expression Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố <code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code>.",
    "cheat": "Tách từng cụm từ phải sang trái:<br>• <code>↑ 3 2</code> \\(= 3^2 = 9\\)<br>• <code>↑ 2 3</code> \\(= 2^3 = 8\\)<br>• <code>- 9 8</code> \\(= 9 - 8 = \\mathbf{1}\\)<br>• <code>- 4 2</code> \\(= 4 - 2 = 2\\)<br>• <code>/ 6 2</code> \\(= 6 / 2 = \\mathbf{3}\\)<br>• <code>+ 1 3</code> \\(= \\mathbf{4}\\)<br>Không có đáp án nào ghi 4 \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>value</span> of the following <span class='kw' data-k='2'>prefix expression</span>?<br><code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code></p>",
    "viQ": "<p><span class='kw' data-k='1'>Giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span> <code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code> là bao nhiêu?</p>",
    "options": {
      "A": "3",
      "B": "8",
      "C": "None of the choices is correct",
      "D": "5",
      "E": "7",
      "F": "1"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dịch sang trung tố: \\((3^2 - 2^3) + \\frac{6}{4 - 2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((9 - 8) + \\frac{6}{2} = 1 + 3 = 4\\). Vì không có đáp án 4 nên chọn C. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng nhầm \\(3^2 = 6\\) (sẽ ra \\(6 - 8 = -2\\)) hay \\(2^3 = 6\\) (sẽ ra \\(3 + 3 = 6\\))!</li>\n</ul>"
  },
  {
    "id": 750,
    "code": "[C5-IND-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Sắp xếp đúng thứ tự 4 bước chứng minh quy nạp cho \\(3^n < n!\\) (\\(n > 6\\)).",
    "cheat": "Thứ tự 4 bước:<br>1. <strong>Bước cơ sở</strong> (\\(n = 7\\)) \\(\\implies\\) <strong>(2)</strong><br>2. <strong>Giả thiết quy nạp</strong> (giả sử đúng với \\(k > 6\\)) \\(\\implies\\) <strong>(1)</strong><br>3. <strong>Bước quy nạp</strong> (<em>\"Indeed, \\(3^{k+1} = \\dots\\)\"</em>) \\(\\implies\\) <strong>(4)</strong><br>4. <strong>Kết luận</strong> (<em>\"Then...\"</em>) \\(\\implies\\) <strong>(3)</strong><br>\\(\\implies\\) <strong><code>2, 1, 4, 3</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>correct order</span> of steps of a proof by <span class='kw' data-k='2'>induction</span> of the problem<br><em>\"Prove that for all positive integers \\(n > 6\\) then \\(3^n < n!\\)\"</em></p><p>(1) Assume the inequality is true for some \\(k > 6\\). We need to show that \\(3^{k+1} < (k + 1)!\\).<br>(2) For \\(n = 7\\) then \\(3^7 = 72187 < 7! = 5040\\).<br>(3) Then \\(3^n < n!\\) for all positive integers \\(n > 6\\).<br>(4) Indeed, \\(3^{k+1} = 3 \\cdot 3^k < 3(k!)\\) by the induction hypothesis. Since \\(3(k!) < (k + 1)!\\) for \\(k > 6\\), we have \\(3^{k+1} < (k + 1)!\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>thứ tự đúng</span> của các bước chứng minh <span class='kw' data-k='2'>quy nạp</span> cho \\(3^n < n!\\) (\\(n > 6\\)).</p>",
    "options": {
      "A": "1, 2, 4, 3",
      "B": "None of the other choices is correct",
      "C": "1, 2, 3, 4",
      "D": "2, 1, 3, 4",
      "E": "2, 1, 4, 3"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thứ tự chứng minh quy nạp: Cơ sở (2) \\(\\to\\) Giả thiết (1) \\(\\to\\) Chứng minh bước quy nạp (4) \\(\\to\\) Kết luận (3).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự chuẩn: <code>2, 1, 4, 3</code>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý lỗi đánh số của web nguồn:</strong> Web đánh số cả 4 dòng là <code>1.</code> nhưng thứ tự tương ứng là <code>(1), (2), (3), (4)</code>!</li>\n</ul>"
  },
  {
    "id": 751,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho tập tất cả số nguyên dương KHÔNG chia hết cho 3.",
    "cheat": "Tập số nguyên dương không chia hết cho 3 = \\(\\{1, 2, 4, 5, 7, 8, \\dots\\}\\):<br>• Cần 2 hạt giống đầu: <strong><code>1, 2 ∈ S</code></strong><br>• Chỉ lấy số dương nên chỉ cộng thêm 3: <strong><code>if a ∈ S then a + 3 ∈ S</code></strong><br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set of <span class='kw' data-k='2'>all positive integers NOT divisible by 3</span>.</p><p>(i) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\) and \\(a - 3 \\in S\\)<br>(ii) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\)<br>(iii) \\(1, 2 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\) and \\(a - 3 \\in S\\)<br>(iv) \\(1, 2 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập <span class='kw' data-k='2'>tất cả các số nguyên dương KHÔNG chia hết cho 3</span>.</p>",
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
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Các số không chia hết cho 3 chia 3 dư 1 hoặc dư 2, nên cần khởi tạo cả 1 và 2; và vì chỉ xét số dương nên chỉ dùng phép cộng \\(a + 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i), (ii) thiếu các số chia 3 dư 2 (như 2, 5, 8...); (iii) sinh thêm số âm; chỉ có <strong>(iv)</strong> đúng. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ hai điều kiện:</strong> Đủ 2 phần tử đầu <code>1, 2</code> và không có <code>a - 3</code> (tránh ra số âm)!</li>\n</ul>"
  },
  {
    "id": 752,
    "code": "[C10-BIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Bipartite Graphs</em>)",
    "topic": "Kiểm tra tính chất đồ thị hai phía từ ma trận kề \\(X\\) và \\(Y\\).",
    "cheat": "• <strong>Ma trận X</strong>: 3 đỉnh đầu (1, 2, 3) đôi một kề nhau tạo thành <strong>tam giác</strong> (chu trình lẻ độ dài 3) \\(\\implies\\) <strong>KHÔNG</strong> phải hai phía!<br>• <strong>Ma trận Y</strong>: đỉnh 1, 3 chỉ nối với 2, 4 (chính là chu trình \\(C_4\\)) \\(\\implies\\) <strong>Đồ thị hai phía!</strong><br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given two undirected graphs with <span class='kw' data-k='1'>adjacency matrices</span><br>\\[X = \\begin{bmatrix} 0 & 1 & 1 & 0 & 0 \\\\ 1 & 0 & 1 & 0 & 0 \\\\ 1 & 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 0 \\end{bmatrix},\\qquad Y = \\begin{bmatrix} 0 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 0 \\end{bmatrix}\\]<br>Which graphs are <span class='kw' data-k='2'>bipartite</span>?</p>",
    "viQ": "<p>Cho hai đồ thị vô hướng có ma trận kề \\(X\\) và \\(Y\\). Đồ thị nào là <span class='kw' data-k='2'>đồ thị hai phía</span>?</p>",
    "options": {
      "A": "X and Y",
      "B": "X",
      "C": "Y",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "X và Y",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị hai phía không chứa chu trình độ dài lẻ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khối góc trên trái \\(3 \\times 3\\) của \\(X\\) là \\(K_3\\) (tam giác), nên \\(X\\) không hai phía.</li>\n<li>\\(Y\\) chia được thành \\(\\{1, 3\\}\\) và \\(\\{2, 4\\}\\) nên là hai phía. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn ma trận kề:</strong> Nếu chia được các hàng/cột thành hai nhóm sao cho các khối chéo toàn số 0 (như Y: hàng 1,3 giống nhau và hàng 2,4 giống nhau) thì là đồ thị hai phía!</li>\n</ul>"
  },
  {
    "id": 753,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Big-O</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho \\(f(x) = \\frac{\\log(x) x^3 + 7x^2 + 3}{x + 1} = O(x^n)\\).",
    "cheat": "Chia bậc cao nhất của tử cho mẫu:<br>\\(\\frac{x^3 \\log x}{x} = \\mathbf{x^2 \\log x}\\)<br>Vì \\(x^2 \\log x\\) tăng nhanh hơn \\(x^2\\) nhưng chậm hơn \\(x^3\\), nên \\(n_{\\min} = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(n\\)</span> such that the following function is <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.<br>\\[f(x) = \\frac{\\log(x)x^3 + 7x^2 + 3}{x + 1}\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(n\\) nhỏ nhất</span> sao cho hàm \\(f(x) = \\frac{\\log(x)x^3 + 7x^2 + 3}{x + 1}\\) là <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số hạng trội nhất là \\(\\frac{x^3 \\log x}{x + 1} \\sim x^2 \\log x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x^2 \\log x \\notin O(x^2)\\) vì \\(\\log x \\to \\infty\\), nhưng \\(x^2 \\log x = O(x^3)\\) vì \\(\\frac{\\log x}{x} \\to 0\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ:</strong> \\(x^k \\log x\\) luôn là \\(O(x^{k+1})\\) chứ không bao giờ là \\(O(x^k)\\)!</li>\n</ul>"
  },
  {
    "id": 754,
    "code": "[C11-HUF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Huffman Coding</em>)",
    "topic": "Tính số bit trung bình mỗi ký tự khi mã hóa Huffman 3 ký tự.",
    "cheat": "Tần suất: <code>c: 0.40</code>, <code>a: 0.35</code>, <code>b: 0.25</code>.<br>Gộp 2 ký tự nhỏ nhất (<code>a</code> và <code>b</code>) thành 0.60:<br>• <code>c</code> (0.40) \\(\\to\\) <strong>1 bit</strong><br>• <code>a</code> (0.35) \\(\\to\\) <strong>2 bit</strong><br>• <code>b</code> (0.25) \\(\\to\\) <strong>2 bit</strong><br>Trung bình = \\(0.40(1) + 0.35(2) + 0.25(2) = 0.4 + 0.7 + 0.5 = \\mathbf{1.6\\text{ bits}}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Huffman coding</span> to encode these symbols with the given probability of frequencies: <code>a: 0.35, b: 0.25, c: 0.40</code>. What is the <span class='kw' data-k='2'>average number of bits</span> required to encode a character?</p>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>mã hóa Huffman</span> cho các ký tự với tần suất <code>a: 0.35, b: 0.25, c: 0.40</code>. <span class='kw' data-k='2'>Số bit trung bình</span> cần thiết cho mỗi ký tự là bao nhiêu?</p>",
    "options": {
      "A": "1.75 bits.",
      "B": "None of the others.",
      "C": "1.65 bits.",
      "D": "1.6 bits."
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng."
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với 3 ký tự, cây Huffman luôn có 1 lá ở độ sâu 1 (ký tự tần suất lớn nhất) và 2 lá ở độ sâu 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(L_{\\text{avg}} = 1\\cdot 0.40 + 2\\cdot(0.35 + 0.25) = 0.40 + 1.20 = 1.6\\text{ bits}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo cho 3 ký tự:</strong> Số bit trung bình luôn bằng <strong>\\(2 - p_{\\max}\\)</strong>! Ở đây \\(2 - 0.40 = 1.6\\)!</li>\n</ul>"
  },
  {
    "id": 755,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị \\(AL(3, 6)\\) của thủ tục đệ quy.",
    "cheat": "<code>AL(x, 1) = x</code>, <code>AL(x, n) = AL(x, n-1) + x</code> \\(\\implies AL(x, n) = x \\cdot n\\).<br>\\(AL(3, 6) = 3 \\times 6 = \\mathbf{18}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>recursive algorithm</span></p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">Procedure AL(x: integer, n: positive integer)\nIf n=1 then AL(x,n)=x\nelse AL(x,n)=AL(x,n-1)+x</pre><p>Find the value of <span class='kw' data-k='2'>\\(AL(3, 6)\\)</span>.</p>",
    "viQ": "<p>Cho thuật toán đệ quy trên. Tìm giá trị <span class='kw' data-k='2'>\\(AL(3, 6)\\)</span>.</p>",
    "options": {
      "A": "18",
      "B": "12",
      "C": "6",
      "D": "9",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán cộng dồn \\(x\\) đúng \\(n\\) lần (tính phép nhân \\(x \\cdot n\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(AL(3, 6) = 3 + 3 + 3 + 3 + 3 + 3 = 18\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Chỉ cần nhân <code>x * n = 3 * 6 = 18</code> là xong!</li>\n</ul>"
  },
  {
    "id": 756,
    "code": "[C10-MST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Kruskal's Algorithm</em>)",
    "topic": "Tìm cạnh thứ tư được thêm vào cây khung nhỏ nhất bằng thuật toán Kruskal.",
    "cheat": "Sắp xếp các cạnh từ nhỏ đến lớn và chọn lần lượt (tránh tạo chu trình):<br>1. <code>ce</code> (1)<br>2. <code>ad</code> (2)<br>3. <code>ch</code> (3)<br>4. <strong><code>hf</code> (4)</strong> (không tạo chu trình!)<br>\\(\\implies\\) Cạnh thứ tư là <strong><code>hf</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>fourth edge added</span> into the minimum spanning tree in the following undirected weighted graph by using <span class='kw' data-k='2'>Kruskal's algorithm</span>?</p>\n<svg width=\"310\" height=\"175\" viewBox=\"0 0 310 175\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"40\" y1=\"45\" x2=\"115\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"40\" y1=\"45\" x2=\"35\" y2=\"128\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"115\" y1=\"45\" x2=\"35\" y2=\"128\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"115\" y1=\"45\" x2=\"110\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"35\" y1=\"128\" x2=\"110\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"110\" y1=\"132\" x2=\"190\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"110\" y1=\"132\" x2=\"185\" y2=\"135\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"190\" y1=\"45\" x2=\"185\" y2=\"135\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"190\" y1=\"45\" x2=\"270\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"190\" y1=\"45\" x2=\"265\" y2=\"138\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"270\" y1=\"48\" x2=\"265\" y2=\"138\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"185\" y1=\"135\" x2=\"265\" y2=\"138\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"40\" cy=\"45\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"115\" cy=\"45\" r=\"3\" fill=\"#0f172a\"/>\n  <circle cx=\"35\" cy=\"128\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"110\" cy=\"132\" r=\"3\" fill=\"#0f172a\"/>\n  <circle cx=\"190\" cy=\"45\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"185\" cy=\"135\" r=\"3\" fill=\"#0f172a\"/>\n  <circle cx=\"270\" cy=\"48\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"265\" cy=\"138\" r=\"3\" fill=\"#0f172a\"/>\n  <text x=\"28\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">a</text>\n  <text x=\"120\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"190\" y=\"30\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">h</text>\n  <text x=\"278\" y=\"45\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"22\" y=\"148\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"106\" y=\"152\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"182\" y=\"155\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"265\" y=\"158\" font-size=\"12\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"76\" y=\"38\" font-size=\"11\" fill=\"#0f172a\">6</text>\n  <text x=\"25\" y=\"90\" font-size=\"11\" fill=\"#0f172a\">2</text>\n  <text x=\"70\" y=\"82\" font-size=\"11\" fill=\"#0f172a\">9</text>\n  <text x=\"95\" y=\"96\" font-size=\"11\" fill=\"#0f172a\">12</text>\n  <text x=\"68\" y=\"123\" font-size=\"11\" fill=\"#0f172a\">5</text>\n  <text x=\"142\" y=\"84\" font-size=\"11\" fill=\"#0f172a\">3</text>\n  <text x=\"148\" y=\"127\" font-size=\"11\" fill=\"#0f172a\">1</text>\n  <text x=\"175\" y=\"94\" font-size=\"11\" fill=\"#0f172a\">8</text>\n  <text x=\"228\" y=\"40\" font-size=\"11\" fill=\"#0f172a\">10</text>\n  <text x=\"226\" y=\"88\" font-size=\"11\" fill=\"#0f172a\">4</text>\n  <text x=\"275\" y=\"94\" font-size=\"11\" fill=\"#0f172a\">7</text>\n  <text x=\"220\" y=\"151\" font-size=\"11\" fill=\"#0f172a\">11</text>\n</svg>",
    "viQ": "<p><span class='kw' data-k='1'>Cạnh thứ tư</span> được thêm vào cây khung nhỏ nhất khi dùng <span class='kw' data-k='2'>thuật toán Kruskal</span> là cạnh nào?</p>",
    "options": {
      "A": "ab",
      "B": "hf",
      "C": "ce",
      "D": "ch",
      "E": "cd"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán Kruskal sắp xếp toàn bộ cạnh theo trọng số tăng dần và lần lượt thêm vào rừng nếu không tạo chu trình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>4 cạnh nhỏ nhất lần lượt là: <code>ce (1)</code>, <code>ad (2)</code>, <code>ch (3)</code>, <code>hf (4)</code> — không có cạnh nào tạo chu trình. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cực dễ:</strong> Vì 4 cạnh nhỏ nhất có trọng số <code>1, 2, 3, 4</code> không tạo chu trình nào nên không bị bỏ qua cạnh nào cả!</li>\n</ul>"
  },
  {
    "id": 757,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu điều kiện dạng <em>\"To p, it is necessary that q\"</em>.",
    "cheat": "<em>\"Để qua môn (p), điều kiện cần (necessary) là điểm trung bình trên 5 (q)\"</em>:<br>Cấu trúc <code>p, it is necessary that q</code> (hay <code>q is necessary for p</code>) \\(\\implies\\) <strong>\\(p \\to q\\)</strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let<br>\\(p =\\) \"You passed this class\"<br>\\(q =\\) \"Your average course grade is above 5\"<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"To pass this class, it is <span class='kw' data-k='3'>necessary</span> that your average course grade is above 5\"</em></p><p>(i) \\(\\neg p \\to \\neg q\\)<br>(ii) \\(q \\to p\\)<br>(iii) \\(p \\land q\\)<br>(iv) \\(p \\to q\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Để qua môn, <span class='kw' data-k='3'>điều kiện cần</span> là điểm trung bình trên 5\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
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
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong phép kéo theo \\(p \\to q\\): \\(p\\) là điều kiện đủ cho \\(q\\), và \\(q\\) là điều kiện cần cho \\(p\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><em>\"q is necessary for p\"</em> dịch là \\(p \\to q\\), khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ mẹo:</strong> <code>necessary</code> đứng ở vế kết luận (bên phải mũi tên \\(\\to\\)), <code>sufficient</code> đứng ở vế giả thiết (bên trái mũi tên \\(\\to\\))!</li>\n</ul>"
  },
  {
    "id": 758,
    "code": "[C11-HUF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Prefix Codes</em>)",
    "topic": "Kiểm tra bộ mã tiền tố (<em>prefix codes</em>).",
    "cheat": "Bộ mã tiền tố không cho phép từ mã này là phần đầu (tiền tố) của từ mã khác:<br>• <strong>(i)</strong> <code>11, 101, 01, 001</code> \\(\\to\\) <strong>Hợp lệ!</strong><br>• (ii) <code>10</code> (b) là tiền tố của <code>100</code> (e) \\(\\to\\) <strong>Loại!</strong><br>• <strong>(iii)</strong> <code>101, 011, 100, 001, 11111</code> \\(\\to\\) <strong>Hợp lệ!</strong><br>\\(\\implies\\) <strong>(i) and (iii)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given some coding schemes<br>(i) <code>a: 11, b: 101, c: 01, e: 001</code><br>(ii) <code>a: 0, b: 10, e: 100, i: 111</code><br>(iii) <code>a: 101, e: 011, i: 100, n: 001, m: 11111</code><br>Which are <span class='kw' data-k='1'>prefix codes</span>?</p>",
    "viQ": "<p>Trong các bộ mã hóa trên, bộ nào là <span class='kw' data-k='1'>mã tiền tố</span> (<em>prefix codes</em>)?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "All of them are prefix codes",
      "D": "(i) and (iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "C": "Tất cả đều là mã tiền tố",
      "D": "(i) và (iii)"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mã tiền tố (<em>prefix code</em>): không có từ mã nào trùng với đoạn đầu của một từ mã khác.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(ii) vi phạm vì <code>10</code> là tiền tố của <code>100</code>; (i) và (iii) đều thỏa mãn. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>So sánh các từ mã ngắn nhất trước (như <code>0</code> hay <code>10</code>) để phát hiện ngay tiền tố trùng!</li>\n</ul>"
  },
  {
    "id": 759,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm lực lượng của tập hợp lồng nhau \\(\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}\\).",
    "cheat": "Lọc bỏ phần tử trùng (<code>1</code> xuất hiện 2 lần):<br>Các phần tử phân biệt là: <code>1</code>, <code>{1}</code>, <code>3</code>, <code>{1, 3}</code> \\(\\implies\\) <strong><code>4</code></strong> phần tử \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>cardinality</span> of the set<br>\\(\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>lực lượng</span> (số phần tử) của tập hợp \\(\\{1, \\{1\\}, 1, 3, \\{1, 3\\}\\}\\).</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "5",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tập hợp không tính phần tử lặp lại, và phân biệt phần tử <code>1</code> với tập hợp <code>{1}</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Có 4 phần tử phân biệt: \\(1, \\{1\\}, 3, \\{1, 3\\}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy đếm 5 (C):</strong> Số <code>1</code> bị lặp 2 lần nên chỉ tính 1 lần!</li>\n</ul>"
  },
  {
    "id": 760,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Big-O</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho \\(x^2 + x^2 \\log x = O(x^n)\\).",
    "cheat": "Số hạng lớn nhất là \\(x^2 \\log x\\): không bị chặn bởi \\(x^2\\), nhưng bị chặn bởi \\(x^3\\) \\(\\implies n_{\\min} = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(n\\)</span> such that the following function is <span class='kw' data-k='2'>\\(O(x^n)\\)</span><br>\\[x^2 + x^2 \\log x\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(n\\) nhỏ nhất</span> sao cho hàm \\(x^2 + x^2 \\log x\\) là <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.</p>",
    "options": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "1",
      "E": "0"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì \\(\\log x\\) tăng vô hạn nhưng chậm hơn \\(x\\), nên \\(x^2 \\log x \\notin O(x^2)\\) mà \\(x^2 \\log x \\in O(x^3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = 2\\) không đủ để chặn \\(x^2 \\log x\\), nên số nguyên nhỏ nhất thỏa mãn là \\(n = 3\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn 2 (B):</strong> Quên mất nhân tử \\(\\log x\\) làm hàm tăng nhanh hơn \\(x^2\\)!</li>\n</ul>"
  },
  {
    "id": 761,
    "code": "[C10-MST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Kruskal's Algorithm</em>)",
    "topic": "Tìm cạnh cuối cùng được thêm vào cây khung nhỏ nhất bằng thuật toán Kruskal.",
    "cheat": "Sắp xếp cạnh tăng dần (6 đỉnh \\(\\implies\\) cần 5 cạnh):<br>1. <code>AB</code> (1)<br>2. <code>BE</code> (1)<br>3. <code>DE</code> (1)<br>4. <code>CF</code> (2)<br><em>(Bỏ qua <code>AD</code> (3) vì tạo chu trình <code>A-B-E-D-A</code>)</em><br>5. <strong><code>EF</code> (4)</strong> (Cạnh cuối cùng nối 2 cụm!)<br>\\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>If using the <span class='kw' data-k='1'>Kruskal's algorithm</span> to find a minimum spanning tree \\(T\\) from the graph below, which edge is <span class='kw' data-k='2'>added to \\(T\\) in the last step</span>?</p>\n<svg width=\"290\" height=\"175\" viewBox=\"0 0 290 175\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"45\" y1=\"38\" x2=\"145\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"145\" y1=\"38\" x2=\"245\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"45\" y1=\"38\" x2=\"45\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"145\" y1=\"38\" x2=\"45\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"145\" y1=\"38\" x2=\"145\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"245\" y1=\"38\" x2=\"145\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"245\" y1=\"38\" x2=\"245\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"45\" y1=\"132\" x2=\"145\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"145\" y1=\"132\" x2=\"245\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"45\" cy=\"38\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"145\" cy=\"38\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"245\" cy=\"38\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"45\" cy=\"132\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"145\" cy=\"132\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"245\" cy=\"132\" r=\"14\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <text x=\"45\" y=\"43\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n  <text x=\"145\" y=\"43\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">B</text>\n  <text x=\"245\" y=\"43\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">C</text>\n  <text x=\"45\" y=\"137\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">D</text>\n  <text x=\"145\" y=\"137\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">E</text>\n  <text x=\"245\" y=\"137\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">F</text>\n  <text x=\"95\" y=\"29\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"195\" y=\"29\" font-size=\"12\" fill=\"#0f172a\">6</text>\n  <text x=\"30\" y=\"88\" font-size=\"12\" fill=\"#0f172a\">3</text>\n  <text x=\"98\" y=\"96\" font-size=\"12\" fill=\"#0f172a\">5</text>\n  <text x=\"152\" y=\"88\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"200\" y=\"96\" font-size=\"12\" fill=\"#0f172a\">5</text>\n  <text x=\"255\" y=\"88\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"95\" y=\"150\" font-size=\"12\" fill=\"#0f172a\">1</text>\n  <text x=\"195\" y=\"150\" font-size=\"12\" fill=\"#0f172a\">4</text>\n</svg>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Kruskal</span> tìm cây khung nhỏ nhất \\(T\\) của đồ thị trên, cạnh nào <span class='kw' data-k='2'>được thêm vào \\(T\\) ở bước cuối cùng</span>?</p>",
    "options": {
      "A": "CE",
      "B": "AD",
      "C": "BC",
      "D": "BD",
      "E": "[EF]"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có 6 đỉnh nên cây khung nhỏ nhất có đúng 5 cạnh.</li>\n<li>Kruskal chọn từ cạnh nhẹ nhất trở lên và bỏ qua cạnh nào tạo chu trình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn <code>AB(1)</code>, <code>BE(1)</code>, <code>DE(1)</code>, <code>CF(2)</code>. Bỏ <code>AD(3)</code> vì tạo chu trình <code>A-B-E-D</code>.</li>\n<li>Cạnh thứ 5 (cuối cùng) nối hai thành phần <code>{A,B,D,E}</code> và <code>{C,F}</code> là <strong><code>EF(4)</code></strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ bỏ qua <code>AD (3)</code>:</strong> <code>AD</code> tạo chu trình khép kín với <code>AB, BE, DE</code> nên phải nhảy sang <code>EF (4)</code>!</li>\n</ul>"
  },
  {
    "id": 762,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "Đếm số chuỗi bit độ dài 6 không có hai bit <code>0</code> liên tiếp.",
    "cheat": "Gọi \\(a_n\\) là số chuỗi bit độ dài \\(n\\) không có <code>00</code>:<br>\\(a_1 = 2,\\ a_2 = 3,\\ a_n = a_{n-1} + a_{n-2}\\) (dãy Fibonacci):<br>• \\(a_3 = 5,\\ a_4 = 8,\\ a_5 = 13,\\ a_6 = \\mathbf{21}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Counting <span class='kw' data-k='1'>bit strings of length 6</span> with <span class='kw' data-k='2'>no two consecutive 0s</span>.</p>",
    "viQ": "<p>Đếm số <span class='kw' data-k='1'>chuỗi bit độ dài 6</span> sao cho <span class='kw' data-k='2'>không có hai bit 0 liên tiếp</span>.</p>",
    "options": {
      "A": "21",
      "B": "13",
      "C": "8",
      "D": "35"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chuỗi độ dài \\(n\\) kết thúc bằng <code>1</code> (có \\(a_{n-1}\\) cách) hoặc kết thúc bằng <code>10</code> (có \\(a_{n-2}\\) cách), nên \\(a_n = a_{n-1} + a_{n-2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_1=2,\\ a_2=3,\\ a_3=5,\\ a_4=8,\\ a_5=13,\\ a_6=21\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ giá trị khởi đầu:</strong> Với \\(n=1\\) có 2 chuỗi (<code>0, 1</code>), \\(n=2\\) có 3 chuỗi (<code>01, 10, 11</code>) — chính là \\(F_{n+2}\\)!</li>\n</ul>"
  },
  {
    "id": 763,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Decision Trees</em>)",
    "topic": "Tìm số lần cân tối thiểu bằng cân đĩa để tìm 1 đồng xu giả nhẹ hơn trong 6 đồng xu.",
    "cheat": "Mỗi lần cân đĩa có 3 kết quả (trái nhẹ hơn, phải nhẹ hơn, bằng nhau):<br>• 1 lần cân: tối đa \\(3^1 = 3 < 6\\) (không đủ)<br>• 2 lần cân: tối đa \\(3^2 = 9 \\ge 6\\) (<strong>Đủ!</strong>)<br>\\(\\implies\\) Cần tối thiểu <strong><code>2</code></strong> lần cân \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>weighings of a balance scale</span> are needed to find a <span class='kw' data-k='2'>lighter counterfeit coin among six coins</span>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>lần cân bằng cân đĩa</span> để tìm ra <span class='kw' data-k='2'>1 đồng xu giả nhẹ hơn trong 6 đồng xu</span>?</p>",
    "options": {
      "A": "4",
      "B": "1",
      "C": "2",
      "D": "3"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo cây quyết định tam phân: \\(k\\) lần cân phân biệt được tối đa \\(3^k\\) đồng xu khi biết trước đồng giả nhẹ hơn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lần 1: cân 3 vs 3 để tìm nhóm 3 đồng nhẹ hơn. Lần 2: cân 1 vs 1 trong nhóm 3 đồng đó để xác định đồng giả. Tổng cộng 2 lần cân. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức:</strong> \\(\\lceil \\log_3(N) \\rceil = \\lceil \\log_3(6) \\rceil = 2\\)!</li>\n</ul>"
  },
  {
    "id": 764,
    "code": "[C10-DEG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Handshaking Theorem</em>)",
    "topic": "Tìm số đỉnh của đơn đồ thị đều bậc 3 có 15 cạnh.",
    "cheat": "Áp dụng định lý bắt tay: \\(\\sum \\deg(v) = 2|E|\\)<br>\\(3 \\cdot V = 2 \\times 15 = 30 \\implies V = \\mathbf{10}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>simple graph</span> whose vertices are of <span class='kw' data-k='2'>degree 3</span>. If \\(G\\) has <span class='kw' data-k='3'>15 edges</span>, how many vertices does \\(G\\) have?</p>",
    "viQ": "<p>Cho đơn đồ thị \\(G\\) có mọi đỉnh đều <span class='kw' data-k='2'>bậc 3</span> và có <span class='kw' data-k='3'>15 cạnh</span>. \\(G\\) có bao nhiêu đỉnh?</p>",
    "options": {
      "A": "10",
      "B": "20",
      "C": "5",
      "D": "25",
      "E": "Such G does not exist"
    },
    "viOptions": {
      "E": "Không tồn tại đồ thị G như vậy"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổng bậc của tất cả các đỉnh luôn bằng hai lần số cạnh: \\(3V = 2E\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(3V = 2 \\times 15 = 30 \\implies V = 10\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân 2 (C):</strong> Lấy \\(15 / 3 = 5\\) là sai (đồ thị 5 đỉnh bậc 3 không tồn tại vì số đỉnh bậc lẻ phải chẵn)!</li>\n</ul>"
  },
  {
    "id": 765,
    "code": "[C6-CNT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số lượng số tự nhiên có 8 chữ số chia hết cho 10.",
    "cheat": "• Chữ số đầu tiên: <code>1..9</code> (<strong>9</strong> cách)<br>• 6 chữ số ở giữa: <code>0..9</code> (<strong>\\(10^6\\)</strong> cách)<br>• Chữ số tận cùng: bắt buộc <code>0</code> (<strong>1</strong> cách)<br>Tổng = \\(9 \\times 10^6 = \\mathbf{9\\ 000\\ 000}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>8-digits numbers</span> that are <span class='kw' data-k='2'>divisible by 10</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số có 8 chữ số</span> <span class='kw' data-k='2'>chia hết cho 10</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "9 000 001",
      "C": "10 000 000",
      "D": "10 000 001",
      "E": "9 000 000"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số có 8 chữ số nằm từ \\(10\\ 000\\ 000\\) đến \\(99\\ 999\\ 999\\) (có \\(90\\ 000\\ 000\\) số), và cứ 10 số liên tiếp có đúng 1 số chia hết cho 10.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(9 \\times 10^6 \\times 1 = 9\\ 000\\ 000\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ chữ số đầu khác 0:</strong> Có 9 cách chọn chữ số đầu (không phải 10 cách như bẫy C)!</li>\n</ul>"
  },
  {
    "id": 766,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Euler &amp; Hamilton</em>)",
    "topic": "Kiểm tra chân trị hai mệnh đề kéo theo về đường đi Euler và Hamilton.",
    "cheat": "• <strong>(i)</strong> \\(Q_3\\) có đường đi Hamilton (Đúng) \\(\\to\\) \\(K_7\\) bậc 6 chẵn nên có đường đi Euler (Đúng) \\(\\implies T \\to T = \\mathbf{T}\\)!<br>• <strong>(ii)</strong> \\(K_{4,3}\\) có 4 đỉnh bậc 3 lẻ \\(\\implies\\) <strong>KHÔNG</strong> có đường đi Euler (Sai) \\(\\implies F \\to \\dots = \\mathbf{T}\\)!<br>\\(\\implies\\) <strong>Cả (i) và (ii) đều ĐÚNG</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following propositions is <span class='kw' data-k='1'>TRUE</span>?<br>(i) If \\(Q_3\\) has a Hamilton path, then \\(K_7\\) has an Euler path<br>(ii) If \\(K_{4,3}\\) has an Euler path, then \\(W_7\\) has an Euler path</p>",
    "viQ": "<p>Mệnh đề kéo theo nào sau đây <span class='kw' data-k='1'>ĐÚNG</span>?</p>",
    "options": {
      "A": "None of the other choices",
      "B": "(i) only",
      "C": "Both (i) and (ii)",
      "D": "(ii) only"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Chỉ có (i)",
      "C": "Cả (i) và (ii)",
      "D": "Chỉ có (ii)"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép kéo theo \\(A \\to B\\) luôn đúng khi \\(A\\) sai (<em>vacuously true</em>) hoặc khi cả \\(A, B\\) đều đúng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i): \\(T \\to T = T\\). (ii): \\(K_{4,3}\\) có 4 đỉnh bậc 3 nên giả thiết sai \\(\\implies F \\to F = T\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy (ii):</strong> Cả hai vế của (ii) đều Sai, nhưng <code>Sai → Sai</code> trong logic lại là <strong>ĐÚNG</strong>!</li>\n</ul>"
  },
  {
    "id": 767,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Inclusion-Exclusion</em>)",
    "topic": "Đếm số nguyên dương \\(\\le 999\\) không chia hết cho cả 3 lẫn 4.",
    "cheat": "• Chia hết cho 3: \\(\\lfloor 999/3 \\rfloor = 333\\)<br>• Chia hết cho 4: \\(\\lfloor 999/4 \\rfloor = 249\\)<br>• Chia hết cho 12: \\(\\lfloor 999/12 \\rfloor = 83\\)<br>Số chia hết cho 3 hoặc 4 = \\(333 + 249 - 83 = 499\\).<br>Số <strong>không</strong> chia hết cho cả hai = \\(999 - 499 = \\mathbf{500}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers not exceeding 999</span> and <span class='kw' data-k='2'>divisible by neither 3 nor 4</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương không vượt quá 999</span> và <span class='kw' data-k='2'>không chia hết cho cả 3 lẫn 4</span>?</p>",
    "options": {
      "A": "500",
      "B": "499",
      "C": "453",
      "D": "536",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng nguyên lý bù trừ: \\(|\\overline{A \\cup B}| = N - (|A| + |B| - |A \\cap B|)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(999 - (333 + 249 - 83) = 999 - 499 = 500\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn 499 (B):</strong> 499 là số lượng các số <em>có</em> chia hết cho 3 hoặc 4, đề hỏi <em>neither 3 nor 4</em>!</li>\n</ul>"
  },
  {
    "id": 768,
    "code": "[C4-BAS-03]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Binary Arithmetic</em>)",
    "topic": "Tính tổng hai số nhị phân <code>101110 + 110111</code>.",
    "cheat": "• <code>101110₂</code> = \\(32 + 8 + 4 + 2 = 46\\)<br>• <code>110111₂</code> = \\(32 + 16 + 4 + 2 + 1 = 55\\)<br>• Tổng = \\(46 + 55 = 101 = 64 + 32 + 4 + 1 =\\) <strong><code>1100101</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>sum in binary representation</span> <code>101110 + 110111</code></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>tổng trong hệ nhị phân</span>: <code>101110 + 110111</code>.</p>",
    "options": {
      "A": "1100101",
      "B": "1100111",
      "C": "1000101",
      "D": "1010101"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cộng từ phải sang trái theo quy tắc \\(1 + 1 = 0\\) nhớ 1, hoặc đổi nhanh sang thập phân để kiểm tra chéo.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bit cuối: \\(0 + 1 = 1\\); bit thứ hai: \\(1 + 1 = 0\\) nhớ 1; tiếp tục cho ra <code>1100101</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 2 bit cuối:</strong> <code>10 + 11</code> luôn tận cùng là <code>01</code> (loại B có đuôi <code>11</code>)!</li>\n</ul>"
  },
  {
    "id": 769,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"Every student of class 1A has visited Brazil or Columbia\"</em>.",
    "cheat": "• <code>Every student of class 1A</code> \\(\\implies \\forall x(A(x) \\to \\dots)\\)<br>• <code>has visited Brazil or Columbia</code> \\(\\implies (B(x) \\lor C(x))\\)<br>\\(\\implies \\mathbf{\\forall x(A(x) \\to (B(x) \\lor C(x)))}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(x\\) represent a student in a university. Let<br>\\(A(x) =\\) \"\\(x\\) is a student of class 1A\"<br>\\(B(x) =\\) \"\\(x\\) has visited Brazil\"<br>\\(C(x) =\\) \"\\(x\\) has visited Columbia\"<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Every student of class 1A has visited Brazil or Columbia\"</em></p><p>(i) \\(\\forall x(A(x) \\land (B(x) \\lor C(x)))\\)<br>(ii) \\(\\exists x(A(x) \\to (B(x) \\lor C(x)))\\)<br>(iii) \\(\\forall x(A(x) \\to (B(x) \\lor C(x)))\\)<br>(iv) \\(\\forall x(A(x) \\land (B(x) \\land C(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Mọi sinh viên lớp 1A đều đã từng thăm Brazil hoặc Columbia\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với <code>Every...</code>, điều kiện giới hạn miền \\(A(x)\\) luôn kết hợp bằng phép kéo theo \\(\\to\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x(A(x) \\to (B(x) \\lor C(x)))\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Thấy <code>Every</code> là chọn \\(\\forall x(A(x) \\to \\dots)\\), loại ngay (i), (iv) dùng \\(\\land\\) và (ii) dùng \\(\\exists\\)!</li>\n</ul>"
  },
  {
    "id": 770,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Binary Search Trees</em>)",
    "topic": "Tìm chiều cao của BST khi chèn dãy <code>10, 1, 3, 5, 15, 12, 16</code>.",
    "cheat": "Gốc: <code>10</code> (mức 0):<br>• Nhánh trái: <code>10 → 1 (1) → 3 (2) → 5 (3)</code><br>• Nhánh phải: <code>10 → 15 (1) → 12, 16 (2)</code><br>Chiều cao = mức lớn nhất = <strong><code>3</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>The following numbers are inserted into an empty <span class='kw' data-k='1'>binary search tree</span> in the given order:<br><code>10, 1, 3, 5, 15, 12, 16</code>. What is the <span class='kw' data-k='2'>height</span> of the binary search tree?</p>",
    "viQ": "<p>Chèn lần lượt các số <code>10, 1, 3, 5, 15, 12, 16</code> vào <span class='kw' data-k='1'>cây tìm kiếm nhị phân</span> rỗng. <span class='kw' data-k='2'>Chiều cao</span> của cây là bao nhiêu?</p>",
    "options": {
      "A": "5",
      "B": "4",
      "C": "2",
      "D": "3"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Độ dài đường đi dài nhất từ gốc 10 đến lá sâu nhất là \\(10 \\to 1 \\to 3 \\to 5\\) (3 cạnh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chiều cao cây bằng 3. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ:</strong> Gốc ở mức 0 nên đường đi gồm 4 đỉnh (10, 1, 3, 5) có chiều cao bằng 3!</li>\n</ul>"
  },
  {
    "id": 771,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Phủ định câu điều kiện <em>\"If p, then q and r\"</em>.",
    "cheat": "\\(\\neg[p \\to (q \\land r)] \\equiv p \\land \\neg(q \\land r) \\equiv \\mathbf{p \\land (\\neg q \\lor \\neg r)}\\)<br>\\(\\implies\\) <em>\"You want to pass this course, <strong>and</strong> you should not study hard <strong>or</strong> you should not go to class regularly.\"</em> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>negation</span> of the statement<br><em>\"If you want to pass this course, then you should study hard and go to class regularly.\"</em></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>phủ định</span> của phát biểu: <em>\"Nếu bạn muốn qua môn này, thì bạn nên học chăm và đi học đều đặn.\"</em></p>",
    "options": {
      "A": "If you want to pass this course, then you should not study hard and should not go to class regularly.",
      "B": "If you do not want to pass this course, then you should study hard and go to class regularly.",
      "C": "You want to pass this course, and you should not study hard or you should not go to class regularly.",
      "D": "You do not want to pass this course, and you should study hard or you should go to class regularly."
    },
    "viOptions": {
      "A": "Nếu bạn muốn qua môn, thì bạn không nên học chăm và không nên đi học đều.",
      "B": "Nếu bạn không muốn qua môn, thì bạn nên học chăm và đi học đều.",
      "C": "Bạn muốn qua môn này, và bạn không nên học chăm hoặc không nên đi học đều đặn.",
      "D": "Bạn không muốn qua môn, và bạn nên học chăm hoặc đi học đều."
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phủ định \\(p \\to (q \\land r)\\) gồm hai bước: \\(\\neg(p \\to X) \\equiv p \\land \\neg X\\), và De Morgan \\(\\neg(q \\land r) \\equiv \\neg q \\lor \\neg r\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kết quả là \\(p \\land (\\neg q \\lor \\neg r)\\), khớp với C. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Hai dấu hiệu nhận diện:</strong> Giữ nguyên vế đầu \\(p\\) nối bằng <code>and</code>, và đổi <code>and</code> ở vế sau thành <code>or</code>!</li>\n</ul>"
  },
  {
    "id": 772,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graph Isomorphism</em>)",
    "topic": "Tìm phát biểu SAI về đồ thị \\(G\\) đẳng cấu với bánh xe \\(W_n\\).",
    "cheat": "• (i) \\(W_n\\) có \\(n+1\\) đỉnh, nên có 10 đỉnh \\(\\implies n=9\\) (Đúng).<br>• <strong>(ii)</strong> Hai đồ thị đẳng cấu không nhất thiết có ma trận kề giống hệt nhau (tùy thuộc vào cách đánh số thứ tự đỉnh!) \\(\\implies\\) <strong>SAI!</strong><br>• (iii) Cùng số cạnh (Đúng).<br>• (iv) \\(W_3 \\cong K_4\\) có 4 đỉnh bậc 3 (Đúng).<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(G\\) be a simple graph that is <span class='kw' data-k='1'>isomorphic to the wheel \\(W_n\\)</span>. Find the <span class='kw' data-k='2'>INCORRECT statements</span>.<br>(i) If \\(G\\) has 10 vertices then \\(n = 9\\).<br>(ii) The adjacency matrices of \\(G\\) and \\(W_n\\) are identical.<br>(iii) The number of edges in \\(G\\) and \\(W_n\\) are the same.<br>(iv) If \\(n = 3\\) then \\(G\\) has exactly 4 vertices of degree 3.</p>",
    "viQ": "<p>Cho đơn đồ thị \\(G\\) <span class='kw' data-k='1'>đẳng cấu với bánh xe \\(W_n\\)</span>. Tìm <span class='kw' data-k='2'>phát biểu SAI</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đẳng cấu bảo toàn số đỉnh, số cạnh và bậc đỉnh, nhưng ma trận kề có thể khác nhau theo thứ tự hoán vị đỉnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Phát biểu (ii) sai vì ma trận kề chỉ giống nhau sau khi sắp xếp lại thứ tự đỉnh tương ứng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Quy tắc bất biến đẳng cấu: Số đỉnh, số cạnh, dãy bậc đỉnh luôn giống nhau; <strong>ma trận kề thì KHÔNG bắt buộc giống nhau</strong>!</li>\n</ul>"
  },
  {
    "id": 773,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Adjacency Matrix</em>)",
    "topic": "Tính chất ma trận kề \\(A\\) của đa đồ thị có hướng \\(n\\) đỉnh.",
    "cheat": "Kiểm tra từng câu:<br>• A sai: đồ thị có hướng không cần ma trận đối xứng.<br>• <strong>B đúng:</strong> Nếu mọi phần tử trên đường chéo chính \\(a_{ii} \\ne 0\\) (tức \\(\\ge 1\\)) thì mỗi đỉnh trong \\(n\\) đỉnh có ít nhất 1 khuyên \\(\\implies\\) tổng cộng ít nhất \\(n\\) khuyên!<br>• C sai: đa đồ thị có cạnh bội nên phần tử có thể \\(> 1\\).<br>• D sai: có khuyên thì đường chéo chính phải khác 0.<br>\\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>multigraph with directed edges</span> containing \\(n\\) vertices, and \\(A\\) be the <span class='kw' data-k='2'>adjacency matrix</span> of \\(G\\). Find the <span class='kw' data-k='3'>correct statement</span>.</p>",
    "viQ": "<p>Cho \\(G\\) là <span class='kw' data-k='1'>đa đồ thị có hướng</span> \\(n\\) đỉnh và \\(A\\) là <span class='kw' data-k='2'>ma trận kề</span> của \\(G\\). Tìm <span class='kw' data-k='3'>phát biểu đúng</span>.</p>",
    "options": {
      "A": "A is a symmetric matrix with n rows and n columns.",
      "B": "If all entries on the main diagonal of A are non-zero, then G has at least n loops.",
      "C": "The entries of A can only take the values 0 or 1.",
      "D": "If G has a loop, then the entries of A on the main diagonal are zero."
    },
    "viOptions": {
      "A": "A là ma trận đối xứng cỡ n x n.",
      "B": "Nếu mọi phần tử trên đường chéo chính của A đều khác 0, thì G có ít nhất n khuyên.",
      "C": "Các phần tử của A chỉ nhận giá trị 0 hoặc 1.",
      "D": "Nếu G có một khuyên, các phần tử trên đường chéo chính của A đều bằng 0."
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phần tử \\(a_{ii}\\) đếm số cung khuyên (từ đỉnh \\(i\\) về chính \\(i\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nếu tất cả \\(n\\) phần tử trên đường chéo chính đều \\(\\ge 1\\), tổng số khuyên \\(\\sum_{i=1}^n a_{ii} \\ge n\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Lưu ý hai từ khóa <em>multigraph</em> (có cạnh bội \\(\\to\\) loại C) và <em>directed</em> (có hướng \\(\\to\\) loại A).</li>\n</ul>"
  },
  {
    "id": 774,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Tree Terminology</em>)",
    "topic": "Đếm số lá (<em>leaves</em>) của cây có gốc \\(T\\).",
    "cheat": "Đếm các đỉnh không có đỉnh con nào trên hình:<br><code>f, g, e, j, k, m</code> \\(\\implies\\) Tổng cộng <strong><code>6</code></strong> lá! \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>leaves</span> does a tree \\(T\\) have?</p>\n<svg width=\"260\" height=\"210\" viewBox=\"0 0 260 210\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"130\" y1=\"22\" x2=\"80\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"22\" x2=\"178\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"80\" y1=\"62\" x2=\"45\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"80\" y1=\"62\" x2=\"112\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"62\" x2=\"132\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"62\" x2=\"212\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"108\" x2=\"20\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"108\" x2=\"72\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"132\" y1=\"108\" x2=\"132\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"212\" y1=\"108\" x2=\"178\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"212\" y1=\"108\" x2=\"240\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"240\" y1=\"152\" x2=\"240\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"130\" cy=\"22\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"80\" cy=\"62\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"178\" cy=\"62\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"45\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"112\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"132\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"212\" cy=\"108\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"20\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"72\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"132\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"178\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"240\" cy=\"152\" r=\"3.5\" fill=\"#475569\"/>\n  <circle cx=\"240\" cy=\"195\" r=\"3.5\" fill=\"#475569\"/>\n  <text x=\"130\" y=\"13\" font-size=\"11\" font-style=\"italic\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"68\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"186\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"33\" y=\"110\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"98\" y=\"110\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"140\" y=\"110\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">h</text>\n  <text x=\"220\" y=\"110\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">i</text>\n  <text x=\"16\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"68\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"128\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">j</text>\n  <text x=\"174\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">k</text>\n  <text x=\"247\" y=\"155\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">l</text>\n  <text x=\"247\" y=\"198\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">m</text>\n</svg>",
    "viQ": "<p>Cây \\(T\\) trên có bao nhiêu <span class='kw' data-k='1'>lá</span> (<em>leaves</em>)?</p>",
    "options": {
      "A": "6",
      "B": "8",
      "C": "7",
      "D": "5"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lá (<em>leaf</em>) là đỉnh không có con nào (bậc ra bằng 0).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các lá của \\(T\\) gồm: <code>f, g, e, j, k, m</code> (6 lá). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ tính cả <code>e</code></strong> (ở tầng giữa nhưng không có con) và <strong>không tính <code>l</code></strong> (vì <code>l</code> có con là <code>m</code>)!</li>\n</ul>"
  },
  {
    "id": 775,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Rules of Inference</em>)",
    "topic": "Kiểm tra tính hợp lệ của 3 lập luận toán học.",
    "cheat": "• (i) Có \\(x^2 > 4\\) suy ra \\(x > 2\\) \\(\\to\\) Sai (ví dụ \\(x = -3\\), ngụy biện khẳng định kết luận).<br>• <strong>(ii)</strong> Nếu \\(x < -2 \\implies x^2 > 4\\). Giả sử \\(x^2 \\le 4\\) (\\(\\neg q\\)) \\(\\implies x \\ge -2\\) (\\(\\neg p\\)) \\(\\to\\) <strong>Modus Tollens (Hợp lệ!)</strong><br>• (iii) Có \\(x \\le 2\\) suy ra \\(x^2 \\le 4\\) \\(\\to\\) Sai (ví dụ \\(x = -3\\), ngụy biện phủ định giả thiết).<br>\\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Determine whether each of these arguments is <span class='kw' data-k='1'>valid</span>.<br>(i) If \\(x\\) is a real number such that \\(x > 2\\), then \\(x^2 > 4\\). Suppose that \\(x^2 > 4\\). Then \\(x > 2\\).<br>(ii) If \\(x\\) is a real number with \\(x < -2\\), then \\(x^2 > 4\\). Suppose that \\(x^2 \\le 4\\). Then \\(x \\ge -2\\).<br>(iii) If \\(x\\) is a real number with \\(x > 2\\), then \\(x^2 > 4\\). Suppose that \\(x \\le 2\\). Then \\(x^2 \\le 4\\).</p>",
    "viQ": "<p>Xác định lập luận nào sau đây là <span class='kw' data-k='1'>hợp lệ</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phủ định của \\(x < -2\\) là \\(x \\ge -2\\), và phủ định của \\(x^2 > 4\\) là \\(x^2 \\le 4\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(ii) áp dụng chính xác quy tắc <em>Modus Tollens</em>: \\(p \\to q,\\ \\neg q \\vdash \\neg p\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Thử phản ví dụ <code>x = -3</code> là loại ngay (i) và (iii)!</li>\n</ul>"
  },
  {
    "id": 776,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề SAI trên tập số thực \\(\\mathbb{R}\\).",
    "cheat": "• (i) \\(\\exists x(x^2 = 2)\\): Đúng (\\(x = \\sqrt{2}\\))<br>• <strong>(ii) \\(\\exists x(x^2 = -1)\\)</strong>: <strong>SAI</strong> trên tập số thực (vì \\(x^2 \\ge 0\\))!<br>• (iii) \\(\\exists x(x^2 = x)\\): Đúng (\\(x = 0, 1\\))<br>• (iv) \\(\\exists x(x^2 < x)\\): Đúng (\\(x = 0.5\\))<br>\\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Assume that the domain of \\(x\\) consists of <span class='kw' data-k='1'>all real numbers</span>. Which proposition is <span class='kw' data-k='2'>FALSE</span>?</p><p>(i) \\(\\exists x(x^2 = 2)\\)<br>(ii) \\(\\exists x(x^2 = -1)\\)<br>(iii) \\(\\exists x(x^2 = x)\\)<br>(iv) \\(\\exists x(x^2 < x)\\)</p>",
    "viQ": "<p>Giả sử miền của \\(x\\) là <span class='kw' data-k='1'>tập số thực</span>. Mệnh đề nào <span class='kw' data-k='2'>SAI</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bình phương của mọi số thực đều không âm (\\(x^2 \\ge 0\\)), nên không tồn tại số thực nào thỏa \\(x^2 = -1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có <strong>(ii)</strong> sai trên \\(\\mathbb{R}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ miền xét là số thực \\(\\mathbb{R}\\)</strong> (không phải số phức \\(\\mathbb{C}\\))!</li>\n</ul>"
  },
  {
    "id": 777,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"For each of the three animals, cats, dogs, and ferrets, there is a student in your class who has this animal as a pet.\"</em>",
    "cheat": "Với mỗi loài (mèo, chó, chồn), đều có ít nhất 1 sinh viên trong lớp nuôi loài đó (không nhất thiết là cùng 1 người!):<br><strong>\\(\\exists x\\ C(x) \\land \\exists x\\ D(x) \\land \\exists x\\ F(x)\\)</strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(C(x) =\\) \"\\(x\\) has a cat,\"<br>\\(D(x) =\\) \"\\(x\\) has a dog,\"<br>\\(F(x) =\\) \"\\(x\\) has a ferret.\"<br>Let the domain consist of all students in your class.<br>Express the sentence<br><em>\"<span class='kw' data-k='1'>For each of the three animals</span>, cats, dogs, and ferrets, <span class='kw' data-k='2'>there is a student</span> in your class who has this animal as a pet.\"</em><br>in terms of \\(C(x), D(x), F(x)\\), quantifiers, and logical connectives.</p>",
    "viQ": "<p>Dịch câu <em>\"<span class='kw' data-k='1'>Với mỗi loài trong 3 loài</span> mèo, chó, chồn, <span class='kw' data-k='2'>đều có một sinh viên</span> trong lớp nuôi loài đó\"</em> sang biểu thức logic.</p>",
    "options": {
      "A": "(i) \\(\\exists x\\ C(x) \\lor \\exists x\\ D(x) \\lor \\exists x\\ F(x)\\)",
      "B": "(ii) \\(\\exists x\\ C(x) \\land \\exists x\\ D(x) \\land \\exists x\\ F(x)\\)",
      "C": "(iii) \\(\\forall x\\ (C(x) \\land D(x) \\land F(x))\\)",
      "D": "(iv) \\(\\forall x\\ (\\neg C(x) \\land \\neg D(x) \\land \\neg F(x))\\)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi loài có một sinh viên nuôi (ba sinh viên này có thể khác nhau), nên tách thành hội của 3 lượng từ tồn tại độc lập.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists x\\ C(x) \\land \\exists x\\ D(x) \\land \\exists x\\ F(x)\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn cấu trúc 3 lượng từ \\(\\exists x\\) nối bằng \\(\\land\\):</strong> Vì câu bắt đầu bằng <em>\"For each of the three animals...\"</em>!</li>\n</ul>"
  },
  {
    "id": 778,
    "code": "[C3-SRT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Sorting</em>)",
    "topic": "Độ phức tạp trường hợp xấu nhất của Insertion Sort.",
    "cheat": "Khi mảng bị sắp xếp ngược hoàn toàn, Insertion Sort cần \\(1 + 2 + \\dots + (n-1) = \\frac{n(n-1)}{2}\\) phép so sánh/dịch chuyển \\(\\implies \\mathbf{O(n^2)}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>worst case complexity</span> for <span class='kw' data-k='2'>insertion sort</span> is</p>",
    "viQ": "<p><span class='kw' data-k='1'>Độ phức tạp trường hợp xấu nhất</span> của thuật toán <span class='kw' data-k='2'>sắp xếp chèn (insertion sort)</span> là bao nhiêu?</p>",
    "options": {
      "A": "\\(O(n)\\)",
      "B": "\\(O(\\log n)\\)",
      "C": "\\(O(n!)\\)",
      "D": "\\(O(n \\cdot \\log n)\\)",
      "E": "\\(O(n^2)\\)"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Insertion Sort có độ phức tạp tốt nhất \\(O(n)\\) (khi mảng đã sắp xếp) và xấu nhất/trung bình \\(O(n^2)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trường hợp xấu nhất: \\(O(n^2)\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng nhầm với Merge Sort / Quick Sort (\\(O(n \\log n)\\))!</li>\n</ul>"
  },
  {
    "id": 779,
    "code": "[C4-BAS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Base Conversion</em>)",
    "topic": "Đổi số nhị phân <code>(1011 0111 1001)₂</code> sang hệ thập lục phân.",
    "cheat": "Đổi từng nhóm 4 bit:<br>• <code>1011</code> = \\(8+2+1 = 11 = \\mathbf{B}\\)<br>• <code>0111</code> = \\(4+2+1 = \\mathbf{7}\\)<br>• <code>1001</code> = \\(8+1 = \\mathbf{9}\\)<br>\\(\\implies\\) <strong><code>B79</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>hexadecimal notation</span> of <span class='kw' data-k='2'>\\((1011\\ 0111\\ 1001)_2\\)</span> is</p>",
    "viQ": "<p><span class='kw' data-k='1'>Biểu diễn hệ thập lục phân (hệ 16)</span> của <span class='kw' data-k='2'>\\((1011\\ 0111\\ 1001)_2\\)</span> là gì?</p>",
    "options": {
      "A": "B6B",
      "B": "A79",
      "C": "B79",
      "D": "B5B",
      "E": "A6B"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Gom từng cụm 4 bit từ phải sang trái rồi đổi sang ký tự hệ 16 tương ứng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>1011 → B</code>, <code>0111 → 7</code>, <code>1001 → 9</code> \\(\\implies\\) <code>B79</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra bit đầu và bit cuối: <code>1011 = 11 = B</code> và <code>1001 = 9</code> \\(\\implies\\) chỉ có B79 khớp!</li>\n</ul>"
  },
  {
    "id": 780,
    "code": "[C3-SRC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Searching</em>)",
    "topic": "Độ phức tạp của thuật toán tìm kiếm tuyến tính (<em>linear search</em>).",
    "cheat": "Tìm kiếm tuyến tính duyệt tuần tự tối đa qua \\(n\\) phần tử \\(\\implies \\mathbf{O(n)}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>complexity</span> of <span class='kw' data-k='2'>linear search algorithm</span> is</p>",
    "viQ": "<p><span class='kw' data-k='1'>Độ phức tạp</span> của <span class='kw' data-k='2'>thuật toán tìm kiếm tuyến tính</span> là bao nhiêu?</p>",
    "options": {
      "A": "\\(O(n!)\\)",
      "B": "\\(O(n \\log n)\\)",
      "C": "\\(O(n)\\)",
      "D": "\\(O(\\log n)\\)",
      "E": "\\(O(n^2)\\)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Linear search kiểm tra từng phần tử từ đầu đến cuối mảng, mất tối đa \\(n\\) bước so sánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Độ phức tạp là \\(O(n)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng nhầm với Binary search (\\(O(\\log n)\\), D)!</li>\n</ul>"
  },
  {
    "id": 781,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Big-O</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho \\(\\frac{x^5 \\log x + x^2}{x^7 + 1} = O(x^n)\\).",
    "cheat": "Chia bậc cao nhất của tử cho mẫu:<br>\\(\\frac{x^5 \\log x}{x^7} = \\mathbf{x^{-2} \\log x}\\)<br>Vì \\(\\log x \\to \\infty\\), nên \\(x^{-2}\\log x \\notin O(x^{-2})\\) mà là \\(O(x^{-1})\\) \\(\\implies n_{\\min} = \\mathbf{-1}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(n\\)</span> such that the following function is <span class='kw' data-k='2'>\\(O(x^n)\\)</span><br>\\[\\frac{x^5 \\log x + x^2}{x^7 + 1}\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(n\\) nhỏ nhất</span> sao cho hàm \\(\\frac{x^5 \\log x + x^2}{x^7 + 1}\\) là <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.</p>",
    "options": {
      "A": "0",
      "B": "2",
      "C": "-2",
      "D": "-3",
      "E": "-1"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\frac{x^5 \\log x}{x^7} = x^{-2} \\log x\\), nằm giữa \\(x^{-2}\\) và \\(x^{-1}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(x^{-2}\\log x\\) không bị chặn bởi \\(C x^{-2}\\) nên phải tăng số mũ lên \\(n = -1\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy -2 (C):</strong> Nhân tử \\(\\log x\\) buộc ta nâng bậc từ \\(-2\\) lên \\(-1\\)!</li>\n</ul>"
  },
  {
    "id": 782,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Adjacency Matrix</em>)",
    "topic": "Đếm số lượng số <code>1</code> trong ma trận kề của đồ thị bánh xe \\(W_5\\).",
    "cheat": "Đồ thị vô hướng đơn \\(W_5\\) có \\(2 \\times 5 = \\mathbf{10}\\) cạnh.<br>Mỗi cạnh ứng với 2 số <code>1</code> đối xứng qua đường chéo chính \\(\\implies\\) Tổng số lượng số <code>1</code> = \\(2 \\times 10 = \\mathbf{20}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>1s</span> are there in the <span class='kw' data-k='2'>adjacency matrix of \\(W_5\\)</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số 1</span> trong <span class='kw' data-k='2'>ma trận kề của đồ thị bánh xe \\(W_5\\)</span>?</p>",
    "options": {
      "A": "40",
      "B": "20",
      "C": "10",
      "D": "50",
      "E": "30"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổng các phần tử trong ma trận kề của đơn đồ thị bằng tổng bậc các đỉnh, tức \\(2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(W_5\\) có \\(|E| = 2(5) = 10\\) cạnh \\(\\implies\\) số lượng số <code>1</code> là \\(2 \\times 10 = 20\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn 10 (C):</strong> Quên nhân 2 vì ma trận kề của đồ thị vô hướng đối xứng!</li>\n</ul>"
  },
  {
    "id": 783,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Theo dõi giá trị đầu ra của thuật toán tính tổng chuỗi lũy thừa \\(1 + \\sum_{i=1}^n \\frac{x^i}{i!}\\).",
    "cheat": "Với \\(n = 4,\\ x = 3\\), vòng lặp tính \\(\\text{sum} = 1 + 3 + \\frac{9}{2} + \\frac{27}{6} + \\frac{81}{24}\\):<br>\\(= 1 + 3 + 4.5 + 4.5 + 3.375 = \\mathbf{16.375}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Given the algorithm</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">procedure TT(n, x: integer)\nsum := 1\ni := 0\ny := 1\nm := 1\nwhile (i &lt; n)\n    i := i + 1\n    m := m * i\n    y := y * x\n    sum := sum + y / m\nPrint(sum)</pre><p>If <span class='kw' data-k='1'>\\(n = 4,\\ x = 3\\)</span>, what is the <span class='kw' data-k='2'>output</span> of the algorithm?</p>",
    "viQ": "<p>Cho thuật toán trên. Nếu <span class='kw' data-k='1'>\\(n = 4,\\ x = 3\\)</span>, <span class='kw' data-k='2'>đầu ra</span> là bao nhiêu?</p>",
    "options": {
      "A": "18.04",
      "B": "16.175",
      "C": "18.4",
      "D": "16.35",
      "E": "16.375"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở bước \\(i\\): \\(m = i!\\), \\(y = x^i\\), nên thuật toán tính tổng Taylor bậc \\(n\\) của \\(e^x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(i=1: 1 + 3 = 4\\); \\(i=2: 4 + 4.5 = 8.5\\); \\(i=3: 8.5 + 4.5 = 13\\); \\(i=4: 13 + 81/24 = 13 + 3.375 = 16.375\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Tính chính xác phân số cuối: \\(\\frac{81}{24} = \\frac{27}{8} = 3.375\\) (đuôi <code>.375</code>)!</li>\n</ul>"
  },
  {
    "id": 784,
    "code": "[C2-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sequences</em>)",
    "topic": "Nhận diện dãy cấp số cộng (<em>arithmetic progression</em>).",
    "cheat": "Cấp số cộng có hiệu giữa hai số hạng liên tiếp luôn không đổi (công sai \\(d\\)):<br><strong>(iii) <code>5, 8, 11, 14, 17, ...</code></strong> có công sai \\(d = +3\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following sequences is an <span class='kw' data-k='1'>arithmetic progression</span>?</p><p>(i) \\(1, 0, -1, 0, 1, 0, -1, \\dots\\)<br>(ii) \\(-2, 3, -\\frac{4}{3}, \\frac{8}{9}, -\\frac{16}{27}, \\dots\\)<br>(iii) \\(5, 8, 11, 14, 17, \\dots\\)<br>(iv) \\(1, \\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}, \\dots\\)</p>",
    "viQ": "<p>Dãy nào sau đây là một <span class='kw' data-k='1'>cấp số cộng</span>?</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cấp số cộng có dạng \\(a_n = a_0 + n\\cdot d\\) với công sai \\(d\\) không đổi.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có (iii) tăng đều mỗi bước +3. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Dãy (iv) là dãy điều hòa lẻ (mẫu là cấp số cộng, nhưng bản thân dãy không phải cấp số cộng).</li>\n</ul>"
  },
  {
    "id": 785,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Master Theorem</em>)",
    "topic": "Đánh giá độ phức tạp tiệm cận cho \\(f(n) = 4f(n/2) + n\\) bằng Định lý Thợ.",
    "cheat": "Định lý Thợ với \\(a = 4,\\ b = 2,\\ d = 1\\):<br>Vì \\(a = 4 > b^d = 2^1 = 2\\) \\(\\implies f(n) = O(n^{\\log_2 4}) = \\mathbf{O(n^2)}\\) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>For the recurrence relation<br>\\[f(n) = 4f(n/2) + n\\]<br>what is the <span class='kw' data-k='1'>asymptotic complexity</span> of \\(f(n)\\) using the <span class='kw' data-k='2'>Master Theorem</span>?</p><p>(i) \\(O(\\log n)\\);<br>(ii) \\(O(n)\\);<br>(iii) \\(O(n \\log n)\\);<br>(iv) \\(O(n^2)\\).</p>",
    "viQ": "<p>Cho hệ thức truy hồi \\(f(n) = 4f(n/2) + n\\). <span class='kw' data-k='1'>Độ phức tạp tiệm cận</span> theo <span class='kw' data-k='2'>Định lý Thợ</span> là gì?</p>",
    "options": {
      "A": "(iv)",
      "B": "(iii)",
      "C": "(ii)",
      "D": "(i)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>So sánh \\(a = 4\\) với \\(b^d = 2^1 = 2\\): vì \\(a > b^d\\), rơi vào trường hợp 3 của Master Theorem.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(n) = O(n^{\\log_2 4}) = O(n^2)\\), khớp <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng lấy nhầm \\(O(n)\\) của số hạng tự do bên ngoài: hệ số \\(a = 4\\) chi phối hoàn toàn độ phức tạp!</li>\n</ul>"
  },
  {
    "id": 786,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính ngược \\(f(1)\\) từ \\(f(81) = -115\\) và \\(f(n) = 2f(n/3) - n\\).",
    "cheat": "Giải ngược từ \\(81 \\to 27 \\to 9 \\to 3 \\to 1\\):<br>• \\(f(27) = (-115 + 81)/2 = -17\\)<br>• \\(f(9) = (-17 + 27)/2 = 5\\)<br>• \\(f(3) = (5 + 9)/2 = 7\\)<br>• \\(f(1) = (7 + 3)/2 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Assume \\(f(n) = 2f(n/3) - n\\), and \\(f(81) = -115\\). Find <span class='kw' data-k='1'>\\(f(1)\\)</span>.</p>",
    "viQ": "<p>Cho \\(f(n) = 2f(n/3) - n\\) và \\(f(81) = -115\\). Tìm <span class='kw' data-k='1'>\\(f(1)\\)</span>.</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ \\(f(n) = 2f(n/3) - n\\) suy ra \\(f(n/3) = \\frac{f(n) + n}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(27) = -17 \\to f(9) = 5 \\to f(3) = 7 \\to f(1) = 5\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra xuôi từ 5: \\(f(3)=7,\\ f(9)=5,\\ f(27)=-17,\\ f(81)=-34-81=-115\\). Chuẩn xác!</li>\n</ul>"
  },
  {
    "id": 787,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra của thuật toán đệ quy <code>product(n, x)</code> với \\(x = -2, n = 2023\\).",
    "cheat": "<code>product(n, x)</code> cộng \\(x\\) đúng \\(n\\) lần (tính tích \\(n \\cdot x\\)):<br>\\(2023 \\times (-2) = \\mathbf{-4046}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the recursive algorithm if input <span class='kw' data-k='2'>\\(x = -2\\) and \\(n = 2023\\)</span>.</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">procedure product(n: positive integer, x: integer)\nif n = 1 then return x\nelse return x + product(n - 1, x)</pre>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>đầu ra</span> của thuật toán đệ quy trên với <span class='kw' data-k='2'>\\(x = -2\\) và \\(n = 2023\\)</span>.</p>",
    "options": {
      "A": "5047",
      "B": "-4046",
      "C": "-7041",
      "D": "-5056"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán tính \\(n \\times x\\) bằng phép cộng đệ quy.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(2023 \\times (-2) = -4046\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Chỉ cần nhân trực tiếp \\(n \\cdot x\\) trong 1 giây!</li>\n</ul>"
  },
  {
    "id": 788,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "Bài toán thỏ đẻ 3 cặp mỗi tháng sau khi đủ 2 tháng tuổi; tìm số cặp sau 6 tháng.",
    "cheat": "Gọi \\(a_n\\) là số cặp thỏ sau \\(n\\) tháng (\\(a_0 = 1,\\ a_1 = 1\\)):<br>Từ tháng thứ 2, các cặp đã đủ 2 tháng (\\(a_{n-2}\\)) đẻ thêm 3 cặp mỗi cặp: <strong>\\(a_n = a_{n-1} + 3a_{n-2}\\)</strong>:<br>• \\(a_2 = 1 + 3(1) = 4\\)<br>• \\(a_3 = 4 + 3(1) = 7\\)<br>• \\(a_4 = 7 + 3(4) = 19\\)<br>• \\(a_5 = 19 + 3(7) = 40\\)<br>• \\(a_6 = 40 + 3(19) = \\mathbf{97}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>A young pair of rabbits (of opposite sex) is placed on an island. A pair of rabbits does not breed until they are 2 month old. After 2 months, they produce <span class='kw' data-k='1'>3 pairs of rabbits every month</span>. How many pairs of rabbits <span class='kw' data-k='2'>after 6 months</span>?</p>",
    "viQ": "<p>Đặt 1 cặp thỏ non lên đảo. Thỏ không sinh sản cho đến khi đủ 2 tháng tuổi; sau 2 tháng, mỗi cặp đẻ <span class='kw' data-k='1'>3 cặp mỗi tháng</span>. Hỏi <span class='kw' data-k='2'>sau 6 tháng</span> có bao nhiêu cặp thỏ?</p>",
    "options": {
      "A": "40",
      "B": "19",
      "C": "97",
      "D": "58",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hệ thức truy hồi biến thể Fibonacci: \\(a_n = a_{n-1} + 3a_{n-2}\\) với \\(a_0 = 1, a_1 = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dãy giá trị từ \\(a_0\\) đến \\(a_6\\): \\(1, 1, 4, 7, 19, 40, 97\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng dừng nhầm ở tháng 5 (40, bẫy A):</strong> Chỉ số \\(a_0 = 1\\) là lúc mới đặt lên đảo (tháng 0), nên sau 6 tháng là \\(a_6 = 97\\)!</li>\n</ul>"
  },
  {
    "id": 789,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "Tính \\(a_5\\) của hệ thức truy hồi không thuần nhất \\(a_n = 2a_{n-1} + 2a_{n-2} + 3^{n-2}\\).",
    "cheat": "Tính xuôi từ \\(a_0 = 0, a_1 = 0\\):<br>• \\(a_2 = 0 + 0 + 3^0 = 1\\)<br>• \\(a_3 = 2(1) + 2(0) + 3^1 = 5\\)<br>• \\(a_4 = 2(5) + 2(1) + 3^2 = 10 + 2 + 9 = 21\\)<br>• \\(a_5 = 2(21) + 2(5) + 3^3 = 42 + 10 + 27 = \\mathbf{79}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the recurrence relation<br>\\[a_n = 2a_{n-1} + 2a_{n-2} + 3^{n-2}\\]<br>for all \\(n \\ge 2\\), with initial conditions \\(a_0 = a_1 = 0\\). What is <span class='kw' data-k='1'>\\(a_5\\)</span>?</p>",
    "viQ": "<p>Cho hệ thức truy hồi \\(a_n = 2a_{n-1} + 2a_{n-2} + 3^{n-2}\\) với \\(a_0 = a_1 = 0\\). Giá trị <span class='kw' data-k='1'>\\(a_5\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "281",
      "B": "0",
      "C": "79",
      "D": "21",
      "E": "6"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 2, 3, 4, 5\\) vào công thức truy hồi.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_2=1 \\to a_3=5 \\to a_4=21 \\to a_5=79\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ \\(3^0 = 1\\) ở \\(a_2\\):</strong> Đừng nhầm \\(3^0 = 0\\) (sẽ ra đáp án bẫy 0)!</li>\n</ul>"
  },
  {
    "id": 790,
    "code": "[C4-BAS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Base Conversion</em>)",
    "topic": "Đổi số thập lục phân <code>BC1</code> sang nhị phân.",
    "cheat": "Đổi từng chữ số sang 4 bit:<br>• <code>B</code> (11) \\(\\to\\) <code>1011</code><br>• <code>C</code> (12) \\(\\to\\) <code>1100</code><br>• <code>1</code> \\(\\to\\) <code>0001</code><br>Ghép lại: <strong><code>101111000001</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Convert <span class='kw' data-k='1'><code>BC1</code> in hexadecimal representation</span> to <span class='kw' data-k='2'>binary representation</span>.</p>",
    "viQ": "<p>Đổi <span class='kw' data-k='1'>số <code>BC1</code> hệ thập lục phân</span> sang <span class='kw' data-k='2'>hệ nhị phân</span>.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "101111000001",
      "C": "111111001",
      "D": "1011110001",
      "E": "101111001001"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi chữ số hệ 16 ứng với đúng 4 bit nhị phân: <code>B=1011, C=1100, 1=0001</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ghép 3 cụm 4 bit (đủ 12 bit): <code>101111000001</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đếm đủ 12 bit:</strong> Chữ số <code>1</code> ở cuối phải viết đủ 4 bit là <code>0001</code>, cộng với <code>00</code> ở đuôi của <code>C=1100</code> thành 5 số 0 liên tiếp ở giữa (<code>...11000001</code>)!</li>\n</ul>"
  },
  {
    "id": 791,
    "code": "[C4-GCD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Euclidean Algorithm</em>)",
    "topic": "Đếm số phép chia trong thuật toán Euclid tìm \\(\\gcd(48, 20)\\).",
    "cheat": "Đếm từng bước chia lấy dư:<br>1. \\(48 \\bmod 20 = 8\\)<br>2. \\(20 \\bmod 8 = 4\\)<br>3. \\(8 \\bmod 4 = 0\\) (dừng!)<br>\\(\\implies\\) Tổng cộng <strong><code>3</code></strong> phép chia \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>divisions</span> are required to find <span class='kw' data-k='2'>\\(\\gcd(48, 20)\\)</span> using the Euclidean algorithm?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép chia</span> để tìm <span class='kw' data-k='2'>\\(\\gcd(48, 20)\\)</span> bằng thuật toán Euclid?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "2",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đếm số lần thực hiện phép chia lấy dư cho tới khi số dư bằng 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(1) \\(48 = 2\\cdot 20 + 8\\); (2) \\(20 = 2\\cdot 8 + 4\\); (3) \\(8 = 2\\cdot 4 + 0\\). Tổng 3 phép chia. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nhớ tính cả phép chia cuối cùng ra số dư 0!</li>\n</ul>"
  },
  {
    "id": 792,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "So sánh hiệu năng hai thuật toán dựa trên thời gian chạy.",
    "cheat": "Thuật toán B chạy mất <code>0.9 ms</code> &lt; <code>1.41 ms</code> của A \\(\\implies\\) <strong>B tốt hơn A</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>There are two algorithms suppose A takes 1.41 milli seconds while B take 0.9 milli seconds. Which one of them is <span class='kw' data-k='1'>better</span> considering all other things same?</p>",
    "viQ": "<p>Giả sử thuật toán A mất 1.41 ms còn B mất 0.9 ms (mọi yếu tố khác như nhau). Thuật toán nào <span class='kw' data-k='1'>tốt hơn</span>?</p>",
    "options": {
      "A": "Both are equally good",
      "B": "A is better than B",
      "C": "B is better than A",
      "D": "None of the mentioned"
    },
    "viOptions": {
      "A": "Cả hai tốt như nhau",
      "B": "A tốt hơn B",
      "C": "B tốt hơn A",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khi mọi điều kiện khác như nhau, thuật toán có thời gian thực thi nhỏ hơn là tốt hơn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(0.9\\text{ ms} < 1.41\\text{ ms} \\implies\\) B tốt hơn A. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Câu cho điểm trực tiếp, đọc kỹ tránh chọn nhầm B!</li>\n</ul>"
  },
  {
    "id": 793,
    "code": "[C4-CRY-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Shift Cipher</em>)",
    "topic": "Mã hóa thông điệp <code>BE MY FRIEND</code> bằng hàm dịch chuyển \\(f(p) = (p + 10) \\bmod 26\\).",
    "cheat": "Dịch chuyển +10 (<code>A=0..Z=25</code>):<br>• <code>B(1)→L(11), E(4)→O(14)</code> \\(\\to\\) <code>LO</code><br>• <code>M(12)→W(22), Y(24)→I(8)</code> \\(\\to\\) <code>WI</code><br>• <code>F(5)→P(15), R(17)→B(1), I(8)→S(18), E→O, N(13)→X(23), D(3)→N(13)</code> \\(\\to\\) <code>PBSOXN</code><br>\\(\\implies\\) <strong><code>LO WI PBSOXN</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p><span class='kw' data-k='1'>Encrypt</span> the message <code>BE MY FRIEND</code> by using the encryption function<br>\\[f(p) = (p + 10) \\bmod 26\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mã hóa</span> thông điệp <code>BE MY FRIEND</code> bằng hàm \\(f(p) = (p + 10) \\bmod 26\\).</p>",
    "options": {
      "A": "LO WI PBSOXN",
      "B": "LO XI QASOXN",
      "C": "LO XJ QASOXN",
      "D": "LO WI QASOXN",
      "E": "LO WJ PBSOXN"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ánh xạ <code>A=0, B=1, ..., Z=25</code> rồi cộng 10 theo modulo 26 cho từng chữ cái.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>M(12)+10 = 22 (W)</code>, <code>Y(24)+10 = 34 ≡ 8 (I)</code>, <code>F(5)+10 = 15 (P)</code>, <code>R(17)+10 = 27 ≡ 1 (B)</code> \\(\\implies\\) <code>LO WI PBSOXN</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo giải trong 5 giây:</strong> Chỉ cần mã hóa chữ <code>M(12)→W</code>, <code>Y(24)→I</code> và <code>F(5)→P</code> là chốt ngay A!</li>\n</ul>"
  },
  {
    "id": 794,
    "code": "[C2-SUM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Summations</em>)",
    "topic": "Tính tổng kép \\(\\sum_{i=1}^{3} \\sum_{j=-1}^{2} (3i + j)\\).",
    "cheat": "• Tổng trong (\\(j = -1, 0, 1, 2\\)): 4 số hạng, \\(\\sum j = -1+0+1+2 = 2 \\implies 4(3i) + 2 = 12i + 2\\)<br>• Tổng ngoài (\\(i = 1, 2, 3\\)): \\(14 + 26 + 38 = \\mathbf{78}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>double sum</span><br>\\[\\sum_{i=1}^{3} \\sum_{j=-1}^{2} (3i + j)\\]</p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>tổng kép</span> \\(\\displaystyle\\sum_{i=1}^{3} \\sum_{j=-1}^{2} (3i + j)\\).</p>",
    "options": {
      "A": "52",
      "B": "78",
      "C": "None of the other choices is correct",
      "D": "76",
      "E": "60"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tổng bên trong theo \\(j\\) từ \\(-1\\) đến \\(2\\) (gồm 4 số hạng), rồi tính tổng ngoài theo \\(i\\) từ \\(1\\) đến \\(3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{j=-1}^2 (3i + j) = 12i + 2\\).</li>\n<li>\\(\\sum_{i=1}^3 (12i + 2) = 12(1+2+3) + 3(2) = 72 + 6 = 78\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận cận dưới âm \\(j = -1\\):</strong> Từ \\(-1\\) đến \\(2\\) có <strong>4</strong> số hạng (<code>-1, 0, 1, 2</code>), đừng đếm nhầm thành 3!</li>\n</ul>"
  },
  {
    "id": 795,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề tương đương logic với \\((p \\to q) \\lor (p \\to r)\\).",
    "cheat": "\\((p \\to q) \\lor (p \\to r) \\equiv (\\neg p \\lor q) \\lor (\\neg p \\lor r) \\equiv \\neg p \\lor (q \\lor r) \\equiv \\mathbf{p \\to (q \\lor r)}\\) \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which propositions are <span class='kw' data-k='1'>equivalent</span> to<br>\\((p \\to q) \\lor (p \\to r)\\)?</p><p>(i) \\(p \\to (q \\lor r)\\)<br>(ii) \\(p \\to (q \\land r)\\)</p>",
    "viQ": "<p>Mệnh đề nào <span class='kw' data-k='1'>tương đương logic</span> với \\((p \\to q) \\lor (p \\to r)\\)?</p>",
    "options": {
      "A": "(i) and (ii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "(i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chuyển kéo theo thành tuyển: \\(A \\to B \\equiv \\neg A \\lor B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((\\neg p \\lor q) \\lor (\\neg p \\lor r) \\equiv \\neg p \\lor (q \\lor r) \\equiv p \\to (q \\lor r)\\), khớp <strong>(i)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nếu ở giữa là phép hội \\(\\land\\) thì mới ra \\(p \\to (q \\land r)\\); ở đây là phép tuyển \\(\\lor\\) nên ra \\(p \\to (q \\lor r)\\)!</li>\n</ul>"
  },
  {
    "id": 796,
    "code": "[C3-SRC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Linear Search</em>)",
    "topic": "Khi nào xảy ra trường hợp xấu nhất trong tìm kiếm tuyến tính?",
    "cheat": "Tìm kiếm tuyến tính phải duyệt hết cả \\(n\\) phần tử khi phần tử cần tìm <strong>nằm ở cuối mảng hoặc không có trong mảng</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>worst case</span> occurs in <span class='kw' data-k='2'>linear search algorithm</span> when</p>",
    "viQ": "<p><span class='kw' data-k='1'>Trường hợp xấu nhất</span> xảy ra trong <span class='kw' data-k='2'>thuật toán tìm kiếm tuyến tính</span> khi nào?</p>",
    "options": {
      "A": "Item is the last element in the array",
      "B": "Item is not in the array at all",
      "C": "Item is the last element in the array or is not there at all",
      "D": "Item is somewhere in the middle of the array"
    },
    "viOptions": {
      "A": "Phần tử nằm ở vị trí cuối mảng",
      "B": "Phần tử hoàn toàn không có trong mảng",
      "C": "Phần tử nằm ở cuối mảng hoặc không có trong mảng",
      "D": "Phần tử nằm ở khoảng giữa mảng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cả hai trường hợp (ở cuối mảng và không tồn tại trong mảng) đều buộc vòng lặp duyệt toàn bộ \\(n\\) phần tử.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đáp án C bao quát đầy đủ cả hai trường hợp xấu nhất. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng chọn thiếu A hoặc B:</strong> Cả hai đều là worst-case \\(O(n)\\) nên phải chọn C!</li>\n</ul>"
  },
  {
    "id": 797,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm tập \\(Q\\) rời nhau với \\(P\\) nhưng không phải là phần bù của \\(P\\).",
    "cheat": "Cho \\(U = \\{1..10\\},\\ P = \\{1, 3, 5, 8\\}\\):<br>• Phần bù \\(\\overline{P} = \\{2, 4, 6, 7, 9, 10\\}\\) (Loại A vì A chính là phần bù!)<br>• B chứa <code>5 ∈ P</code>, C chứa <code>8 ∈ P</code> (không rời nhau \\(\\to\\) Loại)<br>• <strong>D: <code>{2, 6, 7, 10}</code></strong> vừa <strong>rời nhau với P</strong> (\\(Q \\cap P = \\varnothing\\)), vừa <strong>không phải phần bù</strong> của P! \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let the universal set \\(U = \\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}\\), and \\(P = \\{1, 3, 5, 8\\}\\). Find a set \\(Q\\) so that <span class='kw' data-k='1'>\\(Q\\) is not the complement of \\(P\\)</span> but <span class='kw' data-k='2'>\\(Q\\) and \\(P\\) are disjoint</span>.</p>",
    "viQ": "<p>Cho tập vũ trụ \\(U = \\{1..10\\}\\) và \\(P = \\{1, 3, 5, 8\\}\\). Tìm tập \\(Q\\) sao cho <span class='kw' data-k='1'>\\(Q\\) không phải phần bù của \\(P\\)</span> nhưng <span class='kw' data-k='2'>\\(Q\\) và \\(P\\) rời nhau</span>.</p>",
    "options": {
      "A": "\\(\\{2, 4, 6, 7, 9, 10\\}\\)",
      "B": "\\(\\{2, 4, 5, 6, 9, 10\\}\\)",
      "C": "\\(\\{2, 4, 6, 8, 10\\}\\)",
      "D": "\\(\\{2, 6, 7, 10\\}\\)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai tập rời nhau (<em>disjoint</em>) nghĩa là \\(Q \\cap P = \\varnothing\\); không phải phần bù nghĩa là \\(Q \\subsetneq \\overline{P}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có D không chứa bất kỳ phần tử nào trong \\(\\{1, 3, 5, 8\\}\\) và nhỏ hơn phần bù A. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn A:</strong> A chính là phần bù của \\(P\\), vi phạm điều kiện <em>not the complement of P</em>!</li>\n</ul>"
  },
  {
    "id": 798,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursive Sets</em>)",
    "topic": "Tìm phần tử thuộc tập hợp đệ quy sinh từ <code>4, 6 ∈ S</code> với phép lấy số đối và phép cộng.",
    "cheat": "Từ <code>4, 6 ∈ S</code> và các phép \\(-m, m+n\\):<br>• Mọi phần tử sinh ra đều là tổ hợp tuyến tính nguyên \\(4x + 6y = 2(2x + 3y)\\) \\(\\implies\\) <strong>Tập các số nguyên chẵn</strong> (vì \\(\\gcd(4, 6) = 2\\), sinh được \\(6 - 4 = 2\\) rồi sinh mọi bội của 2)!<br>Trong 4 đáp án chỉ có <strong><code>22</code></strong> là số chẵn \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the set \\(S \\subseteq \\mathbb{Z}\\) defined <span class='kw' data-k='1'>recursively</span> as follows:<br>Basis step: \\(4, 6 \\in S\\),<br>Recursive step: If \\(m, n \\in S\\) then \\(\\begin{cases} -m \\in S \\\\ m + n \\in S \\end{cases}\\)<br>Which of the following elements <span class='kw' data-k='2'>belongs to \\(S\\)</span>?</p>",
    "viQ": "<p>Cho tập \\(S \\subseteq \\mathbb{Z}\\) định nghĩa <span class='kw' data-k='1'>đệ quy</span> như trên. Phần tử nào sau đây <span class='kw' data-k='2'>thuộc \\(S\\)</span>?</p>",
    "options": {
      "A": "21",
      "B": "22",
      "C": "15",
      "D": "23"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì 4 và 6 đều chẵn, tổng và số đối của số chẵn luôn là số chẵn; hơn nữa \\(6 + (-4) = 2 \\in S\\) nên \\(S\\) chính là tập toàn bộ số nguyên chẵn \\(2\\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(22 = 4(4) + 6(1) = 16 + 6 \\in S\\); các số lẻ 21, 15, 23 không thể thuộc \\(S\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn tính chẵn lẻ trong 1 giây:</strong> Cơ sở toàn số chẵn \\(\\implies S\\) chỉ chứa số chẵn, chọn ngay số chẵn duy nhất <code>22</code>!</li>\n</ul>"
  },
  {
    "id": 799,
    "code": "[C2-SUM-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Summations</em>)",
    "topic": "Tìm công thức tổng \\(1 \\cdot 2 + 2 \\cdot 3 + \\dots + n(n+1)\\).",
    "cheat": "Công thức chuẩn:<br>\\[\\sum_{k=1}^{n} k(k+1) = \\frac{n(n+1)(n+2)}{3}\\]<br>Thử nhanh với \\(n = 1\\): tổng = \\(1 \\cdot 2 = 2\\), thay vào E: \\(\\frac{1 \\cdot 2 \\cdot 3}{3} = 2\\)! \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find a formula</span> for<br>\\[1 \\cdot 2 + 2 \\cdot 3 + \\dots + n(n + 1)\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm công thức</span> cho tổng \\(1 \\cdot 2 + 2 \\cdot 3 + \\dots + n(n + 1)\\).</p>",
    "options": {
      "A": "\\(2n(2n + 1)\\)",
      "B": "\\(n(n + 1)(n + 2) / 6\\)",
      "C": "\\(2n(n + 2)\\)",
      "D": "\\(n(n + 1)\\)",
      "E": "\\(n(n + 1)(n + 2) / 3\\)"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{k=1}^n k(k+1) = \\sum k^2 + \\sum k = \\frac{n(n+1)(2n+1)}{6} + \\frac{n(n+1)}{2} = \\frac{n(n+1)(n+2)}{3}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(n = 1\\): \\(1 \\cdot 2 = 2\\); chỉ có E cho \\(\\frac{1\\cdot 2\\cdot 3}{3} = 2\\) (hoặc thử \\(n=2: 2+6=8 = \\frac{2\\cdot 3\\cdot 4}{3}\\)). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Thử \\(n = 1\\) và \\(n = 2\\):</strong> Loại sạch các công thức sai chỉ trong 3 giây!</li>\n</ul>"
  },
  {
    "id": 800,
    "code": "[C3-GRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Greedy Algorithm</em>)",
    "topic": "Thuật toán tham lam đổi tiền 65 xu bằng đồng 25 xu, 10 xu và 1 xu.",
    "cheat": "Áp dụng tham lam (chọn mệnh giá lớn nhất có thể trước, lưu ý <strong>KHÔNG</strong> có đồng 5 xu!):<br>• 2 đồng 25 xu (<em>quarters</em>) = 50 xu (còn 15 xu)<br>• 1 đồng 10 xu (<em>dime</em>) = 10 xu (còn 5 xu)<br>• 5 đồng 1 xu (<em>pennies</em>) = 5 xu<br>Tổng số đồng xu = \\(2 + 1 + 5 = \\mathbf{8}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>If we use the <span class='kw' data-k='1'>Greedy Change-Making algorithm</span> to make a change for <span class='kw' data-k='2'>65 cents</span> using quarters, dimes and pennies (1 quarter = 25 cents, 1 dime = 10 cents, 1 penny = 1 cent) then what is the <span class='kw' data-k='3'>total number of coins</span> used?</p>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán tham lam đổi tiền</span> cho <span class='kw' data-k='2'>65 xu</span> bằng các đồng 25 xu, 10 xu và 1 xu. <span class='kw' data-k='3'>Tổng số đồng xu</span> cần dùng là bao nhiêu?</p>",
    "options": {
      "A": "6",
      "B": "5",
      "C": "7",
      "D": "8",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đề chỉ cho 3 loại mệnh giá: 25 xu, 10 xu và 1 xu (không có đồng 5 xu <em>nickel</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(65 = 2(25) + 1(10) + 5(1) \\implies 2 + 1 + 5 = 8\\) đồng xu. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy thiếu đọc mệnh giá (B/A):</strong> Đừng tự thêm đồng 5 xu (nickel) vào bài nếu đề không cho!</li>\n</ul>"
  }
];
