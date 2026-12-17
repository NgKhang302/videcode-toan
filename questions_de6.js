window.DE6_QUESTIONS = [
  {
    "id": 501,
    "code": "[C11-MAR-03]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số đỉnh trong của cây 4-phân đầy đủ có 34 lá.",
    "cheat": "Công thức cây \\(m\\)-phân đầy đủ: \\(l = (m - 1)i + 1\\). Thay \\(m = 4, l = 34\\):<br>\\(34 = 3i + 1 \\implies i = \\frac{33}{3} = \\mathbf{11}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>internal vertices</span> does a <span class='kw' data-k='2'>full 4-ary tree</span> with <span class='kw' data-k='3'>34 leaves</span> have?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây 4-phân đầy đủ</span> có <span class='kw' data-k='3'>34 lá</span> thì có bao nhiêu <span class='kw' data-k='1'>đỉnh trong</span>?</p>",
    "options": {
      "A": "11",
      "B": "12",
      "C": "13",
      "D": "10",
      "E": "14"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong cây \\(m\\)-phân đầy đủ: \\(i = \\frac{l - 1}{m - 1}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(i = \\frac{34 - 1}{4 - 1} = \\frac{33}{3} = 11\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo tính nhanh:</strong> Lấy số lá trừ 1 rồi chia cho \\(m - 1\\)!</li>\n</ul>"
  },
  {
    "id": 502,
    "code": "[C11-COD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Giải mã chuỗi bit theo bảng mã tiền tố (<em>Prefix Code</em>).",
    "cheat": "Tách từ trái sang phải theo bảng mã:<br><code>011</code> (t) + <code>11</code> (e) + <code>0100</code> (s) + <code>011</code> (t) = <strong><code>test</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Give the <span class='kw' data-k='1'>coding scheme</span><br><code>a: 001; b: 0001; e: 11; r: 0000; s: 0100; t: 011; x: 0101.</code><br>Find the <span class='kw' data-k='2'>word represented by <code>011110100011</code></span></p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>bảng mã</span> <code>a:001; b:0001; e:11; r:0000; s:0100; t:011; x:0101</code>. Tìm <span class='kw' data-k='2'>từ được biểu diễn bởi <code>011110100011</code></span>.</p>",
    "options": {
      "A": "test",
      "B": "text",
      "C": "tea"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đây là mã tiền tố (không có từ mã nào là tiền tố của từ mã khác), nên giải mã duy nhất từ trái sang phải.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>011 | 11 | 0100 | 011</code> \\(\\to\\) <code>t | e | s | t</code> = <code>test</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt <code>s</code> và <code>x</code>:</strong> <code>s = 0100</code> còn <code>x = 0101</code> — chuỗi có <code>0100</code> ở giữa nên là <code>test</code>!</li>\n</ul>"
  },
  {
    "id": 503,
    "code": "[C10-DEG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Số cạnh của các đồ thị đặc biệt (\\(C_n, K_{m,n}, W_n, K_n\\)).",
    "cheat": "Nhớ nhanh số cạnh:<br>• \\(C_n\\): \\(n\\) cạnh (không phải \\(2n\\))<br>• <strong>\\(K_{m,n}\\): \\(mn\\) cạnh</strong> (<strong>ĐÚNG</strong>!)<br>• \\(W_n\\): \\(2n\\) cạnh (không phải \\(2n+1\\))<br>• \\(K_n\\): \\(\\frac{n(n-1)}{2}\\) cạnh (không phải \\(n^2\\))<br><strong>Chọn E</strong>!",
    "q": "<p>Fill in the blank: <em>\"The <span class='kw' data-k='1'>graph</span>...has...<span class='kw' data-k='2'>edges</span>\"</em></p><p>(i) \\(C_n,\\; 2n\\)<br>(ii) \\(K_{m,n},\\; mn\\)<br>(iii) \\(W_n,\\; 2n + 1\\)<br>(iv) \\(K_n,\\; n^2\\)</p>",
    "viQ": "<p>Điền vào chỗ trống: <em>\"Đồ thị ... có ... cạnh\"</em> với <span class='kw' data-k='1'>đồ thị</span> và <span class='kw' data-k='2'>số cạnh</span> đúng.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(iv)",
      "C": "(iii)",
      "D": "(i)",
      "E": "(ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(|E(C_n)| = n\\), \\(|E(K_{m,n})| = mn\\), \\(|E(W_n)| = 2n\\), \\(|E(K_n)| = \\binom{n}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có (ii) \\(K_{m,n}\\) có \\(mn\\) cạnh là chính xác. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy \\(W_n\\) có \\(2n+1\\) cạnh (iii):</strong> \\(W_n\\) có \\(n+1\\) <em>đỉnh</em>, còn số <em>cạnh</em> là \\(2n\\)!</li>\n</ul>"
  },
  {
    "id": 504,
    "code": "[C1-LOG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu mệnh đề chứa từ nối \"but\".",
    "cheat": "<code>\"It is cold but An is not absent\"</code> = \\(q \\land \\neg p \\equiv\\) <strong><code>¬p ∧ q</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Let<br>\\(p =\\) \"An is absent\"<br>\\(q =\\) \"It is cold\"<br><span class='kw' data-k='1'>Translate</span> the sentence into <span class='kw' data-k='2'>logical expression</span><br><em>\"It is cold but An is not absent\"</em></p><p>(i) \\(\\neg p \\land q\\)<br>(ii) \\(p \\land \\neg q\\)<br>(iii) \\(q \\to \\neg p\\)<br>(iv) \\(\\neg p \\lor q\\)</p>",
    "viQ": "<p>Cho \\(p =\\) \"An vắng mặt\", \\(q =\\) \"Trời lạnh\". <span class='kw' data-k='1'>Dịch</span> câu <em>\"Trời lạnh nhưng An không vắng mặt\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iv)",
      "E": "(i)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ nối <code>but</code> trong logic tương đương với phép hội (\\(\\land\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><em>\"It is cold\"</em> (\\(q\\)) <em>\"but\"</em> (\\(\\land\\)) <em>\"An is not absent\"</em> (\\(\\neg p\\)) \\(\\equiv \\neg p \\land q\\), khớp <strong>(i)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận thứ tự \\(p, q\\):</strong> \\(p\\) là An vắng mặt, \\(q\\) là trời lạnh nên phải phủ định \\(p\\) (\\(\\neg p\\)), giữ nguyên \\(q\\)!</li>\n</ul>"
  },
  {
    "id": 505,
    "code": "[C10-BIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đồ thị hai phía (<em>Bipartite Graph</em>) với \\(n = 4\\).",
    "cheat": "Đồ thị là hai phía khi <strong>không có chu trình độ dài lẻ</strong>:<br>• \\(W_4\\): có tam giác (lẻ) \\(\\to\\) Loại<br>• <strong>\\(C_4\\)</strong>: chu trình chẵn (độ dài 4) \\(\\to\\) <strong>Hai phía</strong>!<br>• \\(K_4\\): có tam giác (lẻ) \\(\\to\\) Loại<br><strong>Chọn B</strong>!",
    "q": "<p>For <span class='kw' data-k='1'>\\(n = 4\\)</span>, which of the following special graphs is <span class='kw' data-k='2'>bipartite</span>?</p>",
    "viQ": "<p>Với <span class='kw' data-k='1'>\\(n = 4\\)</span>, đồ thị đặc biệt nào sau đây là <span class='kw' data-k='2'>đồ thị hai phía</span>?</p>",
    "options": {
      "A": "\\(W_n\\)",
      "B": "\\(C_n\\)",
      "C": "\\(K_n\\)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chu trình \\(C_n\\) là đồ thị hai phía khi và chỉ khi \\(n\\) là số chẵn (\\(n \\ge 4\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 4\\), \\(C_4\\) chia được thành 2 tập đỉnh đối diện không nối nhau nên là đồ thị hai phía. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> \\(W_n\\) (\\(n \\ge 3\\)) và \\(K_n\\) (\\(n \\ge 3\\)) luôn chứa tam giác \\(C_3\\) nên không bao giờ là đồ thị hai phía!</li>\n</ul>"
  },
  {
    "id": 506,
    "code": "[C11-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính tổng trọng số cây khung nhỏ nhất (<em>Minimum Spanning Tree</em>).",
    "cheat": "Nhặt 5 cạnh nhỏ nhất không tạo chu trình (6 đỉnh):<br><code>AB(1) + BE(2) + BD(4) + EC(4) + CF(5)</code><br>Tổng = \\(1 + 2 + 4 + 4 + 5 = \\mathbf{16}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>total weight</span> of a <span class='kw' data-k='2'>minimum spanning tree</span> produced by the graph below?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"40\" y1=\"36\" x2=\"120\" y2=\"36\"/><line x1=\"40\" y1=\"36\" x2=\"40\" y2=\"112\"/>\n    <line x1=\"40\" y1=\"36\" x2=\"120\" y2=\"112\"/><line x1=\"120\" y1=\"36\" x2=\"40\" y2=\"112\"/>\n    <line x1=\"120\" y1=\"36\" x2=\"120\" y2=\"112\"/><line x1=\"40\" y1=\"112\" x2=\"120\" y2=\"112\"/>\n    <line x1=\"120\" y1=\"112\" x2=\"200\" y2=\"36\"/><line x1=\"120\" y1=\"112\" x2=\"200\" y2=\"112\"/>\n    <line x1=\"200\" y1=\"36\" x2=\"200\" y2=\"112\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.5\">\n    <circle cx=\"40\" cy=\"36\" r=\"16\"/><circle cx=\"120\" cy=\"36\" r=\"16\"/><circle cx=\"200\" cy=\"36\" r=\"16\"/>\n    <circle cx=\"40\" cy=\"112\" r=\"16\"/><circle cx=\"120\" cy=\"112\" r=\"16\"/><circle cx=\"200\" cy=\"112\" r=\"16\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"13\" text-anchor=\"middle\" fill=\"#0f172a\">\n    <text x=\"40\" y=\"41\">A</text><text x=\"120\" y=\"41\">B</text><text x=\"200\" y=\"41\">C</text>\n    <text x=\"40\" y=\"117\">D</text><text x=\"120\" y=\"117\">E</text><text x=\"200\" y=\"117\">F</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"78\" y=\"29\">1</text><text x=\"28\" y=\"77\">4</text><text x=\"64\" y=\"69\">3</text>\n    <text x=\"96\" y=\"72\">4</text><text x=\"126\" y=\"77\">2</text><text x=\"78\" y=\"126\">4</text>\n    <text x=\"155\" y=\"70\">4</text><text x=\"158\" y=\"126\">7</text><text x=\"207\" y=\"77\">5</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng trọng số</span> của <span class='kw' data-k='2'>cây khung nhỏ nhất</span> của đồ thị bên dưới là bao nhiêu?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "15",
      "C": "16",
      "D": "19",
      "E": "14"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Kruskal chọn 5 cạnh nhỏ nhất không tạo chu trình cho 6 đỉnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn: <code>AB(1)</code>, <code>BE(2)</code>, <code>AD(4)</code> (hoặc <code>BD/DE</code>), <code>EC(4)</code>, <code>CF(5)</code>.</li>\n<li>Tổng = \\(1 + 2 + 4 + 4 + 5 = 16\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý cạnh <code>AE(3)</code>:</strong> Sau khi đã chọn <code>AB(1)</code> và <code>BE(2)</code>, cạnh <code>AE(3)</code> tạo chu trình <code>A-B-E-A</code> nên bị loại!</li>\n</ul>"
  },
  {
    "id": 507,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện để đồ thị siêu lập phương \\(Q_n\\) có chu trình Hamilton.",
    "cheat": "Siêu lập phương \\(Q_n\\) có \\(2^n\\) đỉnh. Khi \\(n = 1\\), \\(Q_1 = K_2\\) chỉ có 2 đỉnh (chưa có chu trình đơn). Với mọi <strong>\\(n &gt; 1\\)</strong> (tức \\(n \\ge 2\\)), \\(Q_n\\) luôn có chu trình Hamilton (mã Gray)! \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>For what values of \\(n\\) does the graph <span class='kw' data-k='1'>\\(Q_n\\)</span> have <span class='kw' data-k='2'>Hamilton circuits</span>?<br>(See picture)</p>",
    "viQ": "<p>Với những giá trị nào của \\(n\\) thì đồ thị siêu lập phương <span class='kw' data-k='1'>\\(Q_n\\)</span> có <span class='kw' data-k='2'>chu trình Hamilton</span>?</p>",
    "options": {
      "A": "n is even",
      "B": "n is odd",
      "C": "no values of n",
      "D": "n>1",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "n chẵn",
      "B": "n lẻ",
      "C": "không có giá trị n nào",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị \\(Q_n\\) có chu trình Hamilton với mọi \\(n \\ge 2\\) (tức \\(n > 1\\)), xây dựng quy nạp theo mã Gray.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(Q_1\\) chỉ có 2 đỉnh nên không có chu trình đơn; từ \\(n > 1\\) trở đi luôn có chu trình Hamilton. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt Euler vs Hamilton của \\(Q_n\\):</strong> \\(Q_n\\) có <em>chu trình Euler</em> khi \\(n\\) chẵn, còn có <em>chu trình Hamilton</em> với mọi \\(n > 1\\)!</li>\n</ul>"
  },
  {
    "id": 508,
    "code": "[C1-LOG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu điều kiện \"If ... but ... then ...\" sang biểu thức logic.",
    "cheat": "<code>\"If you have the flu (p) but you don't miss the final (¬q), then you pass (r)\"</code><br>\\(\\implies\\) <strong><code>(p ∧ ¬q) → r</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the propositions<br>\\(p =\\) \"You have the flu\",<br>\\(q =\\) \"You miss the final examination\", and<br>\\(r =\\) \"You pass the course\".<br><span class='kw' data-k='1'>Express</span> the following sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"If you have the flu but you don't miss the final examination, then you pass the course\".</em></p><p>(i) \\((p \\lor \\neg q) \\to r\\)<br>(ii) \\((\\neg p \\lor q) \\to r\\)<br>(iii) \\((p \\land \\neg q) \\to r\\)<br>(iv) \\((\\neg p \\land q) \\to r\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Biểu diễn</span> câu <em>\"Nếu bạn bị cúm nhưng bạn không bỏ thi cuối kỳ, thì bạn qua môn\"</em> thành <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ nối <code>but</code> là phép hội \\(\\land\\); cấu trúc <code>If A, then B</code> là \\(A \\to B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><em>\"have the flu\"</em> (\\(p\\)) <em>\"but don't miss\"</em> (\\(\\land \\neg q\\)) \\(\\to\\) <em>\"pass\"</em> (\\(r\\)) cho \\((p \\land \\neg q) \\to r\\), khớp <strong>(iii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> Thấy <code>but</code> là chọn phép <code>∧</code> (loại (i), (ii)), rồi kiểm tra dấu phủ định ở <code>don't miss</code> (<code>¬q</code>).</li>\n</ul>"
  },
  {
    "id": 509,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán tìm kiếm nhị phân (<em>Binary Search</em>) sau 2 lần chia đôi.",
    "cheat": "Dãy 8 phần tử (chỉ số 1..8): <code>2, 4, 5, 7, 8, 9, 10, 13</code>, tìm <code>x = 6</code>:<br>• Ban đầu: <code>i=1, j=8</code>.<br>• <strong>Lần chia 1:</strong> \\(m = \\lfloor (1+8)/2 \\rfloor = 4 \\implies a_4 = 7\\). Vì \\(6 \\not> 7 \\implies j = 4\\) (dãy còn <code>2, 4, 5, 7</code>).<br>• <strong>Lần chia 2:</strong> \\(m = \\lfloor (1+4)/2 \\rfloor = 2 \\implies a_2 = 4\\). Vì \\(6 > 4 \\implies i = 2+1 = 3\\) (dãy còn chỉ số 3..4: <strong><code>5, 7</code></strong>)!<br><strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Binary search algorithm</span> (See picture)</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure Binarysearch(a₁&lt;a₂&lt;...&lt;aₙ, x: integer)\n    i:=1\n    j:=n\n    while (i&lt;j)\n        m:=⌊(i + j)/2⌋\n        if x &gt; aₘ then i:= m+1\n        else j:=m\n    if x = aᵢ then location:= i\n    else location:= 0</pre>\n<p>If <code>input = 2, 4, 5, 7, 8, 9, 10, 13</code> and \\(x = 6\\), after the <span class='kw' data-k='2'>second time of dividing into sublists</span>, the <span class='kw' data-k='3'>sublist to be considered</span> is______</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán tìm kiếm nhị phân</span> trên với dãy <code>2, 4, 5, 7, 8, 9, 10, 13</code> và \\(x = 6\\). Sau <span class='kw' data-k='2'>lần chia đôi thứ hai</span>, <span class='kw' data-k='3'>danh sách con cần xét</span> là gì?</p>",
    "options": {
      "A": "5, 7, 8",
      "B": "2, 4, 5",
      "C": "5, 7",
      "D": "7, 8, 9"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần lặp tính \\(m = \\lfloor (i+j)/2 \\rfloor\\): nếu \\(x > a_m\\) thì lấy nửa phải \\([m+1..j]\\), ngược lại lấy nửa trái \\([i..m]\\) (có giữ lại \\(a_m\\)!).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lần 1: \\(i=1, j=8 \\implies m=4, a_4=7\\). Vì \\(6 \\le 7\\) nên \\(j:=4\\) \\(\\to\\) dãy <code>2, 4, 5, 7</code>.</li>\n<li>Lần 2: \\(i=1, j=4 \\implies m=2, a_2=4\\). Vì \\(6 > 4\\) nên \\(i:=3\\) \\(\\to\\) dãy <code>5, 7</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý nhánh <code>else j := m</code>:</strong> Thuật toán trong giáo trình Rosen giữ lại phần tử \\(a_m\\) khi \\(x \\le a_m\\) chứ không phải \\(m - 1\\)!</li>\n</ul>"
  },
  {
    "id": 510,
    "code": "[C11-MAR-04]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số đỉnh tối đa của cây nhị phân có chiều cao 5.",
    "cheat": "Cây nhị phân chiều cao \\(h = 5\\) có tối đa:<br>\\(2^{h+1} - 1 = 2^6 - 1 = 64 - 1 = \\mathbf{63}\\) đỉnh \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>maximum number of vertices</span> in a <span class='kw' data-k='2'>binary tree of height 5</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số đỉnh tối đa</span> trong một <span class='kw' data-k='2'>cây nhị phân có chiều cao 5</span>.</p>",
    "options": {
      "A": "63",
      "B": "65",
      "C": "76",
      "D": "83"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây \\(m\\)-phân chiều cao \\(h\\) có số đỉnh tối đa là \\(\\frac{m^{h+1} - 1}{m - 1}\\); với \\(m = 2\\) là \\(2^{h+1} - 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n_{\\max} = 2^{5+1} - 1 = 64 - 1 = 63\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra theo tầng:</strong> \\(1 + 2 + 4 + 8 + 16 + 32 = 63\\)!</li>\n</ul>"
  },
  {
    "id": 511,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Thuật toán Dijkstra tìm 4 đỉnh được chọn đầu tiên từ `A` đến `Z`.",
    "cheat": "Chạy Dijkstra từ <code>a</code>:<br>1. Chọn <strong><code>a</code></strong> (0) \\(\\to\\) cập nhật <code>b:3, d:5</code>.<br>2. Nhỏ nhất là <strong><code>b</code></strong> (3) \\(\\to\\) cập nhật <code>d = min(5, 3+1) = 4</code>, <code>c: 9</code>.<br>3. Nhỏ nhất là <strong><code>d</code></strong> (4) \\(\\to\\) cập nhật <code>c = min(9, 4+1) = 5</code>, <code>e: 6</code>.<br>4. Nhỏ nhất là <strong><code>c</code></strong> (5 &lt; 6).<br>4 đỉnh đầu tiên: <strong><code>a, b, d, c</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>Dijkstra algorithm</span> to find the <span class='kw' data-k='2'>shortest path from A to Z</span>. What are the <span class='kw' data-k='3'>first 4 vertices chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"145\" viewBox=\"0 0 260 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"30\" y1=\"72\" x2=\"78\" y2=\"34\"/><line x1=\"30\" y1=\"72\" x2=\"78\" y2=\"110\"/>\n    <line x1=\"78\" y1=\"34\" x2=\"78\" y2=\"110\"/><line x1=\"78\" y1=\"34\" x2=\"160\" y2=\"34\"/>\n    <line x1=\"78\" y1=\"110\" x2=\"160\" y2=\"34\"/><line x1=\"78\" y1=\"110\" x2=\"160\" y2=\"110\"/>\n    <line x1=\"160\" y1=\"34\" x2=\"160\" y2=\"110\"/><line x1=\"160\" y1=\"34\" x2=\"215\" y2=\"72\"/>\n    <line x1=\"160\" y1=\"110\" x2=\"215\" y2=\"72\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"16\" y=\"76\">a</text><text x=\"74\" y=\"24\">b</text><text x=\"156\" y=\"24\">c</text>\n    <text x=\"74\" y=\"130\">d</text><text x=\"156\" y=\"130\">e</text><text x=\"224\" y=\"76\">z</text>\n  </g>\n  <g font-family=\"serif\" font-size=\"13\" fill=\"#0f172a\">\n    <text x=\"46\" y=\"46\">3</text><text x=\"46\" y=\"108\">5</text><text x=\"66\" y=\"77\">1</text>\n    <text x=\"116\" y=\"26\">6</text><text x=\"110\" y=\"68\">1</text><text x=\"116\" y=\"125\">2</text>\n    <text x=\"166\" y=\"77\">2</text><text x=\"192\" y=\"48\">5</text><text x=\"192\" y=\"106\">2</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='2'>đường đi ngắn nhất từ A đến Z</span>. <span class='kw' data-k='3'>4 đỉnh được chọn đầu tiên</span> là gì?</p>",
    "options": {
      "A": "a, d, b, c",
      "B": "a, d, e, z",
      "C": "a, b, d, c",
      "D": "a, b, c, z",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước Dijkstra chọn đỉnh chưa chốt có nhãn khoảng cách tạm thời nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>a(0)</code> \\(\\to\\) <code>b(3)</code> \\(\\to\\) <code>d(4)</code> \\(\\to\\) <code>c(5)</code> (nhỏ hơn <code>e(6)</code>).</li>\n<li>Thứ tự 4 đỉnh đầu: <code>a, b, d, c</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cập nhật sót cạnh <code>dc(1)</code>:</strong> Sau khi chốt <code>d(4)</code>, nhãn của <code>c</code> giảm từ 9 xuống 5 nên <code>c</code> được chọn trước <code>e(6)</code>!</li>\n</ul>"
  },
  {
    "id": 512,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định chân trị mệnh đề lượng từ trên tập số nguyên \\(\\mathbb{Z}\\).",
    "cheat": "Miền \\(x \\in \\mathbb{Z}\\):<br>• (i) \\(x^2 = 2\\) vô nghiệm nguyên (Sai)<br>• (ii) \\(x^2 = -1\\) vô nghiệm (Sai)<br>• <strong>(iii) \\(\\exists x(x^2 = x)\\)</strong>: chọn \\(x = 0\\) hoặc \\(x = 1\\) (<strong>ĐÚNG</strong>!)<br>• (iv) \\(x^2 < x\\) vô nghiệm nguyên (Sai)<br><strong>Chọn A</strong>!",
    "q": "<p>Assume that the <span class='kw' data-k='1'>domain of \\(x\\) consists of all integer numbers</span>. Which <span class='kw' data-k='2'>proposition is true</span>?</p><p>(i) \\(\\exists x(x^2 = 2)\\)<br>(ii) \\(\\exists x(x^2 = -1)\\)<br>(iii) \\(\\exists x(x^2 = x)\\)<br>(iv) \\(\\exists x(x^2 &lt; x)\\)</p>",
    "viQ": "<p>Giả sử <span class='kw' data-k='1'>miền của \\(x\\) là tập số nguyên</span>. <span class='kw' data-k='2'>Mệnh đề nào đúng</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề \\(\\exists x P(x)\\) đúng khi tồn tại ít nhất một số nguyên \\(x\\) làm \\(P(x)\\) đúng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(x = 1 \\in \\mathbb{Z}\\), \\(1^2 = 1\\) nên (iii) đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> (iv) chỉ đúng trên khoảng \\((0, 1)\\) của số thực, không có số nguyên nào thỏa mãn!</li>\n</ul>"
  },
  {
    "id": 513,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số đơn ánh từ \\(Y\\) vào \\(X\\) (\\(|Y|=2, |X|=4\\)).",
    "cheat": "• \\(|X| = |\\{\\emptyset, \\{\\emptyset\\}, \\{a, b\\}, c\\}| = \\mathbf{4}\\)<br>• \\(Y = \\{x, \\{z, z\\}, x\\} = \\{x, \\{z\\}\\} \\implies |Y| = \\mathbf{2}\\) (<code>x</code> lặp lại)<br>Số đơn ánh \\(Y \\to X\\) = \\(P(4, 2) = 4 \\times 3 = \\mathbf{12}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, b\\}, c\\},\\; Y = \\{x, \\{z, z\\}, x\\}\\).<br>How many <span class='kw' data-k='1'>one-to-one functions</span> are there <span class='kw' data-k='2'>from \\(Y\\) to \\(X\\)</span>?</p>",
    "viQ": "<p>Cho \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{a, b\\}, c\\},\\; Y = \\{x, \\{z, z\\}, x\\}\\). Có bao nhiêu <span class='kw' data-k='1'>hàm đơn ánh</span> <span class='kw' data-k='2'>từ \\(Y\\) vào \\(X\\)</span>?</p>",
    "options": {
      "A": "6",
      "B": "3",
      "C": "12",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Gút gọn phần tử trùng lặp trong tập \\(Y\\), sau đó áp dụng công thức \\(P(|X|, |Y|)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|X| = 4\\), \\(|Y| = 2\\) \\(\\implies P(4, 2) = 4 \\times 3 = 12\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm \\(|Y| = 3\\) rồi tính \\(P(4,3) = 24\\):</strong> Chữ <code>x</code> xuất hiện hai lần trong tập \\(Y\\) nên chỉ tính 1 phần tử!</li>\n</ul>"
  },
  {
    "id": 514,
    "code": "[C10-SCC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số thành phần liên thông mạnh (<em>Strongly Connected Components</em>) của đồ thị có hướng.",
    "cheat": "Soi vòng ngoài 8 đỉnh + 4 đỉnh trong:<br>1. <strong>SCC 1 (10 đỉnh):</strong> Vòng ngoài 8 đỉnh tạo chu trình kín cùng chiều kim đồng hồ, cộng thêm đỉnh trong trên-phải (<code>TR → IR → RT</code>) và đỉnh trong dưới-trái (<code>BL → IBL → LB</code>).<br>2. <strong>SCC 2 (1 đỉnh):</strong> Đỉnh trong dưới-phải (<code>IBR</code>) chỉ nhận cạnh từ vòng ngoài và đi ra <code>IL</code> (không quay lại vòng ngoài được).<br>3. <strong>SCC 3 (1 đỉnh):</strong> Đỉnh trong trên-trái (<code>IL</code>) là đỉnh chìm (mọi mũi tên đều chĩa vào).<br>Tổng = <strong><code>3</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strongly connected components</span> are there in this graph?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"210\" height=\"210\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs>\n    <marker id=\"arr514\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5.5\" refY=\"3\" orient=\"auto\">\n      <polygon points=\"0,0.8 5.5,3 0,5.2\" fill=\"#0f172a\"/>\n    </marker>\n  </defs>\n  <g stroke=\"#0f172a\" stroke-width=\"1.3\" fill=\"none\" marker-end=\"url(#arr514)\">\n    <!-- Outer 8-cycle clockwise: TL(68,24)->TR(142,24)->RT(186,68)->RB(186,142)->BR(142,186)->BL(68,186)->LB(24,142)->LT(24,68)->TL -->\n    <line x1=\"68\" y1=\"24\" x2=\"136\" y2=\"24\"/><line x1=\"142\" y1=\"24\" x2=\"182\" y2=\"64\"/>\n    <line x1=\"186\" y1=\"68\" x2=\"186\" y2=\"136\"/><line x1=\"186\" y1=\"142\" x2=\"146\" y2=\"182\"/>\n    <line x1=\"142\" y1=\"186\" x2=\"74\" y2=\"186\"/><line x1=\"68\" y1=\"186\" x2=\"28\" y2=\"146\"/>\n    <line x1=\"24\" y1=\"142\" x2=\"24\" y2=\"74\"/><line x1=\"24\" y1=\"68\" x2=\"64\" y2=\"28\"/>\n    <!-- IL(72,72), IR(138,72), IBR(138,138), IBL(72,138) -->\n    <line x1=\"68\" y1=\"24\" x2=\"71\" y2=\"66\"/><line x1=\"24\" y1=\"68\" x2=\"66\" y2=\"71\"/>\n    <line x1=\"142\" y1=\"24\" x2=\"139\" y2=\"66\"/><line x1=\"138\" y1=\"72\" x2=\"180\" y2=\"69\"/>\n    <line x1=\"186\" y1=\"142\" x2=\"144\" y2=\"139\"/><line x1=\"142\" y1=\"186\" x2=\"139\" y2=\"144\"/>\n    <line x1=\"68\" y1=\"186\" x2=\"71\" y2=\"144\"/><line x1=\"72\" y1=\"138\" x2=\"30\" y2=\"141\"/>\n    <!-- Diagonals -->\n    <line x1=\"138\" y1=\"72\" x2=\"76\" y2=\"134\"/>\n    <line x1=\"138\" y1=\"138\" x2=\"76\" y2=\"76\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị có hướng trên có bao nhiêu <span class='kw' data-k='1'>thành phần liên thông mạnh</span>?</p>",
    "options": {
      "A": "5",
      "B": "4",
      "C": "3",
      "D": "2",
      "E": "1"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra các đỉnh có đường đi vào và đi ra khỏi chu trình lớn bên ngoài.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vòng ngoài 8 đỉnh tạo thành 1 chu trình có hướng khép kín; đỉnh trong trên-phải và dưới-trái đều nối được cả hai chiều với vòng ngoài nên gộp chung thành 1 SCC (10 đỉnh).</li>\n<li>Đỉnh trong dưới-phải chỉ nhận cạnh từ vòng ngoài và đi tới đỉnh trong trên-trái (đỉnh chìm, chỉ có cạnh vào) \\(\\implies\\) thêm 2 SCC đơn lẻ.</li>\n<li>Tổng cộng có \\(3\\) SCC. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo soi nhanh đồ thị đối xứng:</strong> Kiểm tra kỹ mũi tên ở 4 góc tam giác trong — có 2 góc nối được ra vòng ngoài (nhập vào SCC lớn), còn 2 góc bị nhốt bên trong!</li>\n</ul>"
  },
  {
    "id": 515,
    "code": "[C10-REP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính tổng các phần tử hàng thứ hai của ma trận kề (tức bậc đỉnh `b`).",
    "cheat": "Thứ tự đỉnh là <code>a, b, c, d, e</code> nên <strong>hàng thứ 2</strong> ứng với đỉnh <strong><code>b</code></strong>.<br>Tổng các số trên hàng <code>b</code> của ma trận kề đơn đồ thị = <strong>bậc của <code>b</code></strong> = <code>deg(b)</code>.<br>Đỉnh <code>b</code> nối với <code>a, c, d</code> (3 cạnh) \\(\\implies\\) Tổng = <strong><code>3</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>sum of the numbers in the second row</span> of the <span class='kw' data-k='2'>adjacency matrix</span>, in the order <code>a,b,c,d,e</code>, of the given graph?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"160\" viewBox=\"0 0 240 160\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"78\" y1=\"30\" x2=\"164\" y2=\"32\"/><line x1=\"78\" y1=\"30\" x2=\"26\" y2=\"74\"/>\n    <line x1=\"26\" y1=\"74\" x2=\"152\" y2=\"142\"/><line x1=\"78\" y1=\"30\" x2=\"152\" y2=\"142\"/>\n    <line x1=\"164\" y1=\"32\" x2=\"152\" y2=\"142\"/><line x1=\"164\" y1=\"32\" x2=\"174\" y2=\"80\"/>\n    <line x1=\"174\" y1=\"80\" x2=\"152\" y2=\"142\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"78\" cy=\"30\" r=\"2.8\"/><circle cx=\"164\" cy=\"32\" r=\"2.8\"/>\n    <circle cx=\"174\" cy=\"80\" r=\"2.8\"/><circle cx=\"152\" cy=\"142\" r=\"2.8\"/>\n    <circle cx=\"26\" cy=\"74\" r=\"2.8\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">\n    <text x=\"72\" y=\"20\">a</text><text x=\"160\" y=\"20\">b</text>\n    <text x=\"184\" y=\"84\">c</text><text x=\"156\" y=\"154\">d</text><text x=\"12\" y=\"78\">e</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng các số ở hàng thứ hai</span> trong <span class='kw' data-k='2'>ma trận kề</span> (theo thứ tự đỉnh <code>a,b,c,d,e</code>) của đồ thị trên là bao nhiêu?</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "1",
      "D": "4"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong ma trận kề của đơn đồ thị vô hướng, tổng các phần tử trên hàng ứng với đỉnh \\(v\\) chính là bậc \\(\\deg(v)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hàng thứ 2 theo thứ tự <code>a, b, c, d, e</code> là đỉnh <code>b</code>.</li>\n<li>Đỉnh <code>b</code> kề với 3 đỉnh là <code>a, c, d</code> nên \\(\\deg(b) = 3\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 1 giây:</strong> Không cần viết cả ma trận \\(5 \\times 5\\), chỉ cần đếm số cạnh chạm vào đỉnh thứ 2 (<code>b</code>)!</li>\n</ul>"
  },
  {
    "id": 516,
    "code": "[C11-TRE-03]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số tổ tiên (<em>Ancestors</em>) của một đỉnh trong cây có gốc.",
    "cheat": "Lần ngược từ <code>k</code> lên gốc <code>a</code>: <code>k → e → b → a</code>.<br>Các tổ tiên của <code>k</code> là <strong><code>e, b, a</code></strong> (<strong>3</strong> đỉnh) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>ancestors</span> of the <span class='kw' data-k='2'>vertex k</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"170\" viewBox=\"0 0 260 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <line x1=\"130\" y1=\"24\" x2=\"66\" y2=\"58\"/><line x1=\"130\" y1=\"24\" x2=\"132\" y2=\"70\"/><line x1=\"130\" y1=\"24\" x2=\"184\" y2=\"62\"/>\n    <line x1=\"66\" y1=\"58\" x2=\"46\" y2=\"100\"/><line x1=\"66\" y1=\"58\" x2=\"72\" y2=\"100\"/><line x1=\"66\" y1=\"58\" x2=\"96\" y2=\"100\"/>\n    <line x1=\"46\" y1=\"100\" x2=\"22\" y2=\"144\"/><line x1=\"46\" y1=\"100\" x2=\"48\" y2=\"144\"/><line x1=\"46\" y1=\"100\" x2=\"70\" y2=\"144\"/>\n    <line x1=\"184\" y1=\"62\" x2=\"164\" y2=\"106\"/><line x1=\"184\" y1=\"62\" x2=\"198\" y2=\"108\"/><line x1=\"184\" y1=\"62\" x2=\"218\" y2=\"106\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"130\" cy=\"24\" r=\"3\"/><circle cx=\"66\" cy=\"58\" r=\"3\"/><circle cx=\"132\" cy=\"70\" r=\"3\"/><circle cx=\"184\" cy=\"62\" r=\"3\"/>\n    <circle cx=\"46\" cy=\"100\" r=\"3\"/><circle cx=\"72\" cy=\"100\" r=\"3\"/><circle cx=\"96\" cy=\"100\" r=\"3\"/>\n    <circle cx=\"22\" cy=\"144\" r=\"3\"/><circle cx=\"48\" cy=\"144\" r=\"3\"/><circle cx=\"70\" cy=\"144\" r=\"3\"/>\n    <circle cx=\"164\" cy=\"106\" r=\"3\"/><circle cx=\"198\" cy=\"108\" r=\"3\"/><circle cx=\"218\" cy=\"106\" r=\"3\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"128\" y=\"16\">a</text><text x=\"58\" y=\"52\">b</text><text x=\"120\" y=\"68\">d</text><text x=\"190\" y=\"60\">c</text>\n    <text x=\"32\" y=\"96\">e</text><text x=\"60\" y=\"98\">h</text><text x=\"102\" y=\"104\">g</text>\n    <text x=\"13\" y=\"146\">i</text><text x=\"37\" y=\"146\">n</text><text x=\"58\" y=\"146\">k</text>\n    <text x=\"153\" y=\"108\">f</text><text x=\"187\" y=\"112\">l</text><text x=\"223\" y=\"106\">m</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đỉnh <span class='kw' data-k='2'>k</span> có bao nhiêu <span class='kw' data-k='1'>tổ tiên</span>?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "1",
      "D": "0",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổ tiên của đỉnh \\(v\\) là tất cả các đỉnh (khác \\(v\\)) nằm trên đường đi từ gốc tới \\(v\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đường đi từ gốc <code>a</code> tới <code>k</code>: <code>a → b → e → k</code>.</li>\n<li>Các tổ tiên của <code>k</code> là <code>a, b, e</code> (3 đỉnh). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính cả chính đỉnh <code>k</code> (chọn 4):</strong> Theo chuẩn định nghĩa Rosen, tổ tiên (proper ancestors) <em>không</em> tính chính đỉnh đó!</li>\n</ul>"
  },
  {
    "id": 517,
    "code": "[C10-DEG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính số cạnh từ dãy bậc đỉnh bằng định lý bắt tay.",
    "cheat": "Tổng bậc = \\(2(4) + 1(2) + 4(1) = 8 + 2 + 4 = 14\\).<br>Số cạnh = \\(14 / 2 = \\mathbf{7}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>number of edges</span> in a graph with <span class='kw' data-k='2'>7 vertices, 2 of degree 4, 1 of degree 2 and 4 of degree 1</span>, is ___________</p>",
    "viQ": "<p><span class='kw' data-k='1'>Số cạnh</span> của một đồ thị có <span class='kw' data-k='2'>7 đỉnh: 2 đỉnh bậc 4, 1 đỉnh bậc 2 và 4 đỉnh bậc 1</span> là ___________</p>",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "9",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý bắt tay: \\(|E| = \\frac{1}{2}\\sum_{v \\in V} \\deg(v)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|E| = \\frac{2\\cdot 4 + 1\\cdot 2 + 4\\cdot 1}{2} = \\frac{14}{2} = 7\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo tính nhanh:</strong> Cộng tổng bậc rồi chia đôi!</li>\n</ul>"
  },
  {
    "id": 518,
    "code": "[C11-EXP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix Expression</em>).",
    "cheat": "Gom từng cụm từ phải sang trái:<br>• <code>- 4 2</code> = \\(4 - 2 = 2\\)<br>• <code>/ 6 2</code> = \\(6 / 2 = 3\\)<br>• <code>↑ 2 3</code> = \\(2^3 = 8\\)<br>• <code>↑ 3 2</code> = \\(3^2 = 9\\)<br>• <code>- 9 8</code> = \\(9 - 8 = 1\\)<br>• <code>+ 1 3</code> = \\(1 + 3 = \\mathbf{4}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>value</span> of the <span class='kw' data-k='2'>prefix expression</span><br><code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code></p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>giá trị</span> của <span class='kw' data-k='2'>biểu thức tiền tố</span> <code>+ - ↑ 3 2 ↑ 2 3 / 6 - 4 2</code>.</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "5",
      "D": "6",
      "E": "7"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với biểu thức tiền tố, duyệt từ phải sang trái: gặp toán tử thì lấy 2 giá trị trên đỉnh ngăn xếp (toán hạng lấy ra trước đứng bên trái).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chuyển sang trung tố: \\((3^2 - 2^3) + (6 / (4 - 2)) = (9 - 8) + (6 / 2) = 1 + 3 = 4\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý dấu <code>↑</code>:</strong> <code>↑ 3 2</code> là \\(3^2 = 9\\) và <code>↑ 2 3</code> là \\(2^3 = 8\\) (cơ số đứng trước, số mũ đứng sau).</li>\n</ul>"
  },
  {
    "id": 519,
    "code": "[C3-CMP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm kích thước dữ liệu \\(n\\) lớn nhất giải được trong 1 giây với độ phức tạp \\(2^n\\).",
    "cheat": "1 giây với mỗi phép tính mất \\(10^{-9}\\) giây \\(\\implies\\) tối đa \\(10^9\\) phép tính:<br>\\(2^n \\le 10^9\\). Biết \\(2^{30} \\approx 1.07 \\times 10^9 > 10^9\\) còn \\(2^{29} \\approx 5.36 \\times 10^8 \\le 10^9\\) \\(\\implies n_{\\max} = \\mathbf{29}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>largest integer \\(n\\)</span> for which one can solve <span class='kw' data-k='2'>within 1 second</span> a problem using an algorithm that requires <span class='kw' data-k='3'>\\(f(n) = 2^n\\) bit operations</span>, where each bit operation is carried out in \\(10^{-9}\\) seconds?</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(n\\) lớn nhất</span> giải được <span class='kw' data-k='2'>trong 1 giây</span> với thuật toán tốn <span class='kw' data-k='3'>\\(f(n) = 2^n\\) phép toán bit</span> (mỗi phép tốn \\(10^{-9}\\) giây).</p>",
    "options": {
      "A": "30",
      "B": "28",
      "C": "27",
      "D": "29"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Giải bất phương trình \\(f(n) \\cdot 10^{-9} \\le 1 \\iff 2^n \\le 10^9\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(2^{29} = 536{,}870{,}912 \\le 10^9 < 1{,}073{,}741{,}824 = 2^{30}\\).</li>\n<li>Vậy \\(n\\) lớn nhất là \\(29\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhớ nhầm \\(2^{10} = 1000\\) nên \\(2^{30} = 10^9\\) (chọn 30):</strong> Thực tế \\(2^{10} = 1024 > 1000\\) nên \\(2^{30}\\) đã vượt quá \\(10^9\\) rồi!</li>\n</ul>"
  },
  {
    "id": 520,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đường đi/chu trình Euler của đồ thị có hướng từ dãy bậc <code>(out, in)</code>.",
    "cheat": "Tính hiệu <code>out - in</code> tại 4 đỉnh:<br><code>(2,1) → +1</code> | <code>(1,3) → -2</code> | <code>(2,2) → 0</code> | <code>(2,1) → +1</code>.<br>Để có đường đi Euler có hướng, tối đa chỉ được 1 đỉnh dư <code>+1</code> và 1 đỉnh dư <code>-1</code>. Ở đây có đỉnh dư <code>-2</code> và tận 2 đỉnh dư <code>+1</code> \\(\\implies\\) <strong>KHÔNG có đường đi Euler nào</strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(S\\) be the set of all directed graphs with the sequence of <code>(out-degree, in-degree)</code>:<br><code>[(2, 1), (1, 3), (2, 2), (2, 1)]</code>.<br>Which of the following is <span class='kw' data-k='1'>TRUE</span>:</p><p>(i) \\(\\forall G \\in S: G\\) has <span class='kw' data-k='2'>no Euler paths</span><br>(ii) \\(\\exists G \\in S: G\\) has an Euler circuit<br>(iii) \\(\\exists G \\in S: G\\) has an Euler path, but no Euler circuits</p>",
    "viQ": "<p>Cho \\(S\\) là tập các đồ thị có hướng có dãy <code>(bán bậc ra, bán bậc vào)</code> là <code>[(2,1), (1,3), (2,2), (2,1)]</code>. Mệnh đề nào <span class='kw' data-k='1'>ĐÚNG</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có hướng có đường đi Euler (không khép kín) khi và chỉ khi có đúng 1 đỉnh \\(\\deg^+ - \\deg^- = 1\\), đúng 1 đỉnh \\(\\deg^- - \\deg^+ = 1\\) và mọi đỉnh còn lại có \\(\\deg^+ = \\deg^-\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dãy chênh lệch \\(\\deg^+ - \\deg^-\\) là <code>[+1, -2, 0, +1]</code>, vi phạm điều kiện Euler.</li>\n<li>Do đó mọi đồ thị \\(G \\in S\\) đều không có đường đi Euler. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 2 giây:</strong> Thấy <code>(1, 3)</code> lệch tới 2 đơn vị giữa bậc ra và bậc vào là kết luận ngay <em>no Euler paths</em>!</li>\n</ul>"
  },
  {
    "id": 521,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đọc hiểu mã giả (bẫy gán hằng số <code>Location := 1</code>).",
    "cheat": "Đọc kỹ dòng lệnh: <code>if aᵢ mod 2 = 0 then Location := 1;</code> (gán số <strong><code>1</code></strong> chứ không phải chỉ số <code>i</code>!).<br>Trong dãy <code>{1, 3, 2, 5, 2, 7, 6, 9}</code> có số chẵn nên in ra <strong><code>1</code></strong>.<br>Số <code>1</code> không có trong A..E \\(\\implies\\) <strong>Chọn F</strong>!",
    "q": "<p>Given an <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure tt(a₁, a₂, ..., aₙ: integers)\nLocation:=0;\nFor i := 1 to n do\n    if aᵢ mod 2 = 0 then Location:=1;\nPrint(Location);</pre>\n<p>Find <span class='kw' data-k='2'>output</span> if input is the list <code>{1, 3, 2, 5, 2, 7, 6, 9}</code>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Tìm <span class='kw' data-k='2'>đầu ra</span> với danh sách đầu vào <code>{1, 3, 2, 5, 2, 7, 6, 9}</code>.</p>",
    "options": {
      "A": "0",
      "B": "2",
      "C": "6",
      "D": "7",
      "E": "5",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "F",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vòng lặp kiểm tra xem trong dãy có tồn tại số chẵn hay không và gán <code>Location := 1</code> (hằng số 1) nếu có.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dãy có các số chẵn (2, 6) nên <code>Location</code> nhận giá trị <code>1</code>.</li>\n<li>Các đáp án A–E (0, 2, 6, 7, 5) đều không chứa 1. <strong>Chọn F</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc nhầm thành <code>Location := i</code> (rồi chọn vị trí 7 hoặc 3):</strong> Trong code ghi rõ là <code>Location := 1</code>!</li>\n</ul>"
  },
  {
    "id": 522,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh khi tìm từ trong cây tìm kiếm nhị phân (BST).",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[hoa]</strong> lên trục ngang rồi quét từng từ trong câu <code>\"Canh le trang diem mot vai bong hoa\"</code>:<br>1. <code>Canh</code> (c &lt; h) → Tường Trái = <code>Canh</code> (<strong>1</strong>)<br>2. <code>le</code> (l &gt; h) → Tường Phải = <code>le</code> (<strong>2</strong>)<br>3. <code>trang</code> (&gt; le) → ngoài phải → Bỏ<br>4. <code>diem</code> (c &lt; d &lt; h) → kéo Tường Trái = <code>diem</code> (<strong>3</strong>)<br>5. <code>mot</code>, <code>vai</code> (&gt; le) và <code>bong</code> (&lt; diem) → ngoài khung → Bỏ<br>6. <code>hoa</code> → khớp mốc! (<strong>4</strong>)<br>\\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are needed to search for the word <code>\"hoa\"</code> in the <span class='kw' data-k='2'>binary search tree</span> for the sentence <code>\"Canh le trang diem mot vai bong hoa\"</code>?</p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để tìm từ <code>\"hoa\"</code> trong <span class='kw' data-k='2'>cây tìm kiếm nhị phân (BST)</span> dựng từ câu <code>\"Canh le trang diem mot vai bong hoa\"</code>?</p>",
    "options": {
      "A": "2",
      "B": "6",
      "C": "8",
      "D": "None of the other choices is correct",
      "E": "4"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>hoa</code>, Phải nếu &gt; <code>hoa</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>hoa</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>hoa</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>hoa</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>hoa</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>hoa</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>Canh</code></td><td>Nhỏ hơn (<code>C &lt; H</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|Canh| &lt; [hoa] &lt; ...</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>le</code></td><td>Lớn hơn (<code>L &gt; H</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>|Canh| &lt; [hoa] &lt; |le|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>trang</code></td><td>Lớn hơn (<code>T &gt; H</code>)</td><td>So tường Phải <code>le</code>: <code>trang &gt; le</code> (<code>T &gt; L</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|Canh| &lt; [hoa] &lt; |le|</code></td><td><strong>2</strong></td></tr>\n<tr><td>4</td><td><code>diem</code></td><td>Nhỏ hơn (<code>D &lt; H</code>)</td><td>So tường Trái <code>Canh</code>: <code>diem &gt; Canh</code> (<code>D &gt; C</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>3</strong></td></tr>\n<tr><td>5</td><td><code>mot</code></td><td>Lớn hơn (<code>M &gt; H</code>)</td><td>So tường Phải <code>le</code>: <code>mot &gt; le</code> (<code>M &gt; L</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>3</strong></td></tr>\n<tr><td>6</td><td><code>vai</code></td><td>Lớn hơn (<code>V &gt; H</code>)</td><td>So tường Phải <code>le</code>: <code>vai &gt; le</code> (<code>V &gt; L</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>3</strong></td></tr>\n<tr><td>7</td><td><code>bong</code></td><td>Nhỏ hơn (<code>B &lt; H</code>)</td><td>So tường Trái <code>diem</code>: <code>bong &lt; diem</code> (<code>B &lt; D</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>3</strong></td></tr>\n<tr><td>8</td><td><code>hoa</code></td><td><strong>Trùng khớp</strong> (<code>hoa == hoa</code>)</td><td>Nằm trong khung <code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|diem| &lt; [hoa] &lt; |le|</code></td><td><strong>4</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">bong   Canh    ──▶ |diem|      [hoa]    |le|        mot   trang   vai\nBỏ     Trái(1)     T.Trái(3)   MỐC(4)   T.Phải(2)   Bỏ    Bỏ      Bỏ </pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>4</strong> lần lập/kéo tường (tính cả lần khớp mốc) \\(\\implies\\) <strong>Chọn E. 4</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo dựng nhanh:</strong> Không cần dựng hết các nhánh không liên quan, chỉ theo dõi đường đi về phía <code>hoa</code> (giữa <code>diem</code> và <code>le</code>)!</li>\n</ul>"
  },
  {
    "id": 523,
    "code": "[C10-REP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài 2 từ ma trận kề \\(A\\).",
    "cheat": "Số đường đi độ dài 2 từ <code>B</code> (hàng 2) tới <code>C</code> (cột 3) là phần tử \\((M^2)_{2,3}\\):<br>Lấy <strong>hàng 2</strong> <code>[3, 1, 1]</code> nhân vô hướng với <strong>cột 3</strong> <code>[1, 1, 1]ᵀ</code>:<br>\\(3\\cdot 1 + 1\\cdot 1 + 1\\cdot 1 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given an undirected multigraph with three vertices \\(A, B, C\\) and the <span class='kw' data-k='1'>adjacency matrix</span> (in that order of vertices)<br>\\[\\begin{bmatrix} 0 &amp; 3 &amp; 1 \\\\ 3 &amp; 1 &amp; 1 \\\\ 1 &amp; 1 &amp; 1 \\end{bmatrix}\\]<br>How many <span class='kw' data-k='2'>paths of length 2 from \\(B\\) to \\(C\\)</span>?</p>",
    "viQ": "<p>Cho đa đồ thị vô hướng có 3 đỉnh \\(A, B, C\\) và <span class='kw' data-k='1'>ma trận kề</span> trên. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 2 từ \\(B\\) tới \\(C\\)</span>?</p>",
    "options": {
      "A": "2",
      "B": "4",
      "C": "5",
      "D": "7",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số đường đi độ dài \\(k\\) từ đỉnh \\(i\\) đến đỉnh \\(j\\) bằng phần tử hàng \\(i\\) cột \\(j\\) của ma trận \\(M^k\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((M^2)_{2,3} = 3\\cdot 1 + 1\\cdot 1 + 1\\cdot 1 = 5\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 2 giây:</strong> Chỉ cần nhân đúng hàng 2 với cột 3, không cần nhân cả ma trận \\(3 \\times 3\\)!</li>\n</ul>"
  },
  {
    "id": 524,
    "code": "[C5-REC-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Bài toán thỏ sinh sản (mỗi cặp trưởng thành đẻ 2 cặp mỗi tháng).",
    "cheat": "Theo mô hình chuẩn Rosen (\\(f_1 = 1, f_2 = 1\\)), mỗi cặp từ 2 tháng tuổi trở lên đẻ <strong>2 cặp mới</strong> nên \\(f_n = f_{n-1} + 2f_{n-2}\\):<br>• \\(f_1 = 1,\\; f_2 = 1\\)<br>• \\(f_3 = 1 + 2(1) = 3\\)<br>• \\(f_4 = 3 + 2(1) = 5\\)<br>• \\(f_5 = 5 + 2(3) = 11\\)<br>• \\(f_6 = 11 + 2(5) = \\mathbf{21}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>A young pair of rabbits (one of each sex) is placed on an island. A pair of rabbits does not breed until they are 2 month old. After they are 2 month old they will <span class='kw' data-k='1'>produce 2 pairs of rabbits</span> each month. Find the <span class='kw' data-k='2'>number of pairs of rabbits after 6 months</span>.</p>",
    "viQ": "<p>Một cặp thỏ non được thả lên đảo; thỏ chưa đẻ cho tới khi đủ 2 tháng tuổi, sau đó mỗi tháng <span class='kw' data-k='1'>đẻ 2 cặp thỏ mới</span>. Tìm <span class='kw' data-k='2'>số cặp thỏ sau 6 tháng</span>.</p>",
    "options": {
      "A": "21",
      "B": "11",
      "C": "34",
      "D": "57"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hệ thức truy hồi: \\(f_n = f_{n-1} + 2f_{n-2}\\) với \\(f_1 = 1, f_2 = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f_3 = 3,\\; f_4 = 5,\\; f_5 = 11,\\; f_6 = 11 + 2\\cdot 5 = 21\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý điều kiện đầu:</strong> Tháng 1 và tháng 2 vẫn chỉ có 1 cặp (\\(f_1 = f_2 = 1\\)), bắt đầu sang tháng 3 mới đẻ thêm!</li>\n</ul>"
  },
  {
    "id": 525,
    "code": "[C11-COD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính số bit trung bình của mã hóa Huffman.",
    "cheat": "Tần suất: <code>0.1, 0.1, 0.2, 0.2, 0.4</code>:<br>1. <code>0.1 + 0.1 = 0.2</code><br>2. <code>0.2 + 0.2 = 0.4</code><br>3. <code>0.2 + 0.4 = 0.6</code><br>4. <code>0.4 + 0.6 = 1.0</code><br>Độ sâu: <code>0.4</code>(1), <code>0.2</code>(2), <code>0.2</code>(3), <code>0.1</code>(4), <code>0.1</code>(4).<br>Trung bình = \\(0.4(1)+0.2(2)+0.2(3)+0.2(4) = \\mathbf{2.2}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>average number of bits</span> used to encode a letter when using <span class='kw' data-k='2'>Huffman coding</span> to encode a message consisting of only the letters<br><code>a, b, c, e, n</code><br>with the corresponding <span class='kw' data-k='3'>frequencies</span> <code>0.1, 0.4, 0.2, 0.2, 0.1</code>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Số bit trung bình</span> để mã hóa mỗi chữ cái bằng <span class='kw' data-k='2'>mã hóa Huffman</span> với bảng <span class='kw' data-k='3'>tần suất</span> <code>0.1, 0.4, 0.2, 0.2, 0.1</code> là bao nhiêu?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "2.6",
      "C": "2.2",
      "D": "5",
      "E": "1.6"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Liên tục gộp hai nút có tần suất nhỏ nhất để dựng cây Huffman tối ưu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>0.1 + 0.1 = 0.2</code>; <code>0.2 + 0.2 = 0.4</code>; <code>0.2 + 0.4 = 0.6</code>; <code>0.4 + 0.6 = 1.0</code>.</li>\n<li>Trung bình = \\(0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4) = 2.2\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra nhanh:</strong> Tổng các nút trong cây Huffman (trừ gốc 1.0): \\(0.2 + 0.4 + 0.6 + 1.0 = \\mathbf{2.2}\\) — luôn bằng đúng số bit trung bình!</li>\n</ul>"
  },
  {
    "id": 526,
    "code": "[C6-CNT-03]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm chuỗi 4 chữ số thập phân có đúng 3 chữ số 3.",
    "cheat": "Chọn 3 trong 4 vị trí cho chữ số <code>3</code>: \\(\\binom{4}{3} = 4\\) cách. Vị trí còn lại chọn 1 trong <strong>9</strong> chữ số khác 3: \\(4 \\times 9 = \\mathbf{36}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strings consisting of 4 decimal digits</span> among them <span class='kw' data-k='2'>exactly three digits are 3</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>chuỗi gồm 4 chữ số thập phân</span> trong đó có <span class='kw' data-k='2'>đúng ba chữ số là 3</span>?</p>",
    "options": {
      "A": "10",
      "B": "35",
      "C": "None of the other choices is correct",
      "D": "36",
      "E": "40"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với chuỗi (<em>string</em>) 4 chữ số thập phân, chữ số <code>0</code> được phép đứng ở vị trí đầu tiên.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn 3 vị trí đặt số 3: \\(\\binom{4}{3} = 4\\) cách.</li>\n<li>Vị trí còn lại có 9 lựa chọn (<code>0..9</code> trừ <code>3</code>) \\(\\implies 4 \\times 9 = 36\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính \\(4 \\times 10 = 40\\) (chọn E):</strong> Phải loại chữ số <code>3</code> ở vị trí còn lại vì đề yêu cầu <em>đúng</em> ba chữ số 3!</li>\n</ul>"
  },
  {
    "id": 527,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Thuật toán Dijkstra tìm 4 đỉnh được chọn đầu tiên từ `A` đến `Z`.",
    "cheat": "Chạy Dijkstra từ <code>A</code>:<br>1. Chọn <strong><code>A</code></strong> (0) \\(\\to\\) <code>B:2, C:3</code>.<br>2. Nhỏ nhất là <strong><code>B</code></strong> (2) \\(\\to\\) <code>C:3, D:6, E:5</code>.<br>3. Nhỏ nhất là <strong><code>C</code></strong> (3) \\(\\to\\) <code>E:5</code>.<br>4. Nhỏ nhất là <strong><code>E</code></strong> (5 &lt; D:6).<br>4 đỉnh đầu tiên: <strong><code>A-B-C-E</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>Dijkstra algorithm</span> to find the <span class='kw' data-k='2'>shortest path from A to Z</span>. What are the <span class='kw' data-k='3'>first 4 vertices chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"30\" y1=\"75\" x2=\"80\" y2=\"30\"/><line x1=\"30\" y1=\"75\" x2=\"80\" y2=\"120\"/>\n    <line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"120\"/><line x1=\"80\" y1=\"30\" x2=\"170\" y2=\"30\"/>\n    <line x1=\"80\" y1=\"30\" x2=\"170\" y2=\"120\"/><line x1=\"80\" y1=\"120\" x2=\"170\" y2=\"120\"/>\n    <line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"120\"/><line x1=\"170\" y1=\"30\" x2=\"220\" y2=\"75\"/>\n    <line x1=\"170\" y1=\"120\" x2=\"220\" y2=\"75\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.5\">\n    <circle cx=\"30\" cy=\"75\" r=\"3\"/><circle cx=\"80\" cy=\"30\" r=\"3\"/><circle cx=\"170\" cy=\"30\" r=\"3\"/>\n    <circle cx=\"80\" cy=\"120\" r=\"3\"/><circle cx=\"170\" cy=\"120\" r=\"3\"/><circle cx=\"220\" cy=\"75\" r=\"3\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"15\" y=\"79\">A</text><text x=\"72\" y=\"20\">B</text><text x=\"172\" y=\"20\">D</text>\n    <text x=\"70\" y=\"135\">C</text><text x=\"174\" y=\"135\">E</text><text x=\"228\" y=\"79\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"45\" y=\"48\">2</text><text x=\"45\" y=\"108\">3</text><text x=\"68\" y=\"78\">3</text>\n    <text x=\"122\" y=\"24\">4</text><text x=\"115\" y=\"78\">3</text><text x=\"122\" y=\"134\">3</text>\n    <text x=\"158\" y=\"78\">2</text><text x=\"198\" y=\"48\">2</text><text x=\"198\" y=\"108\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='2'>đường đi ngắn nhất từ A đến Z</span>. <span class='kw' data-k='3'>4 đỉnh được chọn đầu tiên</span> là gì?</p>",
    "options": {
      "A": "A-B-D-Z",
      "B": "A-B-C-E",
      "C": "None of the other choices is correct",
      "D": "A-B-C-D",
      "E": "A-B-E-Z"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước chọn đỉnh chưa xét có khoảng cách nhỏ nhất từ <code>A</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>A(0)</code> \\(\\to\\) <code>B(2)</code> \\(\\to\\) <code>C(3)</code> \\(\\to\\) <code>E(5)</code> (vì <code>D</code> đang có nhãn 6).</li>\n<li>Thứ tự 4 đỉnh đầu tiên: <code>A-B-C-E</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn <code>D</code> trước <code>E</code>:</strong> Cạnh <code>BD = 4</code> nên <code>D</code> có nhãn \\(2 + 4 = 6\\), lớn hơn <code>E</code> (\\(2 + 3 = 5\\))!</li>\n</ul>"
  },
  {
    "id": 528,
    "code": "[C2-FUN-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tính hàm hợp \\((f \\circ g)(1, 1)\\).",
    "cheat": "• \\(g(1, 1) = (1 - 1, 1 + 1) = (0, 2)\\)<br>• \\(f(g(1, 1)) = f(0, 2) = (0, 1)\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(f, g: \\mathbb{Z} \\times \\mathbb{Z} \\to \\mathbb{Z} \\times \\mathbb{Z}\\) be two functions defined by<br>\\(f(m, n) = (m, 1)\\) and \\(g(m, n) = (m - n, m + n)\\).<br>The value of <span class='kw' data-k='1'>\\(f \\circ g(1, 1)\\)</span> is ________________</p>",
    "viQ": "<p>Cho \\(f(m, n) = (m, 1)\\) và \\(g(m, n) = (m - n, m + n)\\). Giá trị của <span class='kw' data-k='1'>\\(f \\circ g(1, 1)\\)</span> là ________________</p>",
    "options": {
      "A": "(2, 0)",
      "B": "(0, 2)",
      "C": "(0, 1)",
      "D": "(1, 1)",
      "E": "(1, 0)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\((f \\circ g)(x) = f(g(x))\\): tính hàm trong \\(g\\) trước rồi mới đưa vào \\(f\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(g(1, 1) = (0, 2)\\).</li>\n<li>\\(f(0, 2) = (0, 1)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính ngược \\(g(f(1,1)) = (0, 2)\\) (chọn B):</strong> \\(f \\circ g\\) luôn thực hiện \\(g\\) trước, \\(f\\) sau!</li>\n</ul>"
  },
  {
    "id": 529,
    "code": "[C4-CIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Giải mã mật mã Caesar \\(f(p) = (p + 3) \\bmod 26\\).",
    "cheat": "Dịch ngược từng chữ cái đi <strong>3 vị trí</strong> (<code>E→B, R→O, Q→N, J→G</code>):<br><code>ERQJ ERQJ PXD KH</code> \\(\\to\\) <strong><code>BONG BONG MUA HE</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p><span class='kw' data-k='1'>Decode</span> the message <code>\"ERQJ ERQJ PXD KH\"</code> that was encoded using <span class='kw' data-k='2'>Caesar's cipher \\(f(p) = (p + 3) \\bmod 26\\)</span>.</p>",
    "viQ": "<p><span class='kw' data-k='1'>Giải mã</span> thông điệp <code>\"ERQJ ERQJ PXD KH\"</code> được mã hóa bằng <span class='kw' data-k='2'>mật mã Caesar \\(f(p) = (p + 3) \\bmod 26\\)</span>.</p>",
    "options": {
      "A": "XANH XANH MAU LA",
      "B": "BONG BONG MUA HE",
      "C": "XINH XINH NHO BE",
      "D": "HONG HONG TUYET TUYET",
      "E": "None of the other choices is correct"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm giải mã Caesar: \\(f^{-1}(c) = (c - 3) \\bmod 26\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>E→B, R→O, Q→N, J→G</code> \\(\\implies\\) <code>ERQJ = BONG</code>.</li>\n<li><code>PXD = MUA</code>, <code>KH = HE</code> \\(\\implies\\) <code>BONG BONG MUA HE</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 2 giây:</strong> Chỉ cần lùi chữ <code>E</code> đi 3 bước ra <code>B</code> là chọn ngay đáp án B!</li>\n</ul>"
  },
  {
    "id": 530,
    "code": "[C11-COD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Giải mã chuỗi bit theo bảng mã tiền tố.",
    "cheat": "Tách từ trái sang phải:<br><code>110</code> (p) + <code>1110</code> (t) + <code>10</code> (f) = <strong><code>ptf</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p><span class='kw' data-k='1'>Decode</span> the message <code>110111010</code> encoded by the <span class='kw' data-k='2'>scheme</span><br><code>f: 10, p: 110, t: 1110.</code></p>",
    "viQ": "<p><span class='kw' data-k='1'>Giải mã</span> thông điệp <code>110111010</code> theo <span class='kw' data-k='2'>bảng mã</span> <code>f: 10, p: 110, t: 1110</code>.</p>",
    "options": {
      "A": "ptf",
      "B": "fpt",
      "C": "tpf",
      "D": "pft",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đây là mã tiền tố nên tách duy nhất từ trái sang phải.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>110 | 1110 | 10</code> \\(\\to\\) <code>p | t | f</code> = <code>ptf</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> 3 bit đầu là <code>110</code> (chữ <code>p</code>), 4 bit tiếp theo là <code>1110</code> (chữ <code>t</code>) \\(\\implies\\) bắt đầu bằng <code>pt...</code> (chọn A)!</li>\n</ul>"
  },
  {
    "id": 531,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm đệ quy chia để trị \\(f(n) = 2f(n/4) + 3n\\).",
    "cheat": "Tính lần lượt theo lũy thừa của 4:<br>• \\(f(1) = 2\\)<br>• \\(f(4) = 2(2) + 3(4) = 16\\)<br>• \\(f(16) = 2(16) + 3(16) = 80\\)<br>• \\(f(64) = 2(80) + 3(64) = 160 + 192 = \\mathbf{352}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Suppose that <span class='kw' data-k='1'>\\(f(n) = 2f(n/4) + 3n\\)</span> and \\(f(1) = 2\\). Find <span class='kw' data-k='2'>\\(f(64)\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(f(n) = 2f(n/4) + 3n\\)</span> và \\(f(1) = 2\\). Tìm <span class='kw' data-k='2'>\\(f(64)\\)</span>.</p>",
    "options": {
      "A": "420",
      "B": "None of the other choices is correct",
      "C": "352",
      "D": "280"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính ngược từ cơ sở \\(f(1)\\) lên \\(f(4) \\to f(16) \\to f(64)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(4) = 2(2) + 12 = 16\\).</li>\n<li>\\(f(16) = 2(16) + 48 = 80\\).</li>\n<li>\\(f(64) = 2(80) + 192 = 352\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận số hạng \\(3n\\):</strong> Tại mỗi bước, \\(n\\) thay đổi (\\(4, 16, 64\\)) chứ không phải hằng số!</li>\n</ul>"
  },
  {
    "id": 532,
    "code": "[C6-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Nguyên lý bù trừ đếm số nguyên dương \\(\\le 200\\) chia hết cho 3 hoặc 5.",
    "cheat": "\\(\\lfloor 200/3 \\rfloor + \\lfloor 200/5 \\rfloor - \\lfloor 200/15 \\rfloor = 66 + 40 - 13 = \\mathbf{93}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers not exceeding 200</span> and are <span class='kw' data-k='2'>divisible by 3 or 5</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương không vượt quá 200</span> mà <span class='kw' data-k='2'>chia hết cho 3 hoặc 5</span>?</p>",
    "options": {
      "A": "80",
      "B": "106",
      "C": "90",
      "D": "None of the other choices is correct",
      "E": "93"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nguyên lý bù trừ: \\(|A \\cup B| = |A| + |B| - |A \\cap B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chia hết cho 3: \\(\\lfloor 200/3 \\rfloor = 66\\); chia hết cho 5: \\(\\lfloor 200/5 \\rfloor = 40\\); chia hết cho 15: \\(\\lfloor 200/15 \\rfloor = 13\\).</li>\n<li>Tổng = \\(66 + 40 - 13 = 93\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trừ phần giao (chọn 106 ở B):</strong> Phải trừ đi các bội của 15 đã bị đếm hai lần!</li>\n</ul>"
  },
  {
    "id": 533,
    "code": "[C11-SPT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Số cạnh cần bỏ đi từ đồ thị siêu lập phương \\(Q_3\\) để tạo cây khung.",
    "cheat": "\\(Q_3\\) có \\(2^3 = 8\\) đỉnh và \\(3 \\cdot 2^{2} = 12\\) cạnh.<br>Cây khung trên 8 đỉnh có \\(8 - 1 = 7\\) cạnh.<br>Số cạnh cần bỏ = \\(12 - 7 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>edges must be removed</span> from the graph <span class='kw' data-k='2'>\\(Q_3\\)</span> to produce a <span class='kw' data-k='3'>spanning tree</span>?<br>(See picture)</p>",
    "viQ": "<p>Phải <span class='kw' data-k='1'>bỏ đi bao nhiêu cạnh</span> từ đồ thị <span class='kw' data-k='2'>\\(Q_3\\)</span> để thu được một <span class='kw' data-k='3'>cây khung</span>?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6",
      "E": "7",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(Q_n\\) có \\(2^n\\) đỉnh và \\(n \\cdot 2^{n-1}\\) cạnh; cây khung có \\(2^n - 1\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|V(Q_3)| = 8,\\; |E(Q_3)| = 12\\).</li>\n<li>Số cạnh cần bỏ = \\(12 - (8 - 1) = 5\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ \\(Q_3\\) là hình lập phương:</strong> 8 đỉnh, 12 cạnh, bỏ 5 cạnh còn 7 cạnh tạo cây!</li>\n</ul>"
  },
  {
    "id": 534,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Giải phương trình tìm \\(f(3)\\) từ hệ thức đệ quy.",
    "cheat": "Thay \\(n = 9\\) vào công thức:<br>\\(f(9) = 7 - \\frac{9^2}{9} f(3) \\iff 25 = 7 - 9 f(3) \\iff 9 f(3) = -18 \\implies f(3) = \\mathbf{-2}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(f(3)\\)</span> if \\(f(9) = 25\\) and<br><span class='kw' data-k='2'>\\(f(n) = 7 - \\frac{n^2}{9} f\\left(\\frac{n}{3}\\right)\\)</span></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(f(3)\\)</span> nếu \\(f(9) = 25\\) và <span class='kw' data-k='2'>\\(f(n) = 7 - \\frac{n^2}{9} f(n/3)\\)</span>.</p>",
    "options": {
      "A": "-1",
      "B": "1",
      "C": "-2",
      "D": "2",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay trực tiếp \\(n = 9\\) để liên hệ \\(f(9)\\) với \\(f(3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(25 = 7 - 9 f(3) \\implies -9 f(3) = 18 \\implies f(3) = -2\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận dấu âm:</strong> \\(7 - 25 = -18\\), chia cho \\(-9\\) ra \\(-2\\), không phải \\(2\\)!</li>\n</ul>"
  },
  {
    "id": 535,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Định nghĩa suy luận hợp lệ (<em>Valid Argument</em>).",
    "cheat": "Một suy luận là <strong>hợp lệ</strong> khi và chỉ khi <em>nếu tất cả các tiền đề đều đúng thì kết luận bắt buộc phải đúng</em> (<code>The conclusion must be true if the premises are true.</code>) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>An <span class='kw' data-k='1'>argument is valid</span> if and only if _______________</p>",
    "viQ": "<p>Một <span class='kw' data-k='1'>suy luận là hợp lệ</span> khi và chỉ khi _______________</p>",
    "options": {
      "A": "The premises are true and the conclusion is true.",
      "B": "The conclusion must be true if the premises are true.",
      "C": "The premises are true.",
      "D": "The conclusion is true."
    },
    "viOptions": {
      "A": "Các tiền đề đúng và kết luận đúng.",
      "B": "Kết luận bắt buộc phải đúng nếu các tiền đề đúng.",
      "C": "Các tiền đề đúng.",
      "D": "Kết luận đúng."
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính hợp lệ của suy luận là tính chất <em>hằng đúng</em> của phép kéo theo \\((p_1 \\land p_2 \\land \\dots \\land p_n) \\to q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Không bao giờ xảy ra trường hợp mọi tiền đề đều đúng mà kết luận lại sai — tức là nếu tiền đề đúng thì kết luận <strong>phải</strong> đúng. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn A:</strong> A nói về một trường hợp cụ thể, còn B có chữ <em>must be true if...</em> thể hiện tính tất yếu!</li>\n</ul>"
  },
  {
    "id": 536,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm số nguyên âm đồng dư với 5 theo modulo 17.",
    "cheat": "Nhẩm nhanh: \\(-85 = -5 \\times 17 \\equiv 0 \\pmod{17}\\).<br>Cộng thêm 5: \\(-85 + 5 = \\mathbf{-80} \\equiv 5 \\pmod{17}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which number is <span class='kw' data-k='1'>congruent to 5 modulo 17</span>?</p>",
    "viQ": "<p>Số nào <span class='kw' data-k='1'>đồng dư với 5 theo modulo 17</span>?</p>",
    "options": {
      "A": "-90",
      "B": "-80",
      "C": "-85",
      "D": "-95",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(a \\equiv 5 \\pmod{17} \\iff 17 \\mid (a - 5)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(-80\\): \\(-80 - 5 = -85 = -5 \\times 17\\) (chia hết cho 17). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dấu trừ của số âm (chọn -90):</strong> \\(-85 - 5 = -90\\) là đồng dư với <strong>\\(-5\\)</strong> (tức 12 mod 17), còn đồng dư với <code>+5</code> phải <strong>cộng</strong> 5: \\(-85 + 5 = -80\\)!</li>\n</ul>"
  },
  {
    "id": 537,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh trong thuật toán tìm/chèn BST của Rosen.",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[pear]</strong> lên trục ngang rồi quét từng từ:<br>1. <code>banana</code> (b &lt; p) → Tường Trái = <code>banana</code> (1 nút kẹp)<br>2. <code>peach</code> (pe-a &lt; pe-a-r) → kéo Tường Trái = <code>peach</code> (2 nút kẹp)<br>3. <code>apple</code> (&lt; peach) → ngoài khung → Bỏ<br>4. <code>pear</code> → khớp mốc! (nút thứ 3)<br><em>(Lưu ý riêng câu Rosen \"used to locate or add\": mỗi nút kẹp tường tốn <strong>2 phép</strong>, nút khớp cuối tốn <strong>1 phép</strong> \\(\\implies 2 + 2 + 1 = \\mathbf{5}\\))</em> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>comparisons</span> are used to <span class='kw' data-k='2'>locate or add</span> the word <code>\"pear\"</code> in the <span class='kw' data-k='3'>binary search tree</span> for the list<br><code>banana, peach, apple, pear, coconut, mango, papaya</code></p>",
    "viQ": "<p>Cần bao nhiêu <span class='kw' data-k='1'>phép so sánh</span> để <span class='kw' data-k='2'>tìm hoặc thêm</span> từ <code>\"pear\"</code> trong <span class='kw' data-k='3'>cây tìm kiếm nhị phân (BST)</span> của danh sách trên?</p>",
    "options": {
      "A": "4",
      "B": "2",
      "C": "None of the other choices is correct",
      "D": "3",
      "E": "5"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>pear</code>, Phải nếu &gt; <code>pear</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>pear</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>pear</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>pear</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>pear</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n<li class=\"sub-li\"><em>(Riêng câu chuẩn Rosen \"used to locate or add\": mỗi nút lập/kéo tường trung gian tính 2 phép <code>!=</code> và <code>&lt;</code>, nút khớp cuối tính 1 phép).</em></li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>pear</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>banana</code></td><td>Nhỏ hơn (<code>B &lt; P</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|banana| &lt; [pear] &lt; ...</code></td><td><strong>2</strong></td></tr>\n<tr><td>2</td><td><code>peach</code></td><td>Nhỏ hơn (<code>C &lt; R</code>)</td><td>So tường Trái <code>banana</code>: <code>peach &gt; banana</code> (<code>P &gt; B</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|peach| &lt; [pear] &lt; ...</code></td><td><strong>4</strong></td></tr>\n<tr><td>3</td><td><code>apple</code></td><td>Nhỏ hơn (<code>A &lt; P</code>)</td><td>So tường Trái <code>peach</code>: <code>apple &lt; peach</code> (<code>A &lt; P</code>)</td><td>Nằm ngoài → Bỏ</td><td><code>|peach| &lt; [pear] &lt; ...</code></td><td><strong>4</strong></td></tr>\n<tr><td>4</td><td><code>pear</code></td><td><strong>Trùng khớp</strong> (<code>pear == pear</code>)</td><td>Nằm trong khung <code>|peach| &lt; [pear] &lt; ...</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|peach| &lt; [pear] &lt; ...</code></td><td><strong>2+2+1=5</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">apple   banana    coconut   mango     papaya    |peach|     [pear]\nBỏ      Trái(1)   ChưaXét   ChưaXét   ChưaXét   T.Trái(2)   MỐC(3)</pre>\n<p><strong>Chốt đáp án:</strong> Đi qua <strong>3</strong> nút trên đường kẹp (<code>banana, peach, pear</code>). Theo chuẩn Rosen (mỗi nút kẹp 2 phép + nút đích 1 phép): \\(2 + 2 + 1 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn E. 5</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt với Câu 522:</strong> Khi đề dùng đúng cụm <em>\"used to locate or add\"</em> từ bài tập Rosen 11.2, đáp án chuẩn đếm 2 phép/nút trung gian + 1 phép ở nút đích (5 phép), còn nếu chỉ đếm số nút đi qua là 3.</li>\n</ul>"
  },
  {
    "id": 538,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch biểu thức lượng từ \\(\\forall x(N(x) \\to \\exists y(x \\ne y \\land C(x,y)))\\) sang câu tự nhiên.",
    "cheat": "• \\(\\forall x(N(x) \\to \\dots)\\): <em>Mọi sinh viên có kết nối Internet...</em><br>• \\(\\exists y(x \\ne y \\land C(x, y))\\): <em>...đều đã chat với ít nhất một sinh viên khác trong lớp.</em><br>Khớp <strong>A</strong>!",
    "q": "<p>Let \\(N(x)\\) be the statement \"\\(x\\) has an Internet connection\" and \\(C(x, y)\\) be the statement \"\\(x\\) and \\(y\\) have chatted over the Internet\", where the domain for the variables \\(x\\) and \\(y\\) consists of all students in your class.</p><p><span class='kw' data-k='1'>Translate</span> the <span class='kw' data-k='2'>logical expression</span> into a sentence<br>\\(\\forall x(N(x) \\to \\exists y(x \\ne y \\land C(x, y)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> <span class='kw' data-k='2'>biểu thức logic</span> \\(\\forall x(N(x) \\to \\exists y(x \\ne y \\land C(x, y)))\\) sang câu tiếng Anh tương ứng.</p>",
    "options": {
      "A": "Everyone in your class with an Internet connection has chatted over the Internet with at least one other student in your class.",
      "B": "None of the other choices is correct",
      "C": "Everyone in your class with an Internet connection has chatted over the Internet with every student in your class.",
      "D": "Someone in your class with an Internet connection has chatted over the Internet with at least one other student in your class."
    },
    "viOptions": {
      "A": "Mọi sinh viên trong lớp có kết nối Internet đều đã chat qua mạng với ít nhất một sinh viên khác trong lớp.",
      "B": "Không có lựa chọn nào đúng",
      "C": "Mọi sinh viên có kết nối Internet đều đã chat với mọi sinh viên trong lớp.",
      "D": "Có một sinh viên có kết nối Internet đã chat với ít nhất một sinh viên khác."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x\\) ứng với <em>Everyone</em>; \\(\\exists y(x \\ne y \\land \\dots)\\) ứng với <em>at least one other student</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đọc tuần tự từ trái sang phải: với mọi \\(x\\), nếu \\(x\\) có Internet thì tồn tại \\(y \\ne x\\) sao cho \\(x\\) và \\(y\\) đã chat với nhau. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo soi lượng từ:</strong> \\(\\forall x \\dots \\exists y\\) luôn tương ứng với cặp từ <code>Everyone ... at least one other ...</code>!</li>\n</ul>"
  },
  {
    "id": 539,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xét tính chất Euler của đơn đồ thị từ dãy bậc <code>[2, 2, 3, 1, 0]</code>.",
    "cheat": "Dãy bậc <code>[2, 2, 3, 1, 0]</code>:<br>• Đỉnh bậc 0 là đỉnh cô lập (không có cạnh nào nên không ảnh hưởng đường đi qua mọi cạnh!).<br>• 4 đỉnh còn lại <code>[3, 2, 2, 1]</code> liên thông và có đúng <strong>2 đỉnh bậc lẻ</strong> (<code>3</code> và <code>1</code>) \\(\\implies\\) <strong>có đường đi Euler, không có chu trình Euler</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(G\\) be a simple graph with <span class='kw' data-k='1'>degree sequence <code>[2, 2, 3, 1, 0]</code></span>. Which of the following is <span class='kw' data-k='2'>TRUE</span>?</p>",
    "viQ": "<p>Cho đơn đồ thị \\(G\\) có <span class='kw' data-k='1'>dãy bậc <code>[2, 2, 3, 1, 0]</code></span>. Phát biểu nào sau đây <span class='kw' data-k='2'>ĐÚNG</span>?</p>",
    "options": {
      "A": "G has an Euler circuit",
      "B": "G has an Euler path, but no Euler circuits",
      "C": "G has no Euler paths",
      "D": "None of the other choices"
    },
    "viOptions": {
      "A": "G có chu trình Euler",
      "B": "G có đường đi Euler nhưng không có chu trình Euler",
      "C": "G không có đường đi Euler",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đường đi Euler là đường đi qua <strong>tất cả các cạnh</strong> của đồ thị; đỉnh cô lập bậc 0 không có cạnh nào nên đồ thị vẫn có đường đi Euler nếu thành phần chứa cạnh liên thông và có 0 hoặc 2 đỉnh bậc lẻ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>4 đỉnh bậc <code>2, 2, 3, 1</code> tạo thành 1 thành phần liên thông (tam giác + 1 cạnh treo) có đúng 2 đỉnh bậc lẻ.</li>\n<li>Vậy \\(G\\) có đường đi Euler nhưng không có chu trình Euler. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy số <code>0</code> tưởng không liên thông nên chọn C:</strong> Điều kiện Euler chỉ yêu cầu các <em>cạnh</em> nằm trong cùng một thành phần liên thông (đỉnh bậc 0 được phép bỏ qua)!</li>\n</ul>"
  },
  {
    "id": 540,
    "code": "[C10-DEG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra dãy bậc hợp lệ của đơn đồ thị.",
    "cheat": "Soi tổng bậc (phải chẵn) và bậc tối đa (\\(\\le n - 1\\)):<br>• A <code>0,2,2,2,3</code>: tổng = 9 (lẻ \\(\\to\\) Loại)<br>• B <code>1,2,3,3</code>: tổng = 9 (lẻ \\(\\to\\) Loại)<br>• C <code>2,2,3,3,3,4</code>: tổng = 17 (lẻ \\(\\to\\) Loại)<br>• D <code>1,1,2,4</code>: tổng = 8 chẵn, NHƯNG có 4 đỉnh nên bậc tối đa là 3 &lt; 4 (Loại!)<br>\\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Which of the following is the <span class='kw' data-k='1'>sequence of degrees</span> of a <span class='kw' data-k='2'>simple graph</span>?</p>",
    "viQ": "<p>Dãy nào sau đây là <span class='kw' data-k='1'>dãy bậc</span> của một <span class='kw' data-k='2'>đơn đồ thị</span>?</p>",
    "options": {
      "A": "0, 2, 2, 2, 3",
      "B": "1, 2, 3, 3",
      "C": "2, 2, 3, 3, 3, 4",
      "D": "1, 1, 2, 4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Điều kiện cần của dãy bậc đơn đồ thị \\(n\\) đỉnh: tổng các bậc phải chẵn và mọi bậc phải \\(\\le n - 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A (9), B (9), C (17) đều có tổng bậc lẻ nên loại.</li>\n<li>D có \\(n = 4\\) đỉnh nhưng chứa bậc 4 (\\(> n - 1 = 3\\)) nên không thể là đơn đồ thị. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn D vì thấy tổng bậc chẵn:</strong> Luôn kiểm tra cả điều kiện \\(\\max(\\deg) \\le n - 1\\)!</li>\n</ul>"
  },
  {
    "id": 541,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi ngắn nhất từ `B` đến `G`.",
    "cheat": "Tính khoảng cách ngắn nhất từ <code>B</code>:<br>• <code>B → D → G</code>: \\(7 + 8 = \\mathbf{15}\\)<br>• <code>B → E → F → G</code>: \\(5 + 3 + 7 = \\mathbf{15}\\)<br>Các đường khác đều \\(\\ge 17\\). Có đúng <strong><code>2</code></strong> đường đi ngắn nhất \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>shortest paths</span> are there <span class='kw' data-k='2'>from B to G</span>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"280\" height=\"145\" viewBox=\"0 0 280 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"28\" y1=\"68\" x2=\"112\" y2=\"34\"/><line x1=\"28\" y1=\"68\" x2=\"108\" y2=\"118\"/>\n    <line x1=\"112\" y1=\"34\" x2=\"108\" y2=\"118\"/><line x1=\"112\" y1=\"34\" x2=\"190\" y2=\"46\"/>\n    <line x1=\"112\" y1=\"34\" x2=\"184\" y2=\"106\"/><line x1=\"108\" y1=\"118\" x2=\"190\" y2=\"46\"/>\n    <line x1=\"108\" y1=\"118\" x2=\"184\" y2=\"106\"/><line x1=\"190\" y1=\"46\" x2=\"184\" y2=\"106\"/>\n    <line x1=\"190\" y1=\"46\" x2=\"248\" y2=\"80\"/><line x1=\"184\" y1=\"106\" x2=\"248\" y2=\"80\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"16\" y=\"72\">A</text><text x=\"108\" y=\"24\">B</text><text x=\"102\" y=\"136\">C</text>\n    <text x=\"192\" y=\"38\">D</text><text x=\"158\" y=\"76\">E</text><text x=\"180\" y=\"125\">F</text>\n    <text x=\"254\" y=\"84\">G</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" fill=\"#0f172a\">\n    <text x=\"64\" y=\"46\">8</text><text x=\"58\" y=\"102\">8</text><text x=\"115\" y=\"76\">6</text>\n    <text x=\"148\" y=\"34\">7</text><text x=\"140\" y=\"64\">5</text><text x=\"162\" y=\"56\">4</text>\n    <text x=\"136\" y=\"96\">6</text><text x=\"166\" y=\"94\">3</text><text x=\"142\" y=\"126\">5</text>\n    <text x=\"192\" y=\"80\">6</text><text x=\"224\" y=\"58\">8</text><text x=\"222\" y=\"106\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đường đi ngắn nhất</span> <span class='kw' data-k='2'>từ B đến G</span>?</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính độ dài ngắn nhất tới từng đỉnh trung gian rồi đếm số đường đạt đúng độ dài nhỏ nhất tới <code>G</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>B → D → G</code> có độ dài \\(7 + 8 = 15\\).</li>\n<li><code>B → E → F → G</code> có độ dài \\(5 + 3 + 7 = 15\\).</li>\n<li>Không có đường nào ngắn hơn 15, vậy có 2 đường đi ngắn nhất. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý:</strong> Hai đường ngắn nhất này có số cạnh khác nhau (2 cạnh và 3 cạnh) nhưng tổng trọng số đều bằng 15!</li>\n</ul>"
  },
  {
    "id": 542,
    "code": "[C1-LOG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Rút gọn biểu thức mệnh đề \\(\\neg(p \\lor \\neg(p \\land q))\\).",
    "cheat": "Áp dụng De Morgan:<br>\\(\\neg(p \\lor \\neg(p \\land q)) \\equiv \\neg p \\land (p \\land q) \\equiv (\\neg p \\land p) \\land q \\equiv F \\land q \\equiv \\mathbf{F}\\) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p><span class='kw' data-k='1'>Simplify</span> the proposition<br><span class='kw' data-k='2'>\\(\\neg(p \\lor \\neg(p \\land q))\\)</span></p><p>(i) \\(T\\)<br>(ii) \\(F\\)<br>(iii) \\(p\\)<br>(iv) \\(p \\lor q\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Rút gọn</span> mệnh đề <span class='kw' data-k='2'>\\(\\neg(p \\lor \\neg(p \\land q))\\)</span>.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng luật De Morgan: \\(\\neg(A \\lor B) \\equiv \\neg A \\land \\neg B\\) và tính kết hợp của phép \\(\\land\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg(p \\lor \\neg(p \\land q)) \\equiv \\neg p \\land (p \\land q) \\equiv (\\neg p \\land p) \\land q \\equiv F \\land q \\equiv F\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử 1 giây:</strong> Thử \\(p = T \\implies T \\lor \\dots = T \\implies \\neg T = F\\); thử \\(p = F \\implies p \\land q = F \\implies \\neg F = T \\implies \\neg T = F\\). Luôn ra <code>F</code>!</li>\n</ul>"
  },
  {
    "id": 543,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm độ dài đường đi ngắn nhất từ `a` đến `z`.",
    "cheat": "Đi theo các cạnh nhỏ nhất:<br><code>a → b (3) → c (2) → d (1) → e (2) → z (5)</code><br>Tổng = \\(3 + 2 + 1 + 2 + 5 = \\mathbf{13}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>length of the shortest path</span> <span class='kw' data-k='2'>from a to z</span>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"145\" viewBox=\"0 0 260 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"30\" y1=\"72\" x2=\"78\" y2=\"34\"/><line x1=\"30\" y1=\"72\" x2=\"78\" y2=\"110\"/>\n    <line x1=\"78\" y1=\"34\" x2=\"78\" y2=\"110\"/><line x1=\"78\" y1=\"34\" x2=\"160\" y2=\"34\"/>\n    <line x1=\"78\" y1=\"110\" x2=\"160\" y2=\"34\"/><line x1=\"78\" y1=\"110\" x2=\"160\" y2=\"110\"/>\n    <line x1=\"160\" y1=\"34\" x2=\"160\" y2=\"110\"/><line x1=\"160\" y1=\"34\" x2=\"215\" y2=\"72\"/>\n    <line x1=\"160\" y1=\"110\" x2=\"215\" y2=\"72\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"30\" cy=\"72\" r=\"3\"/><circle cx=\"78\" cy=\"34\" r=\"3\"/><circle cx=\"160\" cy=\"34\" r=\"3\"/>\n    <circle cx=\"78\" cy=\"110\" r=\"3\"/><circle cx=\"160\" cy=\"110\" r=\"3\"/><circle cx=\"215\" cy=\"72\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"16\" y=\"76\">a</text><text x=\"74\" y=\"24\">b</text><text x=\"156\" y=\"24\">d</text>\n    <text x=\"74\" y=\"130\">c</text><text x=\"156\" y=\"130\">e</text><text x=\"224\" y=\"76\">z</text>\n  </g>\n  <g font-family=\"serif\" font-size=\"13\" fill=\"#0f172a\">\n    <text x=\"46\" y=\"46\">3</text><text x=\"46\" y=\"108\">7</text><text x=\"66\" y=\"77\">2</text>\n    <text x=\"116\" y=\"26\">6</text><text x=\"110\" y=\"68\">1</text><text x=\"116\" y=\"125\">6</text>\n    <text x=\"166\" y=\"77\">2</text><text x=\"192\" y=\"48\">8</text><text x=\"192\" y=\"106\">5</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>độ dài đường đi ngắn nhất</span> <span class='kw' data-k='2'>từ a đến z</span>.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "9",
      "C": "8",
      "D": "13",
      "E": "11"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chạy Dijkstra từ <code>a</code> tới <code>z</code> để tìm tổng trọng số nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>a(0) → b(3) → c(5) → d(6) → e(8) → z(13)</code>.</li>\n<li>Độ dài ngắn nhất là \\(13\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý:</strong> Tuy đường đi qua tất cả 6 đỉnh nhưng tổng trọng số (13) vẫn nhỏ hơn đi thẳng <code>d → z</code> (6 + 8 = 14)!</li>\n</ul>"
  },
  {
    "id": 544,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu bằng số chu trình đơn độ dài 3 (tam giác).",
    "cheat": "Cả hai đồ thị đều có 8 đỉnh, 16 cạnh, mọi đỉnh đều bậc 4 (nên loại B, C).<br>• Hình trên (\\(C_8^2\\)): mỗi đỉnh nằm trong 3 tam giác \\(\\implies\\) có <strong>8 tam giác</strong>.<br>• Hình dưới: mỗi đỉnh góc chỉ nằm trong 1 tam giác \\(\\implies\\) có <strong>4 tam giác</strong>.<br>Số chu trình độ dài 3 khác nhau \\(\\implies\\) <strong>KHÔNG đẳng cấu</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Are these two graphs <span class='kw' data-k='1'>isomorphic</span>? If not, what is the <span class='kw' data-k='2'>reason</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"136\" height=\"136\" viewBox=\"0 0 136 136\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#0f172a\" stroke-width=\"1.3\" fill=\"none\">\n    <polygon points=\"48,14 88,14 118,44 118,84 88,114 48,114 18,84 18,44\"/>\n    <polygon points=\"48,14 118,44 88,114 18,84\"/>\n    <polygon points=\"88,14 118,84 48,114 18,44\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"48\" cy=\"14\" r=\"2.6\"/><circle cx=\"88\" cy=\"14\" r=\"2.6\"/>\n    <circle cx=\"118\" cy=\"44\" r=\"2.6\"/><circle cx=\"118\" cy=\"84\" r=\"2.6\"/>\n    <circle cx=\"88\" cy=\"114\" r=\"2.6\"/><circle cx=\"48\" cy=\"114\" r=\"2.6\"/>\n    <circle cx=\"18\" cy=\"84\" r=\"2.6\"/><circle cx=\"18\" cy=\"44\" r=\"2.6\"/>\n  </g>\n</svg>\n<svg width=\"136\" height=\"136\" viewBox=\"0 0 136 136\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#0f172a\" stroke-width=\"1.3\" fill=\"none\">\n    <polygon points=\"48,14 88,14 118,44 118,84 88,114 48,114 18,84 18,44\"/>\n    <line x1=\"48\" y1=\"14\" x2=\"48\" y2=\"114\"/><line x1=\"88\" y1=\"14\" x2=\"88\" y2=\"114\"/>\n    <line x1=\"18\" y1=\"44\" x2=\"118\" y2=\"44\"/><line x1=\"18\" y1=\"84\" x2=\"118\" y2=\"84\"/>\n    <line x1=\"18\" y1=\"44\" x2=\"88\" y2=\"14\"/><line x1=\"118\" y1=\"44\" x2=\"48\" y2=\"114\"/>\n    <line x1=\"18\" y1=\"84\" x2=\"88\" y2=\"114\"/><line x1=\"48\" y1=\"14\" x2=\"118\" y2=\"84\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"48\" cy=\"14\" r=\"2.6\"/><circle cx=\"88\" cy=\"14\" r=\"2.6\"/>\n    <circle cx=\"118\" cy=\"44\" r=\"2.6\"/><circle cx=\"118\" cy=\"84\" r=\"2.6\"/>\n    <circle cx=\"88\" cy=\"114\" r=\"2.6\"/><circle cx=\"48\" cy=\"114\" r=\"2.6\"/>\n    <circle cx=\"18\" cy=\"84\" r=\"2.6\"/><circle cx=\"18\" cy=\"44\" r=\"2.6\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai đồ thị trên có <span class='kw' data-k='1'>đẳng cấu</span> không? Nếu không, <span class='kw' data-k='2'>lý do</span> là gì?</p>",
    "options": {
      "A": "No, they are not isomorphic because they do not have the same number of simple circuits of length 3",
      "B": "No, they are not isomorphic because they do not have the same number of edges",
      "C": "No, they are not isomorphic because they do not have the same number of vertices of degree 4",
      "D": "Yes, they are isomorphic",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Không, chúng không đẳng cấu vì không có cùng số chu trình đơn độ dài 3",
      "B": "Không, vì không có cùng số cạnh",
      "C": "Không, vì không có cùng số đỉnh bậc 4",
      "D": "Có, chúng đẳng cấu",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số chu trình đơn độ dài \\(k\\) (đặc biệt là tam giác \\(k = 3\\)) là một bất biến đẳng cấu quan trọng khi hai đồ thị có cùng bậc đều.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cả hai đều là đồ thị 4-đều (8 đỉnh, 16 cạnh), nên loại B và C.</li>\n<li>Đồ thị trên có 8 tam giác, đồ thị dưới chỉ có 4 tam giác \\(\\implies\\) không đẳng cấu. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đếm tam giác nhanh:</strong> Thấy cả 8 đỉnh đều bậc 4 mà chưa biết đẳng cấu hay không, hãy soi ngay số tam giác ở 1 đỉnh bất kỳ!</li>\n</ul>"
  },
  {
    "id": 545,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Thuật toán Dijkstra tìm 3 đỉnh được chọn đầu tiên từ `a` đến `f`.",
    "cheat": "Chạy Dijkstra từ <code>a</code>:<br>1. Chọn <strong><code>a</code></strong> (0) \\(\\to\\) cập nhật <code>d: 2, b: 4, c: 10</code>.<br>2. Nhỏ nhất là <strong><code>d</code></strong> (2) \\(\\to\\) cập nhật <code>g: 2+3 = 5, e: 2+7 = 9, b: min(4, 2+8) = 4</code>.<br>3. Nhỏ nhất là <strong><code>b</code></strong> (4 &lt; g: 5).<br>3 đỉnh đầu tiên: <strong><code>a, d, b</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Apply the <span class='kw' data-k='1'>Dijkstra algorithm</span> to find the <span class='kw' data-k='2'>shortest path from a to f</span>. What are the <span class='kw' data-k='3'>first 3 vertices chosen</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"140\" viewBox=\"0 0 260 140\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <line x1=\"76\" y1=\"30\" x2=\"146\" y2=\"30\"/><line x1=\"146\" y1=\"30\" x2=\"210\" y2=\"32\"/>\n    <line x1=\"76\" y1=\"30\" x2=\"28\" y2=\"74\"/><line x1=\"76\" y1=\"30\" x2=\"76\" y2=\"114\"/>\n    <line x1=\"28\" y1=\"74\" x2=\"146\" y2=\"30\"/><line x1=\"28\" y1=\"74\" x2=\"76\" y2=\"114\"/>\n    <line x1=\"76\" y1=\"114\" x2=\"152\" y2=\"114\"/><line x1=\"146\" y1=\"30\" x2=\"122\" y2=\"74\"/>\n    <line x1=\"210\" y1=\"32\" x2=\"122\" y2=\"74\"/><line x1=\"122\" y1=\"74\" x2=\"152\" y2=\"114\"/>\n    <line x1=\"210\" y1=\"32\" x2=\"152\" y2=\"114\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\">\n    <circle cx=\"76\" cy=\"30\" r=\"2.8\"/><circle cx=\"146\" cy=\"30\" r=\"2.8\"/><circle cx=\"210\" cy=\"32\" r=\"2.8\"/>\n    <circle cx=\"28\" cy=\"74\" r=\"2.8\"/><circle cx=\"76\" cy=\"114\" r=\"2.8\"/><circle cx=\"122\" cy=\"74\" r=\"2.8\"/>\n    <circle cx=\"152\" cy=\"114\" r=\"2.8\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" fill=\"#0f172a\">\n    <text x=\"64\" y=\"24\">a</text><text x=\"142\" y=\"20\">d</text><text x=\"218\" y=\"28\">g</text>\n    <text x=\"14\" y=\"80\">b</text><text x=\"64\" y=\"128\">c</text><text x=\"108\" y=\"80\">e</text>\n    <text x=\"152\" y=\"132\">f</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" fill=\"#0f172a\">\n    <text x=\"108\" y=\"24\">2</text><text x=\"176\" y=\"24\">3</text><text x=\"42\" y=\"48\">4</text>\n    <text x=\"80\" y=\"82\">10</text><text x=\"86\" y=\"54\">8</text><text x=\"44\" y=\"102\">5</text>\n    <text x=\"112\" y=\"128\">6</text><text x=\"128\" y=\"56\">7</text><text x=\"166\" y=\"62\">2</text>\n    <text x=\"142\" y=\"96\">2</text><text x=\"184\" y=\"82\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Áp dụng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm <span class='kw' data-k='2'>đường đi ngắn nhất từ a đến f</span>. <span class='kw' data-k='3'>3 đỉnh được chọn đầu tiên</span> là gì?</p>",
    "options": {
      "A": "a, d, b",
      "B": "a, b, c",
      "C": "a, b, d",
      "D": "None of the other choices is correct",
      "E": "a, d, g"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở mỗi bước Dijkstra, chọn đỉnh chưa xét có nhãn nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>a(0)</code> \\(\\to\\) <code>d(2)</code> \\(\\to\\) <code>b(4)</code> (vì <code>g</code> có nhãn \\(2 + 3 = 5 > 4\\)).</li>\n<li>3 đỉnh đầu tiên: <code>a, d, b</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn <code>g</code> trước <code>b</code> (chọn E):</strong> Nhãn của <code>b</code> là 4 (từ <code>a-b</code>), nhỏ hơn nhãn của <code>g</code> là 5 (từ <code>a-d-g</code>)!</li>\n</ul>"
  },
  {
    "id": 546,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm ước chung lớn nhất \\(\\gcd(851, 931)\\).",
    "cheat": "Hiệu hai số: \\(931 - 851 = 80 = 2^4 \\times 5\\). Số 851 không chia hết cho 2 và 5 \\(\\implies \\gcd(851, 931) = \\mathbf{1}\\)!<br>Không có số <code>1</code> trong A–D \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(\\gcd(851, 931)\\)</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(\\gcd(851, 931)\\)</span>.</p>",
    "options": {
      "A": "7",
      "B": "19",
      "C": "23",
      "D": "37",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Euclid: \\(\\gcd(a, b) = \\gcd(a, b - a)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(851, 931) = \\gcd(851, 80) = 1\\) (vì \\(80 = 2^4 \\cdot 5\\) mà 851 lẻ và không tận cùng 0, 5). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo trừ nhanh:</strong> Thay vì chia 931 cho 851 rồi chia dài dòng, chỉ cần lấy hiệu \\(931 - 851 = 80\\) là thấy ngay hai số nguyên tố cùng nhau!</li>\n</ul>"
  },
  {
    "id": 547,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm số đồng dư với \\(-124 \\pmod{19}\\).",
    "cheat": "Nhẩm bội của 19 gần 124: \\(19 \\times 7 = 133\\).<br>\\(-124 + 133 = \\mathbf{9} \\pmod{19}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which of the following numbers are <span class='kw' data-k='1'>congruent to \\(-124 \\pmod{19}\\)</span>?</p>",
    "viQ": "<p>Số nào sau đây <span class='kw' data-k='1'>đồng dư với \\(-124 \\pmod{19}\\)</span>?</p>",
    "options": {
      "A": "8",
      "B": "9",
      "C": "10",
      "D": "11",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cộng thêm bội số của 19 lớn hơn 124 để đưa về số dư dương trong \\([0, 18]\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(-124 + 7 \\times 19 = -124 + 133 = 9\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy dư dương rồi quên đổi dấu:</strong> \\(124 = 6 \\times 19 + 10\\), nên \\(-124 \\equiv -10 \\equiv 19 - 10 = \\mathbf{9} \\pmod{19}\\)!</li>\n</ul>"
  },
  {
    "id": 548,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị đệ quy \\(f(3125)\\) theo bước chia 25.",
    "cheat": "Nhận xét \\(3125 = 5 \\times 25^2\\):<br>• \\(f(5) = 1\\)<br>• \\(f(125) = f(5) + 125/5 = 1 + 25 = 26\\)<br>• \\(f(3125) = f(125) + 3125/5 = 26 + 625 = \\mathbf{651}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Suppose that<br><span class='kw' data-k='1'>\\(f(n) = f(n/25) + n/5\\)</span><br>when \\(n\\) is a positive integer, and \\(f(5) = 1\\).<br>Find <span class='kw' data-k='2'>\\(f(3125)\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(f(n) = f(n/25) + n/5\\)</span> và \\(f(5) = 1\\). Tìm <span class='kw' data-k='2'>\\(f(3125)\\)</span>.</p>",
    "options": {
      "A": "609",
      "B": "600",
      "C": "800",
      "D": "690",
      "E": "651",
      "F": "None of the choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đi từ cơ sở \\(f(5) = 1\\) nhân 25 mỗi bước: \\(5 \\to 125 \\to 3125\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(125) = f(5) + 25 = 26\\).</li>\n<li>\\(f(3125) = f(125) + 625 = 651\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn đuôi:</strong> \\(1 + 25 + 625 = 651\\)!</li>\n</ul>"
  },
  {
    "id": 549,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tìm hàm song ánh (<em>Bijection</em>) từ \\(\\mathbb{R} \\to \\mathbb{R}\\).",
    "cheat": "• (i) \\(\\lceil x/2 \\rceil\\): chỉ ra số nguyên (không toàn ánh/đơn ánh)<br>• (ii) \\(-2x^2 + 4\\): parabol (không đơn ánh/toàn ánh)<br>• <strong>(iii) \\(f(x) = -\\frac{3}{2}x + 5\\)</strong>: hàm bậc nhất hệ số góc khác 0 trên \\(\\mathbb{R} \\to \\mathbb{R}\\) \\(\\implies\\) <strong>song ánh</strong>!<br><strong>Chọn A</strong>!",
    "q": "<p>Which of the following functions <span class='kw' data-k='1'>\\(f: \\mathbb{R} \\to \\mathbb{R}\\)</span> is a <span class='kw' data-k='2'>bijection</span>?</p><p>(i) \\(f(x) = \\lceil \\frac{x}{2} \\rceil\\)<br>(ii) \\(f(x) = -2x^2 + 4\\)<br>(iii) \\(f(x) = -\\frac{3}{2}x + 5\\)</p>",
    "viQ": "<p>Hàm số <span class='kw' data-k='1'>\\(f: \\mathbb{R} \\to \\mathbb{R}\\)</span> nào sau đây là một <span class='kw' data-k='2'>song ánh</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(ii)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi hàm tuyến tính \\(f(x) = ax + b\\) (\\(a \\ne 0\\)) từ \\(\\mathbb{R} \\to \\mathbb{R}\\) đều có hàm ngược \\(f^{-1}(y) = \\frac{y - b}{a}\\) nên là song ánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) không đơn ánh và không toàn ánh.</li>\n<li>(ii) \\(f(-1) = f(1) = 2\\) nên không đơn ánh.</li>\n<li>(iii) là hàm bậc nhất nên song ánh. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 1 giây:</strong> Trên \\(\\mathbb{R} \\to \\mathbb{R}\\), gặp hàm bậc nhất \\(ax + b\\) (\\(a \\ne 0\\)) là chọn ngay song ánh!</li>\n</ul>"
  },
  {
    "id": 550,
    "code": "[C1-LOG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm bộ chân trị làm \\((p \\to q) \\land (r \\to s)\\) ĐÚNG.",
    "cheat": "Thử A (<code>p = q = r = s = F</code>):<br>\\((F \\to F) \\land (F \\to F) \\equiv T \\land T \\equiv \\mathbf{T}\\)!<br>(B, C có \\(p \\to q\\) hoặc \\(r \\to s\\) là \\(T \\to F\\); E có \\(r \\to s = T \\to F\\) đều ra F) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Choose a tuple of values of \\(p, q, r, s\\) such that the <span class='kw' data-k='1'>proposition</span> <span class='kw' data-k='2'>\\((p \\to q) \\land (r \\to s)\\) is True</span>.</p>",
    "viQ": "<p>Chọn bộ giá trị \\(p, q, r, s\\) sao cho <span class='kw' data-k='1'>mệnh đề</span> <span class='kw' data-k='2'>\\((p \\to q) \\land (r \\to s)\\) có giá trị Đúng</span>.</p>",
    "options": {
      "A": "\\(p = q = r = s = F\\)",
      "B": "\\(p = q = r = T, s = F\\)",
      "C": "\\(p = s = T, q = r = F\\)",
      "D": "None of the mentioned",
      "E": "\\(p = s = F, q = r = T\\)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép hội \\((p \\to q) \\land (r \\to s)\\) đúng khi cả hai vế đều không rơi vào trường hợp \\(T \\to F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với A (\\(p=q=r=s=F\\)): \\((F\\to F) \\land (F\\to F) = T \\land T = T\\).</li>\n<li>B và E có \\(r=T, s=F\\); C có \\(p=T, q=F\\) nên đều sai. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> Chỉ cần tránh cặp <code>T → F</code> ở cả <code>(p, q)</code> và <code>(r, s)</code>!</li>\n</ul>"
  },
  {
    "id": 551,
    "code": "[C11-BFS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm cây khung bằng tìm kiếm theo chiều sâu (DFS) từ đỉnh `A`.",
    "cheat": "Chạy DFS từ <code>A</code> (ưu tiên thứ tự chữ cái):<br><code>A → B → C → E → D → Z</code>!<br>(Đường đi thẳng một mạch không rẽ nhánh) \\(\\implies\\) khớp hình <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Using <span class='kw' data-k='1'>depth-first search</span> to produce a <span class='kw' data-k='2'>spanning tree</span> for the given simple graph, and assume that the vertices are ordered alphabetically. Choose the <span class='kw' data-k='3'>vertex A as the root</span> of this spanning tree. What is the spanning tree that we obtain?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"210\" height=\"120\" viewBox=\"0 0 210 120\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <line x1=\"25\" y1=\"60\" x2=\"65\" y2=\"25\"/><line x1=\"25\" y1=\"60\" x2=\"65\" y2=\"95\"/>\n    <line x1=\"65\" y1=\"25\" x2=\"65\" y2=\"95\"/><line x1=\"65\" y1=\"25\" x2=\"145\" y2=\"25\"/>\n    <line x1=\"65\" y1=\"25\" x2=\"145\" y2=\"95\"/><line x1=\"65\" y1=\"95\" x2=\"145\" y2=\"95\"/>\n    <line x1=\"145\" y1=\"25\" x2=\"145\" y2=\"95\"/><line x1=\"145\" y1=\"25\" x2=\"185\" y2=\"60\"/>\n    <line x1=\"145\" y1=\"95\" x2=\"185\" y2=\"60\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\">\n    <circle cx=\"25\" cy=\"60\" r=\"2.8\"/><circle cx=\"65\" cy=\"25\" r=\"2.8\"/><circle cx=\"145\" cy=\"25\" r=\"2.8\"/>\n    <circle cx=\"65\" cy=\"95\" r=\"2.8\"/><circle cx=\"145\" cy=\"95\" r=\"2.8\"/><circle cx=\"185\" cy=\"60\" r=\"2.8\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#0f172a\">\n    <text x=\"12\" y=\"63\">A</text><text x=\"60\" y=\"16\">B</text><text x=\"145\" y=\"16\">D</text>\n    <text x=\"54\" y=\"102\">C</text><text x=\"148\" y=\"106\">E</text><text x=\"192\" y=\"63\">Z</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>tìm kiếm theo chiều sâu (DFS)</span> bắt đầu từ <span class='kw' data-k='3'>gốc A</span> (ưu tiên thứ tự chữ cái) để tạo <span class='kw' data-k='2'>cây khung</span>. Ta thu được cây khung nào?</p>",
    "options": {
      "A": "(i)<div style=\"margin-top:6px;\"><svg width=\"180\" height=\"96\" viewBox=\"0 0 210 120\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\"><g stroke=\"#0f172a\" stroke-width=\"1.6\" fill=\"none\"><polyline points=\"25,60 65,25 65,95 145,95 145,25 185,60\"/></g><g fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.3\"><circle cx=\"25\" cy=\"60\" r=\"2.8\"/><circle cx=\"65\" cy=\"25\" r=\"2.8\"/><circle cx=\"145\" cy=\"25\" r=\"2.8\"/><circle cx=\"65\" cy=\"95\" r=\"2.8\"/><circle cx=\"145\" cy=\"95\" r=\"2.8\"/><circle cx=\"185\" cy=\"60\" r=\"2.8\"/></g><g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#0f172a\"><text x=\"12\" y=\"63\">A</text><text x=\"60\" y=\"16\">B</text><text x=\"145\" y=\"16\">D</text><text x=\"54\" y=\"102\">C</text><text x=\"148\" y=\"106\">E</text><text x=\"192\" y=\"63\">Z</text></g></svg></div>",
      "B": "(ii)<div style=\"margin-top:6px;\"><svg width=\"180\" height=\"96\" viewBox=\"0 0 210 120\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\"><g stroke=\"#0f172a\" stroke-width=\"1.6\" fill=\"none\"><polyline points=\"65,95 25,60 65,25 145,25 185,60\"/><line x1=\"65\" y1=\"25\" x2=\"145\" y2=\"95\"/></g><g fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.3\"><circle cx=\"25\" cy=\"60\" r=\"2.8\"/><circle cx=\"65\" cy=\"25\" r=\"2.8\"/><circle cx=\"145\" cy=\"25\" r=\"2.8\"/><circle cx=\"65\" cy=\"95\" r=\"2.8\"/><circle cx=\"145\" cy=\"95\" r=\"2.8\"/><circle cx=\"185\" cy=\"60\" r=\"2.8\"/></g><g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#0f172a\"><text x=\"12\" y=\"63\">A</text><text x=\"60\" y=\"16\">B</text><text x=\"145\" y=\"16\">D</text><text x=\"54\" y=\"102\">C</text><text x=\"148\" y=\"106\">E</text><text x=\"192\" y=\"63\">Z</text></g></svg></div>",
      "C": "(iii)<div style=\"margin-top:6px;\"><svg width=\"180\" height=\"96\" viewBox=\"0 0 210 120\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\"><g stroke=\"#0f172a\" stroke-width=\"1.6\" fill=\"none\"><polyline points=\"25,60 65,25 145,25 185,60\"/><line x1=\"65\" y1=\"25\" x2=\"65\" y2=\"95\"/><line x1=\"65\" y1=\"25\" x2=\"145\" y2=\"95\"/></g><g fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.3\"><circle cx=\"25\" cy=\"60\" r=\"2.8\"/><circle cx=\"65\" cy=\"25\" r=\"2.8\"/><circle cx=\"145\" cy=\"25\" r=\"2.8\"/><circle cx=\"65\" cy=\"95\" r=\"2.8\"/><circle cx=\"145\" cy=\"95\" r=\"2.8\"/><circle cx=\"185\" cy=\"60\" r=\"2.8\"/></g><g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#0f172a\"><text x=\"12\" y=\"63\">A</text><text x=\"60\" y=\"16\">B</text><text x=\"145\" y=\"16\">D</text><text x=\"54\" y=\"102\">C</text><text x=\"148\" y=\"106\">E</text><text x=\"192\" y=\"63\">Z</text></g></svg></div>",
      "D": "(iv)<div style=\"margin-top:6px;\"><svg width=\"180\" height=\"96\" viewBox=\"0 0 210 120\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\"><g stroke=\"#0f172a\" stroke-width=\"1.6\" fill=\"none\"><polyline points=\"185,60 145,25 65,25 25,60 65,95 145,95\"/></g><g fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.3\"><circle cx=\"25\" cy=\"60\" r=\"2.8\"/><circle cx=\"65\" cy=\"25\" r=\"2.8\"/><circle cx=\"145\" cy=\"25\" r=\"2.8\"/><circle cx=\"65\" cy=\"95\" r=\"2.8\"/><circle cx=\"145\" cy=\"95\" r=\"2.8\"/><circle cx=\"185\" cy=\"60\" r=\"2.8\"/></g><g font-family=\"sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#0f172a\"><text x=\"12\" y=\"63\">A</text><text x=\"60\" y=\"16\">B</text><text x=\"145\" y=\"16\">D</text><text x=\"54\" y=\"102\">C</text><text x=\"148\" y=\"106\">E</text><text x=\"192\" y=\"63\">Z</text></g></svg></div>",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>DFS luôn đi sâu hết mức theo đỉnh kề có thứ tự chữ cái nhỏ nhất chưa được thăm trước khi quay lui.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ <code>A</code> chọn <code>B</code> \\(\\to\\) từ <code>B</code> chọn <code>C</code> \\(\\to\\) từ <code>C</code> chọn <code>E</code> \\(\\to\\) từ <code>E</code> chọn <code>D</code> \\(\\to\\) từ <code>D</code> chọn <code>Z</code>.</li>\n<li>Cây khung thu được là đường đi <code>A-B-C-E-D-Z</code>, khớp hình <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt với BFS (hình iii):</strong> BFS tại <code>B</code> sẽ thăm cả <code>C, D, E</code> cùng lúc, còn DFS đi thẳng từ <code>B → C → E → D → Z</code>!</li>\n</ul>"
  },
  {
    "id": 552,
    "code": "[C4-BAS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Cộng hai số hệ cơ số 16 (<em>Hexadecimal</em>).",
    "cheat": "Cộng từng cột từ phải sang trái trong hệ 16:<br>• <code>D(13) + E(14) = 27 = 16 + B</code> (nhớ 1)<br>• <code>A(10) + F(15) + 1 = 26 = 16 + A</code> (nhớ 1)<br>• <code>B(11) + A(10) + 1 = 22 = 16 + 6</code> (nhớ 1)<br>• <code>0 + C(12) + 1 = D</code><br>Kết quả = <strong><code>(D6AB)₁₆</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>sum</span> of <span class='kw' data-k='2'>\\((BAD)_{16}\\) and \\((CAFE)_{16}\\)</span> in its hexadecimal expansion.</p><p>(i) \\((D6AB)_{16}\\)<br>(ii) \\((C6AB)_{16}\\)<br>(iii) \\((D5AB)_{16}\\)<br>(iv) \\((C5FB)_{16}\\)</p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>tổng</span> của <span class='kw' data-k='2'>\\((BAD)_{16}\\) và \\((CAFE)_{16}\\)</span> trong hệ thập lục phân.</p>",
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
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cộng từng hàng theo modulo 16; khi tổng \\(\\ge 16\\) thì trừ 16 và nhớ 1 sang hàng kế tiếp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>CAFE + BAD = D6AB</code> trong hệ 16, khớp <strong>(i)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhớ 1 sang chữ cái đầu <code>C → D</code> (chọn ii):</strong> Hàng thứ 3 có \\(11 + 10 + 1 = 22 \\ge 16\\) nên phải nhớ 1 sang <code>C</code> thành <code>D</code>!</li>\n</ul>"
  },
  {
    "id": 553,
    "code": "[C11-DEC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Bài toán cân đồng xu giả (5 đồng xu, biết đồng giả nặng hơn).",
    "cheat": "5 đồng xu, biết chắc đồng giả <strong>NẶNG HƠN</strong>:<br>• Cân 1: đặt <code>2</code> vs <code>2</code> (để lại 1 đồng ngoài).<br>  — Nếu bằng nhau \\(\\to\\) đồng còn lại giả (1 lần).<br>  — Nếu lệch \\(\\to\\) lấy 2 đồng bên <strong>nặng hơn</strong> cân <code>1 vs 1</code> (lần 2) là ra ngay!<br>Tối đa <strong><code>2</code></strong> lần cân \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>There are <span class='kw' data-k='1'>5 coins</span> among which there is a <span class='kw' data-k='2'>counterfeit coin that is heavier</span> than the others. With a <span class='kw' data-k='3'>balance scale</span>, how many weighings are needed to determine the counterfeit coin?</p>",
    "viQ": "<p>Có <span class='kw' data-k='1'>5 đồng xu</span> trong đó có 1 <span class='kw' data-k='2'>đồng xu giả nặng hơn</span> các đồng còn lại. Dùng <span class='kw' data-k='3'>cân đĩa</span>, cần ít nhất bao nhiêu lần cân để tìm ra đồng xu giả?</p>",
    "options": {
      "A": "2",
      "B": "1",
      "C": "3",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khi biết đồng giả nặng hơn, \\(k\\) lần cân phân biệt được tối đa \\(3^k\\) đồng xu (với 5 đồng: \\(\\lceil \\log_3 5 \\rceil = 2\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lần 1: cân 2 vs 2. Nếu bằng \\(\\to\\) đồng thứ 5 giả; nếu lệch \\(\\to\\) cân 1 vs 1 hai đồng ở đĩa nặng hơn. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức 1 giây:</strong> Khi biết trước nặng hơn (hoặc nhẹ hơn), số lần cân tối thiểu cho \\(n\\) đồng xu là \\(\\lceil \\log_3 n \\rceil\\)!</li>\n</ul>"
  },
  {
    "id": 554,
    "code": "[C5-REC-05]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính lãi kép (<em>Compound Interest</em>) sau 10 năm.",
    "cheat": "Công thức lãi kép: \\(P_{10} = 10{,}000 \\times (1 + 0.12)^{10} \\approx 10{,}000 \\times 3.10585 = \\mathbf{\\$31{,}058}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>A person deposited <span class='kw' data-k='1'>\\$10,000</span> in a saving account at the <span class='kw' data-k='2'>rate of 12% a year</span> with <span class='kw' data-k='3'>interest compounded annually</span>. How much will be in the account after 10 years?</p>",
    "viQ": "<p>Một người gửi <span class='kw' data-k='1'>\\$10,000</span> với <span class='kw' data-k='2'>lãi suất 12%/năm</span> tính <span class='kw' data-k='3'>lãi kép hàng năm</span>. Sau 10 năm trong tài khoản có bao nhiêu tiền?</p>",
    "options": {
      "A": "\\$31,058",
      "B": "\\$21,058",
      "C": "\\$11,058",
      "D": "\\$30,000",
      "E": "None of the choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số tiền sau \\(n\\) năm với lãi kép \\(r\\) mỗi năm: \\(P_n = P_0 (1 + r)^n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(P_{10} = 10{,}000 \\times (1.12)^{10} \\approx 31{,}058.48\\) đô la. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo ước lượng không cần máy tính:</strong> Quy tắc 72: \\(72 / 12 = 6\\) năm gấp đôi (\\(20{,}000\\)), thêm 4 năm nữa chắc chắn vượt \\(30{,}000\\), loại B, C, D!</li>\n</ul>"
  },
  {
    "id": 555,
    "code": "[C11-MAR-03]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Công thức tổng số đỉnh của cây \\(m\\)-phân đầy đủ theo số lá \\(L\\).",
    "cheat": "Ta có \\(i = \\frac{L - 1}{m - 1}\\).<br>Tổng số đỉnh = \\(L + i = L + \\frac{L - 1}{m - 1} = \\frac{mL - L + L - 1}{m - 1} = \\mathbf{\\frac{mL - 1}{m - 1}}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>vertices</span> in a <span class='kw' data-k='2'>full \\(m\\)-ary tree</span> with <span class='kw' data-k='3'>\\(L\\) leaves</span>?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây \\(m\\)-phân đầy đủ</span> có <span class='kw' data-k='3'>\\(L\\) lá</span> thì có bao nhiêu <span class='kw' data-k='1'>đỉnh</span>?</p>",
    "options": {
      "A": "\\((mL - 1)/(m - 1)\\)",
      "B": "\\((mL + 1)/(m - 1)\\)",
      "C": "\\((mL + 1)/(m + 1)\\)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây \\(m\\)-phân đầy đủ có \\(L\\) lá thì có \\(i = \\frac{L - 1}{m - 1}\\) đỉnh trong, tổng số đỉnh \\(n = L + i\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = L + \\frac{L - 1}{m - 1} = \\frac{mL - 1}{m - 1}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh với \\(m = 2, L = 2\\):</strong> Cây nhị phân đầy đủ 2 lá có tổng 3 đỉnh; thay vào A được \\(\\frac{2\\cdot 2 - 1}{2 - 1} = 3\\) (khớp!).</li>\n</ul>"
  },
  {
    "id": 556,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm phần tử KHÔNG thuộc tập hợp xác định đệ quy.",
    "cheat": "Mỗi bước cộng <code>(2, 3)</code> hoặc <code>(3, 2)</code> đều làm \\(a + b\\) tăng 5. Các đáp án đều có \\(a + b = 15\\) (tức cần đúng <strong>3 bước</strong>).<br>Trong 3 bước, tọa độ nhỏ nhất có thể là \\(3 \\times 2 = 6\\) và lớn nhất là \\(3 \\times 3 = 9\\).<br><strong>D <code>(10, 5)</code></strong> vượt ngoài khoảng <code>[6, 9]</code> \\(\\implies\\) <strong>KHÔNG thuộc \\(S\\)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(S\\) be the subset of the set of ordered pairs of integers <span class='kw' data-k='1'>defined recursively</span> by<br><strong>Basis step:</strong> \\((0, 0) \\in S\\).<br><strong>Recursive step:</strong> If \\((a, b) \\in S\\), then \\((a + 2, b + 3) \\in S\\) and \\((a + 3, b + 2) \\in S\\).<br>Which <span class='kw' data-k='2'>element is NOT in \\(S\\)</span>?</p>",
    "viQ": "<p>Cho tập \\(S\\) <span class='kw' data-k='1'>định nghĩa đệ quy</span> từ \\((0, 0)\\) với bước sinh \\((a+2, b+3)\\) và \\((a+3, b+2)\\). <span class='kw' data-k='2'>Phần tử nào KHÔNG thuộc \\(S\\)</span>?</p>",
    "options": {
      "A": "(7, 8)",
      "B": "(8, 7)",
      "C": "(6, 9)",
      "D": "(10, 5)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau \\(k\\) bước từ \\((0, 0)\\), tổng \\(a + b = 5k\\) và cả \\(a, b\\) đều phải nằm trong đoạn \\([2k, 3k]\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(a + b = 15 \\implies k = 3\\), mọi cặp hợp lệ phải thỏa \\(6 \\le a, b \\le 9\\).</li>\n<li>\\((6,9), (7,8), (8,7)\\) đều thuộc \\(S\\); còn \\((10, 5)\\) không thể tạo được. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ kiểm tra điều kiện chia hết cho 5 (\\(a+b=15\\)):</strong> Cả 4 đáp án đều có tổng 15, nên phải kiểm tra thêm biên \\([2k, 3k]\\)!</li>\n</ul>"
  },
  {
    "id": 557,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Hệ thức truy hồi số phép so sánh của thuật toán chia để trị tìm Max.",
    "cheat": "Mỗi lần chia đôi \\(L\\) thành \\(L_1, L_2\\) kích thước \\(n/2\\), ta tốn \\(2f(n/2)\\) phép so sánh ở hai nửa, cộng thêm đúng <strong><code>1</code></strong> phép so sánh ở lệnh <code>max(MXE(L₁), MXE(L₂))</code>.<br>Do đó \\(f(n) = 2f(n/2) + \\mathbf{1} \\implies b = \\mathbf{1}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Consider the following <span class='kw' data-k='1'>divide-and-conquer algorithm</span> to find the maximal element in a sequence.</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure MXE(L = a₁, ..., aₙ)\nif n = 1 then MXE(L) = a₁\nelse\n    begin\n        m := ⌊n/2⌋\n        L₁ = a₁, ..., aₘ\n        L₂ = aₘ₊₁, ..., aₙ\n        MXE(L) = max(MXE(L₁), MXE(L₂))\n    end</pre>\n<p>Let \\(f(n)\\) be the <span class='kw' data-k='2'>number of comparisons</span> used in the algorithm. The recurrence relation of \\(f(n)\\) is as follows:<br>\\(f(n) = a \\cdot f(n/2) + b\\), with \\(n\\) even.<br>Determine <span class='kw' data-k='3'>\\(b\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán chia để trị</span> tìm phần tử lớn nhất trên. Với \\(f(n)\\) là <span class='kw' data-k='2'>số phép so sánh</span> thỏa \\(f(n) = a \\cdot f(n/2) + b\\) (\\(n\\) chẵn), xác định <span class='kw' data-k='3'>\\(b\\)</span>.</p>",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "None of the other choices is correct",
      "E": "0"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bước gộp <code>max(MXE(L₁), MXE(L₂))</code> chỉ so sánh hai giá trị cực đại của hai nửa, tốn đúng 1 phép so sánh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(n) = 2f(n/2) + 1 \\implies a = 2,\\; b = 1\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra với \\(n = 2\\):</strong> Tìm max của 2 số cần 1 phép so sánh: \\(f(2) = 2f(1) + b = 2(0) + 1 = 1\\) (khớp!).</li>\n</ul>"
  },
  {
    "id": 558,
    "code": "[C4-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Phân tích thừa số nguyên tố của 1025 dạng \\(p^2 q\\).",
    "cheat": "\\(1025 = 25 \\times 41 = 5^2 \\times 41 \\implies p = 5,\\; q = 41\\).<br>\\(p + q = 5 + 41 = \\mathbf{46}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>prime factorization of 1025</span> has the form <span class='kw' data-k='2'>\\(p^2 q\\)</span>. Find <span class='kw' data-k='3'>\\(p + q\\)</span>.</p>",
    "viQ": "<p><span class='kw' data-k='1'>Phân tích thừa số nguyên tố của 1025</span> có dạng <span class='kw' data-k='2'>\\(p^2 q\\)</span>. Tìm <span class='kw' data-k='3'>\\(p + q\\)</span>.</p>",
    "options": {
      "A": "46",
      "B": "36",
      "C": "66",
      "D": "56"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số tận cùng 25 luôn chia hết cho \\(25 = 5^2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(1025 = 25 \\times 41 = 5^2 \\times 41\\), với \\(p = 5, q = 41\\) đều là số nguyên tố.</li>\n<li>\\(p + q = 5 + 41 = 46\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhẩm:</strong> \\(1000 / 25 = 40\\), thêm \\(25/25 = 1\\) thành \\(41\\)!</li>\n</ul>"
  },
  {
    "id": 559,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm vị trí xuất hiện ĐẦU TIÊN của phần tử lớn nhất.",
    "cheat": "Điều kiện <code>if (aᵢ &gt; m)</code> dùng dấu lớn hơn nghiêm ngặt <code>&gt;</code>, nên <code>t</code> lưu chỉ số xuất hiện <strong>đầu tiên</strong> của giá trị lớn nhất.<br>Dãy <code>[1, 2, 3, 6, 7, 8, 3, 4, 8, 6]</code> có max = <code>8</code> đứng đầu tiên tại vị trí <strong><code>6</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure la(a₁, a₂, ..., aₙ : positive integers)\nm := a₁\nt := 1\nfor i := 2 to n\n    if (aᵢ &gt; m) then\n        m := aᵢ\n        t := i</pre>\n<p>If the input is the list <code>[1, 2, 3, 6, 7, 8, 3, 4, 8, 6]</code><br>what is the <span class='kw' data-k='2'>output value of \\(t\\)</span>?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên với dãy <code>[1, 2, 3, 6, 7, 8, 3, 4, 8, 6]</code>. <span class='kw' data-k='2'>Giá trị đầu ra của \\(t\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "9",
      "B": "8",
      "C": "6",
      "D": "None of the other choices is correct",
      "E": "7"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì dùng dấu <code>&gt;</code> (không có dấu <code>=</code>), khi gặp lại giá trị bằng <code>m</code> ở sau thì <code>t</code> không bị ghi đè.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ số đánh từ 1: <code>a₁=1, a₂=2, a₃=3, a₄=6, a₅=7, a₆=8</code>.</li>\n<li>Khi gặp <code>a₉ = 8</code>, điều kiện <code>8 &gt; 8</code> sai nên <code>t</code> giữ nguyên bằng <code>6</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn 9 (A):</strong> Nếu code là <code>aᵢ ≥ m</code> thì mới lấy vị trí cuối (9), còn <code>aᵢ &gt; m</code> lấy vị trí đầu (6)!</li>\n</ul>"
  },
  {
    "id": 560,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số hạng \\(a_4\\) của dãy truy hồi phi tuyến \\(a_n = a_{n-1}^2 - 1\\).",
    "cheat": "Tính lần lượt từ \\(a_0 = 2\\):<br>• \\(a_1 = 2^2 - 1 = 3\\)<br>• \\(a_2 = 3^2 - 1 = 8\\)<br>• \\(a_3 = 8^2 - 1 = 63\\)<br>• \\(a_4 = 63^2 - 1 = 3969 - 1 = \\mathbf{3968}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>sequence</span><br>\\(a_0 = 2\\) and <span class='kw' data-k='2'>\\(a_n = a_{n-1}^2 - 1\\)</span> for \\(n &gt; 0\\).<br>Find <span class='kw' data-k='3'>\\(a_4\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy số</span> \\(a_0 = 2\\) và <span class='kw' data-k='2'>\\(a_n = a_{n-1}^2 - 1\\)</span> với \\(n &gt; 0\\). Tìm <span class='kw' data-k='3'>\\(a_4\\)</span>.</p>",
    "options": {
      "A": "3968",
      "B": "63",
      "C": "2454",
      "D": "75",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay tuần tự \\(n = 1, 2, 3, 4\\) vào công thức \\(a_n = a_{n-1}^2 - 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_1 = 3,\\; a_2 = 8,\\; a_3 = 63,\\; a_4 = 63^2 - 1 = 3968\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(a_3 = 63\\) (chọn B):</strong> Đề bắt đầu từ \\(a_0\\) và hỏi \\(a_4\\) nên phải tính thêm 1 bước nữa!</li>\n</ul>"
  },
  {
    "id": 561,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số hạng \\(a_4\\) của dãy truy hồi tuyến tính bậc 2.",
    "cheat": "Tính lần lượt từ \\(a_0 = 1, a_1 = 1\\):<br>• \\(a_2 = -3(1) - 2(1) = -5\\)<br>• \\(a_3 = -3(-5) - 2(1) = 15 - 2 = 13\\)<br>• \\(a_4 = -3(13) - 2(-5) = -39 + 10 = \\mathbf{-29}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given a <span class='kw' data-k='1'>sequence \\(\\{a_n\\}\\)</span> satisfying the <span class='kw' data-k='2'>recurrence relation</span><br>\\(a_0 = a_1 = 1,\\quad a_n = -3a_{n-1} - 2a_{n-2}\\) for \\(n = 2, 3, \\dots\\)<br>Find <span class='kw' data-k='3'>\\(a_4\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy \\(\\{a_n\\}\\)</span> thỏa <span class='kw' data-k='2'>hệ thức truy hồi</span> \\(a_0 = a_1 = 1\\), \\(a_n = -3a_{n-1} - 2a_{n-2}\\). Tìm <span class='kw' data-k='3'>\\(a_4\\)</span>.</p>",
    "options": {
      "A": "27",
      "B": "25",
      "C": "-23",
      "D": "-29",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay tuần tự \\(n = 2, 3, 4\\) vào công thức truy hồi, chú ý kỹ dấu âm.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_2 = -3 - 2 = -5\\).</li>\n<li>\\(a_3 = -3(-5) - 2(1) = 13\\).</li>\n<li>\\(a_4 = -3(13) - 2(-5) = -39 + 10 = -29\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm dấu ở \\(-2(-5)\\):</strong> Trừ nhân trừ thành cộng (\\(+10\\))!</li>\n</ul>"
  },
  {
    "id": 562,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Kiểm tra đẳng thức tập hợp bằng luật phân phối.",
    "cheat": "• <strong>(i)</strong> \\(\\overline{A} \\cup (A \\cap B) = (\\overline{A} \\cup A) \\cap (\\overline{A} \\cup B) = U \\cap (\\overline{A} \\cup B) = \\overline{A} \\cup B\\) (<strong>True</strong>)<br>• <strong>(ii)</strong> \\(\\overline{A} \\cap (A \\cap B) = (\\overline{A} \\cap A) \\cap B = \\emptyset\\), khác \\(\\overline{A} \\cap B\\) nói chung! (<strong>False</strong>)<br>\\(\\implies\\) <strong><code>True, false</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(A, B\\) be sets. Find the <span class='kw' data-k='1'>truth values</span> of the propositions</p><p>(i) \\(\\overline{A} \\cup (A \\cap B) = (\\overline{A}) \\cup B\\)<br>(ii) \\(\\overline{A} \\cap (A \\cap B) = (\\overline{A}) \\cap B\\)</p>",
    "viQ": "<p>Cho hai tập \\(A, B\\). Tìm <span class='kw' data-k='1'>giá trị chân lý</span> của hai mệnh đề trên.</p>",
    "options": {
      "A": "False, true",
      "B": "True, false",
      "C": "True, true",
      "D": "False, false"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng luật phân phối và luật phần bù (\\(\\overline{A} \\cup A = U,\\; \\overline{A} \\cap A = \\emptyset\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) \\(\\overline{A} \\cup (A \\cap B) = (\\overline{A} \\cup A) \\cap (\\overline{A} \\cup B) = \\overline{A} \\cup B\\) \\(\\implies\\) True.</li>\n<li>(ii) Vế trái luôn bằng \\(\\emptyset\\), còn vế phải bằng \\(B \\setminus A\\) \\(\\implies\\) False. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh bằng phần tử:</strong> Cho \\(A = \\emptyset, B = \\{1\\}\\) thì (ii) có vế trái \\(= \\emptyset\\) và vế phải \\(= \\{1\\}\\) (sai ngay!).</li>\n</ul>"
  },
  {
    "id": 563,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Phân biệt thuật toán đệ quy (<em>Recursive</em>) và thuật toán lặp.",
    "cheat": "• <strong>(i)</strong> Hàm <code>A(b, n)</code> gọi lại chính nó <code>A(b, n div 2)</code> \\(\\implies\\) <strong>Đệ quy</strong>!<br>• <strong>(ii)</strong> Chỉ dùng vòng lặp <code>for i := 1 to n</code>, không tự gọi lại mình \\(\\implies\\) Không đệ quy.<br><strong>Chọn A</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>algorithms</span> are <span class='kw' data-k='2'>recursive</span>?</p>\n<p><strong>(i) procedure A(b, n: integers with \\(n \\ge 0\\))</strong></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">if n = 0 then A(b, n) := 1;\nelse if n mod 2 = 0 then A(b, n) = A(b, n div 2)²\nelse A(b, n) = b * A(b, n div 2)²</pre>\n<p><strong>(ii) procedure A(b, n: integers with \\(n \\ge 0\\))</strong></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">if n = 0 then y := 1;\nelse\nbegin\n    y := 1;\n    for i := 1 to n\n        y := y * b;\nend</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Thuật toán</span> nào sau đây là <span class='kw' data-k='2'>thuật toán đệ quy</span>?</p>",
    "options": {
      "A": "Only (i)",
      "B": "None of them",
      "C": "Only (ii)",
      "D": "Both of them"
    },
    "viOptions": {
      "A": "Chỉ (i)",
      "B": "Không có cái nào",
      "C": "Chỉ (ii)",
      "D": "Cả hai"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán đệ quy là thuật toán giải bài toán bằng cách gọi lại chính nó trên đầu vào nhỏ hơn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) có lời gọi <code>A(b, n div 2)</code> bên trong thân hàm \\(\\implies\\) đệ quy.</li>\n<li>(ii) dùng vòng lặp <code>for</code> tính lũy thừa \\(\\implies\\) lặp (iterative). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 1 giây:</strong> Tìm xem bên trong thân hàm có xuất hiện lại tên hàm <code>A(...)</code> ở vế phải hay không!</li>\n</ul>"
  },
  {
    "id": 564,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đường đi/chu trình Hamilton trên đồ thị nơ (<em>G</em>) và (<em>H</em>).",
    "cheat": "• <strong>\\(G\\):</strong> Hai tam giác nối nhau bằng đúng <strong>1 cạnh cầu</strong> ở giữa \\(\\implies\\) không thể khép kín chu trình Hamilton, nhưng đi 1 mạch từ tam giác trái qua cầu sang tam giác phải là có <strong>đường đi Hamilton</strong>!<br>• <strong>\\(H\\):</strong> Có thêm cạnh đáy nối hai tam giác nên tạo được vòng tròn đi qua tất cả 6 đỉnh \\(\\implies\\) có <strong>chu trình Hamilton</strong>!<br><strong>Chọn C</strong>!",
    "q": "<p>Choose the <span class='kw' data-k='1'>correct statement</span> about the <span class='kw' data-k='2'>graphs</span></p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;flex-direction:column;gap:10px;align-items:center;\">\n<svg width=\"240\" height=\"82\" viewBox=\"0 0 240 82\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <text x=\"16\" y=\"45\" font-family=\"serif\" font-size=\"14\" fill=\"#0f172a\">G</text>\n  <g stroke=\"#f97316\" stroke-width=\"1.6\" fill=\"none\">\n    <polygon points=\"48,14 48,68 96,41\"/><line x1=\"96\" y1=\"41\" x2=\"144\" y2=\"41\"/>\n    <polygon points=\"144,41 192,14 192,68\"/>\n  </g>\n  <g fill=\"#2563eb\">\n    <circle cx=\"48\" cy=\"14\" r=\"3\"/><circle cx=\"48\" cy=\"68\" r=\"3\"/><circle cx=\"96\" cy=\"41\" r=\"3\"/>\n    <circle cx=\"144\" cy=\"41\" r=\"3\"/><circle cx=\"192\" cy=\"14\" r=\"3\"/><circle cx=\"192\" cy=\"68\" r=\"3\"/>\n  </g>\n</svg>\n<svg width=\"240\" height=\"82\" viewBox=\"0 0 240 82\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <text x=\"16\" y=\"45\" font-family=\"serif\" font-size=\"14\" fill=\"#0f172a\">H</text>\n  <g stroke=\"#0f172a\" stroke-width=\"1.6\" fill=\"none\">\n    <polygon points=\"48,14 48,68 96,41\"/><line x1=\"96\" y1=\"41\" x2=\"144\" y2=\"41\"/>\n    <polygon points=\"144,41 192,14 192,68\"/><line x1=\"48\" y1=\"68\" x2=\"192\" y2=\"68\"/>\n  </g>\n  <g fill=\"#2563eb\">\n    <circle cx=\"48\" cy=\"14\" r=\"3\"/><circle cx=\"48\" cy=\"68\" r=\"3\"/><circle cx=\"96\" cy=\"41\" r=\"3\"/>\n    <circle cx=\"144\" cy=\"41\" r=\"3\"/><circle cx=\"192\" cy=\"14\" r=\"3\"/><circle cx=\"192\" cy=\"68\" r=\"3\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Chọn <span class='kw' data-k='1'>phát biểu đúng</span> về hai <span class='kw' data-k='2'>đồ thị</span> \\(G\\) và \\(H\\).</p>",
    "options": {
      "A": "Both G and H have Hamilton circuits",
      "B": "None of G or H has Hamilton paths",
      "C": "G has a Hamilton path and H has a Hamilton circuit."
    },
    "viOptions": {
      "A": "Cả G và H đều có chu trình Hamilton",
      "B": "Cả G và H đều không có đường đi Hamilton",
      "C": "G có đường đi Hamilton và H có chu trình Hamilton."
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có <strong>cạnh cầu</strong> (bỏ cạnh đó đi thì đồ thị mất liên thông) không bao giờ có chu trình Hamilton.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(G\\) có cầu ở giữa nên không có chu trình Hamilton, nhưng có đường đi Hamilton qua 6 đỉnh.</li>\n<li>\\(H\\) có thêm cạnh đáy nối hai khối nên tạo được chu trình Hamilton khép kín qua 6 đỉnh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn cầu:</strong> Thấy 1 cạnh đơn độc nối hai cụm (như ở \\(G\\)) là loại ngay chu trình Hamilton!</li>\n</ul>"
  },
  {
    "id": 565,
    "code": "[C3-ALG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép nhân trong thuật toán tính giá trị đa thức.",
    "cheat": "Dãy <code>[a₀, a₁, a₂, a₃, a₄] = [3, 6, 7, 8, 3]</code> có <strong>\\(n = 4\\)</strong>.<br>Vòng lặp <code>for i := 1 to 4</code> chạy <strong>4 lần</strong>, mỗi lần có <strong>2 phép nhân</strong> (<code>p*c</code> và <code>aᵢ*p</code>).<br>Tổng = \\(4 \\times 2 = \\mathbf{8}\\) phép nhân \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure la (c, a₀, a₁, ..., aₙ integers)\np:= 1\nm:= a₀\nfor i:= 1 to n\n    p:= p*c\n    m:= m + aᵢ * p</pre>\n<p>If the input consists of \\(c = 4\\) and <code>[a₀, a₁, ..., aₙ] = [3, 6, 7, 8, 3]</code><br>how many <span class='kw' data-k='2'>multiplications (*)</span> are used?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên với \\(c = 4\\) và <code>[a₀, ..., aₙ] = [3, 6, 7, 8, 3]</code>. Có bao nhiêu <span class='kw' data-k='2'>phép nhân (*)</span> được sử dụng?</p>",
    "options": {
      "A": "6",
      "B": "7",
      "C": "8",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mảng đánh chỉ số từ \\(a_0\\) đến \\(a_n\\): mảng 5 phần tử ứng với \\(n = 4\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vòng <code>for i := 1 to 4</code> thực hiện 4 lần lặp.</li>\n<li>Mỗi lần lặp có 2 phép nhân \\(\\implies 4 \\times 2 = 8\\) phép nhân. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm 5 phần tử rồi lấy \\(n = 5 \\implies 10\\) (chọn D):</strong> Chỉ số bắt đầu từ <code>a₀</code> nên 5 phần tử là \\(a_0..a_4 \\implies n = 4\\)!</li>\n</ul>"
  },
  {
    "id": 566,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho tập các số nguyên dương KHÔNG chia hết cho 4.",
    "cheat": "Cần:<br>1. Bước cơ sở: <code>1, 2, 3 ∈ S</code> (loại (i), (iii) vì thiếu bước cơ sở).<br>2. Chỉ lấy <strong>số nguyên dương</strong> nên chỉ cộng <code>a + 4 ∈ S</code> (loại (ii) vì <code>a - 4</code> sẽ sinh ra số âm như <code>1 - 4 = -3</code>!).<br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set of all <span class='kw' data-k='2'>positive integers NOT divisible by 4</span>.</p><p>(i) if \\(a \\in S\\) then \\(a + 4 \\in S\\)<br>(ii) \\(1, 2, 3 \\in S\\), if \\(a \\in S\\) then \\(a + 4 \\in S, a - 4 \\in S\\)<br>(iii) if \\(a \\in S\\) then \\(a + 4 \\in S, a - 4 \\in S\\)<br>(iv) \\(1, 2, 3 \\in S\\), if \\(a \\in S\\) then \\(a + 4 \\in S\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập hợp tất cả <span class='kw' data-k='2'>các số nguyên dương KHÔNG chia hết cho 4</span>.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "(iv)",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định nghĩa đệ quy phải có đủ <strong>Basis step</strong> (tạo nền) và <strong>Recursive step</strong> (không sinh phần tử ngoài tập).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) và (iii) thiếu bước cơ sở.</li>\n<li>(ii) dùng thêm \\(a - 4\\) tạo ra các số nguyên âm (không còn là <em>positive integers</em>).</li>\n<li>(iv) sinh đúng tập \\(\\{1, 2, 3, 5, 6, 7, 9, \\dots\\}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii) (B):</strong> Đọc kỹ đề yêu cầu <em>positive integers</em> (số nguyên dương) nên không được có phép trừ \\(a - 4\\)!</li>\n</ul>"
  },
  {
    "id": 567,
    "code": "[C1-LOG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm đẳng thức logic SAI (<em>Incorrect</em>).",
    "cheat": "Phép kéo theo <strong>KHÔNG có tính giao hoán</strong>: \\(p \\to q \\not\\equiv q \\to p\\)!<br>(Ví dụ \\(p=T, q=F\\) thì \\(p\\to q = F\\) còn \\(q\\to p = T\\)) \\(\\implies\\) <strong>(i) sai</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(p\\) and \\(q\\) be propositions. Which statements are <span class='kw' data-k='1'>INCORRECT</span>?</p><p>(i) \\(p \\to q \\equiv q \\to p\\)<br>(ii) \\(p \\land q \\equiv q \\land p\\)<br>(iii) \\(p \\lor q \\equiv q \\lor p\\)<br>(iv) \\(p \\leftrightarrow q \\equiv q \\leftrightarrow p\\)</p>",
    "viQ": "<p>Cho \\(p, q\\) là các mệnh đề. Phát biểu nào sau đây <span class='kw' data-k='1'>SAI</span>?</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Các phép \\(\\land, \\lor, \\leftrightarrow\\) đều có tính giao hoán, riêng phép kéo theo \\(\\to\\) thì <strong>không</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) sai vì \\(q \\to p\\) là mệnh đề đảo (<em>converse</em>) của \\(p \\to q\\), không tương đương logic. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý đọc kỹ từ khóa <code>INCORRECT</code>!</strong></li>\n</ul>"
  },
  {
    "id": 568,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính chất bảo toàn phép toán của quan hệ đồng dư.",
    "cheat": "• <strong>(i)</strong> Nếu \\(a \\equiv b \\pmod m\\) thì \\(2a - b \\equiv 2b - b = b \\pmod m\\) (<strong>Đúng</strong>).<br>• <strong>(ii)</strong> Nếu \\(a \\equiv b \\pmod m\\) và \\(c \\equiv d \\pmod m\\) thì \\(ac \\equiv bd \\pmod m\\) (<strong>Đúng</strong>).<br>Cả hai đều đúng \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>true</span>?</p><p>(i) If \\(a \\equiv b \\pmod m\\) then \\(2a - b \\equiv b \\pmod m\\)<br>(ii) If \\(a \\equiv b \\pmod m\\) and \\(c \\equiv d \\pmod m\\) then \\(ac \\equiv bd \\pmod m\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào sau đây <span class='kw' data-k='2'>đúng</span>?</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồng dư thức bảo toàn phép cộng, trừ và nhân theo cùng modulo \\(m\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) \\(a \\equiv b \\implies 2a - b \\equiv 2b - b = b \\pmod m\\) (Đúng).</li>\n<li>(ii) Tính chất nhân hai đồng dư thức (Đúng). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Chỉ có phép <em>chia</em> hai vế là không tùy tiện được trong đồng dư, còn cộng/trừ/nhân luôn đúng!</li>\n</ul>"
  },
  {
    "id": 569,
    "code": "[C4-EXP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính lũy thừa modulo \\(3^m \\bmod 11\\) bằng định lý Fermat nhỏ.",
    "cheat": "Nhận xét \\(3^5 = 243 = 11\\cdot 22 + 1 \\equiv \\mathbf{1} \\pmod{11}\\) (hoặc Fermat nhỏ \\(3^{10} \\equiv 1 \\pmod{11}\\)).<br>Tính số mũ \\(m \\bmod 5\\):<br>\\(m = 2^{10} + 2^9 = 1024 + 512 = 1536 \\equiv \\mathbf{1} \\pmod 5\\).<br>\\(\\implies 3^m \\equiv 3^1 = \\mathbf{3} \\pmod{11}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let <span class='kw' data-k='1'>\\(m = 2^{10} + 2^9\\)</span>.<br>Find <span class='kw' data-k='2'>\\(3^m \\bmod 11\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(m = 2^{10} + 2^9\\)</span>. Tìm <span class='kw' data-k='2'>\\(3^m \\bmod 11\\)</span>.</p>",
    "options": {
      "A": "6",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "7",
      "E": "8"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo định lý Fermat nhỏ, \\(3^{10} \\equiv 1 \\pmod{11}\\) (thậm chí \\(3^5 \\equiv 1 \\pmod{11}\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(m = 1024 + 512 = 1536\\), chữ số tận cùng là 6 nên \\(m \\equiv 6 \\pmod{10}\\) (và \\(m \\equiv 1 \\pmod 5\\)).</li>\n<li>\\(3^{1536} = (3^5)^{307} \\cdot 3^1 \\equiv 1^{307} \\cdot 3 = 3 \\pmod{11}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo cực nhanh:</strong> \\(2^9(2+1) = 3 \\cdot 2^9\\); chỉ cần lấy chữ số tận cùng của \\(m\\) là \\(6\\) rồi tính \\(3^6 \\equiv 3 \\pmod{11}\\)!</li>\n</ul>"
  },
  {
    "id": 570,
    "code": "[C4-BAS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Chuyển đổi số từ hệ cơ số 3 sang hệ cơ số 7.",
    "cheat": "Đổi qua hệ 10:<br>\\((122)_3 = 1\\cdot 9 + 2\\cdot 3 + 2 = 17_{10}\\).<br>Đổi sang hệ 7: \\(17 = 2 \\times 7 + 3 = \\mathbf{(23)_7}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p><span class='kw' data-k='1'>Convert \\((122)_3\\)</span> to <span class='kw' data-k='2'>base 7 expansion</span>.</p><p>(i) \\((65)_7\\)<br>(ii) \\((233)_7\\)<br>(iii) \\((23)_7\\)<br>(iv) \\((17)_7\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chuyển đổi \\((122)_3\\)</span> sang <span class='kw' data-k='2'>hệ cơ số 7</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(ii)",
      "E": "(iii)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chuyển cơ số 3 sang hệ thập phân rồi chia liên tiếp cho 7 lấy số dư.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((122)_3 = 9 + 6 + 2 = 17_{10}\\).</li>\n<li>\\(17 = 2 \\cdot 7 + 3 \\implies (23)_7\\), khớp <strong>(iii)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iv) (17)₇:</strong> \\(17\\) là giá trị ở hệ <em>thập phân</em>, chưa đổi sang hệ 7!</li>\n</ul>"
  },
  {
    "id": 571,
    "code": "[C10-BIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đồ thị hai phía (<em>Bipartite Graph</em>) bằng chu trình độ dài lẻ.",
    "cheat": "Đồ thị là hai phía khi và chỉ khi <strong>KHÔNG có chu trình lẻ</strong>:<br>• <strong>\\(X\\):</strong> Ngôi sao 5 cánh là chu trình \\(C_5\\) (độ dài 5, lẻ) \\(\\to\\) Không hai phía!<br>• <strong>\\(Y\\):</strong> Hai tam giác (chu trình độ dài 3, lẻ) chụm đầu vào đỉnh giữa \\(\\to\\) Không hai phía!<br>Cả hai đều không phải đồ thị hai phía \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which graphs are <span class='kw' data-k='1'>bi-partite</span>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;align-items:center;\">\n<svg width=\"150\" height=\"145\" viewBox=\"0 0 150 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#334155\" stroke-width=\"1.3\" fill=\"none\">\n    <polygon points=\"75,14 108,112 22,52 128,52 42,112\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"75\" cy=\"14\" r=\"2.5\"/><circle cx=\"128\" cy=\"52\" r=\"2.5\"/><circle cx=\"108\" cy=\"112\" r=\"2.5\"/>\n    <circle cx=\"42\" cy=\"112\" r=\"2.5\"/><circle cx=\"22\" cy=\"52\" r=\"2.5\"/>\n  </g>\n  <text x=\"75\" y=\"135\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">X</text>\n</svg>\n<svg width=\"130\" height=\"145\" viewBox=\"0 0 130 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#334155\" stroke-width=\"1.3\" fill=\"none\">\n    <line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"112\"/><line x1=\"105\" y1=\"16\" x2=\"105\" y2=\"112\"/>\n    <line x1=\"25\" y1=\"16\" x2=\"105\" y2=\"112\"/><line x1=\"105\" y1=\"16\" x2=\"25\" y2=\"112\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"25\" cy=\"16\" r=\"2.5\"/><circle cx=\"105\" cy=\"16\" r=\"2.5\"/><circle cx=\"65\" cy=\"64\" r=\"2.5\"/>\n    <circle cx=\"25\" cy=\"112\" r=\"2.5\"/><circle cx=\"105\" cy=\"112\" r=\"2.5\"/>\n  </g>\n  <text x=\"65\" y=\"135\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">Y</text>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị nào sau đây là <span class='kw' data-k='1'>đồ thị hai phía</span>?</p>",
    "options": {
      "A": "X",
      "B": "Y",
      "C": "X and Y",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "C": "X và Y",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị là hai phía khi và chỉ khi nó không chứa bất kỳ chu trình độ dài lẻ nào.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(X\\) là chu trình \\(C_5\\) (độ dài 5 lẻ) \\(\\implies\\) không hai phía.</li>\n<li>\\(Y\\) chứa 2 tam giác \\(C_3\\) (độ dài 3 lẻ) \\(\\implies\\) không hai phía. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn hình \\(Y\\) tưởng không có cạnh ngang trên/dưới nên là hai phía:</strong> Hai cạnh chéo cắt nhau ở <em>đỉnh giữa</em> tạo thành hai tam giác trái và phải!</li>\n</ul>"
  },
  {
    "id": 572,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số đơn ánh từ tập 3 phần tử vào tập 2 phần tử.",
    "cheat": "Đọc kỹ chiều ánh xạ: <strong><code>from X to Y</code></strong>!<br>• \\(|X| = |\\{\\emptyset, \\{\\emptyset\\}, \\{1, 2, 3\\}\\}| = \\mathbf{3}\\)<br>• \\(|Y| = |\\{b, \\{z, z\\}, b\\}| = |\\{b, \\{z\\}\\}| = \\mathbf{2}\\)<br>Vì \\(|X| = 3 &gt; |Y| = 2\\), theo nguyên lý Dirichlet <strong>KHÔNG có đơn ánh nào</strong> (<code>0</code>) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Given \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{1, 2, 3\\}\\},\\; Y = \\{b, \\{z, z\\}, b\\}\\).<br>How many <span class='kw' data-k='1'>one-to-one functions</span> are there <span class='kw' data-k='2'>from \\(X\\) to \\(Y\\)</span>?</p>",
    "viQ": "<p>Cho \\(X = \\{\\emptyset, \\{\\emptyset\\}, \\{1, 2, 3\\}\\},\\; Y = \\{b, \\{z, z\\}, b\\}\\). Có bao nhiêu <span class='kw' data-k='1'>hàm đơn ánh</span> <span class='kw' data-k='2'>từ \\(X\\) vào \\(Y\\)</span>?</p>",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Không tồn tại đơn ánh từ tập có lực lượng lớn hơn vào tập có lực lượng nhỏ hơn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|X| = 3\\), \\(|Y| = 2\\) (do <code>b</code> lặp lại).</li>\n<li>Vì \\(3 > 2\\), số đơn ánh từ \\(X \\to Y\\) bằng \\(0\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính ngược \\(Y \\to X\\) ra 6 (chọn D):</strong> Phải đọc kỹ đề hỏi <em>from X to Y</em> hay <em>from Y to X</em>!</li>\n</ul>"
  },
  {
    "id": 573,
    "code": "[C1-LOG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Luật hấp thụ \\(p \\land (p \\lor q) \\equiv p\\).",
    "cheat": "Luật hấp thụ (<em>Absorption Law</em>): \\(p \\land (p \\lor q) \\equiv \\mathbf{p}\\) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(p\\) and \\(q\\) be propositions. Which proposition is <span class='kw' data-k='1'>logically equivalent</span> to <span class='kw' data-k='2'>\\(p \\land (p \\lor q)\\)</span>?</p><p>(i) \\(q\\)<br>(ii) \\(p\\)<br>(iii) \\(p \\land q\\)<br>(iv) \\(p \\lor q\\)</p>",
    "viQ": "<p>Mệnh đề nào <span class='kw' data-k='1'>tương đương logic</span> với <span class='kw' data-k='2'>\\(p \\land (p \\lor q)\\)</span>?</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "None of the other choices",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Luật hấp thụ: \\(p \\land (p \\lor q) \\equiv p\\) và \\(p \\lor (p \\land q) \\equiv p\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(p = T\\) thì cả biểu thức bằng \\(T\\); nếu \\(p = F\\) thì cả biểu thức bằng \\(F\\) \\(\\implies p\\), khớp <strong>(ii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ luật hấp thụ:</strong> Khi thấy cùng một biến \\(p\\) đứng cả ngoài lẫn trong ngoặc với hai phép toán ngược nhau (\\(\\land\\) và \\(\\lor\\)), kết quả chính là biến \\(p\\)!</li>\n</ul>"
  },
  {
    "id": 574,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "So sánh độ phức tạp Big-O của \\(x^2 \\log x\\) và \\(x \\log(x^2)\\).",
    "cheat": "Rút gọn \\(g(x) = x \\log(x^2) = 2x \\log x\\).<br>So với \\(f(x) = x^2 \\log x\\): rõ ràng \\(2x \\log x \\le x^2 \\log x\\) với mọi \\(x \\ge 2\\), còn \\(x^2 \\log x\\) không thể bị chặn bởi \\(C \\cdot 2x \\log x\\).<br>\\(\\implies\\) Chỉ có <strong>(ii) \\(g(x) = O(f(x))\\)</strong> đúng \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let <span class='kw' data-k='1'>\\(f(x) = x^2 \\log(x)\\)</span> and <span class='kw' data-k='2'>\\(g(x) = x \\log(x^2)\\)</span>.<br>Choose the correct statements:</p><p>(i) \\(f(x) = O(g(x))\\)<br>(ii) \\(g(x) = O(f(x))\\)</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(f(x) = x^2 \\log(x)\\)</span> và <span class='kw' data-k='2'>\\(g(x) = x \\log(x^2)\\)</span>. Chọn các phát biểu đúng.</p>",
    "options": {
      "A": "(ii)",
      "B": "Both (i) and (ii)",
      "C": "(i)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "B": "Cả (i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính chất logarit: \\(\\log(x^2) = 2 \\log x\\), nên \\(g(x) = 2x \\log x = \\Theta(x \\log x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lim_{x \\to \\infty} \\frac{g(x)}{f(x)} = \\lim_{x \\to \\infty} \\frac{2}{x} = 0 \\implies g(x) = O(f(x))\\) nhưng \\(f(x) \\ne O(g(x))\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn số mũ 2 ở \\(\\log(x^2)\\) tưởng hai hàm cùng bậc:</strong> Số mũ trong \\(\\log(x^2)\\) đưa ra ngoài chỉ thành hệ số nhân <code>2</code>!</li>\n</ul>"
  },
  {
    "id": 575,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện để \\(K_{m,n}\\) có đường đi Hamilton nhưng không có chu trình Hamilton.",
    "cheat": "Đồ thị hai phía đầy đủ \\(K_{m,n}\\):<br>• Có <strong>chu trình Hamilton</strong> \\(\\iff m = n \\ge 2\\).<br>• Có <strong>đường đi Hamilton</strong> \\(\\iff |m - n| \\le 1\\).<br>Để có đường đi nhưng <em>không</em> có chu trình thì cần <strong>\\(|m - n| = 1\\)</strong> \\(\\implies\\) <strong><code>(3, 2)</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Choose a pair of values \\((m, n)\\) for which the graph <span class='kw' data-k='1'>\\(K_{m,n}\\)</span> has <span class='kw' data-k='2'>Hamilton paths but no Hamilton circuits</span>.</p>",
    "viQ": "<p>Chọn cặp \\((m, n)\\) để đồ thị <span class='kw' data-k='1'>\\(K_{m,n}\\)</span> có <span class='kw' data-k='2'>đường đi Hamilton nhưng không có chu trình Hamilton</span>.</p>",
    "options": {
      "A": "(2, 5)",
      "B": "(3, 2)",
      "C": "(1, 3)",
      "D": "(4, 6)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trên đường đi xen kẽ hai phía của \\(K_{m,n}\\), số đỉnh ở hai phía chỉ được chênh nhau tối đa 1 (để đi hết mọi đỉnh), và bằng nhau mới khép thành chu trình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có cặp <code>(3, 2)</code> thỏa \\(|m - n| = 1\\): đi xen kẽ <code>u₁-v₁-u₂-v₂-u₃</code> là đường đi Hamilton, nhưng không thể khép vòng. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức 1 giây cho \\(K_{m,n}\\):</strong> \\(m = n \\ge 2\\) có chu trình Hamilton; \\(|m - n| = 1\\) chỉ có đường đi Hamilton; \\(|m - n| \\ge 2\\) không có cả hai!</li>\n</ul>"
  },
  {
    "id": 576,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho dãy \\(a_n = 10^n\\) (\\(n = 0, 1, 2, \\dots\\)).",
    "cheat": "Dãy bắt đầu từ <strong>\\(n = 0\\)</strong> nên điều kiện cơ sở phải là <strong>\\(a_0 = 10^0 = 1\\)</strong>, và \\(a_n = 10 a_{n-1}\\) với \\(n = 1, 2, 3, \\dots\\) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>recursive definition</span> of the sequence <span class='kw' data-k='2'>\\(\\{a_n = 10^n\\},\\; n = 0, 1, 2, 3, \\dots\\)</span></p><p>(i) \\(a_0 = 0,\\; a_n = 10a_{n-1}\\) for \\(n = 1, 2, 3, \\dots\\)<br>(ii) \\(a_1 = 1,\\; a_n = 10a_{n-1}\\) for \\(n = 2, 3, \\dots\\)<br>(iii) \\(a_1 = 10,\\; a_n = 10a_{n-1}\\) for \\(n = 2, 3, \\dots\\)<br>(iv) \\(a_0 = 1,\\; a_n = 10a_{n-1}\\) for \\(n = 1, 2, 3, \\dots\\)</p>",
    "viQ": "<p>Đưa ra <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho dãy <span class='kw' data-k='2'>\\(\\{a_n = 10^n\\},\\; n = 0, 1, 2, \\dots\\)</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "None of the other choices",
      "C": "(iii)",
      "D": "(ii)",
      "E": "(iv)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra đúng chỉ số bắt đầu (\\(n = 0\\)) và giá trị \\(a_0 = 10^0 = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) sai ở \\(a_0 = 0\\); (ii), (iii) bỏ sót \\(a_0\\).</li>\n<li>(iv) \\(a_0 = 1,\\; a_n = 10a_{n-1}\\) cho đúng \\(1, 10, 100, \\dots\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) (C):</strong> Đề cho \\(n = 0, 1, 2, 3, \\dots\\) nên bắt buộc phải có \\(a_0 = 1\\)!</li>\n</ul>"
  },
  {
    "id": 577,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Kiểm tra nghiệm thỏa mãn hệ thức truy hồi \\(a_n = -3a_{n-1} + 4a_{n-2}\\).",
    "cheat": "Phương trình đặc trưng: \\(r^2 + 3r - 4 = 0 \\iff r = -4\\) hoặc \\(r = 1\\).<br>Mọi tổ hợp \\(c_1(-4)^n + c_2(1)^n\\) đều là nghiệm:<br>• (i) \\(-12 = -12\\cdot 1^n\\) (Thỏa)<br>• (ii) \\((-4)^n\\) (Thỏa)<br>• (iii) \\(-1 = -1\\cdot 1^n\\) (Thỏa)<br>Cả 3 đều thỏa \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given a <span class='kw' data-k='1'>recursive relation</span><br><span class='kw' data-k='2'>\\(a_n = -3a_{n-1} + 4a_{n-2}\\)</span><br>Which of the following formulas <span class='kw' data-k='3'>satisfy this relation</span>?</p><p>(i) \\(a_n = -12\\)<br>(ii) \\(a_n = (-4)^n\\)<br>(iii) \\(a_n = -1\\)</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>hệ thức truy hồi</span> <span class='kw' data-k='2'>\\(a_n = -3a_{n-1} + 4a_{n-2}\\)</span>. Công thức nào <span class='kw' data-k='3'>thỏa mãn hệ thức này</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(ii)",
      "C": "(i)",
      "D": "(i), (ii) and (iii)",
      "E": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "D": "(i), (ii) và (iii)"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay từng công thức vào vế phải \\(-3a_{n-1} + 4a_{n-2}\\) hoặc giải phương trình đặc trưng \\(r^2 + 3r - 4 = 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với hằng số \\(a_n = C\\): \\(-3C + 4C = C\\) luôn đúng nên cả (i) và (iii) đều thỏa!</li>\n<li>Với \\(a_n = (-4)^n\\): \\(-3(-4)^{n-1} + 4(-4)^{n-2} = (-4)^{n-2}(12 + 4) = (-4)^n\\) cũng đúng. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra hằng số:</strong> Thấy tổng hệ số vế phải \\(-3 + 4 = 1\\) là biết ngay <em>mọi</em> dãy hằng \\(a_n = C\\) đều thỏa mãn!</li>\n</ul>"
  },
  {
    "id": 578,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch biểu thức lượng từ \\(\\forall x(S(x) \\to \\exists y(F(y) \\land P(y, x)))\\) sang câu tự nhiên.",
    "cheat": "• \\(\\forall x(S(x) \\to \\dots)\\): <em>Mỗi sinh viên...</em><br>• \\(\\exists y(F(y) \\land P(y, x))\\): <em>...được dạy bởi một giáo viên nào đó.</em><br>\\(\\implies\\) <strong><code>Each student is taught by some teacher</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let<br>\\(S(x) =\\) \"\\(x\\) is a student\"<br>\\(F(x) =\\) \"\\(x\\) is a teacher\"<br>\\(P(x, y) =\\) \"teacher \\(x\\) teaches student \\(y\\)\"</p><p><span class='kw' data-k='1'>Translate</span> the proposition into a sentence<br><span class='kw' data-k='2'>\\(\\forall x(S(x) \\to \\exists y(F(y) \\land P(y, x)))\\)</span></p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> mệnh đề <span class='kw' data-k='2'>\\(\\forall x(S(x) \\to \\exists y(F(y) \\land P(y, x)))\\)</span> sang câu tiếng Anh tương ứng.</p>",
    "options": {
      "A": "Each teacher teaches some student",
      "B": "None of the other choices is correct",
      "C": "Each student is taught by some teacher",
      "D": "There is a student being taught by all teachers",
      "E": "There is a teacher who teaches all students"
    },
    "viOptions": {
      "A": "Mỗi giáo viên dạy một số sinh viên",
      "B": "Không có lựa chọn nào đúng",
      "C": "Mỗi sinh viên đều được dạy bởi một giáo viên nào đó",
      "D": "Có một sinh viên được dạy bởi tất cả giáo viên",
      "E": "Có một giáo viên dạy tất cả sinh viên"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đọc kỹ chiều của vị từ \\(P(y, x)\\): <em>giáo viên \\(y\\) dạy sinh viên \\(x\\)</em>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với mọi sinh viên \\(x\\), tồn tại giáo viên \\(y\\) dạy \\(x\\), tức là mỗi sinh viên đều được dạy bởi một giáo viên nào đó. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo vai trò (chọn A):</strong> Lượng từ \\(\\forall x\\) gắn với \\(S(x)\\) (student) ở bên ngoài nên chủ ngữ phải là <em>Each student</em>!</li>\n</ul>"
  },
  {
    "id": 579,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính chất hiệu đối xứng \\(A \\oplus B = A\\).",
    "cheat": "\\(A \\oplus B = (A \\setminus B) \\cup (B \\setminus A) = A\\).<br>Để không mất phần tử nào của \\(A\\) và không thêm phần tử nào ngoài \\(A\\) thì <strong>\\(B = \\emptyset\\)</strong>! (Vì \\(A \\oplus \\emptyset = A\\)) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>The <span class='kw' data-k='1'>symmetric difference</span> of two sets \\(A\\) and \\(B\\), denoted by \\(A \\oplus B\\), is the set of all elements that either belong to \\(A\\) or to \\(B\\), but not both.<br>Suppose that <span class='kw' data-k='2'>\\(A \\oplus B = A\\)</span>. Choose the best answer:</p><p>(i) \\(A = B\\)<br>(ii) \\(B \\subseteq A\\)<br>(iii) \\(A \\subseteq B\\)<br>(iv) \\(B = \\emptyset\\)</p>",
    "viQ": "<p>Cho hiệu đối xứng <span class='kw' data-k='1'>\\(A \\oplus B\\)</span> thỏa mãn <span class='kw' data-k='2'>\\(A \\oplus B = A\\)</span>. Chọn đáp án đúng nhất.</p>",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(iii)",
      "E": "(ii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép hiệu đối xứng \\(\\oplus\\) có phần tử đơn vị là tập rỗng \\(\\emptyset\\): \\(A \\oplus B = A \\iff B = \\emptyset\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ \\(A \\oplus B = A\\), lấy \\(A \\oplus\\) hai vế: \\((A \\oplus A) \\oplus B = A \\oplus A \\implies \\emptyset \\oplus B = \\emptyset \\implies B = \\emptyset\\), khớp <strong>(iv)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo cực đẹp:</strong> Nhớ \\(A \\oplus A = \\emptyset\\), nên \\(A \\oplus B = A \\implies B = \\emptyset\\) ngay lập tức!</li>\n</ul>"
  },
  {
    "id": 580,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm số nguyên âm đồng dư với 10 theo modulo 17.",
    "cheat": "Nhẩm nhanh: \\(-85 = -5 \\times 17 \\equiv 0 \\pmod{17}\\).<br>Cộng thêm 10: \\(-85 + 10 = \\mathbf{-75} \\equiv 10 \\pmod{17}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which number is <span class='kw' data-k='1'>congruent to 10 modulo 17</span>?</p>",
    "viQ": "<p>Số nào <span class='kw' data-k='1'>đồng dư với 10 theo modulo 17</span>?</p>",
    "options": {
      "A": "-65",
      "B": "-75",
      "C": "-85",
      "D": "-95",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(a \\equiv 10 \\pmod{17} \\iff 17 \\mid (a - 10)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(-75\\): \\(-75 - 10 = -85 = -5 \\times 17\\) (chia hết cho 17). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhẩm số âm:</strong> Lấy \\(-85 + 10 = -75\\) thay vì \\(-85 - 10 = -95\\)!</li>\n</ul>"
  },
  {
    "id": 581,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số phép so sánh tìm từ <code>'over'</code> trong cây BST.",
    "cheat": "<strong>Mẹo kẹp tường đường ngang (A → Z):</strong> Đặt mốc <strong>[over]</strong> lên trục ngang rồi quét từng từ trong câu <code>'The quick brown fox jumps over the lazy dog'</code>:<br>1. <code>The</code> (t &gt; o) → Tường Phải = <code>The</code> (<strong>1</strong>)<br>2. <code>quick</code> (o &lt; q &lt; t) → Tường Phải = <code>quick</code> (<strong>2</strong>)<br>3. <code>brown</code> (b &lt; o) → Tường Trái = <code>brown</code> (<strong>3</strong>)<br>4. <code>fox</code> (b &lt; f &lt; o) → Tường Trái = <code>fox</code> (<strong>4</strong>)<br>5. <code>jumps</code> (f &lt; j &lt; o) → Tường Trái = <code>jumps</code> (<strong>5</strong>)<br>6. <code>over</code> → khớp mốc! (<strong>6</strong>)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Draw a <span class='kw' data-k='1'>binary search tree</span> for the sentence<br><code>'The quick brown fox jumps over the lazy dog'</code><br>How many <span class='kw' data-k='2'>comparisons</span> are needed to locate the word <code>'over'</code>?</p>",
    "viQ": "<p>Vẽ <span class='kw' data-k='1'>cây tìm kiếm nhị phân</span> cho câu <code>'The quick brown fox jumps over the lazy dog'</code>. Cần bao nhiêu <span class='kw' data-k='2'>phép so sánh</span> để tìm từ <code>'over'</code>?</p>",
    "options": {
      "A": "6",
      "B": "4",
      "C": "3",
      "D": "5",
      "E": "2"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc lập tường &amp; kéo tường (Càng ngày càng sát mốc):</strong></li>\n<li class=\"sub-li\"><strong>1. Từ đầu tiên</strong> lập thành <strong>bức tường đầu tiên</strong> (Trái nếu &lt; <code>over</code>, Phải nếu &gt; <code>over</code>), đếm +1.</li>\n<li class=\"sub-li\"><strong>2. Từ tiếp theo</strong> luôn so với <code>over</code> <strong>trước</strong> để biết nằm bên Trái hay Phải:\n  <ul>\n    <li>Nếu bên đó <strong>chưa có tường</strong> \\(\\to\\) lập tường đối diện (đếm +1).</li>\n    <li>Nếu bên đó <strong>đã có tường</strong> \\(\\to\\) <strong>luôn so với BỨC TƯỜNG MỚI NHẤT (sát <code>over</code> nhất hiện tại)</strong>, <em>không so tường cũ ban đầu</em>: gần <code>over</code> hơn (lọt vào trong) thì <strong>thay thế thành tường mới</strong> (đếm +1); xa hơn (nằm ngoài tường mới nhất) thì <strong>bỏ qua</strong>!</li>\n    <li>Nếu <strong>trùng</strong> <code>over</code> \\(\\to\\) đếm +1 cuối cùng rồi dừng.</li>\n  </ul>\n</li>\n</ul>",
    "stepsHtml": "<p><strong>Bảng so sánh từng từ một (Khung kẹp ban đầu: Trống):</strong></p>\n<div class=\"sol-table-wrap\"><table class=\"sol-table\">\n<thead><tr><th>Bước</th><th>Từ xét</th><th>1. So với <code>over</code></th><th>2. So với tường cùng bên</th><th>Kết quả</th><th>Khung mới</th><th>Đếm</th></tr></thead>\n<tbody>\n<tr><td>1</td><td><code>The</code></td><td>Lớn hơn (<code>T &gt; O</code>)</td><td>Chưa có tường Phải</td><td><strong>Lập tường Phải</strong></td><td><code>... &lt; [over] &lt; |The|</code></td><td><strong>1</strong></td></tr>\n<tr><td>2</td><td><code>quick</code></td><td>Lớn hơn (<code>Q &gt; O</code>)</td><td>So tường Phải <code>The</code>: <code>quick &lt; The</code> (<code>Q &lt; T</code>)</td><td><strong>Kéo tường Phải</strong></td><td><code>... &lt; [over] &lt; |quick|</code></td><td><strong>2</strong></td></tr>\n<tr><td>3</td><td><code>brown</code></td><td>Nhỏ hơn (<code>B &lt; O</code>)</td><td>Chưa có tường Trái</td><td><strong>Lập tường Trái</strong></td><td><code>|brown| &lt; [over] &lt; |quick|</code></td><td><strong>3</strong></td></tr>\n<tr><td>4</td><td><code>fox</code></td><td>Nhỏ hơn (<code>F &lt; O</code>)</td><td>So tường Trái <code>brown</code>: <code>fox &gt; brown</code> (<code>F &gt; B</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|fox| &lt; [over] &lt; |quick|</code></td><td><strong>4</strong></td></tr>\n<tr><td>5</td><td><code>jumps</code></td><td>Nhỏ hơn (<code>J &lt; O</code>)</td><td>So tường Trái <code>fox</code>: <code>jumps &gt; fox</code> (<code>J &gt; F</code>)</td><td><strong>Kéo tường Trái</strong></td><td><code>|jumps| &lt; [over] &lt; |quick|</code></td><td><strong>5</strong></td></tr>\n<tr><td>6</td><td><code>over</code></td><td><strong>Trùng khớp</strong> (<code>over == over</code>)</td><td>Nằm trong khung <code>|jumps| &lt; [over] &lt; |quick|</code></td><td><strong>Tìm thấy MỐC!</strong></td><td><code>|jumps| &lt; [over] &lt; |quick|</code></td><td><strong>6</strong></td></tr>\n</tbody>\n</table></div>\n<p style=\"margin-top:8px;\"><strong>Hình dung các bước kẹp tường trên trục ngang (A → Z):</strong></p>\n<pre style=\"overflow-x:auto;padding:8px 10px;border-radius:6px;background:rgba(148,163,184,0.12);font-size:12.5px;line-height:1.45;\">brown     dog       fox     ──▶ |jumps|     lazy      [over]   |quick|   ◀── The    \nTrái(3)   ChưaXét   Trái(4)     T.Trái(5)   ChưaXét   MỐC(6)   T.Phải(2)     Phải(1)</pre>\n<p><strong>Chốt đáp án:</strong> Đếm được đúng <strong>6</strong> lần lập/kéo tường (tính cả lần khớp mốc) \\(\\implies\\) <strong>Chọn A. 6</strong>.</p>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đếm nhanh:</strong> Vì <code>over</code> là từ thứ 6 trong câu và các từ đứng trước nó đều lần lượt dẫn thẳng về phía <code>over</code>, đường đi dài đúng 6 nút!</li>\n</ul>"
  },
  {
    "id": 582,
    "code": "[C4-LCM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm \\(\\gcd(a, b)\\) khi biết tích \\(a \\cdot b\\) và \\(\\operatorname{lcm}(a, b)\\).",
    "cheat": "\\(\\gcd(a, b) = \\frac{a \\cdot b}{\\operatorname{lcm}(a, b)} = 2^{7-4} \\cdot 3^{8-4} \\cdot 5^{2-1} \\cdot 7^{4-2} = 2^3 \\cdot 3^4 \\cdot 5 \\cdot 7^2\\).<br>Tính: \\(8 \\times 81 \\times 5 \\times 49 = 40 \\times 81 \\times 49 = 3240 \\times 49 = \\mathbf{158{,}760}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>If the <span class='kw' data-k='1'>product of two integers</span> is \\(2^7 3^8 5^2 7^4\\) and their <span class='kw' data-k='2'>least common multiple</span> is \\(2^4 3^4 5^1 7^2\\), then their <span class='kw' data-k='3'>greatest common divisor</span> is ___________</p>",
    "viQ": "<p>Nếu <span class='kw' data-k='1'>tích hai số nguyên</span> là \\(2^7 3^8 5^2 7^4\\) và <span class='kw' data-k='2'>BCNN</span> là \\(2^4 3^4 5^1 7^2\\), thì <span class='kw' data-k='3'>ƯCLN</span> của chúng là ___________</p>",
    "options": {
      "A": "211,680",
      "B": "158,760",
      "C": "238,140",
      "D": "None of the other choices",
      "E": "226,800"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Công thức: \\(\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = a \\cdot b\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd = 2^3 \\cdot 3^4 \\cdot 5^1 \\cdot 7^2 = 8 \\times 81 \\times 5 \\times 49 = 158{,}760\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> Chỉ có 1 thừa số <code>5</code> và 1 thừa số <code>2</code> ghép thành <code>10</code> (còn dư \\(2^2 = 4\\)), nên kết quả chỉ có <strong>1 số 0 ở cuối</strong> (loại E có hai số 0)!</li>\n</ul>"
  },
  {
    "id": 583,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Xét tính đơn ánh và toàn ánh của \\(f: \\mathbb{N} \\to \\mathbb{N},\\; f(x) = x^2 + 4\\).",
    "cheat": "Trên miền \\(\\mathbb{N}\\) (toàn số không âm):<br>• <strong>Đơn ánh (One-to-one):</strong> \\(x_1^2 + 4 = x_2^2 + 4 \\implies x_1 = x_2\\) (Đúng!).<br>• <strong>Không toàn ánh:</strong> \\(f(x) \\ge 4\\) nên không có \\(x\\) nào cho ra <code>1, 2, 3</code>.<br>\\(\\implies\\) <strong><code>One-to-one</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the function <span class='kw' data-k='1'>\\(f: \\mathbb{N} \\to \\mathbb{N}\\)</span> defined by <span class='kw' data-k='2'>\\(f(x) = x^2 + 4\\)</span>.<br>Determine if this function is <span class='kw' data-k='3'>one-to-one, onto or a bijection</span>.</p>",
    "viQ": "<p>Cho hàm số <span class='kw' data-k='1'>\\(f: \\mathbb{N} \\to \\mathbb{N}\\)</span> xác định bởi <span class='kw' data-k='2'>\\(f(x) = x^2 + 4\\)</span>. Hàm này là <span class='kw' data-k='3'>đơn ánh, toàn ánh hay song ánh</span>?</p>",
    "options": {
      "A": "Bijection",
      "B": "One-to-one",
      "C": "Onto",
      "D": "Neither surjective nor injective"
    },
    "viOptions": {
      "A": "Song ánh",
      "B": "Đơn ánh",
      "C": "Toàn ánh",
      "D": "Không toàn ánh cũng không đơn ánh"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trên tập số tự nhiên \\(\\mathbb{N}\\), hàm \\(x^2 + 4\\) đồng biến nghiêm ngặt nên đơn ánh, nhưng tập giá trị bỏ sót các số nhỏ hơn 4 (và các số không phải chính phương + 4).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(x_1, x_2 \\in \\mathbb{N}\\): \\(f(x_1) = f(x_2) \\implies x_1^2 = x_2^2 \\implies x_1 = x_2\\) (đơn ánh).</li>\n<li>Không có \\(x \\in \\mathbb{N}\\) nào để \\(x^2 + 4 = 1\\) (không toàn ánh). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Khác với miền \\(\\mathbb{Z}\\) hoặc \\(\\mathbb{R}\\):</strong> Trên \\(\\mathbb{N}\\) không có số âm nên \\(f(-x) = f(x)\\) không xảy ra, hàm vẫn là đơn ánh!</li>\n</ul>"
  },
  {
    "id": 584,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm hiệu hai tập hợp \\(P - Q\\).",
    "cheat": "• \\(P = \\{x \\in \\mathbb{N} \\mid x^2 &gt; 9\\} = \\{4, 5, 6, 7, 8, 9, 10, \\dots\\}\\)<br>• \\(Q = \\{x \\in \\mathbb{Z} \\mid x &lt; 9\\} = \\{\\dots, 6, 7, 8\\}\\)<br>Lấy \\(P\\) bỏ đi các số \\(&lt; 9\\) trong \\(Q\\) còn lại: <strong>\\(\\{x \\in \\mathbb{N} \\mid x \\ge 9\\}\\)</strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let<br>\\(P = \\{x \\mid x \\in \\mathbb{N}, x^2 &gt; 9\\}\\)<br>\\(Q = \\{x \\mid x \\in \\mathbb{Z}, x &lt; 9\\}\\)<br>Describe the set <span class='kw' data-k='1'>\\(P - Q\\)</span>.</p><p>(i) \\(P - Q = \\{x \\mid x \\in \\mathbb{N}, x &gt; 9\\}\\)<br>(ii) \\(P - Q = \\{x \\mid x \\in \\mathbb{N}, x &gt; 3\\}\\)<br>(iii) \\(P - Q = \\{x \\mid x \\in \\mathbb{N}, x \\ge 9\\}\\)<br>(iv) \\(P - Q = \\{x \\mid x \\in \\mathbb{N}, x^2 &gt; 9\\}\\)</p>",
    "viQ": "<p>Cho \\(P = \\{x \\in \\mathbb{N} \\mid x^2 &gt; 9\\}\\) và \\(Q = \\{x \\in \\mathbb{Z} \\mid x &lt; 9\\}\\). Mô tả tập <span class='kw' data-k='1'>\\(P - Q\\)</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "(iv)",
      "D": "(ii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(P - Q = \\{x \\in P \\mid x \\notin Q\\}\\), tức là giữ lại các phần tử của \\(P\\) thỏa mãn điều kiện phủ định của \\(Q\\) (\\(x \\ge 9\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(P = \\{4, 5, 6, 7, 8, 9, 10, \\dots\\}\\), bỏ đi các phần tử \\(&lt; 9\\) còn \\(\\{9, 10, \\dots\\} = \\{x \\in \\mathbb{N} \\mid x \\ge 9\\}\\), khớp <strong>(iii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên dấu bằng ở số <code>9</code> (chọn (i) ở A):</strong> Vì \\(Q\\) lấy \\(x &lt; 9\\) (không chứa số 9), nên số 9 không bị trừ đi và vẫn còn trong \\(P - Q\\)!</li>\n</ul>"
  },
  {
    "id": 585,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm hệ thức truy hồi cho dãy \\(a_n = n^2 + n\\).",
    "cheat": "Tính \\(a_1 = 1^2 + 1 = 2\\) và hiệu \\(a_n - a_{n-1}\\):<br>\\((n^2 + n) - ((n-1)^2 + (n-1)) = 2n\\)<br>\\(\\implies a_1 = 2,\\; a_n = a_{n-1} + 2n\\; (\\forall n \\ge 2)\\) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive relation</span> for the sequence <span class='kw' data-k='2'>\\(\\{a_n = n^2 + n\\},\\; n = 1, 2, \\dots\\)</span></p><p>(i) \\(a_1 = 2,\\; a_n = a_{n-1} + 2n - 2,\\; \\forall n \\ge 2\\)<br>(ii) \\(a_1 = 2,\\; a_n = a_{n-1} + 2n,\\; \\forall n \\ge 2\\)<br>(iii) \\(a_n = a_{n-1} + 2n - 2,\\; \\forall n \\ge 2\\)<br>(iv) \\(a_n = a_{n-1} + 2n,\\; \\forall n \\ge 2\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>hệ thức truy hồi</span> cho dãy <span class='kw' data-k='2'>\\(\\{a_n = n^2 + n\\},\\; n = 1, 2, \\dots\\)</span>.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hệ thức truy hồi đầy đủ phải có cả điều kiện đầu (\\(a_1 = 2\\)) và công thức tính \\(a_n\\) theo \\(a_{n-1}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra \\(n = 2\\): \\(a_2 = 2^2 + 2 = 6\\); công thức (ii) cho \\(a_2 = a_1 + 2(2) = 2 + 4 = 6\\) (khớp!). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh \\(n = 2\\):</strong> Thay \\(n = 2\\) vào (i) chỉ ra \\(2 + 4 - 2 = 4 \\ne 6\\), còn (iv) thiếu điều kiện đầu \\(a_1 = 2\\)!</li>\n</ul>"
  },
  {
    "id": 586,
    "code": "[C3-ALG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh trong vòng lặp tìm kiếm (\\(x = 10\\), dãy 5 phần tử).",
    "cheat": "Dãy <code>1, 3, 5, 7, 9</code> có \\(n = 5\\), đầu vào \\(x = 10\\) lớn hơn mọi phần tử:<br>• <code>i = 1..5</code>: mỗi vòng kiểm tra <code>i ≤ 5</code> và <code>10 &gt; aᵢ</code> (2 phép) \\(\\to 5 \\times 2 = 10\\) phép.<br>• <code>i = 6</code>: kiểm tra <code>6 ≤ 5</code> (sai, +1 phép) rồi thoát ngay (short-circuit).<br>Tổng = \\(10 + 1 = \\mathbf{11}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given the following <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure LS (x, a₁, ..., aₙ: integer)\ni := 1\nwhile (i ≤ n and x &gt; aᵢ)\n    i := i + 1</pre>\n<p>How many <span class='kw' data-k='2'>comparisons</span> used in the algorithm with input \\(x = 10\\) and the sequence <code>1, 3, 5, 7, 9</code>?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên với \\(x = 10\\) và dãy <code>1, 3, 5, 7, 9</code>. Có bao nhiêu <span class='kw' data-k='2'>phép so sánh</span> được dùng?</p>",
    "options": {
      "A": "5",
      "B": "20",
      "C": "None of the other choices is correct",
      "D": "11",
      "E": "10"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép <code>and</code> đoản mạch: khi <code>i ≤ n</code> sai ở <code>i = n + 1</code>, điều kiện <code>x &gt; aᵢ</code> không được kiểm tra nữa (tổng \\(2n + 1\\) phép so sánh).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 5\\): 5 vòng lặp đầu tốn \\(5 \\times 2 = 10\\) phép; lần kiểm tra thoát vòng lặp ở \\(i = 6\\) tốn 1 phép \\(\\implies 11\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên lần kiểm tra thoát vòng lặp (chọn 10 ở E):</strong> Vòng <code>while</code> luôn tốn thêm 1 phép so sánh cuối cùng để biết <code>i &gt; n</code>!</li>\n</ul>"
  },
  {
    "id": 587,
    "code": "[C10-SCC-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra tính liên thông yếu (<em>Weakly Connected</em>) của đồ thị có hướng.",
    "cheat": "Đồ thị có hướng liên thông yếu khi <strong>bỏ hết mũi tên đi thì đồ thị vô hướng thu được liên thông</strong>:<br>• <strong>\\(G_1\\):</strong> 5 đỉnh nối liền với nhau thành một khối duy nhất \\(\\implies\\) <strong>Liên thông yếu</strong>.<br>• <strong>\\(G_2\\):</strong> Ngôi sao 6 cánh gồm <strong>2 tam giác rời nhau hoàn toàn</strong> (không có cạnh nào nối giữa tam giác hướng lên và tam giác hướng xuống) \\(\\implies\\) Không liên thông yếu!<br><strong>Chọn C</strong>!",
    "q": "<p>(See picture)<br>Which <span class='kw' data-k='1'>statements</span> are <span class='kw' data-k='2'>correct</span>?</p>\n<p>(i) \\(G_1\\) is <span class='kw' data-k='3'>weakly connected</span><br>(ii) \\(G_2\\) is weakly connected</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;\">\n<svg width=\"150\" height=\"145\" viewBox=\"0 0 150 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <defs>\n    <marker id=\"arr587a\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5.2\" refY=\"3\" orient=\"auto\">\n      <polygon points=\"0,0.8 5.2,3 0,5.2\" fill=\"#2a7b7b\"/>\n    </marker>\n  </defs>\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arr587a)\">\n    <line x1=\"75\" y1=\"22\" x2=\"26\" y2=\"22\"/><line x1=\"75\" y1=\"22\" x2=\"124\" y2=\"22\"/>\n    <line x1=\"26\" y1=\"22\" x2=\"26\" y2=\"104\"/><line x1=\"75\" y1=\"22\" x2=\"29\" y2=\"102\"/>\n    <line x1=\"124\" y1=\"22\" x2=\"124\" y2=\"104\"/><line x1=\"124\" y1=\"106\" x2=\"77\" y2=\"25\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"26\" cy=\"22\" r=\"2.8\"/><circle cx=\"75\" cy=\"22\" r=\"2.8\"/><circle cx=\"124\" cy=\"22\" r=\"2.8\"/>\n    <circle cx=\"26\" cy=\"106\" r=\"2.8\"/><circle cx=\"124\" cy=\"106\" r=\"2.8\"/>\n  </g>\n  <text x=\"75\" y=\"134\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">G<tspan dy=\"3\" font-size=\"11\">1</tspan></text>\n</svg>\n<svg width=\"150\" height=\"145\" viewBox=\"0 0 150 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <defs>\n    <marker id=\"arr587b\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5.2\" refY=\"3\" orient=\"auto\">\n      <polygon points=\"0,0.8 5.2,3 0,5.2\" fill=\"#2a7b7b\"/>\n    </marker>\n  </defs>\n  <g stroke=\"#2a7b7b\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arr587b)\">\n    <line x1=\"75\" y1=\"14\" x2=\"122\" y2=\"96\"/><line x1=\"124\" y1=\"98\" x2=\"28\" y2=\"98\"/><line x1=\"26\" y1=\"98\" x2=\"73\" y2=\"16\"/>\n    <line x1=\"124\" y1=\"38\" x2=\"28\" y2=\"38\"/><line x1=\"26\" y1=\"38\" x2=\"73\" y2=\"114\"/><line x1=\"75\" y1=\"116\" x2=\"122\" y2=\"40\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"75\" cy=\"14\" r=\"2.8\"/><circle cx=\"124\" cy=\"38\" r=\"2.8\"/><circle cx=\"124\" cy=\"98\" r=\"2.8\"/>\n    <circle cx=\"75\" cy=\"116\" r=\"2.8\"/><circle cx=\"26\" cy=\"98\" r=\"2.8\"/><circle cx=\"26\" cy=\"38\" r=\"2.8\"/>\n  </g>\n  <text x=\"75\" y=\"136\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">G<tspan dy=\"3\" font-size=\"11\">2</tspan></text>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào sau đây <span class='kw' data-k='2'>đúng</span>?<br>(i) \\(G_1\\) <span class='kw' data-k='3'>liên thông yếu</span><br>(ii) \\(G_2\\) liên thông yếu</p>",
    "options": {
      "A": "Only (ii)",
      "B": "Both (i) and (ii)",
      "C": "Only (i)",
      "D": "None of the statements is correct"
    },
    "viOptions": {
      "A": "Chỉ (ii)",
      "B": "Cả (i) và (ii)",
      "C": "Chỉ (i)",
      "D": "Không có phát biểu nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có hướng là <strong>liên thông yếu</strong> (<em>weakly connected</em>) nếu đồ thị vô hướng nền của nó liên thông.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(G_1\\): 5 đỉnh liên thông với nhau khi bỏ hướng \\(\\implies\\) liên thông yếu.</li>\n<li>\\(G_2\\): gồm 2 chu trình tam giác rời rạc (giao điểm các cạnh không phải đỉnh!) \\(\\implies\\) có 2 thành phần liên thông \\(\\implies\\) không liên thông yếu. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn hình \\(G_2\\) thấy các cạnh cắt nhau tưởng liên thông:</strong> Chỗ cắt nhau của hai tam giác không có dấu chấm đỉnh nào, nên hai tam giác hoàn toàn tách rời!</li>\n</ul>"
  },
  {
    "id": 588,
    "code": "[C5-IND-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Bài toán đồng xu Frobenius cho \\(5x + 7y\\).",
    "cheat": "Với \\(p = 5, q = 7\\) nguyên tố cùng nhau:<br>\\(a = (5 - 1)(7 - 1) = 4 \\times 6 = \\mathbf{24}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(a\\)</span> such that for all integer \\(n \\ge a\\) we can write<br><span class='kw' data-k='2'>\\(n = 5x + 7y\\)</span>,<br>with \\(x\\) and \\(y\\) non-negative integers.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên nhỏ nhất \\(a\\)</span> sao cho với mọi \\(n \\ge a\\) ta viết được <span class='kw' data-k='2'>\\(n = 5x + 7y\\)</span> với \\(x, y \\ge 0\\) nguyên.</p>",
    "options": {
      "A": "24",
      "B": "12",
      "C": "19",
      "D": "31"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý Frobenius: với \\(\\gcd(p, q) = 1\\), mọi \\(n \\ge (p - 1)(q - 1)\\) đều biểu diễn được dưới dạng \\(px + qy\\) (\\(x, y \\in \\mathbb{N}\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a = (5 - 1)(7 - 1) = 24\\). (Số 23 không viết được, còn \\(24..28\\) đều viết được). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 1 giây:</strong> Nhớ công thức \\((p - 1)(q - 1)\\)!</li>\n</ul>"
  },
  {
    "id": 589,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu phủ định \"Không sinh viên nào biết tiếng Nga hoặc C++\".",
    "cheat": "<code>\"No student at your school can speak Russian or knows C++\"</code><br>Nghĩa là mọi sinh viên đều <strong>KHÔNG</strong> biết tiếng Nga <strong>VÀ KHÔNG</strong> biết C++:<br><strong><code>∀x (C(x) → (¬P(x) ∧ ¬Q(x)))</code></strong>.<br>Cả (i), (ii), (iii) đều sai (nhất là (ii) dùng nhầm dấu <code>∨</code>!) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(C(x) =\\) \"\\(x\\) is a student in your school\",<br>\\(P(x) =\\) \"\\(x\\) can speak Russian\"<br>\\(Q(x) =\\) \"\\(x\\) knows the computer language C++.\"<br>The domain for quantifiers consists of all people.<br><span class='kw' data-k='1'>Express the sentence</span><br><em>\"No student at your school can speak Russian or knows C++\"</em><br>in terms of \\(C(x), P(x), Q(x)\\), quantifiers, and logical connectives.</p><p>(i) \\(\\forall x\\, C(x) \\to (P(x) \\lor Q(x))\\)<br>(ii) \\(\\forall x\\, C(x) \\to (\\neg P(x) \\lor \\neg Q(x))\\)<br>(iii) \\(\\forall x\\, \\neg C(x) \\to (\\neg P(x) \\land \\neg Q(x))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Biểu diễn câu</span> <em>\"Không sinh viên nào ở trường bạn biết nói tiếng Nga hoặc biết C++\"</em> sang biểu thức logic.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo luật De Morgan, phủ định của \"biết Nga <strong>hoặc</strong> C++\" là \"không biết Nga <strong>và</strong> không biết C++\": \\(\\forall x (C(x) \\to (\\neg P(x) \\land \\neg Q(x)))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) nói mọi sinh viên đều biết Nga hoặc C++ (sai).</li>\n<li>(ii) dùng \\(\\lor\\) ở vế phải nên chỉ cần không biết 1 trong 2 là được (sai).</li>\n<li>(iii) dùng \\(\\neg C(x)\\) ở vế trái (sai). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii) (B):</strong> Thấy trong câu tiếng Anh có chữ <code>or</code> nên giữ nguyên dấu <code>∨</code> khi phủ định mà quên đổi thành <code>∧</code> theo De Morgan!</li>\n</ul>"
  },
  {
    "id": 590,
    "code": "[C11-MAR-05]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm số lá ít nhất của cây 4-phân đầy đủ cân bằng có chiều cao 3.",
    "cheat": "Cây 4-phân đầy đủ <strong>cân bằng</strong> chiều cao \\(h = 3\\) có mọi lá nằm ở tầng 2 hoặc tầng 3.<br>Để số lá <strong>ít nhất</strong>, tầng 2 có \\(4^2 = 16\\) đỉnh, chỉ cần lấy đúng <strong>1 đỉnh</strong> phân nhánh xuống 4 lá ở tầng 3 (để đạt chiều cao 3), còn 15 đỉnh kia là lá ở tầng 2.<br>Tổng lá tối thiểu = \\(15 + 4 = \\mathbf{19}\\) (công thức \\(m^{h-1} + m - 1 = 4^2 + 3 = 19\\)) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>least number of leaves</span> of a <span class='kw' data-k='2'>balanced full 4-ary tree of height 3</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số lá ít nhất</span> của một <span class='kw' data-k='2'>cây 4-phân đầy đủ cân bằng có chiều cao 3</span>.</p>",
    "options": {
      "A": "19",
      "B": "13",
      "C": "54",
      "D": "37"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số lá ít nhất của cây \\(m\\)-phân đầy đủ cân bằng chiều cao \\(h\\) là \\(m^{h-1} + (m - 1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(m = 4, h = 3\\): \\(4^{3-1} + (4 - 1) = 16 + 3 = 19\\) lá. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt \"full\" vs \"không full\":</strong> Nếu cây 4-phân cân bằng <em>không yêu cầu full</em> thì số lá tối thiểu là \\(4^{h-1} = 16\\), còn đã là <em>full</em> thì mỗi đỉnh trong phải đủ 4 con nên ít nhất là \\(15 + 4 = 19\\)!</li>\n</ul>"
  },
  {
    "id": 591,
    "code": "[C6-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Nguyên lý bù trừ đếm số chính phương hoặc lập phương \\(\\le 1000\\).",
    "cheat": "• Số chính phương \\(\\le 1000\\): \\(\\lfloor \\sqrt{1000} \\rfloor = 31\\) (vì \\(31^2 = 961\\)).<br>• Số lập phương \\(\\le 1000\\): \\(\\lfloor \\sqrt[3]{1000} \\rfloor = 10\\) (vì \\(10^3 = 1000\\)).<br>• Vừa chính phương vừa lập phương (lũy thừa bậc 6): \\(\\lfloor \\sqrt[6]{1000} \\rfloor = 3\\) (\\(1^6, 2^6=64, 3^6=729\\)).<br>Tổng = \\(31 + 10 - 3 = \\mathbf{38}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers not exceeding 1000</span> that are <span class='kw' data-k='2'>perfect squares or perfect cubes</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương không vượt quá 1000</span> là <span class='kw' data-k='2'>số chính phương hoặc số lập phương</span>?</p>",
    "options": {
      "A": "39",
      "B": "40",
      "C": "41",
      "D": "42",
      "E": "38",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nguyên lý bù trừ: \\(|A \\cup B| = |A| + |B| - |A \\cap B|\\), với \\(A \\cap B\\) là tập các số mũ 6.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(|A| = 31,\\; |B| = 10,\\; |A \\cap B| = |\\{1, 64, 729\\}| = 3\\).</li>\n<li>Tổng = \\(31 + 10 - 3 = 38\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trừ 3 số mũ 6 (chọn 41 ở C):</strong> Các số \\(1, 64, 729\\) vừa là bình phương vừa là lập phương nên bị đếm 2 lần!</li>\n</ul>"
  },
  {
    "id": 592,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra tính đẳng cấu (<em>Isomorphism</em>) giữa hai đồ thị 7 đỉnh.",
    "cheat": "Cả hai đều có 7 đỉnh, 9 cạnh, dãy bậc <code>(3,3,3,3,2,2,2)</code>.<br>Soi phép ánh xạ bảo toàn mọi cạnh:<br><code>D→6, A→7, E→5, G→1, B→4, C→3, F→2</code>.<br>Cả 9 cạnh đều khớp 100% \\(\\implies\\) <strong>ĐẲNG CẤU</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Are these two graphs <span class='kw' data-k='1'>isomorphic</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;gap:14px;justify-content:center;flex-wrap:wrap;align-items:center;\">\n<svg width=\"165\" height=\"145\" viewBox=\"0 0 165 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <polygon points=\"56,22 108,22 140,72 108,122 56,122 24,72\"/>\n    <line x1=\"56\" y1=\"22\" x2=\"82\" y2=\"72\"/><line x1=\"82\" y1=\"72\" x2=\"140\" y2=\"72\"/>\n    <line x1=\"82\" y1=\"72\" x2=\"108\" y2=\"122\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"56\" cy=\"22\" r=\"2.6\"/><circle cx=\"108\" cy=\"22\" r=\"2.6\"/><circle cx=\"24\" cy=\"72\" r=\"2.6\"/>\n    <circle cx=\"82\" cy=\"72\" r=\"2.6\"/><circle cx=\"140\" cy=\"72\" r=\"2.6\"/><circle cx=\"56\" cy=\"122\" r=\"2.6\"/>\n    <circle cx=\"108\" cy=\"122\" r=\"2.6\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"42\" y=\"24\">A</text><text x=\"114\" y=\"24\">B</text><text x=\"10\" y=\"75\">C</text>\n    <text x=\"68\" y=\"76\">D</text><text x=\"146\" y=\"75\">E</text><text x=\"42\" y=\"135\">F</text>\n    <text x=\"112\" y=\"135\">G</text>\n  </g>\n</svg>\n<svg width=\"150\" height=\"145\" viewBox=\"0 0 150 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <rect x=\"26\" y=\"24\" width=\"98\" height=\"98\"/>\n    <line x1=\"26\" y1=\"24\" x2=\"75\" y2=\"122\"/><line x1=\"26\" y1=\"122\" x2=\"75\" y2=\"74\"/>\n    <line x1=\"75\" y1=\"74\" x2=\"124\" y2=\"122\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"26\" cy=\"24\" r=\"2.6\"/><circle cx=\"75\" cy=\"24\" r=\"2.6\"/><circle cx=\"124\" cy=\"24\" r=\"2.6\"/>\n    <circle cx=\"75\" cy=\"74\" r=\"2.6\"/>\n    <circle cx=\"26\" cy=\"122\" r=\"2.6\"/><circle cx=\"75\" cy=\"122\" r=\"2.6\"/><circle cx=\"124\" cy=\"122\" r=\"2.6\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"18\" y=\"16\">1</text><text x=\"72\" y=\"16\">2</text><text x=\"126\" y=\"16\">3</text>\n    <text x=\"82\" y=\"74\">4</text>\n    <text x=\"14\" y=\"128\">5</text><text x=\"72\" y=\"114\">6</text><text x=\"128\" y=\"128\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai đồ thị trên có <span class='kw' data-k='1'>đẳng cấu</span> không?</p>",
    "options": {
      "A": "No",
      "B": "Yes"
    },
    "viOptions": {
      "A": "Không",
      "B": "Có"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tìm song ánh bảo toàn quan hệ kề giữa các đỉnh bậc 3 và bậc 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đặt ánh xạ \\(\\phi\\): <code>A→7, B→4, C→3, D→6, E→5, F→2, G→1</code>.</li>\n<li>Kiểm tra đủ 9 cạnh: <code>AB(74), AC(73), AD(76), BE(45), CF(32), DE(65), DG(61), EG(51), FG(21)</code> đều tồn tại trong hình dưới. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo soi nhanh:</strong> Cả hai đồ thị đều có đúng 1 tam giác (<code>DEG</code> và <code>156</code>), 1 đỉnh bậc 3 kề với 3 đỉnh bậc 3 (<code>D</code> và <code>6</code>), và cặp đỉnh bậc 2 kề nhau (<code>CF</code> và <code>23</code>)!</li>\n</ul>"
  },
  {
    "id": 593,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm tập hợp sinh bởi \\(4, 6 \\in S\\) và đóng với phép lấy đối, phép cộng.",
    "cheat": "Từ <code>4, 6 ∈ S</code>:<br>• <code>-4 ∈ S</code> \\(\\implies 6 + (-4) = \\mathbf{2} \\in S\\)<br>• Cộng và lấy đối liên tiếp số <code>2</code> sẽ sinh ra <strong>tất cả các bội của 2</strong> (\\(\\gcd(4, 6) = 2\\))!<br>\\(\\implies S = \\{a \\in \\mathbb{Z} \\mid a \\text{ chia hết cho } 2\\}\\) \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given the set \\(S \\subseteq \\mathbb{Z}\\) <span class='kw' data-k='1'>defined recursively</span> as follows:<br><strong>Basis step:</strong> \\(4, 6 \\in S\\),<br><strong>Recursive step:</strong> If \\(m, n \\in S\\) then \\(-m \\in S\\) and \\(m + n \\in S\\)<br>Find <span class='kw' data-k='2'>\\(S\\)</span>.</p><p>(i) \\(S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 2\\}\\)<br>(ii) \\(S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 3\\}\\)<br>(iii) \\(S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 4\\}\\)<br>(iv) \\(S = \\{a \\in \\mathbb{Z} \\mid a \\text{ is divisible by } 6\\}\\)</p>",
    "viQ": "<p>Cho tập \\(S \\subseteq \\mathbb{Z}\\) <span class='kw' data-k='1'>định nghĩa đệ quy</span> bởi \\(4, 6 \\in S\\) và nếu \\(m, n \\in S\\) thì \\(-m \\in S,\\; m+n \\in S\\). Tìm <span class='kw' data-k='2'>\\(S\\)</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "None of the other choices is correct",
      "C": "(iv)",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tập con của \\(\\mathbb{Z}\\) chứa \\(a, b\\) và đóng với phép cộng, phép lấy số đối chính là tập bội của \\(\\gcd(a, b)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd(4, 6) = 2\\) nên \\(S = 2\\mathbb{Z}\\), khớp <strong>(i)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo 1 giây:</strong> Gặp bài sinh từ 2 số \\(a, b\\) với \\(-m\\) và \\(m+n\\), đáp án luôn là tập các số chia hết cho <strong>\\(\\gcd(a, b)\\)</strong>!</li>\n</ul>"
  },
  {
    "id": 594,
    "code": "[C1-QUA-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Khai triển lượng từ tồn tại trên miền hữu hạn.",
    "cheat": "Các phần tử \\(x \\ge 0\\) trong miền \\(\\{-2, -1, 0, 1, 2, 3, 4\\}\\) là <code>0, 1, 2, 3, 4</code>.<br>Lượng từ \\(\\exists x\\) khai triển thành phép <strong><code>∨</code></strong>: <strong><code>P(0) ∨ P(1) ∨ P(2) ∨ P(3) ∨ P(4)</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(P(x)\\) be a propositional function on \\(\\{-2, -1, 0, 1, 2, 3, 4\\}\\). Find a proposition that is <span class='kw' data-k='1'>logically equivalent</span> to<br><span class='kw' data-k='2'>\\(\\exists x[(x \\ge 0) \\land P(x)]\\)</span></p><p>(i) \\(P(0) \\lor P(1) \\lor P(2) \\lor P(3) \\lor P(4)\\)<br>(ii) \\(P(0) \\land P(1) \\land P(2) \\land P(3) \\land P(4)\\)<br>(iii) \\(P(-2) \\land P(-1)\\)<br>(iv) \\(P(-2) \\lor P(-1)\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\) trên miền \\(\\{-2, -1, 0, 1, 2, 3, 4\\}\\). Tìm mệnh đề <span class='kw' data-k='1'>tương đương logic</span> với <span class='kw' data-k='2'>\\(\\exists x[(x \\ge 0) \\land P(x)]\\)</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trên miền hữu hạn, \\(\\exists x Q(x)\\) tương đương với phép tuyển (\\(\\lor\\)) trên tất cả các giá trị \\(x\\) thỏa điều kiện.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(x \\ge 0\\) ta lấy \\(x \\in \\{0, 1, 2, 3, 4\\}\\) nối bởi dấu \\(\\lor\\), khớp <strong>(i)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> \\(\\exists\\) dùng dấu <code>∨</code> (loại (ii), (iii)) và điều kiện \\(x \\ge 0\\) (loại (iv)).</li>\n</ul>"
  },
  {
    "id": 595,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm đầu ra của 3 vòng lặp lồng nhau (bẫy gán đè biến <code>p</code>).",
    "cheat": "Nhìn kỹ dòng gán: <code>p := i * j * k;</code> (gán đè trực tiếp, <strong>KHÔNG</strong> phải <code>p := p * ...</code> hay <code>p := p + 1</code>!).<br>Do đó giá trị cuối cùng của <code>p</code> chính là tích ở vòng lặp cuối: \\(i = 3n,\\; j = 2n,\\; k = 4n\\).<br>\\(p = (3n)(2n)(4n) = \\mathbf{24n^3}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>algorithm</span>?</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure product(n: integer)\np:=0;\nfor i:=1 to (3*n) do\n    for j:=1 to (2*n) do\n        for k:=1 to (4*n) do\n            p:=i*j*k;\nPrint(p)</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Đầu ra</span> của <span class='kw' data-k='2'>thuật toán</span> trên là gì?</p>",
    "options": {
      "A": "\\(24n^3\\)",
      "B": "\\(1024n^3\\)",
      "C": "\\((3n)!(2n)!(4n)!\\)",
      "D": "\\(2n^3\\)",
      "E": "\\(4n^3\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì <code>p := i * j * k</code> ghi đè hoàn toàn giá trị cũ của <code>p</code> sau mỗi bước, đầu ra chỉ phụ thuộc vào bộ giá trị cuối cùng của <code>i, j, k</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tại vòng lặp cuối cùng: \\(i = 3n,\\; j = 2n,\\; k = 4n\\).</li>\n<li>\\(p = 3n \\cdot 2n \\cdot 4n = 24n^3\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng nhân tích lũy (chọn C):</strong> Trong code không hề có <code>p := p * ...</code> nên không có giai thừa!</li>\n</ul>"
  },
  {
    "id": 596,
    "code": "[C4-CIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Giải mã mật mã Affine \\(f(p) = (3p + 7) \\bmod 26\\).",
    "cheat": "Thử mã hóa chữ cái đầu của từng đáp án bằng \\(f(p) = (3p + 7) \\bmod 26\\) để ra <code>B (1)</code>:<br>• A <code>H(7)</code>: \\(3(7)+7 = 28 \\equiv 2\\) (<code>C</code>, Loại)<br>• B <code>G(6)</code>: \\(3(6)+7 = 25\\) (<code>Z</code>, Loại)<br>• <strong>C <code>Y(24)</code></strong>: \\(3(24)+7 = 79 \\equiv \\mathbf{1}\\) (<code>B</code>!). Thử tiếp <code>O(14)→23(X), T(19)→12(M), I(8)→5(F)</code> \\(\\to\\) khớp <strong><code>BXMF</code></strong>!<br><strong>Chọn C</strong>!",
    "q": "<p>By using the function<br><span class='kw' data-k='1'>\\(f(p) = (3p + 7) \\bmod 26\\)</span><br>the encrypted version of a message is <code>BXMF</code>. What was the <span class='kw' data-k='2'>original message</span>?</p>",
    "viQ": "<p>Dùng hàm mã hóa <span class='kw' data-k='1'>\\(f(p) = (3p + 7) \\bmod 26\\)</span>, bản mã thu được là <code>BXMF</code>. <span class='kw' data-k='2'>Thông điệp gốc</span> là gì?</p>",
    "options": {
      "A": "HELP",
      "B": "GIUP",
      "C": "YOTI",
      "D": "SAVE",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nghịch đảo của 3 mod 26 là 9 (vì \\(3 \\times 9 = 27 \\equiv 1\\)), nên hàm giải mã là \\(p \\equiv 9(c - 7) \\pmod{26}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>B(1)</code>: \\(9(1 - 7) = -54 \\equiv 24\\) (<code>Y</code>).</li>\n<li><code>X(23)</code>: \\(9(23 - 7) = 144 \\equiv 14\\) (<code>O</code>); <code>M(12)→19(T)</code>; <code>F(5)→8(I)</code> \\(\\implies\\) <code>YOTI</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo trắc nghiệm siêu nhanh:</strong> Thay thẳng chữ cái đầu của từng đáp án vào \\(f(p)\\) xem chữ nào ra <code>B(1)</code> thay vì tìm nghịch đảo!</li>\n</ul>"
  },
  {
    "id": 597,
    "code": "[C4-EXP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính \\(2^{28} \\bmod 19\\) bằng định lý Fermat nhỏ.",
    "cheat": "Theo Fermat nhỏ: \\(2^{18} \\equiv 1 \\pmod{19}\\).<br>Tách \\(2^{28} = 2^{18} \\cdot 2^{10} \\equiv 2^{10} \\pmod{19}\\).<br>• \\(2^5 = 32 \\equiv 13 \\equiv -6 \\pmod{19}\\)<br>• \\(2^{10} \\equiv (-6)^2 = 36 = 19 + \\mathbf{17} \\equiv \\mathbf{17} \\pmod{19}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(2^{28} \\bmod 19\\)</span>.</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(2^{28} \\bmod 19\\)</span>.</p>",
    "options": {
      "A": "18",
      "B": "15",
      "C": "None of the other choices is correct",
      "D": "16",
      "E": "17"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý Fermat nhỏ với số nguyên tố 19: \\(2^{18} \\equiv 1 \\pmod{19}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(2^{28} \\equiv 2^{10} = 1024 \\pmod{19}\\).</li>\n<li>Chia \\(1024 = 19 \\times 53 + 17\\), hoặc tính \\((-6)^2 = 36 \\equiv 17 \\pmod{19}\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo dùng số âm:</strong> \\(2^5 = 32 \\equiv -6 \\pmod{19}\\), bình phương lên ra \\(36 \\equiv 17\\) nhanh hơn nhiều so với chia 1024!</li>\n</ul>"
  },
  {
    "id": 598,
    "code": "[C3-ALG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép nhân trong thuật toán nhân hai ma trận vuông cấp \\(n\\).",
    "cheat": "Ba vòng <code>for</code> lồng nhau đều chạy từ <code>1</code> đến <code>n</code>, mỗi lần làm <strong>1 phép nhân</strong> <code>a_ik * b_kj</code>.<br>Tổng số phép nhân = \\(n^3\\). Với \\(n = 5\\): \\(5^3 = \\mathbf{125}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure NMT(a₁₁, a₁₂, ..., aₙₙ, b₁₁, b₁₂, ..., bₙₙ: integer)\nfor i:=1 to n do\n    for j:=1 to n do\n        c_ij:=0;\nfor i:=1 to n do\n    for j:=1 to n do\n        for k:=1 to n do\n            c_ij:= c_ij + a_ik * b_kj;</pre>\n<p>If \\(n = 5\\), how many <span class='kw' data-k='2'>multiplications</span> are required?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán nhân ma trận</span> trên. Nếu \\(n = 5\\), cần bao nhiêu <span class='kw' data-k='2'>phép nhân</span>?</p>",
    "options": {
      "A": "25",
      "B": "125",
      "C": "1",
      "D": "5",
      "E": "250"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nhân hai ma trận vuông \\(n \\times n\\) chuẩn tốn đúng \\(n^3\\) phép nhân.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 5\\): \\(5 \\times 5 \\times 5 = 125\\) phép nhân. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ:</strong> Nhân ma trận chuẩn \\(n \\times n\\) là \\(n^3\\) phép nhân và \\(n^3\\) phép cộng (tổng \\(2n^3\\), nhưng đề chỉ hỏi <em>multiplications</em> nên là 125)!</li>\n</ul>"
  },
  {
    "id": 599,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện để đồ thị bánh xe \\(W_n\\) có chu trình Euler.",
    "cheat": "Trong đồ thị bánh xe \\(W_n\\) (\\(n &gt; 2\\)), <strong>tất cả \\(n\\) đỉnh vành ngoài đều có bậc 3</strong> (bậc lẻ)!<br>Chu trình Euler yêu cầu <em>mọi đỉnh phải có bậc chẵn</em> \\(\\implies W_n\\) <strong>KHÔNG BAO GIỜ có chu trình Euler</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>For which \\(n &gt; 2\\) does the graph <span class='kw' data-k='1'>\\(W_n\\)</span> have <span class='kw' data-k='2'>Euler circuits</span>?</p>",
    "viQ": "<p>Với những giá trị \\(n &gt; 2\\) nào thì đồ thị bánh xe <span class='kw' data-k='1'>\\(W_n\\)</span> có <span class='kw' data-k='2'>chu trình Euler</span>?</p>",
    "options": {
      "A": "all \\(n &gt; 2\\) and odd",
      "B": "all \\(n &gt; 2\\)",
      "C": "None of the other choices is correct",
      "D": "all \\(n &gt; 2\\) and even"
    },
    "viOptions": {
      "A": "mọi n > 2 lẻ",
      "B": "mọi n > 2",
      "C": "Không có lựa chọn nào đúng",
      "D": "mọi n > 2 chẵn"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Mọi đỉnh vành ngoài của \\(W_n\\) luôn có bậc \\(3\\) (lẻ), nên không tồn tại \\(n > 2\\) nào để \\(W_n\\) có chu trình Euler. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn \\(n\\) chẵn (D):</strong> \\(n\\) chẵn chỉ làm đỉnh tâm bậc chẵn thôi, còn \\(n\\) đỉnh ngoài vẫn mãi mãi bậc 3!</li>\n</ul>"
  },
  {
    "id": 600,
    "code": "[C1-LOG-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Rút gọn biểu thức \\((p \\to q) \\land (p \\to \\neg q)\\).",
    "cheat": "\\((p \\to q) \\land (p \\to \\neg q) \\equiv (\\neg p \\lor q) \\land (\\neg p \\lor \\neg q) \\equiv \\neg p \\lor (q \\land \\neg q) \\equiv \\neg p \\lor F \\equiv \\mathbf{\\neg p}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find a proposition that is <span class='kw' data-k='1'>logically equivalent</span> to<br><span class='kw' data-k='2'>\\((p \\to q) \\land (p \\to \\neg q)\\)</span><br>(i) \\(\\neg q\\) &nbsp; (ii) \\(F\\) &nbsp; (iii) \\(\\neg p\\) &nbsp; (iv) \\(T\\)</p>",
    "viQ": "<p>Tìm mệnh đề <span class='kw' data-k='1'>tương đương logic</span> với <span class='kw' data-k='2'>\\((p \\to q) \\land (p \\to \\neg q)\\)</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đổi kéo theo: \\(p \\to q \\equiv \\neg p \\lor q\\), sau đó dùng luật phân phối ngược.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((\\neg p \\lor q) \\land (\\neg p \\lor \\neg q) \\equiv \\neg p \\lor (q \\land \\neg q) \\equiv \\neg p\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo phản chứng:</strong> Nếu \\(p\\) đúng mà kéo theo cả \\(q\\) và \\(\\neg q\\) thì vô lý, nên bắt buộc \\(p\\) phải sai (\\(\\neg p\\))!</li>\n</ul>"
  }
];
