window.DE4_QUESTIONS = [
  {
    "id": 301,
    "code": "[C10-MAT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số phần tử \\(1\\) trong ma trận kề (<em>Adjacency Matrix</em>) của các đồ thị đặc biệt.",
    "cheat": "Mỗi cạnh của đồ thị vô hướng đóng góp <strong>2 số 1</strong> vào ma trận kề (đối xứng qua đường chéo). Kiểm tra nhanh:<br>— <strong>(iii)</strong> \\(K_n\\) có \\(\\frac{n(n-1)}{2}\\) cạnh \\(\\implies 2 \\times \\frac{n(n-1)}{2} = \\mathbf{n(n-1)}\\) số 1! Khớp đúng <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Fill in the blank:</p><p>The <span class='kw' data-k='1'>adjacent matrix</span> of .... has .... <span class='kw' data-k='2'>1s</span></p><p>(i) \\(W_n, 2n\\)<br>(ii) \\(Q_n, 2^n\\)<br>(iii) \\(K_n, n(n-1)\\)<br>(iv) \\(C_n, n\\)</p>",
    "viQ": "<p>Điền vào chỗ trống:</p><p><span class='kw' data-k='1'>Ma trận kề</span> của .... có .... <span class='kw' data-k='2'>số 1</span></p><p>(i) \\(W_n, 2n\\)<br>(ii) \\(Q_n, 2^n\\)<br>(iii) \\(K_n, n(n-1)\\)<br>(iv) \\(C_n, n\\)</p>",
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
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với đồ thị đơn vô hướng có \\(|E|\\) cạnh, tổng số phần tử \\(1\\) trong ma trận kề luôn bằng \\(\\sum \\deg(v) = 2|E|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i)</strong> \\(W_n\\) có \\(2n\\) cạnh \\(\\implies 4n\\) số \\(1\\) (sai).</li>\n<li><strong>(ii)</strong> \\(Q_n\\) có \\(n \\cdot 2^{n-1}\\) cạnh \\(\\implies n \\cdot 2^n\\) số \\(1\\) (sai).</li>\n<li><strong>(iii)</strong> \\(K_n\\) có \\(\\frac{n(n-1)}{2}\\) cạnh \\(\\implies n(n-1)\\) số \\(1\\) (<strong>đúng</strong>).</li>\n<li><strong>(iv)</strong> \\(C_n\\) có \\(n\\) cạnh \\(\\implies 2n\\) số \\(1\\) (sai).</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân đôi số cạnh:</strong> Trong ma trận kề đồ thị vô hướng, mỗi cạnh \\((u, v)\\) tạo ra 2 số \\(1\\) ở vị trí \\((u, v)\\) và \\((v, u)\\).</li>\n</ul>"
  },
  {
    "id": 302,
    "code": "[C2-FLR-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tính chất lồng nhau của hàm sàn (<em>Floor</em>) và hàm trần (<em>Ceiling</em>).",
    "cheat": "Vì \\(\\lfloor x \\rfloor\\) đã là <strong>số nguyên</strong> nên \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\)! Mà theo định nghĩa, \\(\\lfloor x \\rfloor \\le x\\) với mọi số thực \\(x\\) \\(\\implies\\) Chỉ có <strong>(ii)</strong> đúng \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Choose the <span class='kw' data-k='1'>correct statement</span>.</p><p>(i) \\(\\lceil \\lfloor x \\rfloor \\rceil \\ge x\\), for <span class='kw' data-k='2'>all real number</span> \\(x\\).<br>(ii) \\(\\lceil \\lfloor x \\rfloor \\rceil \\le x\\), for all real number \\(x\\).<br>(iii) \\(\\lceil \\lfloor x \\rfloor \\rceil = x\\), for all real number \\(x\\).</p>",
    "viQ": "<p>Chọn <span class='kw' data-k='1'>phát biểu đúng</span>.</p><p>(i) \\(\\lceil \\lfloor x \\rfloor \\rceil \\ge x\\), với <span class='kw' data-k='2'>mọi số thực</span> \\(x\\).<br>(ii) \\(\\lceil \\lfloor x \\rfloor \\rceil \\le x\\), với mọi số thực \\(x\\).<br>(iii) \\(\\lceil \\lfloor x \\rfloor \\rceil = x\\), với mọi số thực \\(x\\).</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "Only (iii)",
      "C": "Only (ii)",
      "D": "Only (i)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng",
      "B": "Chỉ (iii)",
      "C": "Chỉ (ii)",
      "D": "Chỉ (i)"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mọi số nguyên \\(k \\in \\mathbb{Z}\\), ta luôn có \\(\\lceil k \\rceil = \\lfloor k \\rfloor = k\\).</li>\n<li>Với mọi \\(x \\in \\mathbb{R}\\), ta có \\(\\lfloor x \\rfloor \\le x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đặt \\(k = \\lfloor x \\rfloor \\in \\mathbb{Z}\\), khi đó \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lceil k \\rceil = k = \\lfloor x \\rfloor \\le x\\).</li>\n<li>Thử phản ví dụ \\(x = 1.5\\): \\(\\lceil \\lfloor 1.5 \\rfloor \\rceil = 1 < 1.5\\), nên (i) và (iii) sai, chỉ (ii) đúng.</li>\n<li><strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm chiều hàm trần:</strong> Thấy dấu trần \\(\\lceil \\cdot \\rceil\\) ở ngoài dễ tưởng lớn hơn hoặc bằng \\(x\\), nhưng lõi bên trong là \\(\\lfloor x \\rfloor\\) đã kéo xuống số nguyên bên dưới rồi.</li>\n</ul>"
  },
  {
    "id": 303,
    "code": "[C10-PAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi (<em>paths/walks</em>) độ dài 3 từ đỉnh \\(a\\) đến đỉnh \\(d\\).",
    "cheat": "Liệt kê nhanh theo bước 1 từ <code>a</code> (<code>a</code> nối tới <code>b, d, e</code>):<br>• Qua <code>b</code>: <code>a-b-a-d</code>, <code>a-b-c-d</code>, <code>a-b-e-d</code> (3)<br>• Qua <code>d</code>: <code>a-d-a-d</code>, <code>a-d-c-d</code>, <code>a-d-e-d</code> (3)<br>• Qua <code>e</code>: <code>a-e-a-d</code> (1; vì không có cạnh <code>b-d</code> và không có khuyên <code>d-d</code>)<br>Tổng = \\(3 + 3 + 1 = \\mathbf{7}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>paths of length 3</span> from <code>a</code> to <code>d</code>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"190\" height=\"170\" viewBox=\"0 0 190 170\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <rect x=\"35\" y=\"30\" width=\"120\" height=\"110\"/>\n    <line x1=\"35\" y1=\"30\" x2=\"95\" y2=\"85\"/>\n    <line x1=\"155\" y1=\"30\" x2=\"35\" y2=\"140\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"35\" cy=\"30\" r=\"3\"/><circle cx=\"155\" cy=\"30\" r=\"3\"/>\n    <circle cx=\"155\" cy=\"140\" r=\"3\"/><circle cx=\"35\" cy=\"140\" r=\"3\"/>\n    <circle cx=\"95\" cy=\"85\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"16\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"24\">a</text><text x=\"152\" y=\"24\">b</text>\n    <text x=\"155\" y=\"156\">c</text><text x=\"28\" y=\"156\">d</text>\n    <text x=\"103\" y=\"96\">e</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>đường đi độ dài 3</span> từ <code>a</code> đến <code>d</code>?</p>",
    "options": {
      "A": "7",
      "B": "None of the other choices is correct",
      "C": "8",
      "D": "6",
      "E": "5"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số đường đi (<em>walks</em>) độ dài \\(3\\) từ \\(u\\) đến \\(v\\) là phần tử \\((u, v)\\) của ma trận \\(A^3\\), cho phép đi lặp lại đỉnh/cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các hàng xóm của từng đỉnh: <code>a:{b,d,e}</code>, <code>b:{a,c,e}</code>, <code>c:{b,d}</code>, <code>d:{a,c,e}</code>, <code>e:{a,b,d}</code>.</li>\n<li>Số đường độ dài 2 từ <code>a</code> tới từng đỉnh:\n  <br>— tới <code>a</code>: 3 (qua <code>b, d, e</code>)\n  <br>— tới <code>c</code>: 2 (<code>a-b-c</code>, <code>a-d-c</code>)\n  <br>— tới <code>e</code>: 2 (<code>a-b-e</code>, <code>a-d-e</code>)</li>\n<li>Các hàng xóm của <code>d</code> là <code>{a, c, e}</code>, nên số đường độ dài 3 từ <code>a</code> đến <code>d</code> bằng \\(3 + 2 + 2 = 7\\).</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không đếm đường đi lặp cạnh:</strong> Trong các bài trắc nghiệm MAD101 dạng <em>How many paths of length k</em> trên đồ thị có hình ma trận kề, luôn tính theo \\((A^k)_{uv}\\) (tức tính cả <code>a-b-a-d</code>, <code>a-d-a-d</code>).</li>\n</ul>"
  },
  {
    "id": 304,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm xác định đệ quy.",
    "cheat": "Thế từng nấc:<br>• \\(n = 1 \\implies f(2) = f(0) + f(1)^2 = 2 + 3^2 = 11\\)<br>• \\(n = 2 \\implies f(3) = f(1) + f(2)^2 = 3 + 11^2 = 3 + 121 = \\mathbf{124}\\)<br><strong>Chọn B</strong>!",
    "q": "<p>Let \\(f(n)\\) be <span class='kw' data-k='1'>recursively defined</span> as</p><p>\\(f(0) = 2, f(1) = 3\\), and \\(f(n+1) = f(n-1) + f(n)^2\\) for all positive integer \\(n\\).</p><p><span class='kw' data-k='2'>Find</span> \\(f(3)\\).</p>",
    "viQ": "<p>Cho hàm \\(f(n)\\) được <span class='kw' data-k='1'>định nghĩa đệ quy</span> bởi</p><p>\\(f(0) = 2, f(1) = 3\\), và \\(f(n+1) = f(n-1) + f(n)^2\\) với mọi số nguyên dương \\(n\\).</p><p><span class='kw' data-k='2'>Tìm</span> \\(f(3)\\).</p>",
    "options": {
      "A": "11",
      "B": "124",
      "C": "12",
      "D": "None of the other choices is correct",
      "E": "121"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 1, 2\\) vào công thức truy hồi \\(f(n+1) = f(n-1) + f(n)^2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 1\\): \\(f(2) = f(0) + f(1)^2 = 2 + 3^2 = 11\\).</li>\n<li>Với \\(n = 2\\): \\(f(3) = f(1) + f(2)^2 = 3 + 11^2 = 3 + 121 = 124\\).</li>\n<li><strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên cộng \\(f(1) = 3\\):</strong> Dễ tính ra \\(11^2 = 121\\) rồi chọn nhầm E.</li>\n</ul>"
  },
  {
    "id": 305,
    "code": "[C10-EUL-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xét tồn tại chu trình / đường đi Euler từ dãy bậc đỉnh.",
    "cheat": "Dãy bậc toàn số chẵn <code>[2,2,2,2,2,2]</code>:<br>• Chỉ cần lấy đồ thị liên thông \\(C_6\\) (6 đỉnh, mỗi đỉnh bậc 2) là có ngay <strong>chu trình Euler</strong>! Suy ra <strong>(i) ĐÚNG</strong> (\\(\\exists G \\in S\\))!<br>• Không thể có đường đi Euler mà không có chu trình Euler vì không có đỉnh bậc lẻ (loại (ii)), và (iii) sai vì \\(C_6\\) có đường/chu trình Euler.<br><strong>Chọn A</strong>!",
    "q": "<p>Let \\(S\\) be the set of all graphs with <span class='kw' data-k='1'>degree sequence</span> \\([2, 2, 2, 2, 2, 2]\\).</p><p>Which of the following is TRUE:</p><p>(i) \\(\\exists G \\in S : G\\) has an <span class='kw' data-k='2'>Euler circuit</span><br>(ii) \\(\\exists G \\in S : G\\) has an <span class='kw' data-k='3'>Euler path</span>, but no Euler circuits<br>(iii) \\(\\forall G \\in S : G\\) has no Euler paths</p>",
    "viQ": "<p>Gọi \\(S\\) là tập hợp tất cả đồ thị có <span class='kw' data-k='1'>dãy bậc</span> \\([2, 2, 2, 2, 2, 2]\\).</p><p>Phát biểu nào sau đây ĐÚNG:</p><p>(i) \\(\\exists G \\in S : G\\) có <span class='kw' data-k='2'>chu trình Euler</span><br>(ii) \\(\\exists G \\in S : G\\) có <span class='kw' data-k='3'>đường đi Euler</span>, nhưng không có chu trình Euler<br>(iii) \\(\\forall G \\in S : G\\) không có đường đi Euler</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "None of the other choices"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào khác"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có mọi đỉnh bậc chẵn thì có chu trình Euler (và mọi chu trình Euler cũng là một đường đi Euler).</li>\n<li>Đồ thị có đường đi Euler nhưng không có chu trình Euler khi và chỉ khi có đúng 2 đỉnh bậc lẻ.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><strong>(i) Đúng:</strong> Chọn đồ thị vòng \\(C_6 \\in S\\) (liên thông, mọi đỉnh bậc 2) sẽ có chu trình Euler.</li>\n<li><strong>(ii) Sai:</strong> Mọi \\(G \\in S\\) đều không có đỉnh bậc lẻ nên không thể có đường đi Euler mà thiếu chu trình Euler.</li>\n<li><strong>(iii) Sai:</strong> Vì \\(C_6\\) có chu trình Euler (tức cũng có đường đi Euler).</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm lượng từ \\(\\exists\\) và \\(\\forall\\):</strong> Tập \\(S\\) chứa cả đồ thị không liên thông (như \\(C_3 \\cup C_3\\)), nhưng đề ở (i) chỉ hỏi <em>tồn tại</em> (\\(\\exists\\)), nên chỉ cần tìm được \\(C_6\\) là đủ đúng!</li>\n</ul>"
  },
  {
    "id": 306,
    "code": "[C1-TRA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu điều kiện tiếng Anh sang biểu thức logic.",
    "cheat": "Cấu trúc <em>If NOT p then NOT q</em> \\(\\implies\\) <strong><code>¬p → ¬q</code></strong> \\(\\implies\\) khớp ngay <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Let<br>\\(p =\\) \"You drive at more than 60km/h\"<br>\\(q =\\) \"you got a speeding ticket\"</p><p><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span></p><p><em>\"If you do not drive at more than 60km/h then you will not get a speeding ticket\"</em></p><p>(i) \\(\\neg p \\land \\neg q\\)<br>(ii) \\(\\neg p \\to \\neg q\\)<br>(iii) \\(\\neg q \\to \\neg p\\)<br>(iv) \\(p \\to \\neg q\\)</p>",
    "viQ": "<p>Cho<br>\\(p =\\) \"Bạn lái xe quá 60km/h\"<br>\\(q =\\) \"Bạn bị phạt tốc độ\"</p><p><span class='kw' data-k='1'>Dịch</span> câu sau sang <span class='kw' data-k='2'>biểu thức logic</span></p><p><em>\"Nếu bạn không lái xe quá 60km/h thì bạn sẽ không bị phạt tốc độ\"</em></p><p>(i) \\(\\neg p \\land \\neg q\\)<br>(ii) \\(\\neg p \\to \\neg q\\)<br>(iii) \\(\\neg q \\to \\neg p\\)<br>(iv) \\(p \\to \\neg q\\)</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "(iii)",
      "C": "(i)",
      "D": "(iv)",
      "E": "(ii)"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\"If A then B\" dịch thành \\(A \\to B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\"you do not drive at more than 60km/h\" là \\(\\neg p\\).</li>\n<li>\"you will not get a speeding ticket\" là \\(\\neg q\\).</li>\n<li>Ghép lại: \\(\\neg p \\to \\neg q\\), khớp <strong>(ii)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược chiều kéo theo:</strong> Đừng nhầm với \\(\\neg q \\to \\neg p\\) (<em>only if</em> hoặc đảo).</li>\n</ul>"
  },
  {
    "id": 307,
    "code": "[C10-ISO-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu (<em>Graph Isomorphism</em>) của hai đồ thị lăng trụ tam giác.",
    "cheat": "Cả hai hình đều là <strong>đồ thị lăng trụ tam giác</strong> (6 đỉnh đều bậc 3, 9 cạnh, gồm 2 tam giác rời nối với nhau bằng 3 cạnh song song)! Đẳng cấu hoàn toàn \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Are these two graphs <span class='kw' data-k='1'>isomorphic</span>? (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;flex-direction:column;gap:10px;align-items:flex-start;\">\n<svg width=\"210\" height=\"115\" viewBox=\"0 0 210 115\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <rect x=\"20\" y=\"18\" width=\"170\" height=\"80\"/>\n    <line x1=\"20\" y1=\"18\" x2=\"72\" y2=\"58\"/><line x1=\"20\" y1=\"98\" x2=\"72\" y2=\"58\"/>\n    <line x1=\"190\" y1=\"18\" x2=\"138\" y2=\"58\"/><line x1=\"190\" y1=\"98\" x2=\"138\" y2=\"58\"/>\n    <line x1=\"72\" y1=\"58\" x2=\"138\" y2=\"58\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"20\" cy=\"18\" r=\"3\"/><circle cx=\"20\" cy=\"98\" r=\"3\"/>\n    <circle cx=\"190\" cy=\"18\" r=\"3\"/><circle cx=\"190\" cy=\"98\" r=\"3\"/>\n    <circle cx=\"72\" cy=\"58\" r=\"3\"/><circle cx=\"138\" cy=\"58\" r=\"3\"/>\n  </g>\n</svg>\n<svg width=\"150\" height=\"105\" viewBox=\"0 0 150 105\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <polygon points=\"75,14 20,90 130,90\"/>\n    <polygon points=\"75,44 50,78 100,78\"/>\n    <line x1=\"75\" y1=\"14\" x2=\"75\" y2=\"44\"/>\n    <line x1=\"20\" y1=\"90\" x2=\"50\" y2=\"78\"/>\n    <line x1=\"130\" y1=\"90\" x2=\"100\" y2=\"78\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"75\" cy=\"14\" r=\"3\"/><circle cx=\"20\" cy=\"90\" r=\"3\"/><circle cx=\"130\" cy=\"90\" r=\"3\"/>\n    <circle cx=\"75\" cy=\"44\" r=\"3\"/><circle cx=\"50\" cy=\"78\" r=\"3\"/><circle cx=\"100\" cy=\"78\" r=\"3\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai đồ thị này có <span class='kw' data-k='1'>đẳng cấu</span> với nhau không? (Xem hình)</p>",
    "options": {
      "A": "They are isomorphic",
      "B": "They are not isomorphic because they do not have the same number of vertices of degree 3",
      "C": "They are not isomorphic because they do not have the same number of circuits of length 3",
      "D": "They are not isomorphic because they do not have the same number of edges"
    },
    "viOptions": {
      "A": "Chúng đẳng cấu với nhau",
      "B": "Không đẳng cấu vì khác số đỉnh bậc 3",
      "C": "Không đẳng cấu vì khác số chu trình độ dài 3",
      "D": "Không đẳng cấu vì khác số cạnh"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra các bất biến: cùng 6 đỉnh, cùng 9 cạnh, mọi đỉnh đều bậc 3, cùng có đúng 2 tam giác rời nhau (không chung đỉnh) nối bởi 3 cạnh ghép cặp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hình trên: 2 tam giác bên trái và bên phải nối nhau bởi 3 cạnh ngang (trên, giữa, dưới).</li>\n<li>Hình dưới: 2 tam giác ngoài và trong nối nhau bởi 3 cạnh hướng tâm.</li>\n<li>Ánh xạ tam giác trái \\(\\leftrightarrow\\) tam giác ngoài, tam giác phải \\(\\leftrightarrow\\) tam giác trong cho ta phép đẳng cấu chuẩn. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn hình khác nhau rồi chọn Không đẳng cấu:</strong> Hai cách vẽ phẳng khác nhau của cùng một đồ thị lăng trụ tam giác.</li>\n</ul>"
  },
  {
    "id": 308,
    "code": "[C11-EXP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức tiền tố (<em>Prefix</em>) sang trung tố (<em>Infix</em>).",
    "cheat": "Gom từng cụm từ phải sang trái:<br>• <code>+ 4 y</code> \\(\\to (4 + y)\\)<br>• <code>- x a</code> \\(\\to (x - a)\\)<br>• <code>* 2 (x - a)</code> \\(\\to 2 * (x - a)\\)<br>• Ghép dấu <code>-</code> ở đầu: <strong><code>2 * (x - a) - (4 + y) = 2*(x - a) - 4 - y</code></strong>.<br>Cả A, B, D đều thiếu ngoặc / sai dấu \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>prefix notation</span></p><p><code>- * 2 - x a + 4 y</code></p><p>Find the corresponding <span class='kw' data-k='2'>infix notation</span></p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>ký pháp tiền tố</span></p><p><code>- * 2 - x a + 4 y</code></p><p>Tìm <span class='kw' data-k='2'>ký pháp trung tố</span> tương ứng</p>",
    "options": {
      "A": "\\(2 * x - a - 4 + y\\)",
      "B": "\\(2 - x * a + 4 - y\\)",
      "C": "None of the other choices is correct",
      "D": "\\(2 - x * a - 4 + y\\)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đọc biểu thức tiền tố từ <strong>phải sang trái</strong> (hoặc tách từng toán tử với 2 toán hạng con liền sau), luôn giữ dấu ngoặc để bảo toàn thứ tự ưu tiên.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>- x a</code> \\(\\to (x - a)\\).</li>\n<li><code>* 2 (x - a)</code> \\(\\to 2 * (x - a)\\).</li>\n<li><code>+ 4 y</code> \\(\\to (4 + y)\\).</li>\n<li><code>- [2*(x-a)] [4+y]</code> \\(\\to 2 * (x - a) - (4 + y) = 2*(x - a) - 4 - y\\).</li>\n<li>Không đáp án nào trong A, B, D đúng \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy bỏ ngoặc ở lựa chọn A:</strong> A viết \\(2 * x - a - 4 + y\\) thiếu ngoặc ở cả \\((x - a)\\) lẫn \\(-(4 + y)\\).</li>\n</ul>"
  },
  {
    "id": 309,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Xác định định nghĩa đệ quy cho tập hợp các cặp số nguyên dương có tổng chẵn.",
    "cheat": "\\(a + b\\) chẵn \\(\\iff\\) <strong>(lẻ, lẻ)</strong> hoặc <strong>(chẵn, chẵn)</strong>!<br>• Chỉ có <code>+2</code> (như (i), (ii)) thì từ <code>(1,1)</code> chỉ sinh được (lẻ, lẻ), mất sạch (chẵn, chẵn)!<br>• Chỉ có <code>(a+1, b+1)</code> (như (iv)) thì chỉ đi chéo <code>(1,1), (2,2), (3,3)...</code>, mất <code>(1,3)</code>!<br>• Phải có CẢ <code>(a, b+2)</code>, <code>(a+2, b)</code> VÀ <code>(a+1, b+1)</code> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set</p><p>\\(S = \\{(a, b) \\mid a, b \\text{ are positive integers and } a + b \\text{ is an even number}\\}\\)</p><p>(i) \\((1, 1) \\in S\\). If \\((a, b) \\in S\\) then \\((a + 2, b + 2) \\in S\\)<br>(ii) \\((1, 1) \\in S\\). If \\((a, b) \\in S\\) then \\((a, b + 2) \\in S, (a + 2, b) \\in S\\)<br>(iii) \\((1, 1) \\in S\\). If \\((a, b) \\in S\\) then \\((a, b + 2) \\in S, (a + 2, b) \\in S, (a + 1, b + 1) \\in S\\)<br>(iv) \\((1, 1) \\in S\\). If \\((a, b) \\in S\\) then \\((a + 1, b + 1) \\in S\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập hợp</p><p>\\(S = \\{(a, b) \\mid a, b \\text{ nguyên dương và } a + b \\text{ là số chẵn}\\}\\)</p>",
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
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với \\(a, b \\in \\mathbb{Z}^+\\), \\(a + b\\) chẵn khi và chỉ khi \\(a, b\\) cùng chẵn hoặc cùng lẻ.</li>\n<li>Bước đệ quy phải vừa giữ tính chẵn/lẻ để phủ toàn bộ bảng (cần \\(+2\\)), vừa đổi được từ (lẻ, lẻ) sang (chẵn, chẵn) (cần \\((a+1, b+1)\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ \\((1, 1)\\), áp dụng \\((a, b+2)\\) và \\((a+2, b)\\) sinh ra mọi cặp <strong>(lẻ, lẻ)</strong>.</li>\n<li>Áp dụng \\((a+1, b+1)\\) cho \\((1, 1)\\) được \\((2, 2)\\), rồi dùng tiếp \\(+2\\) sinh ra mọi cặp <strong>(chẵn, chẵn)</strong>.</li>\n<li>Do đó <strong>(iii)</strong> sinh đúng tập \\(S\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii):</strong> Quy tắc (ii) rất quen thuộc nhưng thiếu <code>(a+1, b+1)</code> nên không bao giờ sinh được cặp <code>(2, 2)</code>.</li>\n</ul>"
  },
  {
    "id": 310,
    "code": "[C10-ISO-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra đẳng cấu hai đồ thị có hướng (<em>Directed Graph Isomorphism</em>).",
    "cheat": "So khớp bậc vào/ra <code>(in, out)</code>:<br>• Hình trên: <code>1(2,1)</code>, <code>4(2,1)</code> (có cung <code>4→1</code>); <code>2(1,2)</code>, <code>3(1,2)</code> (có cung <code>3→2</code>).<br>• Hình dưới: <code>đỉnh trên(2,1)</code>, <code>tâm(2,1)</code> (có cung <code>tâm→trên</code>); <code>trái(1,2)</code>, <code>phải(1,2)</code> (có cung <code>trái→phải</code>).<br>Ánh xạ <code>4↔tâm, 1↔trên, 3↔trái, 2↔phải</code> khớp 100% cả 6 cung có hướng \\(\\implies\\) <strong>Chọn A (Yes)</strong>!",
    "q": "<p>Are these two <span class='kw' data-k='1'>directed graphs isomorphic</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;display:flex;flex-direction:column;gap:10px;align-items:flex-start;\">\n<svg width=\"200\" height=\"145\" viewBox=\"0 0 200 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs><marker id=\"arr310a\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 2 L 8 5 L 1 8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/></marker></defs>\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"100\" y1=\"20\" x2=\"68\" y2=\"75\" marker-end=\"url(#arr310a)\"/><line x1=\"68\" y1=\"75\" x2=\"35\" y2=\"128\"/>\n    <line x1=\"165\" y1=\"128\" x2=\"133\" y2=\"74\" marker-end=\"url(#arr310a)\"/><line x1=\"133\" y1=\"74\" x2=\"100\" y2=\"20\"/>\n    <line x1=\"35\" y1=\"128\" x2=\"100\" y2=\"128\" marker-end=\"url(#arr310a)\"/><line x1=\"100\" y1=\"128\" x2=\"165\" y2=\"128\"/>\n    <line x1=\"100\" y1=\"88\" x2=\"100\" y2=\"54\" marker-end=\"url(#arr310a)\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"20\"/>\n    <line x1=\"35\" y1=\"128\" x2=\"68\" y2=\"108\" marker-end=\"url(#arr310a)\"/><line x1=\"68\" y1=\"108\" x2=\"100\" y2=\"88\"/>\n    <line x1=\"100\" y1=\"88\" x2=\"133\" y2=\"108\" marker-end=\"url(#arr310a)\"/><line x1=\"133\" y1=\"108\" x2=\"165\" y2=\"128\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"100\" cy=\"20\" r=\"4\"/><circle cx=\"100\" cy=\"88\" r=\"4\"/><circle cx=\"35\" cy=\"128\" r=\"4\"/><circle cx=\"165\" cy=\"128\" r=\"4\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"86\" y=\"23\">1</text><text x=\"88\" y=\"83\">2</text><text x=\"20\" y=\"123\">3</text><text x=\"172\" y=\"123\">4</text>\n  </g>\n</svg>\n<svg width=\"200\" height=\"145\" viewBox=\"0 0 200 145\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs><marker id=\"arr310b\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 2 L 8 5 L 1 8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/></marker></defs>\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"100\" y1=\"20\" x2=\"68\" y2=\"75\" marker-end=\"url(#arr310b)\"/><line x1=\"68\" y1=\"75\" x2=\"35\" y2=\"128\"/>\n    <line x1=\"165\" y1=\"128\" x2=\"133\" y2=\"74\" marker-end=\"url(#arr310b)\"/><line x1=\"133\" y1=\"74\" x2=\"100\" y2=\"20\"/>\n    <line x1=\"35\" y1=\"128\" x2=\"100\" y2=\"128\" marker-end=\"url(#arr310b)\"/><line x1=\"100\" y1=\"128\" x2=\"165\" y2=\"128\"/>\n    <line x1=\"100\" y1=\"88\" x2=\"100\" y2=\"54\" marker-end=\"url(#arr310b)\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"20\"/>\n    <line x1=\"35\" y1=\"128\" x2=\"68\" y2=\"108\" marker-end=\"url(#arr310b)\"/><line x1=\"68\" y1=\"108\" x2=\"100\" y2=\"88\"/>\n    <line x1=\"165\" y1=\"128\" x2=\"133\" y2=\"108\" marker-end=\"url(#arr310b)\"/><line x1=\"133\" y1=\"108\" x2=\"100\" y2=\"88\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"100\" cy=\"20\" r=\"4\"/><circle cx=\"100\" cy=\"88\" r=\"4\"/><circle cx=\"35\" cy=\"128\" r=\"4\"/><circle cx=\"165\" cy=\"128\" r=\"4\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Hai <span class='kw' data-k='1'>đồ thị có hướng</span> này có đẳng cấu với nhau không?</p>",
    "options": {
      "A": "Yes",
      "B": "No"
    },
    "viOptions": {
      "A": "Có",
      "B": "Không"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai đồ thị có hướng đẳng cấu khi tồn tại song ánh giữa các đỉnh bảo toàn cả hướng của từng cung.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đặt tên các đỉnh ở hình dưới là <code>T</code> (trên), <code>C</code> (tâm), <code>L</code> (trái), <code>R</code> (phải).</li>\n<li>Ánh xạ \\(1 \\mapsto T,\\; 4 \\mapsto C,\\; 3 \\mapsto L,\\; 2 \\mapsto R\\):\n  <br>\\(4 \\to 1 \\iff C \\to T\\), \\(1 \\to 3 \\iff T \\to L\\), \\(3 \\to 2 \\iff L \\to R\\),\n  <br>\\(3 \\to 4 \\iff L \\to C\\), \\(2 \\to 4 \\iff R \\to C\\), \\(2 \\to 1 \\iff R \\to T\\).</li>\n<li>Cả 6 cung đều khớp hướng hoàn toàn \\(\\implies\\) <strong>Chọn A (Yes)</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thấy mũi tên giữa tâm và góc phải đảo chiều rồi vội kết luận No:</strong> Dù đổi chiều một cung, đồ thị vẫn đối xứng qua phép hoán đổi vị trí đỉnh \\(4\\) và \\(2\\)!</li>\n</ul>"
  },
  {
    "id": 311,
    "code": "[C2-FLR-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra đẳng thức chứa hàm sàn và hàm trần.",
    "cheat": "• <strong>(i)</strong> \\(\\lfloor x \\rfloor\\) là số nguyên nên \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\) luôn ĐÚNG!<br>• <strong>(ii)</strong> Thử \\(x = 0.3\\): vế trái \\(2\\lceil 0.3 \\rceil = 2\\), vế phải \\(\\lceil 0.6 \\rceil = 1\\) (SAI)!<br><strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>statements</span> are correct for <span class='kw' data-k='2'>all real numbers</span> \\(x\\)?</p><p>(i) \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\)<br>(ii) \\(2\\lceil x \\rceil = \\lceil 2x \\rceil\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào đúng với <span class='kw' data-k='2'>mọi số thực</span> \\(x\\)?</p><p>(i) \\(\\lceil \\lfloor x \\rfloor \\rceil = \\lfloor x \\rfloor\\)<br>(ii) \\(2\\lceil x \\rceil = \\lceil 2x \\rceil\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "C": "(i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\lceil k \\rceil = k\\) với mọi \\(k \\in \\mathbb{Z}\\).</li>\n<li>Hàm trần không tuyến tính với phép nhân hằng số (\\(2\\lceil x \\rceil \\ne \\lceil 2x \\rceil\\) nói chung).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Đúng vì \\(\\lfloor x \\rfloor \\in \\mathbb{Z}\\).</li>\n<li>(ii) Sai với phản ví dụ \\(x = 0.3\\): \\(2\\lceil 0.3 \\rceil = 2 \\ne 1 = \\lceil 0.6 \\rceil\\).</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tách hằng số ra ngoài dấu trần/sàn:</strong> Hệ số nguyên dương chỉ đưa ra ngoài được khi nó là phép <em>cộng</em> (\\(\\lceil x + k \\rceil = \\lceil x \\rceil + k\\)), không áp dụng cho phép <em>nhân</em>.</li>\n</ul>"
  },
  {
    "id": 312,
    "code": "[C10-EUL-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm chu trình Euler (<em>Euler Circuit</em>) của đồ thị.",
    "cheat": "Đồ thị có 14 cạnh (mọi đỉnh bậc chẵn) \\(\\implies\\) chu trình Euler phải có đúng <strong>15 đỉnh</strong> (14 cạnh) và không lặp cạnh:<br>• <strong>B</strong> có 16 đỉnh (lặp cạnh <code>a-d</code>) \\(\\to\\) Loại.<br>• <strong>C</strong> có 17 đỉnh (lặp cạnh <code>e-d</code>) \\(\\to\\) Loại.<br>• <strong>D</strong>: <code>a-d-e-b-f-j-i-e-f-c-d-h-g-c-a</code> đủ 15 đỉnh, 14 cạnh hợp lệ \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Choose an <span class='kw' data-k='1'>Euler circuit</span> of the <span class='kw' data-k='2'>graph</span> (See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"135\" viewBox=\"0 0 260 135\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"35\" y1=\"25\" x2=\"35\" y2=\"105\"/><line x1=\"35\" y1=\"25\" x2=\"95\" y2=\"65\"/>\n    <line x1=\"35\" y1=\"65\" x2=\"95\" y2=\"65\"/><line x1=\"35\" y1=\"105\" x2=\"95\" y2=\"105\"/>\n    <line x1=\"95\" y1=\"65\" x2=\"95\" y2=\"105\"/><line x1=\"95\" y1=\"65\" x2=\"150\" y2=\"65\"/>\n    <line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"105\"/><line x1=\"150\" y1=\"25\" x2=\"210\" y2=\"65\"/>\n    <line x1=\"150\" y1=\"65\" x2=\"210\" y2=\"65\"/><line x1=\"150\" y1=\"105\" x2=\"210\" y2=\"105\"/>\n    <line x1=\"210\" y1=\"65\" x2=\"210\" y2=\"105\"/>\n    <path d=\"M 35 65 Q 122 115 210 65\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\">\n    <circle cx=\"35\" cy=\"25\" r=\"3.5\"/><circle cx=\"150\" cy=\"25\" r=\"3.5\"/>\n    <circle cx=\"35\" cy=\"65\" r=\"3.5\"/><circle cx=\"95\" cy=\"65\" r=\"3.5\"/>\n    <circle cx=\"150\" cy=\"65\" r=\"3.5\"/><circle cx=\"210\" cy=\"65\" r=\"3.5\"/>\n    <circle cx=\"35\" cy=\"105\" r=\"3.5\"/><circle cx=\"95\" cy=\"105\" r=\"3.5\"/>\n    <circle cx=\"150\" cy=\"105\" r=\"3.5\"/><circle cx=\"210\" cy=\"105\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"18\" y=\"20\">a</text><text x=\"135\" y=\"20\">b</text>\n    <text x=\"18\" y=\"80\">c</text><text x=\"100\" y=\"80\">d</text>\n    <text x=\"157\" y=\"80\">e</text><text x=\"218\" y=\"80\">f</text>\n    <text x=\"18\" y=\"114\">g</text><text x=\"103\" y=\"114\">h</text>\n    <text x=\"138\" y=\"114\">i</text><text x=\"220\" y=\"114\">j</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Chọn một <span class='kw' data-k='1'>chu trình Euler</span> của <span class='kw' data-k='2'>đồ thị</span> (Xem hình)</p>",
    "options": {
      "A": "The graph has no Euler circuits",
      "B": "d-e-f-b-e-i-j-f-c-a-d-h-g-c-a-d",
      "C": "a-d-e-b-f-e-d-c-f-j-i-e-d-h-g-c-a",
      "D": "a-d-e-b-f-j-i-e-f-c-d-h-g-c-a",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Đồ thị không có chu trình Euler",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Chu trình Euler đi qua mỗi cạnh <strong>đúng 1 lần</strong> và quay về đỉnh xuất phát, nên độ dài dãy đỉnh luôn bằng \\(|E| + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông, có 6 đỉnh bậc 2 (<code>a,b,g,h,i,j</code>) và 4 đỉnh bậc 4 (<code>c,d,e,f</code>), tổng số cạnh \\(|E| = \\frac{12 + 16}{2} = 14\\).</li>\n<li>Chu trình Euler phải có \\(14 + 1 = 15\\) đỉnh trong dãy:\n  <br>— B có 16 đỉnh (sai).\n  <br>— C có 17 đỉnh (sai).\n  <br>— D có đúng 15 đỉnh, mọi cặp liên tiếp đều là cạnh trên đồ thị và không lặp cạnh nào.</li>\n<li><strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đếm độ dài dãy:</strong> Đếm nhanh số chữ cái là loại ngay B (16) và C (17) mà không cần dò hết cạnh!</li>\n</ul>"
  },
  {
    "id": 313,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số cây khung (<em>Spanning Trees</em>) của đồ thị vòng \\(C_n\\).",
    "cheat": "Đồ thị vòng \\(C_n\\) có \\(n\\) đỉnh và \\(n\\) cạnh. Bỏ đi đúng <strong>1 cạnh</strong> bất kỳ trong \\(n\\) cạnh là thu được một cây khung \\(\\implies\\) có <strong><code>n</code></strong> cây khung \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>different spanning trees</span> does the graph <span class='kw' data-k='2'>\\(C_n\\)</span> have? (See picture)</p>",
    "viQ": "<p>Đồ thị <span class='kw' data-k='2'>\\(C_n\\)</span> có bao nhiêu <span class='kw' data-k='1'>cây khung khác nhau</span>?</p>",
    "options": {
      "A": "1",
      "B": "n-1",
      "C": "n",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây có \\(n\\) đỉnh luôn có \\(n - 1\\) cạnh.</li>\n<li>\\(C_n\\) có \\(n\\) đỉnh và \\(n\\) cạnh, bỏ 1 cạnh bất kỳ đều không làm mất tính liên thông và phá vỡ chu trình duy nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số cách chọn 1 cạnh để bỏ khỏi \\(C_n\\) là \\(\\binom{n}{1} = n\\).</li>\n<li><strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với số cạnh của cây khung (<code>n-1</code>):</strong> Đề hỏi <em>số cây khung</em> của \\(C_n\\) (bằng \\(n\\)), không phải số cạnh của một cây khung.</li>\n</ul>"
  },
  {
    "id": 314,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Khai triển biểu thức lượng từ trên miền hữu hạn.",
    "cheat": "• Vế phải \\(\\forall x[(x > -1) \\to P(x)]\\) ép <strong>cả 3 số lớn hơn -1</strong> đều đúng: <code>[P(0) ∧ P(1) ∧ P(2)]</code>.<br>• Vế trái \\(\\exists x(\\neg P(x))\\) cần ít nhất 1 số sai; vì <code>0, 1, 2</code> đã đúng hết nên buộc phải sai ở <code>-2</code> hoặc <code>-1</code>: <code>[¬P(-2) ∨ ¬P(-1)]</code>.<br>Khớp đúng <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(P(x)\\) be a <span class='kw' data-k='1'>propositional function</span> on the <span class='kw' data-k='2'>domain</span> \\(\\{-2, -1, 0, 1, 2\\}\\). Which proposition is <span class='kw' data-k='3'>logically equivalent</span> to the proposition</p><p>\\[\\exists x(\\neg P(x)) \\land \\forall x[(x > -1) \\to P(x)]\\]</p><p>(i) \\(\\neg P(-2) \\land [\\neg P(-1) \\lor P(0) \\lor P(1) \\lor P(2)]\\)<br>(ii) \\(\\neg P(-2) \\land \\neg P(-1) \\land [P(0) \\lor P(1) \\lor P(2)]\\)<br>(iii) \\(\\neg P(-2) \\land [\\neg P(-1) \\land P(0) \\land P(1) \\land P(2)]\\)<br>(iv) \\([\\neg P(-2) \\lor \\neg P(-1)] \\land [P(0) \\land P(1) \\land P(2)]\\)</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>hàm mệnh đề</span> \\(P(x)\\) trên <span class='kw' data-k='2'>miền</span> \\(\\{-2, -1, 0, 1, 2\\}\\). Mệnh đề nào <span class='kw' data-k='3'>tương đương logic</span> với mệnh đề</p><p>\\[\\exists x(\\neg P(x)) \\land \\forall x[(x > -1) \\to P(x)]\\]</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(ii)",
      "D": "None of the other choices is correct",
      "E": "(iii)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\forall x\\) khai triển thành phép hội (\\(\\land\\)), \\(\\exists x\\) khai triển thành phép tuyển (\\(\\lor\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các phần tử thỏa \\(x > -1\\) là \\(0, 1, 2\\) \\(\\implies \\forall x[(x > -1) \\to P(x)] \\equiv P(0) \\land P(1) \\land P(2)\\).</li>\n<li>\\(\\exists x(\\neg P(x)) \\equiv \\neg P(-2) \\lor \\neg P(-1) \\lor \\neg P(0) \\lor \\neg P(1) \\lor \\neg P(2)\\).</li>\n<li>Vì \\(P(0), P(1), P(2)\\) đều đúng, phần \\(\\neg P(0), \\neg P(1), \\neg P(2)\\) bị triệt tiêu, còn lại \\([\\neg P(-2) \\lor \\neg P(-1)] \\land [P(0) \\land P(1) \\land P(2)]\\), tức <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm \\(\\exists\\) thành \\(\\land\\):</strong> Đừng chọn (iii) vì \\(\\exists\\) chỉ cần <em>một trong hai</em> \\(-2\\) hoặc \\(-1\\) sai là đủ, không cần cả hai cùng sai.</li>\n</ul>"
  },
  {
    "id": 315,
    "code": "[C1-BIT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tính phép toán XOR (\\(\\oplus\\)) trên chuỗi bit.",
    "cheat": "XOR từng cột (giống nhau \\(\\to 0\\), khác nhau \\(\\to 1\\)):<br>• <code>0011 ⊕ 1010 = 1001</code><br>• <code>1001 ⊕ 0101 = <strong>1100</strong></code> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p><span class='kw' data-k='1'>Evaluate</span> the following <span class='kw' data-k='2'>expression</span></p><p>\\((0011 \\oplus 1010) \\oplus 0101\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính giá trị</span> <span class='kw' data-k='2'>biểu thức</span> sau</p><p>\\((0011 \\oplus 1010) \\oplus 0101\\)</p>",
    "options": {
      "A": "1001",
      "B": "1111",
      "C": "1110",
      "D": "1100",
      "E": "1010"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép XOR (\\(\\oplus\\)): \\(0 \\oplus 0 = 0,\\; 1 \\oplus 1 = 0,\\; 0 \\oplus 1 = 1,\\; 1 \\oplus 0 = 1\\) (tức cộng mod 2 từng bit).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>0011 ⊕ 1010 = 1001</code>.</li>\n<li><code>1001 ⊕ 0101 = 1100</code>.</li>\n<li><strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đếm số bit 1 ở mỗi cột:</strong> Cả 3 số: cột 1 có <code>0+1+0=1</code> (lẻ \\(\\to 1\\)), cột 2 có <code>0+0+1=1</code> (lẻ \\(\\to 1\\)), cột 3 có <code>1+1+0=2</code> (chẵn \\(\\to 0\\)), cột 4 có <code>1+0+1=2</code> (chẵn \\(\\to 0\\)) \\(\\implies\\) <code>1100</code>!</li>\n</ul>"
  },
  {
    "id": 316,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm đường đi ngắn nhất (<em>Shortest Path</em>) từ \\(G\\) đến \\(A\\) trên đồ thị có trọng số.",
    "cheat": "So nhanh các nhánh chính từ <code>G</code> về <code>A</code>:<br>• Nhánh dưới <code>G-F-C-A</code>: \\(7 + 5 + 8 = \\mathbf{20}\\)!<br>• Nhánh trên <code>G-D-B-A</code>: \\(8 + 7 + 8 = 23\\)<br>• Nhánh chéo <code>G-F-E-B-A</code>: \\(7 + 3 + 5 + 8 = 23\\)<br>Nhỏ nhất là <strong><code>G-F-C-A</code></strong> (tổng 20) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>shortest path</span> between <code>G</code> and <code>A</code>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"175\" viewBox=\"0 0 310 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"30\" y1=\"88\" x2=\"145\" y2=\"35\"/><line x1=\"30\" y1=\"88\" x2=\"138\" y2=\"148\"/>\n    <line x1=\"145\" y1=\"35\" x2=\"138\" y2=\"148\"/>\n    <line x1=\"145\" y1=\"35\" x2=\"235\" y2=\"52\"/><line x1=\"145\" y1=\"35\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"138\" y1=\"148\" x2=\"235\" y2=\"52\"/><line x1=\"138\" y1=\"148\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"235\" y1=\"52\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"235\" y1=\"52\" x2=\"285\" y2=\"100\"/><line x1=\"230\" y1=\"128\" x2=\"285\" y2=\"100\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"30\" cy=\"88\" r=\"3\"/><circle cx=\"145\" cy=\"35\" r=\"3\"/><circle cx=\"138\" cy=\"148\" r=\"3\"/>\n    <circle cx=\"235\" cy=\"52\" r=\"3\"/><circle cx=\"230\" cy=\"128\" r=\"3\"/><circle cx=\"285\" cy=\"100\" r=\"3\"/><circle cx=\"196\" cy=\"91\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-size=\"15\" fill=\"#0f172a\">\n    <text x=\"15\" y=\"88\">A</text><text x=\"142\" y=\"22\">B</text><text x=\"135\" y=\"166\">C</text>\n    <text x=\"236\" y=\"42\">D</text><text x=\"200\" y=\"95\">E</text><text x=\"227\" y=\"146\">F</text><text x=\"291\" y=\"103\">G</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" fill=\"#0f172a\">\n    <text x=\"78\" y=\"55\">8</text><text x=\"72\" y=\"130\">8</text><text x=\"147\" y=\"94\">6</text>\n    <text x=\"188\" y=\"37\">7</text><text x=\"182\" y=\"70\">5</text><text x=\"202\" y=\"68\">4</text>\n    <text x=\"172\" y=\"122\">6</text><text x=\"206\" y=\"114\">3</text><text x=\"186\" y=\"152\">5</text>\n    <text x=\"238\" y=\"92\">6</text><text x=\"266\" y=\"72\">8</text><text x=\"262\" y=\"128\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Đường đi ngắn nhất</span> giữa <code>G</code> và <code>A</code> là gì?</p>",
    "options": {
      "A": "G-D-B-A",
      "B": "G-B-A",
      "C": "G-F-C-A",
      "D": "G-E-A"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng thuật toán Dijkstra xuất phát từ <code>G</code> để tìm đường đi có tổng trọng số nhỏ nhất tới <code>A</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Từ <code>G</code>: <code>F(7)</code>, <code>D(8)</code>.</li>\n<li>Từ <code>F(7)</code>: <code>E(7+3=10)</code>, <code>C(7+5=12)</code>.</li>\n<li>Từ <code>C(12)</code>: <code>A(12+8=20)</code>.</li>\n<li>Các đường qua <code>D</code> hay <code>E</code> về <code>A</code> đều \\(\\ge 23\\), nên ngắn nhất là <code>G-F-C-A</code> (20). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn G-B-A hoặc G-E-A:</strong> Không có cạnh trực tiếp nối <code>G-B</code> hay <code>E-A</code>!</li>\n</ul>"
  },
  {
    "id": 317,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm đệ quy theo căn bậc hai.",
    "cheat": "Nhảy từng bước bình phương:<br>\\(f(2) = 3 \\implies f(4) = 3^2 = 9 \\implies f(16) = 9^2 = 81 \\implies f(256) = 81^2 = \\mathbf{6561}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(f(256)\\) if \\(f(2) = 3\\) and</p><p>\\[f(n) = (f(\\sqrt{n}))^2\\]</p><p>for all <span class='kw' data-k='2'>positive integers</span> \\(n\\).</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(f(256)\\) biết \\(f(2) = 3\\) và</p><p>\\[f(n) = (f(\\sqrt{n}))^2\\]</p><p>với mọi <span class='kw' data-k='2'>số nguyên dương</span> \\(n\\).</p>",
    "options": {
      "A": "243",
      "B": "2187",
      "C": "1024",
      "D": "6561"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay ngược từ \\(n = 4, 16, 256\\) vào hệ thức \\(f(n) = (f(\\sqrt{n}))^2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(4) = (f(2))^2 = 3^2 = 9\\).</li>\n<li>\\(f(16) = (f(4))^2 = 9^2 = 81\\).</li>\n<li>\\(f(256) = (f(16))^2 = 81^2 = 6561\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính nhầm \\(3^7 = 2187\\):</strong> Số mũ tăng theo cấp số nhân \\(3^1 \\to 3^2 \\to 3^4 \\to 3^8 = 6561\\).</li>\n</ul>"
  },
  {
    "id": 318,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số hàm số thỏa điều kiện giá trị cho trước.",
    "cheat": "Tập nguồn có <strong>10</strong> phần tử, đã khóa cứng 3 chỗ (<code>f(1), f(10), f(4)</code>), còn <strong>7</strong> phần tử tự do. Mỗi phần tử chọn 1 trong <strong>3</strong> giá trị <code>{0,1,2}</code> \\(\\implies 3^7 = \\mathbf{2187}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>functions</span> \\(f\\) from the set \\(\\{1, 2, 3, \\dots, 10\\}\\) to the set \\(\\{0, 1, 2\\}\\) <span class='kw' data-k='2'>such that</span> \\(f(1) = 1, f(10) = 2, f(4) = 1\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>hàm số</span> \\(f\\) từ tập \\(\\{1, 2, 3, \\dots, 10\\}\\) vào tập \\(\\{0, 1, 2\\}\\) <span class='kw' data-k='2'>sao cho</span> \\(f(1) = 1, f(10) = 2, f(4) = 1\\)?</p>",
    "options": {
      "A": "6561",
      "B": "2187",
      "C": "59049",
      "D": "19683",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số hàm từ tập \\(A\\) (\\(|A| = m\\)) vào tập \\(B\\) (\\(|B| = k\\)) với \\(r\\) phần tử bị cố định giá trị là \\(k^{m - r}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số phần tử tự do còn lại: \\(10 - 3 = 7\\).</li>\n<li>Mỗi phần tử có \\(3\\) lựa chọn ảnh trong \\(\\{0, 1, 2\\}\\).</li>\n<li>Tổng số hàm: \\(3^7 = 2187\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên trừ đủ 3 phần tử cố định:</strong> Bấm \\(3^8 = 6561\\) hoặc \\(3^9 = 19683\\) là dính ngay đáp án nhiễu A, D!</li>\n</ul>"
  },
  {
    "id": 319,
    "code": "[C5-IND-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Tìm bước cơ sở (<em>Basis Step</em>) trong chứng minh quy nạp.",
    "cheat": "Tổng chạy từ <code>i = 0</code> \\(\\implies\\) Bước cơ sở là <code>n = 0</code>!<br>Thay <code>n = 0</code>: Vế trái = \\((-1/2)^0 = 1\\); Vế phải = \\(\\frac{2^1 + (-1)^0}{3 \\cdot 2^0} = \\frac{3}{3} = 1\\) \\(\\implies\\) <strong><code>1 = 1</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(P(n)\\) be the statement that</p><p>\\[\\sum_{i=0}^{n} \\left(-\\frac{1}{2}\\right)^i = \\frac{2^{n+1} + (-1)^n}{3 \\cdot 2^n}\\]</p><p>What is the <span class='kw' data-k='1'>basis step</span> if using <span class='kw' data-k='2'>induction method</span> to prove the above statement?</p>",
    "viQ": "<p>Cho \\(P(n)\\) là mệnh đề</p><p>\\[\\sum_{i=0}^{n} \\left(-\\frac{1}{2}\\right)^i = \\frac{2^{n+1} + (-1)^n}{3 \\cdot 2^n}\\]</p><p><span class='kw' data-k='1'>Bước cơ sở</span> khi dùng <span class='kw' data-k='2'>phương pháp quy nạp</span> để chứng minh mệnh đề trên là gì?</p>",
    "options": {
      "A": "\\(1 = 1\\)",
      "B": "\\(-1/2 = -1/2\\)",
      "C": "\\(1/4 = 1/4\\)",
      "D": "\\(1/2 = 1/2\\)",
      "E": "\\(-1/4 = 1/4\\)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bước cơ sở kiểm tra \\(P(n_0)\\) tại giá trị bắt đầu của tổng (ở đây chỉ số dưới của \\(\\Sigma\\) là \\(i = 0 \\implies n_0 = 0\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 0\\): Vế trái = \\((-1/2)^0 = 1\\).</li>\n<li>Vế phải = \\(\\frac{2^{0+1} + (-1)^0}{3 \\cdot 2^0} = \\frac{2 + 1}{3} = 1\\).</li>\n<li>Đẳng thức bước cơ sở là \\(1 = 1\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang \\(n = 1\\):</strong> Nếu thay \\(n = 1\\) thì vế trái là \\(1 - 1/2 = 1/2\\), dễ chọn nhầm D!</li>\n</ul>"
  },
  {
    "id": 320,
    "code": "[C10-CON-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số thành phần liên thông (<em>Connected Components</em>) trên hình vẽ giao cắt.",
    "cheat": "Chỉ <strong>chấm đỏ</strong> mới là đỉnh — chỗ hai đoạn thẳng cắt nhau KHÔNG có chấm đỏ là đường chéo đi ngang qua nhau (không nối nhau)! Đếm từng cụm chấm đỏ nối với nhau:<br>1) Đường ngang nối 2 đầu trái–phải (1)<br>2) Chữ V ngược thứ nhất và thứ ba chung nhau chấm đỏ ở chân giữa nên nối thành 1 mảnh (1)<br>3) Chữ V ngược thứ hai đứng riêng (1)<br>Tổng = <strong><code>3</code></strong> thành phần liên thông \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>connected components</span> are there in this <span class='kw' data-k='2'>graph</span>?<br>(See picture)</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"280\" height=\"105\" viewBox=\"0 0 280 105\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#312e81\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"16\" y1=\"54\" x2=\"264\" y2=\"54\"/>\n    <polyline points=\"26,86 72,20 120,86\"/>\n    <polyline points=\"72,86 125,22 178,86\"/>\n    <polyline points=\"120,86 178,26 232,86\"/>\n  </g>\n  <g fill=\"#dc2626\">\n    <circle cx=\"16\" cy=\"54\" r=\"3\"/><circle cx=\"264\" cy=\"54\" r=\"3\"/>\n    <circle cx=\"26\" cy=\"86\" r=\"3\"/><circle cx=\"72\" cy=\"20\" r=\"3\"/><circle cx=\"120\" cy=\"86\" r=\"3\"/>\n    <circle cx=\"72\" cy=\"86\" r=\"3\"/><circle cx=\"125\" cy=\"22\" r=\"3\"/>\n    <circle cx=\"178\" cy=\"86\" r=\"3\"/><circle cx=\"178\" cy=\"26\" r=\"3\"/><circle cx=\"232\" cy=\"86\" r=\"3\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị này có bao nhiêu <span class='kw' data-k='1'>thành phần liên thông</span>?</p>",
    "options": {
      "A": "1",
      "B": "0",
      "C": "4",
      "D": "3",
      "E": "2"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hai cạnh cắt nhau tại điểm không phải đỉnh (không có chấm tròn đỉnh) thì <strong>không kết nối</strong> với nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thành phần 1: đoạn thẳng ngang nối 2 đỉnh đầu mút trái–phải.</li>\n<li>Thành phần 2: chữ V ngược thứ nhất và thứ ba chung nhau đỉnh dưới-giữa nên liên thông với nhau.</li>\n<li>Thành phần 3: chữ V ngược thứ hai đứng rời hoàn toàn.</li>\n<li>Tổng cộng có \\(3\\) thành phần liên thông. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng giao điểm là đỉnh:</strong> Nhìn thoáng qua dễ tưởng tất cả dính vào đường ngang rồi chọn 1 (A).</li>\n</ul>"
  },
  {
    "id": 321,
    "code": "[C2-FLR-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Tính giá trị biểu thức kết hợp hàm sàn (<em>Floor</em>) và hàm trần (<em>Ceiling</em>).",
    "cheat": "Tính từ lõi ra ngoài:<br>• \\(\\lfloor 5/2 \\rfloor = 2\\)<br>• \\(\\lfloor \\frac{1}{2} \\cdot 2 \\rfloor = \\lfloor 1 \\rfloor = 1\\)<br>• \\(\\lceil 3/2 + 1 \\rceil = \\lceil 2.5 \\rceil = 3\\)<br>• Cụm sau là dấu trần: \\(\\lceil 3 - 7/8 \\rceil = \\lceil 2.125 \\rceil = 3\\)<br>Tổng = \\(3 + 3 = \\mathbf{6}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p><span class='kw' data-k='1'>Compute</span></p><p>\\[\\left\\lceil \\frac{3}{2} + \\left\\lfloor \\frac{1}{2} \\cdot \\left\\lfloor \\frac{5}{2} \\right\\rfloor \\right\\rfloor \\right\\rceil + \\left\\lceil 3 - \\frac{7}{8} \\right\\rceil\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tính</span></p><p>\\[\\left\\lceil \\frac{3}{2} + \\left\\lfloor \\frac{1}{2} \\cdot \\left\\lfloor \\frac{5}{2} \\right\\rfloor \\right\\rfloor \\right\\rceil + \\left\\lceil 3 - \\frac{7}{8} \\right\\rceil\\]</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "6"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor x \\rfloor\\): số nguyên lớn nhất \\(\\le x\\) (ngoặc móc ở dưới).</li>\n<li>\\(\\lceil x \\rceil\\): số nguyên nhỏ nhất \\(\\ge x\\) (ngoặc móc ở trên).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(\\lfloor 5/2 \\rfloor = \\lfloor 2.5 \\rfloor = 2\\).</li>\n<li>\\(\\lfloor \\frac{1}{2} \\cdot 2 \\rfloor = \\lfloor 1 \\rfloor = 1\\).</li>\n<li>\\(\\lceil \\frac{3}{2} + 1 \\rceil = \\lceil 2.5 \\rceil = 3\\).</li>\n<li>\\(\\lceil 3 - \\frac{7}{8} \\rceil = \\lceil 2.125 \\rceil = 3\\).</li>\n<li>Tổng = \\(3 + 3 = 6\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn nhầm ngoặc trần ở cụm cuối thành ngoặc sàn:</strong> Quan sát kỹ móc ngang nằm ở <em>phía trên</em> (\\(\\lceil \\cdot \\rceil\\)), nên làm tròn lên thành 3 chứ không phải 2!</li>\n</ul>"
  },
  {
    "id": 322,
    "code": "[C11-PRI-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Khái niệm và tính duy nhất của cây khung nhỏ nhất (<em>Minimum Spanning Tree</em>).",
    "cheat": "• <strong>i) ĐÚNG</strong> (định nghĩa chuẩn của MST).<br>• <strong>ii) SAI</strong> (nếu các cạnh có trọng số trùng nhau thì có thể có nhiều MST khác nhau!).<br><strong>Chọn A</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>statements</span> are true?</p><p>i) A <span class='kw' data-k='2'>minimum spanning tree</span> in a connected weighted graph is a spanning tree that has the smallest possible sum of weights of its edges.<br>ii) There is always a <span class='kw' data-k='3'>unique</span> minimum spanning tree in a connected weighted graph</p>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào sau đây đúng?</p><p>i) <span class='kw' data-k='2'>Cây khung nhỏ nhất</span> trong đồ thị liên thông có trọng số là cây khung có tổng trọng số các cạnh nhỏ nhất có thể.<br>ii) Luôn tồn tại <span class='kw' data-k='3'>duy nhất</span> một cây khung nhỏ nhất trong đồ thị liên thông có trọng số</p>",
    "options": {
      "A": "i)",
      "B": "ii)",
      "C": "i) and ii)",
      "D": "None of them"
    },
    "viOptions": {
      "C": "i) và ii)",
      "D": "Không có câu nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>MST chỉ đảm bảo <strong>duy nhất</strong> khi mọi trọng số cạnh đều đôi một khác nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>i) Đúng theo định nghĩa cây khung nhỏ nhất.</li>\n<li>ii) Sai: ví dụ tam giác \\(C_3\\) có 3 cạnh cùng trọng số 1 sẽ có tới 3 MST.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhớ nhầm tính duy nhất của MST:</strong> Luôn kiểm tra điều kiện trọng số các cạnh <em>phân biệt</em> trước khi kết luận duy nhất.</li>\n</ul>"
  },
  {
    "id": 323,
    "code": "[C5-REC-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Xác định số điều kiện ban đầu (<em>Initial Conditions</em>) của hệ thức truy hồi.",
    "cheat": "Chỉ số lùi xa nhất trong \\(f_n = 2f_{n-3} - 5f_{n-4} + 2^n\\) là <code>n - 4</code> \\(\\implies\\) cần đúng <strong><code>4</code></strong> điều kiện ban đầu (\\(f_0, f_1, f_2, f_3\\)) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>recurrence relation</span></p><p>\\[f_n = 2f_{n-3} - 5f_{n-4} + 2^n.\\]</p><p>How many <span class='kw' data-k='2'>initial conditions</span> are needed to determine all further terms?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>hệ thức truy hồi</span></p><p>\\[f_n = 2f_{n-3} - 5f_{n-4} + 2^n.\\]</p><p>Cần bao nhiêu <span class='kw' data-k='2'>điều kiện ban đầu</span> để xác định mọi số hạng tiếp theo?</p>",
    "options": {
      "A": "2",
      "B": "4",
      "C": "None of the other choices is correct",
      "D": "3",
      "E": "1"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bậc của hệ thức truy hồi bằng độ trễ lớn nhất \\(k\\) (chỉ số \\(n - k\\) nhỏ nhất xuất hiện ở vế phải), do đó cần \\(k\\) điều kiện ban đầu.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số hạng trễ nhất là \\(f_{n-4}\\), nên bậc truy hồi là \\(4\\).</li>\n<li>Cần \\(4\\) giá trị khởi tạo (ví dụ \\(f_0, f_1, f_2, f_3\\)) để tính từ \\(f_4\\) trở đi. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm số số hạng ở vế phải:</strong> Thấy chỉ có 2 số hạng truy hồi (\\(f_{n-3}, f_{n-4}\\)) rồi chọn nhầm 2 (A) — phải nhìn vào chỉ số lùi xa nhất là 4!</li>\n</ul>"
  },
  {
    "id": 324,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán sắp xếp nổi bọt (<em>Bubble Sort</em>) qua 2 lượt.",
    "cheat": "Input: <code>3, 2, 4, 7, 1, 6, 5</code><br>• <strong>Lượt 1 (<code>i=1</code>)</strong> đẩy số lớn nhất <code>7</code> về cuối: <code>2, 3, 4, 1, 6, 5, 7</code><br>• <strong>Lượt 2 (<code>i=2</code>)</strong> đẩy số lớn nhì <code>6</code> về áp chót (<code>4</code> đổi với <code>1</code>, rồi <code>6</code> đổi với <code>5</code>): <strong><code>2, 3, 1, 4, 5, 6, 7</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Bubble sort algorithm</span> (See picture)</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure Bubblesort(a₁, a₂, ..., aₙ: integer)\n    for i = 1 to (n-1) do\n        for j = 1 to (n-i) do\n            if aⱼ &gt; aⱼ₊₁ then\n                swap(aⱼ, aⱼ₊₁)</pre>\n<p>If input = <code>3, 2, 4, 7, 1, 6, 5</code>, find the order of the elements in the list after the <span class='kw' data-k='2'>second pass</span> (\\(i = 2\\)).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán Bubble sort</span> (Xem hình). Với đầu vào <code>3, 2, 4, 7, 1, 6, 5</code>, tìm thứ tự các phần tử sau <span class='kw' data-k='2'>lượt lặp thứ hai</span> (\\(i = 2\\)).</p>",
    "options": {
      "A": "2, 3, 1, 4, 5, 6, 7",
      "B": "2, 1, 3, 5, 4, 6, 7",
      "C": "2, 3, 4, 1, 5, 6, 7",
      "D": "2, 1, 4, 5, 3, 6, 7"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi lượt <code>i</code> so sánh từng cặp kề nhau từ trái sang phải, nếu <code>a_j &gt; a_{j+1}</code> thì hoán đổi để đưa phần tử lớn nhất còn lại về cuối đoạn chưa sắp xếp.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ban đầu: <code>3, 2, 4, 7, 1, 6, 5</code>.</li>\n<li>Sau lượt <code>i = 1</code>: <code>2, 3, 4, 1, 6, 5, 7</code>.</li>\n<li>Lượt <code>i = 2</code>: <code>(2,3)</code> giữ, <code>(3,4)</code> giữ, <code>(4,1)</code> đổi thành <code>1,4</code>, <code>(4,6)</code> giữ, <code>(6,5)</code> đổi thành <code>5,6</code> \\(\\implies\\) <code>2, 3, 1, 4, 5, 6, 7</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chạy thiếu cặp (4,1):</strong> Đừng quên <code>4</code> đứng trước <code>1</code> ở lượt 2 phải đổi thành <code>1, 4</code> (nếu quên dễ chọn nhầm C).</li>\n</ul>"
  },
  {
    "id": 325,
    "code": "[C3-ALG-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đếm số phép so sánh (<em>Comparisons</em>) trong thuật toán tìm kiếm tuyến tính (<em>Linear Search</em>).",
    "cheat": "Công thức chuẩn giáo trình Rosen cho Linear Search khi tìm thấy <code>x</code> ở vị trí <code>i</code>: mỗi vòng <code>while</code> kiểm tra <strong>2</strong> phép (<code>i ≤ n</code> và <code>x ≠ aᵢ</code>), cộng thêm <strong>1</strong> phép ở <code>if i ≤ n</code> cuối cùng \\(\\implies 2i + 1 = 2(4) + 1 = \\mathbf{9}\\) phép so sánh \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Linear Search algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure TKTT(a₁, a₂, ..., aₙ: distinct integers, X: integer)\ni:=1\nwhile (i≤n) and (x ≠ aᵢ)\n    i:=i+1\nif i≤n then location:= i\nelse location:=0</pre>\n<p>How many <span class='kw' data-k='2'>comparisons</span> are used to search for the number \\(x = 4\\) in the list <code>1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán tìm kiếm tuyến tính</span>. Có bao nhiêu <span class='kw' data-k='2'>phép so sánh</span> được dùng để tìm số \\(x = 4\\) trong danh sách <code>1, 2, 3, 4, 5, 6, 7, 8, 9, 10</code>?</p>",
    "options": {
      "A": "9",
      "B": "4",
      "C": "22",
      "D": "10",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với <code>while (i ≤ n) and (x ≠ aᵢ)</code> và <code>if i ≤ n</code>, nếu <code>x = a_k</code> thì số phép so sánh luôn bằng \\(2k + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>i = 1, 2, 3</code>: mỗi bước 2 phép so sánh (tổng 6).</li>\n<li><code>i = 4</code>: kiểm tra <code>4 ≤ 10</code> (đúng, 7) và <code>4 ≠ 4</code> (sai, 8) rồi thoát vòng lặp.</li>\n<li>Kiểm tra <code>if 4 ≤ 10</code> (9). Tổng = \\(9\\) phép so sánh. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ đếm số lần so sánh phần tử (chọn 4):</strong> Khi đề cho nguyên đoạn mã giả có <code>i ≤ n</code>, phải đếm cả các phép so sánh chỉ số <code>i ≤ n</code> theo chuẩn Rosen!</li>\n</ul>"
  },
  {
    "id": 326,
    "code": "[C11-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính tổng trọng số cây khung nhỏ nhất (<em>Minimal Spanning Tree</em>).",
    "cheat": "Nhặt cạnh nhỏ nhất không tạo chu trình (6 đỉnh \\(\\implies\\) lấy 5 cạnh):<br>1. <code>AB (2)</code><br>2. <code>DZ (2)</code><br>3. <code>BE (3)</code><br>4. <code>BD (3)</code><br>5. <code>CE (4)</code> (nối nốt đỉnh <code>C</code>; bỏ <code>EZ=3</code> và <code>DE=4</code> vì tạo chu trình)<br>Tổng = \\(2 + 2 + 3 + 3 + 4 = \\mathbf{14}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>total weight</span> of a <span class='kw' data-k='2'>minimal spanning tree</span> of the graph?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"25\"/><line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"125\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"125\"/><line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"30\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"128\"/><line x1=\"75\" y1=\"125\" x2=\"175\" y2=\"128\"/>\n    <line x1=\"175\" y1=\"30\" x2=\"175\" y2=\"128\"/><line x1=\"175\" y1=\"30\" x2=\"225\" y2=\"78\"/>\n    <line x1=\"175\" y1=\"128\" x2=\"225\" y2=\"78\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"75\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"125\" r=\"3.5\"/>\n    <circle cx=\"175\" cy=\"30\" r=\"3.5\"/><circle cx=\"175\" cy=\"128\" r=\"3.5\"/><circle cx=\"225\" cy=\"78\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"11\" y=\"79\">A</text><text x=\"70\" y=\"16\">B</text><text x=\"64\" y=\"136\">C</text>\n    <text x=\"174\" y=\"21\">D</text><text x=\"181\" y=\"138\">E</text><text x=\"232\" y=\"82\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"42\" y=\"45\">2</text><text x=\"40\" y=\"112\">6</text><text x=\"63\" y=\"78\">8</text>\n    <text x=\"122\" y=\"21\">3</text><text x=\"112\" y=\"82\">3</text><text x=\"122\" y=\"139\">4</text>\n    <text x=\"163\" y=\"82\">4</text><text x=\"206\" y=\"48\">2</text><text x=\"206\" y=\"112\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Tổng trọng số</span> của <span class='kw' data-k='2'>cây khung nhỏ nhất</span> của đồ thị là bao nhiêu?</p>",
    "options": {
      "A": "14",
      "B": "None of the other choices is correct",
      "C": "15",
      "D": "12",
      "E": "13"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Kruskal: sắp xếp các cạnh tăng dần theo trọng số rồi chọn 5 cạnh không tạo chu trình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn <code>AB(2)</code>, <code>DZ(2)</code>, <code>BE(3)</code>, <code>BD(3)</code> (tạm được 4 cạnh nối <code>A,B,D,E,Z</code>).</li>\n<li>Cạnh <code>EZ(3)</code> tạo chu trình <code>B-D-Z-E-B</code> nên bỏ.</li>\n<li>Chọn <code>CE(4)</code> để nối nốt đỉnh <code>C</code>.</li>\n<li>Tổng trọng số: \\(2 + 2 + 3 + 3 + 4 = 14\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy nhầm <code>EZ(3)</code> tạo chu trình rồi cộng thiếu:</strong> Luôn kiểm tra đủ 5 cạnh nối hết 6 đỉnh.</li>\n</ul>"
  },
  {
    "id": 327,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra của thuật toán đệ quy.",
    "cheat": "Base case <code>f(1) = 2</code> (không phải 1!), rồi nhân dồn tới 5:<br>\\(f(5) = 2 \\times 2 \\times 3 \\times 4 \\times 5 = 2 \\times 5! = 2 \\times 120 = \\mathbf{240}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>recursive algorithm</span> if input \\(n = 5\\).</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure TT(n: integer);\nIf n=1 then f(1):=2\nelse f(n):=f(n-1)*n;</pre>",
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
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính tuần tự từ điều kiện dừng \\(f(1) = 2\\) lên đến \\(f(5)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1) = 2\\), \\(f(2) = 4\\), \\(f(3) = 12\\), \\(f(4) = 48\\), \\(f(5) = 48 \\times 5 = 240\\).</li>\n<li><strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy mặc định \\(f(1) = 1\\):</strong> Quen tay tính \\(5! = 120\\) là chọn nhầm A ngay, phải nhìn kỹ <code>f(1):=2</code>!</li>\n</ul>"
  },
  {
    "id": 328,
    "code": "[C4-PHI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đếm số nguyên dương nhỏ hơn \\(p\\) nguyên tố cùng nhau với \\(p\\) (Hàm Euler \\(\\phi\\)).",
    "cheat": "<code>13</code> là <strong>số nguyên tố</strong> \\(\\implies \\phi(13) = 13 - 1 = \\mathbf{12}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>positive integers</span> less than \\(13\\) that are <span class='kw' data-k='2'>relatively prime</span> to \\(13\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>số nguyên dương</span> nhỏ hơn \\(13\\) mà <span class='kw' data-k='2'>nguyên tố cùng nhau</span> với \\(13\\)?</p>",
    "options": {
      "A": "12",
      "B": "11",
      "C": "10",
      "D": "13"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mọi số nguyên tố \\(p\\), cả \\(p - 1\\) số nguyên dương \\(1, 2, \\dots, p - 1\\) đều nguyên tố cùng nhau với \\(p\\) (\\(\\phi(p) = p - 1\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vì \\(13\\) là số nguyên tố nên đáp số là \\(13 - 1 = 12\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên số 1:</strong> Số \\(1\\) luôn nguyên tố cùng nhau với mọi số (\\(\\gcd(1, 13) = 1\\)), đừng trừ đi số 1!</li>\n</ul>"
  },
  {
    "id": 329,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện tồn tại đường đi Euler trên đồ thị bánh xe \\(W_n\\).",
    "cheat": "Đồ thị bánh xe \\(W_n\\) (\\(n \\ge 3\\)) có tất cả <strong>\\(n\\) đỉnh vành ngoài đều bậc 3 (bậc lẻ)</strong>! Vì luôn có ít nhất 3 đỉnh bậc lẻ (không thể có đúng 2 đỉnh bậc lẻ) nên \\(W_n\\) <strong>không bao giờ</strong> có đường đi Euler \\(\\implies\\) <strong><code>No values of n</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>For which values of \\(n\\) does the graph <span class='kw' data-k='1'>\\(W_n\\)</span> have <span class='kw' data-k='2'>Euler paths</span> but <span class='kw' data-k='3'>no Euler circuits</span>?</p>",
    "viQ": "<p>Với giá trị nào của \\(n\\) thì đồ thị <span class='kw' data-k='1'>\\(W_n\\)</span> có <span class='kw' data-k='2'>đường đi Euler</span> nhưng <span class='kw' data-k='3'>không có chu trình Euler</span>?</p>",
    "options": {
      "A": "\\(n\\) is odd",
      "B": "None of the other choices is correct",
      "C": "\\(n\\) is even",
      "D": "\\(n > 2\\)",
      "E": "No values of \\(n\\)"
    },
    "viOptions": {
      "A": "\\(n\\) lẻ",
      "B": "Không có lựa chọn nào đúng",
      "C": "\\(n\\) chẵn",
      "E": "Không có giá trị \\(n\\) nào"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có đường đi Euler (nhưng không có chu trình Euler) khi và chỉ khi có <strong>đúng 2 đỉnh bậc lẻ</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trong đồ thị bánh xe \\(W_n\\) (định nghĩa chuẩn với \\(n \\ge 3\\)), \\(n\\) đỉnh vành ngoài đều có bậc \\(3\\) (lẻ).</li>\n<li>Do đó số đỉnh bậc lẻ luôn \\(\\ge 3\\), không bao giờ bằng \\(2\\).</li>\n<li>Vậy không có giá trị \\(n\\) nào thỏa mãn. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với đồ thị đầy đủ \\(K_n\\) hoặc \\(Q_n\\):</strong> \\(W_n\\) luôn có vành ngoài bậc 3 nên luôn nhiều hơn 2 đỉnh bậc lẻ.</li>\n</ul>"
  },
  {
    "id": 330,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm đệ quy chia 4.",
    "cheat": "\\(f(1) = 2 \\implies f(4) = (f(1))^2 = 2^2 = 4 \\implies f(16) = (f(4))^2 = 4^2 = \\mathbf{16}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(f(16)\\) <span class='kw' data-k='2'>given that</span></p><p>\\[f(1) = 2 \\text{ and } f(n) = \\left(f\\left(\\frac{n}{4}\\right)\\right)^2\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(f(16)\\) <span class='kw' data-k='2'>biết rằng</span></p><p>\\[f(1) = 2 \\text{ và } f(n) = \\left(f\\left(\\frac{n}{4}\\right)\\right)^2\\]</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "2",
      "C": "16",
      "D": "4",
      "E": "8"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 4\\) và \\(n = 16\\) vào công thức đệ quy.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(4) = (f(1))^2 = 2^2 = 4\\).</li>\n<li>\\(f(16) = (f(4))^2 = 4^2 = 16\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng sớm ở \\(f(4) = 4\\):</strong> Chú ý đề hỏi \\(f(16)\\), phải bình phương thêm một lần nữa!</li>\n</ul>"
  },
  {
    "id": 331,
    "code": "[C2-SET-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính chất tích Descartes (<em>Cartesian Product</em>) của hai tập hợp.",
    "cheat": "• <strong>(i) SAI:</strong> \\((a, b) \\ne (b, a)\\) nên \\(A \\times B \\ne B \\times A\\) nói chung.<br>• <strong>(ii) ĐÚNG:</strong> Lực lượng bằng nhau: \\(|A \\times B| = |A|\\cdot|B| = |B|\\cdot|A| = |B \\times A|\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(A, B\\) be sets. Choose <span class='kw' data-k='1'>correct statements</span>.</p><p>(i) <span class='kw' data-k='2'>\\(A \\times B = B \\times A\\)</span><br>(ii) \\(|A \\times B| = |B \\times A|\\)</p>",
    "viQ": "<p>Cho \\(A, B\\) là hai tập hợp. Chọn <span class='kw' data-k='1'>các phát biểu đúng</span>.</p><p>(i) <span class='kw' data-k='2'>\\(A \\times B = B \\times A\\)</span><br>(ii) \\(|A \\times B| = |B \\times A|\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "C": "(i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tích Descartes \\(A \\times B\\) gồm các cặp có thứ tự \\((a, b)\\) nên không giao hoán (trừ khi \\(A = B\\) hoặc có tập rỗng), nhưng số phần tử luôn bằng \\(|A| \\cdot |B|\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai vì thứ tự phần tử trong cặp có thứ tự rất quan trọng.</li>\n<li>(ii) Đúng vì \\(|A \\times B| = |A|\\cdot|B| = |B|\\cdot|A| = |B \\times A|\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm phép nhân tập hợp với phép hợp/giao:</strong> Hợp/giao có tính giao hoán, nhưng tích Descartes thì không!</li>\n</ul>"
  },
  {
    "id": 332,
    "code": "[C6-CNT-02]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số hàm số thỏa điều kiện \\(f(1) \\ne f(2)\\).",
    "cheat": "Tập \\(A\\) có <strong>5</strong> phần tử:<br>• Chọn \\(f(1)\\): <strong>5</strong> cách<br>• Chọn \\(f(2) \\ne f(1)\\): <strong>4</strong> cách<br>• Chọn \\(f(3), f(4), f(5)\\): mỗi chỗ <strong>5</strong> cách<br>Tổng = \\(5 \\times 4 \\times 5^3 = 20 \\times 125 = \\mathbf{2500}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(A = \\{1, 2, 3, 4, 5\\}\\). How many <span class='kw' data-k='1'>functions</span> from \\(A\\) to \\(A\\) are there <span class='kw' data-k='2'>such that</span> \\(f(1)\\) is different from \\(f(2)\\)?</p>",
    "viQ": "<p>Cho \\(A = \\{1, 2, 3, 4, 5\\}\\). Có bao nhiêu <span class='kw' data-k='1'>hàm số</span> từ \\(A\\) vào \\(A\\) <span class='kw' data-k='2'>sao cho</span> \\(f(1)\\) khác \\(f(2)\\)?</p>",
    "options": {
      "A": "3125",
      "B": "625",
      "C": "2500",
      "D": "120",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng quy tắc nhân cho ảnh của từng phần tử trong tập nguồn \\(A\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1)\\) có \\(5\\) cách chọn.</li>\n<li>\\(f(2) \\ne f(1)\\) nên có \\(4\\) cách chọn.</li>\n<li>\\(f(3), f(4), f(5)\\) không bị ràng buộc nên mỗi giá trị có \\(5\\) cách chọn.</li>\n<li>Tổng số hàm: \\(5 \\times 4 \\times 5 \\times 5 \\times 5 = 2500\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy \\(5^5 = 3125\\) hoặc \\(5! = 120\\):</strong> Đề chỉ yêu cầu \\(f(1) \\ne f(2)\\), không yêu cầu đơn ánh toàn bộ!</li>\n</ul>"
  },
  {
    "id": 333,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số Fibonacci bằng thuật toán đệ quy.",
    "cheat": "Dãy Fibonacci từ \\(f(1) = 1, f(2) = 1\\): <code>1, 1, 2, 3, 5, 8, <strong>13</strong></code> \\(\\implies f(7) = \\mathbf{13}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>recursive algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure function (n: positive integer)\nif (n=1) then\n    function(n):= 1\nelse if (n = 2) then\n    function(n):= 1\nelse function(n):= function(n-1) + function(n-2)</pre>\n<p>Find the <span class='kw' data-k='2'>value</span> of <code>function(n)</code> when \\(n = 7\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán đệ quy</span> (dãy Fibonacci). Tìm <span class='kw' data-k='2'>giá trị</span> của <code>function(n)</code> khi \\(n = 7\\).</p>",
    "options": {
      "A": "5",
      "B": "3",
      "C": "13",
      "D": "1"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán tính số hạng thứ \\(n\\) của dãy Fibonacci với \\(F_1 = 1, F_2 = 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(F_1 = 1,\\; F_2 = 1,\\; F_3 = 2,\\; F_4 = 3,\\; F_5 = 5,\\; F_6 = 8,\\; F_7 = 13\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý chỉ số bắt đầu:</strong> Ở đây \\(F_1 = 1, F_2 = 1\\) (không có \\(F_0\\)), nên đếm đúng tới số thứ 7 là \\(13\\).</li>\n</ul>"
  },
  {
    "id": 334,
    "code": "[C11-COD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Mã hóa Huffman và tính số bit trung bình trên mỗi ký tự.",
    "cheat": "<strong>Mẹo không cần vẽ cây:</strong> Đếm tần suất chữ <code>\"geology\"</code> (7 chữ): <code>1, 1, 1, 2, 2</code>.<br>• Gom 2 số bé nhất cộng dần rồi nhét vô lại: <code>1+1=<strong>2</strong></code> → <code>1+2=<strong>3</strong></code> → <code>2+2=<strong>4</strong></code> → <code>3+4=<strong>7</strong></code>.<br>• Cộng sạch kết quả vừa gom rồi chia tổng số chữ (7): <code>(2 + 3 + 4 + 7) ÷ 7 = 16 ÷ 7 ≈ <strong>2.29</strong></code> ⇒ <strong>Chọn A</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Huffman coding</span> to encode the message <code>\"geology\"</code>. What is the <span class='kw' data-k='2'>average number of bits</span> required to encode a character?</p><p>Round your answer to 2 decimal places.</p>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>mã hóa Huffman</span> để mã hóa thông điệp <code>\"geology\"</code>. <span class='kw' data-k='2'>Số bit trung bình</span> cần dùng cho mỗi ký tự là bao nhiêu? (Làm tròn 2 chữ số thập phân)</p>",
    "options": {
      "A": "2.29",
      "B": "2.36",
      "C": "3.20",
      "D": "3.27"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong cây Huffman, tổng độ dài mã hóa bằng tổng trọng số (tần suất \\(\\times\\) độ sâu) của các lá, chia cho tổng số ký tự \\(N\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bảng tần suất (\\(N = 7\\)): <code>g:2, o:2, e:1, l:1, y:1</code>.</li>\n<li>Gộp cây Huffman: <code>e(1)+l(1)→2</code>; <code>y(1)+g(2)→3</code>; <code>o(2)+el(2)→4</code>; <code>yg(3)+oel(4)→7</code>.</li>\n<li>Độ dài: <code>g(2), o(2), y(2), e(3), l(3)</code> \\(\\implies\\) Tổng bit = \\(2\\cdot 2 + 2\\cdot 2 + 1\\cdot 2 + 1\\cdot 3 + 1\\cdot 3 = 16\\).</li>\n<li>Trung bình = \\(16 / 7 \\approx 2.2857 \\approx 2.29\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chia cho 5 ký tự phân biệt thay vì 7:</strong> Đề hỏi trung bình trên mỗi ký tự của thông điệp (gồm 7 ký tự, có trọng số tần suất)!</li>\n</ul>"
  },
  {
    "id": 335,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính độ dài đường đi ngắn nhất từ \\(A\\) đến \\(Z\\).",
    "cheat": "Đi từ <code>A → B (2) → D (2+4=6) → Z (6+3=<strong>9</strong>)</code>! Kiểm tra nhánh khác: <code>A-B-E-Z = 2+3+5 = 10</code>; <code>A-C-E-Z = 13</code> \\(\\implies\\) ngắn nhất = <strong><code>9</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>length</span> of the <span class='kw' data-k='2'>shortest path</span> from <code>A</code> to <code>Z</code>.</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"25\"/><line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"125\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"125\"/><line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"30\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"128\"/><line x1=\"75\" y1=\"125\" x2=\"175\" y2=\"128\"/>\n    <line x1=\"175\" y1=\"30\" x2=\"175\" y2=\"128\"/><line x1=\"175\" y1=\"30\" x2=\"225\" y2=\"78\"/>\n    <line x1=\"175\" y1=\"128\" x2=\"225\" y2=\"78\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"75\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"125\" r=\"3.5\"/>\n    <circle cx=\"175\" cy=\"30\" r=\"3.5\"/><circle cx=\"175\" cy=\"128\" r=\"3.5\"/><circle cx=\"225\" cy=\"78\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"11\" y=\"79\">A</text><text x=\"70\" y=\"16\">B</text><text x=\"64\" y=\"136\">C</text>\n    <text x=\"174\" y=\"21\">D</text><text x=\"181\" y=\"138\">E</text><text x=\"232\" y=\"82\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"42\" y=\"45\">2</text><text x=\"40\" y=\"112\">3</text><text x=\"63\" y=\"78\">3</text>\n    <text x=\"122\" y=\"21\">4</text><text x=\"112\" y=\"82\">3</text><text x=\"122\" y=\"139\">5</text>\n    <text x=\"163\" y=\"82\">2</text><text x=\"206\" y=\"48\">3</text><text x=\"206\" y=\"112\">5</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>độ dài</span> của <span class='kw' data-k='2'>đường đi ngắn nhất</span> từ <code>A</code> đến <code>Z</code>.</p>",
    "options": {
      "A": "12",
      "B": "10",
      "C": "9",
      "D": "11",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng thuật toán Dijkstra tìm nhãn khoảng cách nhỏ nhất tại đỉnh đích <code>Z</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>A(0)</code> \\(\\to\\) <code>B(2)</code>, <code>C(3)</code>.</li>\n<li>Từ <code>B(2)</code>: <code>E(2+3=5)</code>, <code>D(2+4=6)</code>.</li>\n<li>Từ <code>E(5)</code>: <code>Z(5+5=10)</code>, <code>D</code> vẫn giữ <code>6</code> (vì <code>5+2=7 &gt; 6</code>).</li>\n<li>Từ <code>D(6)</code>: <code>Z(6+3=9)</code>.</li>\n<li>Độ dài ngắn nhất là \\(9\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đi đường <code>A-B-E-Z = 10</code>:</strong> Quên cập nhật nhánh trên <code>A-B-D-Z = 9</code> ngắn hơn.</li>\n</ul>"
  },
  {
    "id": 336,
    "code": "[C10-DIJ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Thứ tự 4 đỉnh đầu tiên được chọn trong thuật toán Dijkstra.",
    "cheat": "Dijkstra từ <code>A</code>:<br>1. Chọn <strong><code>A(0)</code></strong> \\(\\to\\) cập nhật <code>B(2), C(7)</code>.<br>2. Chọn <strong><code>B(2)</code></strong> \\(\\to\\) cập nhật <code>E(5), D(6), C(7)</code>.<br>3. Chọn <strong><code>E(5)</code></strong> (vì 5 &lt; 6 &lt; 7) \\(\\to\\) cập nhật <code>Z(8)</code>.<br>4. Chọn <strong><code>D(6)</code></strong> (vì 6 &lt; 7 &lt; 8).<br>4 đỉnh đầu tiên: <strong><code>A-B-E-D</code></strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Use <span class='kw' data-k='1'>Dijkstra's algorithm</span> to find the shortest path from <code>A</code> to <code>Z</code>. What are the <span class='kw' data-k='2'>first 4 vertices chosen</span>?<br>(See picture)</p>\n<p>Đồ thị vô hướng gồm 6 đỉnh A, B, C, D, E, Z với các cạnh có trọng số:</p>\n<table class=\"tt-table\" style=\"margin:8px 0;\"><thead><tr><th>Cạnh</th><th>Trọng số</th></tr></thead><tbody>\n<tr><td>AB</td><td>2</td></tr><tr><td>AC</td><td>7</td></tr><tr><td>BC</td><td>5</td></tr>\n<tr><td>BD</td><td>4</td></tr><tr><td>BE</td><td>3</td></tr><tr><td>CE</td><td>3</td></tr>\n<tr><td>DE</td><td>2</td></tr><tr><td>DZ</td><td>2</td></tr><tr><td>EZ</td><td>3</td></tr>\n</tbody></table>\n<div class=\"svg-wrap\" style=\"margin:10px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"25\"/><line x1=\"25\" y1=\"75\" x2=\"75\" y2=\"125\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"75\" y2=\"125\"/><line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"30\"/>\n    <line x1=\"75\" y1=\"25\" x2=\"175\" y2=\"128\"/><line x1=\"75\" y1=\"125\" x2=\"175\" y2=\"128\"/>\n    <line x1=\"175\" y1=\"30\" x2=\"175\" y2=\"128\"/><line x1=\"175\" y1=\"30\" x2=\"225\" y2=\"78\"/>\n    <line x1=\"175\" y1=\"128\" x2=\"225\" y2=\"78\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"75\" r=\"3.5\"/><circle cx=\"75\" cy=\"25\" r=\"3.5\"/><circle cx=\"75\" cy=\"125\" r=\"3.5\"/>\n    <circle cx=\"175\" cy=\"30\" r=\"3.5\"/><circle cx=\"175\" cy=\"128\" r=\"3.5\"/><circle cx=\"225\" cy=\"78\" r=\"3.5\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"11\" y=\"79\">A</text><text x=\"70\" y=\"16\">B</text><text x=\"64\" y=\"136\">C</text>\n    <text x=\"174\" y=\"21\">D</text><text x=\"181\" y=\"138\">E</text><text x=\"232\" y=\"82\">Z</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" fill=\"#0f172a\">\n    <text x=\"42\" y=\"45\">2</text><text x=\"40\" y=\"112\">7</text><text x=\"63\" y=\"78\">5</text>\n    <text x=\"122\" y=\"21\">4</text><text x=\"112\" y=\"82\">3</text><text x=\"122\" y=\"139\">3</text>\n    <text x=\"163\" y=\"82\">2</text><text x=\"206\" y=\"48\">2</text><text x=\"206\" y=\"112\">3</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Dùng <span class='kw' data-k='1'>thuật toán Dijkstra</span> tìm đường đi ngắn nhất từ <code>A</code> đến <code>Z</code>. <span class='kw' data-k='2'>4 đỉnh đầu tiên được chọn</span> là gì?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "A-B-D-Z",
      "C": "A-B-C-D",
      "D": "A-B-E-Z",
      "E": "A-B-E-D"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ở mỗi bước, thuật toán Dijkstra chọn đỉnh chưa chốt có nhãn khoảng cách tạm thời nhỏ nhất.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bước 1: Chọn <code>A(0)</code>; cập nhật <code>B(2), C(7)</code>.</li>\n<li>Bước 2: Chọn <code>B(2)</code>; cập nhật <code>E(5), D(6)</code>.</li>\n<li>Bước 3: Chọn <code>E(5)</code> (nhỏ nhất trong <code>{E(5), D(6), C(7)}</code>); cập nhật <code>Z(8)</code>.</li>\n<li>Bước 4: Chọn <code>D(6)</code> (nhỏ nhất trong <code>{D(6), C(7), Z(8)}</code>).</li>\n<li>Thứ tự 4 đỉnh đầu tiên: <code>A-B-E-D</code>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang đường đi ngắn nhất cuối cùng (<code>A-B-D-Z</code>):</strong> Đề hỏi <em>4 đỉnh đầu tiên được thuật toán duyệt/chọn</em> theo thứ tự nhãn nhỏ nhất, nên <code>E(5)</code> được chốt trước <code>D(6)</code>!</li>\n</ul>"
  },
  {
    "id": 337,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính số cách giải câu đố bằng hệ thức truy hồi.",
    "cheat": "Thế dần lên 6:<br>• \\(f_4 = f_2 + 4f_1 = 2 + 4(1) = 6\\)<br>• \\(f_5 = f_3 + 5f_2 = 3 + 5(2) = 13\\)<br>• \\(f_6 = f_4 + 6f_3 = 6 + 6(3) = \\mathbf{24}\\) \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Suppose that the number of ways to solve an \\(n\\)-piece puzzle satisfies the <span class='kw' data-k='1'>recurrence relation</span></p><p>\\[f_n = f_{n-2} + n f_{n-3}\\]</p><p>with the <span class='kw' data-k='2'>initial conditions</span> \\(f_1 = 1, f_2 = 2, f_3 = 3\\). How many ways are there to solve a 6-piece puzzle of this kind?</p>",
    "viQ": "<p>Giả sử số cách giải câu đố \\(n\\) mảnh thỏa mãn <span class='kw' data-k='1'>hệ thức truy hồi</span> \\(f_n = f_{n-2} + n f_{n-3}\\) với <span class='kw' data-k='2'>điều kiện ban đầu</span> \\(f_1 = 1, f_2 = 2, f_3 = 3\\). Có bao nhiêu cách giải câu đố 6 mảnh?</p>",
    "options": {
      "A": "15",
      "B": "18",
      "C": "21",
      "D": "24",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 4, 5, 6\\) vào hệ thức truy hồi \\(f_n = f_{n-2} + n f_{n-3}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f_4 = f_2 + 4f_1 = 2 + 4\\cdot 1 = 6\\).</li>\n<li>\\(f_5 = f_3 + 5f_2 = 3 + 5\\cdot 2 = 13\\).</li>\n<li>\\(f_6 = f_4 + 6f_3 = 6 + 6\\cdot 3 = 24\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân hệ số \\(n\\):</strong> Chú ý hạng tử thứ hai là \\(n \\cdot f_{n-3}\\) chứ không phải \\(f_{n-3}\\).</li>\n</ul>"
  },
  {
    "id": 338,
    "code": "[C6-CNT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số tập con có phần tử lớn nhất cho trước.",
    "cheat": "<code>5</code> là lớn nhất \\(\\implies\\) <strong>bắt buộc có <code>5</code></strong>, <strong>cấm có <code>6</code></strong>, còn 4 phần tử <code>{1, 2, 3, 4}</code> tùy chọn (có/không) \\(\\implies 2^4 = \\mathbf{16}\\) tập con \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>subsets</span> of \\(\\{1, 2, 3, 4, 5, 6\\}\\) are there that have \\(5\\) as the <span class='kw' data-k='2'>largest</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>tập con</span> của \\(\\{1, 2, 3, 4, 5, 6\\}\\) nhận \\(5\\) là phần tử <span class='kw' data-k='2'>lớn nhất</span>?</p>",
    "options": {
      "A": "16",
      "B": "32",
      "C": "8",
      "D": "24"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số tập con của tập gồm \\(k\\) phần tử là \\(2^k\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Mỗi tập con thỏa đề có dạng \\(S \\cup \\{5\\}\\) với \\(S \\subseteq \\{1, 2, 3, 4\\}\\).</li>\n<li>Số cách chọn \\(S\\) là \\(2^4 = 16\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính \\(2^5 = 32\\):</strong> Nếu lấy \\(2^5\\) là đã cho phép cả phần tử 5 tùy chọn (không bắt buộc có 5)!</li>\n</ul>"
  },
  {
    "id": 339,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra của hàm đệ quy tính lũy thừa \\(a^n\\).",
    "cheat": "<code>T(a, n)</code> nhân <code>a</code> đúng <code>n</code> lần (với <code>T(a,0)=1</code>) \\(\\implies T(2, 3) = 2^3 = \\mathbf{8}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>recursive algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure T(a: real number, n: nonegative integer)\nif n = 0 then\n    return 1\nelse\n    return a*T(a, n-1)</pre>\n<p>Find <span class='kw' data-k='2'>output</span> if \\(a = 2, n = 3\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán đệ quy</span> tính \\(a^n\\). Tìm <span class='kw' data-k='2'>đầu ra</span> khi \\(a = 2, n = 3\\).</p>",
    "options": {
      "A": "9",
      "B": "5",
      "C": "8",
      "D": "6",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm đệ quy \\(T(a, n) = a \\cdot T(a, n-1)\\) với \\(T(a, 0) = 1\\) chính là phép tính lũy thừa \\(a^n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(T(2, 0) = 1 \\to T(2, 1) = 2 \\to T(2, 2) = 4 \\to T(2, 3) = 8\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm phép nhân \\(a \\times n = 6\\):</strong> Mỗi bước nhân với <code>a</code> chứ không phải cộng <code>a</code>.</li>\n</ul>"
  },
  {
    "id": 340,
    "code": "[C2-SET-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính lực lượng (<em>Cardinality</em>) của tập hợp số nguyên.",
    "cheat": "\\(x \\in \\mathbb{Z}\\) và \\(x^2 < 25 \\iff -4 \\le x \\le 4\\): <code>{-4, -3, -2, -1, 0, 1, 2, 3, 4}</code> \\(\\implies\\) có <strong><code>9</code></strong> phần tử \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>cardinality</span> of the <span class='kw' data-k='2'>set</span></p><p>\\[P = \\{x \\mid x \\in \\mathbb{Z}, x^2 < 25\\}\\]</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>lực lượng</span> (số phần tử) của <span class='kw' data-k='2'>tập hợp</span></p><p>\\[P = \\{x \\mid x \\in \\mathbb{Z}, x^2 < 25\\}\\]</p>",
    "options": {
      "A": "10",
      "B": "None of the other choices is correct",
      "C": "5",
      "D": "9",
      "E": "11"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(x^2 < 25 \\iff |x| < 5\\). Với \\(x \\in \\mathbb{Z}\\), cần đếm cả số nguyên âm, số 0 và số nguyên dương.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các phần tử của \\(P\\) là \\(\\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}\\).</li>\n<li>Số phần tử: \\(4 - (-4) + 1 = 9\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy cả \\(\\pm 5\\) (ra 11):</strong> Bất đẳng thức ngặt \\(x^2 < 25\\) không lấy dấu bằng!</li>\n</ul>"
  },
  {
    "id": 341,
    "code": "[C4-PHI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính hàm Euler \\(\\phi(15)\\) — số nguyên dương nhỏ hơn 15 nguyên tố cùng nhau với 15.",
    "cheat": "\\(15 = 3 \\times 5 \\implies \\phi(15) = 15\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{5}\\right) = (3-1)(5-1) = 2 \\times 4 = \\mathbf{8}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Two positive integers \\(a\\) and \\(b\\) are <span class='kw' data-k='1'>relatively prime</span> if \\(\\gcd(a, b) = 1\\). How many <span class='kw' data-k='2'>positive integers</span> that are less than \\(15\\) and relatively prime to \\(15\\)?</p>",
    "viQ": "<p>Hai số nguyên dương \\(a\\) và \\(b\\) là <span class='kw' data-k='1'>nguyên tố cùng nhau</span> nếu \\(\\gcd(a, b) = 1\\). Có bao nhiêu <span class='kw' data-k='2'>số nguyên dương</span> nhỏ hơn \\(15\\) và nguyên tố cùng nhau với \\(15\\)?</p>",
    "options": {
      "A": "8",
      "B": "6",
      "C": "10",
      "D": "9"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(n = p_1^{k_1} p_2^{k_2} \\dots\\) thì \\(\\phi(n) = n \\prod (1 - 1/p_i)\\). Với \\(n = p \\cdot q\\) (hai số nguyên tố khác nhau), \\(\\phi(pq) = (p - 1)(q - 1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(15 = 3 \\times 5 \\implies \\phi(15) = (3 - 1)(5 - 1) = 8\\) (gồm \\(1, 2, 4, 7, 8, 11, 13, 14\\)). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy bỏ sót số 1:</strong> \\(\\gcd(1, 15) = 1\\) nên số 1 luôn được tính!</li>\n</ul>"
  },
  {
    "id": 342,
    "code": "[C2-FUN-01]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra quy tắc nào xác định một hàm số hợp lệ từ \\(\\mathbb{Z}\\) vào \\(\\mathbb{R}\\).",
    "cheat": "Thử ngay điểm chết <code>n = 0</code> (và <code>n = ±1</code>):<br>• <code>g(0)</code> dính căn âm \\(\\sqrt{-1}\\) (Loại)<br>• <code>h(0) = 1 / ⌊1/3⌋ = 1/0</code> chia cho 0 (Loại)<br>• <code>f(n) = 1 / √(n² + 1)</code> luôn có mẫu \\(\\ge 1 > 0\\) với mọi \\(n \\in \\mathbb{Z}\\)! Chỉ có <strong><code>f</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Which of the following <span class='kw' data-k='1'>rules</span> defines a <span class='kw' data-k='2'>function</span> from the set of integers to the set of real numbers?</p><p>\\[f(n) = \\frac{1}{\\sqrt{n^2 + 1}}\\]</p><p>\\[g(n) = \\frac{1}{\\sqrt{n^2 - 1}}\\]</p><p>\\[h(n) = \\frac{1}{\\lfloor n + (1/3) \\rfloor}\\]</p>",
    "viQ": "<p><span class='kw' data-k='1'>Quy tắc</span> nào sau đây xác định một <span class='kw' data-k='2'>hàm số</span> từ tập số nguyên vào tập số thực?</p>",
    "options": {
      "A": "g",
      "B": "f",
      "C": "None of the other choices is correct",
      "D": "f, g and h",
      "E": "h"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng",
      "D": "f, g và h"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một quy tắc là hàm số từ \\(\\mathbb{Z}\\) vào \\(\\mathbb{R}\\) khi và chỉ khi nó <strong>xác định</strong> (không chia cho 0, không căn âm) và cho duy nhất một giá trị thực tại <strong>mọi</strong> \\(n \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(n)\\): \\(n^2 + 1 \\ge 1 > 0\\) với mọi \\(n \\in \\mathbb{Z}\\), nên \\(f(n) \\in \\mathbb{R}\\) luôn xác định.</li>\n<li>\\(g(n)\\): không xác định tại \\(n = 0, \\pm 1\\).</li>\n<li>\\(h(n)\\): tại \\(n = 0\\), \\(\\lfloor 0 + 1/3 \\rfloor = 0 \\implies\\) mẫu bằng 0 (không xác định).</li>\n<li>Vậy chỉ có <code>f</code> là hàm số. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không thử \\(n = 0\\) ở hàm \\(h(n)\\):</strong> Dễ tưởng \\(n + 1/3\\) không bao giờ nguyên nên khác 0, nhưng vì có dấu sàn \\(\\lfloor \\cdot \\rfloor\\) nên tại \\(n = 0\\) giá trị sàn rơi đúng về 0!</li>\n</ul>"
  },
  {
    "id": 343,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề lượng từ SAI trên tập số thực \\(\\mathbb{R}\\).",
    "cheat": "Soi từng câu trên \\(\\mathbb{R}\\):<br>• (i) \\(\\exists x(x^3=-1)\\) lấy \\(x=-1\\) (Đúng)<br>• (ii) \\(\\exists x(x^4 \\le x^2)\\) lấy \\(x=0\\) (Đúng)<br>• (iii) \\(\\forall x((-x)^2 = x^2)\\) (Đúng)<br>• <strong>(iv)</strong> \\(\\forall x(2x > x)\\) lấy <code>x = 0</code> (\\(0 > 0\\) sai!) hoặc <code>x = -1</code> (\\(-2 > -1\\) sai!) \\(\\implies\\) <strong>SAI</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>propositions</span> are <span class='kw' data-k='2'>FALSE</span> on the set of real numbers?</p><p>(i) \\(\\exists x(x^3 = -1)\\)<br>(ii) \\(\\exists x(x^4 \\le x^2)\\)<br>(iii) \\(\\forall x((-x)^2 = x^2)\\)<br>(iv) \\(\\forall x(2x > x)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Mệnh đề</span> nào <span class='kw' data-k='2'>SAI</span> trên tập số thực?</p>",
    "options": {
      "A": "(i)",
      "B": "(iii)",
      "C": "None of the other choices is correct",
      "D": "(ii)",
      "E": "(iv)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Để bác bỏ mệnh đề \\(\\forall x P(x)\\), chỉ cần chỉ ra 1 phản ví dụ làm \\(P(x)\\) sai.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Đúng với \\(x = -1\\).</li>\n<li>(ii) Đúng với \\(x = 0\\) (hoặc \\(x = 1\\)).</li>\n<li>(iii) Đúng với mọi \\(x \\in \\mathbb{R}\\).</li>\n<li>(iv) Sai với \\(x = 0\\) (vì \\(2\\cdot 0 = 0 \\not> 0\\)) hoặc mọi \\(x \\le 0\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên số âm và số 0:</strong> \\(2x > x\\) chỉ đúng khi \\(x > 0\\), không đúng với mọi \\(x \\in \\mathbb{R}\\).</li>\n</ul>"
  },
  {
    "id": 344,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính phép chia lấy dư (\\(\\bmod\\)) với số nguyên dương và số nguyên âm.",
    "cheat": "• \\(132 = 3 \\times 37 + 21 \\implies a = 21\\).<br>• \\(-132 = -4 \\times 37 + 16 \\implies b = 16\\) (hoặc nhớ mẹo: với \\(a \\ne 0\\), \\(b = 37 - a = 37 - 21 = 16\\)!).<br>\\(\\implies a - b = 21 - 16 = \\mathbf{5}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let <span class='kw' data-k='1'>\\(a = 132 \\bmod 37\\)</span> and <span class='kw' data-k='2'>\\(b = -132 \\bmod 37\\)</span>. Find \\(a - b\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(a = 132 \\bmod 37\\)</span> và <span class='kw' data-k='2'>\\(b = -132 \\bmod 37\\)</span>. Tìm \\(a - b\\).</p>",
    "options": {
      "A": "5",
      "B": "-3",
      "C": "7",
      "D": "12",
      "E": "1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Số dư \\(r = x \\bmod m\\) theo chuẩn toán học luôn thỏa \\(0 \\le r < m\\).</li>\n<li>Nếu \\(x \\bmod m = r \\ne 0\\) thì \\((-x) \\bmod m = m - r\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(132 = 3 \\times 37 + 21 \\implies a = 21\\).</li>\n<li>\\(-132 = -4 \\times 37 + 16 \\implies b = 16\\).</li>\n<li>\\(a - b = 21 - 16 = 5\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy số dư âm \\(b = -21\\):</strong> Trong MAD101, kết quả phép \\(\\bmod\\) luôn không âm nằm trong \\([0, m - 1]\\).</li>\n</ul>"
  },
  {
    "id": 345,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đánh giá độ phức tạp thời gian (<em>Time Complexity</em>) của vòng lặp nhân.",
    "cheat": "Biến lặp <code>i</code> bắt đầu từ <code>1</code>, mỗi bước nhân lên <code>k</code> lần (<code>i := i * k</code>) cho đến khi vượt <code>n</code> \\(\\implies k^t \\approx n \\implies t \\approx \\log_k n\\) \\(\\implies\\) <strong><code>O(log_k n)</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What will be the <span class='kw' data-k='1'>time complexity</span> for the following <span class='kw' data-k='2'>algorithm</span>?</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure MUL(n,k: integers)\ni:=1\nwhile (i ≤ n)\n    i := i*k\nreturn 1</pre>\n<p>(i) \\(O(n)\\)<br>(ii) \\(O(k)\\)<br>(iii) \\(O(\\log_n k)\\)<br>(iv) \\(O(\\log_k n)\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Độ phức tạp thời gian</span> của <span class='kw' data-k='2'>thuật toán</span> sau là gì?</p>",
    "options": {
      "A": "(ii)",
      "B": "(iv)",
      "C": "(iii)",
      "D": "(i)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vòng lặp nhân biến đếm theo cấp số nhân với công bội \\(k > 1\\) dừng tại \\(k^t > n\\) có số bước lặp là \\(\\lfloor \\log_k n \\rfloor + 1 = O(\\log_k n)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Sau \\(t\\) bước lặp, giá trị của <code>i</code> là \\(k^t\\).</li>\n<li>Điều kiện dừng \\(k^t > n \\iff t > \\log_k n\\).</li>\n<li>Độ phức tạp là \\(O(\\log_k n)\\), khớp <strong>(iv)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo cơ số \\(\\log_n k\\) (iii):</strong> Cơ số của logarit là bước nhảy <code>k</code>, biến giới hạn nằm bên trong log là <code>n</code>.</li>\n</ul>"
  },
  {
    "id": 346,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu định lượng sang biểu thức logic.",
    "cheat": "\"Mỗi thành viên mua quà cho mọi thành viên <em>khác</em> mình (\\(y \\ne x\\)), nhưng <em>không</em> mua cho chính mình (\\(y = x\\))\" \\(\\iff L(x, y)\\) đúng khi và chỉ khi \\(y \\ne x\\): <strong><code>∀x(∀y((y ≠ x) ↔ L(x, y)))</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Suppose \\(L(x, y)\\) is the statement \"\\(x\\) buys Christmas gifts for \\(y\\)\", where \\(x\\) and \\(y\\) are members of a family.</p><p><span class='kw' data-k='1'>Translate</span> the statement into <span class='kw' data-k='2'>logical expression</span></p><p><em>\"Each family member buys Christmas gifts for any other member but not for himself or herself\"</em></p><p>(i) \\(\\exists x(\\neg L(x, x))\\)<br>(ii) \\(\\forall x(\\neg L(x, x))\\)<br>(iii) \\(\\forall x(\\forall y L(x, y))\\)<br>(iv) \\(\\forall x(\\forall y((y \\ne x) \\leftrightarrow L(x, y)))\\)</p>",
    "viQ": "<p>Giả sử \\(L(x, y)\\) là phát biểu \"\\(x\\) mua quà Giáng sinh cho \\(y\\)\", với \\(x, y\\) là thành viên gia đình. <span class='kw' data-k='1'>Dịch</span> câu sau sang <span class='kw' data-k='2'>biểu thức logic</span>: <em>\"Mỗi thành viên trong gia đình đều mua quà Giáng sinh cho mọi thành viên khác nhưng không mua cho chính mình\"</em>.</p>",
    "options": {
      "A": "(i)",
      "B": "(iv)",
      "C": "(iii)",
      "D": "None of the other choices is correct",
      "E": "(ii)"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Điều kiện \"mua cho mọi người khác mình, không mua cho chính mình\" tương đương \\(L(x, y)\\) đúng khi và chỉ khi \\(y \\ne x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với mọi \\(x\\) và mọi \\(y\\): nếu \\(y \\ne x\\) thì \\(L(x, y)\\) đúng; nếu \\(y = x\\) thì \\(L(x, y)\\) sai.</li>\n<li>Biểu thức tương đương là \\(\\forall x(\\forall y((y \\ne x) \\leftrightarrow L(x, y)))\\), tức <strong>(iv)</strong>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (ii) \\(\\forall x(\\neg L(x, x))\\):</strong> Câu (ii) chỉ nói không tự mua quà cho bản thân, thiếu hẳn vế \"mua cho mọi thành viên khác\"!</li>\n</ul>"
  },
  {
    "id": 347,
    "code": "[C5-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Sequences</em>)",
    "topic": "Tìm công thức số hạng tổng quát của dãy số đan dấu.",
    "cheat": "Thay \\(n = 1, 2\\) vào hai công thức:<br>• <strong>(i)</strong> \\(n=1 \\implies 5 - 4 = 1\\); \\(n=2 \\implies 5 + 4 = 9\\) (Đúng!)<br>• <strong>(ii)</strong> \\(n=1 \\implies 9\\); \\(n=2 \\implies 17\\) (Sai!)<br><strong>Chọn B</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>formula</span> for the <span class='kw' data-k='2'>general term</span> of the sequence</p><p>\\(1, 9, 1, 9, 1, 9, 1, 9, \\dots\\)</p><p>(i) \\(a_n = 5 + (-1)^n 4, \\quad \\forall n \\ge 1\\)<br>(ii) \\(a_n = 1 + 8n, \\quad \\forall n \\ge 1\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>công thức</span> cho <span class='kw' data-k='2'>số hạng tổng quát</span> của dãy số \\(1, 9, 1, 9, 1, 9, 1, 9, \\dots\\)</p>",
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
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dãy dao động giữa \\(a\\) và \\(b\\) có công thức dạng \\(\\frac{a+b}{2} \\pm (-1)^n \\frac{b-a}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Trung bình của \\(1\\) và \\(9\\) là \\(5\\), biên độ là \\(4\\).</li>\n<li>Với \\(n = 1\\): \\(5 + (-1)^1 4 = 1\\); với \\(n = 2\\): \\(5 + (-1)^2 4 = 9\\).</li>\n<li>Chỉ <strong>(i)</strong> đúng. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thay thử \\(n = 1, 2\\):</strong> Chỉ cần thử 2 số hạng đầu là kiểm chứng ngay công thức.</li>\n</ul>"
  },
  {
    "id": 348,
    "code": "[C10-MAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số cạnh của giả đồ thị (<em>Pseudograph</em>) từ ma trận kề.",
    "cheat": "Tách đường chéo (khuyên) và ngoài đường chéo (cạnh thường):<br>• Tổng phần tử <strong>trên đường chéo</strong>: \\(2 + 0 + 1 = 3\\) (<strong>3 khuyên</strong>).<br>• Tổng phần tử <strong>ngoài đường chéo</strong>: \\((1+2) + (1+3) + (2+3) = 12 \\implies 12/2 = \\mathbf{6}\\) cạnh thường.<br>Tổng số cạnh = \\(6 + 3 = \\mathbf{9}\\) \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(A\\) be the <span class='kw' data-k='1'>adjacency matrix</span> of a graph \\(G\\). How many <span class='kw' data-k='2'>edges</span> does \\(G\\) have?</p><p>\\[A = \\begin{bmatrix} 2 & 1 & 2 \\\\ 1 & 0 & 3 \\\\ 2 & 3 & 1 \\end{bmatrix}\\]</p>",
    "viQ": "<p>Cho \\(A\\) là <span class='kw' data-k='1'>ma trận kề</span> của đồ thị \\(G\\). Đồ thị \\(G\\) có bao nhiêu <span class='kw' data-k='2'>cạnh</span>?</p><p>\\[A = \\begin{bmatrix} 2 & 1 & 2 \\\\ 1 & 0 & 3 \\\\ 2 & 3 & 1 \\end{bmatrix}\\]</p>",
    "options": {
      "A": "12",
      "B": "6",
      "C": "9",
      "D": "15"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo quy ước chuẩn Rosen (MAD101): mỗi khuyên (<em>loop</em>) tại đỉnh \\(i\\) đóng góp <strong>1</strong> vào ô đường chéo \\(A_{ii}\\), còn mỗi cạnh nối \\(i \\ne j\\) đóng góp 1 vào cả \\(A_{ij}\\) và \\(A_{ji}\\).</li>\n<li>Do đó số cạnh \\(|E| = \\sum_i A_{ii} + \\frac{1}{2}\\sum_{i \\ne j} A_{ij}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số khuyên: \\(A_{11} + A_{22} + A_{33} = 2 + 0 + 1 = 3\\).</li>\n<li>Số cạnh nối 2 đỉnh khác nhau: \\(A_{12} + A_{13} + A_{23} = 1 + 2 + 3 = 6\\).</li>\n<li>Tổng số cạnh: \\(3 + 6 = 9\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chia đôi cả đường chéo:</strong> Tổng toàn ma trận là 15; nếu lấy 15 chia 2 không ra nguyên, đừng nhầm cộng hết thành 15 (D) hoặc quên 3 khuyên (chọn nhầm 6 ở B)!</li>\n</ul>"
  },
  {
    "id": 349,
    "code": "[C4-MOD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tính đồng dư lũy thừa bậc cao \\(b^{28} \\bmod 17\\).",
    "cheat": "Đổi \\(b^{28} = (b^2)^{14} = 8^{14}\\), rồi <strong>chặt đôi mũ <code>14 = 7 + 7</code></strong> bấm Casio <kbd class=\"casio-key\">MENU 1</kbd> đúng 2 phát:<br>• Phát 1: <code>8^7 ÷R 17</code> → dư <strong><code>15</code></strong><br>• Phát 2: <code>15^2 ÷R 17</code> → dư <strong><code>4</code></strong> ⇒ <strong>Chọn B</strong>!",
    "q": "<p>Suppose <span class='kw' data-k='1'>\\(b^2 \\bmod 17 = 8\\)</span>. <span class='kw' data-k='2'>Find</span> \\(b^{28} \\bmod 17\\).</p>",
    "viQ": "<p>Giả sử <span class='kw' data-k='1'>\\(b^2 \\bmod 17 = 8\\)</span>. <span class='kw' data-k='2'>Tìm</span> \\(b^{28} \\bmod 17\\).</p>",
    "options": {
      "A": "13",
      "B": "4",
      "C": "8",
      "D": "16"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tách \\(b^{28} = (b^2)^{14}\\) rồi bình phương liên tiếp theo modulo \\(17\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(b^2 \\equiv 8 \\pmod{17}\\).</li>\n<li>\\(b^4 \\equiv 8^2 = 64 = 3 \\cdot 17 + 13 \\equiv -4 \\pmod{17}\\).</li>\n<li>\\(b^8 \\equiv (-4)^2 = 16 \\equiv -1 \\pmod{17}\\).</li>\n<li>\\(b^{28} = (b^8)^3 \\cdot b^4 \\equiv (-1)^3 \\cdot (-4) = 4 \\pmod{17}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra dấu:</strong> \\((-1)^3 = -1\\) nhân với \\(-4\\) ra dương \\(+4\\), tránh nhầm thành \\(13\\) (A).</li>\n</ul>"
  },
  {
    "id": 350,
    "code": "[C3-CMP-02]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Tìm đánh giá Big-O chặt nhất cho hàm tăng trưởng.",
    "cheat": "Bung biểu thức: \\(f(x) = 3x^2\\log x + x^2\\log x + \\mathbf{x^2(\\log x)^2}\\). Hạng tử bậc cao nhất có <code>(log x)²</code> \\(\\implies\\) <strong><code>x²(log(x))²</code></strong> \\(\\implies\\) <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(f(x) = x^2\\log(x^3) + x^2\\log(x) + (x\\log(x))^2\\).</p><p>Find a function \\(g(x)\\) such that <span class='kw' data-k='1'>\\(f(x)\\) is \\(O(g(x))\\)</span>.</p><p>(i) \\(x^2\\log(x^3)\\)<br>(ii) \\(x^2\\log(x)\\)<br>(iii) \\(x^2\\)<br>(iv) \\(x^2(\\log(x))^2\\)</p>",
    "viQ": "<p>Cho \\(f(x) = x^2\\log(x^3) + x^2\\log(x) + (x\\log(x))^2\\). Tìm hàm \\(g(x)\\) sao cho <span class='kw' data-k='1'>\\(f(x)\\) thuộc \\(O(g(x))\\)</span>.</p>",
    "options": {
      "A": "(iv)",
      "B": "(i)",
      "C": "(ii)",
      "D": "(iii)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm \\(O(g(x))\\) được quyết định bởi số hạng tăng trưởng nhanh nhất trong tổng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(x^2\\log(x^3) = 3x^2\\log x = O(x^2\\log x)\\).</li>\n<li>\\((x\\log x)^2 = x^2(\\log x)^2\\) tăng nhanh hơn \\(x^2\\log x\\).</li>\n<li>Do đó \\(f(x) = O(x^2(\\log x)^2)\\), khớp <strong>(iv)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn \\(\\log(x^3)\\) tưởng lớn hơn \\((\\log x)^2\\):</strong> Nhớ rằng \\(\\log(x^3) = 3\\log x\\) chỉ nhân thêm hằng số 3, còn \\((\\log x)^2\\) là bình phương của \\(\\log x\\)!</li>\n</ul>"
  },
  {
    "id": 351,
    "code": "[C10-SCC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm số đỉnh của thành phần liên thông mạnh (<em>Strongly Connected Component</em>) lớn nhất.",
    "cheat": "Tìm chu trình có hướng lớn nhất trên hình: cụm tam giác bên phải gồm <strong>Tâm \\(\\to\\) Đỉnh trên phải \\(\\to\\) Đỉnh cực phải \\(\\to\\) Tâm</strong> tạo thành chu trình <strong>3 đỉnh</strong> đi lại hai chiều được! 3 đỉnh còn lại (trên-trái chỉ đi ra, dưới-trái chỉ đi vào, dưới-phải chỉ đi ra) đều đứng một mình \\(\\implies\\) SCC lớn nhất có <strong><code>3</code></strong> đỉnh \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many vertices in the <span class='kw' data-k='1'>strongly connected component</span> of <span class='kw' data-k='2'>maximal number of vertices</span> in the given graph?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <defs><marker id=\"arr351\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 2 L 8 5 L 1 8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.5\"/></marker></defs>\n  <g stroke=\"#334155\" stroke-width=\"1.5\" fill=\"none\">\n    <line x1=\"25\" y1=\"22\" x2=\"140\" y2=\"25\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"25\" y1=\"22\" x2=\"25\" y2=\"128\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"25\" y1=\"22\" x2=\"88\" y2=\"75\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"140\" y1=\"130\" x2=\"32\" y2=\"130\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"140\" y1=\"130\" x2=\"140\" y2=\"32\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"140\" y1=\"130\" x2=\"94\" y2=\"82\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"90\" y1=\"78\" x2=\"136\" y2=\"31\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"140\" y1=\"25\" x2=\"198\" y2=\"80\" marker-end=\"url(#arr351)\"/>\n    <line x1=\"202\" y1=\"84\" x2=\"97\" y2=\"79\" marker-end=\"url(#arr351)\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\">\n    <circle cx=\"25\" cy=\"22\" r=\"4\"/><circle cx=\"140\" cy=\"25\" r=\"4\"/>\n    <circle cx=\"25\" cy=\"130\" r=\"4\"/><circle cx=\"140\" cy=\"130\" r=\"4\"/>\n    <circle cx=\"90\" cy=\"78\" r=\"4\"/><circle cx=\"202\" cy=\"84\" r=\"4\"/>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Thành phần liên thông mạnh</span> có <span class='kw' data-k='2'>nhiều đỉnh nhất</span> trong đồ thị đã cho gồm bao nhiêu đỉnh?</p>",
    "options": {
      "A": "None of the other choices is correct",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "5"
    },
    "viOptions": {
      "A": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Một thành phần liên thông mạnh (SCC) là tập cực đại các đỉnh mà mọi cặp đỉnh \\((u, v)\\) trong đó đều có đường đi có hướng từ \\(u\\) tới \\(v\\) và từ \\(v\\) về \\(u\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>3 đỉnh ở cụm tam giác bên phải (Tâm, Trên-Phải, Cực-Phải) tạo thành một chu trình có hướng khép kín nên thuộc cùng một SCC kích thước 3.</li>\n<li>Đỉnh Trên-Trái và Dưới-Phải chỉ có cung đi ra; đỉnh Dưới-Trái chỉ có cung đi vào, nên mỗi đỉnh này là một SCC kích thước 1.</li>\n<li>Vậy SCC lớn nhất có \\(3\\) đỉnh. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy không soi kỹ chiều mũi tên:</strong> Đỉnh dưới-phải hướng lên Tâm và Trên-Phải nhưng không có mũi tên nào quay về nó, nên không ghép vào SCC 3 đỉnh được.</li>\n</ul>"
  },
  {
    "id": 352,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm giao hai tập hợp biểu diễn bằng chuỗi bit.",
    "cheat": "Phép giao (<code>∩</code>) tương ứng với phép <strong>AND từng bit</strong>:<br><code>1010101010 AND 0101010101 = 0000000000</code> \\(\\implies\\) <strong><code>The empty set</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}\\). Let \\(A, B\\) be subsets of \\(U\\). The <span class='kw' data-k='1'>bit string representation</span> of \\(A\\) is <code>1010101010</code>, and the bit string representation of \\(B\\) is <code>0101010101</code>. Find the <span class='kw' data-k='2'>intersection</span> of \\(A\\) and \\(B\\).</p>",
    "viQ": "<p>Cho \\(U = \\{0..9\\}\\). <span class='kw' data-k='1'>Chuỗi bit biểu diễn</span> của \\(A\\) là <code>1010101010</code>, của \\(B\\) là <code>0101010101</code>. Tìm <span class='kw' data-k='2'>giao</span> của \\(A\\) và \\(B\\).</p>",
    "options": {
      "A": "The empty set",
      "B": "{0, 3}",
      "C": "{2, 4, 7}",
      "D": "U",
      "E": "{0, 1, 4, 6, 9}"
    },
    "viOptions": {
      "A": "Tập rỗng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Giao của hai tập hợp tương ứng với phép AND bit-theo-bit (<code>1 &amp; 0 = 0</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Hai chuỗi bit bù nhau hoàn toàn nên <code>A &amp; B = 0000000000</code>.</li>\n<li>Kết quả là tập rỗng (<em>The empty set</em>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang phép hợp (<code>OR</code>):</strong> Nếu hỏi <em>union</em> (hợp) thì ra <code>1111111111 = U</code> (D), còn đề hỏi <em>intersection</em> (giao) thì ra tập rỗng (A)!</li>\n</ul>"
  },
  {
    "id": 353,
    "code": "[C11-TRE-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số cây khung (<em>Spanning Trees</em>) của đồ thị gồm 2 chu trình nối qua cầu.",
    "cheat": "Đồ thị gồm 2 hình vuông rời nhau (mỗi vuông 4 cạnh) nối với nhau bởi 1 cầu <code>d-e</code>:<br>• Bắt buộc giữ cầu <code>d-e</code> (1 cách)<br>• Bỏ 1 trong 4 cạnh của vuông trái (<strong>4</strong> cách)<br>• Bỏ 1 trong 4 cạnh của vuông phải (<strong>4</strong> cách)<br>Tổng = \\(4 \\times 4 = \\mathbf{16}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>spanning trees</span> does the following <span class='kw' data-k='2'>graph</span> have?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"115\" viewBox=\"0 0 260 115\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <rect x=\"28\" y=\"25\" width=\"60\" height=\"60\"/>\n    <line x1=\"88\" y1=\"85\" x2=\"152\" y2=\"85\"/>\n    <rect x=\"152\" y=\"25\" width=\"60\" height=\"60\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"28\" cy=\"25\" r=\"3\"/><circle cx=\"88\" cy=\"25\" r=\"3\"/>\n    <circle cx=\"28\" cy=\"85\" r=\"3\"/><circle cx=\"88\" cy=\"85\" r=\"3\"/>\n    <circle cx=\"152\" cy=\"25\" r=\"3\"/><circle cx=\"212\" cy=\"25\" r=\"3\"/>\n    <circle cx=\"152\" cy=\"85\" r=\"3\"/><circle cx=\"212\" cy=\"85\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-style=\"italic\" font-size=\"14\" fill=\"#0f172a\">\n    <text x=\"24\" y=\"18\">a</text><text x=\"86\" y=\"18\">b</text>\n    <text x=\"24\" y=\"102\">c</text><text x=\"84\" y=\"102\">d</text>\n    <text x=\"148\" y=\"18\">f</text><text x=\"210\" y=\"18\">g</text>\n    <text x=\"148\" y=\"102\">e</text><text x=\"208\" y=\"102\">h</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Đồ thị sau có bao nhiêu <span class='kw' data-k='1'>cây khung</span>?</p>",
    "options": {
      "A": "14",
      "B": "16",
      "C": "20",
      "D": "18",
      "E": "12"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mọi cạnh cầu (không nằm trong chu trình nào) bắt buộc phải có mặt trong mọi cây khung.</li>\n<li>Với các chu trình độc lập (không chung cạnh), số cây khung bằng tích số cạnh của từng chu trình.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Cạnh <code>d-e</code> là cầu (giữ lại).</li>\n<li>Chu trình <code>a-b-d-c</code> có 4 cạnh (bỏ 1 cạnh: 4 cách).</li>\n<li>Chu trình <code>f-g-h-e</code> có 4 cạnh (bỏ 1 cạnh: 4 cách).</li>\n<li>Tổng số cây khung: \\(4 \\times 4 = 16\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy cộng thay vì nhân (ra 8):</strong> Hai chu trình độc lập phải dùng quy tắc nhân!</li>\n</ul>"
  },
  {
    "id": 354,
    "code": "[C11-COD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tìm bit chưa biết để bộ mã là mã tiền tố (<em>Prefix Code</em>).",
    "cheat": "Soi ngay <code>G = a01b01</code>:<br>• Nếu <code>a = 0</code> thì <code>G = 001b01</code> chứa đầu mã <code>A = 001</code> (Loại!). Vậy buộc <strong><code>a = 1</code></strong>.<br>• Khi <code>a = 1</code>, <code>G = 101b01</code>; nếu <code>b = 1</code> thì <code>G = 101101</code> chứa đầu mã <code>B = 1011</code> (Loại!). Vậy buộc <strong><code>b = 0</code></strong>!<br><strong>Chọn B</strong>!",
    "q": "<p>Give the <span class='kw' data-k='1'>coding scheme</span></p><p><code>A: 001, B: 1011, C: 11, D: 0000, E: 0100, F: 011, G: a01b01.</code></p><p>Find \\(a\\) and \\(b\\) such that we have a <span class='kw' data-k='2'>prefix code</span>.</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>bộ mã</span> <code>A: 001, B: 1011, C: 11, D: 0000, E: 0100, F: 011, G: a01b01</code>. Tìm \\(a\\) và \\(b\\) để thu được một <span class='kw' data-k='2'>mã tiền tố</span>.</p>",
    "options": {
      "A": "\\(a = 1, b = 1\\)",
      "B": "\\(a = 1, b = 0\\)",
      "C": "\\(a = 0, b = 1\\)",
      "D": "\\(a = 0, b = 0\\)"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trong mã tiền tố, không có từ mã nào là tiền tố (phần đầu) của một từ mã khác.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Nếu \\(a = 0\\), <code>G = 001b01</code> nhận <code>A = 001</code> làm tiền tố (loại C, D).</li>\n<li>Với \\(a = 1\\): nếu \\(b = 1\\) thì <code>G = 101101</code> nhận <code>B = 1011</code> làm tiền tố (loại A).</li>\n<li>Với \\(a = 1, b = 0\\), <code>G = 101001</code> không trùng tiền tố với bất kỳ mã nào. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo loại trừ siêu nhanh:</strong> Thấy <code>A = 001</code> và <code>G = a01...</code> là chốt ngay <code>a = 1</code>, thấy <code>B = 1011</code> và <code>G = 101b...</code> là chốt ngay <code>b = 0</code>!</li>\n</ul>"
  },
  {
    "id": 355,
    "code": "[C4-GCD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Kiểm tra tính nguyên tố cùng nhau đôi một (<em>Pairwise Relatively Prime</em>).",
    "cheat": "\\(36 = 2^2 \\cdot 3^2\\), \\(35 = 5 \\cdot 7\\) \\(\\implies p\\) không được chia hết cho <code>2, 3, 5, 7</code>! Trong các đáp án, chỉ có <strong><code>13</code></strong> thỏa mãn \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Select a value of \\(p\\) so that the three numbers \\(36, 35,\\) and \\(p\\) are <span class='kw' data-k='1'>pairwise relatively prime</span>.</p>",
    "viQ": "<p>Chọn giá trị \\(p\\) sao cho ba số \\(36, 35\\) và \\(p\\) <span class='kw' data-k='1'>nguyên tố cùng nhau đôi một</span>.</p>",
    "options": {
      "A": "13",
      "B": "4",
      "C": "9",
      "D": "5",
      "E": "7",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Ba số nguyên tố cùng nhau đôi một khi từng cặp đều có \\(\\gcd = 1\\) (tức không có ước nguyên tố chung nào).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(36 = 2^2 \\cdot 3^2\\) (ước nguyên tố 2, 3); \\(35 = 5 \\cdot 7\\) (ước nguyên tố 5, 7).</li>\n<li>\\(4, 9\\) chung ước với \\(36\\); \\(5, 7\\) chung ước với \\(35\\).</li>\n<li>Chỉ có \\(p = 13\\) nguyên tố cùng nhau với cả \\(36\\) và \\(35\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với <em>relatively prime</em> (cùng nhau cả 3):</strong> <em>Pairwise</em> đòi hỏi từng cặp riêng lẻ phải có \\(\\gcd = 1\\).</li>\n</ul>"
  },
  {
    "id": 356,
    "code": "[C4-GCD-02]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đếm số phép chia trong thuật toán Euclid tìm UCLN.",
    "cheat": "Chia liên tiếp đến khi dư 0:<br>1) \\(287 = 3 \\times 91 + 14\\)<br>2) \\(91 = 6 \\times 14 + 7\\)<br>3) \\(14 = 2 \\times 7 + 0\\)<br>Tổng cộng đúng <strong><code>3</code></strong> phép chia \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>divisions</span> are used to find the <span class='kw' data-k='2'>greatest common divisor</span> of \\(287\\) and \\(91\\) using <span class='kw' data-k='3'>Euclidean algorithm</span>?</p>",
    "viQ": "<p>Cần dùng bao nhiêu <span class='kw' data-k='1'>phép chia</span> để tìm <span class='kw' data-k='2'>ước chung lớn nhất</span> của \\(287\\) và \\(91\\) bằng <span class='kw' data-k='3'>thuật toán Euclid</span>?</p>",
    "options": {
      "A": "4",
      "B": "5",
      "C": "3",
      "D": "None of the other choices is correct",
      "E": "6"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước Euclid thực hiện phép chia có dư \\(a = q \\cdot b + r\\) cho đến khi \\(r = 0\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Phép chia 1: \\(287 = 3 \\cdot 91 + 14\\).</li>\n<li>Phép chia 2: \\(91 = 6 \\cdot 14 + 7\\).</li>\n<li>Phép chia 3: \\(14 = 2 \\cdot 7 + 0\\) (dừng).</li>\n<li>Vậy có \\(3\\) phép chia. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên đếm phép chia cuối cùng (<code>14 ÷ 7 = 2 dư 0</code>):</strong> Thuật toán chỉ dừng sau khi thực hiện phép chia cho số dư bằng 0!</li>\n</ul>"
  },
  {
    "id": 357,
    "code": "[C10-MAT-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tính chất ma trận kề của đơn đồ thị (<em>Simple Graph</em>).",
    "cheat": "Đề hỏi câu <strong>SAI (INCORRECT)</strong>! Nếu đơn đồ thị \\(G\\) <strong>không có cạnh nào</strong> (đồ thị rỗng cạnh), toàn bộ ma trận \\(A\\) đều là số 0, làm gì có ít nhất một số 1! Suy ra câu <strong>B</strong> sai \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(G\\) be a <span class='kw' data-k='1'>simple graph</span> with \\(n\\) vertices and \\(A\\) be the <span class='kw' data-k='2'>adjacency matrix</span> of \\(G\\). Choose the <span class='kw' data-k='3'>INCORRECT statement</span>:</p>",
    "viQ": "<p>Cho \\(G\\) là <span class='kw' data-k='1'>đơn đồ thị</span> có \\(n\\) đỉnh và \\(A\\) là <span class='kw' data-k='2'>ma trận kề</span> của \\(G\\). Chọn <span class='kw' data-k='3'>phát biểu SAI</span>:</p>",
    "options": {
      "A": "The entries of the matrix A are all natural numbers.",
      "B": "There is at least one entry of the matrix A that is equal to 1.",
      "C": "The entries on the main diagonal of the matrix A are all equal to 0.",
      "D": "The entries of the matrix A can only take the values 0 or 1."
    },
    "viOptions": {
      "A": "Các phần tử của ma trận A đều là số tự nhiên.",
      "B": "Có ít nhất một phần tử của ma trận A bằng 1.",
      "C": "Các phần tử trên đường chéo chính của A đều bằng 0.",
      "D": "Các phần tử của ma trận A chỉ nhận giá trị 0 hoặc 1."
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đơn đồ thị không có khuyên (đường chéo chính toàn 0) và không có cạnh bội (phần tử chỉ là 0 hoặc 1).</li>\n<li>Đơn đồ thị hoàn toàn có thể không có cạnh nào (đồ thị rời rạc), khi đó ma trận kề toàn 0.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>A, C, D đều đúng với mọi đơn đồ thị.</li>\n<li>B sai vì đồ thị không có cạnh nào vẫn là đơn đồ thị hợp lệ nhưng ma trận \\(A = 0\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc lướt chọn câu ĐÚNG thay vì SAI:</strong> Chú ý chữ in hoa <em>INCORRECT</em>!</li>\n</ul>"
  },
  {
    "id": 358,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Suy diễn logic (<em>Rules of Inference</em>).",
    "cheat": "• CS \\(\\to\\) học Discrete Math. An <strong>không</strong> học Discrete Math \\(\\implies\\) An <strong>không phải</strong> CS (Modus Tollens).<br>• Mà sinh viên lớp này chỉ có CS hoặc Math \\(\\implies\\) <strong><code>An is a Math major</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>premises</span>:</p><p>\"Every student in this class is either a Computer Science major or a Math major\",<br>\"Every Computer Science major studies Discrete Mathematics\",<br>\"Every Math major studies Calculus\",<br>\"An, a student in this class, does not study Discrete Mathematics\",<br>\"Binh, a student in this class, studies Calculus\".</p><p>Which <span class='kw' data-k='2'>conclusion</span> can be drawn?</p>",
    "viQ": "<p>Cho các <span class='kw' data-k='1'>tiền đề</span> về ngành học của An và Bình. Có thể rút ra <span class='kw' data-k='2'>kết luận</span> nào?</p>",
    "options": {
      "A": "An is a Computer Science major",
      "B": "An is a Math major",
      "C": "Binh is a Computer Science major",
      "D": "Binh is a Math major"
    },
    "viOptions": {
      "A": "An học ngành Khoa học Máy tính",
      "B": "An học ngành Toán",
      "C": "Bình học ngành Khoa học Máy tính",
      "D": "Bình học ngành Toán"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng luật phản đảo (<em>Modus Tollens</em>): \\(P \\to Q\\) và \\(\\neg Q\\) suy ra \\(\\neg P\\).</li>\n<li>Tránh ngụy biện khẳng định hậu quả: \\(P \\to Q\\) và \\(Q\\) không suy ra được \\(P\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>An không học Discrete Math \\(\\implies\\) An không học ngành CS.</li>\n<li>Vì mỗi sinh viên thuộc CS hoặc Math, suy ra An học ngành Math.</li>\n<li>Bình học Calculus không suy ra được Bình học Math (vì sinh viên CS cũng có thể học Calculus). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn D (Bình học ngành Toán):</strong> Đây là lỗi ngụy biện kinh điển <em>Affirming the Consequent</em>!</li>\n</ul>"
  },
  {
    "id": 359,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm chuỗi bit biểu diễn phần bù của tập hợp.",
    "cheat": "Tập \\(\\{1, 2, 4, 5, 7\\}\\) trong \\(\\{1..10\\}\\) có chuỗi bit là <code>1101101000</code>. Đảo bit (0↔1) để lấy phần bù \\(\\implies\\) <strong><code>0010010111</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>bit string representation</span> for the <span class='kw' data-k='2'>complement</span> of the set \\(\\{1, 2, 4, 5, 7\\}\\) in the universal \\(\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}\\)?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chuỗi bit biểu diễn</span> cho <span class='kw' data-k='2'>phần bù</span> của tập \\(\\{1, 2, 4, 5, 7\\}\\) trong tập vũ trụ \\(\\{1..10\\}\\) là gì?</p>",
    "options": {
      "A": "1101101000",
      "B": "0010010111",
      "C": "1010101011",
      "D": "0110001010"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phần bù của tập \\(A\\) có bit <code>1</code> tại các vị trí không thuộc \\(A\\) (tức đảo ngược từng bit của chuỗi biểu diễn \\(A\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chuỗi bit của \\(\\{1, 2, 4, 5, 7\\}\\): <code>1101101000</code>.</li>\n<li>Đảo bit cho phần bù \\(\\{3, 6, 8, 9, 10\\}\\): <code>0010010111</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên lấy phần bù:</strong> Đáp án A (<code>1101101000</code>) là chuỗi của chính tập đã cho, không phải phần bù!</li>\n</ul>"
  },
  {
    "id": 360,
    "code": "[C6-CNT-03]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm nguyên lý bù trừ đơn giản với chuỗi 3 chữ số.",
    "cheat": "Tổng số chuỗi 3 chữ số thập phân: \\(10^3 = 1000\\). Trừ đi <strong>10</strong> chuỗi có 3 chữ số giống hệt nhau (<code>000, 111, ..., 999</code>) \\(\\implies 1000 - 10 = \\mathbf{990}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strings of three decimal digits</span> <span class='kw' data-k='2'>do not contain</span> the same digit three times?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>chuỗi gồm ba chữ số thập phân</span> mà <span class='kw' data-k='2'>không chứa</span> cùng một chữ số lặp lại cả ba lần?</p>",
    "options": {
      "A": "900",
      "B": "990",
      "C": "999",
      "D": "1000"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dùng phần bù: Số chuỗi thỏa đề = Tổng số chuỗi 3 chữ số \\(-\\) Số chuỗi có 3 chữ số giống nhau.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng số chuỗi: \\(10 \\times 10 \\times 10 = 1000\\).</li>\n<li>Số chuỗi có 3 chữ số giống nhau (<code>000..999</code>): \\(10\\).</li>\n<li>Đáp số: \\(1000 - 10 = 990\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính chuỗi 3 chữ số khác nhau đôi một (\\(10\\cdot 9\\cdot 8 = 720\\)):</strong> Đề chỉ cấm 3 chữ số <em>cùng giống nhau</em>, chứ 2 chữ số giống nhau (như <code>112</code>) vẫn hợp lệ!</li>\n</ul>"
  },
  {
    "id": 361,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Kiểm tra điều kiện tồn tại đường đi Euler (<em>Euler Path</em>).",
    "cheat": "Đường đi Euler tồn tại khi đồ thị liên thông có <strong>0 hoặc 2 đỉnh bậc lẻ</strong>:<br>• (i) \\(K_{1,2}\\): bậc <code>2, 1, 1</code> (2 lẻ \\(\\to\\) Có)<br>• (ii) \\(K_2\\): bậc <code>1, 1</code> (2 lẻ \\(\\to\\) Có)<br>• (iii) \\(K_{2,5}\\): 2 đỉnh bậc 5 (lẻ), 5 đỉnh bậc 2 (chẵn) (2 lẻ \\(\\to\\) Có)<br>• (iv) \\(Q_3\\): cả 8 đỉnh đều bậc 3 (8 lẻ \\(\\to\\) Không)<br>\\(\\implies\\) <strong>(i), (ii) and (iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which <span class='kw' data-k='1'>graphs</span> have <span class='kw' data-k='2'>Euler paths</span>?</p><p>(i) \\(K_{1,2}\\) &nbsp; (ii) \\(K_2\\) &nbsp; (iii) \\(K_{2,5}\\) &nbsp; (iv) \\(Q_3\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Đồ thị</span> nào có <span class='kw' data-k='2'>đường đi Euler</span>?</p><p>(i) \\(K_{1,2}\\) &nbsp; (ii) \\(K_2\\) &nbsp; (iii) \\(K_{2,5}\\) &nbsp; (iv) \\(Q_3\\)</p>",
    "options": {
      "A": "(i), (ii) and (iii)",
      "B": "Only (iii)",
      "C": "Only (iv)",
      "D": "(i) and (iv)"
    },
    "viOptions": {
      "A": "(i), (ii) và (iii)",
      "B": "Chỉ (iii)",
      "C": "Chỉ (iv)",
      "D": "(i) và (iv)"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị liên thông có đường đi Euler khi và chỉ khi số đỉnh bậc lẻ bằng \\(0\\) hoặc \\(2\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) \\(K_{1,2}\\) là đường đi 3 đỉnh: 2 đỉnh bậc 1 (lẻ), 1 đỉnh bậc 2 (chẵn) \\(\\to\\) có đường đi Euler.</li>\n<li>(ii) \\(K_2\\) có 2 đỉnh bậc 1 (lẻ) \\(\\to\\) có đường đi Euler.</li>\n<li>(iii) \\(K_{2,5}\\) có 2 đỉnh bậc 5 (lẻ) và 5 đỉnh bậc 2 (chẵn) \\(\\to\\) có đường đi Euler.</li>\n<li>(iv) \\(Q_3\\) có 8 đỉnh đều bậc 3 (lẻ) \\(\\to\\) không có đường đi Euler.</li>\n<li><strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với chu trình Euler:</strong> Nếu hỏi <em>Euler circuit</em> thì cả 4 đều không có, còn hỏi <em>Euler path</em> thì (i), (ii), (iii) đều có!</li>\n</ul>"
  },
  {
    "id": 362,
    "code": "[C11-DFS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính chiều cao cây khung DFS trên đồ thị hai phía đầy đủ \\(K_{4,3}\\).",
    "cheat": "\\(K_{4,3}\\) có phe trái 4 đỉnh (bậc 3) và phe phải 3 đỉnh (bậc 4). Bắt đầu từ đỉnh bậc 4 (phe phải): đi zíc-zắc qua lại giữa 2 phe: <code>P₁ → T₁ → P₂ → T₂ → P₃ → T₃</code> (hết sạch phe phải, dừng sâu tại <code>T₃</code> sau <strong>5 cạnh</strong>, rồi lùi về <code>P₃</code> rẽ nhánh sang <code>T₄</code>). Chiều cao = <strong><code>5</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>height</span> of the <span class='kw' data-k='2'>spanning tree</span> obtained from the complete bipartite graph <span class='kw' data-k='3'>\\(K_{4,3}\\)</span> by <strong>depth-first search</strong>, starting at a vertex of degree 4?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao</span> của <span class='kw' data-k='2'>cây khung</span> thu được từ đồ thị hai phía đầy đủ <span class='kw' data-k='3'>\\(K_{4,3}\\)</span> bằng tìm kiếm theo chiều sâu (DFS), bắt đầu từ đỉnh bậc 4 là bao nhiêu?</p>",
    "options": {
      "A": "4",
      "B": "3",
      "C": "1",
      "D": "5",
      "E": "None of the other choices",
      "F": "2"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Trên \\(K_{m,n}\\) (\\(m \\ge n\\)), cây khung DFS xuất phát từ đỉnh thuộc phe nhỏ hơn (có \\(n\\) đỉnh, bậc \\(m\\)) sẽ đi xen kẽ qua hết \\(n\\) đỉnh của phe nhỏ và \\(n\\) đỉnh của phe lớn trên một nhánh dài \\(2n - 1\\) cạnh.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Gọi phe 3 đỉnh (bậc 4) là \\(B = \\{b_1, b_2, b_3\\}\\), phe 4 đỉnh (bậc 3) là \\(A = \\{a_1, a_2, a_3, a_4\\}\\).</li>\n<li>DFS từ \\(b_1\\): \\(b_1 \\to a_1 \\to b_2 \\to a_2 \\to b_3 \\to a_3\\) (độ dài 5).</li>\n<li>Tại \\(a_3\\), mọi đỉnh ở \\(B\\) đã thăm nên lùi về \\(b_3\\) để thăm nốt \\(a_4\\).</li>\n<li>Đường đi dài nhất từ gốc \\(b_1\\) có độ dài \\(5\\) \\(\\implies\\) chiều cao = \\(5\\). <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy lấy tổng số đỉnh trừ 1 (<code>7 - 1 = 6</code>):</strong> Trong \\(K_{4,3}\\) không có đường đi đơn dài 6 cạnh từ \\(b_1\\) vì phe \\(B\\) chỉ có 3 đỉnh!</li>\n</ul>"
  },
  {
    "id": 363,
    "code": "[C3-ALG-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán sắp xếp chèn (<em>Insertion Sort</em>) tại bước \\(i = 5\\).",
    "cheat": "Insertion sort giữ đoạn đầu <code>a₁..aᵢ</code> đã sắp xếp tăng dần! Input: <code>7, 2, 4, 3, 1, 6, 5</code>.<br>Sau <code>i = 5</code> thì <strong>5 phần tử đầu</strong> (<code>7, 2, 4, 3, 1</code>) đã được sắp tăng dần thành <code>1, 2, 3, 4, 7</code>, còn <code>6, 5</code> ở cuối giữ nguyên \\(\\implies\\) <strong><code>1, 2, 3, 4, 7, 6, 5</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Insertion sort algorithm</span> (See picture)</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure Insertionsort(a₁, a₂, ..., aₙ: integer)\n    for i = 2 to n do\n        j := 1\n        while aⱼ &lt; aᵢ\n            j := j+1\n        temp := aᵢ\n        for k := i down to j+1\n            aₖ := aₖ₋₁\n        aⱼ := temp</pre>\n<p>If input = <code>7, 2, 4, 3, 1, 6, 5</code>, after running the outer loop with <span class='kw' data-k='2'>\\(i = 5\\)</span>, the order of the elements in the list is ____________</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán Insertion sort</span>. Với đầu vào <code>7, 2, 4, 3, 1, 6, 5</code>, sau khi chạy vòng lặp ngoài với <span class='kw' data-k='2'>\\(i = 5\\)</span>, thứ tự các phần tử trong danh sách là gì?</p>",
    "options": {
      "A": "1, 2, 3, 4, 7, 6, 5",
      "B": "2, 3, 4, 7, 1, 6, 5",
      "C": "2, 4, 7, 3, 1, 6, 5",
      "D": "1, 2, 3, 4, 5, 6, 7"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Sau bước lặp ngoài thứ \\(i\\), mảng con gồm \\(i\\) phần tử đầu tiên \\(a_1, \\dots, a_i\\) luôn được sắp xếp tăng dần; các phần tử từ \\(a_{i+1}\\) trở đi chưa được đụng tới.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>i = 2</code>: <code>2, 7, 4, 3, 1, 6, 5</code>.</li>\n<li><code>i = 3</code>: <code>2, 4, 7, 3, 1, 6, 5</code>.</li>\n<li><code>i = 4</code>: <code>2, 3, 4, 7, 1, 6, 5</code>.</li>\n<li><code>i = 5</code>: chèn <code>1</code> lên đầu \\(\\implies\\) <code>1, 2, 3, 4, 7, 6, 5</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo siêu nhanh:</strong> Sau <code>i = 5</code> thì 5 số đầu phải xếp tăng (<code>1,2,3,4,7</code>), 2 số cuối giữ nguyên (<code>6,5</code>) \\(\\implies\\) nhìn phát chọn ngay A!</li>\n</ul>"
  },
  {
    "id": 364,
    "code": "[C11-TER-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Đếm số lá (<em>Leaves</em>) trong cây có gốc.",
    "cheat": "Đếm các nút không có con (từ trái sang phải): <code>i, n, k, h, g, d, f, l, m</code> \\(\\implies\\) đúng <strong><code>9</code></strong> lá \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>leaves</span> in this <span class='kw' data-k='2'>tree</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"175\" viewBox=\"0 0 260 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.4\" fill=\"none\">\n    <line x1=\"130\" y1=\"22\" x2=\"68\" y2=\"58\"/><line x1=\"130\" y1=\"22\" x2=\"130\" y2=\"74\"/><line x1=\"130\" y1=\"22\" x2=\"190\" y2=\"66\"/>\n    <line x1=\"68\" y1=\"58\" x2=\"42\" y2=\"100\"/><line x1=\"68\" y1=\"58\" x2=\"68\" y2=\"100\"/><line x1=\"68\" y1=\"58\" x2=\"94\" y2=\"100\"/>\n    <line x1=\"42\" y1=\"100\" x2=\"18\" y2=\"148\"/><line x1=\"42\" y1=\"100\" x2=\"42\" y2=\"148\"/><line x1=\"42\" y1=\"100\" x2=\"66\" y2=\"148\"/>\n    <line x1=\"190\" y1=\"66\" x2=\"164\" y2=\"112\"/><line x1=\"190\" y1=\"66\" x2=\"196\" y2=\"116\"/><line x1=\"190\" y1=\"66\" x2=\"224\" y2=\"112\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"130\" cy=\"22\" r=\"3\"/><circle cx=\"68\" cy=\"58\" r=\"3\"/><circle cx=\"130\" cy=\"74\" r=\"3\"/><circle cx=\"190\" cy=\"66\" r=\"3\"/>\n    <circle cx=\"42\" cy=\"100\" r=\"3\"/><circle cx=\"68\" cy=\"100\" r=\"3\"/><circle cx=\"94\" cy=\"100\" r=\"3\"/>\n    <circle cx=\"18\" cy=\"148\" r=\"3\"/><circle cx=\"42\" cy=\"148\" r=\"3\"/><circle cx=\"66\" cy=\"148\" r=\"3\"/>\n    <circle cx=\"164\" cy=\"112\" r=\"3\"/><circle cx=\"196\" cy=\"116\" r=\"3\"/><circle cx=\"224\" cy=\"112\" r=\"3\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"127\" y=\"15\">a</text><text x=\"58\" y=\"55\">b</text><text x=\"118\" y=\"74\">d</text><text x=\"196\" y=\"66\">c</text>\n    <text x=\"30\" y=\"96\">e</text><text x=\"56\" y=\"100\">h</text><text x=\"100\" y=\"102\">g</text>\n    <text x=\"10\" y=\"150\">i</text><text x=\"32\" y=\"150\">n</text><text x=\"55\" y=\"150\">k</text>\n    <text x=\"152\" y=\"114\">f</text><text x=\"184\" y=\"118\">l</text><text x=\"230\" y=\"114\">m</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='2'>Cây</span> này có bao nhiêu <span class='kw' data-k='1'>lá</span>?</p>",
    "options": {
      "A": "9",
      "B": "8",
      "C": "10",
      "D": "13",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Lá (<em>leaf</em>) là đỉnh không có đỉnh con nào (bậc ra bằng 0).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng số đỉnh là \\(13\\), trong đó có \\(4\\) đỉnh trong (<code>a, b, e, c</code>).</li>\n<li>Số lá = \\(13 - 4 = 9\\) (gồm <code>i, n, k, h, g, d, f, l, m</code>). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy bỏ sót lá <code>d</code> nằm ở tầng giữa:</strong> Dù <code>d</code> nằm cao hơn các lá khác nhưng nó không có con nên vẫn là lá!</li>\n</ul>"
  },
  {
    "id": 365,
    "code": "[C6-CNT-03]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm chuỗi 3 chữ số thập phân có đúng hai chữ số 4.",
    "cheat": "Chọn 2 trong 3 vị trí đặt số <code>4</code>: \\(\\binom{3}{2} = 3\\) cách. Vị trí còn lại chọn 1 trong <strong>9</strong> chữ số khác 4 \\(\\implies 3 \\times 9 = \\mathbf{27}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>strings of three decimal digits</span> have <span class='kw' data-k='2'>exactly two digits that are 4s</span>?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>chuỗi gồm ba chữ số thập phân</span> có <span class='kw' data-k='2'>đúng hai chữ số là số 4</span>?</p>",
    "options": {
      "A": "27",
      "B": "28",
      "C": "29",
      "D": "30"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng quy tắc nhân: (số cách chọn vị trí cho 2 chữ số 4) \\(\\times\\) (số cách chọn chữ số khác 4 ở vị trí còn lại).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Chọn 2 vị trí đặt số 4: \\(\\binom{3}{2} = 3\\) cách.</li>\n<li>Vị trí còn lại có \\(9\\) lựa chọn (<code>0..9</code> trừ <code>4</code>).</li>\n<li>Tổng: \\(3 \\times 9 = 27\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tính cả chuỗi <code>444</code> (ra 28 hoặc 30):</strong> Đề yêu cầu <em>đúng hai</em> chữ số 4 nên vị trí thứ 3 không được là 4.</li>\n</ul>"
  },
  {
    "id": 366,
    "code": "[C4-BAS-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Đổi số nhị phân (hệ 2) sang hệ thập lục phân (hệ 16).",
    "cheat": "Gom từng nhóm 4 bit từ phải sang trái:<br><code>11101</code> = <code>0001</code> <code>1101</code>.<br>• <code>0001 = 1</code><br>• <code>1101 = 8+4+1 = 13 = D</code><br>\\(\\implies\\) <strong><code>1D</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p><span class='kw' data-k='1'>Convert</span> <code>11101</code> in <span class='kw' data-k='2'>binary representation</span> to <span class='kw' data-k='3'>base 16 representation</span>.</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chuyển đổi</span> số <code>11101</code> từ <span class='kw' data-k='2'>hệ nhị phân</span> sang <span class='kw' data-k='3'>hệ cơ số 16</span>.</p>",
    "options": {
      "A": "1D",
      "B": "E1",
      "C": "1E",
      "D": "D1"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Gom nhóm 4 bit từ phải sang trái rồi đổi mỗi nhóm sang chữ số hệ 16 (<code>A=10, B=11, C=12, D=13, E=14, F=15</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thêm số 0 ở đầu: <code>0001 1101</code>.</li>\n<li><code>0001₂ = 1₁₆</code>, <code>1101₂ = 13₁₀ = D₁₆</code>.</li>\n<li>Kết quả: <code>1D</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gom 4 bit từ trái sang phải (<code>1110 1</code>):</strong> Luôn phải gom từ <strong>phải sang trái</strong>!</li>\n</ul>"
  },
  {
    "id": 367,
    "code": "[C10-PAT-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Đếm số đường đi độ dài 4 giữa hai đỉnh cùng phe trên đồ thị \\(K_{2,2}\\).",
    "cheat": "Trong \\(K_{2,2}\\) (\\(u, v\\) cùng phe, phe kia có 2 đỉnh \\(x, y\\)): đi 4 bước luôn nhảy qua lại giữa 2 phe: <code>u → {x,y} → {u,v} → {x,y} → v</code>. 3 bước đầu mỗi bước có <strong>2</strong> lựa chọn, bước cuối bắt buộc về <code>v</code> (1 lựa chọn) \\(\\implies 2 \\times 2 \\times 2 \\times 1 = \\mathbf{8}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>Let \\(u, v\\) be two vertices on one side of the <span class='kw' data-k='1'>bipartite graph \\(K_{2,2}\\)</span>.<br>How many <span class='kw' data-k='2'>paths of length 4</span> from \\(u\\) to \\(v\\)?</p>",
    "viQ": "<p>Cho \\(u, v\\) là hai đỉnh cùng một phía của <span class='kw' data-k='1'>đồ thị hai phía \\(K_{2,2}\\)</span>. Có bao nhiêu <span class='kw' data-k='2'>đường đi độ dài 4</span> từ \\(u\\) đến \\(v\\)?</p>",
    "options": {
      "A": "8",
      "B": "2",
      "C": "0",
      "D": "4",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi bước đi trong \\(K_{2,2}\\) luôn chuyển từ phe này sang một trong 2 đỉnh ở phe kia.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Bước 1 từ \\(u\\): 2 cách (đến \\(x\\) hoặc \\(y\\)).</li>\n<li>Bước 2: 2 cách (đến \\(u\\) hoặc \\(v\\)).</li>\n<li>Bước 3: 2 cách (đến \\(x\\) hoặc \\(y\\)).</li>\n<li>Bước 4: 1 cách (bắt buộc về \\(v\\)).</li>\n<li>Tổng số đường đi (walks) độ dài 4: \\(2^3 = 8\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chỉ đếm đường đi đơn (ra 0):</strong> Trong \\(K_{2,2}\\) có 4 đỉnh nên không có đường đi đơn độ dài 4; đề bài hỏi <em>paths of length k</em> trong MAD101 luôn tính theo walks (\\((A^4)_{uv} = 8\\)).</li>\n</ul>"
  },
  {
    "id": 368,
    "code": "[C1-LOG-05]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tính số dòng của bảng chân trị (<em>Truth Table</em>).",
    "cheat": "Đếm số biến mệnh đề phân biệt: <code>p, q, r, s</code> \\(\\implies\\) <strong>4 biến</strong> \\(\\implies 2^4 = \\mathbf{16}\\) dòng \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>How many <span class='kw' data-k='1'>rows</span> appear in a <span class='kw' data-k='2'>truth table</span> for the compound proposition</p><p>\\((p \\land q \\land \\neg r) \\lor (\\neg p \\leftrightarrow s) \\lor (s \\to q)\\)?</p>",
    "viQ": "<p>Có bao nhiêu <span class='kw' data-k='1'>dòng</span> xuất hiện trong <span class='kw' data-k='2'>bảng chân trị</span> của mệnh đề phức hợp \\((p \\land q \\land \\neg r) \\lor (\\neg p \\leftrightarrow s) \\lor (s \\to q)\\)?</p>",
    "options": {
      "A": "64",
      "B": "16",
      "C": "32",
      "D": "4",
      "E": "8"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bảng chân trị của mệnh đề gồm \\(k\\) biến phân biệt luôn có \\(2^k\\) dòng.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Các biến phân biệt xuất hiện là \\(p, q, r, s\\) (4 biến).</li>\n<li>Số dòng = \\(2^4 = 16\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm số lần xuất hiện (7 chữ cái \\(\\to\\) 64):</strong> Chỉ đếm số biến <em>khác nhau</em> (4 biến), không đếm lặp lại!</li>\n</ul>"
  },
  {
    "id": 369,
    "code": "[C1-QUA-03]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Phủ định mệnh đề có lượng từ và phép tương đương.",
    "cheat": "• Đảo lượng từ: <code>∃x ∀y</code> \\(\\to\\) <strong><code>∀x ∃y</code></strong><br>• Phủ định tương đương: <code>¬(A ↔ B) ≡ (A ⊕ B)</code><br>\\(\\implies\\) <strong><code>∀x ∃y (P(x, y) ⊕ ¬Q(x, y))</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>negation</span> of</p><p>\\[\\exists x \\forall y (P(x, y) \\leftrightarrow \\neg Q(x, y))\\]</p><p>(i) \\(\\forall x \\exists y (P(x, y) \\leftrightarrow \\neg Q(x, y))\\)<br>(ii) \\(\\exists x \\forall y (P(x, y) \\oplus \\neg Q(x, y))\\)<br>(iii) \\(\\forall x \\exists y (P(x, y) \\oplus \\neg Q(x, y))\\)<br>(iv) \\(\\exists x \\forall y (P(x, y) \\leftrightarrow Q(x, y))\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>phủ định</span> của mệnh đề \\(\\exists x \\forall y (P(x, y) \\leftrightarrow \\neg Q(x, y))\\)</p>",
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
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Luật De Morgan lượng từ: \\(\\neg(\\exists x \\forall y\\, F) \\equiv \\forall x \\exists y (\\neg F)\\).</li>\n<li>Phủ định của phép tương đương là phép XOR: \\(\\neg(A \\leftrightarrow B) \\equiv A \\oplus B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Đổi \\(\\exists x \\forall y\\) thành \\(\\forall x \\exists y\\).</li>\n<li>Phủ định \\(P(x, y) \\leftrightarrow \\neg Q(x, y)\\) thành \\(P(x, y) \\oplus \\neg Q(x, y)\\).</li>\n<li>Khớp <strong>(iii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy giữ nguyên lượng từ hoặc giữ nguyên dấu \\(\\leftrightarrow\\):</strong> Phải phủ định đồng thời cả lượng từ lẫn biểu thức lõi!</li>\n</ul>"
  },
  {
    "id": 370,
    "code": "[C1-INF-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Nhận diện quy tắc suy diễn KHÔNG hợp lệ (ngụy biện).",
    "cheat": "Soi 4 câu:<br>• (i) Modus Ponens (Đúng)<br>• <strong>(ii)</strong> Biết <code>¬Q</code> và <code>P → Q</code> mà suy ra <code>P</code> là <strong>SAI</strong> (đáng lẽ phải suy ra <code>¬P</code> theo Modus Tollens!)<br>• (iii) Disjunctive Syllogism (Đúng)<br>• (iv) Conjunction (Đúng)<br><strong>Chọn B</strong>!",
    "q": "<p>Which statement(s) in the following is <span class='kw' data-k='1'>NOT</span> a <span class='kw' data-k='2'>rule of inference</span>?</p><p>(i) If you know \\(P\\) and \\(P \\to Q\\), you may write down \\(Q\\).<br>(ii) If you know \\(\\neg Q\\) and \\(P \\to Q\\), you may write down \\(P\\).<br>(iii) If you know \\((P \\lor Q)\\) and \\(\\neg P\\), you may write down \\(Q\\).<br>(iv) If you know \\(P\\) and \\(Q\\), you may write down \\(P \\land Q\\).</p>",
    "viQ": "<p>Phát biểu nào sau đây <span class='kw' data-k='1'>KHÔNG</span> phải là một <span class='kw' data-k='2'>quy tắc suy diễn</span>?</p>",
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
    "coreHtml": "<ul class=\"sol-list\">\n<li><em>Modus Tollens</em>: từ \\(\\neg Q\\) và \\(P \\to Q\\) suy ra \\(\\neg P\\) (không phải \\(P\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Modus Ponens — hợp lệ.</li>\n<li>(ii) Sai vì kết luận đúng phải là \\(\\neg P\\).</li>\n<li>(iii) Disjunctive Syllogism — hợp lệ.</li>\n<li>(iv) Conjunction — hợp lệ. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc thiếu dấu phủ định:</strong> Dễ lướt qua chữ <code>P</code> ở cuối câu (ii) tưởng là <code>¬P</code>.</li>\n</ul>"
  },
  {
    "id": 371,
    "code": "[C2-SET-03]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tính hiệu hai tập hợp \\(A - B\\) từ chuỗi bit.",
    "cheat": "• <code>A = 1010101010</code> \\(\\implies A = \\{0, 2, 4, 6, 8\\}\\)<br>• <code>B = 0101010101</code> \\(\\implies B = \\{1, 3, 5, 7, 9\\}\\)<br>Vì \\(A\\) và \\(B\\) rời nhau hoàn toàn nên \\(A - B = A = \\) <strong><code>{0, 2, 4, 6, 8}</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let \\(U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\\}\\). Let \\(A, B\\) be subsets of \\(U\\). The <span class='kw' data-k='1'>bit string representation</span> of \\(A\\) is <code>1010101010</code>, and the bit string representation of \\(B\\) is <code>0101010101</code>. Find the set <span class='kw' data-k='2'>\\(A - B\\)</span>.</p>",
    "viQ": "<p>Cho \\(U = \\{0..9\\}\\). <span class='kw' data-k='1'>Chuỗi bit biểu diễn</span> của \\(A\\) là <code>1010101010</code>, của \\(B\\) là <code>0101010101</code>. Tìm tập <span class='kw' data-k='2'>\\(A - B\\)</span>.</p>",
    "options": {
      "A": "{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}",
      "B": "{0, 2, 4, 6, 8}",
      "C": "{1, 3, 5, 7, 9}",
      "D": "The empty set",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "D": "Tập rỗng",
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(A - B\\) gồm các phần tử thuộc \\(A\\) nhưng không thuộc \\(B\\) (tương ứng phép bit <code>A &amp; ~B</code>).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A = \\{0, 2, 4, 6, 8\\}\\), \\(B = \\{1, 3, 5, 7, 9\\}\\).</li>\n<li>\\(A \\cap B = \\emptyset \\implies A - B = A = \\{0, 2, 4, 6, 8\\}\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm sang \\(A \\cap B\\):</strong> Câu 352 hỏi giao (ra tập rỗng), còn câu này hỏi hiệu \\(A - B\\) (ra chính \\(A\\))!</li>\n</ul>"
  },
  {
    "id": 372,
    "code": "[C6-CNT-04]",
    "codeNote": "",
    "chapterTitle": "Chương 6 - Đếm (<em>Counting</em>)",
    "topic": "Đếm số phép nhân (<em>Multiplications</em>) trong vòng lặp lồng nhau.",
    "cheat": "Số lần lặp của 3 vòng <code>for</code> với \\(n = 5\\): \\(5 \\times 6 \\times 7 = 210\\) lần. Trong thân vòng lặp có câu lệnh <code>p := i*j*k</code> chứa <strong>2 phép nhân</strong> \\(\\implies 210 \\times 2 = \\mathbf{420}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>algorithm</span></p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure product(n: integer)\np:=0;\nfor i:=1 to n do\n    for j:=1 to (n+1) do\n        for k:=1 to (n+2) do\n            p:=i*j*k;\nPrint(p)</pre>\n<p>How many <span class='kw' data-k='2'>multiplications</span> are used if \\(n = 5\\)?</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán</span> trên. Có bao nhiêu <span class='kw' data-k='2'>phép nhân</span> được thực hiện nếu \\(n = 5\\)?</p>",
    "options": {
      "A": "420",
      "B": "210",
      "C": "125",
      "D": "250"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tổng số phép nhân = (số lần lặp vòng <code>i</code>) \\(\\times\\) (số lần lặp vòng <code>j</code>) \\(\\times\\) (số lần lặp vòng <code>k</code>) \\(\\times\\) (số dấu <code>*</code> trong thân vòng lặp).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(n = 5\\): số lần lặp là \\(5 \\times 6 \\times 7 = 210\\).</li>\n<li>Mỗi lần thực hiện <code>i*j*k</code> dùng \\(2\\) phép nhân.</li>\n<li>Tổng = \\(210 \\times 2 = 420\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên nhân 2 ở lệnh <code>i*j*k</code> (chọn 210 ở B):</strong> Biểu thức <code>i*j*k</code> có tới <em>2</em> phép nhân chứ không phải 1!</li>\n</ul>"
  },
  {
    "id": 373,
    "code": "[C5-SEQ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Sequences</em>)",
    "topic": "Tìm định nghĩa đệ quy cho dãy \\(a_n = 1 + (-1)^n\\).",
    "cheat": "Dãy \\(a_n = 1 + (-1)^n\\) bắt đầu từ \\(n = 0\\) là: <code>2, 0, 2, 0, 2, 0, ...</code><br>• <strong>(ii)</strong> \\(a_0 = 2, a_1 = 0, a_n = a_{n-2}\\) cho ra đúng <code>2, 0, 2, 0...</code>! <strong>Chọn A</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the <span class='kw' data-k='2'>sequence</span></p><p>\\(\\{a_n = 1 + (-1)^n\\}, \\; n = 0, 1, 2, \\dots\\)</p><p>(i) \\(a_0 = 0, a_1 = 2, a_n = a_{n-2}\\) for \\(n > 1\\)<br>(ii) \\(a_0 = 2, a_1 = 0, a_n = a_{n-2}\\) for \\(n > 1\\)<br>(iii) \\(a_0 = 2, a_n = a_{n-1} - 2\\) for \\(n > 0\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho <span class='kw' data-k='2'>dãy số</span> \\(\\{a_n = 1 + (-1)^n\\}, \\; n = 0, 1, 2, \\dots\\)</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "None of the other choices is correct",
      "D": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính 2 số hạng đầu \\(a_0, a_1\\) để chọn đúng điều kiện khởi tạo, rồi kiểm tra quy luật lặp lại.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(a_0 = 1 + (-1)^0 = 2\\), \\(a_1 = 1 + (-1)^1 = 0\\).</li>\n<li>Dãy tuần hoàn chu kỳ 2 nên \\(a_n = a_{n-2}\\) với \\(n > 1\\), khớp <strong>(ii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đảo ngược \\(a_0\\) và \\(a_1\\) (chọn (i)):</strong> Nhớ \\((-1)^0 = +1\\) nên \\(a_0 = 2\\), không phải 0.</li>\n</ul>"
  },
  {
    "id": 374,
    "code": "[C2-SET-04]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Kiểm tra đẳng thức phép toán tập hợp.",
    "cheat": "• <strong>(i)</strong> Bỏ khỏi \\(A\\) phần chung với \\(B\\) (\\(A \\cap B\\)) chính là lấy phần thuộc \\(A\\) không thuộc \\(B\\): \\(A \\setminus B\\) (Đúng!)<br>• <strong>(ii)</strong> \\(A \\setminus (A \\cup B) = \\emptyset \\ne A \\setminus B\\) (Sai!)<br><strong>Chọn A</strong>!",
    "q": "<p>(See picture)<br>Which <span class='kw' data-k='1'>statement</span> is <span class='kw' data-k='2'>true</span> for all sets \\(A\\) and \\(B\\)?</p><p>(i) \\(A \\setminus (A \\cap B) = A \\setminus B\\)<br>(ii) \\(A \\setminus (A \\cup B) = A \\setminus B\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Phát biểu</span> nào <span class='kw' data-k='2'>đúng</span> với mọi tập hợp \\(A\\) và \\(B\\)?</p><p>(i) \\(A \\setminus (A \\cap B) = A \\setminus B\\)<br>(ii) \\(A \\setminus (A \\cup B) = A \\setminus B\\)</p>",
    "options": {
      "A": "Only (i)",
      "B": "Only (ii)",
      "C": "Both (i) and (ii)",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "Chỉ (i)",
      "B": "Chỉ (ii)",
      "C": "Cả (i) và (ii)",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Vì mọi phần tử của \\(A\\) bị loại khỏi \\(A \\setminus B\\) đều phải nằm trong \\(A \\cap B\\), nên \\(A \\setminus (A \\cap B) = A \\setminus B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Đúng với mọi \\(A, B\\).</li>\n<li>(ii) Sai vì \\(A \\subseteq A \\cup B \\implies A \\setminus (A \\cup B) = \\emptyset\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo vẽ biểu đồ Venn:</strong> Vẽ 2 vòng tròn giao nhau là thấy ngay phần trăng khuyết bên trái chính là \\(A \\setminus (A \\cap B)\\).</li>\n</ul>"
  },
  {
    "id": 375,
    "code": "[C5-IND-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Induction</em>)",
    "topic": "Viết mệnh đề cần chứng minh ở bước quy nạp (<em>Inductive Step</em>).",
    "cheat": "Giả sử \\(P(k)\\) đúng, bước quy nạp cần chứng minh <strong>\\(P(k+1)\\)</strong>! Thay \\(n = k + 1\\) vào công thức:<br>• Số hạng cuối vế trái: \\((2(k+1)+1)^2 = \\mathbf{(2k+3)^2}\\)<br>• Vế phải: \\(\\frac{(k+2)(2k+3)(2k+5)}{3}\\)<br>Khớp ngay <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(P(n)\\) be the statement that</p><p>\\[1^2 + 3^2 + 5^2 + \\dots + (2n + 1)^2 = \\frac{(n+1)(2n+1)(2n+3)}{3}\\]</p><p>for the nonnegative integer \\(n\\). For a proof by <span class='kw' data-k='1'>mathematical induction</span>, assume that \\(P(k)\\) is true for some integer \\(k \\ge 0\\). What do you need to prove in the <span class='kw' data-k='2'>inductive step</span>?</p><p>(i) \\(1^2 + 3^2 + 5^2 + \\dots + (2k + 1)^2 = \\frac{(k+1)(2k+1)(2k+3)}{3}\\)<br>(ii) \\(1^2 + 3^2 + 5^2 + \\dots + (2k - 1)^2 = \\frac{k(2k-1)(2n+1)}{3}\\)<br>(iii) \\(1^2 + 3^2 + 5^2 + \\dots + (2k + 3)^2 = \\frac{(k+2)(2k+3)(2k+5)}{3}\\)</p>",
    "viQ": "<p>Cho mệnh đề \\(P(n)\\) như trên. Trong chứng minh bằng <span class='kw' data-k='1'>quy nạp toán học</span>, giả sử \\(P(k)\\) đúng với \\(k \\ge 0\\), ta cần chứng minh điều gì ở <span class='kw' data-k='2'>bước quy nạp</span>?</p>",
    "options": {
      "A": "(iii)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "(i)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Bước quy nạp chứng minh \\(P(k) \\implies P(k + 1)\\), tức thay mọi chữ \\(n\\) trong \\(P(n)\\) bằng \\(k + 1\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thay \\(n = k + 1\\) vào \\(2n + 1\\) được \\(2k + 3\\).</li>\n<li>Thay \\(n = k + 1\\) vào vế phải được \\(\\frac{(k+2)(2k+3)(2k+5)}{3}\\).</li>\n<li>Khớp đúng <strong>(iii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (i):</strong> Câu (i) chính là giả thiết quy nạp \\(P(k)\\), không phải điều cần chứng minh \\(P(k+1)\\)!</li>\n</ul>"
  },
  {
    "id": 376,
    "code": "[C11-MAR-05]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Tính chiều cao lớn nhất của cây nhị phân đầy đủ có 101 đỉnh.",
    "cheat": "Cây nhị phân đầy đủ có \\(n = 101\\) đỉnh \\(\\implies 101 = 2i + 1 \\implies i = \\mathbf{50}\\) đỉnh trong! Để chiều cao lớn nhất, xếp các đỉnh trong thành một dây lệch hẳn về một phía (mỗi tầng chỉ có 1 đỉnh trong và 1 lá) \\(\\implies h_{\\max} = i = \\mathbf{50}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>maximum height</span> of a <span class='kw' data-k='2'>full binary tree</span> with <span class='kw' data-k='3'>101 vertices</span>?</p>",
    "viQ": "<p><span class='kw' data-k='1'>Chiều cao lớn nhất</span> của một <span class='kw' data-k='2'>cây nhị phân đầy đủ</span> có <span class='kw' data-k='3'>101 đỉnh</span> là bao nhiêu?</p>",
    "options": {
      "A": "50",
      "B": "100",
      "C": "6",
      "D": "101",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Cây nhị phân đầy đủ có \\(n = 2i + 1\\) đỉnh (với \\(i\\) là số đỉnh trong).</li>\n<li>Chiều cao lớn nhất đạt được khi mỗi đỉnh trong đều có ít nhất một con là đỉnh trong kế tiếp (tạo thành chuỗi dài nhất), khi đó \\(h_{\\max} = i = \\frac{n - 1}{2}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Số đỉnh trong: \\(i = \\frac{101 - 1}{2} = 50\\).</li>\n<li>Chiều cao tối đa = \\(50\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm với cây thường (<code>n - 1 = 100</code>):</strong> Cây <em>nhị phân đầy đủ</em> bắt buộc mỗi đỉnh trong phải có đủ 2 con, nên không thể kéo thẳng 101 đỉnh thành 1 đường dài 100 được!</li>\n</ul>"
  },
  {
    "id": 377,
    "code": "[C2-SET-04]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Sets</em>)",
    "topic": "Tìm lại hai tập hợp \\(A, B\\) khi biết \\(A - B\\), \\(B - A\\) và \\(A \\cap B\\).",
    "cheat": "• \\(A = (A - B) \\cup (A \\cap B) = \\{1, 4, 5, 8\\} \\cup \\{3, 9\\} = \\{1, 3, 4, 5, 8, 9\\}\\)<br>• \\(B = (B - A) \\cup (A \\cap B) = \\{2, 7, 10\\} \\cup \\{3, 9\\} = \\{2, 3, 7, 9, 10\\}\\)<br>Khớp ngay <strong>E</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find the sets</span> \\(A\\) and \\(B\\) if <span class='kw' data-k='2'>\\(A - B = \\{1, 4, 5, 8\\}, B - A = \\{2, 7, 10\\}\\)</span>, and \\(A \\cap B = \\{3, 9\\}\\).</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm hai tập hợp</span> \\(A\\) và \\(B\\) biết <span class='kw' data-k='2'>\\(A - B = \\{1, 4, 5, 8\\}, B - A = \\{2, 7, 10\\}\\)</span>, và \\(A \\cap B = \\{3, 9\\}\\).</p>",
    "options": {
      "A": "\\(A = \\{2, 7, 10\\}, B = \\{1, 4, 5, 8\\}\\)",
      "B": "None of the other choices is correct",
      "C": "\\(A = \\{1, 4, 5, 8\\}, B = \\{2, 7, 10\\}\\)",
      "D": "\\(A = \\{1, 2, 4, 5, 7, 8, 10\\}, B = \\{2, 3, 7, 9, 10\\}\\)",
      "E": "\\(A = \\{1, 3, 4, 5, 8, 9\\}, B = \\{2, 3, 7, 9, 10\\}\\)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(A = (A - B) \\cup (A \\cap B)\\) và \\(B = (B - A) \\cup (A \\cap B)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(A = \\{1, 4, 5, 8\\} \\cup \\{3, 9\\} = \\{1, 3, 4, 5, 8, 9\\}\\).</li>\n<li>\\(B = \\{2, 7, 10\\} \\cup \\{3, 9\\} = \\{2, 3, 7, 9, 10\\}\\). <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy quên hợp thêm phần giao \\(\\{3, 9\\}\\):</strong> Chọn nhầm C là thiếu mất phần giao chung của \\(A\\) và \\(B\\).</li>\n</ul>"
  },
  {
    "id": 378,
    "code": "[C5-REC-01]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính giá trị hàm đệ quy chia 5.",
    "cheat": "Thế 2 nấc:<br>• \\(f(5) = f(1) + \\frac{5^2}{3} = 3 + \\frac{25}{3} = \\frac{34}{3}\\)<br>• \\(f(25) = f(5) + \\frac{25^2}{3} = \\frac{34}{3} + \\frac{625}{3} = \\mathbf{\\frac{659}{3}}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p><span class='kw' data-k='1'>Find</span> \\(f(25)\\) if \\(f(1) = 3\\) and <span class='kw' data-k='2'>\\(f(n) = f(n/5) + n^2/3\\)</span>.</p>",
    "viQ": "<p><span class='kw' data-k='1'>Tìm</span> \\(f(25)\\) biết \\(f(1) = 3\\) và <span class='kw' data-k='2'>\\(f(n) = f(n/5) + n^2/3\\)</span>.</p>",
    "options": {
      "A": "784/3",
      "B": "659/3",
      "C": "34/3",
      "D": "3",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thay lần lượt \\(n = 5\\) và \\(n = 25\\) vào hệ thức \\(f(n) = f(n/5) + n^2/3\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(5) = 3 + 25/3 = 34/3\\).</li>\n<li>\\(f(25) = 34/3 + 625/3 = 659/3\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dừng sớm ở \\(f(5) = 34/3\\):</strong> Chú ý đề hỏi \\(f(25)\\).</li>\n</ul>"
  },
  {
    "id": 379,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ phủ định của phép hội.",
    "cheat": "\"Có một sinh viên <strong>chưa qua</strong> (Discrete Math <strong>và</strong> Calculus)\" \\(\\iff \\exists x\\, \\neg(P(x) \\land Q(x)) \\equiv\\) <strong><code>∃x(¬P(x) ∨ ¬Q(x))</code></strong> (De Morgan!) \\(\\implies\\) <strong>(ii)</strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(P(x)\\) be the statement \"\\(x\\) passed Discrete Mathematics\", \\(Q(x)\\) be the statement \"\\(x\\) passed Calculus\".</p><p><span class='kw' data-k='1'>Translate</span> the sentence into a <span class='kw' data-k='2'>logical expression</span></p><p><em>\"Some student has not passed Discrete Mathematics and Calculus\".</em></p><p>(i) \\(\\exists x(\\neg P(x) \\land \\neg Q(x))\\)<br>(ii) \\(\\exists x(\\neg P(x) \\lor \\neg Q(x))\\)<br>(iii) \\(\\forall x(\\neg P(x) \\land \\neg Q(x))\\)<br>(iv) \\(\\forall x(\\neg P(x) \\lor \\neg Q(x))\\)</p>",
    "viQ": "<p>Cho \\(P(x)\\): \"\\(x\\) qua môn Toán rời rạc\", \\(Q(x)\\): \"\\(x\\) qua môn Giải tích\". <span class='kw' data-k='1'>Dịch</span> câu sau sang <span class='kw' data-k='2'>biểu thức logic</span>: <em>\"Có sinh viên chưa qua (cả) Toán rời rạc và Giải tích\"</em>.</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "(iv)",
      "D": "(i)",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\"Chưa qua A và B\" mang nghĩa phủ định của việc qua cả hai: \\(\\neg(P(x) \\land Q(x)) \\equiv \\neg P(x) \\lor \\neg Q(x)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><em>Some student</em> \\(\\to \\exists x\\).</li>\n<li><em>has not passed (DM and Calculus)</em> \\(\\to \\neg(P(x) \\land Q(x)) \\equiv \\neg P(x) \\lor \\neg Q(x)\\).</li>\n<li>Ghép lại được \\(\\exists x(\\neg P(x) \\lor \\neg Q(x))\\), khớp <strong>(ii)</strong>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (i) \\(\\neg P(x) \\land \\neg Q(x)\\):</strong> Trong tiếng Anh, \"not passed A and B\" là phủ định phép hội (dùng De Morgan thành <code>∨</code>), khác với \"passed neither A nor B\" (mới dùng <code>∧</code>).</li>\n</ul>"
  },
  {
    "id": 380,
    "code": "[C10-EUL-03]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Xét tồn tại chu trình Euler, đường đi Hamilton, đường đi Euler từ dãy bậc.",
    "cheat": "Soi dãy bậc <code>[2, 2, 2, 3, 1, 0]</code>:<br>• <strong>(i) Sai:</strong> Có bậc lẻ (<code>3, 1</code>) nên không thể có chu trình Euler.<br>• <strong>(ii) Sai:</strong> Có đỉnh cô lập bậc <code>0</code> nên mọi đồ thị đều <strong>không liên thông</strong>, không thể có đường đi Hamilton.<br>• <strong>(iii) Sai:</strong> Thành phần 5 đỉnh <code>[3, 2, 2, 2, 1]</code> vẽ được đồ thị liên thông có đúng 2 đỉnh bậc lẻ (ví dụ \\(C_4\\) gắn thêm 1 lá) nên đi hết toàn bộ cạnh bằng <strong>đường đi Euler</strong> được (đỉnh bậc 0 không có cạnh)!<br>Cả 3 đều sai \\(\\implies\\) <strong><code>None of the other choices</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(S\\) be the set of all graphs with <span class='kw' data-k='1'>degree sequence</span> \\([2, 2, 2, 3, 1, 0]\\).</p><p>Which of the following is TRUE:</p><p>(i) \\(\\exists G \\in S : G\\) has an <span class='kw' data-k='2'>Euler circuit</span><br>(ii) \\(\\exists G \\in S : G\\) has a <span class='kw' data-k='3'>Hamilton path</span><br>(iii) \\(\\forall G \\in S : G\\) has no Euler paths</p>",
    "viQ": "<p>Gọi \\(S\\) là tập các đồ thị có <span class='kw' data-k='1'>dãy bậc</span> \\([2, 2, 2, 3, 1, 0]\\). Phát biểu nào ĐÚNG: (i) có <span class='kw' data-k='2'>chu trình Euler</span>; (ii) có <span class='kw' data-k='3'>đường đi Hamilton</span>; (iii) mọi \\(G \\in S\\) không có đường đi Euler?</p>",
    "options": {
      "A": "(ii)",
      "B": "(i)",
      "C": "None of the other choices",
      "D": "(iii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đường đi Hamilton bắt buộc đi qua <strong>mọi đỉnh</strong> nên đồ thị có đỉnh bậc 0 không bao giờ có đường đi Hamilton.</li>\n<li>Đường đi Euler chỉ cần đi qua <strong>mọi cạnh</strong> đúng 1 lần; các đỉnh cô lập (bậc 0) không ảnh hưởng đến sự tồn tại của đường đi Euler.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai vì có 2 đỉnh bậc lẻ (<code>3, 1</code>).</li>\n<li>(ii) Sai vì có đỉnh cô lập bậc <code>0</code>.</li>\n<li>(iii) Sai vì ta dựng được đồ thị \\(G \\in S\\) gồm \\(C_4\\) nối thêm 1 đỉnh treo (bậc <code>3,2,2,2,1</code>) và 1 đỉnh cô lập bậc <code>0</code> — đồ thị này có đường đi Euler.</li>\n<li>Không câu nào đúng \\(\\implies\\) <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy tưởng đỉnh bậc 0 cũng cấm luôn đường đi Euler (chọn (iii)):</strong> Khác với Hamilton (đi qua mọi <em>đỉnh</em>), Euler chỉ yêu cầu đi qua mọi <em>cạnh</em>!</li>\n</ul>"
  },
  {
    "id": 381,
    "code": "[C3-ALG-03]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Chạy tay thuật toán tìm kiếm nhị phân (<em>Binary Search</em>) sau lần chia thứ 2.",
    "cheat": "Mảng 8 phần tử: <code>[2, 4, 5, 7, 8, 9, 10, 13]</code>, tìm <code>x = 8</code>:<br>• Ban đầu: <code>i=1, j=8</code>.<br>• <strong>Chia lần 1:</strong> <code>m = ⌊(1+8)/2⌋ = 4</code> (<code>a₄ = 7 &lt; 8</code>) \\(\\implies\\) lấy nửa phải <code>i=5, j=8</code>: <code>[8, 9, 10, 13]</code>.<br>• <strong>Chia lần 2:</strong> <code>m = ⌊(5+8)/2⌋ = 6</code> (<code>a₆ = 9 ≥ 8</code>) \\(\\implies\\) lấy nửa trái <code>i=5, j=6</code>: <strong><code>8, 9</code></strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Given the <span class='kw' data-k='1'>Binary search algorithm</span> (See picture)</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">Procedure Binarysearch(a₁&lt;a₂&lt;...&lt;aₙ, x: integer)\ni:=1\nj:=n\nwhile (i&lt;j)\n    m:=⌊(i + j) / 2⌋\n    if x &gt; aₘ then i:= m+1\n    else j:=m\nif x = aᵢ then location:= 1\nelse location:= 0</pre>\n<p>If input = <code>2, 4, 5, 7, 8, 9, 10, 13</code> and \\(x = 8\\), after the <span class='kw' data-k='2'>second time of dividing</span> into sublists, the sublist to be considered is ___</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>thuật toán tìm kiếm nhị phân</span>. Với đầu vào <code>2, 4, 5, 7, 8, 9, 10, 13</code> và \\(x = 8\\), sau <span class='kw' data-k='2'>lần chia đôi thứ hai</span>, danh sách con được xét là gì?</p>",
    "options": {
      "A": "5, 7, 8",
      "B": "7, 8",
      "C": "8, 9",
      "D": "8, 9, 10"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo dõi chính xác hai chỉ số <code>i</code> và <code>j</code> qua từng lần chia <code>m = ⌊(i + j) / 2⌋</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Ban đầu: <code>i = 1, j = 8</code>.</li>\n<li>Lần 1: <code>m = ⌊9/2⌋ = 4</code>, <code>a₄ = 7</code>. Vì <code>8 &gt; 7</code> \\(\\to\\) <code>i = 5, j = 8</code> (<code>8, 9, 10, 13</code>).</li>\n<li>Lần 2: <code>m = ⌊13/2⌋ = 6</code>, <code>a₆ = 9</code>. Vì <code>8 ≤ 9</code> \\(\\to\\) <code>j = 6, i = 5</code> (<code>8, 9</code>). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy gán <code>j := m - 1</code>:</strong> Trong mã giả Rosen này, nhánh <code>else</code> gán <code>j := m</code> (giữ lại cả <code>aₘ = 9</code> vào danh sách con)!</li>\n</ul>"
  },
  {
    "id": 382,
    "code": "[C1-LOG-06]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Kiểm tra mệnh đề hằng đúng (<em>Tautology</em>).",
    "cheat": "• <strong>(i) <code>(p ∧ q) → (p → q)</code></strong>: khi vế trái <code>p ∧ q</code> đúng thì cả <code>p, q</code> đều đúng, nên vế phải <code>p → q</code> chắc chắn đúng! Không bao giờ xảy ra <code>T → F</code> \\(\\implies\\) <strong>Hằng đúng</strong>!<br>• <strong>(ii)</strong> Thử <code>p=T, q=F</code>: <code>(T ∨ F) → (T → F)</code> ra <code>T → F = F</code> (Loại).<br><strong>Chọn A</strong>!",
    "q": "<p>Which of the following is a <span class='kw' data-k='1'>tautology</span>?</p><p>i. \\((p \\land q) \\to (p \\to q)\\)<br>ii. \\((p \\lor q) \\to (p \\to q)\\)</p>",
    "viQ": "<p>Mệnh đề nào sau đây là <span class='kw' data-k='1'>hằng đúng</span>?</p><p>i. \\((p \\land q) \\to (p \\to q)\\)<br>ii. \\((p \\lor q) \\to (p \\to q)\\)</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "None of the other choices is correct",
      "D": "Both (i) and (ii)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng",
      "D": "Cả (i) và (ii)"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Phép kéo theo \\(A \\to B\\) chỉ sai khi \\(A = T\\) và \\(B = F\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Nếu \\(p \\land q = T\\) thì \\(p = T, q = T \\implies p \\to q = T\\). Vậy không bao giờ có \\(T \\to F\\) \\(\\implies\\) hằng đúng.</li>\n<li>(ii) Với \\(p = T, q = F\\): \\((T \\lor F) \\to (T \\to F) \\equiv T \\to F \\equiv F\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo kiểm tra nhanh hằng đúng dạng \\(A \\to B\\):</strong> Chỉ cần thử ép \\(B = F\\) rồi kiểm xem \\(A\\) có thể bằng \\(T\\) hay không!</li>\n</ul>"
  },
  {
    "id": 383,
    "code": "[C5-REC-04]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tính đầu ra thuật toán đệ quy với giá trị cơ sở âm.",
    "cheat": "Base case <code>f(1) = -1</code>! Nhân dồn tới 5: \\(f(5) = (-1) \\times 2 \\times 3 \\times 4 \\times 5 = -5! = \\mathbf{-120}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>output</span> of the <span class='kw' data-k='2'>recursive algorithm</span> if input \\(n = 5\\).</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure TT(n: integer);\nIf n=1 then f(1):= - 1\nelse f(n):=f(n-1)*n;</pre>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>đầu ra</span> của <span class='kw' data-k='2'>thuật toán đệ quy</span> nếu đầu vào \\(n = 5\\).</p>",
    "options": {
      "A": "-120",
      "B": "-240",
      "C": "0",
      "D": "120",
      "E": "240"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Tính từ điều kiện dừng \\(f(1) = -1\\) nhân lần lượt với \\(2, 3, 4, 5\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(f(1) = -1 \\to f(2) = -2 \\to f(3) = -6 \\to f(4) = -24 \\to f(5) = -120\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhìn sót dấu trừ ở <code>f(1) := - 1</code>:</strong> Chọn nhầm <code>120</code> (D) là mất dấu trừ!</li>\n</ul>"
  },
  {
    "id": 384,
    "code": "[C10-DIJ-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Tìm khoảng cách ngắn nhất từ \\(A\\) đến \\(G\\).",
    "cheat": "Đi từ <code>A → B (4) → E (4+5=9) → F (9+3=12) → G (12+7=<strong>19</strong>)</code>!<br>Kiểm tra nhánh khác: <code>A-C-F-G = 8+5+7 = 20</code>; <code>A-B-D-G = 4+9+8 = 21</code> \\(\\implies\\) ngắn nhất = <strong><code>19</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>What is the <span class='kw' data-k='1'>shortest distance</span> between <code>A</code> and <code>G</code>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"310\" height=\"175\" viewBox=\"0 0 310 175\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.8\" fill=\"none\">\n    <line x1=\"30\" y1=\"88\" x2=\"145\" y2=\"35\"/><line x1=\"30\" y1=\"88\" x2=\"138\" y2=\"148\"/>\n    <line x1=\"145\" y1=\"35\" x2=\"138\" y2=\"148\"/>\n    <line x1=\"145\" y1=\"35\" x2=\"235\" y2=\"52\"/><line x1=\"145\" y1=\"35\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"138\" y1=\"148\" x2=\"235\" y2=\"52\"/><line x1=\"138\" y1=\"148\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"235\" y1=\"52\" x2=\"230\" y2=\"128\"/>\n    <line x1=\"235\" y1=\"52\" x2=\"285\" y2=\"100\"/><line x1=\"230\" y1=\"128\" x2=\"285\" y2=\"100\"/>\n  </g>\n  <g fill=\"#0f172a\">\n    <circle cx=\"30\" cy=\"88\" r=\"3\"/><circle cx=\"145\" cy=\"35\" r=\"3\"/><circle cx=\"138\" cy=\"148\" r=\"3\"/>\n    <circle cx=\"235\" cy=\"52\" r=\"3\"/><circle cx=\"230\" cy=\"128\" r=\"3\"/><circle cx=\"285\" cy=\"100\" r=\"3\"/>\n  </g>\n  <g font-family=\"serif\" font-size=\"15\" fill=\"#0f172a\">\n    <text x=\"15\" y=\"88\">A</text><text x=\"142\" y=\"22\">B</text><text x=\"135\" y=\"166\">C</text>\n    <text x=\"236\" y=\"42\">D</text><text x=\"200\" y=\"95\">E</text><text x=\"227\" y=\"146\">F</text><text x=\"291\" y=\"103\">G</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" fill=\"#0f172a\">\n    <text x=\"78\" y=\"55\">4</text><text x=\"72\" y=\"130\">8</text><text x=\"147\" y=\"94\">6</text>\n    <text x=\"188\" y=\"37\">9</text><text x=\"182\" y=\"70\">5</text><text x=\"202\" y=\"68\">4</text>\n    <text x=\"172\" y=\"122\">6</text><text x=\"206\" y=\"114\">3</text><text x=\"186\" y=\"152\">5</text>\n    <text x=\"238\" y=\"92\">6</text><text x=\"266\" y=\"72\">8</text><text x=\"262\" y=\"128\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p><span class='kw' data-k='1'>Khoảng cách ngắn nhất</span> giữa <code>A</code> và <code>G</code> là bao nhiêu?</p>",
    "options": {
      "A": "18",
      "B": "19",
      "C": "20",
      "D": "21"
    },
    "viOptions": {},
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Áp dụng thuật toán Dijkstra từ <code>A</code> tới <code>G</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>A(0)</code> \\(\\to\\) <code>B(4)</code>, <code>C(8)</code>.</li>\n<li><code>B(4)</code> \\(\\to\\) <code>E(9)</code>, <code>D(13)</code>.</li>\n<li><code>E(9)</code> \\(\\to\\) <code>F(9+3=12)</code> (nhỏ hơn <code>C-F = 8+5 = 13</code>).</li>\n<li><code>F(12)</code> \\(\\to\\) <code>G(12+7=19)</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đi đường <code>A-C-F-G = 20</code>:</strong> Quên rằng đi qua <code>B → E → F</code> chỉ mất <code>4+5+3 = 12</code>, rẻ hơn <code>A-C-F = 13</code>!</li>\n</ul>"
  },
  {
    "id": 385,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Tìm mệnh đề lượng từ ĐÚNG trên tập số nguyên \\(\\mathbb{Z}\\).",
    "cheat": "Thử phản ví dụ <code>x = 0, 1</code>:<br>• (i) <code>x=1</code>: \\(1 > 2\\) (Sai)<br>• (ii) <code>x=0</code>: \\(0 > 0\\) (Sai)<br>• <strong>(iii) <code>∀x(x² ≥ x)</code></strong>: với mọi số nguyên \\(x\\), \\(x(x - 1) \\ge 0\\) luôn ĐÚNG (vì không có số nguyên nào nằm giữa 0 và 1)!<br>• (iv) <code>x=1</code>: \\(1 \\ge 2\\) (Sai)<br><strong>Chọn C</strong>!",
    "q": "<p>Assume that the <span class='kw' data-k='1'>domain</span> of \\(x\\) consists of all <span class='kw' data-k='2'>integer numbers</span>. Which proposition is <span class='kw' data-k='3'>true</span>?</p><p>(i) \\(\\forall x(x > 2x)\\)<br>(ii) \\(\\forall x(x > -x)\\)<br>(iii) \\(\\forall x(x^2 \\ge x)\\)<br>(iv) \\(\\forall x(x^2 \\ge 2x)\\)</p>",
    "viQ": "<p>Giả sử <span class='kw' data-k='1'>miền giá trị</span> của \\(x\\) là toàn bộ <span class='kw' data-k='2'>số nguyên</span>. Mệnh đề nào <span class='kw' data-k='3'>đúng</span>?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với mọi \\(x \\in \\mathbb{Z}\\), tích hai số nguyên liên tiếp \\(x(x - 1)\\) luôn không âm, tức \\(x^2 \\ge x\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i), (ii), (iv) đều sai tại \\(x = 0\\) hoặc \\(x = 1\\).</li>\n<li>(iii) Đúng với mọi số nguyên (âm: \\(x^2 > 0 > x\\); \\(x=0,1\\): \\(x^2 = x\\); \\(x \\ge 2\\): \\(x^2 > x\\)). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Lưu ý miền số nguyên vs số thực:</strong> Trên \\(\\mathbb{R}\\) thì \\(x^2 \\ge x\\) sai tại \\(x = 0.5\\), nhưng trên \\(\\mathbb{Z}\\) thì đúng hoàn toàn!</li>\n</ul>"
  },
  {
    "id": 386,
    "code": "[C2-FUN-02]",
    "codeNote": "",
    "chapterTitle": "Chương 2 - Hàm số &amp; Tập hợp (<em>Functions</em>)",
    "topic": "Kiểm tra tính đơn ánh (<em>One-to-One</em>) của hàm số trên tập \\(\\mathbb{N}\\).",
    "cheat": "Miền xác định là <strong>\\(N = \\{0, 1, 2, \\dots\\}\\)</strong> (không có số âm!!):<br>• \\(f(x) = x^2 + 1\\) đồng biến ngặt trên \\(N\\), không thể có \\((-x)^2 = x^2\\) vì không có số âm \\(\\implies\\) <strong>Đơn ánh</strong>!<br>• \\(g(x) = x + 1\\) cũng <strong>Đơn ánh</strong>!<br>\\(\\implies\\) Cả <strong><code>f and g</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(N = \\{0, 1, 2, \\dots\\}\\). Let \\(f, g\\) be two <span class='kw' data-k='1'>functions</span> from \\(N\\) to \\(N\\) with \\(f(x) = x^2 + 1\\) and \\(g(x) = x + 1\\). Which functions are <span class='kw' data-k='2'>one-to-one</span>?</p>",
    "viQ": "<p>Cho \\(N = \\{0, 1, 2, \\dots\\}\\). Xét hai <span class='kw' data-k='1'>hàm số</span> \\(f, g\\) từ \\(N\\) vào \\(N\\) với \\(f(x) = x^2 + 1\\) và \\(g(x) = x + 1\\). Hàm nào là <span class='kw' data-k='2'>đơn ánh</span>?</p>",
    "options": {
      "A": "f and g",
      "B": "g",
      "C": "f",
      "D": "None of the other choices is correct"
    },
    "viOptions": {
      "A": "f và g",
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Hàm \\(h\\) là đơn ánh khi \\(h(x_1) = h(x_2) \\implies x_1 = x_2\\) trên tập nguồn đang xét.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với \\(x_1, x_2 \\in N\\) (tất cả đều \\(\\ge 0\\)): \\(x_1^2 + 1 = x_2^2 + 1 \\implies x_1^2 = x_2^2 \\implies x_1 = x_2\\) (\\(f\\) đơn ánh).</li>\n<li>\\(x_1 + 1 = x_2 + 1 \\implies x_1 = x_2\\) (\\(g\\) đơn ánh). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm tập nguồn là \\(\\mathbb{Z}\\) rồi loại \\(f(x) = x^2 + 1\\):</strong> Nếu từ \\(\\mathbb{Z} \\to \\mathbb{Z}\\) thì \\(f(-1) = f(1)\\) không đơn ánh, nhưng ở đây tập nguồn là \\(N = \\{0, 1, 2, \\dots\\}\\) nên \\(f\\) hoàn toàn đơn ánh!</li>\n</ul>"
  },
  {
    "id": 387,
    "code": "[C4-GCD-03]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm UCLN (\\(\\gcd\\)) và BCNN (\\(\\operatorname{lcm}\\)) từ phân tích thừa số nguyên tố.",
    "cheat": "• <strong>GCD</strong> = lấy thừa số chung với số mũ <strong>NHỎ nhất</strong>: <code>29⁴ · 37¹⁴</code> \\(\\implies\\) <strong>(i) ĐÚNG</strong>.<br>• <strong>LCM</strong> = lấy mọi thừa số với số mũ <strong>LỚN nhất</strong>: <code>29⁵ · 37⁹⁰ · 3 · 11¹² · 17³</code> \\(\\implies\\) <strong>(iii) ĐÚNG</strong>.<br><strong>Chọn C</strong>!",
    "q": "<p>Let \\(m = 29^5 \\cdot 3 \\cdot 11^{12} \\cdot 37^{90}\\) and \\(n = 29^4 \\cdot 17^3 \\cdot 37^{14}\\). Choose the <span class='kw' data-k='1'>correct statements</span>:</p><p>(i) <span class='kw' data-k='2'>\\(\\gcd(m, n) = 29^4 \\cdot 37^{14}\\)</span><br>(ii) \\(\\gcd(m, n) = 29^5 \\cdot 37^{90}\\)<br>(iii) <span class='kw' data-k='3'>\\(\\operatorname{lcm}(m, n) = 29^5 \\cdot 37^{90} \\cdot 3 \\cdot 11^{12} \\cdot 17^3\\)</span></p>",
    "viQ": "<p>Cho \\(m = 29^5 \\cdot 3 \\cdot 11^{12} \\cdot 37^{90}\\) và \\(n = 29^4 \\cdot 17^3 \\cdot 37^{14}\\). Chọn <span class='kw' data-k='1'>các phát biểu đúng</span> về <span class='kw' data-k='2'>\\(\\gcd\\)</span> và <span class='kw' data-k='3'>\\(\\operatorname{lcm}\\)</span>.</p>",
    "options": {
      "A": "(i), (ii)",
      "B": "(ii), (iii)",
      "C": "(iii), (i)",
      "D": "(i)",
      "E": "(iii)",
      "F": "None of the other choices is correct"
    },
    "viOptions": {
      "F": "Không có lựa chọn nào đúng"
    },
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(\\gcd\\): lấy tích các thừa số nguyên tố với số mũ <strong>\\(\\min\\)</strong>.</li>\n<li>\\(\\operatorname{lcm}\\): lấy tích các thừa số nguyên tố với số mũ <strong>\\(\\max\\)</strong>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thừa số chung của \\(m\\) và \\(n\\) là 29 và 37 \\(\\implies \\gcd(m, n) = 29^4 \\cdot 37^{14}\\) (i đúng).</li>\n<li>Tập hợp các thừa số nguyên tố có mặt là \\(\\{3, 11, 17, 29, 37\\} \\implies \\operatorname{lcm}(m, n) = 29^5 \\cdot 37^{90} \\cdot 3 \\cdot 11^{12} \\cdot 17^3\\) (iii đúng). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo đọc thứ tự đáp án:</strong> Đáp án C ghi <code>(iii), (i)</code> hơi ngược thứ tự một chút, đừng nhìn nhầm thành A hay B!</li>\n</ul>"
  },
  {
    "id": 388,
    "code": "[C4-MOD-03]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Mã hóa thông điệp bằng hàm tuyến tính (<em>Affine Cipher</em>).",
    "cheat": "Đổi chữ sang số (<code>A=0, ..., Z=25</code>):<br>• <code>L = 11</code> \\(\\implies 7(11) + 3 = 80 \\equiv \\mathbf{2} \\pmod{26} =\\) <strong><code>C</code></strong>.<br>• <code>N = 13</code> \\(\\implies 7(13) + 3 = 94 \\equiv \\mathbf{16} \\pmod{26} =\\) <strong><code>Q</code></strong>.<br>Ghép lại: <strong><code>CQ</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Consider an <span class='kw' data-k='1'>encryption scheme</span> using the function \\(f(p) = 7p + 3 \\bmod 26\\).</p><p><span class='kw' data-k='2'>Encrypt</span> the message <code>\"LN\"</code></p>",
    "viQ": "<p>Xét một <span class='kw' data-k='1'>hệ mã hóa</span> dùng hàm \\(f(p) = 7p + 3 \\bmod 26\\). <span class='kw' data-k='2'>Mã hóa</span> thông điệp <code>\"LN\"</code>.</p>",
    "options": {
      "A": "AX",
      "B": "ZW",
      "C": "CX",
      "D": "CQ",
      "E": "ZG"
    },
    "viOptions": {},
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Quy ước bảng chữ cái tiếng Anh 0-indexed: <code>A=0, B=1, ..., L=11, N=13, ..., Q=16, ..., Z=25</code>.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>L (11)</code>: \\(7(11) + 3 = 80 = 3 \\cdot 26 + 2 \\implies 2\\) (<code>C</code>).</li>\n<li><code>N (13)</code>: \\(7(13) + 3 = 94 = 3 \\cdot 26 + 16 \\implies 16\\) (<code>Q</code>).</li>\n<li>Kết quả: <code>CQ</code>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đếm nhầm từ 1 (A=1):</strong> Trong mật mã học giáo trình Rosen, luôn đánh số từ <code>A = 0</code> đến <code>Z = 25</code>!</li>\n</ul>"
  },
  {
    "id": 389,
    "code": "[C11-EXP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Chuyển biểu thức trung tố sang hậu tố (<em>Postfix Notation</em>).",
    "cheat": "Đưa toán tử ra <strong>sau</strong> hai toán hạng từ ngoặc trong ra ngoài:<br>• <code>x * y</code> \\(\\to\\) <code>x y *</code><br>• <code>(x * y) + x</code> \\(\\to\\) <code>x y * x +</code><br>• <code>(...) / y</code> \\(\\to\\) <code>x y * x + y /</code><br>• <code>x + (...)</code> \\(\\to\\) <strong><code>x x y * x + y / +</code></strong> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>postfix notation</span> of the <span class='kw' data-k='2'>expression</span></p><p>\\(x + ((x * y + x) / y)\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>ký pháp hậu tố</span> của <span class='kw' data-k='2'>biểu thức</span> \\(x + ((x * y + x) / y)\\)</p>",
    "options": {
      "A": "\\(x\\; x\\; y\\; *\\; x\\; +\\; y\\; /\\; +\\)",
      "B": "\\(x\\; x\\; y\\; *\\; +\\; x\\; y\\; /\\; +\\)",
      "C": "None of the other choices is correct",
      "D": "\\(+\\; +\\; x\\; *\\; x\\; y\\; /\\; x\\; y\\)"
    },
    "viOptions": {
      "C": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Dạng hậu tố (<em>Postfix / RPN</em>): viết toán hạng trước, toán tử ngay phía sau theo đúng thứ tự ngoặc.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li><code>x * y</code> \\(\\to\\) <code>x y *</code>.</li>\n<li><code>x * y + x</code> \\(\\to\\) <code>x y * x +</code>.</li>\n<li><code>(x * y + x) / y</code> \\(\\to\\) <code>x y * x + y /</code>.</li>\n<li><code>x + (...)</code> \\(\\to\\) <code>x x y * x + y / +</code>. <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy thứ tự <code>+</code> và <code>x</code> ở B:</strong> <code>x * y + x</code> phải ra <code>x y * x +</code> chứ không phải <code>x y * + x</code>!</li>\n</ul>"
  },
  {
    "id": 390,
    "code": "[C10-EUL-01]",
    "codeNote": "",
    "chapterTitle": "Chương 10 - Đồ thị (<em>Graphs</em>)",
    "topic": "Điều kiện để đồ thị đầy đủ \\(K_n\\) KHÔNG có chu trình Euler.",
    "cheat": "Trong \\(K_n\\), mọi đỉnh đều có bậc <code>n - 1</code>. Để <strong>KHÔNG</strong> có chu trình Euler thì bậc phải <strong>LẺ</strong> \\(\\iff n - 1\\) lẻ \\(\\iff\\) <strong><code>n is even</code></strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>For which values of \\(n\\) does the graph <span class='kw' data-k='1'>\\(K_n\\)</span> have <span class='kw' data-k='2'>NO Euler circuits</span>?</p>",
    "viQ": "<p>Với giá trị nào của \\(n\\) thì đồ thị <span class='kw' data-k='1'>\\(K_n\\)</span> <span class='kw' data-k='2'>KHÔNG có chu trình Euler</span>?</p>",
    "options": {
      "A": "Any \\(n > 2\\)",
      "B": "\\(n\\) is odd",
      "C": "None of the other choices is correct",
      "D": "\\(n\\) is even"
    },
    "viOptions": {
      "A": "Mọi \\(n > 2\\)",
      "B": "\\(n\\) lẻ",
      "C": "Không có lựa chọn nào đúng",
      "D": "\\(n\\) chẵn"
    },
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Đồ thị đầy đủ \\(K_n\\) có bậc mọi đỉnh bằng \\(n - 1\\).</li>\n<li>\\(K_n\\) có chu trình Euler khi \\(n - 1\\) chẵn (tức \\(n\\) lẻ, \\(n \\ge 3\\)), và không có chu trình Euler khi \\(n - 1\\) lẻ (tức \\(n\\) chẵn).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khi \\(n\\) chẵn, bậc mọi đỉnh của \\(K_n\\) là \\(n - 1\\) (số lẻ) nên không tồn tại chu trình Euler. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy đọc thiếu chữ NO rồi chọn <code>n is odd</code> (B):</strong> Đọc kỹ từ khóa <em>NO Euler circuits</em>!</li>\n</ul>"
  },
  {
    "id": 391,
    "code": "[C3-CMP-01]",
    "codeNote": "",
    "chapterTitle": "Chương 3 - Thuật toán (<em>Algorithms</em>)",
    "topic": "Đánh giá độ phức tạp Big-O của phương pháp Horner.",
    "cheat": "Vòng lặp <code>for i := 1 to n</code> chạy đúng <code>n</code> lần, mỗi lần làm 1 phép nhân và 1 phép cộng (hằng số) \\(\\implies\\) <strong><code>O(n)</code></strong> \\(\\implies\\) <strong>(i)</strong> \\(\\implies\\) <strong>Chọn E</strong>!",
    "q": "<p>Give a <span class='kw' data-k='1'>big-O estimate</span> for the number of <span class='kw' data-k='2'>multiplications and additions</span> used in the following algorithm.</p>\n<pre class=\"code-box\" style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;font-size:13px;overflow-x:auto;\">procedure Horner(c, a₀, a₁, a₂, ..., aₙ: real numbers)\ny := aₙ\nfor i := 1 to n\n    y := y * c + aₙ₋ᵢ</pre>\n<p>Which of the following is the correct Big-O estimate?</p><p>• (i) \\(O(n)\\)<br>• (ii) \\(O(1)\\)<br>• (iii) \\(O(\\sqrt{n})\\)<br>• (iv) \\(O(\\log n)\\)</p>",
    "viQ": "<p>Đưa ra <span class='kw' data-k='1'>đánh giá Big-O</span> cho số <span class='kw' data-k='2'>phép nhân và phép cộng</span> trong thuật toán Horner trên.</p>",
    "options": {
      "A": "(iv)",
      "B": "None of the other choices is correct",
      "C": "(ii)",
      "D": "(iii)",
      "E": "(i)"
    },
    "viOptions": {
      "B": "Không có lựa chọn nào đúng"
    },
    "answer": "E",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán Horner tính giá trị đa thức bậc \\(n\\) chỉ bằng 1 vòng lặp tuyến tính độ dài \\(n\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Vòng lặp chạy \\(n\\) lần, mỗi lần thực hiện 1 phép nhân và 1 phép cộng \\(\\implies 2n\\) phép toán = \\(O(n)\\), khớp <strong>(i)</strong>. <strong>Chọn E</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo ghi nhớ:</strong> Chỉ có vòng lặp <code>1..n</code> đơn lẻ không lồng nhau và không nhân/chia bước nhảy thì luôn là \\(O(n)\\)!</li>\n</ul>"
  },
  {
    "id": 392,
    "code": "[C1-QUA-01]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Dịch câu lượng từ với phép tuyển loại (XOR).",
    "cheat": "• \"All students at your school...\" (trên miền mọi người): <code>∀x (C(x) → ...)</code> (dùng <code>→</code> chứ không dùng <code>∧</code>!)<br>• \"either play badminton or know Java, <em>but not both</em>\" \\(\\implies\\) phép XOR <strong><code>⊕</code></strong>!<br>\\(\\implies\\) <strong><code>∀x(C(x) → (P(x) ⊕ J(x)))</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(C(x)\\) be the statement \"\\(x\\) is a student in your school\", \\(P(x)\\) the statement \"\\(x\\) plays badminton\", \\(J(x)\\) the statement \"\\(x\\) knows the computer language Java.\" The domain for quantifiers consists of all people.</p><p><span class='kw' data-k='1'>Express</span> the sentence <em>\"All students at your school either play badminton or know Java, but not both.\"</em> in terms of \\(C(x), P(x), J(x)\\), quantifiers, and <span class='kw' data-k='2'>logical connectives</span>.</p><p>(i) \\(\\forall x(C(x) \\land (P(x) \\lor J(x)))\\)<br>(ii) \\(\\forall x(C(x) \\to (P(x) \\lor J(x)))\\)<br>(iii) \\(\\forall x(C(x) \\to (P(x) \\oplus J(x)))\\)<br>(iv) \\(\\forall x(C(x) \\land (P(x) \\oplus J(x)))\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Biểu diễn</span> câu <em>\"Mọi sinh viên trường bạn hoặc chơi cầu lông hoặc biết Java, nhưng không cả hai\"</em> bằng lượng từ và <span class='kw' data-k='2'>liên kết logic</span>.</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Với lượng từ phổ biến \\(\\forall x\\) trên miền rộng (tất cả mọi người), điều kiện thu hẹp miền (sinh viên trường bạn) luôn đi với phép kéo theo \\(\\to\\).</li>\n<li>\"Either A or B, but not both\" là phép tuyển loại \\(A \\oplus B\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Với mọi người \\(x\\): nếu \\(C(x)\\) đúng thì \\(P(x) \\oplus J(x)\\) đúng \\(\\implies \\forall x(C(x) \\to (P(x) \\oplus J(x)))\\).</li>\n<li>Khớp <strong>(iii)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy dùng \\(\\land\\) thay cho \\(\\to\\) ở (iv):</strong> \\(\\forall x(C(x) \\land \\dots)\\) khẳng định <em>tất cả mọi người trên thế giới</em> đều là sinh viên trường bạn!</li>\n</ul>"
  },
  {
    "id": 393,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Kiểm tra phần tử thuộc tập hợp xác định đệ quy.",
    "cheat": "Mỗi bước cộng thêm <code>(2, 3)</code> hoặc <code>(3, 2)</code>:<br>• Tổng \\(a + b\\) luôn chia hết cho 5 (loại ngay B: 13 và C: 17).<br>• Để có tổng 15 cần đúng <strong>3 bước</strong>; với 3 bước thì mỗi tọa độ nằm trong đoạn <code>[6, 9]</code> (loại D: <code>(5, 10)</code>).<br>• Kiểm tra A: <code>(2, 3) + (2, 3) + (3, 2) = <strong>(7, 8)</strong></code> \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Let \\(S\\) be the subset of the set of ordered pairs of integers <span class='kw' data-k='1'>defined recursively</span> by</p><p><strong>Basis step:</strong> \\((0, 0) \\in S\\).<br><strong>Recursive step:</strong> If \\((a, b) \\in S\\), then \\((a + 2, b + 3) \\in S\\) and \\((a + 3, b + 2) \\in S\\).</p><p>Which <span class='kw' data-k='2'>element</span> is in \\(S\\)?</p>",
    "viQ": "<p>Cho tập \\(S\\) được <span class='kw' data-k='1'>định nghĩa đệ quy</span> từ \\((0,0)\\) với hai bước sinh \\((a+2, b+3)\\) và \\((a+3, b+2)\\). <span class='kw' data-k='2'>Phần tử</span> nào thuộc \\(S\\)?</p>",
    "options": {
      "A": "(7, 8)",
      "B": "(6, 7)",
      "C": "(8, 9)",
      "D": "(5, 10)"
    },
    "viOptions": {},
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mỗi phần tử trong \\(S\\) có dạng \\(x(2, 3) + y(3, 2)\\) với \\(x, y \\in \\mathbb{Z}_{\\ge 0}\\).</li>\n<li>Suy ra \\(a + b = 5(x + y)\\) chia hết cho 5, và \\(2(x+y) \\le a, b \\le 3(x+y)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>B <code>(6,7)</code> và C <code>(8,9)</code> có tổng 13 và 17 không chia hết cho 5 (loại).</li>\n<li>D <code>(5,10)</code> có tổng 15 \\(\\implies x + y = 3\\), nhưng \\(5 < 2\\cdot 3 = 6\\) (loại).</li>\n<li>A <code>(7,8)</code> = \\(2(2,3) + 1(3,2) \\in S\\). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn D <code>(5, 10)</code> vì thấy 5 + 10 = 15 chia hết cho 5:</strong> Cần kiểm tra thêm cả điều kiện biên \\(2k \\le a, b \\le 3k\\)!</li>\n</ul>"
  },
  {
    "id": 394,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định chân trị của ba mệnh đề lượng từ trên \\(\\mathbb{R}\\).",
    "cheat": "• <strong>(M)</strong> \\(\\forall x[(x \\ge 1) \\to (x^2 \\ge 1)]\\): nếu \\(x \\ge 1\\) thì chắc chắn \\(x^2 \\ge 1\\) (<strong>ĐÚNG</strong>!).<br>• <strong>(N)</strong> và <strong>(P)</strong> đều sai tại \\(x = 0\\).<br>\\(\\implies\\) <strong><code>Only (M) is True</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Find the <span class='kw' data-k='1'>truth value</span> of each of the following <span class='kw' data-k='2'>propositions</span>, where \\(x\\) represents a real number.</p><p>(M) \\(\\forall x[(x \\ge 1) \\to (x^2 \\ge 1)]\\)<br>(N) \\(\\forall x[(x \\ge 1) \\land (x^2 \\ge 1)]\\)<br>(P) \\(\\forall x[(x \\ge 1) \\lor (x^2 \\ge 1)]\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>chân trị</span> của từng <span class='kw' data-k='2'>mệnh đề</span> sau trên tập số thực \\(x \\in \\mathbb{R}\\).</p>",
    "options": {
      "A": "Only (N) is True",
      "B": "Only (M) is True",
      "C": "None of the other choices is correct",
      "D": "Only (P) is True",
      "E": "All of (M), (N) and (P) are True"
    },
    "viOptions": {
      "A": "Chỉ (N) đúng",
      "B": "Chỉ (M) đúng",
      "C": "Không có lựa chọn nào đúng",
      "D": "Chỉ (P) đúng",
      "E": "Cả (M), (N) và (P) đều đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Mệnh đề kéo theo \\(\\forall x(A(x) \\to B(x))\\) chỉ cần \\(B(x)\\) đúng với những \\(x\\) làm \\(A(x)\\) đúng; còn \\(\\land\\) và \\(\\lor\\) phải đúng với <em>mọi</em> \\(x \\in \\mathbb{R}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(M) Đúng vì mọi \\(x \\ge 1\\) đều có \\(x^2 \\ge 1\\).</li>\n<li>(N) Sai tại \\(x = 0\\).</li>\n<li>(P) Sai tại \\(x = 0\\) (cả \\(0 \\ge 1\\) và \\(0 \\ge 1\\) đều sai). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thử nhanh \\(x = 0\\):</strong> Thử \\(x = 0\\) loại ngay cả (N) lẫn (P)!</li>\n</ul>"
  },
  {
    "id": 395,
    "code": "[C5-REC-03]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Recursion</em>)",
    "topic": "Tìm định nghĩa đệ quy cho tập các số nguyên không chia hết cho 3.",
    "cheat": "Tập \"mọi số nguyên <strong>không chia hết cho 3</strong>\" gồm cả số dương, số âm, và cả hai lớp dư <code>1 mod 3</code> lẫn <code>2 mod 3</code>!<br>• Phải khởi tạo cả <code>1, 2 ∈ S</code> (loại (i), (ii))<br>• Phải có cả <code>a + 3 ∈ S</code> và <code>a - 3 ∈ S</code> để đi về chiều âm (loại (iii))<br>\\(\\implies\\) Khớp <strong>(iv)</strong> \\(\\implies\\) <strong>Chọn D</strong>!",
    "q": "<p>Find a <span class='kw' data-k='1'>recursive definition</span> for the set of <span class='kw' data-k='2'>all integers not divisible by 3</span>.</p><p>(i) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S, a - 3 \\in S\\)<br>(ii) \\(1 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\)<br>(iii) \\(1, 2 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S\\)<br>(iv) \\(1, 2 \\in S\\), if \\(a \\in S\\) then \\(a + 3 \\in S, a - 3 \\in S\\)</p>",
    "viQ": "<p>Tìm <span class='kw' data-k='1'>định nghĩa đệ quy</span> cho tập hợp <span class='kw' data-k='2'>mọi số nguyên không chia hết cho 3</span>.</p>",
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
    "answer": "D",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Các số nguyên không chia hết cho 3 gồm hai lớp đồng dư: \\(3k + 1\\) và \\(3k + 2\\) với \\(k \\in \\mathbb{Z}\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Khởi tạo \\(1, 2 \\in S\\) giúp phủ đủ cả hai lớp đồng dư \\(1 \\bmod 3\\) và \\(2 \\bmod 3\\).</li>\n<li>Quy tắc \\(a + 3 \\in S\\) và \\(a - 3 \\in S\\) giúp sinh ra toàn bộ số dương và số âm trong cả hai lớp.</li>\n<li>Khớp <strong>(iv)</strong>. <strong>Chọn D</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy chọn (iii):</strong> Đề nói <em>all integers</em> (cả số nguyên âm như \\(-1, -2, -4\\)), nếu thiếu \\(a - 3 \\in S\\) thì không bao giờ sinh ra số âm!</li>\n</ul>"
  },
  {
    "id": 396,
    "code": "[C1-QUA-02]",
    "codeNote": "",
    "chapterTitle": "Chương 1 - Logic &amp; Chứng minh (<em>Logic</em>)",
    "topic": "Xác định mệnh đề lượng từ ĐÚNG cho phương trình Diophantine \\(x + 2y = 5\\).",
    "cheat": "Từ \\(x + 2y = 5 \\implies x = 5 - 2y\\):<br>• Với <strong>mọi</strong> số nguyên \\(y\\), luôn tìm được số nguyên \\(x = 5 - 2y\\) thỏa mãn! (Ngược lại nếu cho trước \\(x = 2\\) thì \\(y = 3/2\\) không nguyên!)<br>\\(\\implies\\) <strong><code>∀y ∃x P(x, y)</code></strong> \\(\\implies\\) <strong>(iii)</strong> \\(\\implies\\) <strong>Chọn C</strong>!",
    "q": "<p>Let \\(P(x, y) =\\) \"\\(x\\) and \\(y\\) are <span class='kw' data-k='1'>integer numbers</span> such that <span class='kw' data-k='2'>\\(x + 2y = 5\\)</span>\". Which of the following propositions is true?</p><p>(i) \\(\\exists y\\, P(2, y)\\)<br>(ii) \\(\\forall x \\exists y\\, P(x, y)\\)<br>(iii) \\(\\forall y \\exists x\\, P(x, y)\\)<br>(iv) \\(\\forall x \\forall y\\, P(x, y)\\)</p>",
    "viQ": "<p>Cho \\(P(x, y)\\): \"\\(x, y\\) là <span class='kw' data-k='1'>các số nguyên</span> thỏa <span class='kw' data-k='2'>\\(x + 2y = 5\\)</span>\". Mệnh đề nào đúng?</p>",
    "options": {
      "A": "(i)",
      "B": "(ii)",
      "C": "(iii)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Biến có hệ số \\(\\pm 1\\) (ở đây là \\(x\\)) luôn giải nguyên được theo biến còn lại (\\(y\\)).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>(i) Sai vì \\(2 + 2y = 5 \\implies y = 1.5 \\notin \\mathbb{Z}\\).</li>\n<li>(ii) Sai với \\(x = 2\\) (hoặc mọi \\(x\\) chẵn).</li>\n<li>(iii) Đúng vì với mọi \\(y \\in \\mathbb{Z}\\), chọn \\(x = 5 - 2y \\in \\mathbb{Z}\\) luôn thỏa \\(x + 2y = 5\\). <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy nhầm thứ tự \\(\\forall x \\exists y\\) (ii) với \\(\\forall y \\exists x\\) (iii):</strong> Hệ số của \\(y\\) là 2 nên không chia hết được với mọi \\(x\\)!</li>\n</ul>"
  },
  {
    "id": 397,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Phép chia lấy phần nguyên (<code>div</code>) với số dương và số âm.",
    "cheat": "Trong MAD101 (chuẩn Rosen), phép chia nguyên <code>div</code> (ký hiệu <code>÷</code>) là hàm sàn \\(\\lfloor a / d \\rfloor\\) sao cho số dư không âm:<br>• \\(296 = 15 \\times 19 + 11 \\implies a = 15\\)<br>• \\(-125 = -7 \\times 19 + 8 \\implies b = -7\\)<br>\\(\\implies a - b = 15 - (-7) = \\mathbf{22}\\) \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>Let <span class='kw' data-k='1'>\\(a = 296 \\div 19\\)</span>, <span class='kw' data-k='2'>\\(b = -125 \\div 19\\)</span>. Find \\(a - b\\).</p>",
    "viQ": "<p>Cho <span class='kw' data-k='1'>\\(a = 296 \\div 19\\)</span>, <span class='kw' data-k='2'>\\(b = -125 \\div 19\\)</span> (chia lấy thương nguyên). Tìm \\(a - b\\).</p>",
    "options": {
      "A": "20",
      "B": "22",
      "C": "21",
      "D": "23",
      "E": "None of the other choices"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Theo định lý chia Euclide: \\(n = q \\cdot d + r\\) với \\(0 \\le r < d\\), khi đó thương \\(n \\operatorname{div} d = q = \\lfloor n / d \\rfloor\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>\\(296 = 15 \\cdot 19 + 11 \\implies a = 15\\).</li>\n<li>\\(-125 = (-7) \\cdot 19 + 8 \\implies b = -7\\).</li>\n<li>\\(a - b = 15 - (-7) = 22\\). <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Bẫy làm tròn về 0 ở số âm (lấy \\(b = -6\\) ra 21):</strong> Vì \\(-125 / 19 \\approx -6.58\\), theo định nghĩa toán học \\(\\lfloor -6.58 \\rfloor = -7\\) (để phần dư \\(r = 8 \\ge 0\\))!</li>\n</ul>"
  },
  {
    "id": 398,
    "code": "[C4-MOD-01]",
    "codeNote": "",
    "chapterTitle": "Chương 4 - Số học (<em>Number Theory</em>)",
    "topic": "Tìm số nguyên đồng dư với \\(5 \\bmod 17\\).",
    "cheat": "Thử nhanh: <code>-29 + 2 × 17 = -29 + 34 = <strong>5</strong></code> \\(\\implies -29 \\equiv 5 \\pmod{17}\\) \\(\\implies\\) <strong>Chọn A</strong>!",
    "q": "<p>Which integer is <span class='kw' data-k='1'>congruent</span> to <span class='kw' data-k='2'>\\(5 \\bmod 17\\)</span>?</p>",
    "viQ": "<p>Số nguyên nào <span class='kw' data-k='1'>đồng dư</span> với <span class='kw' data-k='2'>\\(5 \\bmod 17\\)</span>?</p>",
    "options": {
      "A": "-29",
      "B": "80",
      "C": "-122",
      "D": "103",
      "E": "None of the other choices is correct"
    },
    "viOptions": {
      "E": "Không có lựa chọn nào đúng"
    },
    "answer": "A",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(x \\equiv 5 \\pmod{17} \\iff (x - 5)\\) chia hết cho \\(17\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Kiểm tra A: \\(-29 - 5 = -34 = (-2) \\times 17\\) (chia hết!).</li>\n<li>Các phương án khác: \\(80 \\equiv 12\\), \\(-122 \\equiv 14\\), \\(103 \\equiv 1\\) (mod 17). <strong>Chọn A</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo trừ đi 5 rồi chia 17:</strong> Nhanh hơn nhiều so với chia trực tiếp từng số!</li>\n</ul>"
  },
  {
    "id": 399,
    "code": "[C5-SEQ-02]",
    "codeNote": "",
    "chapterTitle": "Chương 5 - Quy nạp &amp; Đệ quy (<em>Sequences</em>)",
    "topic": "Công thức tổng của \\(n\\) số nguyên dương chẵn đầu tiên.",
    "cheat": "Thử ngay với \\(n = 2\\) (2 số chẵn đầu: \\(2 + 4 = \\mathbf{6}\\)):<br>• <strong>(i)</strong> \\(2(2 + 1) = 6\\) (Đúng!)<br>• (ii) 9, (iii) 1, (iv) 8 (Sai hết!)<br><strong>Chọn C</strong>!",
    "q": "<p>A <span class='kw' data-k='1'>formula</span> for the <span class='kw' data-k='2'>sum of the first \\(n\\) even positive integers</span> is ______</p><p>(i) \\(n(n+1)\\)<br>(ii) \\((n+1)^2\\)<br>(iii) \\((n-1)^2\\)<br>(iv) \\(2n^2\\)</p>",
    "viQ": "<p><span class='kw' data-k='1'>Công thức</span> tính <span class='kw' data-k='2'>tổng của \\(n\\) số nguyên dương chẵn đầu tiên</span> là ______</p>",
    "options": {
      "A": "(ii)",
      "B": "(iii)",
      "C": "(i)",
      "D": "(iv)"
    },
    "viOptions": {},
    "answer": "C",
    "coreHtml": "<ul class=\"sol-list\">\n<li>\\(2 + 4 + \\dots + 2n = 2(1 + 2 + \\dots + n) = 2 \\cdot \\frac{n(n+1)}{2} = n(n+1)\\).</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Tổng = \\(n(n+1)\\), khớp <strong>(i)</strong>. <strong>Chọn C</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo thay \\(n = 1\\) hoặc \\(n = 2\\):</strong> Chỉ 3 giây là loại sạch nhiễu!</li>\n</ul>"
  },
  {
    "id": 400,
    "code": "[C11-PRI-01]",
    "codeNote": "",
    "chapterTitle": "Chương 11 - Cây &amp; Biểu thức (<em>Trees</em>)",
    "topic": "Thuật toán Prim tìm cạnh được thêm vào ở bước cuối cùng.",
    "cheat": "Trong thuật toán Prim, đỉnh <code>F</code> chỉ có 2 cạnh nối là <code>CF (5)</code> và <code>EF (7)</code> — đều lớn hơn mọi cạnh khác trong đồ thị (<code>1, 2, 3, 4</code>)! Do đó <code>F</code> chắc chắn được nối ở <strong>bước cuối cùng</strong> bằng cạnh rẻ hơn là <strong><code>CF (5)</code></strong> \\(\\implies\\) <strong>Chọn B</strong>!",
    "q": "<p>If using the <span class='kw' data-k='1'>Prim's algorithm</span> to find a minimum spanning tree \\(T\\) from the graph below, which edge is added to \\(T\\) in the <span class='kw' data-k='2'>last step</span>?</p>\n<div class=\"svg-wrap\" style=\"margin:12px 0;text-align:center;\">\n<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;max-width:100%;\">\n  <g stroke=\"#334155\" stroke-width=\"1.6\" fill=\"none\">\n    <line x1=\"45\" y1=\"35\" x2=\"125\" y2=\"35\"/><line x1=\"45\" y1=\"35\" x2=\"45\" y2=\"115\"/><line x1=\"45\" y1=\"35\" x2=\"125\" y2=\"115\"/>\n    <line x1=\"125\" y1=\"35\" x2=\"45\" y2=\"115\"/><line x1=\"125\" y1=\"35\" x2=\"125\" y2=\"115\"/>\n    <line x1=\"45\" y1=\"115\" x2=\"125\" y2=\"115\"/>\n    <line x1=\"125\" y1=\"115\" x2=\"210\" y2=\"35\"/><line x1=\"210\" y1=\"35\" x2=\"210\" y2=\"115\"/>\n    <line x1=\"125\" y1=\"115\" x2=\"210\" y2=\"115\"/>\n  </g>\n  <g fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\">\n    <circle cx=\"45\" cy=\"35\" r=\"15\"/><circle cx=\"125\" cy=\"35\" r=\"15\"/><circle cx=\"210\" cy=\"35\" r=\"15\"/>\n    <circle cx=\"45\" cy=\"115\" r=\"15\"/><circle cx=\"125\" cy=\"115\" r=\"15\"/><circle cx=\"210\" cy=\"115\" r=\"15\"/>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\" dominant-baseline=\"central\">\n    <text x=\"45\" y=\"35\">A</text><text x=\"125\" y=\"35\">B</text><text x=\"210\" y=\"35\">C</text>\n    <text x=\"45\" y=\"115\">D</text><text x=\"125\" y=\"115\">E</text><text x=\"210\" y=\"115\">F</text>\n  </g>\n  <g font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">\n    <text x=\"82\" y=\"26\">1</text><text x=\"32\" y=\"78\">4</text><text x=\"72\" y=\"75\">3</text>\n    <text x=\"98\" y=\"68\">4</text><text x=\"131\" y=\"78\">2</text><text x=\"82\" y=\"129\">4</text>\n    <text x=\"164\" y=\"72\">4</text><text x=\"218\" y=\"78\">5</text><text x=\"166\" y=\"129\">7</text>\n  </g>\n</svg>\n</div>",
    "viQ": "<p>Nếu dùng <span class='kw' data-k='1'>thuật toán Prim</span> tìm cây khung nhỏ nhất \\(T\\) của đồ thị bên dưới, cạnh nào được thêm vào \\(T\\) ở <span class='kw' data-k='2'>bước cuối cùng</span>?</p>",
    "options": {
      "A": "EC",
      "B": "CF",
      "C": "ED",
      "D": "None of the other choices is correct",
      "E": "EF"
    },
    "viOptions": {
      "D": "Không có lựa chọn nào đúng"
    },
    "answer": "B",
    "coreHtml": "<ul class=\"sol-list\">\n<li>Thuật toán Prim lần lượt thêm cạnh có trọng số nhỏ nhất nối giữa tập đỉnh đã thăm và tập đỉnh chưa thăm.</li>\n</ul>",
    "stepsHtml": "<ul class=\"sol-list\">\n<li>Thứ tự trọng số các cạnh được chọn vào MST: <code>AB(1)</code>, <code>BE(2)</code>, <code>ED/AD/BD(4)</code>, <code>EC(4)</code>.</li>\n<li>Sau khi nối hết <code>A, B, D, E, C</code>, chỉ còn lại đỉnh <code>F</code> với hai cạnh nối là <code>CF(5)</code> và <code>EF(7)</code>.</li>\n<li>Bước cuối cùng chọn cạnh nhỏ hơn là <code>CF(5)</code>. <strong>Chọn B</strong>.</li>\n</ul>",
    "trapsHtml": "<ul class=\"sol-list\">\n<li><strong>Mẹo nhìn đỉnh cô lập trọng số lớn:</strong> Đỉnh <code>F</code> có 2 cạnh trọng số 5 và 7 (lớn nhất đồ thị) nên chắc chắn được nối sau cùng bằng cạnh nhẹ hơn <code>CF</code>!</li>\n</ul>"
  }
];
