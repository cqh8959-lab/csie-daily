// 動手題：每課一題，key 是課程 id。q 題目、code 起始程式或素材、h 提示、a 參考答案（code 為 true 時整段當程式顯示）、out 預期輸出
const F = b => '#include <stdio.h>\n\nint main() {\n' + b.split('\n').map(x => x ? '  ' + x : x).join('\n') + '\n  return 0;\n}';
const TODO = '// 你的程式寫在這裡';
const TASKS = {
var:{q:'海報寬 60、高 90。寫程式算出面積，並把它印出來。',code:F('int w = 60;\nint h = 90;\n'+TODO),h:'準備第三個變數 `area`，放進 w 乘 h，再用 `printf` 印出。',a:F('int w = 60;\nint h = 90;\nint area = w * h;\nprintf("%d", area);'),code2:1,out:'5400'},
img:{q:'打開你常用的繪圖軟體，挑三個喜歡的顏色，抄下色碼。用手算出每個顏色的紅、綠、藍各是多少，再和軟體顯示的 RGB 對照。',h:'兩位一組，左邊 × 16 + 右邊。A 到 F 是 10 到 15。',a:'以 #3A7BC8 為例：\n3A = 3 × 16 + 10 = 58\n7B = 7 × 16 + 11 = 123\nC8 = 12 × 16 + 8 = 200\n所以是 RGB(58, 123, 200)。'},
if:{q:'寫程式判斷畫布方向：寬大於高印 1（橫式），否則印 0（直式或正方形）。',code:F('int w = 1080;\nint h = 1920;\n'+TODO),h:'`if (w > h)` 做一件事，`else` 做另一件事。',a:F('int w = 1080;\nint h = 1920;\nif (w > h)\n  printf("1");\nelse\n  printf("0");'),code2:1,out:'0'},
word:{q:'把這句翻成中文，再圈出「主詞 is 名詞」的主幹：\nA layer is a transparent sheet that holds part of an image.',h:'先找 is 後面的名詞。transparent 是透明的，sheet 是一張薄片，hold 是放著。',a:'圖層是一張透明的薄片，上面放著影像的一部分。\n主幹：A layer is a sheet（圖層是一張薄片）。that 後面在補充是怎樣的薄片。'},
fn:{q:'在紙上畫出 f(x) = 2x − 1。先算出 x = 0、1、2、3 的值，標點、連線，再算斜率。',h:'每個 x 代進去算 y。斜率用任兩點：上升 ÷ 前進。',a:'點是 (0, −1)、(1, 1)、(2, 3)、(3, 5)，連起來是一條直線。\n取 (0, −1) 和 (3, 5)：上升 6，前進 3，斜率是 2，剛好就是 x 前面的數字。'},
bin:{q:'把你的生日月份和日期，各寫成二進位。再反過來把 11001 換成十進位。',h:'由大到小試 16、8、4、2、1，放得下就寫 1。',a:'以 10 月 23 日為例：\n10 = 8 + 2 → 1010\n23 = 16 + 4 + 2 + 1 → 10111\n11001 = 16 + 8 + 1 = 25。'},
loop:{q:'畫一排 6 個方塊，第一個的 x 是 20，每個間隔 50。用迴圈印出 6 個 x 座標，中間空一格。',code:F(TODO),h:'第 i 個的位置是 20 + i * 50，i 從 0 開始。印的時候寫 `"%d "`，後面留一個空格。',a:F('for (int i = 0; i < 6; i++)\n  printf("%d ", 20 + i * 50);'),code2:1,out:'20 70 120 170 220 270'},
set:{q:'列出你手機裡「設計類」和「每天會用」的 App，畫成兩個圓。再算算看：交集、聯集各有幾個？公式對得上嗎？',h:'聯集 = 兩個圓的數量相加，再減掉交集。',a:'例：設計類 {Canva, Procreate, Pinterest}，每天用 {Line, Instagram, Pinterest}。\n交集是 {Pinterest}，1 個。聯集有 3 + 3 − 1 = 5 個。直接數也是 5 個。'},
logic:{q:'寫出這句話的否定和逆否命題：「若檔案是 PNG，則可以有透明背景。」再判斷：「若可以有透明背景，則檔案是 PNG」一定對嗎？',h:'「若 p 則 q」的否定是「p 而且非 q」。逆否是「若非 q 則非 p」。',a:'否定：檔案是 PNG，但不能有透明背景。\n逆否：若不能有透明背景，則檔案不是 PNG。\n對調的說法不一定對，因為 GIF、WebP 也可以有透明背景。'},
hw:{q:'查出你自己的電腦或手機有多少 RAM、多少儲存空間，然後用「桌面和櫃子」向一個朋友解釋兩者的差別。',h:'電腦看「系統資訊」或「關於這台 Mac」；手機看「設定」裡的「關於」和「儲存空間」。',a:'檢查重點：\nRAM 通常是 4 到 32 GB，儲存空間通常是 128 GB 以上，數字小很多的那個是 RAM。\n解釋時有沒有說到：RAM 是正在用的東西、關機會清空；儲存空間是長期存放、關機還在。'},
count:{q:'設計名片：4 種底色、3 種字體、2 種版型。共有幾種組合？如果規定黑底不能配細字體，剩幾種？',h:'第二問：先算「違規」的有幾種，再從全部扣掉。',a:'全部：4 × 3 × 2 = 24 種。\n違規：黑底（1）× 細字體（1）× 版型（2）= 2 種。\n剩下 24 − 2 = 22 種。'},
nest:{q:'用兩層迴圈印出 4 排、每排 7 個星號的長方形。做完再試著改成三角形：第 1 排 1 個，第 4 排 4 個。',code:F(TODO),h:'外層管第幾排，內層管一排幾個。內層跑完後，記得 `printf("\\n");` 換行。',a:F('for (int r = 0; r < 4; r++) {\n  for (int c = 0; c < 7; c++)\n    printf("*");\n  printf("\\n");\n}\n// 三角形：把內層條件改成 c <= r'),code2:1,out:'*******\n*******\n*******\n*******'},
lim:{q:'用計算機算 (x² − 16) / (x − 4)，x 分別代 3.9、3.99、4.01、4.1。猜出極限，再用因式分解驗證。',h:'x² − 16 = (x − 4)(x + 4)。',a:'結果是 7.9、7.99、8.01、8.1，越來越靠近 8。\n驗證：約掉 (x − 4) 後剩 x + 4，x 趨近 4 時是 8。'},
type:{q:'影片總長 367 秒。用 `/` 和 `%` 算出是幾分幾秒，印成「6 7」這種格式。',code:F('int t = 367;\n'+TODO),h:'分是 t / 60，秒是剩下的 t % 60。`printf("%d %d", a, b);` 可以一次印兩個數。',a:F('int t = 367;\nprintf("%d %d", t / 60, t % 60);'),code2:1,out:'6 7'},
gate:{q:'只用 NAND 做出 AND。畫出接法，並列出四種輸入檢查。',h:'NAND 是「AND 再反過來」，所以再反一次就回來了。NAND 兩個輸入接在一起就是 NOT。',a:'第一個 NAND 接 A 和 B，它的輸出同時接到第二個 NAND 的兩個輸入。\n檢查（A B → 第一個 → 第二個）：\n0 0 → 1 → 0\n0 1 → 1 → 0\n1 0 → 1 → 0\n1 1 → 0 → 1\n和 AND 完全一樣。'},
arr:{q:'陣列裡是 5 張作品的分數，寫程式找出最高分並印出來。',code:F('int a[5] = {72, 88, 95, 60, 81};\n'+TODO),h:'先假設第一個最大，放進 `m`，再一個一個比，遇到更大的就換掉。',a:F('int a[5] = {72, 88, 95, 60, 81};\nint m = a[0];\nfor (int i = 1; i < 5; i++)\n  if (a[i] > m)\n    m = a[i];\nprintf("%d", m);'),code2:1,out:'95'},
diff:{q:'微分這三個：① 5x³ ② x² − 8x + 3 ③ 2x⁴ + x。再算 ② 在 x = 4 的斜率，說說它代表什麼。',h:'一項一項來：次方搬到前面，次方減 1，常數變 0。',a:'① 15x²\n② 2x − 8\n③ 8x³ + 1\n② 在 x = 4 的斜率是 2 × 4 − 8 = 0，切線是水平的，也就是這條拋物線的最低點。'},
err:{q:'這段程式有三個錯，先讀訊息再改好：\nexpected \';\' before \'printf\'\n\'hieght\' undeclared\nexpected \')\' before \';\'',code:'#include <stdio.h>\n\nint main() {\n  int height = 90\n  printf("%d", hieght;\n  return 0;\n}',h:'一個訊息對一個錯：少分號、名字拼錯、少右括號。',a:F('int height = 90;\nprintf("%d", height);'),code2:1,out:'90'},
func:{q:'寫一個函式 `area`，給它寬和高，回傳面積。在 main 裡用它算出 (3, 4) 和 (10, 5) 兩個面積的總和。',code:'#include <stdio.h>\n\nint area(int w, int h) {\n  // 你的程式寫在這裡\n}\n\nint main() {\n  // 你的程式寫在這裡\n  return 0;\n}',h:'函式裡只需要一行 `return`。總和可以直接寫 `area(3, 4) + area(10, 5)`。',a:'#include <stdio.h>\n\nint area(int w, int h) {\n  return w * h;\n}\n\nint main() {\n  printf("%d", area(3, 4) + area(10, 5));\n  return 0;\n}',code2:1,out:'62'},
mod:{q:'格線系統每列放 4 張圖，圖從 0 號開始編。第 11 號圖在第幾列、第幾欄（都從 0 算）？寫出任意 n 號的公式。',h:'放滿 4 張就換列。商和餘數各代表什麼？',a:'11 ÷ 4 = 2 餘 3，所以在第 2 列、第 3 欄。\n公式：列 = n / 4，欄 = n % 4。做網頁相簿時真的會用到。'},
neg:{q:'寫出 −20 的 8 位元二補數，然後用「位置加起來」驗算。',h:'先寫 20，每個位元反轉，再加 1。驗算時最左邊當成 −128。',a:'20 = 00010100\n反轉 = 11101011\n加 1 = 11101100\n驗算：−128 + 64 + 32 + 8 + 4 = −20。'},
ptr:{q:'寫一個函式 `swap`，用指標交換兩個變數的值，讓它印出「9 4」。',code:'#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n  // 你的程式寫在這裡\n}\n\nint main() {\n  int x = 4, y = 9;\n  swap(&x, &y);\n  printf("%d %d", x, y);\n  return 0;\n}',h:'和第 1 課的交換一樣，需要一個暫存的 `t`。差別是每個名字前面都要加 `*`，才會改到本尊。',a:'#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}\n\nint main() {\n  int x = 4, y = 9;\n  swap(&x, &y);\n  printf("%d %d", x, y);\n  return 0;\n}',code2:1,out:'9 4'},
log:{q:'拿一張紙對折，數層數，最多能折幾次？再算：一張紙厚 0.1 公釐，如果能折 10 次會多厚？折 20 次呢？',h:'每折一次乘 2。2¹⁰ = 1024，2²⁰ = 1024 × 1024。',a:'一般紙大約折 6、7 次就折不動了。\n10 次：1024 層，約 102 公釐，也就是 10 公分。\n20 次：約 105 萬層，約 105 公尺。\n這就是指數成長。'},
rec:{q:'用遞迴寫 `power(a, n)`，算 a 的 n 次方。不能用迴圈。',code:'#include <stdio.h>\n\nint power(int a, int n) {\n  // 你的程式寫在這裡\n}\n\nint main() {\n  printf("%d", power(2, 10));\n  return 0;\n}',h:'停止條件：n 是 0 時答案是 1。變小：aⁿ = a × aⁿ⁻¹。',a:'#include <stdio.h>\n\nint power(int a, int n) {\n  if (n == 0) return 1;\n  return a * power(a, n - 1);\n}\n\nint main() {\n  printf("%d", power(2, 10));\n  return 0;\n}',code2:1,out:'1024'},
graph:{q:'把你電腦裡一個專案的資料夾畫成樹（資料夾和檔案都是點）。數數看有幾個點、幾條邊，符合 n − 1 嗎？',h:'最上層的資料夾是根。每個檔案往上只連一條線。',a:'例：作品集 → 海報、名片兩個資料夾；海報 → a.png、b.png；名片 → c.png。\n點有 6 個，邊有 5 條，符合 n − 1。\n原因是除了根以外，每個點都剛好有一條往上的線。'},
os:{q:'打開工作管理員（Windows）或活動監視器（Mac），找出最吃記憶體的三個行程。關掉其中一個你自己開的程式，觀察數字變化。',h:'Windows 按 Ctrl + Shift + Esc。只關自己認得、已存檔的程式，系統行程不要動。',a:'檢查重點：\n有沒有發現瀏覽器常常有很多個行程？那是為了讓一個分頁當掉時，不影響其他分頁，因為行程之間的記憶體是分開的。\n關掉程式後，記憶體用量應該會下降。'},
diff2:{q:'用 20 公分長的鐵絲圍長方形，寬是 x，高就是 10 − x。面積最大時，x 是多少？',h:'面積 A(x) = x(10 − x) = 10x − x²。微分，令它等於 0。',a:'A′(x) = 10 − 2x = 0，x = 5。\n高也是 5，所以正方形面積最大，是 25 平方公分。\nx² 前面是負的，開口向下，因此這一點是最高點。'},
sq:{q:'用堆疊檢查括號是否成對。手動走一遍 `( [ ] ( ) )` 和 `( [ ) ]`，寫下每一步堆疊裡有什麼。',h:'遇到左括號就放進去；遇到右括號，就拿出最上面那個，看是不是一對。',a:'( [ ] ( ) )：放 ( → 放 [ → 遇 ]，拿出 [，成對 → 放 ( → 遇 )，拿出 (，成對 → 遇 )，拿出 (，成對。最後空了，正確。\n( [ ) ]：放 ( → 放 [ → 遇 )，拿出的是 [，不成對，錯誤。\n編輯器標示括號錯誤，用的就是這個方法。'},
net:{q:'在瀏覽器打開任一個網頁，按 F12 進入開發者工具，切到 Network（網路）分頁，重新整理。找出狀態碼 200 的請求，以及一張圖片的大小。',h:'每一列是一個請求。Status 欄是狀態碼，Size 欄是大小。平板或手機沒有這個功能，要用電腦。',a:'檢查重點：\n一個網頁通常有幾十個請求，HTML、CSS、圖片、字型都是分開要的。\n如果看到 304，代表瀏覽器用了之前存的版本。\n你匯出的圖檔越大，這裡就等越久。'},
proof:{q:'證明：任意兩個奇數相加，一定是偶數。寫成三、四句話。',h:'奇數寫成 2a + 1 和 2b + 1。不能只舉 3 + 5 = 8。',a:'設兩個奇數是 2a + 1 和 2b + 1，a、b 是整數。\n相加得 2a + 2b + 2 = 2(a + b + 1)。\na + b + 1 是整數，所以結果是 2 乘一個整數，也就是偶數。得證。'},
int:{q:'算 ∫ 從 0 到 3，x² 的定積分。再用三個寬 1 的長方形（高取左邊的值）估計面積，比較差多少。',h:'x³ 微分是 3x²，所以 x² 的反導數是 x³ / 3。長方形的高是 0²、1²、2²。',a:'定積分：3³ / 3 − 0 = 9。\n長方形估計：0 + 1 + 4 = 5，少了 4。\n切得越細就越接近 9，這正是積分的想法。'},
big:{q:'用迴圈做出「一直砍一半」，數出 1000 要砍幾次才會變成 1，印出次數。',code:F('int n = 1000;\nint count = 0;\n'+TODO),h:'`while (n > 1)`，每次 n 除以 2，count 加 1。',a:F('int n = 1000;\nint count = 0;\nwhile (n > 1) {\n  n = n / 2;\n  count++;\n}\nprintf("%d", count);'),code2:1,out:'9'},
prob:{q:'讀題，寫出輸入是什麼、要輸出什麼、特例是什麼：\nGiven n distinct integers (1 ≤ n ≤ 100), print the largest one that is less than 50. Print -1 if no such integer exists.',h:'先圈 distinct、largest、less than，再看最後的 if 句。',a:'輸入：n 個彼此不同的整數，n 是 1 到 100。\n輸出：小於 50 的數之中，最大的那一個。\n特例：沒有任何數小於 50 時，輸出 -1。\n注意「小於 50」不包含 50。'},
docs:{q:'讀這段文件，回答：參數是什麼？成功回傳什麼？失敗呢？\nint find(int *a, int n, int x)\nSearches the first n elements of a for x. Returns the index of the first match, or -1 if x is not found. The array is not modified.',h:'先看 Returns 那一句。match 是符合的項目，modified 是被修改。',a:'參數：陣列 a、要看的格數 n、要找的值 x。\n成功：回傳第一個符合的索引（從 0 算）。\n失敗：回傳 -1。\n最後一句說不會改到陣列。使用前要先檢查結果是不是 -1，才能拿去當索引。'}
};

