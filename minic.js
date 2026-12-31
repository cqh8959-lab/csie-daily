// 給初學者用的小型 C 直譯器：runC(程式, {set:{變數:值}, main:'替換 main 的內容', input:'scanf 要讀的輸入'}) → {out, err, tips}
// 支援：int/double/char、陣列、指標、函式、if/for/while/do、printf、scanf、strlen/abs。錯誤訊息用中文。
const runC = (() => {
const TY = ['int', 'double', 'char', 'void', 'float', 'long'], KW = [...TY, 'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'const'];
const NO = ['switch', 'case', 'struct', 'goto', 'typedef', 'enum', 'union', 'static', 'unsigned'];
class E extends Error { constructor(m, l) { super(m); this.line = l; } }
const fail = (m, l) => { throw new E(m, l); };
const FULL = { '；': ';', '（': '(', '）': ')', '｛': '{', '｝': '}', '，': ',', '＝': '=', '“': '"', '”': '"', '‘': "'", '’': "'", '＋': '+', '－': '-', '＊': '*', '／': '/', '＜': '<', '＞': '>', '％': '%', '［': '[', '］': ']', '「': '"', '」': '"' };
const ESC = { n: '\n', t: '\t', '0': '\0', '\\': '\\', '"': '"', "'": "'" , r: '\r' };
function lex(s) {
  const T = []; let i = 0, l = 1;
  while (i < s.length) {
    const c = s[i];
    if (c == '\n') { l++; i++; continue; }
    if (/[\s\u3000]/.test(c)) { i++; continue; }
    if (c == '#') { while (i < s.length && s[i] != '\n') i++; continue; }
    if (s.startsWith('//', i)) { while (i < s.length && s[i] != '\n') i++; continue; }
    if (s.startsWith('/*', i)) { const e = s.indexOf('*/', i); if (e < 0) fail('註解 /* 沒有用 */ 結束', l); l += s.slice(i, e).split('\n').length - 1; i = e + 2; continue; }
    if (FULL[c]) fail(`用了全形符號「${c}」，要改成半形的 ${FULL[c]}（切到英文輸入法）`, l);
    let m;
    if (m = /^(\d+\.\d*|\.\d+)/.exec(s.slice(i, i + 40))) { T.push({ k: 'n', v: +m[0], d: 1, l }); i += m[0].length; continue; }
    if (m = /^(0[xX][0-9a-fA-F]+|\d+)/.exec(s.slice(i, i + 40))) { T.push({ k: 'n', v: Number(m[0]), l }); i += m[0].length; if (/[A-Za-z_]/.test(s[i] || '')) fail('名字不能用數字開頭', l); continue; }
    if (m = /^[A-Za-z_]\w*/.exec(s.slice(i, i + 80))) { if (NO.includes(m[0])) fail(`這個練習環境不支援 ${m[0]}，請用課程教過的寫法`, l); T.push({ k: KW.includes(m[0]) ? m[0] : 'id', v: m[0], l }); i += m[0].length; continue; }
    if (c == '"' || c == "'") {
      let v = ''; i++;
      while (s[i] != c) { if (i >= s.length || s[i] == '\n') fail(`少了結尾的 ${c}`, l); if (s[i] == '\\') { i++; v += ESC[s[i]] ?? s[i]; } else v += s[i]; i++; }
      i++; if (c == "'" && v.length != 1) fail("單引號裡只能放一個字元，字串請用雙引號", l);
      T.push(c == '"' ? { k: 's', v, l } : { k: 'n', v: v.charCodeAt(0), c: 1, l }); continue;
    }
    m = /^(<<=|>>=|\+\+|--|&&|\|\||[-+*\/%&|^=!<>]=|<<|>>|[-+*\/%=<>!&|^~?:;,(){}\[\]])/.exec(s.slice(i, i + 3));
    if (!m) fail(`看不懂這個符號「${c}」`, l);
    T.push({ k: m[0], v: m[0], l }); i += m[0].length;
  }
  T.push({ k: 'EOF', v: '程式結尾', l }); return T;
}
const PREC = { '||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7, '>=': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10 };
const NAME = { ';': '分號 ;', ')': '右括號 )', '(': '左括號 (', '}': '右大括號 }', '{': '左大括號 {', ']': '右中括號 ]' };
function parse(src, tips) {
  const T = lex(src); let p = 0;
  const pk = () => T[p].k, ln = () => T[p].l, prev = () => T[Math.max(0, p - 1)].l;
  const need = k => { if (T[p].k != k) fail(`${T[p].k == 'EOF' ? '程式結束了，但' : `在「${T[p].v}」前面`}少了${NAME[k] || ' ' + k}`, k == ';' || k == ')' || k == ']' ? prev() : ln()); return T[p++]; };
  const eat = k => T[p].k == k && ++p;
  const isT = () => TY.includes(pk()) || pk() == 'const';
  const base = () => { eat('const'); const t = T[p++].k; if (!TY.includes(t)) fail('這裡應該是型別，例如 int', prev()); eat('const'); while (TY.includes(pk())) p++; return t == 'float' ? 'double' : t == 'long' ? 'int' : t; };
  const stars = t => { while (eat('*')) t = { p: t }; return t; };
  const name = () => { if (pk() != 'id') fail(KW.includes(T[p].k) ? `「${T[p].v}」是 C 的保留字，不能當名字` : `這裡應該要有名字，但看到「${T[p].v}」`, ln()); return T[p++].v; };
  const bin = m => { let a = un(); for (;;) { const o = pk(), q = PREC[o]; if (!q || q < m) return a; const l = ln(); p++; const b = bin(q + 1); if (/^[<>]=?$/.test(o) && a.k == 'bin' && /^[<>]=?$/.test(a.o)) tips.add('C 不能寫 `a < b < c`，要拆成 `a < b && b < c`。'); a = { k: 'bin', o, a, b, l }; } };
  const tern = () => { const c = bin(1), l = ln(); if (!eat('?')) return c; const a = asg(); need(':'); return { k: '?', c, a, b: tern(), l }; };
  const asg = () => { const a = tern(), l = ln(), o = pk(); if (/^([-+*\/%&|^]|<<|>>)?=$/.test(o)) { p++; return { k: '=', o: o.slice(0, -1), a, b: asg(), l }; } return a; };
  const expr = () => { let a = asg(); while (pk() == ',') { const l = ln(); p++; a = { k: ',', a, b: asg(), l }; } return a; };
  const un = () => {
    const l = ln(), o = pk();
    if (o == '++' || o == '--') { p++; return { k: 'pre', o, a: un(), l }; }
    if (['-', '+', '!', '~', '*', '&'].includes(o)) { p++; return { k: 'un', o, a: un(), l }; }
    if (o == '(' && (TY.includes(T[p + 1].k))) { p++; const t = stars(base()); need(')'); return { k: 'cast', t, a: un(), l }; }
    let a = prim();
    for (;;) { const l = ln(); if (eat('[')) { const i = expr(); need(']'); a = { k: '[]', a, i, l }; } else if (pk() == '++' || pk() == '--') a = { k: 'post', o: T[p++].k, a, l }; else return a; }
  };
  const prim = () => {
    const t = T[p], l = t.l;
    if (t.k == 'n') { p++; return { k: 'n', v: t.v, t: t.d ? 'double' : t.c ? 'char' : 'int', l }; }
    if (t.k == 's') { let v = ''; while (pk() == 's') v += T[p++].v; return { k: 's', v, l }; }
    if (t.k == 'id') { p++; if (eat('(')) { const a = []; if (!eat(')')) { do a.push(asg()); while (eat(',')); need(')'); } return { k: 'call', n: t.v, a, l }; } return { k: 'id', n: t.v, l }; }
    if (eat('(')) { const e = expr(); need(')'); return e; }
    if (t.k == 'else') fail('這個 else 前面找不到對應的 if（if 後面有兩行以上時，要用大括號包起來）', l);
    fail(t.k == 'EOF' ? '程式還沒寫完就結束了，檢查大括號有沒有成對' : t.k == '}' || t.k == ';' || t.k == ')' ? `「${t.v}」前面好像少了東西` : `這裡看不懂「${t.v}」`, l);
  };
  const decl = () => {
    const b = base(), l = prev(), d = [];
    do {
      let t = stars(b); const l = ln(), n = name(), dims = [];
      while (eat('[')) { dims.push(pk() == ']' ? null : tern()); need(']'); }
      let init = null; if (eat('=')) init = pk() == '{' ? list() : asg();
      d.push({ n, t, dims, init, l });
    } while (eat(','));
    need(';'); return { k: 'decl', d, l };
  };
  const list = () => { const l = ln(); need('{'); const v = []; while (pk() != '}') { v.push(pk() == '{' ? list() : asg()); if (!eat(',')) break; } need('}'); return { k: 'list', v, l }; };
  const cond = () => { need('('); const e = expr(); need(')'); if (e.k == '=' && !e.o) tips.add('條件裡寫的是一個等號 `=`，那是「放進去」。要比較請用 `==`。'); return e; };
  const body = w => { if (pk() == ';') tips.add(`\`${w}\` 的括號後面多了一個分號，會讓它什麼都不做。`); if (isT()) fail('這裡要宣告變數的話，請用大括號包起來', ln()); return stmt(); };
  const stmt = () => {
    const l = ln();
    if (eat('{')) { const s = []; while (pk() != '}') { if (pk() == 'EOF') fail('少了右大括號 }，檢查每個 { 都有對應的 }', l); s.push(stmt()); } p++; return { k: '{', s, l }; }
    if (isT()) return decl();
    if (eat('if')) { const c = cond(), a = body('if'); return { k: 'if', c, a, b: eat('else') ? body('else') : null, l }; }
    if (eat('while')) { const c = cond(); return { k: 'for', c, b: body('while'), l }; }
    if (eat('do')) { const b = body('do'); if (!eat('while')) fail('do 的後面要有 while', ln()); const c = cond(); need(';'); return { k: 'for', c, b, first: 1, l }; }
    if (eat('for')) {
      need('('); let i = null, c = null, u = null;
      if (isT()) i = decl(); else { if (pk() != ';') i = { k: 'e', e: expr(), l }; need(';'); }
      if (pk() == ')') fail('for 的括號要有三格，中間用兩個分號隔開', l);
      if (pk() != ';') { c = expr(); if (c.k == '=' && !c.o) tips.add('for 的條件裡寫的是 `=`，比較請用 `==` 或 `<`。'); if (c.k == ',') fail('for 的括號裡是用分號隔開，不是逗號', l); } need(';');
      if (pk() != ')') u = expr(); need(')');
      return { k: 'for', i, c, u, b: body('for'), l };
    }
    if (eat('return')) { const e = pk() == ';' ? null : expr(); need(';'); return { k: 'ret', e, l }; }
    if (pk() == 'break' || pk() == 'continue') { const k = T[p++].k; need(';'); return { k, l }; }
    if (eat(';')) return { k: '{', s: [], l };
    const e = expr(); if (e.k == 'bin' && e.o == '==') tips.add('有一行只寫了 `==`，那是比較，不會改變變數。要放值進去請用 `=`。');
    need(';'); return { k: 'e', e, l };
  };
  const fns = {}, glob = [];
  while (pk() != 'EOF') {
    const l = ln(); if (!isT()) fail(pk() == '}' ? '多了一個右大括號 }' : `「${T[p].v}」寫在函式外面了，程式要放在 main 的大括號裡`, l);
    const s = p; const t = stars(base()), n = name();
    if (!eat('(')) { p = s; glob.push(decl()); continue; }
    const a = []; if (pk() == 'void' && T[p + 1].k == ')') p++;
    if (!eat(')')) { do { let t = stars(base()); const n = name(); while (eat('[')) { if (pk() != ']') tern(); need(']'); t = { p: t }; } a.push({ n, t }); } while (eat(',')); need(')'); }
    if (eat(';')) continue;
    if (pk() != '{') fail('函式的內容要用大括號 { } 包起來', ln());
    if (fns[n]) fail(`函式 ${n} 寫了兩次`, l);
    fns[n] = { t, n, a, b: stmt(), l };
  }
  return { fns, glob };
}
const size = t => t.a ? t.n * size(t.a) : 1, isP = t => !!(t && t.p), flt = t => t == 'double';
const conv = (v, t, l) => { if (t == 'int') { if (typeof v == 'object') fail('把地址（指標）放進整數裡了，是不是少了 * 或多了 &？', l); return Math.trunc(v) | 0; } if (t == 'char') return (Math.trunc(v) << 24) >> 24; if (isP(t) && typeof v == 'number' && v !== 0) fail('指標要存地址，不是一般的數字，是不是少了 &？', l); return v; };
function exec(ast, opt, tips) {
  let out = '', steps = 0, depth = 0; const G = new Map(), used = new Set(), stack = [G];
  const tick = l => { if (++steps > 300000) fail('執行太久停不下來，可能是無窮迴圈。檢查迴圈的條件會不會變成不成立', l); };
  let sc;
  const find = (n, l) => { for (let s = sc; s; s = s.up) if (s.m.has(n)) return s.m.get(n); fail(ast.fns[n] ? `${n} 是函式，呼叫時要加括號` : `沒有宣告過「${n}」，檢查有沒有拼錯，或忘了寫 int`, l); };
  const load = (r, l, nm) => { if (r.t.a) return [{ m: r.m, i: r.i }, { p: r.t.a }]; if (r.i < 0 || r.i >= r.m.length) fail(`超出陣列範圍了：這個陣列只有 ${r.m.length} 格，索引是 0 到 ${r.m.length - 1}，卻用了 ${r.i}`, l); const v = r.m[r.i]; if (v === undefined) fail(`${nm ? `「${nm}」` : '這一格'}還沒有放值就拿來用了`, l); return [v, r.t]; };
  const store = (r, v, l) => { if (r.t.a) fail('不能直接把值放進整個陣列，要一格一格放', l); if (r.i < 0 || r.i >= r.m.length) fail(`超出陣列範圍了：這個陣列只有 ${r.m.length} 格，索引是 0 到 ${r.m.length - 1}，卻用了 ${r.i}`, l); return r.m[r.i] = conv(v, r.t, l); };
  const lv = e => {
    if (e.k == 'id') return find(e.n, e.l);
    if (e.k == 'un' && e.o == '*') { const [v, t] = ev(e.a); if (!isP(t)) fail('* 只能用在指標上', e.l); if (!v) fail('這個指標沒有指向任何東西（NULL）', e.l); return { m: v.m, i: v.i, t: t.p }; }
    if (e.k == '[]') { const [v, t] = ev(e.a), [i] = ev(e.i); if (!isP(t)) fail('中括號只能用在陣列上', e.l); if (!v) fail('這個指標沒有指向任何東西（NULL）', e.l); return { m: v.m, i: v.i + i * size(t.p), t: t.p }; }
    fail('等號左邊要是變數，才能把值放進去', e.l);
  };
  const calc = (o, a, ta, b, tb, l) => {
    if (isP(ta) || isP(tb)) {
      if (o == '+' && isP(ta)) return [{ m: a.m, i: a.i + b * size(ta.p) }, ta]; if (o == '+') return [{ m: b.m, i: b.i + a * size(tb.p) }, tb];
      if (o == '-' && isP(tb)) return [(a.i - b.i) / size(ta.p), 'int']; if (o == '-') return [{ m: a.m, i: a.i - b * size(ta.p) }, ta];
      const x = a ? a.i : -1, y = b ? b.i : -1, same = (a && a.m) === (b && b.m); if (o == '==') return [+(same && x == y), 'int']; if (o == '!=') return [+!(same && x == y), 'int']; if (/[<>]/.test(o)) return [+(o == '<' ? x < y : o == '>' ? x > y : o == '<=' ? x <= y : x >= y), 'int'];
      fail('指標不能這樣計算，是不是少了 *？', l);
    }
    const f = flt(ta) || flt(tb), t = f ? 'double' : 'int', w = v => [f ? v : v | 0, t];
    switch (o) {
      case '+': return w(a + b); case '-': return w(a - b); case '*': return f ? [a * b, t] : [Math.imul(a, b), t];
      case '/': if (!f && b === 0) fail('除以 0 了', l); return w(f ? a / b : Math.trunc(a / b));
      case '%': if (f) fail('% 只能用在整數', l); if (b === 0) fail('除以 0 了（% 的右邊是 0）', l); return w(a % b);
      case '==': return [+(a == b), 'int']; case '!=': return [+(a != b), 'int']; case '<': return [+(a < b), 'int']; case '>': return [+(a > b), 'int']; case '<=': return [+(a <= b), 'int']; case '>=': return [+(a >= b), 'int'];
      case '&': return [a & b, 'int']; case '|': return [a | b, 'int']; case '^': return [a ^ b, 'int']; case '<<': return [a << b, 'int']; case '>>': return [a >> b, 'int'];
    }
  };
  const str = (v, l) => { let s = '', i = v.i; for (;;) { if (i >= v.m.length || v.m[i] === undefined) fail('字串沒有結尾的 \\0', l); if (!v.m[i]) return s; s += String.fromCharCode(v.m[i++]); } };
  const printf = (e) => {
    if (!e.a.length || e.a[0].k != 's') fail('printf 的第一個參數要是雙引號包起來的格式，例如 printf("%d", x)', e.l);
    const a = e.a.slice(1).map(ev); let k = 0;
    out += e.a[0].v.replace(/%(-?)(0?)(\d*)(?:\.(\d+))?(l*)([a-zA-Z%])/g, (_, left, z, w, pr, L, c) => {
      if (c == '%') return '%'; if (k >= a.length) fail(`printf 裡的 %${c} 比後面給的值還多`, e.l);
      const [v, t] = a[k++]; let s;
      if (c == 'd' || c == 'i') { if (flt(t)) fail('%d 只能印整數，這個值是小數，要用 %f', e.l); if (isP(t)) fail('%d 印到的是地址，不是值。是不是多了 & 或少了 *？', e.l); s = String(v); }
      else if (c == 'f') { if (!flt(t)) fail('%f 要印小數，這個值是整數，要用 %d', e.l); s = v.toFixed(pr ?? 6); }
      else if (c == 'c') s = String.fromCharCode(v); else if (c == 's') { if (!isP(t)) fail('%s 要印字串', e.l); s = str(v, e.l); }
      else if (c == 'x' || c == 'X') { s = (v >>> 0).toString(16); if (c == 'X') s = s.toUpperCase(); } else fail(`不支援 %${c}`, e.l);
      return left ? s.padEnd(+w) : s.padStart(+w, z ? '0' : ' ');
    });
    if (k < a.length) fail('printf 後面給的值，比格式裡的 %d 還多', e.l);
    if (out.length > 20000) fail('印出的內容太多了，可能是無窮迴圈', e.l); return [0, 'int'];
  };
  let ip = 0; const inp = opt.input;
  const scanf = e => {
    if (inp === undefined) fail('這題不用 scanf，資料已經放在變數裡了', e.l);
    if (!e.a.length || e.a[0].k != 's') fail('scanf 的第一個參數要是格式，例如 scanf("%d", &n)', e.l);
    const f = e.a[0].v, n = (f.match(/%/g) || []).length; if (/\n$/.test(f)) tips.add('scanf 的格式結尾不要加 `\\n`，會一直等下一個輸入。');
    if (n != e.a.length - 1) fail(`scanf 的格式要讀 ${n} 個值，後面卻給了 ${e.a.length - 1} 個變數`, e.l);
    let got = 0, k = 1; const ws = () => { while (/\s/.test(inp[ip] || '')) ip++; };
    for (let i = 0; i < f.length; i++) {
      if (/\s/.test(f[i])) { ws(); continue; }
      if (f[i] != '%') { ws(); if (inp[ip] != f[i]) return [ip >= inp.length && !got ? -1 : got, 'int']; ip++; continue; }
      const c = /^%(l?[a-z])/.exec(f.slice(i)); if (!c) fail('看不懂 scanf 的格式', e.l); i += c[0].length - 1;
      const a = e.a[k++]; if (a.k == 'id') { const r = find(a.n, a.l); if (!r.t.a && !isP(r.t)) fail(`scanf 的變數前面要加 &，寫成 &${a.n}`, e.l); }
      const [p, t] = ev(a); if (!isP(t)) fail('scanf 的變數前面要加 &', e.l);
      if (c[1] != 'c') ws(); if (ip >= inp.length) return [got || -1, 'int'];
      const want = { d: 'int', ld: 'int', f: 'double', lf: 'double', c: 'char', s: 'char' }[c[1]]; if (!want) fail(`不支援 %${c[1]}`, e.l);
      if (t.p != want) fail(`%${c[1]} 和變數的型別不合：int 用 %d，double 用 %lf，char 用 %c`, e.l);
      const m = (c[1] == 'c' ? /^[^]/ : c[1] == 's' ? /^\S+/ : want == 'int' ? /^[-+]?\d+/ : /^[-+]?(\d+\.?\d*|\.\d+)/).exec(inp.slice(ip)); if (!m) return [got, 'int'];
      ip += m[0].length; const r = { m: p.m, i: p.i, t: t.p };
      if (c[1] == 's') [...m[0], '\0'].forEach((h, j) => store({ ...r, i: r.i + j }, h.charCodeAt(0), e.l)); else store(r, c[1] == 'c' ? m[0].charCodeAt(0) : +m[0], e.l);
      got++;
    }
    return [got, 'int'];
  };
  const LIB = { printf, scanf, puts: e => { out += str(ev(e.a[0])[0], e.l) + '\n'; return [0, 'int']; }, putchar: e => { out += String.fromCharCode(ev(e.a[0])[0]); return [0, 'int']; }, strlen: e => [str(ev(e.a[0])[0], e.l).length, 'int'], abs: e => [Math.abs(ev(e.a[0])[0]), 'int'], sqrt: e => [Math.sqrt(ev(e.a[0])[0]), 'double'], pow: e => [Math.pow(ev(e.a[0])[0], ev(e.a[1])[0]), 'double'] };
  const call = (f, args, l) => {
    if (++depth > 400) fail(`函式 ${f.n} 一直呼叫自己，停不下來。檢查停止條件`, l);
    const old = sc; sc = { m: new Map(), up: { m: G } }; f.a.forEach((p, i) => sc.m.set(p.n, { m: [conv(args[i][0], p.t, l)], i: 0, t: p.t }));
    const r = st(f.b); sc = old; depth--;
    if (r && r.k == 'ret' && r.v) { if (f.t == 'void') fail(`${f.n} 是 void，不能 return 一個值`, r.l); return [conv(r.v[0], f.t, l), f.t]; }
    return f.t == 'void' || f.n == 'main' ? [undefined, 'void'] : ['none', f];
  };
  const ev = e => { const r = ev0(e); if (r[0] === 'none') fail(`函式 ${r[1].n} 走到最後都沒有 return，沒有交回結果`, r[1].l); return r; };
  const val = e => { const r = ev(e); if (r[1] == 'void') fail('這個函式是 void，沒有交回任何值，不能拿來用', e.l); return r; };
  const ev0 = e => {
    tick(e.l);
    switch (e.k) {
      case 'n': return [e.v, e.t];
      case 's': return [{ m: [...e.v].map(c => c.charCodeAt(0)).concat(0), i: 0 }, { p: 'char' }];
      case 'id': if (e.n == 'EOF') return [-1, 'int']; if (e.n == 'NULL') return [0, 'int']; return load(find(e.n, e.l), e.l, e.n);
      case '[]': return load(lv(e), e.l);
      case ',': ev(e.a); return ev(e.b);
      case '?': return val(e.c)[0] ? ev(e.a) : ev(e.b);
      case 'cast': { const [v] = val(e.a); return [conv(v, e.t, e.l), e.t]; }
      case '=': { const r = lv(e.a); if (e.o) { const [a, ta] = load(r, e.l, e.a.n), [b, tb] = val(e.b); return [store(r, calc(e.o, a, ta, b, tb, e.l)[0], e.l), r.t]; } const [v] = val(e.b); return [store(r, v, e.l), r.t]; }
      case 'pre': case 'post': { const r = lv(e.a), [a, t] = load(r, e.l, e.a.n), n = store(r, calc(e.o[0], a, t, 1, 'int', e.l)[0], e.l); return [e.k == 'pre' ? n : a, t]; }
      case 'un': {
        if (e.o == '&') { const r = lv(e.a); return [{ m: r.m, i: r.i }, { p: r.t }]; }
        if (e.o == '*') return load(lv(e), e.l);
        const [v, t] = val(e.a); return e.o == '!' ? [+!v, 'int'] : e.o == '~' ? [~v, 'int'] : [e.o == '-' ? (flt(t) ? -v : -v | 0) : v, flt(t) ? t : 'int'];
      }
      case 'bin': {
        if (e.o == '&&') return [+!!(val(e.a)[0] && val(e.b)[0]), 'int']; if (e.o == '||') return [+!!(val(e.a)[0] || val(e.b)[0]), 'int'];
        const [a, ta] = val(e.a), [b, tb] = val(e.b); return calc(e.o, a, ta, b, tb, e.l);
      }
      case 'call': {
        const f = ast.fns[e.n]; if (!f) { if (LIB[e.n]) return LIB[e.n](e); fail(`找不到函式「${e.n}」${/^print/i.test(e.n) ? '，是不是要寫 printf？' : '，檢查有沒有拼錯'}`, e.l); }
        if (f.a.length != e.a.length) fail(`${e.n} 需要 ${f.a.length} 個參數，你給了 ${e.a.length} 個`, e.l);
        const r = call(f, e.a.map(val), e.l); return r;
      }
    }
  };
  const declare = d => {
    for (const x of d.d) {
      if (sc.m.has(x.n)) fail(`「${x.n}」宣告了兩次。第二次使用時不用再寫型別`, x.l);
      let t = x.t, init = x.init, inj = null;
      if (opt.set && x.n in opt.set && depth == 1 && !used.has(x.n)) { inj = opt.set[x.n]; used.add(x.n); }
      if (x.dims.length) {
        const n = x.dims.map((q, i) => q ? val(q)[0] : i ? fail('第二個中括號要寫大小', x.l) : init ? (init.k == 's' ? init.v.length + 1 : init.v.length) : fail('陣列要寫大小，例如 int a[5];', x.l));
        for (let i = n.length; i--;) t = { a: t, n: n[i] }; const N = size(t); if (N < 1 || N > 100000) fail('陣列的大小不對', x.l);
        const m = Array(N); if (inj) init = null, inj.forEach((v, i) => m[i] = v);
        if (init) { if (init.k == 's') [...init.v].forEach((c, i) => m[i] = c.charCodeAt(0)), m[init.v.length] = 0; else { m.fill(0); const put = (L, o, t) => L.v.forEach((q, i) => { const s = size(t.a); if ((i + 1) * s > size(t)) fail(`大括號裡的值比陣列的格數還多`, x.l); q.k == 'list' ? put(q, o + i * s, t.a) : m[o + i * (n.length > 1 && !t.a.a ? 1 : t.a.a ? 1 : s)] = conv(val(q)[0], x.t, x.l); }); if (init.k != 'list') fail('陣列的初始值要用大括號，例如 {1, 2, 3}', x.l); put(init, 0, t); } for (let i = 0; i < N; i++) if (init.k == 's' && m[i] === undefined) m[i] = 0; }
        sc.m.set(x.n, { m, i: 0, t }); continue;
      }
      if (t == 'void') fail('變數不能是 void', x.l);
      const r = { m: [undefined], i: 0, t }; const v = inj != null ? inj : init ? (init.k == 'list' ? fail('只有陣列能用大括號', x.l) : val(init)[0]) : undefined;
      sc.m.set(x.n, r); if (v !== undefined) store(r, v, x.l);
    }
  };
  const st = s => {
    tick(s.l);
    switch (s.k) {
      case '{': { const o = sc; sc = { m: new Map(), up: o }; let r; for (const x of s.s) if (r = st(x)) break; sc = o; return r; }
      case 'decl': declare(s); return;
      case 'e': ev0(s.e); return;
      case 'if': return val(s.c)[0] ? st(s.a) : s.b ? st(s.b) : undefined;
      case 'ret': return { k: 'ret', v: s.e ? val(s.e) : null, l: s.l };
      case 'break': case 'continue': return s;
      case 'for': {
        const o = sc; sc = { m: new Map(), up: o }; if (s.i) st(s.i); let first = s.first;
        for (;;) { tick(s.l); if (!first && s.c && !val(s.c)[0]) break; first = 0; const r = st(s.b); if (r && r.k == 'break') break; if (r && r.k == 'ret') { sc = o; return r; } if (s.u) ev0(s.u); }
        sc = o; return;
      }
    }
  };
  try {
    sc = { m: G }; ast.glob.forEach(declare);
    if (!ast.fns.main) fail('找不到 main。外框 `int main() { ... }` 不能刪掉', 1);
    call(ast.fns.main, [], 1);
    if (opt.set) for (const n in opt.set) if (!used.has(n)) fail(`題目給的變數「${n}」不見了。請保留它的宣告，批改時會換成別的數字`, 0);
    return { out };
  } catch (e) { if (e instanceof RangeError) e = new E('程式太複雜或遞迴太深，停不下來', 0); if (!(e instanceof E)) throw e; return { out, err: e.message, line: e.line }; }
}
return (src, opt = {}) => {
  const tips = new Set(); let ast, r;
  try { ast = parse(src, tips); if (opt.main) ast.fns.main = parse('int main(){' + opt.main + '\nreturn 0;}', new Set()).fns.main; }
  catch (e) { if (!(e instanceof E)) throw e; r = { out: '', err: e.message, line: e.line, syntax: 1 }; }
  r = r || exec(ast, opt, tips); r.tips = [...tips]; if (r.line) r.src = (src.split('\n')[r.line - 1] || '').trim(); return r;
};
})();
if (typeof module != 'undefined') module.exports = runC;
