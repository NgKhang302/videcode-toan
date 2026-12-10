window.DE7_QUESTIONS = [
  {
    "id": 601,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho dãy \\(\\{a_n = 5n\\},\\; n = 1, 2, 3, \\dots\\).",
    "cheat": "Dãy bắt đầu từ \\(n = 1\\) nên cơ sở là <strong>\\(a_1 = 5\\)</strong>, và số sau bằng số trước cộng 5: <strong>\\(a_n = a_{n-1} + 5\\)</strong> (\\(n = 2, 3, \\dots\\)) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>recursive definition</span> of the sequence<br><span class='kw' data-k='2'>\\(\\{a_n = 5n\\},\\; n = 1, 2, 3, \\dots\\)</span></p><p>(i) \\(a_0 = 0,\\; a_n = a_{n-1} + 5\\) for \\(n = 1, 2, 3, \\dots\\)<br>(ii) \\(a_1 = 1,\\; a_n = a_{n-1} + 5\\) for \\(n = 2, 3, \\dots\\)<br>(iii) \\(a_1 = 5,\\; a_{n-1} = a_n + 5\\) for \\(n = 2, 3, \\dots\\)<br>(iv) \\(a_1 = 5,\\; a_n = a_{n-1} + 5\\) for \\(n = 2, 3, \\dots\\)</p>",
    "viQ": "<p>Đưa ra <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho dãy <span class='kw' data-k='2'>\\(\\{a_n = 5n\\},\\; n = 1, 2, 3, \\dots\\)</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "None of the other choices",
      "D": "(iv)",
      "E": "(i)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra đúng chỉ số bắt đầu (\\(n = 1 \\implies a_1 = 5\\)) và chiều truy hồi (\\(a_n\\) theo \\(a_{n-1}\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) có thêm \\(a_0 = 0\\) (miền đề cho từ \\(n = 1\\)).</li>\n<li>(ii) sai ở \\(a_1 = 1\\); (iii) viết ngược \\(a_{n-1} = a_n + 5\\).</li>\n<li>(iv) \\(a_1 = 5,\\; a_n = a_{n-1} + 5\\) chính xác. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn lướt (iii) và (iv):</strong> (iii) viết ngược thành \\(a_{n-1} = a_n + 5\\) (làm dãy giảm dần)!</li>\n</ul>"
  },
  {
    "id": 602,
    "code": "[C10-ISO-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đơn đồ thị không đẳng cấu có 3 đỉnh.",
    "cheat": "Đơn đồ thị 3 đỉnh có tối đa 3 cạnh, tương ứng 4 trường hợp:<br>0 cạnh (3 điểm rời), 1 cạnh, 2 cạnh (đường \\(P_3\\)), 3 cạnh (tam giác \\(K_3\\)).<br>Tổng cộng = <strong><code>4</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>non-isomorphic simple graphs</span> with <span class='kw' data-k='2'>3 vertices</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đơn đồ thị không đẳng cấu</span> với <span class='kw' data-k='2'>3 đỉnh</span>?</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "4",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với 3 đỉnh, số cạnh có thể là \\(0, 1, 2, 3\\), mỗi số cạnh chỉ có đúng 1 lớp đẳng cấu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Liệt kê: 0 cạnh (\\(3K_1\\)), 1 cạnh (\\(K_2 \\cup K_1\\)), 2 cạnh (\\(P_3\\)), 3 cạnh (\\(K_3\\)) \\(\\implies 4\\) đồ thị. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhớ số đơn đồ thị không đẳng cấu theo số đỉnh \\(n\\):</strong> \\(n=1 \\to 1\\), \\(n=2 \\to 2\\), \\(n=3 \\to 4\\), \\(n=4 \\to 11\\)!</li>\n</ul>"
  },
  {
    "id": 603,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số hạng \\(a_4\\) của dãy truy hồi \\(a_n = a_{n-1} - a_{n-2}\\).",
    "cheat": "• \\(a_0 = 3,\\; a_1 = 5\\)<br>• \\(a_2 = 5 - 3 = 2\\)<br>• \\(a_3 = 2 - 5 = -3\\)<br>• \\(a_4 = -3 - 2 = \\mathbf{-5}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>sequence</span><br>\\(a_0 = 3,\\; a_1 = 5,\\; a_n = a_{n-1} - a_{n-2}\\) for \\(n \\ge 2\\).<br>Find <span class='kw' data-k='2'>\\(a_4\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy số</span> \\(a_0 = 3, a_1 = 5, a_n = a_{n-1} - a_{n-2}\\) (\\(n \\ge 2\\)). Tìm <span class='kw' data-k='2'>\\(a_4\\)</span>.</p>",
    "options": {
      "A": "2",
      "B": "-5",
      "C": "4",
      "D": "-3"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tuần tự \\(a_2, a_3, a_4\\) theo công thức \\(a_n = a_{n-1} - a_{n-2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_2 = 2,\\; a_3 = -3,\\; a_4 = -3 - 2 = -5\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Tính chất tuần hoàn chu kỳ 6:</strong> Dãy \\(a_n = a_{n-1} - a_{n-2}\\) luôn có \\(a_3 = -a_0\\) và \\(a_4 = -a_1 = -5\\)!</li>\n</ul>"
  },
  {
    "id": 604,
    "code": "[C10-DEG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra dãy bậc hợp lệ của đơn đồ thị bằng thuật toán Havel–Hakimi.",
    "cheat": "Loại nhanh:<br>• D <code>1,1,1,2,2,2</code>: tổng = 9 (lẻ \\(\\to\\) Loại).<br>• C <code>0,1,2,3,4,5</code>: có đỉnh bậc 5 nối hết 5 đỉnh còn lại nên không thể có đỉnh bậc 0 (Loại).<br>• B <code>2,2,4,4,5,5</code>: hai đỉnh bậc 5 nối hết, bỏ đi còn <code>2,2,0,0</code> trên 4 đỉnh (vô lý!).<br>• <strong>A <code>2, 2, 3, 3, 4, 4</code></strong>: Havel-Hakimi khử dần về <code>0, 0</code> \\(\\implies\\) <strong>Hợp lệ</strong>! <strong>Chọn A</strong>!",
    "q": "<p>Which sequence can be the <span class='kw' data-k='1'>degree sequence</span> of a <span class='kw' data-k='2'>simple graph</span>?</p>",
    "viQ": "<p>Dãy nào sau đây có thể là <span class='kw' data-k='1'>dãy bậc</span> của một <span class='kw' data-k='2'>đơn đồ thị</span>?</p>",
    "options": {
      "A": "2, 2, 3, 3, 4, 4",
      "B": "2, 2, 4, 4, 5, 5",
      "C": "0, 1, 2, 3, 4, 5",
      "D": "1, 1, 1, 2, 2, 2"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Havel–Hakimi hoặc kiểm tra tổng bậc chẵn và tính khả thi của các đỉnh bậc cao nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra A: <code>(4,4,3,3,2,2)</code> \\(\\to\\) <code>(3,2,2,2,1)</code> \\(\\to\\) <code>(1,1,1,1)</code> \\(\\to\\) <code>(0,1,1)</code> \\(\\to\\) <code>(0,0)</code> (Hợp lệ). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại B nhanh:</strong> Trong đơn đồ thị 6 đỉnh, có 2 đỉnh bậc 5 (nối tất cả 5 đỉnh khác) thì 4 đỉnh còn lại sau khi bỏ 2 đỉnh này sẽ giảm bậc đi 2 \\(\\implies\\) <code>2, 2, 0, 0</code> (hai đỉnh bậc 2 không thể nối nhau trong đơn đồ thị)!</li>\n</ul>"
  },
  {
    "id": 605,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm tập hợp có ít phần tử nhất trong các phép toán tập hợp.",
    "cheat": "Tính lực lượng từng tập:<br>• (i) \\(A \\cap B = \\{1, 3, 5, 6\\}\\) (4 phần tử)<br>• (ii) \\(A \\cap C = \\{1, 2, 3, 6\\}\\) (4 phần tử)<br>• <strong>(iii) \\(B - C = \\{5\\}\\) (1 phần tử!)</strong><br>• (iv) \\(B \\cup C = \\{1, 2, 3, 5, 6, 9\\}\\) (6 phần tử)<br><strong>Chọn A</strong>!",
    "q": "<p>Given three sets:<br>\\(A = \\{1, 2, 3, 4, 5, 6\\},\\; B = \\{1, 3, 5, 6, 9\\},\\; C = \\{1, 2, 3, 6, 9\\}\\)<br>Which set has the <span class='kw' data-k='1'>least element</span>?</p><p>(i) \\(A \\cap B\\)<br>(ii) \\(A \\cap C\\)<br>(iii) \\(B - C\\)<br>(iv) \\(B \\cup C\\)</p>",
    "viQ": "<p>Cho 3 tập \\(A, B, C\\). Tập nào có <span class='kw' data-k='1'>ít phần tử nhất</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính trực tiếp số phần tử của từng tập (i)–(iv).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(B - C = \\{1, 3, 5, 6, 9\\} \\setminus \\{1, 2, 3, 6, 9\\} = \\{5\\}\\) chỉ có 1 phần tử, ít nhất trong 4 tập. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý:</strong> Cụm từ <em>least element</em> trong đề này nghĩa là <em>fewest elements</em> (ít phần tử nhất).</li>\n</ul>"
  },
  {
    "id": 606,
    "code": "[C6-INC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Nguyên lý bù trừ đếm số chia hết cho 6 hoặc 9 không vượt quá 100.",
    "cheat": "Chú ý \\(\\operatorname{lcm}(6, 9) = \\mathbf{18}\\) (không phải 54!):<br>\\(\\lfloor 100/6 \\rfloor + \\lfloor 100/9 \\rfloor - \\lfloor 100/18 \\rfloor = 16 + 11 - 5 = \\mathbf{22}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers not exceeding 100</span> are <span class='kw' data-k='2'>divisible by 6 or 9</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương không vượt quá 100</span> <span class='kw' data-k='2'>chia hết cho 6 hoặc 9</span>?</p>",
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
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số chia hết cho cả \\(6\\) và \\(9\\) là bội của \\(\\operatorname{lcm}(6, 9) = 18\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chia hết cho 6: \\(\\lfloor 100/6 \\rfloor = 16\\); chia hết cho 9: \\(\\lfloor 100/9 \\rfloor = 11\\); chia hết cho 18: \\(\\lfloor 100/18 \\rfloor = 5\\).</li>\n<li>Tổng = \\(16 + 11 - 5 = 22\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tích \\(6 \\times 9 = 54\\) làm bội chung (ra 26 ở C):</strong> 6 và 9 không nguyên tố cùng nhau nên \\(\\operatorname{lcm}(6, 9) = 18\\)!</li>\n</ul>"
  },
  {
    "id": 607,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính \\(a_7\\) của dãy \\(a_1 = 1,\\; a_n = a_{n-1} + 2^n\\).",
    "cheat": "\\(a_7 = a_1 + (2^2 + 2^3 + 2^4 + 2^5 + 2^6 + 2^7) = 1 + (4 + 8 + 16 + 32 + 64 + 128) = 1 + 252 = \\mathbf{253}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Given a <span class='kw' data-k='1'>sequence \\(\\{a_n\\}\\)</span> satisfying the <span class='kw' data-k='2'>recurrence relation</span><br>\\(a_1 = 1,\\; a_n = a_{n-1} + 2^n\\) for \\(n = 2, 3, \\dots\\)<br>Find <span class='kw' data-k='3'>\\(a_7\\)</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>dãy \\(\\{a_n\\}\\)</span> thỏa <span class='kw' data-k='2'>hệ thức truy hồi</span> \\(a_1 = 1, a_n = a_{n-1} + 2^n\\). Tìm <span class='kw' data-k='3'>\\(a_7\\)</span>.</p>",
    "options": {
      "A": "249",
      "B": "257",
      "C": "None of the other choices is correct",
      "D": "261",
      "E": "253"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Khai triển truy hồi: \\(a_7 = a_1 + \\sum_{k=2}^7 2^k = 1 + (2^8 - 4)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_7 = 1 + 256 - 4 = 253\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính \\(2^8 - 1 = 255\\) hay \\(257\\):</strong> Vì \\(a_1 = 1\\) chứ không phải \\(2^1 = 2\\), và tổng bắt đầu từ \\(2^2 = 4\\) nên bị hụt \\(4 - 1 = 3\\) so với \\(256\\)!</li>\n</ul>"
  },
  {
    "id": 608,
    "code": "[C1-LOG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu mệnh đề chứa liên từ <code>and</code> và <code>but</code>.",
    "cheat": "<code>\"You don't miss (¬q) and you don't have the flu (¬p) but you still did not pass (¬r)\"</code><br>Cả <code>and</code> lẫn <code>but</code> đều là phép <strong><code>∧</code></strong> \\(\\implies\\) <strong><code>(¬p ∧ ¬q) ∧ ¬r</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the propositions<br>\\(p =\\) \"You have the flu\",<br>\\(q =\\) \"You miss the final examination\", and<br>\\(r =\\) \"You pass this course\".<br><span class='kw' data-k='1'>Express</span> the following sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"You don't miss the final examination and you don't have the flu but you still did not pass this class\".</em></p><p>(i) \\((\\neg p \\land \\neg q) \\to \\neg r\\)<br>(ii) \\((\\neg p \\lor \\neg q) \\land \\neg r\\)<br>(iii) \\((p \\land \\neg q) \\to r\\)<br>(iv) \\((\\neg p \\land \\neg q) \\land \\neg r\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Biểu diễn</span> câu trên thành <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Câu khẳng định ba sự việc cùng xảy ra nối bằng <code>and</code> và <code>but</code> sử dụng toàn bộ phép hội \\(\\land\\) (không có <code>If...then</code> nên không dùng \\(\\to\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg q \\land \\neg p \\land \\neg r \\equiv (\\neg p \\land \\neg q) \\land \\neg r\\), khớp <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (i) (B):</strong> Câu không có <code>If...then</code> nên không được dùng phép kéo theo \\(\\to\\)!</li>\n</ul>"
  },
  {
    "id": 609,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm số nguyên \\(n\\) nhỏ nhất sao cho \\(f(x) = x^2 \\log x - x(\\log x)^2 = O(x^n)\\).",
    "cheat": "Số hạng lớn nhất là \\(x^2 \\log x\\):<br>• Với \\(n = 2\\): \\(\\frac{x^2 \\log x}{x^2} = \\log x \\to \\infty\\) (không bị chặn \\(\\to\\) Loại!).<br>• Với \\(n = 3\\): \\(\\frac{x^2 \\log x}{x^3} = \\frac{\\log x}{x} \\to 0\\) (bị chặn \\(\\to\\) Đúng!).<br>\\(\\implies n_{\\min} = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>smallest integer \\(n\\)</span> such that the following function is <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.<br>\\(f(x) = x^2 \\log x - x(\\log x)^2\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>số nguyên \\(n\\) nhỏ nhất</span> sao cho hàm \\(f(x) = x^2 \\log x - x(\\log x)^2\\) là <span class='kw' data-k='2'>\\(O(x^n)\\)</span>.</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "None of the other choices is correct",
      "D": "1"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì \\(\\log x\\) tăng chậm hơn mọi lũy thừa \\(x^\\epsilon\\) (\\(\\epsilon > 0\\)) nhưng vẫn lớn hơn hằng số, nên \\(x^2 \\log x\\) không là \\(O(x^2)\\) mà là \\(O(x^3)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lim_{x \\to \\infty} \\frac{f(x)}{x^2} = \\infty\\) (loại \\(n = 2\\)); \\(\\lim_{x \\to \\infty} \\frac{f(x)}{x^3} = 0\\) (thỏa \\(n = 3\\)). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn \\(n = 2\\) (A):</strong> \\(x^2 \\log x\\) luôn lớn hơn \\(C x^2\\) khi \\(x\\) lớn, nên bắt buộc phải nâng mũ lên \\(n = 3\\)!</li>\n</ul>"
  },
  {
    "id": 610,
    "code": "[C4-LCM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm \\(\\operatorname{lcm}(a, b)\\) từ tích \\(a \\cdot b\\) và \\(\\gcd(a, b)\\).",
    "cheat": "\\(\\operatorname{lcm} = \\frac{2^6 3^7 5^2 7^3}{2^2 3^3 5} = 2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3 = 16 \\times 81 \\times 5 \\times 343 = 6480 \\times 343 = \\mathbf{2{,}222{,}640}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>If the <span class='kw' data-k='1'>product of two integers</span> is \\(2^6 3^7 5^2 7^3\\) and their <span class='kw' data-k='2'>greatest common divisor</span> is \\(2^2 3^3 5\\), then their <span class='kw' data-k='3'>least common multiple</span> is ____________</p>",
    "viQ": "<p>Nếu <span class='kw' data-k='1'>tích hai số nguyên</span> là \\(2^6 3^7 5^2 7^3\\) và <span class='kw' data-k='2'>ƯCLN</span> là \\(2^2 3^3 5\\), thì <span class='kw' data-k='3'>BCNN</span> là ____________</p>",
    "options": {
      "A": "3,333,960",
      "B": "None of the other choices",
      "C": "2,222,640",
      "D": "1,968,300",
      "E": "3,111,696"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\operatorname{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\operatorname{lcm} = 2^4 \\cdot 3^4 \\cdot 5 \\cdot 7^3 = 80 \\times 81 \\times 343 = 6480 \\times 343 = 2{,}222{,}640\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ cực nhanh:</strong> Số phải tận cùng <code>0</code> (có \\(2\\cdot 5\\), loại E), không chia hết cho 25 (chỉ có \\(5^1\\), loại D), và \\(6480 \\times 343 \\approx 2.2\\) triệu (chọn C)!</li>\n</ul>"
  },
  {
    "id": 611,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Giải mã tập hợp từ chuỗi bit <code>11 0100 1011</code>.",
    "cheat": "Áp chuỗi <code>11 0100 1011</code> lên <code>a b c d e f g h i j</code>:<br><code>1(a) 1(b) 0(c) 1(d) 0(e) 0(f) 1(g) 0(h) 1(i) 1(j)</code><br>\\(\\implies\\) <strong><code>{a, b, d, g, i, j}</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(U = \\{a, b, c, d, e, f, g, h, i, j\\}\\).<br>The <span class='kw' data-k='1'>set represented by the bit string <code>11 0100 1011</code></span> is____________</p>",
    "viQ": "<p>Cho \\(U = \\{a..j\\}\\). <span class='kw' data-k='1'>Tập hợp biểu diễn bởi chuỗi bit <code>11 0100 1011</code></span> là gì?</p>",
    "options": {
      "A": "\\(\\{a, b, e, g, i, j\\}\\)",
      "B": "\\(\\{a, b, d, f, h, j\\}\\)",
      "C": "\\(\\{a, b, d, g, i, j\\}\\)",
      "D": "\\(\\{a, b, d, g, h, i\\}\\)",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lấy các phần tử tương ứng với các vị trí có bit bằng 1 theo thứ tự trong \\(U\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các bit 1 ở vị trí 1, 2, 4, 7, 9, 10 ứng với <code>a, b, d, g, i, j</code>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 2 bit cuối:</strong> Đuôi <code>11</code> nghĩa là có cả <code>i, j</code> (loại B, D); vị trí 4 là <code>d</code> (loại A).</li>\n</ul>"
  },
  {
    "id": 612,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Định nghĩa đệ quy cho tập tất cả số nguyên chia hết cho 3.",
    "cheat": "Tập <strong>tất cả số nguyên</strong> (gồm cả <code>0</code> và số âm) chia hết cho 3:<br>Từ <code>3 ∈ S</code> và quy tắc <strong><code>a, b ∈ S ⇒ a - b ∈ S</code></strong>:<br>• \\(3 - 3 = 0 \\in S\\)<br>• \\(0 - 3 = -3 \\in S\\)<br>• \\(3 - (-3) = 6 \\in S\\), v.v. (sinh đủ mọi bội của 3!)<br>\\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set of <span class='kw' data-k='2'>all integers divisible by 3</span>.</p><p>(i) \\(3, -3 \\in S\\), and if \\(a \\in S\\) then \\(3a \\in S\\)<br>(ii) \\(3 \\in S\\), and if \\(a, b \\in S\\) then \\(a - b \\in S\\)<br>(iii) \\(3 \\in S\\), and if \\(a, b \\in S\\) then \\(a + b \\in S\\)<br>(iv) \\(3 \\in S\\), and if \\(a \\in S\\) then \\(3a \\in S\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập <span class='kw' data-k='2'>tất cả các số nguyên chia hết cho 3</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "None of the other choices is correct",
      "E": "(iv)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép trừ \\(a - b\\) từ một phần tử \\(3 \\in S\\) sinh ra được cả \\(0 = 3 - 3\\), số âm \\(-3 = 0 - 3\\), và phép cộng \\(a + b = a - (0 - b)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i), (iv) chỉ sinh ra \\(\\pm 3^k\\) (thiếu 6, 12, ...).</li>\n<li>(iii) chỉ sinh ra số dương \\(\\{3, 6, 9, \\dots\\}\\) (thiếu 0 và số âm).</li>\n<li>(ii) sinh ra đúng toàn bộ \\(3\\mathbb{Z}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) (A):</strong> Phép cộng \\(a + b\\) từ <code>3</code> không bao giờ tạo ra số <code>0</code> và các số âm!</li>\n</ul>"
  },
  {
    "id": 613,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Nhận diện quy tắc suy luận tam đoạn luận rời (<em>Disjunctive Syllogism</em>).",
    "cheat": "<code>\"X is either odd (q) or even (p). Assume X is not even (¬p). Then X is odd (q).\"</code><br>Dạng \\([(p \\lor q) \\land \\neg p] \\to q\\) \\(\\implies\\) <strong><code>Disjunctive syllogism</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Recall some <span class='kw' data-k='1'>rules of inference</span></p>\n<table style=\"border-collapse:collapse;margin:8px 0;font-size:13px;width:100%;max-width:460px;\">\n<thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:5px 8px;text-align:left;\">Rule</th><th style=\"border:1px solid #cbd5e1;padding:5px 8px;text-align:left;\">Formula</th></tr></thead>\n<tbody>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Modus ponens</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\(p \\land (p \\to q) \\to q\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Modus tollens</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\(\\neg q \\land (p \\to q) \\to \\neg p\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Hypothetical syllogism</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\((p \\to q) \\land (q \\to r) \\to (p \\to r)\\)</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">Disjunctive syllogism</td><td style=\"border:1px solid #cbd5e1;padding:5px 8px;\">\\([(p \\lor q) \\land \\neg p] \\to q\\)</td></tr>\n</tbody>\n</table>\n<p>Determine the <span class='kw' data-k='2'>rule used</span> by the following argument<br><em>\"The number X is either odd or even. Assume X is not even. Then X is odd.\"</em></p>",
    "viQ": "<p>Xác định <span class='kw' data-k='2'>quy tắc suy luận</span> được dùng trong lập luận: <em>\"Số X hoặc lẻ hoặc chẵn. Giả sử X không chẵn. Vậy X lẻ.\"</em></p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Disjunctive syllogism",
      "C": "Modus ponens",
      "D": "Hypothetical syllogism",
      "E": "Modus tollens"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tam đoạn luận rời (<em>Disjunctive syllogism</em>): từ \\(p \\lor q\\) và \\(\\neg p\\) suy ra \\(q\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><em>\"either odd or even\"</em> là phép tuyển (\\(p \\lor q\\)), phủ định một vế (\\(\\neg p\\)) để kết luận vế còn lại (\\(q\\)) \\(\\implies\\) Disjunctive syllogism. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Thấy câu có <code>either ... or ...</code> là chọn ngay <em>Disjunctive syllogism</em>!</li>\n</ul>"
  },
  {
    "id": 614,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ tồn tại \"Một sinh viên khoa Kinh doanh không biết tiếng Nga hoặc không biết Java\".",
    "cheat": "<code>Some student of Business</code> \\(\\implies \\exists x (F(x) \\land \\dots)\\)<br><code>either can't speak Russian, or doesn't know Java</code> \\(\\implies (\\neg J(x) \\lor \\neg R(x))\\)<br>Ghép lại: <strong><code>∃x (F(x) ∧ (¬J(x) ∨ ¬R(x)))</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(x\\) represent a student of the university.<br>Let \\(F(x) =\\) \"\\(x\\) is a student of the Business department\",<br>\\(J(x) =\\) \"\\(x\\) knows computer language Java\",<br>\\(R(x) =\\) \"\\(x\\) can speak Russian\".<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Some student of the Business department either can't speak Russian, or doesn't know Java\"</em></p><p>(i) \\(\\forall x(F(x) \\to (\\neg J(x) \\lor \\neg R(x)))\\)<br>(ii) \\(\\forall x(F(x) \\to (\\neg J(x) \\land \\neg R(x)))\\)<br>(iii) \\(\\exists x(F(x) \\land (\\neg J(x) \\lor \\neg R(x)))\\)<br>(iv) \\(\\exists x(F(x) \\lor (\\neg J(x) \\land \\neg R(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Có sinh viên khoa Kinh doanh không biết tiếng Nga hoặc không biết Java\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(iv)",
      "D": "(i)",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với lượng từ tồn tại (<code>Some</code>), điều kiện giới hạn miền \\(F(x)\\) luôn kết hợp bằng phép hội \\(\\land\\): \\(\\exists x(F(x) \\land \\dots)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists x(F(x) \\land (\\neg J(x) \\lor \\neg R(x)))\\), khớp <strong>(iii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ:</strong> Thấy <code>Some</code> là dùng \\(\\exists x (F(x) \\land \\dots)\\) (chỉ có (iii) đúng cấu trúc!).</li>\n</ul>"
  },
  {
    "id": 615,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm kết luận KHÔNG suy ra được từ các tiền đề.",
    "cheat": "Từ (1) và (2): chơi cầu lông (Đúng, A). Từ (3): thắng giải (Đúng, E). Từ (3)+(4): nếu chơi cầu lông thì mua xe hơi (Đúng, D).<br><strong>C <code>I will not buy a motor-cycle</code></strong>: Tiền đề nói <em>mua xe hơi (car)</em>, không có thông tin nào cấm mua xe máy! \\(\\implies\\) <strong>Không suy ra được</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>premises</span><br>(1) I will either play badminton or I will get sick<br>(2) I am not sick<br>(3) If I play badminton then I will win the prize<br>(4) If I win the prize then I will buy a car<br>Which <span class='kw' data-k='2'>conclusion can NOT be drawn</span>?</p>",
    "viQ": "<p>Cho 4 <span class='kw' data-k='1'>tiền đề</span> trên. <span class='kw' data-k='2'>Kết luận nào KHÔNG thể rút ra</span>?</p>",
    "options": {
      "A": "I played badminton",
      "B": "None of the other choices is correct",
      "C": "I will not buy a motor-cycle",
      "D": "If I play badminton then I will buy a car",
      "E": "I won the prize"
    },
    "viOptions": {
      "A": "Tôi đã chơi cầu lông",
      "B": "Không có lựa chọn nào đúng",
      "C": "Tôi sẽ không mua xe máy",
      "D": "Nếu tôi chơi cầu lông thì tôi sẽ mua xe hơi",
      "E": "Tôi đã thắng giải"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng Disjunctive Syllogism, Modus Ponens và Hypothetical Syllogism trên các tiền đề.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(1) &amp; (2) \\(\\implies\\) chơi cầu lông (A đúng); (3) \\(\\implies\\) thắng giải (E đúng); (3) &amp; (4) \\(\\implies\\) nếu chơi cầu lông thì mua xe hơi (D đúng).</li>\n<li>Tiền đề không nhắc gì tới xe máy nên C không suy ra được. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Đáp án nào nhắc tới đối tượng lạ (<code>motor-cycle</code>) không có trong tiền đề là đáp án cần tìm!</li>\n</ul>"
  },
  {
    "id": 616,
    "code": "[C11-BFS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Trees</em>)",
    "topic": "Chiều cao của cây khung DFS của đồ thị bánh xe \\(W_n\\) bắt đầu tại đỉnh trung tâm.",
    "cheat": "Trong bánh xe \\(W_n\\) (1 đỉnh trung tâm nối với chu trình \\(C_n\\)):<br>DFS từ đỉnh tâm đi xuống 1 đỉnh trên vành, rồi đi một mạch quanh hết \\(n - 1\\) cạnh của vành \\(C_n\\)!<br>Tổng chiều dài đường đi từ gốc tới lá = \\(1 + (n - 1) = \\mathbf{n}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>height of a DFS spanning tree</span> of the <span class='kw' data-k='2'>wheel graph \\(W_n\\)</span> starting at the <span class='kw' data-k='3'>central vertex</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao của cây khung DFS</span> của <span class='kw' data-k='2'>đồ thị bánh xe \\(W_n\\)</span> khi bắt đầu từ <span class='kw' data-k='3'>đỉnh trung tâm</span> là bao nhiêu?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "\\(n - 1\\)",
      "C": "1",
      "D": "\\(n\\)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị bánh xe \\(W_n\\) có \\(n + 1\\) đỉnh (1 đỉnh trung tâm + \\(n\\) đỉnh vành). Mọi cây khung đều có \\(n\\) cạnh.</li>\n<li>DFS đi sâu tối đa qua tất cả \\(n + 1\\) đỉnh tạo thành một đường đi đơn (Hamiltonian path) độ dài \\(n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ đỉnh tâm (mức 0), DFS thăm đỉnh vành đầu tiên (mức 1), rồi đi dọc theo \\(n - 1\\) đỉnh còn lại trên chu trình vành cho đến mức \\(n\\).</li>\n<li>Chiều cao cây khung DFS là \\(n\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang BFS (C):</strong> BFS từ đỉnh tâm của \\(W_n\\) có chiều cao là <code>1</code> (vì tâm nối trực tiếp với mọi đỉnh vành), còn DFS thì đi sâu hết vòng thành <code>n</code>!</li>\n</ul>"
  },
  {
    "id": 617,
    "code": "[C4-BAS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đổi số thập phân \\((2019)_{10}\\) sang hệ thập lục phân (hệ 16).",
    "cheat": "Chia liên tiếp cho 16:<br>• \\(2019 = 16 \\times 126 + \\mathbf{3}\\)<br>• \\(126 = 16 \\times 7 + \\mathbf{14}\\) (\\(14 = \\mathbf{E}\\))<br>• \\(7 = 16 \\times 0 + \\mathbf{7}\\)<br>Đọc ngược từ dưới lên: <strong><code>(7E3)₁₆</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>hexadecimal expansion</span> of \\((2019)_{10}\\).</p><p>(i) \\((7C3)_{16}\\)<br>(ii) \\((7E3)_{16}\\)<br>(iii) \\((7B3)_{16}\\)<br>(iv) \\((7D3)_{16}\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu diễn hệ thập lục phân (cơ số 16)</span> của \\((2019)_{10}\\).</p>",
    "options": {
      "A": "(iii)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(i)",
      "E": "(ii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chia liên tiếp cho 16 và lấy các số dư theo thứ tự ngược lại (với \\(10=A, 11=B, 12=C, 13=D, 14=E, 15=F\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(2019 = 126 \\times 16 + 3\\); \\(126 = 7 \\times 16 + 14\\) (chữ số <code>E</code>); \\(7 = 0 \\times 16 + 7\\).</li>\n<li>Kết quả: \\((7E3)_{16}\\), khớp <strong>(ii)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Kiểm tra ngược siêu nhanh:</strong> \\(7 \\times 256 + 14 \\times 16 + 3 = 1792 + 224 + 3 = 2019\\). Chuẩn xác!</li>\n</ul>"
  },
  {
    "id": 618,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ tồn tại \"Có sinh viên khoa Kinh doanh biết tiếng Nga và biết Java\".",
    "cheat": "<code>There is a student of the Business department</code> \\(\\implies \\exists x (F(x) \\land \\dots)\\)<br><code>who can speak Russian, and knows Java</code> \\(\\implies (J(x) \\land R(x))\\)<br>Ghép lại: <strong><code>∃x(F(x) ∧ (J(x) ∧ R(x)))</code></strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(x\\) represent a student of the university.<br>Let \\(F(x) =\\) \"\\(x\\) is a student of the Business department\",<br>\\(J(x) =\\) \"\\(x\\) knows computer language Java\",<br>\\(R(x) =\\) \"\\(x\\) can speak Russian\".<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"There is a student of the Business department who can speak Russian, and knows Java\"</em></p><p>(i) \\(\\forall x(F(x) \\to (J(x) \\land R(x)))\\)<br>(ii) \\(\\exists x(F(x) \\land (J(x) \\land R(x)))\\)<br>(iii) \\(\\exists x(F(x) \\to (J(x) \\land R(x)))\\)<br>(iv) \\(\\forall x(F(x) \\land (J(x) \\land R(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Có một sinh viên khoa Kinh doanh biết nói tiếng Nga và biết Java\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "None of the other choices is correct",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với lượng từ tồn tại (<code>There is...</code>), luôn kết hợp vị từ giới hạn miền \\(F(x)\\) bằng phép hội \\(\\land\\), tuyệt đối không dùng \\(\\to\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists x(F(x) \\land (J(x) \\land R(x)))\\), khớp <strong>(ii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) (E):</strong> Dùng \\(\\exists x(F(x) \\to \\dots)\\) sẽ đúng một cách vô nghĩa chỉ cần tồn tại 1 sinh viên khoa khác!</li>\n</ul>"
  },
  {
    "id": 619,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra chu trình Hamilton trên hai đồ thị \\(X\\) (\\(C_4\\)) và \\(Y\\) (\\(Q_3\\)).",
    "cheat": "• Hình <strong>X</strong> là chu trình \\(C_4\\) (4 đỉnh, bậc 2) \\(\\implies\\) chính nó là chu trình Hamilton! (Có)<br>• Hình <strong>Y</strong> là đồ thị lập phương \\(Q_3\\) (8 đỉnh, mỗi đỉnh bậc 3) \\(\\implies\\) có chu trình Hamilton đi qua cả 8 đỉnh! (Có)<br>\\(\\implies\\) <strong>Cả X và Y</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which of the following graphs have <span class='kw' data-k='1'>Hamilton circuits</span>?</p>\n<div style=\"display:flex;gap:24px;flex-wrap:wrap;align-items:center;margin:8px 0;\">\n<svg width=\"120\" height=\"120\" viewBox=\"0 0 120 120\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <polygon points=\"25,20 95,20 95,80 25,80\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <circle cx=\"25\" cy=\"20\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"95\" cy=\"20\" r=\"4\" fill=\"#0f172a\"/>\n  <circle cx=\"95\" cy=\"80\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"25\" cy=\"80\" r=\"4\" fill=\"#0f172a\"/>\n  <text x=\"60\" y=\"108\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">X</text>\n</svg>\n<svg width=\"140\" height=\"120\" viewBox=\"0 0 140 120\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <rect x=\"25\" y=\"30\" width=\"60\" height=\"55\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <rect x=\"55\" y=\"12\" width=\"60\" height=\"55\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"25\" y1=\"30\" x2=\"55\" y2=\"12\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"85\" y1=\"30\" x2=\"115\" y2=\"12\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"85\" y1=\"85\" x2=\"115\" y2=\"67\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"25\" y1=\"85\" x2=\"55\" y2=\"67\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <circle cx=\"25\" cy=\"30\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"85\" cy=\"30\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"85\" cy=\"85\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"25\" cy=\"85\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"55\" cy=\"12\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"115\" cy=\"12\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"115\" cy=\"67\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"55\" cy=\"67\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"70\" y=\"108\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Y</text>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị nào sau đây có <span class='kw' data-k='1'>chu trình Hamilton</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "X and Y",
      "C": "Y",
      "D": "X"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "X và Y"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chu trình Hamilton là chu trình đi qua mỗi đỉnh đúng một lần.</li>\n<li>Mọi đồ thị chu trình \\(C_n\\) (\\(n \\ge 3\\)) và đồ thị lập phương \\(Q_n\\) (\\(n \\ge 2\\)) đều có chu trình Hamilton.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>X</strong> (\\(C_4\\)): tự nó là 1 chu trình Hamilton 4 đỉnh.</li>\n<li><strong>Y</strong> (\\(Q_3\\)): có chu trình Hamilton 8 đỉnh (theo thứ tự mã Gray 3 bit: 000–001–011–010–110–111–101–100–000). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo phân biệt Euler vs Hamilton:</strong> Euler cần bậc chẵn (nên \\(Q_3\\) không có Euler vì bậc 3 lẻ), nhưng Hamilton thì \\(Q_3\\) vẫn có bình thường!</li>\n</ul>"
  },
  {
    "id": 620,
    "code": "[C3-CMP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Độ phức tạp theo số phép so sánh của vòng lặp đếm số âm.",
    "cheat": "Vòng lặp <code>for i := 1 to n</code> chạy đúng \\(n\\) lần.<br>Mỗi lần thực hiện 1 phép so sánh <code>if a_i &lt; 0</code> (và thêm điều kiện dừng vòng <code>for</code>, tối đa \\(2n + 1\\) phép).<br>\\(\\implies\\) Tuyến tính <strong><code>O(n)</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>big-O estimate</span> for the <span class='kw' data-k='2'>number of comparisons</span> used by the following algorithm.</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">k := 0\nfor i := 1 to n do\n    if a_i &lt; 0 then k := k + 1</pre><p>(i) \\(O(n)\\)<br>(ii) \\(O(n^2)\\)<br>(iii) \\(O(\\log n)\\)</p>",
    "viQ": "<p>Đưa ra <span class='kw' data-k='1'>đánh giá Big-O</span> cho <span class='kw' data-k='2'>số phép so sánh</span> được dùng bởi thuật toán trên.</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một vòng lặp đơn chạy từ \\(1\\) đến \\(n\\) thực hiện số phép toán tỉ lệ thuận với \\(n\\), có độ phức tạp \\(O(n)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vòng lặp chạy \\(n\\) lần, mỗi lần làm hằng số phép so sánh \\(\\implies O(n)\\), khớp <strong>(i)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 1 giây:</strong> Chỉ có 1 vòng <code>for 1 to n</code> không lồng nhau \\(\\implies\\) chắc chắn là \\(O(n)\\)!</li>\n</ul>"
  },
  {
    "id": 621,
    "code": "[C2-FUN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tính giá trị biểu thức hàm sàn và hàm trần lồng nhau.",
    "cheat": "• \\(\\lfloor 1/3 \\rfloor = \\mathbf{0}\\)<br>• \\(\\lceil 1/2 \\rceil = \\mathbf{1}\\)<br>• Bên trong dấu trần ngoài: \\(0 + 1 + 1/2 = 1.5\\)<br>• \\(\\lceil 1.5 \\rceil = \\mathbf{2}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>value</span> of \\(\\lceil \\lfloor 1/3 \\rfloor + \\lceil 1/2 \\rceil + 1/2 \\rceil\\)?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Giá trị</span> của \\(\\lceil \\lfloor 1/3 \\rfloor + \\lceil 1/2 \\rceil + 1/2 \\rceil\\) là bao nhiêu?</p>",
    "options": {
      "A": "0",
      "B": "3",
      "C": "1",
      "D": "2",
      "E": "None of the above"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor x \\rfloor\\) (floor): làm tròn xuống số nguyên gần nhất \\(\\le x\\).</li>\n<li>\\(\\lceil x \\rceil\\) (ceiling): làm tròn lên số nguyên gần nhất \\(\\ge x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor 1/3 \\rfloor = 0\\) và \\(\\lceil 1/2 \\rceil = 1\\).</li>\n<li>\\(\\lceil 0 + 1 + 1/2 \\rceil = \\lceil 1.5 \\rceil = 2\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận nhầm dấu ngoặc:</strong> Ký hiệu mở trên \\(\\lceil \\dots \\rceil\\) là trần (làm tròn lên), mở dưới \\(\\lfloor \\dots \\rfloor\\) là sàn (làm tròn xuống).</li>\n</ul>"
  },
  {
    "id": 622,
    "code": "[C4-GCD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đếm số phép chia trong thuật toán Euclid tìm \\(\\gcd(201, 111)\\).",
    "cheat": "Đếm từng bước chia lấy dư (<code>mod</code>):<br>1. \\(201 \\bmod 111 = 90\\)<br>2. \\(111 \\bmod 90 = 21\\)<br>3. \\(90 \\bmod 21 = 6\\)<br>4. \\(21 \\bmod 6 = 3\\)<br>5. \\(6 \\bmod 3 = 0\\) (dừng!)<br>Tổng cộng: <strong><code>5</code></strong> phép chia \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>divisions</span> are used by the <span class='kw' data-k='2'>Euclidean algorithm</span> to find \\(\\operatorname{GCD}(201, 111)\\)?</p>",
    "viQ": "<p>Thuật toán <span class='kw' data-k='2'>Euclid</span> thực hiện bao nhiêu <span class='kw' data-k='1'>phép chia</span> để tìm \\(\\operatorname{GCD}(201, 111)\\)?</p>",
    "options": {
      "A": "8",
      "B": "5",
      "C": "7",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lần thực hiện \\(r = a \\bmod b\\) trong vòng lặp <code>while b != 0</code> tính là 1 phép chia, cho đến khi số dư bằng 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(1) \\(201 = 1\\cdot 111 + 90\\); (2) \\(111 = 1\\cdot 90 + 21\\); (3) \\(90 = 4\\cdot 21 + 6\\); (4) \\(21 = 3\\cdot 6 + 3\\); (5) \\(6 = 2\\cdot 3 + 0\\).</li>\n<li>Tổng cộng 5 phép chia. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ đếm cả phép chia cuối ra dư 0:</strong> Phép chia \\(6 \\bmod 3 = 0\\) vẫn là 1 phép chia để thuật toán biết đã dừng!</li>\n</ul>"
  },
  {
    "id": 623,
    "code": "[C10-DEG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số đỉnh ít nhất của đơn đồ thị có 20 cạnh.",
    "cheat": "Đơn đồ thị \\(n\\) đỉnh có tối đa \\(\\binom{n}{2} = \\frac{n(n-1)}{2}\\) cạnh:<br>• \\(n = 6 \\implies \\frac{6\\times 5}{2} = 15 < 20\\) (Thiếu!)<br>• \\(n = 7 \\implies \\frac{7\\times 6}{2} = 21 \\ge 20\\) (Đủ!)<br>\\(\\implies n_{\\min} = \\mathbf{7}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>minimum number of vertices</span> of a <span class='kw' data-k='2'>simple graph</span> with <span class='kw' data-k='3'>20 edges</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Số đỉnh tối thiểu</span> của một <span class='kw' data-k='2'>đơn đồ thị</span> có <span class='kw' data-k='3'>20 cạnh</span> là bao nhiêu?</p>",
    "options": {
      "A": "8",
      "B": "7",
      "C": "6",
      "D": "10",
      "E": "5",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đơn đồ thị \\(n\\) đỉnh có số cạnh tối đa bằng số cạnh của đồ thị đầy đủ \\(K_n\\), tức là \\(\\frac{n(n-1)}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Giải bất phương trình \\(\\frac{n(n-1)}{2} \\ge 20 \\iff n(n-1) \\ge 40\\).</li>\n<li>Thử \\(n = 6 \\implies 30 < 40\\) (loại); \\(n = 7 \\implies 42 \\ge 40\\) (thỏa). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhẩm 1 giây:</strong> Nhân đôi số cạnh (\\(20 \\times 2 = 40\\)), tìm tích hai số liên tiếp \\(\\ge 40\\) là \\(7 \\times 6 = 42 \\implies n = 7\\)!</li>\n</ul>"
  },
  {
    "id": 624,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định chân trị của hai mệnh đề lượng từ về tính chẵn lẻ trên tập số nguyên.",
    "cheat": "• <strong>(i)</strong> \"Nếu \\(x\\) chẵn thì \\(x + 1\\) chẵn\" \\(\\implies\\) <strong>SAI</strong> (ví dụ \\(x = 2\\) chẵn nhưng \\(3\\) lẻ).<br>• <strong>(ii)</strong> \"\\(x\\) chẵn \\(\\iff x^2\\) chẵn\" \\(\\implies\\) <strong>ĐÚNG</strong> (vì \\(x\\) chẵn \\(\\iff x^2\\) chẵn với mọi số nguyên \\(x\\)).<br>\\(\\implies\\) <strong>Chỉ có (ii) đúng</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(P(x)\\) be the statement \"\\(x\\) is an <span class='kw' data-k='1'>even number</span>\", where the domain consists of <span class='kw' data-k='2'>all integers</span>.<br>Consider the two statements:<br>(i) \\(\\forall x(P(x) \\to P(x+1))\\)<br>(ii) \\(\\forall x(P(x) \\leftrightarrow P(x^2))\\)<br>Which statement is <span class='kw' data-k='3'>true</span>?</p>",
    "viQ": "<p>Cho \\(P(x)\\) là mệnh đề \"\\(x\\) là <span class='kw' data-k='1'>số chẵn</span>\" trên <span class='kw' data-k='2'>tập số nguyên</span>. Mệnh đề nào <span class='kw' data-k='3'>đúng</span>?</p>",
    "options": {
      "A": "Only (ii) is true.",
      "B": "Neither (i) nor (ii) is true.",
      "C": "Both (i) and (ii) are true.",
      "D": "Only (i) is true."
    },
    "viOptions": {
      "A": "Chỉ có (ii) đúng.",
      "B": "Cả (i) và (ii) đều sai.",
      "C": "Cả (i) và (ii) đều đúng.",
      "D": "Chỉ có (i) đúng."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với số nguyên \\(x\\): \\(x\\) chẵn khi và chỉ khi \\(x^2\\) chẵn (cơ sở của phép chứng minh phản chứng quen thuộc).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai với \\(x = 2\\): \\(P(2)\\) đúng nhưng \\(P(3)\\) sai.</li>\n<li>(ii) Đúng với mọi \\(x \\in \\mathbb{Z}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý dấu tương đương \\(\\leftrightarrow\\):</strong> Chẵn \\(\\implies\\) bình phương chẵn, và lẻ \\(\\implies\\) bình phương lẻ, nên cả hai vế của \\(\\leftrightarrow\\) luôn cùng chân trị!</li>\n</ul>"
  },
  {
    "id": 625,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Divide and Conquer</em>)",
    "topic": "Nhận diện thuật toán KHÔNG thuộc nhóm chia để trị (<em>Divide-and-Conquer</em>).",
    "cheat": "• <strong>Merge sort</strong>, <strong>Binary search</strong>, <strong>Finding max and min</strong> (chia đôi mảng) đều là <em>Divide-and-Conquer</em>.<br>• <strong>Bubble sort</strong> (sắp xếp nổi bọt) dùng hai vòng lặp lồng nhau so sánh kề nhau \\(O(n^2)\\) \\(\\implies\\) <strong>KHÔNG</strong> phải chia để trị \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which of the following algorithms does <span class='kw' data-k='1'>NOT belong</span> to the <span class='kw' data-k='2'>divide-and-conquer</span> approach?</p>",
    "viQ": "<p>Thuật toán nào sau đây <span class='kw' data-k='1'>KHÔNG thuộc</span> phương pháp <span class='kw' data-k='2'>chia để trị</span>?</p>",
    "options": {
      "A": "Merge sort",
      "B": "Finding max and min",
      "C": "Binary search",
      "D": "Bubble sort"
    },
    "viOptions": {
      "B": "Tìm giá trị lớn nhất và nhỏ nhất"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chia để trị (<em>Divide-and-Conquer</em>) chia bài toán lớn thành các bài toán con nhỏ hơn cùng dạng, giải đệ quy rồi gộp kết quả.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Merge sort, Binary search và Finding max and min (bản chia đôi) đều là chia để trị.</li>\n<li>Bubble sort là thuật toán lặp brute-force đổi chỗ phần tử kề nhau. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Trong các thuật toán sắp xếp cơ bản, <em>Merge sort</em> và <em>Quick sort</em> là chia để trị; <em>Bubble / Insertion / Selection sort</em> là thuật toán lặp \\(O(n^2)\\)!</li>\n</ul>"
  },
  {
    "id": 626,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính các giá trị đầu của hàm định nghĩa đệ quy \\(f(n+1) = 2f(n) + 3\\).",
    "cheat": "Biết \\(f(0) = 3\\):<br>• \\(f(1) = 2(3) + 3 = \\mathbf{9}\\)<br>• \\(f(2) = 2(9) + 3 = \\mathbf{21}\\)<br>• \\(f(3) = 2(21) + 3 = \\mathbf{45}\\)<br>\\(\\implies\\) <strong><code>9, 21, 45.</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(f(1), f(2), f(3)\\)</span> if \\(f(n)\\) is defined <span class='kw' data-k='2'>recursively</span> by<br>\\(f(0) = 3\\), and \\(f(n+1) = 2f(n) + 3\\) for \\(n = 0, 1, 2, \\dots\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(f(1), f(2), f(3)\\)</span> nếu \\(f(n)\\) được định nghĩa <span class='kw' data-k='2'>đệ quy</span> bởi \\(f(0) = 3\\) và \\(f(n+1) = 2f(n) + 3\\).</p>",
    "options": {
      "A": "9, 21, 45.",
      "B": "6, 9, 12.",
      "C": "9, 18, 36.",
      "D": "6, 15, 33."
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 0, 1, 2\\) vào công thức truy hồi \\(f(n+1) = 2f(n) + 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1) = 2f(0) + 3 = 9\\); \\(f(2) = 2f(1) + 3 = 21\\); \\(f(3) = 2f(2) + 3 = 45\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Tính mỗi \\(f(1)\\) và \\(f(2)\\):</strong> Thấy \\(f(1) = 9, f(2) = 21\\) là loại sạch B, C, D ngay lập tức!</li>\n</ul>"
  },
  {
    "id": 627,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Ảnh đề bị cắt trên web",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Ảnh câu 627 trên web bị cắt mất phần đề bài (chỉ thấy <code>Find the ...</code>).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Không đủ dữ kiện đề bài để giải vì khung ảnh trên web bị cắt ngang.<br>Các đáp án hiển thị: <code>5047</code>, <code>4046</code>, <code>7041</code>, <code>5056</code>.",
    "q": "<p><strong>[ĐỀ LỖI — Ảnh bị cắt mất phần đề bài]</strong><br><span class='kw' data-k='1'>Find the ...</span></p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Ảnh chụp câu 627 trên web bị cắt mất nội dung <span class='kw' data-k='1'>đề bài</span> (chỉ hiện <code>Find the ...</code>).</p>",
    "options": {
      "A": "5047",
      "B": "4046",
      "C": "7041",
      "D": "5056"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Phần nội dung câu hỏi bị cắt ngang, chưa thể xác định đáp án chính xác.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ cập nhật lại ảnh đầy đủ từ web nguồn để giải chính xác.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>627</code> để không bị lệch thứ tự các câu phía sau.</li>\n</ul>"
  },
  {
    "id": 628,
    "code": "[C1-QUA-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Phủ định mệnh đề lượng từ lồng nhau \\(\\exists x \\forall y ((x \\le y) \\to (x^2 = y))\\).",
    "cheat": "Phủ định từng bước từ ngoài vào trong:<br>• \\(\\neg\\exists x \\to \\forall x\\)<br>• \\(\\neg\\forall y \\to \\exists y\\)<br>• \\(\\neg(P \\to Q) \\equiv P \\land \\neg Q\\)<br>\\(\\implies \\mathbf{\\forall x \\exists y ((x \\le y) \\land (x^2 \\ne y))}\\) \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>negation</span> of \\(\\exists x \\forall y ((x \\le y) \\to (x^2 = y))\\).</p><p>(i) \\(\\forall x \\exists y ((x \\le y) \\land (x^2 \\ne y))\\)<br>(ii) \\(\\forall x \\exists y ((x > y) \\to (x^2 \\ne y))\\)<br>(iii) \\(\\exists x \\forall y ((x \\le y) \\land (x^2 \\ne y))\\)<br>(iv) \\(\\forall x \\exists y ((x \\le y) \\to (x^2 \\ne y))\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>mệnh đề phủ định</span> của \\(\\exists x \\forall y ((x \\le y) \\to (x^2 = y))\\).</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy tắc De Morgan cho lượng từ: \\(\\neg\\exists x P(x) \\equiv \\forall x \\neg P(x)\\) và \\(\\neg\\forall y Q(y) \\equiv \\exists y \\neg Q(y)\\).</li>\n<li>Phủ định phép kéo theo: \\(\\neg(A \\to B) \\equiv A \\land \\neg B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg[\\exists x \\forall y((x \\le y) \\to (x^2 = y))] \\equiv \\forall x \\exists y((x \\le y) \\land (x^2 \\ne y))\\), khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iv) (D):</strong> Phủ định của \\(A \\to B\\) là \\(A \\land \\neg B\\), tuyệt đối không giữ nguyên dấu \\(\\to\\)!</li>\n</ul>"
  },
  {
    "id": 629,
    "code": "[C2-FUN-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tính hàm hợp \\((g \\circ f)(1.75)\\) với hàm sàn.",
    "cheat": "• \\(f(1.75) = \\lfloor 1.75 / 2 \\rfloor = \\lfloor 0.875 \\rfloor = \\mathbf{0}\\)<br>• \\((g \\circ f)(1.75) = g(f(1.75)) = g(0) = 2\\lfloor 0 \\rfloor = \\mathbf{0}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(f(x) = \\lfloor x/2 \\rfloor\\) and \\(g(x) = 2\\lfloor x \\rfloor\\). Find <span class='kw' data-k='1'>\\((g \\circ f)(1.75)\\)</span>.</p>",
    "viQ": "<p>Cho \\(f(x) = \\lfloor x/2 \\rfloor\\) và \\(g(x) = 2\\lfloor x \\rfloor\\). Tính <span class='kw' data-k='1'>\\((g \\circ f)(1.75)\\)</span>.</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "0",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm hợp \\((g \\circ f)(x) = g(f(x))\\): tính hàm bên trong \\(f(x)\\) trước rồi thay vào \\(g\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1.75) = \\lfloor 0.875 \\rfloor = 0\\).</li>\n<li>\\(g(0) = 2\\lfloor 0 \\rfloor = 0\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận thứ tự hàm hợp:</strong> Đề hỏi \\(g \\circ f\\) (tức \\(g(f(x))\\)), nếu tính ngược \\(f(g(1.75)) = f(2) = 1\\) là dính bẫy ngay!</li>\n</ul>"
  },
  {
    "id": 630,
    "code": "[C5-IND-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Sắp xếp đúng thứ tự 4 bước chứng minh quy nạp cho \\(2^n > n + 3\\) (\\(n > 2\\)).",
    "cheat": "Thứ tự chuẩn của chứng minh quy nạp:<br>1. <strong>Bước cơ sở</strong> (với \\(n = 3\\) vì \\(n > 2\\)) \\(\\implies\\) <strong>(2)</strong><br>2. <strong>Giả thiết quy nạp</strong> (giả sử đúng với \\(n = k\\)) \\(\\implies\\) <strong>(4)</strong><br>3. <strong>Bước quy nạp</strong> (chứng minh cho \\(n = k + 1\\)) \\(\\implies\\) <strong>(3)</strong><br>4. <strong>Kết luận</strong> \\(\\implies\\) <strong>(1)</strong><br>\\(\\implies\\) <strong><code>2, 4, 3, 1</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Arrange the following steps in the <span class='kw' data-k='1'>correct order</span> to prove by <span class='kw' data-k='2'>mathematical induction</span> that \\(2^n > n + 3\\) for all integers \\(n > 2\\):</p><p>(1) Conclusion: By mathematical induction, \\(2^n > n + 3\\) for all \\(n > 2\\).<br>(2) Basis step: For \\(n = 3\\), \\(2^3 = 8 > 6 = 3 + 3\\) (True).<br>(3) Inductive step: \\(2^{k+1} = 2 \\cdot 2^k > 2(k + 3) = 2k + 6 > (k + 1) + 3\\).<br>(4) Inductive hypothesis: Assume \\(2^k > k + 3\\) for some integer \\(k \\ge 3\\).</p>",
    "viQ": "<p>Sắp xếp các bước sau theo <span class='kw' data-k='1'>đúng thứ tự</span> để chứng minh bằng <span class='kw' data-k='2'>quy nạp toán học</span> rằng \\(2^n > n + 3\\) với mọi số nguyên \\(n > 2\\).</p>",
    "options": {
      "A": "1, 2, 3, 4",
      "B": "2, 3, 4, 1",
      "C": "4, 2, 3, 1",
      "D": "2, 4, 1, 3",
      "E": "2, 4, 3, 1"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy trình 4 bước của chứng minh quy nạp: Cơ sở (Basis) \\(\\to\\) Giả thiết quy nạp (Hypothesis) \\(\\to\\) Bước quy nạp (Inductive step) \\(\\to\\) Kết luận (Conclusion).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự đúng là: <strong>(2)</strong> \\(\\to\\) <strong>(4)</strong> \\(\\to\\) <strong>(3)</strong> \\(\\to\\) <strong>(1)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 1 giây:</strong> Chỉ có đáp án E bắt đầu bằng bước cơ sở <code>2</code>, theo sau bởi giả thiết <code>4</code> và kết thúc bằng kết luận <code>1</code>.</li>\n</ul>"
  },
  {
    "id": 631,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu danh sách (i)–(iv)",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "[ĐỀ LỖI] Dịch câu <em>\"Everyone loves someone\"</em> (web nguồn không hiển thị nội dung các biểu thức <code>(i)–(iv)</code>).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Biểu thức đúng của <em>\"Everyone loves someone\"</em> là \\(\\forall x \\exists y L(x, y)\\).<br>Tuy nhiên, trên ảnh web nguồn không hiển thị danh sách <code>(i), (ii), (iii), (iv)</code> (và đáp án B, C đều ghi <code>(ii)</code>) nên không xác định được chữ cái đáp án.",
    "q": "<p><strong>[ĐỀ LỖI — Web không hiển thị các biểu thức (i)–(iv)]</strong><br>Let \\(L(x, y) =\\) \"\\(x\\) loves \\(y\\)\".<br>Which of the following statement expresses <span class='kw' data-k='1'>\"Everyone loves someone\"</span>?</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Cho \\(L(x, y) =\\) \"\\(x\\) yêu \\(y\\)\". Biểu thức nào diễn đạt <span class='kw' data-k='1'>\"Mọi người đều yêu một ai đó\"</span>? <em>(Web thiếu danh sách (i)–(iv))</em></p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(ii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Về mặt toán học, <em>\"Everyone loves someone\"</em> là \\(\\forall x \\exists y L(x, y)\\).</li>\n<li><strong>Lỗi đề nguồn:</strong> Web không hiển thị nội dung của <code>(i), (ii), (iii), (iv)</code> và hai lựa chọn B, C bị trùng nhau đều là <code>(ii)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Không đủ dữ kiện để ánh xạ đáp án chữ cái.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>631</code> trong bộ đề.</li>\n</ul>"
  },
  {
    "id": 632,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tìm hàm hợp \\(f \\circ g(x)\\) với \\(f(x) = x^3\\) và \\(g(x) = x^2\\).",
    "cheat": "\\(f \\circ g(x) = f(g(x)) = f(x^2) = (x^2)^3 = \\mathbf{x^6}\\) \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(Z\\) be the set of all integers. Let \\(f\\) and \\(g\\) be two functions such that \\(f(x) = x^3\\) and \\(g(x) = x^2\\). Find <span class='kw' data-k='1'>\\(f \\circ g(x)\\)</span>.</p><p>(i) \\(x^2\\)<br>(ii) \\(x^3\\)<br>(iii) \\(x^5\\)<br>(iv) \\(x^6\\)</p>",
    "viQ": "<p>Cho \\(f(x) = x^3\\) và \\(g(x) = x^2\\) trên tập số nguyên. Tìm <span class='kw' data-k='1'>\\(f \\circ g(x)\\)</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm hợp \\((f \\circ g)(x) = f(g(x))\\) và quy tắc lũy thừa \\((x^a)^b = x^{a \\cdot b}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(g(x)) = (x^2)^3 = x^6\\), khớp <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cộng số mũ (C):</strong> Đừng nhầm \\((x^2)^3\\) với \\(x^2 \\cdot x^3 = x^5\\)!</li>\n</ul>"
  },
  {
    "id": 633,
    "code": "[C4-PRN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Pseudorandom Numbers</em>)",
    "topic": "Tìm chu kỳ lặp lại của dãy số giả ngẫu nhiên đồng dư tuyến tính.",
    "cheat": "Tính lần lượt từ \\(x_0 = 3\\) theo \\(x_n = (5x_{n-1} + 4) \\bmod 7\\):<br>• \\(x_1 = (15+4)\\bmod 7 = 5\\)<br>• \\(x_2 = (25+4)\\bmod 7 = 1\\)<br>• \\(x_3 = (5+4)\\bmod 7 = 2\\)<br>• \\(x_4 = (10+4)\\bmod 7 = 0\\)<br>• \\(x_5 = (0+4)\\bmod 7 = 4\\)<br>• \\(x_6 = (20+4)\\bmod 7 = \\mathbf{3} = x_0\\)<br>\\(\\implies k_{\\min} = \\mathbf{6}\\) \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>A sequence of <span class='kw' data-k='1'>pseudorandom numbers</span> is generated as follows<br>\\(x_0 = 3\\)<br>\\(x_n = (5x_{n-1} + 4) \\bmod 7\\) for \\(n > 0\\)<br>Find the <span class='kw' data-k='2'>minimum positive value of \\(k\\)</span> such that \\(x_k = x_0\\).</p>",
    "viQ": "<p>Một dãy <span class='kw' data-k='1'>số giả ngẫu nhiên</span> sinh bởi \\(x_0 = 3\\), \\(x_n = (5x_{n-1} + 4) \\bmod 7\\). Tìm <span class='kw' data-k='2'>giá trị nguyên dương \\(k\\) nhỏ nhất</span> sao cho \\(x_k = x_0\\).</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "6"
    },
    "viOptions": {},
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lặp lại từng bước theo công thức đồng dư tuyến tính cho đến khi gặp lại giá trị ban đầu \\(x_0 = 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dãy giá trị: \\(3 \\to 5 \\to 1 \\to 2 \\to 0 \\to 4 \\to 3\\).</li>\n<li>Lần đầu lặp lại \\(3\\) ở \\(k = 6\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhẩm nhanh:</strong> Thay \\(5 \\equiv -2 \\pmod 7\\) giúp tính cực nhanh: \\(-2(3)+4 = -2 \\equiv 5\\), \\(-2(5)+4 = -6 \\equiv 1\\)...</li>\n</ul>"
  },
  {
    "id": 634,
    "code": "[C4-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Primes</em>)",
    "topic": "Cơ sở toán học của phương pháp chia thử kiểm tra số nguyên tố.",
    "cheat": "Một hợp số \\(n\\) luôn có ít nhất một ước nguyên tố \\(\\le \\sqrt{n}\\), nên ta chỉ cần thử chia cho các số nguyên tố không vượt quá \\(\\sqrt{n}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which fact justifies <span class='kw' data-k='1'>trial division</span> when testing whether an integer \\(n\\) is <span class='kw' data-k='2'>prime</span>?</p>",
    "viQ": "<p>Khẳng định nào là cơ sở của phương pháp <span class='kw' data-k='1'>chia thử</span> khi kiểm tra số nguyên \\(n\\) có phải <span class='kw' data-k='2'>số nguyên tố</span> hay không?</p>",
    "options": {
      "A": "If n is composite, then n has a prime divisor not exceeding the square root of n.",
      "B": "If n is prime, then every smaller prime divides n.",
      "C": "Every composite n greater than 1 is divisible by 2 or 3.",
      "D": "A number is prime exactly when it is odd."
    },
    "viOptions": {
      "A": "Nếu n là hợp số, thì n có một ước nguyên tố không vượt quá căn bậc hai của n.",
      "B": "Nếu n là số nguyên tố, mọi số nguyên tố nhỏ hơn đều chia hết n.",
      "C": "Mọi hợp số n > 1 đều chia hết cho 2 hoặc 3.",
      "D": "Một số là nguyên tố khi và chỉ khi nó là số lẻ."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(n = a \\cdot b\\) với \\(1 < a \\le b\\) thì \\(a^2 \\le a \\cdot b = n \\implies a \\le \\sqrt{n}\\). Do đó \\(n\\) có ước nguyên tố \\(p \\le a \\le \\sqrt{n}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Phát biểu đúng chính xác định lý chia thử là A. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Các đáp án B, C, D đều có phản ví dụ sơ đẳng (ví dụ 25 không chia hết cho 2, 3; 9 là số lẻ nhưng là hợp số).</li>\n</ul>"
  },
  {
    "id": 635,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xác định đồ thị KHÔNG có chu trình Euler trong \\(W_4, Q_4, C_4, K_5\\).",
    "cheat": "Chu trình Euler tồn tại khi mọi đỉnh đều có <strong>bậc chẵn</strong>:<br>• <strong>(i) \\(W_4\\)</strong>: 4 đỉnh vành có <strong>bậc 3 (lẻ!)</strong> \\(\\implies\\) <strong>KHÔNG</strong> có chu trình Euler!<br>• (ii) \\(Q_4\\) bậc 4, (iii) \\(C_4\\) bậc 2, (iv) \\(K_5\\) bậc 4 (đều chẵn).<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>Which graph has <span class='kw' data-k='1'>NO Euler circuits</span>?</p>",
    "viQ": "<p>Đồ thị nào <span class='kw' data-k='1'>KHÔNG có chu trình Euler</span>?</p>",
    "options": {
      "A": "(i) \\(W_4\\)",
      "B": "(ii) \\(Q_4\\)",
      "C": "(iii) \\(C_4\\)",
      "D": "(iv) \\(K_5\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đa đồ thị liên thông có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn.</li>\n<li>Trong đồ thị bánh xe \\(W_n\\), mọi đỉnh trên vành đều có bậc 3 (lẻ), nên \\(W_n\\) không bao giờ có chu trình Euler.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(W_4\\) có 4 đỉnh bậc 3 (lẻ); \\(Q_4, C_4, K_5\\) đều có bậc chẵn (4, 2, 4). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc vàng:</strong> Mọi đồ thị bánh xe \\(W_n\\) (\\(n \\ge 3\\)) đều có ít nhất 3 đỉnh bậc 3 nên không có cả chu trình Euler lẫn đường đi Euler (trừ \\(W_2\\) không xét).</li>\n</ul>"
  },
  {
    "id": 636,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh biểu thức hậu tố",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Tính giá trị biểu thức hậu tố (ảnh biểu thức không hiển thị trên web nguồn).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh biểu thức hậu tố dưới dòng <em>\"Find the value of the postfix expression\"</em>.",
    "q": "<p><strong>[ĐỀ LỖI — Thiếu ảnh biểu thức hậu tố]</strong><br>(See picture)<br><span class='kw' data-k='1'>Find the value of the postfix expression</span></p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Tìm <span class='kw' data-k='1'>giá trị biểu thức hậu tố</span> <em>(thiếu ảnh biểu thức trên web)</em>.</p>",
    "options": {
      "A": "-15",
      "B": "-16",
      "C": "4",
      "D": "7",
      "E": "8"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Ảnh chứa biểu thức hậu tố không được tải lên màn hình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Không đủ dữ kiện đề bài để tính giá trị.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>636</code>.</li>\n</ul>"
  },
  {
    "id": 637,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh toàn bộ đề",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Câu 637 chỉ hiển thị <code>(See picture)</code> trên web nguồn.",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh nội dung câu hỏi và danh sách <code>(i)–(iv)</code>.",
    "q": "<p><strong>[ĐỀ LỖI — Web không tải ảnh câu hỏi]</strong><br><span class='kw' data-k='1'>(See picture)</span></p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Câu 637 chỉ hiện chữ <span class='kw' data-k='1'>(See picture)</span> trên web nguồn.</p>",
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
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Không có ảnh câu hỏi và nội dung <code>(i)–(iv)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Không đủ dữ kiện để giải.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>637</code>.</li>\n</ul>"
  },
  {
    "id": 638,
    "code": "[C1-PRP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm bộ chân trị làm mệnh đề hội 4 phép kéo theo đúng.",
    "cheat": "Kiểm tra nhanh từng đáp án để không có vế nào dạng \\(T \\to F\\):<br>• <strong>B:</strong> \\(p=T, q=F \\implies p \\to q = F\\) (Loại)<br>• <strong>C:</strong> \\(r=T, s=F \\implies r \\to s = F\\) (Loại)<br>• <strong>D:</strong> \\(p=F, q=F, r=F, s=T\\) \\(\\implies\\) Cả 4 phép kéo theo (\\(F\\to F\\), \\(F\\to T\\)) đều <strong>ĐÚNG</strong>! \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>(See picture)<br>Given the proposition<br>\\((p \\to q) \\land (r \\to s) \\land (p \\to r) \\land (q \\to s)\\)<br>Which of the following tuples makes this proposition <span class='kw' data-k='1'>True</span>?</p>",
    "viQ": "<p>Cho mệnh đề \\((p \\to q) \\land (r \\to s) \\land (p \\to r) \\land (q \\to s)\\). Bộ giá trị nào làm mệnh đề này <span class='kw' data-k='1'>Đúng</span>?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "\\(p = \\text{True},\\ q = \\text{False},\\ s = \\text{True},\\ r = \\text{False}\\)",
      "C": "\\(p = \\text{False},\\ q = \\text{False},\\ s = \\text{False},\\ r = \\text{True}\\)",
      "D": "\\(p = \\text{False},\\ q = \\text{False},\\ s = \\text{True},\\ r = \\text{False}\\)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép hội đúng khi cả 4 phép kéo theo đều đúng, tức không có cặp nào mà vế trái <code>True</code> còn vế phải <code>False</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với D: \\(p\\to q\\) (\\(F\\to F = T\\)), \\(r\\to s\\) (\\(F\\to T = T\\)), \\(p\\to r\\) (\\(F\\to F = T\\)), \\(q\\to s\\) (\\(F\\to T = T\\)). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Thấy \\(p=F\\) và \\(s=T\\) thì mọi kéo theo bắt đầu từ \\(p\\) hoặc kết thúc ở \\(s\\) đều tự động Đúng!</li>\n</ul>"
  },
  {
    "id": 639,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh toàn bộ đề",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Câu 639 chỉ hiển thị <code>(See picture)</code> và các đáp án số <code>6, 7, 39, 40</code>.",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh nội dung câu hỏi.",
    "q": "<p><strong>[ĐỀ LỖI — Web không tải ảnh câu hỏi]</strong><br><span class='kw' data-k='1'>(See picture)</span></p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Câu 639 chỉ hiện chữ <span class='kw' data-k='1'>(See picture)</span> trên web nguồn.</p>",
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
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Ảnh câu hỏi bị thiếu hoàn toàn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Không đủ dữ kiện để giải.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>639</code>.</li>\n</ul>"
  },
  {
    "id": 640,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu danh sách (i)–(iii)",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "[ĐỀ LỖI] Tìm biểu thức ứng với cột <code>?</code> trong bảng chân trị (web thiếu danh sách <code>(i)–(iii)</code>).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Từ bảng chân trị, cột <code>?</code> nhận giá trị <code>F, F, T, T</code> chính là <strong>\\(\\neg p\\)</strong>.<br>Tuy nhiên, web nguồn thiếu danh sách biểu thức <code>(i), (ii), (iii)</code> nên không thể chọn đúng nhãn.",
    "q": "<p><strong>[ĐỀ LỖI — Web không hiển thị các biểu thức (i)–(iii)]</strong><br>(See picture)</p>\n<table style=\"border-collapse:collapse;margin:8px 0;font-size:13px;text-align:center;\">\n<thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:4px 10px;\">\\(p\\)</th><th style=\"border:1px solid #cbd5e1;padding:4px 10px;\">\\(q\\)</th><th style=\"border:1px solid #cbd5e1;padding:4px 10px;\"><span class='kw' data-k='1'>?</span></th></tr></thead>\n<tbody>\n<tr><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td></tr>\n<tr><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">F</td><td style=\"border:1px solid #cbd5e1;padding:4px 10px;\">T</td></tr>\n</tbody>\n</table>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Xác định biểu thức ở cột <span class='kw' data-k='1'>?</span> trong bảng chân trị trên <em>(web thiếu danh sách (i)–(iii))</em>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cột <code>?</code> luôn đối nghịch với \\(p\\) (chỉ đúng khi \\(p = F\\)), tức biểu thức tương đương logic với \\(\\neg p\\).</li>\n<li><strong>Lỗi đề nguồn:</strong> Không hiển thị nội dung <code>(i), (ii), (iii)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung danh sách <code>(i)–(iii)</code> từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>640</code>.</li>\n</ul>"
  },
  {
    "id": 641,
    "code": "[C1-QUA-04]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề tương đương logic với \\(\\forall x[(x \\ge 1) \\to P(x)]\\) trên miền hữu hạn.",
    "cheat": "Trên miền \\(\\{-2, -1, 0, 1, 2, 3\\}\\):<br>• Với \\(x \\in \\{-2, -1, 0\\}\\): điều kiện \\(x \\ge 1\\) <strong>Sai</strong> \\(\\implies\\) phép kéo theo tự động Đúng.<br>• Với \\(x \\in \\{1, 2, 3\\}\\): điều kiện \\(x \\ge 1\\) <strong>Đúng</strong> \\(\\implies\\) bắt buộc <strong>\\(P(1) \\land P(2) \\land P(3)\\)</strong> phải Đúng!<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(P(x)\\) be a propositional function on \\(\\{-2, -1, 0, 1, 2, 3\\}\\).<br>Find a proposition that is <span class='kw' data-k='1'>logically equivalent</span> to<br>\\(\\forall x [(x \\ge 1) \\to P(x)]\\)</p>",
    "viQ": "<p>Cho hàm mệnh đề \\(P(x)\\) trên \\(\\{-2, -1, 0, 1, 2, 3\\}\\). Tìm mệnh đề <span class='kw' data-k='1'>tương đương logic</span> với \\(\\forall x [(x \\ge 1) \\to P(x)]\\).</p>",
    "options": {
      "A": "(i) \\(P(1) \\to (P(2) \\land P(3))\\)",
      "B": "(ii) \\(P(1) \\lor P(2) \\lor P(3)\\)",
      "C": "(iii) \\(P(1) \\land P(2) \\land P(3)\\)",
      "D": "(iv) \\(P(1) \\to (P(2) \\lor P(3))\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lượng từ \\(\\forall x\\) trên miền hữu hạn tương đương với phép hội (\\(\\land\\)) trên tất cả các phần tử thỏa điều kiện \\(x \\ge 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các phần tử thỏa \\(x \\ge 1\\) là \\(1, 2, 3\\) \\(\\implies P(1) \\land P(2) \\land P(3)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ nguyên tắc:</strong> \\(\\forall\\) đi với phép hội \\(\\land\\), \\(\\exists\\) đi với phép tuyển \\(\\lor\\)!</li>\n</ul>"
  },
  {
    "id": 642,
    "code": "[C3-SRT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Sorting</em>)",
    "topic": "Mô phỏng thuật toán Insertion Sort sau bước vòng lặp ngoài \\(i = 3\\).",
    "cheat": "Mảng ban đầu: <code>3, 2, 4, 7, 1, 6, 5</code><br>• Sau <code>i = 2</code> (chèn <code>2</code>): <code><strong>2, 3</strong>, 4, 7, 1, 6, 5</code><br>• Sau <code>i = 3</code> (chèn <code>4</code>, đã \\(> 3\\)): <code><strong>2, 3, 4</strong>, 7, 1, 6, 5</code><br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the Insertion sort algorithm (See picture)<br>If input = <code>3, 2, 4, 7, 1, 6, 5</code>, after running the outer loop with <span class='kw' data-k='1'>\\(i = 3\\)</span>, the <span class='kw' data-k='2'>order of the elements</span> in the list is____________</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">Procedure Insertionsort(a_1, a_2, ..., a_n: integer)\nfor i := 2 to n do\n    j := 1\n    while a_j &lt; a_i\n        j := j + 1\n    temp := a_i\n    for k := i down to j + 1\n        a_k := a_{k-1}\n    a_j := temp</pre>",
    "viQ": "<p>Với thuật toán Insertion sort trên và đầu vào <code>3, 2, 4, 7, 1, 6, 5</code>, sau khi chạy xong vòng ngoài với <span class='kw' data-k='1'>\\(i = 3\\)</span>, <span class='kw' data-k='2'>thứ tự các phần tử</span> trong danh sách là gì?</p>",
    "options": {
      "A": "2, 3, 4, 7, 1, 6, 5",
      "B": "2, 3, 4, 7, 1, 5, 6",
      "C": "2, 3, 4, 1, 7, 5, 6",
      "D": "2, 3, 7, 4, 1, 5, 6"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau bước \\(i\\), đoạn đầu \\(a_1, \\dots, a_i\\) đã được sắp xếp tăng dần, còn các phần tử từ \\(a_{i+1}\\) trở đi chưa hề bị đụng tới.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(i=2\\): đổi chỗ 3 và 2 thành <code>2, 3, 4, 7, 1, 6, 5</code>.</li>\n<li>\\(i=3\\): \\(a_3 = 4 > 3\\) nên giữ nguyên vị trí. Kết quả vẫn là <code>2, 3, 4, 7, 1, 6, 5</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn đuôi mảng:</strong> Vòng ngoài mới chạy tới \\(i = 3\\) nên 4 phần tử cuối <code>7, 1, 6, 5</code> chắc chắn giữ nguyên thứ tự! (Loại ngay B, C, D).</li>\n</ul>"
  },
  {
    "id": 643,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu danh sách (i)–(iv)",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "[ĐỀ LỖI] Tìm \\(f_0, f_1, f_2\\) cho bài toán chọn món ăn tổng \\(n\\) đô (web thiếu <code>(i)–(iv)</code>).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Theo đề bài: 2 món giá 1\\$ (Bánh mì, Bánh bao), 1 món giá 2\\$ (Phở), 1 món giá 3\\$ (Bún bò):<br>• \\(f_0 = 1\\) (không mua gì)<br>• \\(f_1 = 2\\) (chọn 1 món 1\\$)<br>• \\(f_2 = 2^2 + 1 = 5\\) (4 cách từ 1\\$+1\\$ có thứ tự + 1 cách Phở 2\\$)<br><em>Tuy nhiên web nguồn không hiển thị danh sách <code>(i)–(iv)</code> nên chưa ánh xạ được đáp án A–D.</em>",
    "q": "<p><strong>[ĐỀ LỖI — Web không hiển thị nội dung (i)–(iv)]</strong><br>(See picture)<br>A food shop offers 4 food items: Banh My (1 dollar), Banh Bao (1 dollar), Pho (2 dollars) and Bun Bo (3 dollars). Denote by \\(f_n\\) the number of ways to spend \\(n\\) dollars on these food items. Find <span class='kw' data-k='1'>\\(f_0, f_1\\) and \\(f_2\\)</span>.</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Cửa hàng bán 4 món (1\\$, 1\\$, 2\\$, 3\\$). Gọi \\(f_n\\) là số cách tiêu hết \\(n\\) đô la. Tìm <span class='kw' data-k='1'>\\(f_0, f_1, f_2\\)</span> <em>(web thiếu danh sách (i)–(iv))</em>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với chuỗi mua có tính thứ tự: \\(f_0 = 1\\), \\(f_1 = 2\\), \\(f_2 = 2\\cdot f_1 + f_0 = 5\\).</li>\n<li><strong>Lỗi đề nguồn:</strong> Không hiển thị nội dung <code>(i), (ii), (iii), (iv)</code> để đối chiếu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung danh sách <code>(i)–(iv)</code> từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>643</code>.</li>\n</ul>"
  },
  {
    "id": 644,
    "code": "[C11-TRE-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Expression Trees</em>)",
    "topic": "Tính giá trị biểu thức tiền tố (<em>Prefix</em>) <code>+ ↑ - 3 1 2 * 3 + 1 5</code>.",
    "cheat": "Đọc từ phải sang trái để gom phép toán:<br>• <code>+ 1 5</code> \\(= 1 + 5 = \\mathbf{6}\\)<br>• <code>* 3 6</code> \\(= 3 \\times 6 = \\mathbf{18}\\)<br>• <code>- 3 1</code> \\(= 3 - 1 = \\mathbf{2}\\)<br>• <code>↑ 2 2</code> \\(= 2^2 = \\mathbf{4}\\)<br>• <code>+ 4 18</code> \\(= 4 + 18 = \\mathbf{22}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>(See picture)<br>Evaluate the <span class='kw' data-k='1'>prefix expression</span>:</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:14px;font-weight:600;\">+ ↑ - 3 1 2 * 3 + 1 5</pre>",
    "viQ": "<p>Tính giá trị <span class='kw' data-k='1'>biểu thức tiền tố</span> <code>+ ↑ - 3 1 2 * 3 + 1 5</code>.</p>",
    "options": {
      "A": "35",
      "B": "None of the other choices is correct",
      "C": "-9",
      "D": "22",
      "E": "20"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biểu thức tiền tố (Ba Lan): toán tử đứng trước hai toán hạng, với <code>↑</code> là phép lũy thừa.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Dịch sang trung tố: \\((3 - 1)^2 + 3 \\times (1 + 5) = 2^2 + 3 \\times 6 = 4 + 18 = 22\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận thứ tự phép trừ:</strong> <code>- 3 1</code> là \\(3 - 1 = 2\\) (toán hạng đầu trừ toán hạng sau).</li>\n</ul>"
  },
  {
    "id": 645,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu danh sách (i)–(iii)",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "[ĐỀ LỖI] Tìm mệnh đề tương đương với \\(p \\to \\neg q\\) (web thiếu <code>(i)–(iii)</code>).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Các mệnh đề tương đương chuẩn của \\(p \\to \\neg q\\) là \\(\\neg p \\lor \\neg q\\) hoặc \\(q \\to \\neg p\\).<br>Tuy nhiên web nguồn không hiển thị danh sách <code>(i), (ii), (iii)</code> nên chưa thể chọn đáp án.",
    "q": "<p><strong>[ĐỀ LỖI — Web không hiển thị danh sách (i)–(iii)]</strong><br>(See picture)<br>Which proposition is <span class='kw' data-k='1'>equivalent to \\(p \\to \\neg q\\)</span>?</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Mệnh đề nào <span class='kw' data-k='1'>tương đương với \\(p \\to \\neg q\\)</span>? <em>(web thiếu danh sách (i)–(iii))</em></p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(p \\to \\neg q \\equiv \\neg p \\lor \\neg q \\equiv q \\to \\neg p\\).</li>\n<li><strong>Lỗi đề nguồn:</strong> Không hiển thị nội dung <code>(i), (ii), (iii)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung danh sách <code>(i)–(iii)</code> từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>645</code>.</li>\n</ul>"
  },
  {
    "id": 646,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Modular Arithmetic</em>)",
    "topic": "Tìm số nguyên đồng dư với \\(-17 \\pmod{22}\\).",
    "cheat": "Lấy hiệu với \\(-17\\) xem số nào chia hết cho \\(22\\):<br>\\(-17 - 22 = \\mathbf{-39}\\) (vì \\(-39 - (-17) = -22\\) chia hết cho 22) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following integers is <span class='kw' data-k='1'>congruent to \\(-17\\) modulo \\(22\\)</span>?</p>",
    "viQ": "<p>Số nguyên nào sau đây <span class='kw' data-k='1'>đồng dư với \\(-17\\) theo modulo \\(22\\)</span>?</p>",
    "options": {
      "A": "-12",
      "B": "-22",
      "C": "-39",
      "D": "-35"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(a \\equiv b \\pmod m \\iff m \\mid (a - b)\\), tức \\(a = b + k \\cdot m\\) với \\(k \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(k = -1\\): \\(-17 + (-1)\\cdot 22 = -39\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo cực nhanh:</strong> Chỉ cần cộng hoặc trừ đi <code>22</code> vào <code>-17</code>: \\(-17 - 22 = -39\\) (hoặc \\(-17 + 22 = 5\\)).</li>\n</ul>"
  },
  {
    "id": 647,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Shortest Path</em>)",
    "topic": "Tìm 3 đỉnh đầu tiên được chọn trong thuật toán Dijkstra từ \\(A\\) đến \\(Z\\).",
    "cheat": "• Bước 1: Chọn đỉnh gốc <strong><code>A</code></strong> (nhãn 0). Cập nhật \\(B = 2, C = 9\\).<br>• Bước 2: Đỉnh nhỏ nhất là <strong><code>B</code></strong> (nhãn 2). Cập nhật \\(C = \\min(9, 2+8)=9,\\ D = 2+7=9,\\ E = 2+3=5\\).<br>• Bước 3: Đỉnh nhỏ nhất tiếp theo là <strong><code>E</code></strong> (nhãn 5).<br>\\(\\implies\\) 3 đỉnh đầu tiên: <strong><code>A-B-E</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>first 3 vertices</span> when using <span class='kw' data-k='2'>Dijkstra's algorithm</span> to find the shortest path from \\(A\\) to \\(Z\\).</p>\n<svg width=\"320\" height=\"170\" viewBox=\"0 0 320 170\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"35\" y1=\"85\" x2=\"100\" y2=\"30\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"85\" x2=\"100\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"30\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"30\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"140\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"30\" x2=\"285\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"210\" y1=\"140\" x2=\"285\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <circle cx=\"35\" cy=\"85\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"100\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"100\" cy=\"140\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"210\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"210\" cy=\"140\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <circle cx=\"285\" cy=\"85\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <text x=\"20\" y=\"89\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n  <text x=\"95\" y=\"18\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n  <text x=\"85\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n  <text x=\"210\" y=\"18\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n  <text x=\"218\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n  <text x=\"296\" y=\"89\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">Z</text>\n  <text x=\"60\" y=\"50\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"58\" y=\"125\" font-size=\"12\" fill=\"#0f172a\">9</text>\n  <text x=\"86\" y=\"89\" font-size=\"12\" fill=\"#0f172a\">8</text>\n  <text x=\"155\" y=\"22\" font-size=\"12\" fill=\"#0f172a\">7</text>\n  <text x=\"145\" y=\"95\" font-size=\"12\" fill=\"#0f172a\">3</text>\n  <text x=\"155\" y=\"156\" font-size=\"12\" fill=\"#0f172a\">3</text>\n  <text x=\"196\" y=\"89\" font-size=\"12\" fill=\"#0f172a\">4</text>\n  <text x=\"255\" y=\"52\" font-size=\"12\" fill=\"#0f172a\">2</text>\n  <text x=\"255\" y=\"125\" font-size=\"12\" fill=\"#0f172a\">3</text>\n</svg>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>3 đỉnh đầu tiên</span> khi chạy <span class='kw' data-k='2'>thuật toán Dijkstra</span> tìm đường đi ngắn nhất từ \\(A\\) đến \\(Z\\).</p>",
    "options": {
      "A": "A-B-E",
      "B": "A-B-C",
      "C": "A-B-D",
      "D": "A-B-Z",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở mỗi bước, thuật toán Dijkstra cố định đỉnh chưa thăm có khoảng cách tích lũy từ gốc \\(A\\) nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>1. Cố định <code>A (0)</code>; cập nhật <code>B=2, C=9</code>.</li>\n<li>2. Cố định <code>B (2)</code>; cập nhật <code>E=5, D=9, C=9</code>.</li>\n<li>3. Cố định <code>E (5)</code> \\(\\implies\\) 3 đỉnh đầu tiên là <code>A-B-E</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ tính cả đỉnh xuất phát:</strong> Đỉnh đầu tiên là <code>A</code>, sau đó tới <code>B (2)</code> rồi <code>E (5)</code>.</li>\n</ul>"
  },
  {
    "id": 648,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Ảnh điều kiện tập P bị cắt",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "[ĐỀ LỖI] Tìm lực lượng của tập \\(P\\) (phần điều kiện sau <code>P = {x | x ∈ Z, ...</code> bị cắt bởi khung trên web).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Khung ảnh trên web nguồn bị cắt mất vế điều kiện bên phải của tập \\(P = \\{x \\mid x \\in \\mathbb{Z}, \\dots\\}\\).",
    "q": "<p><strong>[ĐỀ LỖI — Khung ảnh bị cắt mất điều kiện tập P]</strong><br>(See picture)<br>Find the <span class='kw' data-k='1'>cardinality of the set</span> \\(P = \\{x \\mid x \\in \\mathbb{Z}, \\dots\\}\\)</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Tìm <span class='kw' data-k='1'>lực lượng của tập hợp</span> \\(P = \\{x \\mid x \\in \\mathbb{Z}, \\dots\\}\\) <em>(ảnh bị cắt mất điều kiện bên phải)</em>.</p>",
    "options": {
      "A": "11",
      "B": "5",
      "C": "9",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Phần điều kiện chặn trên/dưới của \\(x\\) bị khung cắt mất nên không đếm được số phần tử.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung ảnh không bị cắt từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>648</code>.</li>\n</ul>"
  },
  {
    "id": 649,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm \\(\\gcd(667, 1189)\\) bằng thuật toán Euclid.",
    "cheat": "Chia liên tiếp:<br>• \\(1189 = 1 \\cdot 667 + 522\\)<br>• \\(667 = 1 \\cdot 522 + 145\\)<br>• \\(522 = 3 \\cdot 145 + 87\\)<br>• \\(145 = 1 \\cdot 87 + 58\\)<br>• \\(87 = 1 \\cdot 58 + 29\\)<br>• \\(58 = 2 \\cdot 29 + 0\\)<br>\\(\\implies \\gcd = \\mathbf{29}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>greatest common divisor</span> of \\(667\\) and \\(1189\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>ước chung lớn nhất</span> của \\(667\\) và \\(1189\\).</p>",
    "options": {
      "A": "41",
      "B": "23",
      "C": "29",
      "D": "31",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng thuật toán Euclid: \\(\\gcd(a, b) = \\gcd(b, a \\bmod b)\\) đến khi số dư bằng 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(1189 \\to 667 \\to 522 \\to 145 \\to 87 \\to 58 \\to 29 \\to 0\\).</li>\n<li>Số dư khác 0 cuối cùng là 29 (\\(667 = 29 \\times 23\\), \\(1189 = 29 \\times 41\\)). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh:</strong> Thay vì chia Euclid từ đầu, lấy \\(667\\) chia thử cho 4 đáp án (41, 23, 29, 31); thấy 23 và 29 cùng chia hết 667, thử tiếp 1189 chia cho 29 được 41!</li>\n</ul>"
  },
  {
    "id": 650,
    "code": "[C10-EUL-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Euler Path</em>)",
    "topic": "Kiểm tra đường đi Euler và hai đầu mút của đồ thị cho trước.",
    "cheat": "Đếm bậc từng đỉnh trên hình:<br>• \\(\\deg(a)=4,\\ \\deg(b)=4,\\ \\deg(d)=4,\\ \\deg(e)=4\\) (chẵn)<br>• <strong>\\(\\deg(c) = 3\\)</strong>, <strong>\\(\\deg(f) = 3\\)</strong> (đúng 2 đỉnh bậc lẻ!)<br>\\(\\implies\\) Có đường đi Euler nối giữa <strong><code>c</code> và <code>f</code></strong> (hoặc ngược lại) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Does the given graph have an <span class='kw' data-k='1'>Euler path</span>, and if so, what can be said about its <span class='kw' data-k='2'>starting and ending vertices</span>?</p>\n<svg width=\"210\" height=\"200\" viewBox=\"0 0 210 200\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <path d=\"M 110 20 Q 15 100 65 170\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"110\" y1=\"20\" x2=\"65\" y2=\"70\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"110\" y1=\"20\" x2=\"165\" y2=\"70\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"110\" y1=\"20\" x2=\"115\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"65\" y1=\"70\" x2=\"165\" y2=\"70\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"65\" y1=\"70\" x2=\"65\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"165\" y1=\"70\" x2=\"115\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"165\" y1=\"70\" x2=\"165\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"115\" y1=\"120\" x2=\"65\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"115\" y1=\"120\" x2=\"165\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"65\" y1=\"170\" x2=\"165\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <circle cx=\"110\" cy=\"20\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"65\" cy=\"70\" r=\"4\" fill=\"#0f172a\"/>\n  <circle cx=\"165\" cy=\"70\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"115\" cy=\"120\" r=\"4\" fill=\"#0f172a\"/>\n  <circle cx=\"65\" cy=\"170\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"165\" cy=\"170\" r=\"4\" fill=\"#0f172a\"/>\n  <text x=\"110\" y=\"13\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"52\" y=\"74\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">f</text>\n  <text x=\"174\" y=\"74\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">b</text>\n  <text x=\"100\" y=\"118\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">d</text>\n  <text x=\"60\" y=\"188\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">e</text>\n  <text x=\"165\" y=\"188\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" fill=\"#0f172a\">c</text>\n</svg>",
    "viQ": "<p>Đồ thị trên có <span class='kw' data-k='1'>đường đi Euler</span> không, và có thể nói gì về <span class='kw' data-k='2'>đỉnh đầu và đỉnh cuối</span> của nó?</p>",
    "options": {
      "A": "The graph has an Euler path starting at vertex c and ending at vertex f, or vice versa.",
      "B": "The graph has no Euler path.",
      "C": "The graph has an Euler path starting at vertex a and ending at vertex b.",
      "D": "The graph has an Euler path starting at vertex f and ending at vertex d."
    },
    "viOptions": {
      "A": "Đồ thị có đường đi Euler bắt đầu tại đỉnh c và kết thúc tại đỉnh f, hoặc ngược lại.",
      "B": "Đồ thị không có đường đi Euler.",
      "C": "Đồ thị có đường đi Euler bắt đầu tại đỉnh a và kết thúc tại đỉnh b.",
      "D": "Đồ thị có đường đi Euler bắt đầu tại đỉnh f và kết thúc tại đỉnh d."
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có đường đi Euler (không phải chu trình) khi và chỉ khi có đúng 2 đỉnh bậc lẻ, và đường đi bắt buộc nối giữa 2 đỉnh bậc lẻ đó.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\deg(c)=3\\) (nối \\(b, d, e\\)) và \\(\\deg(f)=3\\) (nối \\(a, b, e\\)); các đỉnh \\(a, b, d, e\\) đều có bậc 4. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng bỏ sót cung cong <code>a–e</code>:</strong> Nhờ cung cong bên trái mà \\(\\deg(a)=4\\) và \\(\\deg(e)=4\\) (chẵn), chỉ còn đúng \\(c, f\\) bậc 3!</li>\n</ul>"
  },
  {
    "id": 651,
    "code": "[C10-BIP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Bipartite Graphs</em>)",
    "topic": "Kiểm tra đồ thị hai phía (<em>Bipartite</em>) trên hai đồ thị \\(G\\) và \\(H\\).",
    "cheat": "• <strong>Đồ thị G</strong>: Phân được thành 2 tập độc lập <code>{a, b, d}</code> và <code>{g, f, e, c}</code> (không có cạnh nào nối trong cùng 1 tập!) \\(\\implies\\) <strong>Là đồ thị hai phía!</strong><br>• <strong>Đồ thị H</strong>: Có tam giác <code>a – b – e – a</code> (chu trình độ dài lẻ 3!) \\(\\implies\\) <strong>KHÔNG</strong> phải hai phía.<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which of the following graphs is (are) <span class='kw' data-k='1'>bipartite</span>?</p>\n<div style=\"display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin:8px 0;\">\n<svg width=\"210\" height=\"165\" viewBox=\"0 0 210 165\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <line x1=\"65\" y1=\"25\" x2=\"30\" y2=\"52\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"25\" x2=\"30\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"25\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"25\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"25\" x2=\"30\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"25\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"25\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"120\" x2=\"30\" y2=\"52\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"120\" x2=\"30\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"120\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"130\" y1=\"120\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"65\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"130\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"55\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"130\" cy=\"120\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"65\" cy=\"120\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"30\" cy=\"95\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"30\" cy=\"52\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"65\" y=\"16\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">a</text>\n  <text x=\"130\" y=\"16\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"182\" y=\"55\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"130\" y=\"135\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"62\" y=\"135\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"18\" y=\"99\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"18\" y=\"55\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"105\" y=\"156\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">G</text>\n</svg>\n<svg width=\"210\" height=\"165\" viewBox=\"0 0 210 165\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <line x1=\"65\" y1=\"28\" x2=\"135\" y2=\"28\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"28\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"28\" x2=\"25\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"28\" x2=\"175\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"28\" x2=\"135\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"28\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"28\" x2=\"25\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"74\" x2=\"135\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"74\" x2=\"25\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"120\" x2=\"65\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"135\" y1=\"120\" x2=\"25\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"120\" x2=\"25\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"65\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"135\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"74\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"135\" cy=\"120\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"65\" cy=\"120\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"25\" cy=\"74\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"65\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">a</text>\n  <text x=\"135\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"182\" y=\"77\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"135\" y=\"135\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"65\" y=\"135\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"14\" y=\"77\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"105\" y=\"156\" font-size=\"13\" font-style=\"italic\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">H</text>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị nào sau đây là <span class='kw' data-k='1'>đồ thị hai phía</span> (<em>bipartite</em>)?</p>",
    "options": {
      "A": "H",
      "B": "Both G and H.",
      "C": "G",
      "D": "Neither G nor H."
    },
    "viOptions": {
      "B": "Cả G và H.",
      "D": "Không có đồ thị nào."
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị là hai phía khi và chỉ khi không chứa chu trình độ dài lẻ (như tam giác 3 cạnh) — hoặc có thể tô 2 màu cho các đỉnh sao cho hai đỉnh kề nhau khác màu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>G</strong> tô được 2 màu: Đỏ = \\(\\{a, b, d\\}\\), Xanh = \\(\\{g, f, e, c\\}\\).</li>\n<li><strong>H</strong> chứa tam giác \\(a - b - e - a\\) nên không phải hai phía. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn 1 giây:</strong> Thấy 3 đỉnh nối thành tam giác kín (như <code>a–b–e</code> trong H) là loại thẳng đồ thị đó!</li>\n</ul>"
  },
  {
    "id": 652,
    "code": "[C11-BST-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Binary Search Trees</em>)",
    "topic": "Tìm chiều cao của cây tìm kiếm nhị phân (BST) dựng từ danh sách số.",
    "cheat": "Chèn lần lượt từ gốc <code>4</code> (mức 0):<br>• Nhánh trái: <code>4 → 1 (1) → 0, 2 (2)</code><br>• Nhánh phải: <code>4 → 11 (1) → 5 (2) → 7 (3) → 9 (4) → 8 (5)</code>!<br>Mức sâu nhất đạt <strong><code>5</code></strong> (tại nút <code>8</code>) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>height of the binary search tree</span> of the following list?<br><code>{4, 11, 1, 5, 7, 9, 0, 2, 8, 13}</code></p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao của cây tìm kiếm nhị phân (BST)</span> dựng từ dãy <code>{4, 11, 1, 5, 7, 9, 0, 2, 8, 13}</code> là bao nhiêu?</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chèn phần tử đầu làm gốc (mức 0). Mỗi phần tử mới đi sang trái nếu nhỏ hơn, sang phải nếu lớn hơn.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đường đi dài nhất từ gốc: \\(4 \\to 11 \\to 5 \\to 7 \\to 9 \\to 8\\) gồm 6 đỉnh, độ dài 5 cạnh \\(\\implies\\) chiều cao bằng 5. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ quy ước:</strong> Chiều cao cây là số cạnh trên đường đi dài nhất từ gốc đến lá (gốc ở mức 0).</li>\n</ul>"
  },
  {
    "id": 653,
    "code": "[C1-QUA-05]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ <em>\"No student has a friend who is good at every subject\"</em>.",
    "cheat": "• <em>\"No student has a friend...\"</em> \\(\\implies\\) Không tồn tại \\(x\\) và \\(y\\) sao cho \\(x, y\\) là bạn: <strong><code>¬∃x∃y(F(x, y) ∧ ...)</code></strong><br>• <em>\"...who is good at every subject\"</em> \\(\\implies\\) <strong><code>∀z L(y, z)</code></strong><br>Ghép lại: <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(L(x, y) =\\) \"student \\(x\\) is good at subject \\(y\\)\"<br>\\(F(x, y) =\\) \"\\(x\\) and \\(y\\) are friends\".<br>What is <span class='kw' data-k='1'>logical expression</span> of the sentence<br><em>\"No student has a friend who is good at every subject\"</em>?</p><p>(i) \\(\\neg\\forall x \\exists y(F(x, y) \\land \\forall z L(y, z))\\)<br>(ii) \\(\\neg\\exists x \\exists y(F(x, y) \\land \\forall z L(y, z))\\)<br>(iii) \\(\\neg\\exists x \\forall y(F(x, y) \\land \\forall z L(y, z))\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>biểu thức logic</span> của câu <em>\"Không có sinh viên nào có một người bạn giỏi mọi môn học\"</em>.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cấu trúc <em>\"No X has a Y such that ...\"</em> dịch trực tiếp là \\(\\neg\\exists x \\exists y (\\dots)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg\\exists x \\exists y (F(x, y) \\land \\forall z L(y, z))\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt (i) và (ii):</strong> \\(\\neg\\forall x\\) nghĩa là <em>\"Không phải mọi sinh viên...\"</em> (tức vẫn có thể có người có bạn như vậy!), còn <em>\"No student...\"</em> phải là \\(\\neg\\exists x\\)!</li>\n</ul>"
  },
  {
    "id": 654,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"Some students at your school either play badminton or know Java, or both.\"</em>",
    "cheat": "• <code>Some students at your school</code> \\(\\implies \\exists x (C(x) \\land \\dots)\\)<br>• <code>either play badminton or know Java, or both</code> (phép tuyển thông thường) \\(\\implies (P(x) \\lor J(x))\\)<br>\\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(C(x)\\) be the statement \"\\(x\\) is a student in your school\",<br>\\(P(x)\\) the statement \"\\(x\\) plays badminton\"<br>\\(J(x)\\) the statement \"\\(x\\) knows the computer language Java\".<br>The domain for quantifiers consists of all people.<br>Express the sentence<br><em>\"<span class='kw' data-k='1'>Some students</span> at your school <span class='kw' data-k='2'>either play badminton or know Java, or both</span>.\"</em><br>in terms of \\(C(x), P(x), J(x)\\), quantifiers, and logical connectives.</p>",
    "viQ": "<p>Dịch câu <em>\"<span class='kw' data-k='1'>Một số sinh viên</span> ở trường bạn <span class='kw' data-k='2'>chơi cầu lông hoặc biết Java, hoặc cả hai</span>\"</em> sang biểu thức logic.</p>",
    "options": {
      "A": "(i) \\(\\exists x (C(x) \\land (P(x) \\lor J(x)))\\)",
      "B": "(ii) \\(\\exists x (C(x) \\to (P(x) \\lor J(x)))\\)",
      "C": "(iii) \\(\\exists x (C(x) \\to (P(x) \\oplus J(x)))\\)",
      "D": "(iv) \\(\\exists x (C(x) \\land (P(x) \\oplus J(x)))\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li><code>Some</code> dùng \\(\\exists x (C(x) \\land \\dots)\\); cụm <em>\"or both\"</em> khẳng định dùng phép tuyển thường \\(\\lor\\) (không phải tuyển loại trừ \\(\\oplus\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\exists x (C(x) \\land (P(x) \\lor J(x)))\\), khớp <strong>(i)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ phân biệt:</strong> Có <em>\"or both\"</em> dùng \\(\\lor\\); có <em>\"but not both\"</em> mới dùng \\(\\oplus\\)!</li>\n</ul>"
  },
  {
    "id": 655,
    "code": "[C2-SUM-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Summations</em>)",
    "topic": "Tính tổng kép \\(\\sum_{i=0}^{2} \\sum_{j=1}^{3} (2i + j)\\).",
    "cheat": "• Tổng trong theo \\(j=1..3\\): \\((2i+1)+(2i+2)+(2i+3) = 6i + 6\\)<br>• Tổng ngoài theo \\(i=0,1,2\\): \\(6 + 12 + 18 = \\mathbf{36}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>(See picture)<br><span class='kw' data-k='1'>Find the sum</span><br>\\[\\sum_{i=0}^{2} \\sum_{j=1}^{3} (2i + j)\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính tổng</span> \\(\\sum_{i=0}^{2} \\sum_{j=1}^{3} (2i + j)\\).</p>",
    "options": {
      "A": "40",
      "B": "32",
      "C": "24",
      "D": "36",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tổng bên trong theo biến \\(j\\) trước (coi \\(i\\) như hằng số), sau đó tính tổng bên ngoài theo \\(i\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\sum_{j=1}^{3}(2i + j) = 6i + (1+2+3) = 6i + 6\\).</li>\n<li>\\(\\sum_{i=0}^{2}(6i + 6) = 6 + 12 + 18 = 36\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận cận dưới của \\(i\\):</strong> \\(i\\) chạy từ <code>0</code> đến <code>2</code> (3 giá trị), còn \\(j\\) chạy từ <code>1</code> đến <code>3</code> (3 giá trị).</li>\n</ul>"
  },
  {
    "id": 656,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề tương đương logic với \\(p \\to q\\).",
    "cheat": "Mệnh đề kéo theo \\(p \\to q\\) luôn tương đương với <strong>mệnh đề phản đảo</strong> (<em>contrapositive</em>): <strong>\\(\\neg q \\to \\neg p\\)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following propositions is <span class='kw' data-k='1'>logically equivalent to \\(p \\to q\\)</span>?</p>",
    "viQ": "<p>Mệnh đề nào sau đây <span class='kw' data-k='1'>tương đương logic với \\(p \\to q\\)</span>?</p>",
    "options": {
      "A": "\\(\\neg q \\to \\neg p\\)",
      "B": "\\(q \\to p\\)",
      "C": "\\(\\neg p \\to \\neg q\\)",
      "D": "\\(p \\land \\neg q\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép kéo theo \\(p \\to q\\) tương đương với phản đảo \\(\\neg q \\to \\neg p\\) (và không tương đương với đảo \\(q \\to p\\) hay nghịch đảo \\(\\neg p \\to \\neg q\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg q \\to \\neg p \\equiv \\neg(\\neg q) \\lor \\neg p \\equiv q \\lor \\neg p \\equiv p \\to q\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ quy tắc:</strong> Đảo + Phủ định cả hai vế mới giữ nguyên chân trị!</li>\n</ul>"
  },
  {
    "id": 657,
    "code": "[C3-CMP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Complexity</em>)",
    "topic": "Đánh giá độ phức tạp thời gian của đoạn mã rẽ nhánh <code>if-else</code>.",
    "cheat": "Khi \\(n\\) lớn (\\(n \\ge 10\\)), nhánh <code>else</code> chạy Instruction C (\\(O(n\\log n)\\)).<br>Tổng thời gian = \\(O(n) + O(n\\log n) = \\mathbf{O(n \\log n)}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>time complexity</span> of the following algorithm segment, given that the running times of Instructions A, B and C are \\(O(n)\\), \\(O(\\log n)\\) and \\(O(n\\log n)\\), respectively?</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">Instruction A\nif n &lt; 10 then\n    Instruction B\nelse\n    Instruction C\nend</pre>",
    "viQ": "<p><span class='kw' data-k='1'>Độ phức tạp thời gian</span> của đoạn thuật toán trên là bao nhiêu, biết thời gian chạy của A, B, C lần lượt là \\(O(n), O(\\log n), O(n\\log n)\\)?</p>",
    "options": {
      "A": "(i) \\(O(\\log n)\\)",
      "B": "(ii) \\(O(n)\\)",
      "C": "(iii) \\(O(n \\log n)\\)",
      "D": "(iv) \\(O(n^2)\\)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Độ phức tạp tiệm cận xét khi \\(n \\to \\infty\\) (nên luôn rơi vào nhánh <code>else</code> với \\(n \\ge 10\\)) và lấy bậc lớn nhất theo quy tắc cộng Big-O.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(O(n) + O(n\\log n) = O(\\max(n, n\\log n)) = O(n\\log n)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Điều kiện <code>n &lt; 10</code> chỉ xảy ra với \\(n\\) nhỏ hữu hạn, không ảnh hưởng độ phức tạp tiệm cận khi \\(n \\to \\infty\\)!</li>\n</ul>"
  },
  {
    "id": 658,
    "code": "[C5-REC-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm định nghĩa đệ quy cho dãy \\(\\{a_n = 5n\\}, n = 1, 2, 3, \\dots\\)",
    "cheat": "Dãy bắt đầu từ \\(n = 1\\): \\(a_1 = 5(1) = \\mathbf{5}\\), số hạng sau hơn số hạng trước 5 đơn vị: <strong>\\(a_n = a_{n-1} + 5\\)</strong> với \\(n = 2, 3, \\dots\\)<br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>recursive definition</span> of the sequence \\(\\{a_n = 5n\\},\\ n = 1, 2, 3, \\dots\\)</p><p>(i) \\(a_0 = 0,\\ a_n = a_{n-1} + 5\\) for \\(n = 1, 2, 3, \\dots\\)<br>(ii) \\(a_1 = 1,\\ a_n = a_{n-1} + 5\\) for \\(n = 2, 3, \\dots\\)<br>(iii) \\(a_1 = 5,\\ a_{n-1} = a_n + 5\\) for \\(n = 2, 3, \\dots\\)<br>(iv) \\(a_1 = 5,\\ a_n = a_{n-1} + 5\\) for \\(n = 2, 3, \\dots\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> của dãy \\(\\{a_n = 5n\\},\\ n = 1, 2, 3, \\dots\\)</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dãy bắt đầu từ chỉ số \\(n = 1\\) nên điều kiện đầu phải là \\(a_1 = 5\\), và công thức truy hồi tính \\(a_n\\) theo \\(a_{n-1}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_1 = 5\\) và \\(a_n = 5n = 5(n-1) + 5 = a_{n-1} + 5\\) với \\(n \\ge 2\\), khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) (C):</strong> Đảo ngược vế thành \\(a_{n-1} = a_n + 5\\) sẽ tạo dãy giảm dần \\(5, 0, -5, \\dots\\)!</li>\n</ul>"
  },
  {
    "id": 659,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính ngược \\(f(2)\\) từ \\(f(8) = 14\\) và \\(f(n) = 3f(n/2) - n - 2\\).",
    "cheat": "Giải ngược từ \\(n = 8 \\to 4 \\to 2\\):<br>• \\(f(8) = 3f(4) - 8 - 2 = 14 \\implies 3f(4) = 24 \\implies f(4) = \\mathbf{8}\\)<br>• \\(f(4) = 3f(2) - 4 - 2 = 8 \\implies 3f(2) = 14 \\implies f(2) = \\mathbf{\\frac{14}{3}}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(f(2)\\)</span> if \\(f(8) = 14\\) and \\(f(n) = 3f(n/2) - n - 2\\).</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>\\(f(2)\\)</span> biết \\(f(8) = 14\\) và \\(f(n) = 3f(n/2) - n - 2\\).</p>",
    "options": {
      "A": "8",
      "B": "14",
      "C": "\\(\\frac{14}{3}\\)",
      "D": "\\(\\frac{22}{9}\\)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay \\(n = 8\\) để tìm \\(f(4)\\), sau đó thay \\(n = 4\\) để tìm \\(f(2)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(14 = 3f(4) - 10 \\implies f(4) = 8\\).</li>\n<li>\\(8 = 3f(2) - 6 \\implies f(2) = \\frac{14}{3}\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ trừ đúng giá trị \\(n\\):</strong> Ở bước đầu \\(n = 8\\) (trừ \\(8 + 2 = 10\\)), bước sau \\(n = 4\\) (trừ \\(4 + 2 = 6\\)).</li>\n</ul>"
  },
  {
    "id": 660,
    "code": "[C3-CMP-04]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Big-O</em>)",
    "topic": "Tìm đánh giá Big-O tốt nhất cho \\(f(n)^{g(n)} + \\frac{h(n)}{g(n)}\\).",
    "cheat": "Biết \\(f(n) = O(\\log n)\\), \\(g(n) = O(1)\\) (hằng số), \\(h(n) = O(n)\\):<br>• \\(f(n)^{g(n)} = (\\log n)^c = O(n)\\)<br>• \\(\\frac{h(n)}{g(n)} = O(n)\\)<br>Tổng hai số hạng cùng bậc tối đa \\(O(n)\\) \\(\\implies\\) <strong>(ii) \\(O(n)\\)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Suppose that \\(f(n)\\) is \\(O(\\log n)\\), \\(g(n)\\) is \\(O(1)\\) and \\(h(n)\\) is \\(O(n)\\). Find the <span class='kw' data-k='1'>best big-O estimate</span> of<br>\\[f(n)^{g(n)} + \\frac{h(n)}{g(n)}\\]</p>",
    "viQ": "<p>Giả sử \\(f(n)\\) là \\(O(\\log n)\\), \\(g(n)\\) là \\(O(1)\\) và \\(h(n)\\) là \\(O(n)\\). Tìm <span class='kw' data-k='1'>đánh giá Big-O tốt nhất</span> cho \\(f(n)^{g(n)} + \\frac{h(n)}{g(n)}\\).</p>",
    "options": {
      "A": "(i) \\(O(\\log n)\\)",
      "B": "(ii) \\(O(n)\\)",
      "C": "(iii) \\(O(n \\log n)\\)",
      "D": "(iv) \\(O(n^2)\\)",
      "E": "(v) \\(O(n^2 \\log n)\\)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi lũy thừa hằng số của \\(\\log n\\) đều tăng chậm hơn \\(n\\), còn \\(h(n)/g(n)\\) có bậc \\(O(n)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(n)^{g(n)} = O((\\log n)^c) \\subset O(n)\\) và \\(h(n)/g(n) = O(n)\\), nên tổng là \\(O(n)\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ quy tắc:</strong> \\((\\log n)^c = o(n)\\) với mọi hằng số \\(c > 0\\), nên số hạng trội nhất là \\(O(n)\\).</li>\n</ul>"
  },
  {
    "id": 661,
    "code": "[C10-GRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Số cạnh của các đồ thị đặc biệt \\(C_n, K_{m,n}, W_n, K_n\\).",
    "cheat": "Kiểm tra số cạnh chuẩn:<br>• (i) \\(C_n\\) có \\(n\\) cạnh (sai \\(2n\\))<br>• <strong>(ii) \\(K_{m,n}\\) có \\(mn\\) cạnh</strong> (Đúng!)<br>• (iii) \\(W_n\\) có \\(2n\\) cạnh (sai \\(2n+1\\))<br>• (iv) \\(K_n\\) có \\(\\frac{n(n-1)}{2}\\) cạnh (sai \\(n^2\\))<br>\\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Fill in the blank: <span class='kw' data-k='1'>\"The graph ... has ... edges\"</span></p><p>(i) \\(C_n,\\ 2n\\)<br>(ii) \\(K_{m,n},\\ mn\\)<br>(iii) \\(W_n,\\ 2n + 1\\)<br>(iv) \\(K_n,\\ n^2\\)</p>",
    "viQ": "<p>Điền vào chỗ trống: <span class='kw' data-k='1'>\"Đồ thị ... có ... cạnh\"</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(i)",
      "E": "(iii)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị hai phía đầy đủ \\(K_{m,n}\\) nối mỗi đỉnh trong \\(m\\) đỉnh bên này với tất cả \\(n\\) đỉnh bên kia nên có đúng \\(m \\cdot n\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có phát biểu <strong>(ii)</strong> đúng. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhắc nhanh số cạnh:</strong> \\(C_n: n\\), \\(W_n: 2n\\), \\(K_n: \\frac{n(n-1)}{2}\\), \\(K_{m,n}: mn\\), \\(Q_n: n 2^{n-1}\\).</li>\n</ul>"
  },
  {
    "id": 662,
    "code": "[C4-MOD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Modular Exponentiation</em>)",
    "topic": "Các số dư ĐƯỢC CHỌN trong thuật toán bình phương và nhân tính \\(9^{14} \\bmod 21\\).",
    "cheat": "Đổi số mũ sang nhị phân: \\(14 = (1110)_2 = 0\\cdot 2^0 + 1\\cdot 2^1 + 1\\cdot 2^2 + 1\\cdot 2^3\\):<br>• \\(9^1 \\bmod 21 = 9\\) (bit <code>0</code> \\(\\to\\) <em>bỏ qua</em>)<br>• \\(9^2 \\bmod 21 = 81 \\bmod 21 = \\mathbf{18}\\) (bit <code>1</code> \\(\\to\\) <strong>Chọn 18</strong>)<br>• \\(18^2 \\bmod 21 = 324 \\bmod 21 = \\mathbf{9}\\) (bit <code>1</code> \\(\\to\\) <strong>Chọn 9</strong>)<br>• \\(9^2 \\bmod 21 = \\mathbf{18}\\) (bit <code>1</code> \\(\\to\\) <strong>Chọn 18</strong>)<br>\\(\\implies\\) <strong><code>18, 9, 18</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>To compute \\(9^{14} \\bmod 21\\) using the <span class='kw' data-k='1'>modular exponentiation algorithm</span>, the <span class='kw' data-k='2'>remainders CHOSEN</span> for the last calculation are____________</p>",
    "viQ": "<p>Để tính \\(9^{14} \\bmod 21\\) bằng <span class='kw' data-k='1'>thuật toán lũy thừa modulo</span>, các <span class='kw' data-k='2'>số dư ĐƯỢC CHỌN</span> cho phép tính cuối cùng là ____________</p>",
    "options": {
      "A": "9, 18",
      "B": "9, 18, 9",
      "C": "9, 18, 9, 18",
      "D": "18, 9, 18",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chỉ những lũy thừa \\(b^{2^k} \\bmod m\\) tương ứng với bit <code>1</code> trong biểu diễn nhị phân của số mũ mới được chọn nhân vào kết quả cuối.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(14 = (1110)_2\\) có bit thấp nhất bằng 0 (bỏ \\(9^1\\)), 3 bit cao bằng 1 tương ứng với các số dư <code>18, 9, 18</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn C:</strong> \\(9, 18, 9, 18\\) là <em>tất cả</em> các số dư sinh ra, nhưng câu hỏi nhấn mạnh <strong>CHOSEN</strong> (chỉ lấy các bit bằng 1)!</li>\n</ul>"
  },
  {
    "id": 663,
    "code": "[C2-SUM-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Summations</em>)",
    "topic": "Tính tổng đan dấu \\(\\sum_{i=1}^{100} (-1)^i i\\).",
    "cheat": "Gom 100 số hạng thành 50 cặp liên tiếp:<br>\\((-1 + 2) + (-3 + 4) + \\dots + (-99 + 100) = \\underbrace{1 + 1 + \\dots + 1}_{50\\text{ cặp}} = \\mathbf{50}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(\\displaystyle\\sum_{i=1}^{100} (-1)^i i\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính</span> \\(\\displaystyle\\sum_{i=1}^{100} (-1)^i i\\).</p>",
    "options": {
      "A": "100",
      "B": "5050",
      "C": "50",
      "D": "0"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi cặp hai số liên tiếp \\(-(2k-1) + 2k = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ 1 đến 100 có 50 cặp, mỗi cặp bằng 1 \\(\\implies 50 \\times 1 = 50\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Nếu cận trên là số lẻ (ví dụ 99) thì mới dư số hạng cuối \\(-99\\); ở đây cận trên 100 chẵn nên tròn 50 cặp!</li>\n</ul>"
  },
  {
    "id": 664,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm tích Descartes \\(A \\times B\\).",
    "cheat": "\\(|A| = 3,\\ |B| = 2 \\implies A \\times B\\) gồm 6 cặp có thứ tự \\((a, b)\\) với \\(a \\in \\{1,2,3\\},\\ b \\in \\{1,2\\}\\):<br><code>{(1,1), (1,2), (2,1), (2,2), (3,1), (3,2)}</code> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>Let \\(A = \\{1, 2, 3\\};\\ B = \\{1, 2\\}\\). What is <span class='kw' data-k='1'>\\(A \\times B\\)</span>?</p><p>(i) \\(\\{(1,1), (1,2), (2,1), (2,2), (3,1), (3,2)\\}\\)<br>(ii) \\(\\{(1,1), (3,2), (2,1), (2,2), (3,1), (3,2)\\}\\)<br>(iii) \\(\\{(1,1), (1,3), (2,1), (2,2), (3,1), (3,2)\\}\\)<br>(iv) \\(\\{(1,1), (3,2), (2,1), (2,2), (3,1), (1,3)\\}\\)</p>",
    "viQ": "<p>Cho \\(A = \\{1, 2, 3\\};\\ B = \\{1, 2\\}\\). <span class='kw' data-k='1'>\\(A \\times B\\)</span> là tập nào?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(A \\times B = \\{(a, b) \\mid a \\in A \\text{ và } b \\in B\\}\\). Thành phần thứ hai chỉ được lấy từ \\(B = \\{1, 2\\}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(iii) và (iv) chứa cặp \\((1,3)\\) với \\(3 \\notin B\\); (ii) lặp \\((3,2)\\) và thiếu \\((1,2)\\). Chỉ có <strong>(i)</strong> đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhìn 1 giây:</strong> Thấy phần tử thứ hai bằng <code>3</code> (như <code>(1,3)</code>) là loại ngay vì \\(3 \\notin B\\)!</li>\n</ul>"
  },
  {
    "id": 665,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Spanning Trees</em>)",
    "topic": "Đếm số cây khung phân biệt của đồ thị \\(K_{2,2}\\).",
    "cheat": "\\(K_{2,2}\\) chính là chu trình 4 đỉnh \\(C_4\\) (có 4 cạnh).<br>Bỏ bớt bất kỳ 1 cạnh nào trong 4 cạnh ta được 1 cây khung \\(\\implies\\) có đúng <strong><code>4</code></strong> cây khung! \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>different spanning trees</span> does the graph <span class='kw' data-k='2'>\\(K_{2,2}\\)</span> have?</p>",
    "viQ": "<p>Đồ thị <span class='kw' data-k='2'>\\(K_{2,2}\\)</span> có bao nhiêu <span class='kw' data-k='1'>cây khung phân biệt</span>?</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị hai phía đầy đủ \\(K_{2,2}\\) đẳng cấu với chu trình \\(C_4\\) (4 đỉnh, 4 cạnh).</li>\n<li>Số cây khung của \\(K_{m,n}\\) là \\(m^{n-1} \\cdot n^{m-1} = 2^{1} \\cdot 2^{1} = 4\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cây khung của \\(C_4\\) có 3 cạnh, thu được bằng cách xóa đúng 1 trong 4 cạnh \\(\\implies\\) có 4 cây khung. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Công thức bỏ túi cho \\(C_n\\): luôn có đúng \\(n\\) cây khung phân biệt!</li>\n</ul>"
  },
  {
    "id": 666,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm \\(\\gcd(m, n)\\) từ phân tích thừa số nguyên tố của \\(m\\) và \\(m \\cdot n\\).",
    "cheat": "Chia \\(mn\\) cho \\(m\\) để tìm \\(n\\):<br>• \\(m = 7^5 \\cdot 11^{12} \\cdot 13^{90}\\)<br>• \\(n = \\frac{2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}}{7^5 \\cdot 11^{12} \\cdot 13^{90}} = 2^4 \\cdot 7^3 \\cdot 11^{14}\\)<br>Lấy số mũ <strong>nhỏ nhất</strong> của các thừa số chung: <strong>\\(7^3 \\cdot 11^{12}\\)</strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(m = 7^5 \\cdot 11^{12} \\cdot 13^{90}\\) and \\(mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}\\). Find <span class='kw' data-k='1'>\\(\\gcd(m, n)\\)</span>.</p>",
    "viQ": "<p>Cho \\(m = 7^5 \\cdot 11^{12} \\cdot 13^{90}\\) và \\(mn = 2^4 \\cdot 7^8 \\cdot 11^{26} \\cdot 13^{90}\\). Tìm <span class='kw' data-k='1'>\\(\\gcd(m, n)\\)</span>.</p>",
    "options": {
      "A": "(i) \\(11^4 \\cdot 13^{90}\\)",
      "B": "(ii) \\(2^4 \\cdot 7^{90}\\)",
      "C": "(iii) \\(11^4 \\cdot 7^5\\)",
      "D": "(iv) \\(7^3 \\cdot 11^{12}\\)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ \\(m\\) và tích \\(mn\\), ta suy ra \\(n = mn / m\\), rồi áp dụng công thức ƯCLN lấy số mũ nhỏ nhất cho mỗi thừa số nguyên tố.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(n = 2^4 \\cdot 7^{8-5} \\cdot 11^{26-12} = 2^4 \\cdot 7^3 \\cdot 11^{14}\\).</li>\n<li>\\(\\gcd(m, n) = 7^{\\min(5,3)} \\cdot 11^{\\min(12,14)} = 7^3 \\cdot 11^{12}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng quên chia cho \\(m\\) trước:</strong> Thừa số \\(13^{90}\\) biến mất trong \\(n\\) (vì \\(90 - 90 = 0\\)) nên không còn trong \\(\\gcd(m, n)\\)!</li>\n</ul>"
  },
  {
    "id": 667,
    "code": "[C2-FUN-04]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra quy tắc nào là hàm số từ \\(\\mathbb{N}\\) vào \\(\\mathbb{N}\\).",
    "cheat": "Kiểm tra từng quy tắc trên tập số tự nhiên \\(\\mathbb{N}\\):<br>• (i) \\(f(n)=n-1\\): tại \\(n=0\\) ra \\(-1 \\notin \\mathbb{N}\\) (Loại)<br>• (ii) \\(f(n)=\\frac{n^2-1}{n-1}\\): không xác định tại \\(n=1\\) (Loại)<br>• <strong>(iii) \\(f(n)=2n+1\\)</strong>: xác định với mọi \\(n \\in \\mathbb{N}\\) và luôn thuộc \\(\\mathbb{N}\\) (Đúng!)<br>• (iv) \\(f(n)=\\pm n\\): 1 đầu vào cho 2 đầu ra (Loại)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following rules is a <span class='kw' data-k='1'>function from \\(N\\) to \\(N\\)</span>?</p><p>(i) \\(f(n) = n - 1\\)<br>(ii) \\(f(n) = \\dfrac{n^2 - 1}{n - 1}\\)<br>(iii) \\(f(n) = 2n + 1\\)<br>(iv) \\(f(n) = \\pm n\\)</p>",
    "viQ": "<p>Quy tắc nào sau đây là một <span class='kw' data-k='1'>hàm số từ \\(\\mathbb{N}\\) vào \\(\\mathbb{N}\\)</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một quy tắc là hàm số từ \\(A\\) vào \\(B\\) khi mọi phần tử \\(a \\in A\\) đều cho ra <strong>đúng một</strong> giá trị duy nhất thuộc \\(B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có <strong>(iii)</strong> \\(f(n) = 2n + 1\\) xác định với mọi \\(n \\in \\mathbb{N}\\) và cho giá trị duy nhất thuộc \\(\\mathbb{N}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy rút gọn (ii):</strong> Không được rút gọn \\(\\frac{n^2-1}{n-1} = n+1\\) khi chưa loại điểm \\(n = 1\\) (gây chia cho 0)!</li>\n</ul>"
  },
  {
    "id": 668,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề SAI trên miền số nguyên dương \\(\\mathbb{Z}^+\\).",
    "cheat": "Thử giá trị nhỏ nhất \\(x = 1 \\in \\mathbb{Z}^+\\):<br>• <strong>(i) \\(\\forall x(x^2 > x)\\)</strong>: Với \\(x=1 \\implies 1^2 > 1\\) (<strong>SAI!</strong>)<br>• (ii) \\(\\exists x(x^2 \\ge x)\\): Đúng (chọn \\(x=1\\))<br>• (iii) \\(\\forall x(|x| > 0)\\): Đúng (mọi số nguyên dương đều \\(\\ge 1 > 0\\))<br>\\(\\implies\\) <strong>Chỉ có (i) sai</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which statements are <span class='kw' data-k='1'>False</span> over the domain of <span class='kw' data-k='2'>positive integers</span>?</p><p>(i) \\(\\forall x(x^2 > x)\\)<br>(ii) \\(\\exists x(x^2 \\ge x)\\)<br>(iii) \\(\\forall x(|x| > 0)\\)</p>",
    "viQ": "<p>Mệnh đề nào <span class='kw' data-k='1'>Sai</span> trên miền <span class='kw' data-k='2'>các số nguyên dương</span>?</p>",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Chỉ có (i)",
      "B": "Chỉ có (ii)",
      "C": "Chỉ có (iii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề phổ quát \\(\\forall x P(x)\\) sai chỉ cần tồn tại một phản ví dụ trong miền (thường thử ngay \\(x = 1\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai tại \\(x = 1\\) vì \\(1^2 = 1 \\not> 1\\). (ii) và (iii) đều Đúng. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo quen thuộc:</strong> Với miền <em>positive integers</em>, luôn thử ngay <code>x = 1</code> đầu tiên!</li>\n</ul>"
  },
  {
    "id": 669,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Hamilton Circuits</em>)",
    "topic": "Độ dài chu trình Hamilton trong đồ thị lập phương \\(Q_3\\).",
    "cheat": "Đồ thị lập phương \\(Q_3\\) có \\(2^3 = \\mathbf{8}\\) đỉnh.<br>Chu trình Hamilton đi qua mỗi đỉnh đúng 1 lần rồi quay về gốc \\(\\implies\\) độ dài bằng đúng số đỉnh = <strong><code>8</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>What is the <span class='kw' data-k='1'>length of a Hamilton circuit</span> in the graph <span class='kw' data-k='2'>\\(Q_3\\)</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Độ dài của một chu trình Hamilton</span> trong đồ thị <span class='kw' data-k='2'>\\(Q_3\\)</span> là bao nhiêu?</p>",
    "options": {
      "A": "8",
      "B": "7",
      "C": "12",
      "D": "3"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Độ dài của chu trình Hamilton trên đồ thị \\(n\\) đỉnh luôn bằng đúng số đỉnh \\(n\\).</li>\n<li>Đồ thị \\(n\\)-lập phương \\(Q_n\\) có \\(2^n\\) đỉnh và \\(n \\cdot 2^{n-1}\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(Q_3\\) có \\(2^3 = 8\\) đỉnh \\(\\implies\\) chu trình Hamilton có độ dài 8 cạnh. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng nhầm sang số cạnh (12) hay đường đi Hamilton (7):</strong> Chu trình Hamilton đóng vòng nên có số cạnh bằng đúng số đỉnh (8)!</li>\n</ul>"
  },
  {
    "id": 670,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu danh sách (i)–(v)",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recurrence Relations</em>)",
    "topic": "[ĐỀ LỖI] Hệ thức truy hồi cho số cách ghi đúng \\(n\\) điểm (1, 2, hoặc 3 điểm mỗi lượt) — web thiếu <code>(i)–(v)</code>.",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Hệ thức truy hồi đúng cho bài toán này là \\(a_n = a_{n-1} + a_{n-2} + a_{n-3}\\) (\\(n \\ge 3\\)).<br>Tuy nhiên web nguồn không hiển thị danh sách <code>(i)–(v)</code> nên không thể chọn nhãn đáp án.",
    "q": "<p><strong>[ĐỀ LỖI — Web không hiển thị danh sách (i)–(v)]</strong><br>Let \\(a_n\\) be the number of ways to score exactly \\(n\\) points in a game (for \\(n \\ge 3\\)) if a player can score 1, 2, or 3 points in a single move. Which of the following <span class='kw' data-k='1'>recurrence relations</span> can be used to determine \\(a_n\\), given the appropriate initial conditions?</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Cho \\(a_n\\) là số cách ghi đúng \\(n\\) điểm (\\(n \\ge 3\\)) với mỗi lượt ghi 1, 2 hoặc 3 điểm. <span class='kw' data-k='1'>Hệ thức truy hồi</span> nào đúng? <em>(web thiếu danh sách (i)–(v))</em></p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)",
      "E": "(v)"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo nước đi cuối cùng (1, 2 hoặc 3 điểm), ta có \\(a_n = a_{n-1} + a_{n-2} + a_{n-3}\\).</li>\n<li><strong>Lỗi đề nguồn:</strong> Không hiển thị nội dung các công thức <code>(i)–(v)</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung danh sách <code>(i)–(v)</code> từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>670</code>.</li>\n</ul>"
  },
  {
    "id": 671,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"Every student knows some programming language\"</em>.",
    "cheat": "• <code>Every student</code> \\(\\implies \\forall x(P(x) \\to \\dots)\\)<br>• <code>knows some programming language</code> \\(\\implies \\exists y Q(x, y)\\)<br>Viết dạng tiền tố: <strong>\\(\\forall x \\exists y(P(x) \\to Q(x, y))\\)</strong> \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>(See picture)<br>Let \\(P(x) =\\) \"\\(x\\) is a student\"<br>\\(Q(x, y) =\\) \"\\(x\\) knows the programming language \\(y\\)\"<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span><br><em>\"Every student knows some programming language\"</em></p><p>(i) \\(\\forall y \\exists x(P(x) \\to Q(x, y))\\)<br>(ii) \\(\\forall x \\exists y(P(x) \\to Q(x, y))\\)<br>(iii) \\(\\forall x \\exists y(P(x) \\land Q(x, y))\\)<br>(iv) \\(\\forall y \\exists x(P(x) \\land Q(x, y))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Mọi sinh viên đều biết một ngôn ngữ lập trình nào đó\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iv)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề \\(\\forall x (P(x) \\to \\exists y Q(x, y))\\) tương đương với \\(\\forall x \\exists y (P(x) \\to Q(x, y))\\) vì biến \\(y\\) không xuất hiện tự do trong \\(P(x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự lượng từ đúng là \\(\\forall x \\exists y\\) (mỗi sinh viên có thể biết ngôn ngữ khác nhau) kết hợp phép kéo theo \\(P(x) \\to Q(x, y)\\), khớp <strong>(ii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii) (A):</strong> \\(\\forall x\\) không được dùng phép hội \\(\\land\\) với \\(P(x)\\), vì sẽ mang nghĩa <em>\"mọi người đều là sinh viên\"</em>!</li>\n</ul>"
  },
  {
    "id": 672,
    "code": "[C5-REC-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm hệ thức đệ quy cho dãy \\(\\{a_n = n^2 - n + 1\\}\\).",
    "cheat": "Tính hiệu hai số hạng liên tiếp:<br>• \\(a_1 = 1^2 - 1 + 1 = \\mathbf{1}\\)<br>• \\(a_{n+1} - a_n = [(n+1)^2 - (n+1) + 1] - [n^2 - n + 1] = \\mathbf{2n}\\)<br>\\(\\implies a_1 = 1,\\ a_{n+1} = a_n + 2n\\) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive relation</span> for the sequence \\(\\{a_n = n^2 - n + 1\\}\\).</p><p>(i) \\(a_1 = 1,\\quad a_{n+1} = a_n + 2n + 1,\\quad n \\ge 1\\)<br>(ii) \\(a_1 = 1,\\quad a_{n+1} = a_n + 2n,\\quad n \\ge 1\\)<br>(iii) \\(a_1 = 1,\\quad a_{n+1} = a_n + 2n - 1,\\quad n \\ge 1\\)<br>(iv) \\(a_1 = 1,\\quad a_{n+1} = a_n + 2n - 2,\\quad n \\ge 1\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>hệ thức đệ quy</span> cho dãy \\(\\{a_n = n^2 - n + 1\\}\\).</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(i)",
      "D": "(iii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính hiệu \\(a_{n+1} - a_n\\) để rút ra quy luật tăng thêm ở mỗi bước.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_1 = 1, a_2 = 3, a_3 = 7\\). Thử \\(n = 1\\): \\(a_2 = a_1 + 2(1) = 1 + 2 = 3\\), chỉ có <strong>(ii)</strong> khớp! <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh 3 giây:</strong> Tính \\(a_1 = 1, a_2 = 3\\) rồi thay \\(n = 1\\) vào 4 công thức: chỉ có (ii) cho \\(1 + 2(1) = 3\\)!</li>\n</ul>"
  },
  {
    "id": 673,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Adjacency Matrix</em>)",
    "topic": "Tính chất đường chéo chính của ma trận kề \\(A\\) của đồ thị vô hướng \\(G\\).",
    "cheat": "Phần tử \\(a_{ii}\\) trên đường chéo chính biểu diễn số cạnh khuyên (<em>loops</em>) tại đỉnh \\(i\\).<br>Nếu \\(G\\) không có khuyên (<em>no loops</em>) \\(\\implies\\) đường chéo chính của \\(A\\) toàn số <strong>0</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(G\\) be an undirected graph and \\(A\\) be the <span class='kw' data-k='1'>adjacency matrix</span> of \\(G\\). Choose the <span class='kw' data-k='2'>correct statement</span> among the following:</p>",
    "viQ": "<p>Cho \\(G\\) là đồ thị vô hướng và \\(A\\) là <span class='kw' data-k='1'>ma trận kề</span> của \\(G\\). Chọn <span class='kw' data-k='2'>phát biểu đúng</span>:</p>",
    "options": {
      "A": "The entries on the main diagonal of A are all equal to 0.",
      "B": "The entries of the matrix A can only take the values 0 or 1.",
      "C": "If A has a non-zero entry on the main diagonal, then G has at least one multiple edge.",
      "D": "If G has no loops, then the entries on the main diagonal of A are all equal to 0."
    },
    "viOptions": {
      "A": "Các phần tử trên đường chéo chính của A đều bằng 0.",
      "B": "Các phần tử của ma trận A chỉ có thể nhận giá trị 0 hoặc 1.",
      "C": "Nếu A có phần tử khác 0 trên đường chéo chính, thì G có ít nhất một cạnh bội.",
      "D": "Nếu G không có khuyên, thì các phần tử trên đường chéo chính của A đều bằng 0."
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị vô hướng tổng quát có thể có khuyên (làm \\(a_{ii} \\ne 0\\)) và cạnh bội (làm \\(a_{ij} > 1\\)).</li>\n<li>Chỉ khi \\(G\\) không có khuyên thì mới chắc chắn mọi phần tử trên đường chéo chính bằng 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A sai khi có khuyên; B sai khi có cạnh bội; C sai vì phần tử khác 0 trên đường chéo chính ứng với khuyên, không phải cạnh bội; D đúng. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy A:</strong> Đề chỉ nói <em>\"undirected graph\"</em> (không nói <em>simple graph</em>), nên vẫn có thể có khuyên và cạnh bội!</li>\n</ul>"
  },
  {
    "id": 674,
    "code": "[C10-GRA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "So sánh số cạnh của \\(K_{n,n}, C_n, K_n, Q_n, W_n\\) với \\(n > 2\\).",
    "cheat": "Số cạnh với \\(n > 2\\):<br>• \\(K_{n,n}: n^2\\)<br>• \\(C_n: n\\)<br>• \\(K_n: \\frac{n(n-1)}{2}\\)<br>• <strong>\\(Q_n: n \\cdot 2^{n-1}\\)</strong> (vì \\(2^{n-1} > n\\) với mọi \\(n \\ge 3\\), ví dụ \\(n=3: 12 > 9\\), \\(n=4: 32 > 16\\))<br>• \\(W_n: 2n\\)<br>\\(\\implies\\) Nhiều cạnh nhất là <strong>\\(Q_n\\)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Let \\(n > 2\\). Which of the following graphs has the <span class='kw' data-k='1'>most number of edges</span>?</p>",
    "viQ": "<p>Với \\(n > 2\\), đồ thị nào sau đây có <span class='kw' data-k='1'>nhiều cạnh nhất</span>?</p>",
    "options": {
      "A": "\\(K_{n,n}\\)",
      "B": "\\(C_n\\)",
      "C": "\\(K_n\\)",
      "D": "\\(Q_n\\)",
      "E": "\\(W_n\\)",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm mũ \\(n \\cdot 2^{n-1}\\) vượt trội hoàn toàn các hàm đa thức \\(n^2\\) và \\(\\frac{n(n-1)}{2}\\) ngay từ \\(n = 3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thử \\(n = 3\\): \\(Q_3\\) có \\(3 \\cdot 2^2 = 12\\) cạnh, \\(K_{3,3}\\) có \\(9\\), \\(W_3\\) có \\(6\\), \\(K_3\\) và \\(C_3\\) có \\(3\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử \\(n = 3\\):</strong> Thay ngay \\(n = 3\\) vào từng công thức là thấy \\(Q_3 = 12\\) lớn nhất!</li>\n</ul>"
  },
  {
    "id": 675,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Modular Arithmetic</em>)",
    "topic": "Tính \\(11^2 \\bmod 101\\).",
    "cheat": "\\(11^2 = 121 = 1 \\times 101 + \\mathbf{20} \\implies 11^2 \\bmod 101 = \\mathbf{20}\\).<br>Không có đáp án nào ghi 20 \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(11^2 \\bmod 101\\)</span>.</p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>\\(11^2 \\bmod 101\\)</span>.</p>",
    "options": {
      "A": "57",
      "B": "58",
      "C": "59",
      "D": "60",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính trực tiếp \\(11^2 = 121\\) rồi lấy phần dư khi chia cho \\(101\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(121 - 101 = 20\\). Vì 20 không nằm trong các đáp án A–D nên chọn E. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng ngại chọn <em>None of the other choices is correct</em> khi phép tính sơ đẳng cho kết quả rõ ràng là 20!</li>\n</ul>"
  },
  {
    "id": 676,
    "code": "[C11-TRV-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Tree Traversal</em>)",
    "topic": "Tìm vị trí của chữ cái <code>f</code> khi duyệt cây có gốc theo thứ tự giữa (<em>inorder traversal</em>).",
    "cheat": "Duyệt <strong>inorder</strong> (con trái nhất \\(\\to\\) gốc \\(\\to\\) các con còn lại từ trái sang phải):<br><code>d(1), b(2), i(3), e(4), m(5), j(6), n(7), o(8), a(9), <strong>f(10)</strong></code><br>\\(\\implies\\) Vị trí của <code>f</code> là <strong><code>10</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>What is the <span class='kw' data-k='1'>position of the letter \\(f\\)</span> when using the <span class='kw' data-k='2'>inorder traversal</span>?</p>\n<svg width=\"260\" height=\"225\" viewBox=\"0 0 260 225\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;margin:8px 0;\">\n  <line x1=\"125\" y1=\"20\" x2=\"70\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"125\" y1=\"20\" x2=\"175\" y2=\"60\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"70\" y1=\"60\" x2=\"35\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"70\" y1=\"60\" x2=\"105\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"138\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"175\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"60\" x2=\"210\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"105\" y1=\"105\" x2=\"68\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"105\" y1=\"105\" x2=\"138\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"175\" y1=\"105\" x2=\"175\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"210\" y1=\"105\" x2=\"242\" y2=\"152\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"102\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"138\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"138\" y1=\"152\" x2=\"174\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"242\" y1=\"152\" x2=\"242\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"125\" cy=\"20\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"60\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"35\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"105\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"210\" cy=\"105\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"68\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"175\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"242\" cy=\"152\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"102\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"138\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/>\n  <circle cx=\"174\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"242\" cy=\"198\" r=\"3.5\" fill=\"#0f172a\"/>\n  <text x=\"125\" y=\"12\" font-size=\"11\" font-style=\"italic\" text-anchor=\"middle\" fill=\"#0f172a\">a</text>\n  <text x=\"58\" y=\"62\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  <text x=\"183\" y=\"62\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">c</text>\n  <text x=\"32\" y=\"120\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">d</text>\n  <text x=\"113\" y=\"108\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">e</text>\n  <text x=\"133\" y=\"120\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">f</text>\n  <text x=\"182\" y=\"118\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">g</text>\n  <text x=\"218\" y=\"108\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">h</text>\n  <text x=\"64\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">i</text>\n  <text x=\"146\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">j</text>\n  <text x=\"172\" y=\"167\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">k</text>\n  <text x=\"249\" y=\"155\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">l</text>\n  <text x=\"99\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">m</text>\n  <text x=\"135\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">n</text>\n  <text x=\"171\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">o</text>\n  <text x=\"239\" y=\"213\" font-size=\"11\" font-style=\"italic\" fill=\"#0f172a\">p</text>\n</svg>",
    "viQ": "<p><span class='kw' data-k='1'>Vị trí của chữ cái \\(f\\)</span> khi dùng <span class='kw' data-k='2'>duyệt thứ tự giữa (<em>inorder traversal</em>)</span> trên cây là bao nhiêu?</p>",
    "options": {
      "A": "10",
      "B": "9",
      "C": "11",
      "D": "7",
      "E": "8",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với cây có gốc tổng quát, duyệt <em>inorder</em> thăm cây con đầu tiên (trái nhất), rồi thăm gốc, rồi lần lượt các cây con còn lại từ trái sang phải.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nhánh con trái của \\(a\\) (gồm \\(d, b, i, e, m, j, n, o\\)) có đúng 8 đỉnh.</li>\n<li>Thứ tự tiếp theo: \\(a\\) (thứ 9) \\(\\to\\) <strong>\\(f\\) (thứ 10)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đếm siêu nhanh không cần duyệt toàn cây:</strong> Nhánh trái của \\(a\\) có 8 đỉnh, thêm \\(a\\) là 9, và \\(f\\) là con trái nhất của \\(c\\) (lá) nên đứng ngay sau \\(a\\) ở vị trí <code>8 + 1 + 1 = 10</code>!</li>\n</ul>"
  },
  {
    "id": 677,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh cây",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Tìm vị trí đỉnh <code>d</code> theo duyệt <em>inorder</em> (web thiếu ảnh cây).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh cây cho câu hỏi duyệt <em>inorder</em>.",
    "q": "<p><strong>[ĐỀ LỖI — Thiếu ảnh cây]</strong><br>If <span class='kw' data-k='1'>inorder traversal</span> is used, what is the position of the vertex \"d\" in the list?</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Nếu dùng <span class='kw' data-k='1'>duyệt thứ tự giữa (inorder)</span>, vị trí của đỉnh \"d\" là bao nhiêu? <em>(thiếu ảnh cây trên web)</em></p>",
    "options": {
      "A": "6",
      "B": "5",
      "C": "7",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Ảnh cây bị thiếu nên không thể duyệt tìm vị trí đỉnh <code>d</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung ảnh cây từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>677</code>.</li>\n</ul>"
  },
  {
    "id": 678,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh đồ thị có trọng số",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Tìm cạnh thứ 4 được thêm vào bởi thuật toán Prim (web thiếu ảnh đồ thị).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh đồ thị có trọng số để chạy thuật toán Prim.",
    "q": "<p><strong>[ĐỀ LỖI — Thiếu ảnh đồ thị có trọng số]</strong><br>If we use <span class='kw' data-k='1'>Prim's algorithm</span> to find a minimum spanning tree of the following weighted graph, what is the <span class='kw' data-k='2'>fourth edge added</span>?<br>We assume that an edge is written with two endpoints following the alphabet order (which means we write edge \"ad\" instead of \"da\"). We suppose that at each stage, if we have many choices, we will choose in <strong>reverse</strong> dictionary order.</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm cây khung nhỏ nhất, <span class='kw' data-k='2'>cạnh thứ tư</span> được thêm là cạnh nào? <em>(thiếu ảnh đồ thị trên web)</em></p>",
    "options": {
      "A": "cf",
      "B": "bd",
      "C": "gh",
      "D": "ab",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Thiếu ảnh đồ thị có trọng số nên không thể chạy thuật toán Prim.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung ảnh đồ thị từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>678</code>.</li>\n</ul>"
  },
  {
    "id": 679,
    "code": "[C2-FUN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Floor &amp; Ceiling</em>)",
    "topic": "Tìm mệnh đề SAI về hàm sàn và hàm trần.",
    "cheat": "• (i) \\(\\lfloor \\lceil x \\rceil \\rfloor = \\lceil x \\rceil\\): Đúng (vì \\(\\lceil x \\rceil\\) là số nguyên).<br>• (ii) \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\): Đúng (vì \\(\\lfloor x \\rfloor\\) là số nguyên).<br>• <strong>(iii) \\(\\lfloor xy \\rfloor = \\lfloor x \\rfloor \\lfloor y \\rfloor\\)</strong>: <strong>SAI!</strong> (Ví dụ \\(x = y = 1.5 \\implies \\lfloor 2.25 \\rfloor = 2 \\ne 1 \\cdot 1 = 1\\)).<br>\\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which proposition is <span class='kw' data-k='1'>FALSE</span> for any real number \\(x\\)?</p><p>(i) \\(\\lfloor \\lceil x \\rceil \\rfloor = \\lceil x \\rceil\\)<br>(ii) \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\)<br>(iii) \\(\\lfloor xy \\rfloor = \\lfloor x \\rfloor \\lfloor y \\rfloor\\)</p>",
    "viQ": "<p>Mệnh đề nào <span class='kw' data-k='1'>SAI</span> với mọi số thực?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm sàn không bảo toàn phép nhân: nói chung \\(\\lfloor xy \\rfloor \\ne \\lfloor x \\rfloor \\lfloor y \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Phản ví dụ cho (iii): \\(x = 1.5, y = 1.5 \\implies \\lfloor 2.25 \\rfloor = 2 \\ne 1 \\times 1\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Quy tắc:</strong> Sàn của một số nguyên luôn bằng chính số nguyên đó, nên (i) và (ii) luôn đúng!</li>\n</ul>"
  },
  {
    "id": 680,
    "code": "[ĐỀ LỖI]",
    "codeNote": "ĐỀ LỖI — Thiếu ảnh đồ thị có hướng",
    "chapterTitle": "Đề lỗi / Thiếu ảnh gốc",
    "topic": "[ĐỀ LỖI] Tìm bậc vào và bậc ra của đỉnh <code>e</code> (web thiếu ảnh đồ thị có hướng).",
    "cheat": "<strong>[ĐỀ LỖI]</strong> Web nguồn không hiển thị ảnh đồ thị có hướng dưới câu hỏi.",
    "q": "<p><strong>[ĐỀ LỖI — Thiếu ảnh đồ thị có hướng]</strong><br>Find the <span class='kw' data-k='1'>in-degree and out-degree</span> of vertex \\(e\\) in the following directed graph.</p>",
    "viQ": "<p><strong>[ĐỀ LỖI]</strong> Tìm <span class='kw' data-k='1'>bậc vào và bậc ra</span> của đỉnh \\(e\\) trong đồ thị có hướng <em>(thiếu ảnh đồ thị trên web)</em>.</p>",
    "options": {
      "A": "2;2",
      "B": "3;2",
      "C": "2;3",
      "D": "3;3"
    },
    "viOptions": {},
    "answer": "?",
    "coreHtml": "<ul class=\"sol-list\">\n<li><strong>Đề lỗi hiển thị trên web nguồn:</strong> Thiếu ảnh đồ thị có hướng nên không thể đếm cung vào/ra của đỉnh \\(e\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chờ bổ sung ảnh đồ thị từ web nguồn.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Giữ nguyên số thứ tự câu <code>680</code>.</li>\n</ul>"
  },
  {
    "id": 681,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Hamilton Circuits</em>)",
    "topic": "Đếm số chu trình Hamilton phân biệt của đồ thị đầy đủ \\(K_4\\).",
    "cheat": "Số chu trình Hamilton phân biệt (không phân biệt quay vòng hay đảo chiều) của \\(K_n\\) là:<br>\\[\\frac{(n - 1)!}{2}\\]<br>Với \\(n = 4\\): \\(\\frac{3!}{2} = \\frac{6}{2} = \\mathbf{3}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>distinct Hamilton circuits</span> does the complete graph <span class='kw' data-k='2'>\\(K_4\\)</span> have?<br>Two circuits are considered the same (i.e., not distinct) if one is a rotation of the other (e.g., \\(A-B-C-D-E-A\\) is the same as \\(B-C-D-E-A-B\\)), or if one is a reversal of the other (i.e., traversed in the opposite direction, e.g., \\(A-B-C-D-E-A\\) is the same as \\(A-E-D-C-B-A\\)).</p>",
    "viQ": "<p>Đồ thị đầy đủ <span class='kw' data-k='2'>\\(K_4\\)</span> có bao nhiêu <span class='kw' data-k='1'>chu trình Hamilton phân biệt</span> (không tính quay vòng hay đảo ngược chiều)?</p>",
    "options": {
      "A": "3",
      "B": "4",
      "C": "6",
      "D": "None of the other choices is correct",
      "E": "8"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cố định 1 đỉnh làm điểm đầu, còn \\((n-1)!\\) hoán vị các đỉnh còn lại; chia cho 2 vì hai chiều ngược nhau là cùng một chu trình vô hướng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\frac{(4-1)!}{2} = \\frac{6}{2} = 3\\) chu trình (\\(ABCD, ABDC, ACBD\\)). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn 6 (C):</strong> Quên chia 2 cho trường hợp đi ngược chiều!</li>\n</ul>"
  },
  {
    "id": 682,
    "code": "[C2-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sequences</em>)",
    "topic": "Liệt kê 5 số hạng đầu của dãy \\(a_n = 2^n - n!\\) từ \\(n = 0\\).",
    "cheat": "Thay \\(n = 0, 1, 2, 3, 4\\):<br>• \\(n=0: 2^0 - 0! = 1 - 1 = \\mathbf{0}\\)<br>• \\(n=1: 2^1 - 1! = 2 - 1 = \\mathbf{1}\\)<br>• \\(n=2: 2^2 - 2! = 4 - 2 = \\mathbf{2}\\)<br>• \\(n=3: 2^3 - 3! = 8 - 6 = \\mathbf{2}\\)<br>• \\(n=4: 2^4 - 4! = 16 - 24 = \\mathbf{-8}\\)<br>\\(\\implies\\) <strong><code>0, 1, 2, 2, -8</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>List the <span class='kw' data-k='1'>first 5 terms</span> of the sequence whose \\(n^{th}\\) term is <span class='kw' data-k='2'>\\(2^n - n!\\)</span> for \\(n = 0, 1, 2, \\dots\\)</p>",
    "viQ": "<p>Liệt kê <span class='kw' data-k='1'>5 số hạng đầu</span> của dãy có số hạng tổng quát <span class='kw' data-k='2'>\\(2^n - n!\\)</span> với \\(n = 0, 1, 2, \\dots\\)</p>",
    "options": {
      "A": "0, 1, 2, 2, -18",
      "B": "0, 1, 2, 3, -8",
      "C": "1, 1, 2, 2, -8",
      "D": "0, 1, 2, 2, -8",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nhớ quy ước \\(0! = 1\\) và \\(2^0 = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>5 số hạng ứng với \\(n = 0, 1, 2, 3, 4\\) là <code>0, 1, 2, 2, -8</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận \\(n=0\\):</strong> \\(2^0 - 0! = 1 - 1 = 0\\) (loại ngay C).</li>\n</ul>"
  },
  {
    "id": 683,
    "code": "[C1-PRP-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Kiểm tra mệnh đề hằng đúng (<em>tautology</em>).",
    "cheat": "Nhớ \\(\\neg(p \\to q) \\equiv p \\land \\neg q\\):<br>• <strong>(i)</strong> \\((p \\land \\neg q) \\oplus p\\): Thử \\(p = F \\implies F \\oplus F = F\\) (Sai, không phải hằng đúng!)<br>• <strong>(ii)</strong> \\((p \\land \\neg q) \\to p\\): Nếu \\(p \\land \\neg q\\) đúng thì chắc chắn \\(p\\) đúng (luật rút gọn!) \\(\\implies\\) <strong>Hằng đúng!</strong><br>\\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Which propositions are <span class='kw' data-k='1'>tautology</span>?</p><p>(i) \\(\\neg(p \\to q) \\oplus p\\)<br>(ii) \\(\\neg(p \\to q) \\to p\\)</p>",
    "viQ": "<p>Mệnh đề nào là <span class='kw' data-k='1'>hằng đúng</span> (<em>tautology</em>)?</p>",
    "options": {
      "A": "(i) and (ii)",
      "B": "None of the other choices is correct",
      "C": "(i)",
      "D": "(ii)"
    },
    "viOptions": {
      "A": "(i) và (ii)",
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phủ định phép kéo theo: \\(\\neg(p \\to q) \\equiv p \\land \\neg q\\).</li>\n<li>Quy tắc suy luận rút gọn (<em>Simplification</em>): \\((p \\land r) \\to p\\) luôn là hằng đúng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai khi \\(p = F\\). (ii) Tương đương \\((p \\land \\neg q) \\to p \\equiv \\mathbf{T}\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Biến đổi 1 giây:</strong> Thay ngay \\(\\neg(p \\to q)\\) bằng \\(p \\land \\neg q\\) là thấy đáp án ngay lập tức!</li>\n</ul>"
  },
  {
    "id": 684,
    "code": "[C5-IND-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Xác định bước cơ sở (<em>basis step</em>) của phép chứng minh quy nạp cho mọi số nguyên dương \\(n\\).",
    "cheat": "Chứng minh cho <strong>tất cả các số nguyên dương \\(n\\)</strong> (\\(n \\ge 1\\)) \\(\\implies\\) Giá trị nhỏ nhất là \\(n = 1\\) \\(\\implies\\) Bước cơ sở là <strong>Verify that \\(P(1)\\) is true</strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>To prove that \\(P(n)\\) is true for <span class='kw' data-k='1'>all positive integers \\(n\\)</span>, where \\(P(n)\\) is a propositional function, we can apply \"Mathematical Induction\". What is <span class='kw' data-k='2'>basis step</span>?</p><p>(i) Verify that \\(P(k+1)\\) is true for some positive integer \\(k\\).<br>(ii) Prove that \\(P(0)\\) is true.<br>(iii) Show that the conditional statement \\(P(k) \\to P(k+1)\\) is true for all positive integers \\(k\\).<br>(iv) Verify that \\(P(1)\\) is true.</p>",
    "viQ": "<p>Để chứng minh \\(P(n)\\) đúng với <span class='kw' data-k='1'>mọi số nguyên dương \\(n\\)</span> bằng quy nạp toán học, <span class='kw' data-k='2'>bước cơ sở</span> là gì?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iv)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bước cơ sở kiểm tra mệnh đề đúng tại giá trị nhỏ nhất của miền xét (với số nguyên dương là \\(n = 1\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(iv) Kiểm tra \\(P(1)\\) đúng là bước cơ sở; (iii) là bước quy nạp. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận bẫy (ii) (B):</strong> <code>0</code> không phải là số nguyên dương (<em>positive integer</em>)!</li>\n</ul>"
  },
  {
    "id": 685,
    "code": "[C4-BAS-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Base Conversion</em>)",
    "topic": "Đổi số thập lục phân \\((2BE0)_{16}\\) sang nhị phân.",
    "cheat": "Đổi từng chữ số hệ 16 sang cụm 4 bit nhị phân:<br>• <code>2</code> \\(\\to\\) <code>0010</code><br>• <code>B</code> (11) \\(\\to\\) <code>1011</code><br>• <code>E</code> (14) \\(\\to\\) <code>1110</code><br>• <code>0</code> \\(\\to\\) <code>0000</code><br>Ghép lại: <strong><code>(0010101111100000)₂</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Convert <span class='kw' data-k='1'>\\((2BE0)_{16}\\)</span> into <span class='kw' data-k='2'>binary expansion</span>.</p><p>(i) \\((0011101111100000)_2\\)<br>(ii) \\((0010101011100000)_2\\)<br>(iii) \\((0010101111100000)_2\\)</p>",
    "viQ": "<p>Chuyển đổi <span class='kw' data-k='1'>\\((2BE0)_{16}\\)</span> sang <span class='kw' data-k='2'>biểu diễn nhị phân</span>.</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi chữ số hệ 16 tương ứng chính xác với một nhóm 4 bit nhị phân.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>2 = 0010</code>, <code>B = 1011</code>, <code>E = 1110</code>, <code>0 = 0000</code> \\(\\implies (0010101111100000)_2\\), khớp <strong>(iii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ:</strong> <code>B = 11 = 8+2+1 = 1011</code> (chứ không phải <code>1010</code> = A).</li>\n</ul>"
  },
  {
    "id": 686,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Divide and Conquer</em>)",
    "topic": "Nhận diện dạng tổng quát của hệ thức truy hồi chia để trị.",
    "cheat": "Hệ thức chia để trị (<em>Divide-and-Conquer</em>) chia kích thước bài toán \\(n\\) thành \\(a\\) bài toán con kích thước \\(n/b\\):<br>\\[f(n) = a f(n/b) + g(n)\\]<br>\\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What of the following is a form of a <span class='kw' data-k='1'>divide-and-conquer recurrence relation</span>?</p><p>(i) \\(f(n) = 2f(n-1) + 1;\\)<br>(ii) \\(f(n) = f(n-1) + n;\\)<br>(iii) \\(f(n) = f(n-1) + f(n-2);\\)<br>(iv) \\(f(n) = af(n/b) + g(n).\\)</p>",
    "viQ": "<p>Biểu thức nào sau đây là dạng của <span class='kw' data-k='1'>hệ thức truy hồi chia để trị</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Định lý Thợ (<em>Master Theorem</em>) áp dụng cho hệ thức truy hồi chia để trị dạng \\(f(n) = af(n/b) + g(n)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các dạng (i), (ii), (iii) giảm kích thước theo phép trừ \\(n-1, n-2\\); chỉ có <strong>(iv)</strong> chia kích thước cho \\(b\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Thấy có phép chia kích thước <code>f(n/b)</code> là nhận ra ngay chia để trị!</li>\n</ul>"
  },
  {
    "id": 687,
    "code": "[C1-QUA-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm phủ định của \\(\\exists x \\exists y (F(x, y) \\land \\forall z L(y, z))\\).",
    "cheat": "Đẩy dấu phủ định \\(\\neg\\) vào từng lớp:<br>• \\(\\neg\\exists x \\exists y \\to \\forall x \\forall y\\)<br>• \\(\\neg(F \\land \\forall z L) \\equiv \\neg F \\lor \\neg\\forall z L \\equiv \\neg F \\lor \\exists z \\neg L\\)<br>\\(\\implies \\mathbf{\\forall x \\forall y (\\neg F(x, y) \\lor \\exists z \\neg L(y, z))}\\) \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which statement is the <span class='kw' data-k='1'>negation</span> of \\(\\exists x \\exists y (F(x, y) \\land \\forall z L(y, z))\\)?</p><p>(i) \\(\\exists x \\exists y (\\neg F(x, y) \\lor \\neg\\forall z L(y, z))\\)<br>(ii) \\(\\forall x \\forall y (\\neg F(x, y) \\land \\exists z \\neg L(y, z))\\)<br>(iii) \\(\\forall x \\forall y (\\neg F(x, y) \\lor \\exists z \\neg L(y, z))\\)</p>",
    "viQ": "<p>Mệnh đề nào là <span class='kw' data-k='1'>phủ định</span> của \\(\\exists x \\exists y (F(x, y) \\land \\forall z L(y, z))\\)?</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng De Morgan: đổi \\(\\exists \\leftrightarrow \\forall\\) và đổi \\(\\land \\leftrightarrow \\lor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg[\\exists x\\exists y(F(x,y)\\land \\forall z L(y,z))] \\equiv \\forall x\\forall y(\\neg F(x,y) \\lor \\exists z\\neg L(y,z))\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii) (B):</strong> Quên đổi phép hội \\(\\land\\) thành phép tuyển \\(\\lor\\) khi lấy phủ định!</li>\n</ul>"
  },
  {
    "id": 688,
    "code": "[C1-QUA-05]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"No student at your school has a computer but can not connect to the Internet\"</em>.",
    "cheat": "<em>\"Không có sinh viên nào có máy tính (\\(P(x)\\)) nhưng không thể kết nối Internet (\\(\\neg Q(x)\\))\"</em>:<br>\\(\\neg\\exists x(P(x) \\land \\neg Q(x)) \\equiv \\forall x(\\neg P(x) \\lor Q(x)) \\equiv \\mathbf{\\forall x(P(x) \\to Q(x))}\\) \\(\\implies\\) <strong>(v)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>(See picture)<br>Let \\(P(x)\\) be the statement \"\\(x\\) has a computer\",<br>\\(Q(x)\\) be the statement \"\\(x\\) can connect to the Internet\",<br>where \\(x\\) represents a student in the school.<br><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span>.<br><em>\"No student at your school has a computer but can not connect to the Internet\"</em></p><p>(i) \\(\\forall x(P(x) \\land \\neg Q(x))\\)<br>(ii) \\(\\forall x(P(x) \\lor \\neg Q(x))\\)<br>(iii) \\(\\exists x(P(x) \\land \\neg Q(x))\\)<br>(iv) \\(\\exists x(P(x) \\lor \\neg Q(x))\\)<br>(v) \\(\\forall x(P(x) \\to Q(x))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Dịch</span> câu <em>\"Không có sinh viên nào ở trường bạn có máy tính nhưng không thể kết nối Internet\"</em> sang <span class='kw' data-k='2'>biểu thức logic</span>.</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "(i)",
      "D": "(v)",
      "E": "(iv)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li><em>\"Không ai có A nhưng không có B\"</em> đồng nghĩa với <em>\"Mọi người nếu có A thì đều có B\"</em>: \\(\\forall x(P(x) \\to Q(x))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\neg\\exists x(P(x) \\land \\neg Q(x)) \\equiv \\forall x(P(x) \\to Q(x))\\), khớp <strong>(v)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận chữ <em>No student</em> đầu câu:</strong> Đừng dịch thiếu chữ <code>No</code> để chọn nhầm (i) hay (iii)!</li>\n</ul>"
  },
  {
    "id": 689,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Xác định thủ tục nào thỏa mãn tính chất của một thuật toán (dừng và xác định).",
    "cheat": "Kiểm tra 4 thủ tục khi \\(n > 0\\):<br>• <code>TT1</code>, <code>TT3</code>: tăng \\(n := n + 1\\) mãi mãi \\(\\implies\\) <strong>lặp vô hạn</strong> (vi phạm tính dừng!).<br>• <code>TT2</code>: giảm \\(n := n - 1\\) <em>trước</em> khi chia <code>x/n</code> \\(\\implies\\) ở bước \\(n = 1\\) sẽ thành \\(n = 0\\) và gây <strong>chia cho 0</strong>!<br>• <strong><code>TT4</code></strong>: chia <code>x/n</code> (luôn \\(n > 0\\)) rồi mới giảm <code>n := n - 1</code> cho tới 0 \\(\\implies\\) <strong>Thuật toán hợp lệ!</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which of the following procedures is <span class='kw' data-k='1'>algorithm</span>?</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">procedure TT1(n: integer)\nx := 0\nwhile n &gt; 0 do (n := n+1, x := nx)\n\nprocedure TT2(n: integer)\nx := 0\nwhile n &gt; 0 do (n := n-1, x := x/n)\n\nprocedure TT3(n: integer)\nx := 0\nwhile n &gt; 0 do (x := nx, n := n+1)\n\nprocedure TT4(n: integer)\nx := 0\nwhile n &gt; 0 do (x := x/n, n := n-1)</pre>",
    "viQ": "<p>Thủ tục nào sau đây là một <span class='kw' data-k='1'>thuật toán</span>?</p>",
    "options": {
      "A": "TT1",
      "B": "TT4",
      "C": "TT2",
      "D": "TT3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một thuật toán phải thỏa mãn <strong>tính dừng</strong> (<em>finiteness</em>) và <strong>tính xác định/hợp lệ</strong> (không có phép chia cho 0).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>TT1, TT3</code> lặp vô tận; <code>TT2</code> chia cho 0 khi \\(n\\) giảm từ 1 xuống 0; chỉ có <code>TT4</code> vừa dừng vừa an toàn. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Soi kỹ thứ tự hai lệnh trong ngoặc:</strong> <code>(n:=n-1, x:=x/n)</code> vs <code>(x:=x/n, n:=n-1)</code> — đảo thứ tự là sập bẫy chia cho 0!</li>\n</ul>"
  },
  {
    "id": 690,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graph Isomorphism</em>)",
    "topic": "Tìm đồ thị đẳng cấu với đồ thị 5 đỉnh, 7 cạnh đã cho.",
    "cheat": "Đếm bậc đỉnh của đồ thị đề: <strong>5 đỉnh, 7 cạnh, dãy bậc <code>(3, 3, 3, 3, 2)</code></strong>:<br>• Hình <strong>1</strong>: 6 cạnh, dãy bậc <code>(3, 3, 2, 2, 2)</code> (Loại)<br>• Hình <strong>2</strong>: dãy bậc <code>(4, 4, 2, 2, 2)</code> (Loại)<br>• Hình <strong>3</strong>: <strong>5 đỉnh, 7 cạnh, dãy bậc <code>(3, 3, 3, 3, 2)</code></strong> (đỉnh bậc 2 nối 2 đỉnh bậc 3 không kề nhau) \\(\\implies\\) <strong>Đẳng cấu!</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>The graph is <span class='kw' data-k='1'>isomorphic</span> to which of the following graphs?</p>\n<div style=\"display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start;margin:8px 0;\">\n<svg width=\"110\" height=\"120\" viewBox=\"0 0 110 120\" style=\"background:#fff;border:1px solid #cbd5e1;border-radius:6px;\">\n  <rect x=\"20\" y=\"15\" width=\"70\" height=\"70\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"20\" y1=\"15\" x2=\"55\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"20\" y1=\"85\" x2=\"55\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"90\" y1=\"85\" x2=\"55\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"20\" cy=\"15\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"15\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"20\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"55\" cy=\"50\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"55\" y=\"110\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#475569\">Đề</text>\n</svg>\n<svg width=\"130\" height=\"120\" viewBox=\"0 0 130 120\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <line x1=\"18\" y1=\"50\" x2=\"110\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"18\" y1=\"50\" x2=\"110\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"18\" x2=\"55\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"18\" x2=\"110\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"82\" x2=\"110\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"110\" y1=\"18\" x2=\"110\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"18\" cy=\"50\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"55\" cy=\"18\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"55\" cy=\"82\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"18\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"82\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"65\" y=\"110\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">1</text>\n</svg>\n<svg width=\"110\" height=\"120\" viewBox=\"0 0 110 120\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <rect x=\"20\" y=\"15\" width=\"70\" height=\"70\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"15\" x2=\"90\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"15\" x2=\"40\" y2=\"65\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"90\" y1=\"85\" x2=\"40\" y2=\"65\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"20\" cy=\"15\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"15\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"20\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"40\" cy=\"65\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"55\" y=\"110\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">2</text>\n</svg>\n<svg width=\"110\" height=\"120\" viewBox=\"0 0 110 120\" style=\"background:#fff;border:1px solid #e2e8f0;border-radius:6px;\">\n  <line x1=\"55\" y1=\"14\" x2=\"20\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"14\" x2=\"90\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"14\" x2=\"25\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"38\" x2=\"25\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"38\" x2=\"85\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"90\" y1=\"38\" x2=\"25\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"90\" y1=\"38\" x2=\"85\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"55\" cy=\"14\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"20\" cy=\"38\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"90\" cy=\"38\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"25\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <circle cx=\"85\" cy=\"85\" r=\"4\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"55\" y=\"110\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">3</text>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị đề bài <span class='kw' data-k='1'>đẳng cấu</span> với đồ thị nào sau đây?</p>",
    "options": {
      "A": "2",
      "B": "None of the other choices is correct",
      "C": "3",
      "D": "1"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị đẳng cấu phải có cùng số đỉnh, cùng số cạnh và cùng dãy bậc đỉnh (<em>degree sequence</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đồ thị đề có 7 cạnh và dãy bậc \\((3, 3, 3, 3, 2)\\). Hình 1 có 6 cạnh; hình 2 có đỉnh bậc 4; chỉ có hình 3 có 7 cạnh và dãy bậc \\((3, 3, 3, 3, 2)\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra dãy bậc:</strong> Chỉ cần đếm bậc cao nhất và số cạnh là loại sạch Hình 1 và Hình 2 trong 5 giây!</li>\n</ul>"
  },
  {
    "id": 691,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>m-ary Trees</em>)",
    "topic": "Tính tổng số đỉnh của cây 3-phân đầy đủ (<em>full 3-ary tree</em>) có 101 lá.",
    "cheat": "Áp dụng công thức cây \\(m\\)-phân đầy đủ với \\(m = 3,\\ l = 101\\):<br>• Số đỉnh trong: \\(i = \\frac{l - 1}{m - 1} = \\frac{101 - 1}{3 - 1} = \\mathbf{50}\\)<br>• Tổng số đỉnh: \\(n = i + l = 50 + 101 = \\mathbf{151}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>vertices</span> in a <span class='kw' data-k='2'>full 3-ary tree</span> with <span class='kw' data-k='3'>101 leaves</span>?</p>",
    "viQ": "<p>Một <span class='kw' data-k='2'>cây 3-phân đầy đủ</span> có <span class='kw' data-k='3'>101 lá</span> thì có bao nhiêu <span class='kw' data-k='1'>đỉnh</span>?</p>",
    "options": {
      "A": "304",
      "B": "None of the other choices is correct",
      "C": "200",
      "D": "151"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong cây \\(m\\)-phân đầy đủ có \\(i\\) đỉnh trong và \\(l\\) lá: \\(l = (m - 1)i + 1\\) và tổng số đỉnh \\(n = m\\cdot i + 1 = i + l\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(101 = (3 - 1)i + 1 \\implies 2i = 100 \\implies i = 50\\).</li>\n<li>Tổng số đỉnh \\(n = 50 + 101 = 151\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Công thức tính thẳng từ số lá:</strong> \\(n = \\frac{m \\cdot l - 1}{m - 1} = \\frac{3 \\times 101 - 1}{2} = 151\\).</li>\n</ul>"
  },
  {
    "id": 692,
    "code": "[C2-FUN-04]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra quy tắc nào định nghĩa hàm số từ \\(\\mathbb{R}\\) vào \\(\\mathbb{Z}\\).",
    "cheat": "• \\(f(x) = \\frac{1}{\\lfloor x \\rfloor}\\): chia 0 khi \\(x \\in [0, 1)\\), và ra phân số khi \\(x = 2\\) (Loại)<br>• <strong>\\(g(x) = \\lceil x + \\pi \\rceil\\)</strong>: xác định với mọi \\(x \\in \\mathbb{R}\\) và luôn trả về <strong>số nguyên</strong>! (Đúng)<br>• \\(h(x) = \\sqrt{x^2 + 1}\\): trả về số vô tỉ như \\(\\sqrt{2} \\notin \\mathbb{Z}\\) (Loại)<br>\\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which of the following rules defines a <span class='kw' data-k='1'>function from the set of real numbers to the set of integers</span>?</p><p>\\(f(x) = \\dfrac{1}{\\lfloor x \\rfloor}\\)<br>\\(g(x) = \\lceil x + \\pi \\rceil\\)<br>\\(h(x) = \\sqrt{x^2 + 1}\\)</p>",
    "viQ": "<p>Quy tắc nào sau đây định nghĩa một <span class='kw' data-k='1'>hàm số từ tập số thực vào tập số nguyên</span>?</p>",
    "options": {
      "A": "g",
      "B": "f",
      "C": "h",
      "D": "f, g and h",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "f, g và h",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm trần \\(\\lceil \\cdot \\rceil\\) luôn ánh xạ mọi số thực về một số nguyên duy nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có \\(g(x) = \\lceil x + \\pi \\rceil\\) xác định trên toàn \\(\\mathbb{R}\\) và có tập giá trị nằm trong \\(\\mathbb{Z}\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>Đừng để chữ \\(\\pi\\) trong \\(\\lceil x + \\pi \\rceil\\) đánh lừa: sau khi lấy trần thì kết quả luôn là số nguyên!</li>\n</ul>"
  },
  {
    "id": 693,
    "code": "[C3-SRC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Binary Search</em>)",
    "topic": "Mô phỏng thuật toán Tìm kiếm nhị phân sau lần chia thứ 3.",
    "cheat": "Mảng 8 phần tử (chỉ số 1..8): <code>[2, 4, 5, 7, 8, 9, 10, 13]</code>, tìm <code>x = 6</code>:<br>• Lần 1 (\\(i=1, j=8\\)): \\(m = 4\\ (a_4 = 7)\\). Vì \\(6 \\not> 7 \\implies j := 4\\) \\(\\to\\) <code>[2, 4, 5, 7]</code><br>• Lần 2 (\\(i=1, j=4\\)): \\(m = 2\\ (a_2 = 4)\\). Vì \\(6 > 4 \\implies i := 3\\) \\(\\to\\) <code>[5, 7]</code><br>• Lần 3 (\\(i=3, j=4\\)): \\(m = 3\\ (a_3 = 5)\\). Vì \\(6 > 5 \\implies i := 4\\) \\(\\to\\) <strong><code>7</code></strong> (<code>[4..4]</code>)<br>\\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Given the Binary search algorithm (See picture)<br>If input = <code>2, 4, 5, 7, 8, 9, 10, 13</code> and \\(x = 6\\), after the <span class='kw' data-k='1'>third time of dividing</span> into sublists, the <span class='kw' data-k='2'>sublist to be considered</span> is____________</p><pre style=\"background:#f8fafc;border:1px solid #cbd5e1;padding:8px 12px;border-radius:6px;font-size:13px;\">Procedure Binarysearch(a_1 &lt; a_2 &lt; ... &lt; a_n, x: integer)\ni := 1\nj := n\nwhile (i &lt; j)\n    m := floor((i + j) / 2)\n    if x &gt; a_m then i := m + 1\n    else j := m\nif x = a_i then location := i\nelse location := 0</pre>",
    "viQ": "<p>Cho thuật toán Binary search trên với đầu vào <code>2, 4, 5, 7, 8, 9, 10, 13</code> và \\(x = 6\\). Sau <span class='kw' data-k='1'>lần chia thứ ba</span>, <span class='kw' data-k='2'>danh sách con cần xét</span> là gì?</p>",
    "options": {
      "A": "5, 7",
      "B": "7, 8",
      "C": "5",
      "D": "7"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo dõi chính xác hai chỉ số \\(i, j\\) qua từng vòng <code>while (i &lt; j)</code> với \\(m = \\lfloor (i+j)/2 \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Lần 1: \\([1..8] \\to [1..4]\\); Lần 2: \\([1..4] \\to [3..4]\\); Lần 3: \\([3..4] \\to [4..4]\\) tức phần tử <code>7</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Chú ý nhánh <code>else j := m</code>:</strong> Phần tử \\(a_m\\) vẫn nằm lại trong đoạn \\([i..m]\\) chứ không bị bỏ qua như nhánh <code>i := m + 1</code>!</li>\n</ul>"
  },
  {
    "id": 694,
    "code": "[C1-PRP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Rút gọn biểu thức logic \\((p \\to q) \\lor (\\neg p \\to q)\\).",
    "cheat": "\\((p \\to q) \\lor (\\neg p \\to q) \\equiv (\\neg p \\lor q) \\lor (p \\lor q) \\equiv (\\neg p \\lor p) \\lor q \\equiv \\mathbf{T} \\lor q \\equiv \\mathbf{T}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find a proposition that is <span class='kw' data-k='1'>logically equivalent</span> to<br>\\((p \\to q) \\lor (\\neg p \\to q)\\)</p>",
    "viQ": "<p>Tìm mệnh đề <span class='kw' data-k='1'>tương đương logic</span> với \\((p \\to q) \\lor (\\neg p \\to q)\\).</p>",
    "options": {
      "A": "\\(q\\)",
      "B": "\\(F\\)",
      "C": "\\(p\\)",
      "D": "\\(T\\)"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng đồng nhất thức \\(A \\to B \\equiv \\neg A \\lor B\\) và luật bù \\(p \\lor \\neg p \\equiv T\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\((\\neg p \\lor q) \\lor (p \\lor q) \\equiv (\\neg p \\lor p) \\lor q \\equiv T \\lor q \\equiv T\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ phân biệt \\(\\lor\\) và \\(\\land\\):</strong> Nếu là phép hội \\(\\land\\) thì mới ra \\(q\\); còn phép tuyển \\(\\lor\\) thì một trong hai điều kiện \\(p\\) hoặc \\(\\neg p\\) luôn sai nên vế kéo theo luôn đúng (\\(T\\))!</li>\n</ul>"
  },
  {
    "id": 695,
    "code": "[C11-HUF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây (<em>Huffman Coding</em>)",
    "topic": "Tính độ dài chuỗi bit mã hóa Huffman cho thông điệp <code>\"abbbbcccddcba\"</code>.",
    "cheat": "Đếm tần suất 13 ký tự trong <code>\"abbbbcccddcba\"</code>:<br>• <code>b</code>: 5 \\(\\to\\) 1 bit<br>• <code>c</code>: 4 \\(\\to\\) 2 bit<br>• <code>a</code>: 2 \\(\\to\\) 3 bit<br>• <code>d</code>: 2 \\(\\to\\) 3 bit<br>Tổng số bit = \\(5(1) + 4(2) + 2(3) + 2(3) = 5 + 8 + 6 + 6 = \\mathbf{25}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>length of the bit string</span> when encoding the following message by a <span class='kw' data-k='2'>Huffman coding</span>:<br><code>\"abbbbcccddcba\"</code></p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>độ dài chuỗi bit</span> khi mã hóa thông điệp <code>\"abbbbcccddcba\"</code> bằng <span class='kw' data-k='2'>mã hóa Huffman</span>.</p>",
    "options": {
      "A": "15",
      "B": "16",
      "C": "24",
      "D": "25",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Gộp liên tiếp hai nút có tần suất nhỏ nhất: <code>a(2) + d(2) = 4</code>, rồi <code>4 + c(4) = 8</code>, cuối cùng <code>8 + b(5) = 13</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Độ dài mã: \\(L(b)=1, L(c)=2, L(a)=3, L(d)=3\\).</li>\n<li>Tổng độ dài chuỗi bit = \\(5\\cdot 1 + 4\\cdot 2 + 2\\cdot 3 + 2\\cdot 3 = 25\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Đừng đếm nhầm chữ cái ở cuối chuỗi:</strong> Chữ <code>b</code> có 4 chữ ở đầu + 1 chữ ở gần cuối = <code>5</code>; chữ <code>c</code> có 3 + 1 = <code>4</code>!</li>\n</ul>"
  },
  {
    "id": 696,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "So sánh tập \\(A = \\{1, 3, 5, 7, 9, 11, 13, 15\\}\\) và \\(B = \\{\\text{số lẻ dương nhỏ hơn } 15\\}\\).",
    "cheat": "\\(B = \\{1, 3, 5, 7, 9, 11, 13\\}\\) (<em>nhỏ hơn hẳn 15</em>, không chứa 15).<br>Do đó \\(B\\) là tập con thực sự của \\(A\\): <strong>\\(B \\subseteq A\\)</strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(A = \\{1, 3, 5, 7, 9, 11, 13, 15\\},\\ B = \\{\\text{positive odd numbers less than } 15\\}\\).<br>Which of the following statements is <span class='kw' data-k='1'>true</span>?</p><p>(i) \\(A = B\\)<br>(ii) \\(A \\subseteq B\\)<br>(iii) \\(B \\subseteq A\\)<br>(iv) \\(A \\cap B = \\varnothing\\)</p>",
    "viQ": "<p>Cho \\(A = \\{1, 3, 5, 7, 9, 11, 13, 15\\},\\ B = \\{\\text{các số lẻ dương nhỏ hơn } 15\\}\\). Phát biểu nào <span class='kw' data-k='1'>đúng</span>?</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(iii)",
      "D": "(ii)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li><em>\"less than 15\"</em> nghĩa là \\(< 15\\), nên \\(15 \\notin B\\) nhưng \\(15 \\in A\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Mọi phần tử của \\(B\\) đều nằm trong \\(A\\), nên \\(B \\subseteq A\\), khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Cẩn thận chữ <em>less than 15</em>:</strong> Không có <em>or equal to</em> nên \\(15 \\notin B\\), loại ngay \\(A = B\\) và \\(A \\subseteq B\\)!</li>\n</ul>"
  },
  {
    "id": 697,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Euler Paths</em>)",
    "topic": "Kiểm tra đường đi Euler trên \\(K_{3,2}, K_{3,3}, W_3, Q_3\\).",
    "cheat": "Đường đi Euler tồn tại khi đồ thị liên thông và có <strong>0 hoặc 2 đỉnh bậc lẻ</strong>:<br>• <strong>(i) \\(K_{3,2}\\)</strong>: 3 đỉnh bậc 2 (chẵn) và <strong>2 đỉnh bậc 3 (lẻ)</strong> \\(\\implies\\) <strong>CÓ!</strong><br>• (ii) \\(K_{3,3}\\): 6 đỉnh bậc 3 (Loại)<br>• (iii) \\(W_3\\): 4 đỉnh bậc 3 (Loại)<br>• (iv) \\(Q_3\\): 8 đỉnh bậc 3 (Loại)<br>\\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which graphs have <span class='kw' data-k='1'>Euler paths</span>?</p><p>(i) \\(K_{3,2}\\) &nbsp; (ii) \\(K_{3,3}\\) &nbsp; (iii) \\(W_3\\) &nbsp; (iv) \\(Q_3\\)</p>",
    "viQ": "<p>Đồ thị nào sau đây có <span class='kw' data-k='1'>đường đi Euler</span>?</p>",
    "options": {
      "A": "(ii) and (iii)",
      "B": "(i)",
      "C": "(iv)",
      "D": "(iii)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có đường đi Euler khi và chỉ khi số đỉnh bậc lẻ bằng 0 hoặc 2.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(K_{3,2}\\) có đúng 2 đỉnh bậc 3 và 3 đỉnh bậc 2 \\(\\implies\\) có đường đi Euler. Các đồ thị còn lại đều có từ 4 đỉnh bậc lẻ trở lên. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li>\\(K_{3,2}\\) không có chu trình Euler (vì có 2 đỉnh bậc 3), nhưng vẫn có <strong>đường đi Euler</strong>!</li>\n</ul>"
  },
  {
    "id": 698,
    "code": "[C4-MOD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Modular Exponentiation</em>)",
    "topic": "Tính \\(7^7 \\bmod 41\\).",
    "cheat": "Bình phương liên tiếp theo modulo 41:<br>• \\(7^2 = 49 \\equiv \\mathbf{8} \\pmod{41}\\)<br>• \\(7^4 \\equiv 8^2 = 64 \\equiv \\mathbf{23} \\pmod{41}\\)<br>• \\(7^7 = 7^4 \\cdot 7^2 \\cdot 7 \\equiv 23 \\cdot 8 \\cdot 7 = 184 \\cdot 7 \\equiv 20 \\cdot 7 = 140 \\equiv \\mathbf{17} \\pmod{41}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find <span class='kw' data-k='1'>\\(7^7 \\bmod 41\\)</span>.</p>",
    "viQ": "<p>Tính <span class='kw' data-k='1'>\\(7^7 \\bmod 41\\)</span>.</p>",
    "options": {
      "A": "15",
      "B": "None of the other choices is correct",
      "C": "17",
      "D": "16",
      "E": "18"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phân tách \\(7^7 = 7^4 \\cdot 7^2 \\cdot 7^1\\) và rút gọn modulo 41 ở mỗi bước nhân.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(7^2 \\equiv 8\\); \\(7^4 \\equiv 64 \\equiv 23\\); \\(23 \\times 8 = 184 = 4 \\times 41 + 20 \\equiv 20\\); \\(20 \\times 7 = 140 = 3 \\times 41 + 17 \\equiv 17\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo số nhỏ:</strong> \\(7^3 = 7 \\times 8 = 56 \\equiv 15 \\pmod{41}\\), rồi \\(7^7 = (7^3)^2 \\cdot 7 \\equiv 15^2 \\cdot 7 = 225 \\cdot 7 \\equiv 20 \\cdot 7 = 140 \\equiv 17\\)!</li>\n</ul>"
  },
  {
    "id": 699,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Rules of Inference</em>)",
    "topic": "Xác định lập luận hợp lệ (<em>Modus Tollens</em>).",
    "cheat": "Đặt \\(p\\): <em>Andy bị ốm</em>, \\(q\\): <em>không đi học</em> (tiền đề \\(p \\to q\\)):<br>• (i) Có \\(q\\) suy ra \\(p\\) \\(\\to\\) <strong>Ngụy biện khẳng định kết luận</strong> (Sai)<br>• (ii) Có \\(\\neg p\\) suy ra \\(\\neg q\\) \\(\\to\\) <strong>Ngụy biện phủ định giả thiết</strong> (Sai)<br>• <strong>(iii)</strong> Có \\(\\neg q\\) (hôm qua đi học) suy ra \\(\\neg p\\) (không ốm) \\(\\to\\) <strong>Modus Tollens (Hợp lệ!)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Which arguments are <span class='kw' data-k='1'>valid</span>?</p><p>(i) If Andy gets sick, she will not go to the class. She didn't go to the class yesterday. Therefore, she got sick yesterday.<br>(ii) If Andy gets sick, she will not go to the class. She do not get sick today. Therefore, she will go to the class today.<br>(iii) If Andy gets sick, she will not go to the class. She went to the class yesterday. Therefore, she did not get sick yesterday.</p>",
    "viQ": "<p>Lập luận nào sau đây là <span class='kw' data-k='1'>hợp lệ</span>?</p>",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Only (iii)",
      "D": "None of the other answers are correct",
      "E": "All of (i), (ii), (iii)"
    },
    "viOptions": {
      "A": "Chỉ có (i)",
      "B": "Chỉ có (ii)",
      "C": "Chỉ có (iii)",
      "D": "Không có lựa chọn nào đúng",
      "E": "Cả (i), (ii), (iii)"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Từ \\(p \\to q\\), chỉ suy ra được \\(q\\) nếu có \\(p\\) (<em>Modus Ponens</em>) hoặc suy ra \\(\\neg p\\) nếu có \\(\\neg q\\) (<em>Modus Tollens</em>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chỉ có (iii) đúng dạng <em>Modus Tollens</em>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Nhớ 2 ngụy biện kinh điển:</strong> Khẳng định kết luận (i) và Phủ định giả thiết (ii) luôn không hợp lệ!</li>\n</ul>"
  },
  {
    "id": 700,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu <em>\"Every people in Hanoi has visited the Temple of Literature\"</em>.",
    "cheat": "Miền xét là toàn bộ người Việt Nam:<br>• <code>Every people in Hanoi</code> \\(\\implies \\forall x(P(x) \\to \\dots)\\)<br>• <code>has visited the Temple of Literature</code> \\(\\implies Q(x)\\)<br>\\(\\implies \\mathbf{\\forall x(P(x) \\to Q(x))}\\) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Consider two following propositional functions with a domain containing all people in Vietnam.<br>\\(P(x) =\\) \"\\(x\\) was born in Hanoi\"<br>\\(Q(x) =\\) \"\\(x\\) has visited the Temple of Literature\".<br>Which of the following statements means <span class='kw' data-k='1'>\"Every people in Hanoi has visited the Temple of Literature\"</span>?</p><p>(i) \\(\\exists x(P(x) \\land Q(x))\\)<br>(ii) \\(\\forall x(P(x) \\to Q(x))\\)<br>(iii) \\(\\exists x(P(x) \\to Q(x))\\)</p>",
    "viQ": "<p>Phát biểu nào có nghĩa là <span class='kw' data-k='1'>\"Mọi người ở Hà Nội đều đã thăm Văn Miếu\"</span>?</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lượng từ phổ quát (<code>Every...</code>) với điều kiện giới hạn miền \\(P(x)\\) luôn dùng phép kéo theo \\(\\forall x(P(x) \\to Q(x))\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x(P(x) \\to Q(x))\\), khớp <strong>(ii)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Phân biệt 1 giây:</strong> <code>Every</code> \\(\\to \\forall x (P(x) \\to Q(x))\\); <code>Some</code> \\(\\to \\exists x (P(x) \\land Q(x))\\).</li>\n</ul>"
  }
];