TASKS.scan={q:'讀入寬和高兩個整數，印出面積。執行時會用下面「輸入」框裡的資料。',code:F(TODO),input:'60 90',h:'先宣告 `int w, h;`，再用 `scanf("%d %d", &w, &h);` 讀進來。',a:F('int w, h;\nscanf("%d %d", &w, &h);\nprintf("%d", w * h);'),code2:1,out:'5400'};

// 學習資源。from：建議從哪一課之後開始看；t：對應科目
const RES = [
{g:'台大的線上課程',d:'都有對應的課號或老師，找不到時可以直接搜尋課名加老師。',i:[
 {n:'計算機程式設計',by:'台大資工系 劉邦鋒，Coursera',u:'https://www.coursera.org/learn/c-bian-cheng',t:'prog',from:'loop',w:'中文授課，用 C 語言，和這裡的程式課最接近。上完「迴圈」再看，會輕鬆很多。旁聽或付費方式以 Coursera 頁面為準。'},
 {n:'微積分：非理工科',by:'台大數學系 翁秉仁，均一教育平台收錄',u:'https://www.junyiacademy.org/topics/ntu-ocw-103s121',t:'calc',from:'diff',w:'對象是非理工科學生，比較適合從設計群過來的人。想看台大微積分，先從這門開始。'},
 {n:'微積分',by:'台大數學系 朱樺，台大開放式課程 100S111',u:'https://ocw.aca.ntu.edu.tw/ntu-ocw/ocw/cou_intro/100S111',t:'calc',from:'int',w:'比較完整，步調像正式的大學課。等這裡的微積分課都上完再挑戰。'},
 {n:'計算機概論',by:'台大電機系 于天立，台大開放式課程 101S210',u:'https://ocw.aca.ntu.edu.tw/ntu-ocw/cou-file/101S210/101S210_CA01R01.doc?preview=1',t:'sys',from:'net',w:'大一課程，涵蓋資料儲存、計算機結構、作業系統和網路。連結是課程大綱，內容請在台大開放式課程網站搜尋課號 101S210。'},
 {n:'資料結構與演算法',by:'台大資工系 林軒田，2026 春季課程網頁',u:'https://www.csie.ntu.edu.tw/~htlin/course/dsa26spring',t:'prog',from:'big',w:'台大資工大一必修的課程網頁。現在看會很難，先用來了解大一下學期在學什麼。'},
 {n:'更多台大開放式課程',by:'均一教育平台整理',u:'https://www.junyiacademy.org/ntu-ocw',from:'var',w:'想找其他科目，從這份清單挑。'}]},
{g:'其他學校的課程',d:'',i:[
 {n:'離散數學',by:'清大開放式課程',u:'https://ocw.nthu.edu.tw/courses/288',t:'disc',from:'proof',w:'從邏輯、集合、歸納法講到圖論，順序和這裡相近，適合上完離散之後加深。'},
 {n:'CS50 計算機科學導論',by:'哈佛大學，英文授課',u:'https://cs50.harvard.edu/x/',t:'prog',from:'rec',w:'不要求程式基礎，但進度快、作業紮實。英文還不熟的話，先把這裡的技術英文上完。'}]},
{g:'動手練習的工具',d:'前兩個現在就用得到，動手題的程式都可以貼進去跑。',i:[
 {n:'C Tutor',by:'pythontutor.com，免費，不用註冊',u:'https://pythontutor.com/c.html',t:'prog',from:'var',w:'一步一步顯示變數和指標怎麼變，和教學裡的圖解同一個概念。看不懂程式時，先貼到這裡。'},
 {n:'OnlineGDB',by:'線上 C 編譯器',u:'https://www.onlinegdb.com/',t:'prog',from:'var',w:'不用安裝軟體，打開瀏覽器就能寫 C、執行、看錯誤訊息。語言記得選 C。'},
 {n:'Desmos 繪圖計算機',by:'中文介面',u:'https://www.desmos.com/calculator?lang=zh-TW',t:'calc',from:'fn',w:'輸入算式就畫出圖形，用來檢查微積分作業很方便。'},
 {n:'ZeroJudge',by:'高中生程式解題系統，中文',u:'https://zerojudge.tw/',t:'prog',from:'scan',w:'寫好程式交上去，系統自動判斷對錯。上完「讀取輸入」那一課，就可以從 a001 開始解。'},
 {n:'APCS 程式識讀範例題（C）',by:'大學程式設計先修檢測官方 PDF',u:'https://apcs.csie.ntnu.edu.tw/wp-content/uploads/2025/08/%E7%A8%8B%E5%BC%8F%E8%AD%98%E8%AE%80_%E9%A1%8C%E7%9B%AE%E7%AF%84%E4%BE%8B_C%E9%A1%8C%E6%9C%AC_0812.pdf',t:'prog',from:'rec',w:'題型就是「看程式，答結果」。部分校系會參考這項檢測的成績，簡章以官網公告為準。'}]}];
const BOOKS = [
{n:'演算法圖鑑（全新增訂版）',by:'石田保輝、宮崎修一',u:'https://24h.pchome.com.tw/books/prod/DJAK1S-A900GIMO2',b:'第一本推薦',from:'sq',w:'整本用圖一步步講解 33 種演算法和 7 種資料結構，對習慣看圖的設計群很友善。查詢時定價 550 元。'},
{n:'零基礎C程式設計入門',by:'數位新知，五南出版',u:'https://www.eslite.com/product/10012011042682405474006',b:'二選一：想要簡單',from:'loop',w:'以基礎語法為主，給初學者。需要一本能照著打程式的書時買。'},
{n:'C語言初學指引（第五版修訂版）',by:'誠品電子書',u:'https://www.eslite.com/product/10072302132682770518008',b:'二選一：想要完整',from:'loop',w:'每個語法至少一個範例，內容較多，可以一路用到大一。'},
{n:'世界第一簡單微積分',by:'小島寬之，漫畫，ISBN 9789577769763',b:'微積分卡住時',from:'lim',w:'用漫畫講概念，每章後面有解說和練習。適合先懂意思，再回來算題。'},
{n:'Code：隱藏在電腦軟硬體底下的秘密（第二版）',by:'Charles Petzold，碁峰，ISBN 9786263247086',u:'https://www.kobo.com/gb/en/ebook/code-38',b:'想知道電腦怎麼運作',from:'gate',w:'從手電筒、點字、摩斯密碼一路講到 CPU。當故事書讀，配合計算機系統的課。連結是電子書。'},
{n:'Discrete Mathematics and Its Applications, 8/e（導讀本）',by:'Rosen 著，韓永楷導讀，東華，ISBN 9789863414254',u:'https://www.tenlong.com.tw/products/9789863414254',b:'先不要買',from:'proof',w:'常見的大學離散數學課本，英文內文。查詢時定價 1,280 元。等錄取後看學校指定哪一本再決定。'}];
