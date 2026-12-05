'use strict';
const BOOT = {"months":[{"month":"1","film":"Kiếm Lai","title":"Kiếm đến","line":"Ta, Trần Bình An, chỉ có một kiếm: dời núi, lật biển, hàng yêu, trấn ma, sắc thần, hái sao, chặt sông, phá thành, mở trời! — Trần Bình An","zh":"我陈平安，唯有一剑，可搬山，倒海，降妖，镇魔，敕神，摘星，断江，摧城，开天！","image":"app:img_01","color":"#d9b25a"},{"month":"2","film":"Kiếm Lai","title":"Cô bé áo đỏ đọc sách","line":"Đạo lý đều nằm trong sách, còn làm người thì ở ngoài trang sách.","zh":"道理全在书上，做人却在书外。","image":"app:img_02","color":"#e0533e"},{"month":"3","film":"Kiếm Lai","title":"Hỏi gió xuân","line":"Gặp việc chưa quyết, hãy hỏi gió xuân. Gió xuân không nói, thì theo bản tâm. — Tề Tĩnh Xuân","zh":"遇事不决，可问春风。春风不语，即随本心。","image":"app:img_03","color":"#9fd0c8"},{"month":"4","film":"Kiếm Lai","title":"Đồng hành","line":"Ý khí hợp nhau, hoạn nạn có nhau, uống nước còn hơn uống rượu.","zh":"意气相投，患难与共，喝水犹胜饮酒。","image":"app:img_04","color":"#8fb8e0"},{"month":"5","film":"Kiếm Lai","title":"Quyền ý","line":"Với người biết lý thì cùng uống rượu ngon, với kẻ không biết lý thì ra quyền cho nhanh.","zh":"与讲理之人饮醇酒，对不讲理之人出快拳。","image":"app:img_05","color":"#9fe0ff"},{"month":"6","film":"Kiếm Lai","title":"Tuổi thiếu niên","line":"Thời niên thiếu đại khái đều vậy, luôn nghĩ không giữ quy củ mới là có bản lĩnh.","zh":"年少时，大抵如此，总觉得不守规矩，才是一件有本事的事情。","image":"app:img_06","color":"#d99a5a"},{"month":"7","film":"Kiếm Lai","title":"A Lương – kiếm khách","line":"Ta tên A Lương, chữ Lương trong thiện lương, ta là một kiếm khách. — A Lương","zh":"我叫阿良，善良的良，我是一名剑客。","image":"app:img_07a\napp:img_07b","color":"#7fc0d8"},{"month":"8","film":"Kiếm Lai","title":"Tu lực, tu tâm","line":"Thuận cảnh tu lực, nghịch cảnh tu tâm, thiếu một không được.","zh":"顺境修力，逆境修心，缺一不可。","image":"app:img_08","color":"#7ab8ff"},{"month":"9","film":"Kiếm Lai","title":"Kiếm trong tay","line":"Mọi việc cố tính từ chỗ xấu nhất, lo trước khi mưa, nghĩ cho chu toàn. — Trần Bình An","zh":"万事尽量从最坏处打算，未雨绸缪，思虑周全。","image":"app:img_09","color":"#d9b25a"},{"month":"10","film":"Kiếm Lai","title":"Mực vẽ sơn hà","line":"Phải trái công tội đã có lòng người, thiện ác nặng nhẹ hãy hỏi Diêm Vương.","zh":"是非功过有人心，善恶斤两问阎王。","image":"app:img_10","color":"#c8c8d0"},{"month":"11","film":"Kiếm Lai","title":"Chư kiếm tề tựu","line":"Người đọc sách Bạch Dã, không thẹn với hạo nhiên, không thẹn với đời này. — Bạch Dã","zh":"读书人白也，无愧浩然，无愧此生。","image":"app:img_11","color":"#5fd0b0"},{"month":"12","film":"Kiếm Lai","title":"Cố nhân tụ hội","line":"Quân tử ngồi mà luận đạo, thiếu niên đứng dậy mà làm.","zh":"君子坐而论道，少年起而行之。","image":"app:img_12","color":"#e8c26a"}],"quotes":[{"zh":"遇事不决，可问春风。春风不语，即随本心。","vi":"Gặp việc chưa quyết, hãy hỏi gió xuân. Gió xuân không nói, thì theo bản tâm.","who":"Tề Tĩnh Xuân"},{"zh":"道理全在书上，做人却在书外。","vi":"Đạo lý đều nằm trong sách, còn làm người thì ở ngoài trang sách.","who":""},{"zh":"道理，不是弱者只能拿来诉苦喊冤的东西，不是必须要跪下磕头才能开口的言语。","vi":"Đạo lý không phải thứ kẻ yếu chỉ dùng để kể khổ kêu oan, cũng không phải lời phải quỳ xuống dập đầu mới được nói ra.","who":""},{"zh":"年少时，大抵如此，总觉得不守规矩，才是一件有本事的事情。","vi":"Thời niên thiếu đại khái đều vậy, luôn nghĩ không giữ quy củ mới là có bản lĩnh.","who":""},{"zh":"君子坐而论道，少年起而行之。","vi":"Quân tử ngồi mà luận đạo, thiếu niên đứng dậy mà làm.","who":""},{"zh":"是非功过有人心，善恶斤两问阎王。","vi":"Phải trái công tội đã có lòng người, thiện ác nặng nhẹ hãy hỏi Diêm Vương.","who":""},{"zh":"顺境修力，逆境修心，缺一不可。","vi":"Thuận cảnh tu lực, nghịch cảnh tu tâm, thiếu một không được.","who":""},{"zh":"不管别人听不听，道理就是道理。","vi":"Mặc người khác có nghe hay không, đạo lý vẫn là đạo lý.","who":""},{"zh":"与讲理之人饮醇酒，对不讲理之人出快拳。","vi":"Với người biết lý thì cùng uống rượu ngon, với kẻ không biết lý thì ra quyền cho nhanh.","who":""},{"zh":"意气相投，患难与共，喝水犹胜饮酒。","vi":"Ý khí hợp nhau, hoạn nạn có nhau, uống nước còn hơn uống rượu.","who":""},{"zh":"我陈平安，唯有一剑，可搬山，倒海，降妖，镇魔，敕神，摘星，断江，摧城，开天！","vi":"Ta, Trần Bình An, chỉ có một kiếm: dời núi, lật biển, hàng yêu, trấn ma, sắc thần, hái sao, chặt sông, phá thành, mở trời!","who":"Trần Bình An"},{"zh":"我叫阿良，善良的良，我是一名剑客。","vi":"Ta tên A Lương, chữ Lương trong thiện lương, ta là một kiếm khách.","who":"A Lương"},{"zh":"活着就是这天底下最大的道理。","vi":"Còn sống, chính là đạo lý lớn nhất trong thiên hạ này.","who":"A Lương"},{"zh":"万事尽量从最坏处打算，未雨绸缪，思虑周全。","vi":"Mọi việc cố tính từ chỗ xấu nhất, lo trước khi mưa, nghĩ cho chu toàn.","who":"Trần Bình An"},{"zh":"读书人白也，无愧浩然，无愧此生。","vi":"Người đọc sách Bạch Dã, không thẹn với hạo nhiên, không thẹn với đời này.","who":"Bạch Dã"}],"holidays":[{"day":"1","month":"1","cal":"Dương","name":"Tết Dương lịch","off":true,"note":""},{"day":"9","month":"1","cal":"Dương","name":"Ngày Học sinh – Sinh viên","off":false,"note":""},{"day":"3","month":"2","cal":"Dương","name":"Thành lập Đảng Cộng sản Việt Nam","off":false,"note":""},{"day":"14","month":"2","cal":"Dương","name":"Lễ Tình nhân","off":false,"note":""},{"day":"27","month":"2","cal":"Dương","name":"Ngày Thầy thuốc Việt Nam","off":false,"note":""},{"day":"8","month":"3","cal":"Dương","name":"Quốc tế Phụ nữ","off":false,"note":""},{"day":"26","month":"3","cal":"Dương","name":"Thành lập Đoàn TNCS Hồ Chí Minh","off":false,"note":""},{"day":"21","month":"4","cal":"Dương","name":"Ngày Sách và Văn hóa đọc Việt Nam","off":false,"note":""},{"day":"30","month":"4","cal":"Dương","name":"Ngày Giải phóng miền Nam","off":true,"note":""},{"day":"1","month":"5","cal":"Dương","name":"Quốc tế Lao động","off":true,"note":""},{"day":"7","month":"5","cal":"Dương","name":"Chiến thắng Điện Biên Phủ","off":false,"note":""},{"day":"19","month":"5","cal":"Dương","name":"Ngày sinh Chủ tịch Hồ Chí Minh","off":false,"note":""},{"day":"1","month":"6","cal":"Dương","name":"Quốc tế Thiếu nhi","off":false,"note":""},{"day":"28","month":"6","cal":"Dương","name":"Ngày Gia đình Việt Nam","off":false,"note":""},{"day":"27","month":"7","cal":"Dương","name":"Ngày Thương binh Liệt sĩ","off":false,"note":""},{"day":"19","month":"8","cal":"Dương","name":"Cách mạng tháng Tám","off":false,"note":""},{"day":"2","month":"9","cal":"Dương","name":"Quốc khánh","off":true,"note":"Nghỉ thêm 1 ngày liền kề"},{"day":"10","month":"10","cal":"Dương","name":"Ngày Giải phóng Thủ đô","off":false,"note":""},{"day":"13","month":"10","cal":"Dương","name":"Ngày Doanh nhân Việt Nam","off":false,"note":""},{"day":"20","month":"10","cal":"Dương","name":"Ngày Phụ nữ Việt Nam","off":false,"note":""},{"day":"31","month":"10","cal":"Dương","name":"Halloween","off":false,"note":""},{"day":"20","month":"11","cal":"Dương","name":"Ngày Nhà giáo Việt Nam","off":false,"note":""},{"day":"22","month":"12","cal":"Dương","name":"Ngày Quân đội Nhân dân Việt Nam","off":false,"note":""},{"day":"24","month":"12","cal":"Dương","name":"Đêm Giáng sinh","off":false,"note":""},{"day":"25","month":"12","cal":"Dương","name":"Lễ Giáng sinh","off":false,"note":""},{"day":"1","month":"1","cal":"Âm","name":"Tết Nguyên Đán","off":true,"note":"Mùng 1 Tết"},{"day":"2","month":"1","cal":"Âm","name":"Mùng 2 Tết","off":true,"note":""},{"day":"3","month":"1","cal":"Âm","name":"Mùng 3 Tết","off":true,"note":""},{"day":"15","month":"1","cal":"Âm","name":"Tết Nguyên Tiêu (Rằm tháng Giêng)","off":false,"note":""},{"day":"3","month":"3","cal":"Âm","name":"Tết Hàn thực","off":false,"note":""},{"day":"10","month":"3","cal":"Âm","name":"Giỗ Tổ Hùng Vương","off":true,"note":""},{"day":"15","month":"4","cal":"Âm","name":"Lễ Phật Đản","off":false,"note":""},{"day":"5","month":"5","cal":"Âm","name":"Tết Đoan Ngọ","off":false,"note":""},{"day":"15","month":"7","cal":"Âm","name":"Lễ Vu Lan","off":false,"note":""},{"day":"15","month":"8","cal":"Âm","name":"Tết Trung Thu","off":false,"note":""},{"day":"23","month":"12","cal":"Âm","name":"Ông Công Ông Táo","off":false,"note":""},{"day":"30","month":"12","cal":"Âm","name":"Giao thừa","off":true,"note":"Ngày cuối năm âm (29 nếu tháng thiếu)"}],"events":[],"sheetUrl":""}, GUEST = true;
window.PWA_CONF = { img: 'img/', api: "https://script.google.com/macros/s/AKfycbxxdJ4umgVv9FvaG_0gIoPqiM6mwnvmISh-EFAt9GfFgUpeHWfD1H24NFwq0xG6OGJ_sQ/exec" };

/* Âm lịch Việt Nam (múi giờ +7). Thuật toán thiên văn của Hồ Ngọc Đức. */
const AL = (function () {
  const PI = Math.PI, TZ = 7;
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const TIET = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
    'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết', 'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];
  const GIO_HD = ['110100101100', '001101001011', '110011010010', '101100110100', '001011001101', '010010110011'];
  const INT = Math.floor;

  function jd(dd, mm, yy) {
    const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
    let j = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (j < 2299161) j = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return j;
  }
  function fromJd(j) {
    let a, b, c;
    if (j > 2299160) { a = j + 32044; b = INT((4 * a + 3) / 146097); c = a - INT(b * 146097 / 4); }
    else { b = 0; c = j + 32082; }
    const d = INT((4 * c + 3) / 1461), e = c - INT(1461 * d / 4), m = INT((5 * e + 2) / 153);
    return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
  }
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }
  // Kinh độ mặt trời (radian) tại thời điểm jdn.
  function sunLong(jdn) {
    const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    return L - PI * 2 * INT(L / (PI * 2));
  }
  const sunSector = function (day) { return INT(sunLong(day - 0.5 - TZ / 24) / PI * 6); };
  const newMoonDay = function (k) { return INT(newMoon(k) + 0.5 + TZ / 24); };
  function month11(yy) {
    const k = INT((jd(31, 12, yy) - 2415021) / 29.530588853);
    const nm = newMoonDay(k);
    return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm;
  }
  function leapOffset(a11) {
    const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1, arc = sunSector(newMoonDay(k + i));
    do { last = arc; i++; arc = sunSector(newMoonDay(k + i)); } while (arc !== last && i < 14);
    return i - 1;
  }

  const memo = new Map();
  // Trả về { d, m, y, leap, jd } cho ngày dương d/m/y.
  function toLunar(d, m, y) {
    const key = y * 10000 + m * 100 + d;
    if (memo.has(key)) return memo.get(key);
    const day = jd(d, m, y);
    const k = INT((day - 2415021.076998695) / 29.530588853);
    let start = newMoonDay(k + 1);
    if (start > day) start = newMoonDay(k);
    let a11 = month11(y), b11 = a11, ly;
    if (a11 >= start) { ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
    const ld = day - start + 1, diff = INT((start - a11) / 29);
    let leap = 0, lm = diff + 11;
    if (b11 - a11 > 365) {
      const lo = leapOffset(a11);
      if (diff >= lo) { lm = diff + 10; if (diff === lo) leap = 1; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly -= 1;
    const r = { d: ld, m: lm, y: ly, leap: leap, jd: day };
    memo.set(key, r);
    return r;
  }
  // Trả về [ngày, tháng, năm] dương, hoặc null nếu tháng nhuận không tồn tại.
  function toSolar(ld, lm, ly, leap) {
    let a11, b11;
    if (lm < 11) { a11 = month11(ly - 1); b11 = month11(ly); }
    else { a11 = month11(ly); b11 = month11(ly + 1); }
    let off = lm - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const lo = leapOffset(a11);
      let lmLeap = lo - 2;
      if (lmLeap < 0) lmLeap += 12;
      if (leap && lm !== lmLeap) return null;
      if (leap || off >= lo) off += 1;
    } else if (leap) return null;
    const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    return fromJd(newMoonDay(k + off) + ld - 1);
  }
  // Số ngày của tháng âm chứa ngày dương này.
  function isLastLunarDay(d, m, y) {
    const t = fromJd(jd(d, m, y) + 1);
    return toLunar(t[0], t[1], t[2]).d === 1;
  }
  function yearName(ly) { return CAN[(ly + 6) % 10] + ' ' + CHI[(ly + 8) % 12]; }
  function monthName(lm, ly) { return CAN[(ly * 12 + lm + 3) % 10] + ' ' + CHI[(lm + 1) % 12]; }
  function dayName(j) { return CAN[(j + 9) % 10] + ' ' + CHI[(j + 1) % 12]; }
  function tiet(j) { return TIET[INT(sunLong(j - 0.5 - TZ / 24) / PI * 12)]; }
  function hoangDao(j) {
    const s = GIO_HD[((j + 1) % 12) % 6], out = [];
    for (let i = 0; i < 12; i++) if (s[i] === '1') out.push(CHI[i] + ' (' + ((i * 2 + 23) % 24) + '–' + ((i * 2 + 1) % 24) + 'h)');
    return out;
  }
  const MONTH_VI = ['', 'Giêng', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Chạp'];
  return { toLunar: toLunar, toSolar: toSolar, jd: jd, fromJd: fromJd, isLastLunarDay: isLastLunarDay,
    yearName: yearName, monthName: monthName, dayName: dayName, tiet: tiet, hoangDao: hoangDao, CHI: CHI, MONTH_VI: MONTH_VI };
})();


/* Tranh tiên hiệp vẽ bằng SVG theo từng bộ phim: biểu tượng, bối cảnh, màu sắc và hiệu ứng riêng.
   Chỉ vẽ biểu tượng và bối cảnh, không vẽ lại nhân vật của phim.
   Các lớp .px có --d (độ sâu) để giao diện dịch chuyển theo độ nghiêng điện thoại. */
const ART = (function () {
  const W = 360, H = 420;
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const hsl = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a == null ? 1 : a})`;
  const f = n => Math.round(n * 10) / 10;
  const G = (x, y, s, inner, extra) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"${extra || ''}>${inner}</g>`;

  /* ---------- Hình cơ bản ---------- */
  // Dãy núi + nét chấm phá thủy mặc + viền sáng trên đỉnh.
  function ridge(R, base, minH, maxH, minW, maxW, fill, ink, rim) {
    const pts = [[-40, base]], peaks = [];
    let x = -40;
    while (x < W + 40) {
      const w = minW + R() * (maxW - minW), top = base - (minH + R() * (maxH - minH));
      pts.push([x + w * 0.5, top]); peaks.push([x + w * .5, top, w]);
      pts.push([x + w, base - R() * minH * 0.4]);
      x += w;
    }
    let d = 'M' + f(pts[0][0]) + ',' + f(pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ',' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ',' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ',' + f(p2[1]);
    }
    d += `L${W + 40},${H + 20}L-40,${H + 20}Z`;
    let o = `<path d="${d}" fill="${fill}"/>`;
    if (ink) peaks.forEach(pk => {
      for (let k = 0; k < 3; k++) {
        const sx = pk[0] + (R() - .5) * pk[2] * .3, len = 18 + R() * 30, side = R() < .5 ? -1 : 1;
        o += `<path d="M${f(sx)},${f(pk[1] + 6 + k * 5)}q${f(side * 6)},${f(len * .5)} ${f(side * (4 + R() * 10))},${f(len)}" stroke="${ink}" stroke-width="${f(.8 + R() * 1.4)}" fill="none" stroke-linecap="round" opacity=".45"/>`;
      }
    });
    if (rim) o += `<path d="${d}" fill="none" stroke="${rim}" stroke-width="1.1" opacity=".55"/>`;
    return o;
  }
  function roof(x, y, w, h, fill) {
    return `<path d="M${f(x - w)},${f(y)}q${f(w * .12)},-${f(h * .15)} ${f(w * .3)},-${f(h * .35)}L${f(x - w * .45)},${f(y - h)}h${f(w * .9)}L${f(x + w * .7)},${f(y - h * .35)}q${f(w * .18)},${f(h * .2)} ${f(w * .3)},${f(h * .35)}Z" fill="${fill}"/>`;
  }
  function tower(x, y, s, tiers, wall, roofC, lit) {
    let o = '';
    for (let i = 0; i < tiers; i++) {
      const w = (26 - i * 5) * s, top = y - i * 17 * s;
      o += `<rect x="${f(x - w * .62)}" y="${f(top - 12 * s)}" width="${f(w * 1.24)}" height="${f(12 * s)}" fill="${wall}"/>`;
      for (let k = -1; k <= 1; k++) o += `<rect x="${f(x + k * w * .38 - 2 * s)}" y="${f(top - 10 * s)}" width="${f(4 * s)}" height="${f(6 * s)}" fill="${lit}" class="glow"/>`;
      o += roof(x, top - 11 * s, w, 7 * s, roofC);
    }
    return o + `<path d="M${f(x)},${f(y - tiers * 17 * s - 2 * s)}v-${f(10 * s)}" stroke="${roofC}" stroke-width="${f(1.4 * s)}"/>`;
  }
  function house(x, y, w, h, wall, roofC, lit) {
    return `<rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="${wall}"/>` +
      `<rect x="${f(x - w * .15)}" y="${f(y - h * .7)}" width="${f(w * .3)}" height="${f(h * .45)}" fill="${lit}" class="glow"/>` + roof(x, y - h + 1, w * .68, h * .75, roofC);
  }
  function cloud(x, y, s, fill, op) {
    return `<g opacity="${op}" fill="${fill}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(46 * s)}" ry="${f(9 * s)}"/><circle cx="${f(x - 18 * s)}" cy="${f(y - 6 * s)}" r="${f(11 * s)}"/>` +
      `<circle cx="${f(x + 4 * s)}" cy="${f(y - 10 * s)}" r="${f(14 * s)}"/><circle cx="${f(x + 24 * s)}" cy="${f(y - 5 * s)}" r="${f(10 * s)}"/></g>`;
  }
  function xiangyun(x, y, s, fill, line) {
    return G(x, y, s, `<path d="M-40,8c-8,0-12-10-4-15c2-9 14-11 19-4c3-10 19-12 24-1c8-6 20-1 19,9c8,1 10,11 2,13Z" fill="${fill}"/>` +
      `<path d="M-30,2c0-6 8-7 9-2c1,4-4,5-5,2M2,-2c1-7 11-7 11,0c0,5-7,5-7,1M-44,8c20,3 60,3 82,0" stroke="${line}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
  }
  function stars(R, n, maxY, tint) {
    let o = '';
    for (let i = 0; i < n; i++) {
      const r = .3 + R() * 1.2;
      o += `<circle cx="${f(R() * W)}" cy="${f(R() * maxY)}" r="${f(r)}" fill="${R() < .2 ? (tint || '#bcd7ff') : '#fff'}"${r > 1 ? ` class="tw" style="animation-delay:${f(R() * 4)}s"` : ''} opacity="${f(.3 + R() * .6)}"/>`;
    }
    return o;
  }
  function moon(p, x, y, r, tint) {
    return `<circle cx="${x}" cy="${y}" r="${f(r * 3.6)}" fill="url(#${p}halo)" class="pulse"/><circle cx="${x}" cy="${y}" r="${r}" fill="${tint || `url(#${p}moon)`}"/>` +
      `<circle cx="${f(x - r * .35)}" cy="${f(y + r * .15)}" r="${f(r * .17)}" fill="#000" opacity=".1"/><circle cx="${f(x + r * .3)}" cy="${f(y - r * .3)}" r="${f(r * .1)}" fill="#000" opacity=".08"/>` +
      `<circle cx="${f(x + r * .1)}" cy="${f(y + r * .45)}" r="${f(r * .12)}" fill="#000" opacity=".08"/>`;
  }
  function sun(p, x, y, r, col) {
    let rays = '';
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, a2 = a + .07;
      rays += `M${x},${y}L${f(x + Math.cos(a) * r * 6)},${f(y + Math.sin(a) * r * 6)}L${f(x + Math.cos(a2) * r * 6)},${f(y + Math.sin(a2) * r * 6)}Z`;
    }
    return `<g class="spin" style="transform-origin:${x}px ${y}px"><path d="${rays}" fill="${col}" opacity=".13"/></g>` +
      `<circle cx="${x}" cy="${y}" r="${f(r * 4)}" fill="url(#${p}halo)" class="pulse"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6dc"/>`;
  }
  // Tia sáng thể tích tỏa xuống từ một điểm.
  function rays(x, y, n, len, spread, col, op) {
    let o = '';
    for (let i = 0; i < n; i++) {
      const a = Math.PI / 2 + (i / (n - 1) - .5) * spread, w = .04;
      o += `M${x},${y}L${f(x + Math.cos(a - w) * len)},${f(y + Math.sin(a - w) * len)}L${f(x + Math.cos(a + w) * len)},${f(y + Math.sin(a + w) * len)}Z`;
    }
    return `<path d="${o}" fill="${col}" opacity="${op}" class="pulse"/>`;
  }
  // Người tu hành nhìn từ sau lưng, áo bay trong gió. Chân tại (0,0), cao ~36.
  function figure(o) {
    const c = o.col || '#0b0f14', rim = o.rim || '#ffe9b0';
    let s = '';
    if (o.ribbon) s += `<path d="M3,-20C-10,-10 -30,-32 -52,-14" stroke="${o.ribbon}" stroke-width="1.3" fill="none" class="flutter"/>`;
    s += `<path d="M-4,-25C-14,-22 -22,-14 -30,-12C-20,-17 -12,-19 -3,-18Z" fill="${c}" class="flutter"/>`;
    s += `<path d="M-2,-33C-8,-30 -14,-24 -21,-22C-13,-26 -8,-29 -3,-29Z" fill="${c}" class="flutter"/>`;
    s += `<path d="M-4,-27L4,-27C6,-15 9,-6 12,0L-12,0C-9,-6 -6,-15 -4,-27Z" fill="${c}"/>`;
    s += `<path d="M4,-27C6,-15 9,-6 12,0" stroke="${rim}" stroke-width=".8" fill="none" opacity=".7"/>`;
    s += `<circle cx="0" cy="-31" r="3.6" fill="${c}"/><circle cx="0" cy="-35.5" r="2" fill="${c}"/>`;
    if (o.sword) s += `<path d="M8,-42L-6,-15" stroke="${o.sword}" stroke-width="1.6"/><path d="M5.6,-37.5l4.4,2.3" stroke="#d9b25a" stroke-width="1.6"/>`;
    if (o.spear) s += `<path d="M10,-60V2" stroke="#2a1a10" stroke-width="1.4"/><path d="M10,-60l-2,6h4Z" fill="${o.spear}"/>`;
    if (o.blade) s += `<path d="M9,-30L22,4L19,5L7,-28Z" fill="${o.blade}"/>`;
    if (o.orb) s += `<circle cx="10" cy="-20" r="7" fill="url(#${o.p}orb)" class="pulse"/><circle cx="10" cy="-20" r="2.2" fill="#fff"/>`;
    return s;
  }
  function flyingSword(col, glowId) {
    return `<path d="M-14,0L10,-1.6L15,0L10,1.6Z" fill="${col}" filter="url(#${glowId})"/><path d="M-14,0h-4M-10,-3v6" stroke="#d9b25a" stroke-width="1.2"/>`;
  }
  function branch(R, x0, y0, dir, kind) {
    const wood = kind === 'maple' ? '#2b1408' : kind === 'pine' ? '#1d1408' : '#24130c';
    const flower = { plum: ['#ff8fa6', '#ffd1db', '#e2405f'], peach: ['#ffb3c8', '#fff0f4', '#f07aa0'], maple: ['#ff5a2a', '#ffa23a', '#d8341c'], spirit: ['#9dffb0', '#e4ffe0', '#4fd37a'] }[kind];
    let o = '';
    const tips = [];
    function arm(x, y, ang, len, w, depth) {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      const cx = (x + x2) / 2 + Math.cos(ang + 1.57) * len * .15, cy = (y + y2) / 2 + Math.sin(ang + 1.57) * len * .15;
      o += `<path d="M${f(x)},${f(y)}Q${f(cx)},${f(cy)} ${f(x2)},${f(y2)}" stroke="${wood}" stroke-width="${f(w)}" fill="none" stroke-linecap="round"/>`;
      tips.push([x2, y2, (x + x2) / 2, (y + y2) / 2]);
      if (depth > 0) {
        arm(x2, y2, ang + (R() * .7 + .2) * dir, len * .66, w * .62, depth - 1);
        if (R() < .8) arm((x + x2) / 2, (y + y2) / 2, ang - (R() * .8 + .3) * dir, len * .5, w * .5, depth - 1);
      }
    }
    arm(x0, y0, dir > 0 ? .55 : Math.PI - .55, 95, 7, 3);
    if (kind === 'pine') {
      tips.forEach(t => {
        for (let k = 0; k < 2; k++) o += `<ellipse cx="${f(t[0] + (R() - .5) * 14)}" cy="${f(t[1] + (R() - .5) * 8)}" rx="${f(16 + R() * 12)}" ry="${f(6 + R() * 4)}" fill="#13291e" opacity=".95"/>`;
        o += `<ellipse cx="${f(t[0])}" cy="${f(t[1] - 3)}" rx="14" ry="3" fill="#2f5a3c" opacity=".7"/>`;
      });
      return o;
    }
    tips.forEach(t => {
      [[t[0], t[1]], [t[2], t[3]]].forEach(pt => {
        const n = 1 + Math.floor(R() * 3);
        for (let k = 0; k < n; k++) {
          const bx = pt[0] + (R() - .5) * 16, by = pt[1] + (R() - .5) * 12, r = 2.6 + R() * 2.6;
          if (kind === 'maple') {
            o += `<path transform="translate(${f(bx)},${f(by)}) rotate(${f(R() * 360)}) scale(${f(r / 4)})" d="M0,-6L1.5,-2L5,-3L3,0L6,2L2,2L1,6L0,3L-1,6L-2,2L-6,2L-3,0L-5,-3L-1.5,-2Z" fill="${flower[Math.floor(R() * 3)]}"/>`;
          } else {
            const c = flower[Math.floor(R() * 3)];
            for (let q = 0; q < 5; q++) {
              const a = q / 5 * Math.PI * 2;
              o += `<circle cx="${f(bx + Math.cos(a) * r * .55)}" cy="${f(by + Math.sin(a) * r * .55)}" r="${f(r * .5)}" fill="${c}"/>`;
            }
            o += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r * .28)}" fill="#ffe27a"/>`;
          }
        }
      });
    });
    return o;
  }

  /* ---------- Từng bộ phim ----------
     Mỗi phim trả về các lớp: sky (trời), far (sau núi xa), mid (giữa), near (trước núi gần), fg (tiền cảnh). */
  const FILMS = {
    kiemlai: {
      cn: '剑来', names: ['kiem lai'], sky: ['#030a1c', '#11305a', '#5f9ccc'], hue: 205, fx: 'swords', accent: '#8fd6ff',
      tags: ['Kiếm khí trường hà', 'Trấn nhỏ ngõ hẹp', 'Vạn kiếm quy tông'],
      draw(R, p) {
        let swords = '';
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * Math.PI * 2, x = Math.cos(a) * 70, y = Math.sin(a) * 18;
          swords += G(x, y, 1, flyingSword('#e6f6ff', p + 'gl'), ` style="opacity:${f(.55 + .45 * Math.sin(a))}"`);
        }
        let town = '';
        for (let i = 0; i < 9; i++) {
          const x = 30 + i * 38 + (R() - .5) * 10, y = 262 + (R() - .5) * 8;
          town += house(x, y, 26 + R() * 12, 12 + R() * 6, '#1c2430', '#0d1218', '#ffd98a');
        }
        const pailou = `<rect x="-50" y="-62" width="6" height="62" fill="#3a1414"/><rect x="44" y="-62" width="6" height="62" fill="#3a1414"/>` +
          `<rect x="-22" y="-74" width="5" height="74" fill="#4a1a18"/><rect x="17" y="-74" width="5" height="74" fill="#4a1a18"/>` +
          `<rect x="-58" y="-66" width="116" height="6" fill="#2a1010"/><rect x="-30" y="-84" width="60" height="6" fill="#2a1010"/>` +
          roof(0, -84, 40, 12, '#0f1418') + roof(-38, -66, 28, 9, '#0f1418') + roof(38, -66, 28, 9, '#0f1418') +
          `<rect x="-13" y="-79" width="26" height="11" fill="#d9b25a"/><path d="M-8,-73.5h16" stroke="#3a2504" stroke-width="1.4"/>`;
        return {
          sky: moon(p, 92, 92, 30) +
            `<path d="M-20,150Q160,-40 380,60" stroke="url(#${p}slash)" stroke-width="7" fill="none" filter="url(#${p}gl)" stroke-linecap="round"/>` +
            `<path d="M10,170Q170,10 380,90" stroke="#dff4ff" stroke-width="1.2" fill="none" opacity=".6"/>`,
          far: '',
          mid: town + G(180, 262, 1.15, pailou) +
            G(180, 112, 1.2, `<g class="spin" style="animation-duration:24s">${swords}</g>`),
          near: G(180, 164, 1.3, figure({ col: '#0b1018', sword: '#cfe9ff', ribbon: '#d9eaff' })),
          fg: branch(R, -8, 230, 1, 'plum')
        };
      }
    },
    phamnhan: {
      cn: '凡人修仙传', names: ['pham nhan'], sky: ['#020d0b', '#0e3a2e', '#7fc09a'], hue: 150, fx: 'spirit', accent: '#7dffb0',
      tags: ['Bình nhỏ thần bí', 'Linh điền dược thảo', 'Phàm nhân nghịch thiên'],
      draw(R, p) {
        let terr = '';
        for (let i = 0; i < 6; i++) {
          const y = 250 + i * 12;
          terr += `<path d="M${-20 + i * 6},${y}Q180,${y - 18 + i * 2} ${380 - i * 6},${y}" stroke="#2e6b48" stroke-width="5" fill="none" opacity=".85"/>`;
          for (let k = 0; k < 14; k++) terr += `<circle cx="${f(10 + k * 26 + R() * 10)}" cy="${f(y - 8 + i * 1.6 + R() * 4)}" r="${f(1 + R() * 1.3)}" fill="#9dffb0" class="tw" style="animation-delay:${f(R() * 4)}s"/>`;
        }
        const vial = `<circle r="46" fill="url(#${p}orb)" class="pulse"/>` + rays(0, 0, 9, 150, 2.4, '#9dffb0', .12).replace('pulse', 'spin" style="transform-origin:0 0;animation-duration:40s') +
          `<path d="M-3,-14C-12,-12 -13,8 0,11C13,8 12,-12 3,-14Z" fill="url(#${p}vial)" filter="url(#${p}gl)"/>` +
          `<rect x="-3.2" y="-22" width="6.4" height="8" fill="#6fd49a"/><rect x="-4" y="-25" width="8" height="3.4" rx="1" fill="#8a5a2a"/>` +
          `<path d="M-6,-4c3,-3 9,-3 12,0M-5,3c3,2 7,2 10,0" stroke="#e4ffe0" stroke-width=".8" fill="none" opacity=".8"/>` +
          `<circle cx="0" cy="18" r="2" fill="#c8ffd8" class="drop"/>`;
        let palaces = '';
        [[70, 70, .8], [290, 54, .7], [210, 92, .55]].forEach(c => { palaces += cloud(c[0], c[1] + 6, c[2] * 1.2, '#dff5e8', .35) + tower(c[0], c[1], c[2], 3, '#2d3b36', '#13201c', '#ffe7a0'); });
        let fly = '';
        for (let i = 0; i < 3; i++) fly += G(250 + i * 18, 150 + i * 10, 1, flyingSword('#7dffb0', p + 'gl'), ` class="bob" style="animation-delay:${i * .4}s"`);
        return {
          sky: stars(R, 50, 160, '#bfffd8') + moon(p, 290, 120, 18),
          far: palaces,
          mid: terr + house(70, 262, 30, 14, '#2a2418', '#16120c', '#ffcf6a') + `<path d="M58,248q-6,-10 2,-16" stroke="#cfd8d0" stroke-width="2" fill="none" opacity=".35" class="drift"/>`,
          near: G(170, 140, 2, vial, ' class="bob"') + fly,
          fg: branch(R, -8, 10, 1, 'pine')
        };
      }
    },
    thuongnguyen: {
      cn: '沧元图', names: ['thuong nguyen'], sky: ['#06040f', '#2a1d46', '#7a6a8c'], hue: 260, fx: 'ash', accent: '#ffd27a', flash: 1,
      tags: ['Thần ma đồ cổ', 'Sấm sét cửu thiên', 'Đao ý ngút trời'],
      draw(R, p) {
        let lines = '';
        const st = [[-70, -10], [-45, -22], [-20, -5], [10, -20], [40, -8], [70, -18]];
        st.forEach((s, i) => { lines += `<circle cx="${s[0]}" cy="${s[1]}" r="2.4" fill="#ffd27a"/>`; if (i) lines += `<path d="M${st[i - 1][0]},${st[i - 1][1]}L${s[0]},${s[1]}" stroke="#ffd27a" stroke-width=".9"/>`; });
        const scroll = `<rect x="-100" y="-34" width="200" height="68" fill="url(#${p}paper)"/>` +
          `<rect x="-108" y="-40" width="9" height="80" rx="3" fill="#3a2010"/><rect x="99" y="-40" width="9" height="80" rx="3" fill="#3a2010"/>` +
          `<circle cx="-103.5" cy="-43" r="4" fill="#d9b25a"/><circle cx="-103.5" cy="43" r="4" fill="#d9b25a"/><circle cx="103.5" cy="-43" r="4" fill="#d9b25a"/><circle cx="103.5" cy="43" r="4" fill="#d9b25a"/>` +
          `<g filter="url(#${p}gl)">${lines}<path d="M0,22c-10,0 -14,-8 -10,-14c-4,-6 0,-12 10,-12c10,0 14,6 10,12c4,6 0,14 -10,14Z" fill="none" stroke="#ffd27a" stroke-width="1.1"/><circle cx="0" cy="3" r="3" fill="#ffd27a"/></g>` +
          `<path d="M-88,14h40M-88,20h30M52,14h36M60,20h28" stroke="#6a4a2a" stroke-width="1" opacity=".6"/><rect x="72" y="-28" width="12" height="12" fill="#b3261e"/>`;
        const god = `<path d="M-120,200C-110,120 -70,90 -40,80C-36,50 -30,30 -20,20L-28,-20L-8,6C-4,4 4,4 8,6L28,-20L20,20C30,30 36,50 40,80C70,90 110,120 120,200Z" fill="#0a0612" opacity=".85"/>` +
          `<path d="M-12,40l8,3M12,40l-8,3" stroke="#ff3a2a" stroke-width="2.6" filter="url(#${p}gl)" class="pulse"/>`;
        return {
          sky: `<path d="M-20,40Q90,10 180,46T380,30L380,-20L-20,-20Z" fill="#120a20" opacity=".8"/>` +
            `<path d="M240,-5L222,48L238,50L214,110" stroke="#f4ecff" stroke-width="2" fill="none" class="flash" filter="url(#${p}gl)"/>` +
            `<path d="M70,0L82,40L70,42L86,84" stroke="#f4ecff" stroke-width="1.5" fill="none" class="flash" style="animation-delay:2.3s" filter="url(#${p}gl)"/>`,
          far: '',
          mid: G(180, 172, 1.9, god) + G(180, 116, 1, scroll, ' class="bob"'),
          near: G(250, 252, 1.25, figure({ col: '#08060c', blade: '#e8e4f0', ribbon: '#b3261e', rim: '#ffd27a' })),
          fg: ''
        };
      }
    },
    quangam: {
      cn: '光阴之外', names: ['quang am'], sky: ['#0d0203', '#5a0c0c', '#d8583a'], hue: 5, fx: 'redmist', accent: '#ff7a5a',
      tags: ['Huyết vụ mịt mù', 'Thần linh tàn diện', 'Đi giữa quang âm'],
      draw(R, p) {
        const face = `<path d="M0,-92C56,-92 72,-30 62,22C52,72 22,96 0,96C-22,96 -52,72 -62,22C-72,-30 -56,-92 0,-92Z" fill="#2a0606" opacity=".55"/>` +
          `<path d="M-40,-20q18,-10 32,-2M40,-20q-18,-10 -32,-2" stroke="#1a0303" stroke-width="5" fill="none" opacity=".8"/>` +
          `<path d="M-38,-6q14,8 28,0" stroke="#120202" stroke-width="2.4" fill="none"/>` +
          `<path d="M10,-6q14,-8 28,0q-14,8 -28,0Z" fill="#ff4a2a" filter="url(#${p}gl)" class="pulse"/><circle cx="24" cy="-6" r="3" fill="#ffe0a0"/>` +
          `<path d="M0,-2v34l-8,6M-18,58q18,8 36,0" stroke="#120202" stroke-width="2.4" fill="none"/>` +
          `<path d="M-30,-80L-12,-40L-26,-6L-10,30L-24,70M40,-70L26,-30L44,10" stroke="#ffb070" stroke-width="1.2" fill="none" opacity=".7"/>` +
          `<path d="M46,30L70,10L72,60L50,80Z" fill="url(#${p}sky)"/><path d="M80,0l10,-6l2,12ZM86,40l12,4l-8,8Z" fill="#2a0606" opacity=".6"/>`;
        let ruins = '';
        [[60, 270, 70], [110, 268, 40], [250, 272, 90], [300, 270, 50]].forEach(c => {
          ruins += `<rect x="${c[0] - 6}" y="${c[1] - c[2]}" width="12" height="${c[2]}" fill="#1a0808"/><path d="M${c[0] - 6},${c[1] - c[2]}l4,-6l3,4l5,-8v10Z" fill="#1a0808"/>`;
        });
        ruins += `<path d="M90,230q50,-40 100,0" stroke="#1a0808" stroke-width="9" fill="none"/><path d="M200,236h70" stroke="#1a0808" stroke-width="7"/>`;
        return {
          sky: `<circle cx="180" cy="110" r="150" fill="url(#${p}halo)" opacity=".35"/>`,
          far: G(180, 118, 1.15, face, ' class="breathe"'),
          mid: ruins,
          near: G(172, 262, 1.3, figure({ col: '#0a0303', ribbon: '#e0301e', rim: '#ff8a5a', blade: '#1a1a1a' })),
          fg: ''
        };
      }
    },
    daupha: {
      cn: '斗破苍穹', names: ['dau pha'], sky: ['#1a0408', '#7a1a14', '#ff9a3c'], hue: 18, fx: 'flames', accent: '#ffb347',
      tags: ['Dị hỏa bảng', 'Luyện đan sư', 'Đấu khí hóa dực'],
      draw(R, p) {
        const flames = [['#5fff9a', -14, 1], ['#4ac8ff', 12, .9], ['#ffffff', 0, 1.1], ['#c86aff', -26, .7], ['#ff7a2a', 26, .75]];
        let fl = '';
        flames.forEach((c, i) => { fl += G(c[1], -44, c[2], `<path d="M0,0C-14,-16 -6,-36 0,-58C6,-36 14,-16 0,0Z" fill="${c[0]}" opacity=".85"/>`, ` class="flick" style="animation-delay:${i * .2}s"`); });
        const cauldron = `<g filter="url(#${p}gl)">${fl}</g>` +
          `<path d="M-6,52L-30,6L-20,4ZM6,52L30,6L20,4ZM0,58L-4,8h8Z" fill="#3a2410"/>` +
          `<path d="M-32,-40C-36,-8 -24,8 0,10C24,8 36,-8 32,-40Z" fill="url(#${p}bronze)"/>` +
          `<ellipse cx="0" cy="-40" rx="35" ry="6" fill="#8a5a1a"/><ellipse cx="0" cy="-40" rx="28" ry="3.6" fill="#ffcf6a" opacity=".8"/>` +
          `<rect x="-36" y="-54" width="8" height="14" rx="2" fill="#7a4a12"/><rect x="28" y="-54" width="8" height="14" rx="2" fill="#7a4a12"/>` +
          `<path d="M-24,-22h48M-26,-12h52" stroke="#3a2410" stroke-width="1.2"/><circle cx="0" cy="-18" r="7" fill="none" stroke="#ffcf6a" stroke-width="1.3"/>` +
          `<circle cx="0" cy="-118" r="16" fill="url(#${p}orb)" class="pulse"/><circle cx="0" cy="-118" r="5.5" fill="#fff3c8" filter="url(#${p}gl)"/>`;
        const wings = `<path d="M0,-24C-30,-60 -80,-70 -110,-50C-80,-50 -60,-40 -50,-30C-70,-34 -90,-26 -100,-14C-70,-20 -40,-18 0,-14Z" fill="url(#${p}fire)" opacity=".85" class="flutter"/>` +
          `<path d="M0,-24C30,-60 80,-70 110,-50C80,-50 60,-40 50,-30C70,-34 90,-26 100,-14C70,-20 40,-18 0,-14Z" fill="url(#${p}fire)" opacity=".85" class="flutter"/>`;
        return {
          sky: sun(p, 250, 120, 22, '#ffe0a0'),
          far: `<path d="M-20,250Q60,220 140,246T300,236T380,244V300H-20Z" fill="#7a3410" opacity=".8"/>` + tower(300, 236, .8, 3, '#3a1a10', '#1a0a08', '#ffcf6a'),
          mid: G(110, 236, 1.15, cauldron),
          near: G(260, 250, 1, `<g filter="url(#${p}gl)">${wings}</g>` + figure({ col: '#140606', rim: '#ffb347', blade: '#0a0a0a' }), ' class="bob"'),
          fg: ''
        };
      }
    },
    giathien: {
      cn: '遮天', names: ['gia thien'], sky: ['#010208', '#0b1236', '#3a2a5a'], hue: 230, fx: 'stardust', accent: '#e8c26a',
      tags: ['Cửu long kéo quan', 'Tinh không hoang cổ', 'Thánh thể Hoang Cổ'],
      draw(R, p) {
        const cx = 268, cy = 150;
        let dragons = '';
        for (let i = 0; i < 9; i++) {
          const y0 = cy - 32 + i * 8, amp = 5 + R() * 4, ph = R() * 6;
          let d = `M${cx - 34},${y0 + 2}`;
          for (let x = cx - 40; x >= 8; x -= 10) d += `L${x},${f(y0 + Math.sin(x * .05 + ph) * amp - (cx - x) * .18)}`;
          const ex = 8, ey = f(y0 + Math.sin(ex * .05 + ph) * amp - (cx - ex) * .18);
          dragons += `<path d="${d}" stroke="#1a1208" stroke-width="5" fill="none" stroke-linejoin="round"/>` +
            `<path d="${d}" stroke="#c9a45a" stroke-width="5" fill="none" stroke-dasharray="1.5 3" opacity=".6"/>` +
            `<path d="M${ex + 2},${ey}l-12,-5l3,5l-6,3Z" fill="#3a2410"/><circle cx="${ex - 4}" cy="${ey - 1}" r="1" fill="#ffd27a"/><path d="M${ex - 2},${ey - 2}l-4,-6M${ex + 1},${ey - 2}l-1,-6" stroke="#c9a45a" stroke-width=".8"/>` +
            `<path d="M${cx - 40},${y0 + 2}L${cx - 30},${cy}" stroke="#8a7040" stroke-width=".7" stroke-dasharray="2 1.5"/>`;
        }
        const coffin = `<path d="M-36,-10L36,-16L40,8L-40,14Z" fill="url(#${p}bronze)"/><path d="M-36,-10L36,-16L36,-12L-36,-6Z" fill="#ffe0a0" opacity=".45"/>` +
          `<path d="M-26,0h52M-20,6h40" stroke="#3a2410" stroke-width="1.2"/><circle cx="0" cy="0" r="5" fill="none" stroke="#ffd27a" stroke-width="1.2"/>` +
          `<ellipse cx="0" cy="0" rx="60" ry="30" fill="url(#${p}orb)" opacity=".35" class="pulse"/>`;
        return {
          sky: stars(R, 140, 300) + `<ellipse cx="180" cy="120" rx="260" ry="50" fill="url(#${p}band)" transform="rotate(-20 180 120)"/>` +
            `<circle cx="70" cy="70" r="26" fill="url(#${p}mars)"/><circle cx="310" cy="300" r="60" fill="url(#${p}planet)" opacity=".7"/>`,
          far: '',
          mid: `<g class="drift-s">${dragons}${G(cx, cy, 1.6, coffin)}</g>`,
          near: '',
          fg: ''
        };
      }
    },
    hoanmy: {
      cn: '完美世界', names: ['the gioi hoan my', 'hoan my'], sky: ['#06130f', '#1e4a3a', '#c9b06a'], hue: 120, fx: 'willow', accent: '#9dffb0',
      tags: ['Liễu thần thủ hộ', 'Thạch thôn Đại Hoang', 'Chí tôn cốt'],
      draw(R, p) {
        let strands = '';
        [[-10, -150], [20, -160], [44, -140], [-30, -130], [60, -118]].forEach(b => {
          for (let i = 0; i < 6; i++) {
            const x = b[0] + i * 5 - 12, len = 50 + R() * 60;
            strands += `<path d="M${x},${b[1]}q${f((R() - .5) * 10)},${f(len * .5)} ${f((R() - .5) * 8)},${f(len)}" stroke="#9dffb0" stroke-width="1" fill="none" opacity=".8" class="sway" style="animation-delay:${f(R() * 3)}s"/>`;
          }
        });
        const tree = `<path d="M-30,0C-26,-40 -34,-80 -16,-120L-22,-148L-8,-130L-2,-160L8,-134L20,-150L16,-118C30,-80 24,-40 34,0Z" fill="#1a120c"/>` +
          `<path d="M-10,-20q6,-30 -2,-60M12,-40q-4,-30 6,-56" stroke="#ff7a3a" stroke-width="1.2" fill="none" opacity=".6" class="glow"/>` +
          `<path d="M-2,-150C10,-160 30,-150 44,-140M10,-140C30,-130 50,-125 60,-118M-16,-128C-24,-132 -30,-130 -30,-130" stroke="#3a2a18" stroke-width="3" fill="none"/>` +
          `<g filter="url(#${p}gl)">${strands}</g>`;
        let village = '';
        for (let i = 0; i < 6; i++) {
          const x = 180 + i * 30 + (R() - .5) * 8, y = 268;
          village += `<ellipse cx="${x}" cy="${y - 6}" rx="11" ry="7" fill="#3a3a34"/><path d="M${x - 14},${y - 9}L${x},${y - 24}L${x + 14},${y - 9}Z" fill="#5a4424"/><rect x="${x - 2}" y="${y - 8}" width="4" height="6" fill="#ffcf6a" class="glow"/>`;
        }
        const bird = `<path d="M0,0C-30,-14 -70,-16 -110,-4C-80,-6 -50,0 -30,8C-10,6 10,6 30,8C50,0 80,-6 110,-4C70,-16 30,-14 0,0Z" fill="#0a1410" opacity=".7"/><path d="M0,0l-6,14h12Z" fill="#0a1410" opacity=".7"/>`;
        return {
          sky: sun(p, 250, 150, 18, '#fff0c0') + G(110, 70, .9, bird, ' class="drift-s"'),
          far: '',
          mid: village + G(110, 272, 1.15, tree),
          near: G(180, 278, 1, figure({ col: '#0a120c', rim: '#c9f5d0' })),
          fg: ''
        };
      }
    },
    tiennghich: {
      cn: '仙逆', names: ['tien nghich'], sky: ['#050103', '#2a050c', '#6a1a22'], hue: 350, fx: 'ash', accent: '#ff5a5a',
      tags: ['Thuận là phàm, nghịch là tiên', 'Huyết nguyệt', 'Châu nghịch thiên'],
      draw(R, p) {
        let swirl = '';
        for (let i = 0; i < 5; i++) swirl += `<ellipse cx="180" cy="110" rx="${90 + i * 26}" ry="${30 + i * 10}" fill="none" stroke="#5a0c14" stroke-width="${6 - i}" opacity="${f(.5 - i * .07)}" transform="rotate(${-10 + i * 6} 180 110)"/>`;
        let steles = '';
        for (let i = 0; i < 7; i++) {
          const x = 30 + i * 22 + R() * 6, h = 14 + R() * 10;
          steles += `<path d="M${x - 4},250v-${f(h)}q4,-5 8,0v${f(h)}Z" fill="#14070a"/>`;
        }
        return {
          sky: `<g class="spin" style="transform-origin:180px 110px;animation-duration:120s">${swirl}</g>` + moon(p, 180, 110, 48, `url(#${p}bloodmoon)`),
          far: steles + `<path d="M40,240q30,-30 70,0" stroke="#14070a" stroke-width="3" fill="none"/>`,
          mid: `<path d="M200,300L230,196L262,190L300,300Z" fill="#0c0406"/><path d="M300,196q-10,-30 6,-50q-2,20 10,30q-6,-24 14,-36" stroke="#0c0406" stroke-width="3" fill="none"/>`,
          near: G(246, 194, 1.4, figure({ col: '#050203', rim: '#ff6a6a', ribbon: '#e8e8e8', orb: 1, p: p })),
          fg: ''
        };
      }
    },
    daula: {
      cn: '斗罗大陆', names: ['dau la'], sky: ['#030614', '#16205a', '#5a4aa0'], hue: 235, fx: 'blue', accent: '#7ab8ff',
      tags: ['Võ hồn thức tỉnh', 'Hồn hoàn vạn năm', 'Lam Ngân Thảo'],
      draw(R, p) {
        const cols = ['#ffe04a', '#ffe04a', '#b45cff', '#b45cff', '#2a0a3a', '#2a0a3a'];
        let back = '', front = '';
        cols.forEach((c, i) => {
          const y = -3 - i * 6, rx = 17 + i * 1.2;
          const st = `stroke="${c}" stroke-width="2"`;
          back += `<path d="M${-rx},${y}A${rx},4.5 0 0 1 ${rx},${y}" ${st} fill="none" opacity=".75"/>`;
          front += `<path d="M${-rx},${y}A${rx},4.5 0 0 0 ${rx},${y}" ${st} fill="none"/>` + (i >= 4 ? `<path d="M${-rx},${y}A${rx},4.5 0 0 0 ${rx},${y}" stroke="#c060ff" stroke-width="1" fill="none"/>` : '');
        });
        let grass = '';
        for (let i = 0; i < 70; i++) {
          const x = R() * W, y = 250 + R() * 40, h = 10 + R() * 18;
          grass += `<path d="M${f(x)},${f(y)}q${f((R() - .5) * 6)},-${f(h / 2)} ${f((R() - .5) * 10)},-${f(h)}" stroke="#5ab8ff" stroke-width="1.2" fill="none" opacity="${f(.5 + R() * .5)}" class="sway" style="animation-delay:${f(R() * 3)}s"/>`;
        }
        const castle = tower(90, 222, 1.2, 4, '#1a1a3a', '#0c0c20', '#ffe7a0') + tower(60, 230, .8, 2, '#1a1a3a', '#0c0c20', '#ffe7a0') + tower(122, 230, .8, 2, '#1a1a3a', '#0c0c20', '#ffe7a0');
        return {
          sky: stars(R, 80, 200) + moon(p, 280, 76, 24) + moon(p, 316, 112, 9),
          far: castle,
          mid: `<g filter="url(#${p}gl)">${grass}</g>`,
          near: G(220, 254, 2.3, `<g filter="url(#${p}gl)">${back}</g>` + figure({ col: '#080a18', rim: '#9ac8ff' }) + `<g filter="url(#${p}gl)" class="pulse">${front}</g>`),
          fg: ''
        };
      }
    },
    thonphe: {
      cn: '吞噬星空', names: ['thon phe'], sky: ['#01020a', '#0a1638', '#3a6a9a'], hue: 210, fx: 'meteors', accent: '#6ad8ff',
      tags: ['Thành căn cứ', 'Quái thú hoang dã', 'Võ giả vũ trụ'],
      draw(R, p) {
        let city = '';
        for (let i = 0; i < 16; i++) {
          const x = 150 + i * 13, h = 40 + R() * 80;
          city += `<rect x="${x}" y="${f(250 - h)}" width="11" height="${f(h)}" fill="#0c1426"/>`;
          for (let k = 0; k < h / 9; k++) if (R() < .5) city += `<rect x="${x + 2 + (k % 2) * 4}" y="${f(254 - h + k * 9)}" width="2.4" height="3" fill="#8ae0ff" opacity=".8"/>`;
        }
        city += `<path d="M140,252A100,90 0 0 1 362,252" fill="#6ad8ff" opacity=".1" stroke="#6ad8ff" stroke-width="1.2" class="pulse"/>`;
        const beast = `<path d="M0,0C10,-30 30,-50 50,-56L58,-80L64,-56C80,-60 96,-52 104,-36L120,-50L114,-28C122,-14 120,0 120,0Z" fill="#05070c"/>` +
          `<circle cx="60" cy="-40" r="2.4" fill="#ff3a2a" filter="url(#${p}gl)" class="pulse"/><circle cx="72" cy="-42" r="2.4" fill="#ff3a2a" filter="url(#${p}gl)" class="pulse"/>`;
        return {
          sky: stars(R, 110, 240) + `<circle cx="80" cy="90" r="64" fill="url(#${p}planet)"/><ellipse cx="80" cy="90" rx="100" ry="14" fill="none" stroke="#9ad8ff" stroke-width="1.4" opacity=".55" transform="rotate(-16 80 90)"/>`,
          far: G(0, 262, 1, beast, ''),
          mid: city,
          near: G(110, 262, 1.3, figure({ col: '#04060c', rim: '#6ad8ff', blade: '#cfe9ff' })) +
            `<path d="M220,80l40,-10" stroke="#9ae8ff" stroke-width="1.4" filter="url(#${p}gl)" class="streak"/>`,
          fg: ''
        };
      }
    },
    vinhsinh: {
      cn: '永生', names: ['vinh sinh'], sky: ['#1a1430', '#8a6a8a', '#ffe0a8'], hue: 40, fx: 'gold', accent: '#ffd27a',
      tags: ['Tiên môn rộng mở', 'Đạo vĩnh sinh', 'Hạc vờn mây'],
      draw(R, p) {
        const gate = `<rect x="-60" y="-110" width="16" height="110" fill="#6a1a14"/><rect x="44" y="-110" width="16" height="110" fill="#6a1a14"/>` +
          `<rect x="-44" y="-110" width="88" height="110" fill="url(#${p}gate)"/>` +
          `<rect x="-76" y="-120" width="152" height="12" fill="#3a1a10"/>` + roof(0, -120, 92, 20, '#1f1a2a') + roof(0, -144, 58, 16, '#1f1a2a') +
          `<rect x="-18" y="-140" width="36" height="14" fill="#d9b25a"/><path d="M-10,-133h20" stroke="#3a2504" stroke-width="2"/>`;
        let steps = '';
        for (let i = 0; i < 14; i++) steps += `<path d="M${f(-44 - i * 5)},${i * 7}h${f(88 + i * 10)}" stroke="#f4e6c8" stroke-width="2" opacity="${f(.8 - i * .04)}"/>`;
        let cr = '';
        for (let i = 0; i < 7; i++) {
          const x = 30 + R() * 300, y = 40 + R() * 100, s = 3 + R() * 3;
          cr += `<path d="M${f(x - s * 2.4)},${f(y)}q${f(s)},-${f(s * 1.2)} ${f(s * 2.4)},0q${f(s)},-${f(s * 1.2)} ${f(s * 2.4)},0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".85"/>`;
        }
        return {
          sky: sun(p, 180, 120, 20, '#fff4d0') + rays(180, 120, 11, 360, 2.2, '#fff4d0', .1),
          far: '',
          mid: G(180, 176, 1, gate + G(0, 0, 1, steps)) + xiangyun(70, 190, 1.4, '#fff8ec', '#e8c26a') + xiangyun(300, 200, 1.2, '#fff8ec', '#e8c26a') + xiangyun(180, 236, 1.8, '#fffaf0', '#e8c26a'),
          near: `<g class="drift-s">${cr}</g>` + G(180, 168, 1, figure({ col: '#2a1a1a', rim: '#fff4d0', ribbon: '#fff' })),
          fg: ''
        };
      }
    },
    mucthan: {
      cn: '牧神记', names: ['muc than'], sky: ['#05030a', '#2a1838', '#a8603a'], hue: 25, fx: 'embers', accent: '#ffb35c',
      tags: ['Đại Khư', 'Tàn Lão thôn', 'Thạch tượng thủ hộ'],
      draw(R, p) {
        const statue = `<path d="M-56,0C-58,-50 -54,-96 -40,-112C-30,-118 -18,-120 -14,-124L-14,-134L14,-134L14,-124C18,-120 30,-118 40,-112C54,-96 58,-50 56,0Z" fill="url(#${p}stone)"/>` +
          `<path d="M-14,-134C-18,-150 -16,-166 0,-170C16,-166 18,-150 14,-134Z" fill="url(#${p}stone)"/>` +
          `<path d="M-16,-166l5,-12l5,8l6,-14l6,14l5,-8l5,12Z" fill="#5a5a66"/>` +
          `<path d="M-9,-152h6M3,-152h6" stroke="#ffd27a" stroke-width="2.4" filter="url(#${p}gl)" class="pulse"/>` +
          `<path d="M-40,-108C-48,-82 -30,-70 -8,-74M40,-108C48,-82 30,-70 8,-74" stroke="#3a3a44" stroke-width="7" fill="none" stroke-linecap="round"/>` +
          `<path d="M-30,-60C-26,-30 -30,-10 -34,0M30,-60C26,-30 30,-10 34,0M0,-60V0M-20,-40L-24,-14M10,-120L16,-96" stroke="#1a1a22" stroke-width="1.3" fill="none" opacity=".8"/>` +
          `<rect x="-6" y="-86" width="12" height="14" rx="3" fill="#3a2a1a"/><circle cx="0" cy="-92" r="26" fill="url(#${p}orb)" class="pulse"/><path d="M0,-82c-5,-6 -3,-12 0,-16c3,4 5,10 0,16Z" fill="#fff0a8" filter="url(#${p}gl)" class="flick"/>`;
        let dark = `<path d="M-20,250C20,200 60,230 90,206C120,190 140,226 170,210C200,196 230,226 270,204C300,190 330,222 380,206V260H-20Z" fill="#000" opacity=".92"/>`;
        for (let i = 0; i < 12; i++) {
          const x = R() * 360, y = 214 + R() * 30;
          dark += `<g class="blink" style="animation-delay:${f(R() * 5)}s"><circle cx="${f(x)}" cy="${f(y)}" r="1.2" fill="#ff4a2a"/><circle cx="${f(x + 5)}" cy="${f(y)}" r="1.2" fill="#ff4a2a"/></g>`;
        }
        let village = '';
        for (let i = 0; i < 6; i++) village += house(110 + i * 28 + (R() - .5) * 6, 274, 22, 10, '#2a1c14', '#120c08', '#ffcf6a');
        return {
          sky: stars(R, 40, 120) + moon(p, 80, 70, 16),
          far: dark,
          mid: G(250, 268, 1, statue),
          near: village + `<path d="M84,276V252M100,276V252M84,252h16" stroke="#2a1c14" stroke-width="3"/><circle cx="84" cy="250" r="7" fill="url(#${p}orb)" class="pulse"/>`,
          fg: ''
        };
      }
    }
  };
  const BY_MONTH = ['', 'kiemlai', 'phamnhan', 'thuongnguyen', 'quangam', 'daupha', 'giathien', 'hoanmy', 'tiennghich', 'daula', 'thonphe', 'vinhsinh', 'mucthan'];
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
  function filmKey(film, month) {
    const n = norm(film);
    if (n) for (const k in FILMS) if (FILMS[k].names.some(x => n.indexOf(x) >= 0)) return k;
    return BY_MONTH[month] || 'kiemlai';
  }

  function scene(month, color, id, still, film) {
    const key = filmKey(film, month), F = FILMS[key], R = rng(month * 7919 + key.length * 131), p = id || ('a' + month), h = F.hue;
    const L = F.draw(R, p);
    const defs = `<defs>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${F.sky[0]}"/><stop offset=".55" stop-color="${F.sky[1]}"/><stop offset="1" stop-color="${F.sky[2]}"/></linearGradient>
      <radialGradient id="${p}halo"><stop offset="0" stop-color="#fff4cf" stop-opacity=".85"/><stop offset=".3" stop-color="${F.accent}" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}moon" cx=".4" cy=".35"><stop offset="0" stop-color="#fffdf4"/><stop offset=".75" stop-color="#f7e5b4"/><stop offset="1" stop-color="#e5c47a"/></radialGradient>
      <radialGradient id="${p}bloodmoon" cx=".4" cy=".35"><stop offset="0" stop-color="#ffb0a0"/><stop offset=".6" stop-color="#d8302a"/><stop offset="1" stop-color="#6a0a0a"/></radialGradient>
      <radialGradient id="${p}orb"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="${F.accent}" stop-opacity=".55"/><stop offset="1" stop-color="${F.accent}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}planet" cx=".35" cy=".3"><stop offset="0" stop-color="#cfe8ff"/><stop offset=".6" stop-color="#3a6ab0"/><stop offset="1" stop-color="#0a1a3a"/></radialGradient>
      <radialGradient id="${p}mars" cx=".35" cy=".3"><stop offset="0" stop-color="#ffc09a"/><stop offset=".7" stop-color="#b0402a"/><stop offset="1" stop-color="#3a0a0a"/></radialGradient>
      <linearGradient id="${p}band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5ad0" stop-opacity="0"/><stop offset=".5" stop-color="#c8a8ff" stop-opacity=".4"/><stop offset="1" stop-color="#4a7ad0" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}slash" x1="0" x2="1"><stop offset="0" stop-color="#bfe8ff" stop-opacity="0"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#bfe8ff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}vial" x1="0" x2="1"><stop offset="0" stop-color="#2fae6a"/><stop offset=".45" stop-color="#c8ffd8"/><stop offset="1" stop-color="#1a7a4a"/></linearGradient>
      <linearGradient id="${p}bronze" x1="0" x2="1"><stop offset="0" stop-color="#5a3a12"/><stop offset=".45" stop-color="#d9a44a"/><stop offset="1" stop-color="#4a2a0a"/></linearGradient>
      <linearGradient id="${p}stone" x1="0" x2="1"><stop offset="0" stop-color="#2a2a34"/><stop offset=".4" stop-color="#7a7a86"/><stop offset="1" stop-color="#22222a"/></linearGradient>
      <linearGradient id="${p}paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2e2bc" stop-opacity=".92"/><stop offset="1" stop-color="#c9ac78" stop-opacity=".92"/></linearGradient>
      <linearGradient id="${p}gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#ffd98a" stop-opacity=".6"/></linearGradient>
      <linearGradient id="${p}fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe7a0"/><stop offset=".5" stop-color="#ff8a2a"/><stop offset="1" stop-color="#ff3a1a" stop-opacity=".2"/></linearGradient>
      <linearGradient id="${p}vig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".3" stop-color="#000" stop-opacity="0"/></linearGradient>
      ${[0, 1, 2, 3].map(i => `<linearGradient id="${p}m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hsl(h + 10 - i * 6, 30 - i * 3, 40 - i * 9)}"/><stop offset="1" stop-color="${hsl(h + 10 - i * 6, 30 - i * 3, 12 - i * 2)}"/></linearGradient>`).join('')}
      <filter id="${p}blur" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="${p}gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>`;
    const Lr = (d, inner) => inner ? `<g class="px" style="--d:${d}">${inner}</g>` : '';
    const rim = F.accent, ink = hsl(h, 30, 6);
    let s = `<svg class="scene${still ? ' still' : ''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` + defs;
    s += Lr(.06, `<rect x="-40" y="-40" width="${W + 80}" height="${H + 80}" fill="url(#${p}sky)"/>` + L.sky);
    s += Lr(.14, L.far);
    s += Lr(.2, ridge(R, 282, 40, 110, 70, 120, `url(#${p}m0)`, ink, rim) + `<ellipse cx="180" cy="276" rx="260" ry="16" fill="#f4fbff" opacity=".18" filter="url(#${p}blur)" class="drift"/>`);
    s += Lr(.35, L.mid);
    s += Lr(.5, ridge(R, 330, 24, 60, 60, 110, `url(#${p}m1)`, ink, rim) +
      `<ellipse cx="120" cy="326" rx="240" ry="18" fill="#f4fbff" opacity=".16" filter="url(#${p}blur)" class="drift" style="animation-direction:alternate-reverse"/>`);
    s += Lr(.7, L.near);
    s += Lr(.85, ridge(R, 410, 16, 40, 80, 140, `url(#${p}m3)`, '', ''));
    s += Lr(1, L.fg);
    s += `<rect width="${W}" height="${H}" fill="url(#${p}vig)"/>`;
    return s + '</svg>';
  }
  function info(film, month) {
    const k = filmKey(film, month), F = FILMS[k];
    return { key: k, cn: F.cn, tags: F.tags, fx: F.fx, accent: F.accent, flash: !!F.flash };
  }
  return { scene: scene, info: info, fx: function (m, film) { return info(film, m).fx; } };
})();

/* Hiệu ứng hạt bay trên tranh, mỗi phim một kiểu. */
const FX = (function () {
  // dir: 1 rơi xuống, -1 bay lên, 0 lơ lửng, 'x' bay ngang, 'm' sao băng
  const KINDS = {
    swords: { n: 7, dir: 'x', col: ['220,245,255'], len: 26 },
    spirit: { n: 34, dir: -1, col: ['150,255,180', '220,255,230'], r: [1, 2.4], glow: 1 },
    ash: { n: 40, dir: -1, col: ['255,110,80', '120,110,120'], r: [.8, 2], glow: 1 },
    redmist: { n: 26, dir: 0, col: ['255,70,50'], r: [2, 5], glow: 1, soft: 1 },
    flames: { n: 46, dir: -1, col: ['95,255,154', '74,200,255', '255,255,255', '200,106,255', '255,140,60'], r: [.8, 2.2], glow: 1 },
    stardust: { n: 40, dir: 0, col: ['255,230,170', '190,210,255'], r: [.6, 1.6], glow: 1 },
    willow: { n: 30, dir: 0, col: ['157,255,176'], r: [1, 2.2], glow: 1 },
    blue: { n: 40, dir: -1, col: ['90,184,255', '180,220,255'], r: [1, 2.2], glow: 1 },
    meteors: { n: 3, dir: 'm' },
    gold: { n: 36, dir: -1, col: ['255,215,130', '255,245,210'], r: [.8, 2], glow: 1 },
    embers: { n: 40, dir: -1, col: ['255,160,80', '255,90,40'], r: [.8, 2], glow: 1 },
    snow: { n: 70, dir: 1, col: ['255,255,255'], r: [.8, 2.6] }
  };
  let cv, ctx, K = null, kind = '', parts = [], raf = 0, w = 0, h = 0, visible = true;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spawn(init) {
    const p = { x: rnd(0, w), y: rnd(0, h), vx: 0, vy: 0, a: rnd(0, 6.28), t: rnd(0, 100), wait: 0 };
    p.r = K.r ? rnd(K.r[0], K.r[1]) : 1;
    p.c = K.col ? K.col[Math.floor(Math.random() * K.col.length)] : '255,255,255';
    if (K.dir === 1) { if (!init) p.y = -10; p.vy = rnd(.25, .9); }
    else if (K.dir === -1) { if (!init) p.y = h + 10; p.vy = -rnd(.25, .9); }
    else if (K.dir === 0) { p.vx = rnd(-.25, .25); p.vy = rnd(-.2, .2); }
    else if (K.dir === 'x') { p.x = init ? rnd(-w, w) : -60; p.y = rnd(10, h * .6); p.vx = rnd(6, 10); p.vy = rnd(-1.2, -.4); p.wait = init ? rnd(0, 200) : rnd(40, 240); }
    else if (K.dir === 'm') { p.x = rnd(w * .3, w * 1.2); p.y = rnd(-20, h * .35); p.vx = -rnd(4, 7); p.vy = rnd(2, 3.5); p.wait = rnd(30, 300); }
    return p;
  }
  function resize() {
    if (!cv) return;
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function fill() { parts = K ? Array.from({ length: Math.round(K.n * Math.min(1.4, (w * h) / (390 * 450))) }, () => spawn(true)) : []; }
  function streak(p, col, k) {
    const g = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * k, p.y - p.vy * k);
    g.addColorStop(0, 'rgba(' + col + ',.95)'); g.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * k, p.y - p.vy * k); ctx.stroke();
  }
  function step() {
    raf = 0;
    if (!visible || !K) return;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.t += 1;
      if (K.dir === 'm' || K.dir === 'x') {
        if (p.wait > 0) { p.wait--; continue; }
        p.x += p.vx; p.y += p.vy;
        streak(p, K.dir === 'x' ? K.col[0] : '255,250,220', K.dir === 'x' ? 5 : 14);
        if (p.x < -80 || p.x > w + 80 || p.y > h + 40) parts[i] = spawn(false);
        continue;
      }
      p.x += p.vx + Math.sin(p.t / 40 + p.a) * (K.dir === 1 ? .35 : .18);
      p.y += p.vy;
      if (K.dir === 0) { p.vx = (p.vx + rnd(-.02, .02)) * .99; p.vy = (p.vy + rnd(-.02, .02)) * .99; }
      if (p.y > h + 12 || p.y < -20 || p.x < -20 || p.x > w + 20) { parts[i] = spawn(false); continue; }
      const a = .5 + Math.sin(p.t / 18 + p.a) * .5;
      if (K.glow) {
        const rr = p.r * (K.soft ? 8 : 4);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
        g.addColorStop(0, 'rgba(' + p.c + ',' + (K.soft ? .25 : .9) * a + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 6.28); ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(' + p.c + ',.85)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      }
    }
    raf = requestAnimationFrame(step);
  }
  function start() { if (!raf && visible && K && !reduce) raf = requestAnimationFrame(step); }
  return {
    mount: function (canvas) {
      cv = canvas; ctx = cv.getContext('2d');
      resize();
      window.addEventListener('resize', function () { resize(); fill(); });
      document.addEventListener('visibilitychange', function () { visible = !document.hidden; start(); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting && !document.hidden; start(); }).observe(cv);
    },
    set: function (k) {
      if (!cv || k === kind) return;
      kind = k; K = KINDS[k] || null; resize(); fill();
      ctx.clearRect(0, 0, w, h);
      start();
    }
  };
})();


(function () {
  'use strict';
  const $ = function (id) { return document.getElementById(id); };
  const esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const pad = function (n) { return (n < 10 ? '0' : '') + n; };
  const DOW = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const DOW_S = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const COLORS = ['#e8c26a', '#ff6d5c', '#5fdcae', '#8fd0ff', '#c39bff'];
  const REPEATS = ['Không', 'Hằng năm', 'Hằng tháng'];
  const D = BOOT || { months: [], holidays: [], events: [], sheetUrl: '' };
  D.quotes = D.quotes || [];
  // Người xem và app cài trên điện thoại: sự kiện riêng lưu trên chính máy đó.
  const LOCAL = typeof GUEST !== 'undefined' && GUEST;
  const PWA = typeof window.PWA_CONF === 'object' && window.PWA_CONF;
  const LKEY = 'lich-kiem-lai-events', DKEY = 'lich-kiem-lai-data';
  if (LOCAL) { try { D.events = JSON.parse(localStorage.getItem(LKEY) || '[]'); } catch (e) { D.events = []; } }
  if (PWA) {
    try { const c = JSON.parse(localStorage.getItem(DKEY) || 'null'); if (c && c.months && c.months.length) { D.months = c.months; D.quotes = c.quotes || D.quotes; D.holidays = c.holidays || D.holidays; } } catch (e) { /* dùng dữ liệu kèm app */ }
  }
  function saveLocal() { try { localStorage.setItem(LKEY, JSON.stringify(D.events)); } catch (e) { /* bộ nhớ đầy */ } }
  function saveEventAny(p) {
    if (!LOCAL) return api('saveEvent', p);
    const e = { id: p.id || Math.random().toString(36).slice(2, 10), title: String(p.title).slice(0, 200), day: String(p.day),
      month: p.repeat === 'Hằng tháng' ? '' : String(p.month), year: p.repeat === 'Không' ? String(p.year) : '',
      cal: p.cal, repeat: p.repeat, time: p.time || '', note: p.note || '', color: p.color || '' };
    const i = D.events.findIndex(function (x) { return x.id === e.id; });
    if (i >= 0) D.events[i] = e; else D.events.push(e);
    saveLocal();
    return Promise.resolve(e);
  }
  function deleteEventAny(id) {
    if (!LOCAL) return api('deleteEvent', { id: id });
    D.events = D.events.filter(function (x) { return x.id !== id; });
    saveLocal();
    return Promise.resolve({ ok: true });
  }

  function todayParts() { const n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; }
  let T = todayParts();
  let view = { y: T.y, m: T.m };
  let sel = { y: T.y, m: T.m, d: T.d };

  /* ---------- Gọi máy chủ ---------- */
  let busyN = 0;
  function busy(k) { busyN = Math.max(0, busyN + k); $('busy').hidden = !busyN; }
  function api(a, p) {
    if (!window.google || !google.script || !google.script.run) return Promise.reject(new Error('Không kết nối được máy chủ.'));
    busy(1);
    return new Promise(function (res, rej) {
      google.script.run
        .withSuccessHandler(function (r) { busy(-1); res(JSON.parse(r)); })
        .withFailureHandler(function (e) { busy(-1); rej(e); })
        .api(a, JSON.stringify(p || {}));
    });
  }
  let toastT = 0;
  function toast(msg, bad) {
    const t = $('toast');
    t.textContent = msg; t.className = 'toast' + (bad ? ' bad' : ''); t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600);
  }
  const fail = function (e) { toast((e && e.message) || String(e), true); };

  /* ---------- Dữ liệu ngày ---------- */
  const isLunar = function (s) { return /^\s*(âm|am)\b/i.test(String(s || '')); };
  const dim = function (y, m) { return new Date(y, m, 0).getDate(); };
  function lunarDayHit(want, d, m, y, L) {
    return want === L.d || (want === 30 && L.d === 29 && AL.isLastLunarDay(d, m, y));
  }
  function holsOn(d, m, y, L) {
    return D.holidays.filter(function (h) {
      const hd = +h.day, hm = +h.month;
      if (isLunar(h.cal)) return !L.leap && hm === L.m && lunarDayHit(hd, d, m, y, L);
      return hd === d && hm === m;
    });
  }
  function evsOn(d, m, y, L) {
    return D.events.filter(function (e) {
      const ed = +e.day, em = +e.month, ey = +e.year, r = e.repeat;
      if (isLunar(e.cal)) {
        if (!lunarDayHit(ed, d, m, y, L)) return false;
        if (r === 'Hằng tháng') return true;
        if (L.leap || em !== L.m) return false;
        return r === 'Hằng năm' || ey === L.y;
      }
      if (r === 'Hằng tháng') return ed === d || (ed > dim(y, m) && d === dim(y, m));
      if (em !== m || ed !== d) return false;
      return r === 'Hằng năm' || ey === y;
    }).sort(function (a, b) { return (a.time || '99').localeCompare(b.time || '99'); });
  }
  function theme(m) {
    return D.months.filter(function (x) { return +x.month === m; })[0] || { month: String(m), film: '', title: '', line: '', image: '', color: '' };
  }
  const lunarText = function (L) { return L.d + ' tháng ' + AL.MONTH_VI[L.m] + (L.leap ? ' (nhuận)' : ''); };

  /* ---------- Ảnh tháng ---------- */
  const IDB = (function () {
    let p = null;
    function db() {
      if (!p) p = new Promise(function (res, rej) {
        const r = indexedDB.open('lich-tu-tien', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('img'); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error); };
      });
      return p;
    }
    return {
      get: function (k) {
        return db().then(function (d) {
          return new Promise(function (res) {
            const q = d.transaction('img').objectStore('img').get(k);
            q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); };
          });
        }).catch(function () { return null; });
      },
      set: function (k, v) {
        return db().then(function (d) {
          return new Promise(function (res) {
            const t = d.transaction('img', 'readwrite'); t.objectStore('img').put(v, k);
            t.oncomplete = res; t.onerror = res;
          });
        }).catch(function () {});
      }
    };
  })();
  function driveId(url) {
    const m = String(url || '').match(/\/d\/([\w-]{20,})|[?&]id=([\w-]{20,})/);
    return m ? (m[1] || m[2]) : '';
  }
  function shrink(src, max, q) {
    return new Promise(function (res, rej) {
      const im = new Image();
      im.onload = function () {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL('image/jpeg', q));
      };
      im.onerror = function () { rej(new Error('Không đọc được ảnh.')); };
      im.src = src;
    });
  }
  const imgMem = new Map();
  function driveImage(id) {
    if (imgMem.has(id)) return imgMem.get(id);
    const p = IDB.get(id).then(function (hit) {
      if (hit) return hit;
      return api('image', { id: id })
        .then(function (r) { return shrink(r.url, 1400, 0.84); })
        .then(function (u) { IDB.set(id, u); return u; });
    });
    imgMem.set(id, p);
    p.catch(function () { imgMem.delete(id); });
    return p;
  }
  // Danh sách link ảnh của tháng (mỗi dòng một link).
  function imageList(t) {
    return String(t.image || '').split(/[\s,]+/).filter(function (u) { return /^(https?:\/\/|app:img_\w+$)/i.test(u); });
  }
  function bundled(name) {
    if (PWA) return Promise.resolve(PWA.img + name + '.jpg');
    const key = 'app:' + name;
    if (imgMem.has(key)) return imgMem.get(key);
    const p = IDB.get(key).then(function (hit) {
      return hit || api('bundled', { name: name }).then(function (r) { IDB.set(key, r.url); return r.url; });
    });
    imgMem.set(key, p);
    p.catch(function () { imgMem.delete(key); });
    return p;
  }
  function srcOf(url) {
    if (/^app:/.test(url)) return bundled(url.slice(4));
    const id = driveId(url);
    return id ? driveImage(id) : Promise.resolve(url);
  }
  function loadImg(src, onload) {
    const im = new Image();
    im.alt = ''; im.referrerPolicy = 'no-referrer'; im.decoding = 'async';
    im.onload = function () { onload(im); };
    im.src = src;
  }
  // Ô nhỏ: ảnh đầu tiên của tháng, hoặc tranh vẽ nếu chưa có ảnh.
  function paintArt(box, t, idPrefix) {
    const token = (box._tok = (box._tok || 0) + 1);
    box.innerHTML = ART.scene(+t.month, t.color, idPrefix, true, t.film);
    const first = imageList(t)[0];
    if (!first) return;
    srcOf(first).then(function (src) {
      if (box._tok === token) loadImg(src, function (im) { if (box._tok === token) { box.innerHTML = ''; box.appendChild(im); } });
    }).catch(function () {});
  }

  /* Tranh đầu trang: tranh vẽ động phía sau + trình chiếu ảnh phim phía trên */
  const show = { key: '', list: [], i: 0, timer: 0, tok: 0 };
  function heroArt(t) {
    const key = view.m + '|' + t.image + '|' + t.color + '|' + t.film;
    if (show.key === key) return;
    show.key = key;
    clearInterval(show.timer);
    const tok = ++show.tok, photo = $('photo');
    const info = ART.info(t.film, +t.month);
    $('art').innerHTML = ART.scene(+t.month, t.color, 'hero', false, t.film);
    FX.set(info.fx);
    $('flashOv').hidden = !info.flash;
    const cn = $('cn');
    cn.textContent = info.cn; cn.classList.remove('reveal'); void cn.offsetWidth; cn.classList.add('reveal');
    $('heroTags').innerHTML = info.tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    document.documentElement.style.setProperty('--accent', /^#[0-9a-f]{6}$/i.test(t.color || '') ? t.color : info.accent);
    photo.innerHTML = '';
    show.list = imageList(t); show.i = 0;
    $('hero').classList.toggle('has-photo', show.list.length > 0);
    $('dotsNav').innerHTML = show.list.length > 1 ? show.list.map(function (_, i) { return '<i class="' + (i ? '' : 'on') + '"></i>'; }).join('') : '';
    if (!show.list.length) return;
    function showAt(i) {
      srcOf(show.list[i]).then(function (src) {
        if (tok !== show.tok) return;
        loadImg(src, function (im) {
          if (tok !== show.tok) return;
          photo.appendChild(im);
          void im.offsetWidth; setTimeout(function () { im.classList.add('on'); }, 20);
          setTimeout(function () { const all = photo.querySelectorAll('img'); for (let k = 0; k < all.length - 1; k++) all[k].remove(); }, 1800);
          $('dotsNav').querySelectorAll('i').forEach(function (d, k) { d.classList.toggle('on', k === i); });
        });
      }).catch(function () {});
    }
    showAt(0);
    if (show.list.length > 1) show.timer = setInterval(function () { show.i = (show.i + 1) % show.list.length; showAt(show.i); }, 9000);
  }

  // Chiều sâu 3D: nghiêng điện thoại, rê chuột, cuộn trang.
  (function parallax() {
    const hero = $('hero');
    let tx = 0, ty = 0, sy = 0, raf = 0, asked = false;
    function apply() { raf = 0; hero.style.setProperty('--tx', tx.toFixed(1) + 'px'); hero.style.setProperty('--ty', (ty - sy).toFixed(1) + 'px'); }
    const q = function () { if (!raf) raf = requestAnimationFrame(apply); };
    const clamp = function (v) { return Math.max(-1, Math.min(1, v)); };
    window.addEventListener('deviceorientation', function (e) {
      if (e.gamma == null) return;
      tx = clamp(e.gamma / 28) * -22; ty = clamp(((e.beta || 50) - 50) / 28) * -14; q();
    });
    // iPhone cần xin phép một lần mới đọc được độ nghiêng.
    document.addEventListener('touchend', function () {
      if (asked || !window.DeviceOrientationEvent || typeof DeviceOrientationEvent.requestPermission !== 'function') return;
      asked = true; DeviceOrientationEvent.requestPermission().catch(function () {});
    }, { passive: true });
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * -36; ty = ((e.clientY - r.top) / r.height - .5) * -24; q();
    });
    hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; q(); });
    window.addEventListener('scroll', function () { sy = Math.min(300, window.scrollY) * .35; q(); }, { passive: true });
  })();
  FX.mount($('fx'));

  /* ---------- Vẽ ---------- */
  function render(dir) {
    renderHero();
    renderGrid(dir);
    renderDay();
    renderMonthList();
  }

  function renderHero() {
    const t = theme(view.m);
    $('mLabel').textContent = 'Tháng ' + view.m;
    $('yLabel').textContent = view.y;
    $('film').textContent = t.film || 'Lịch Tu Tiên';
    $('title').textContent = t.title || '';
    $('line').textContent = t.line || '';
    $('zh').textContent = t.zh || '';
    const a = AL.toLunar(1, view.m, view.y), b = AL.toLunar(dim(view.y, view.m), view.m, view.y), mid = AL.toLunar(15, view.m, view.y);
    $('lunarRange').textContent = 'Âm lịch: ' + a.d + '/' + a.m + (a.leap ? 'N' : '') + ' → ' + b.d + '/' + b.m + (b.leap ? 'N' : '') +
      ' · ' + (a.y === b.y ? 'năm ' + AL.yearName(a.y) : AL.yearName(a.y) + ' → ' + AL.yearName(b.y));
    $('seal').innerHTML = AL.yearName(mid.y).split(' ').map(esc).join('<br>') + '<small>' + mid.y + '</small>';
    heroArt(t);
    $('todayBtn').hidden = view.y === T.y && view.m === T.m && sel.y === T.y && sel.m === T.m && sel.d === T.d;
    [-1, 1].forEach(function (k) {
      const first = imageList(theme((view.m + 11 + k) % 12 + 1))[0];
      if (first) srcOf(first).catch(function () {});
    });
  }

  function renderGrid(dir) {
    const lead = (new Date(view.y, view.m - 1, 1).getDay() + 6) % 7;
    const cells = Math.ceil((lead + dim(view.y, view.m)) / 7) * 7;
    let html = '';
    for (let i = 0; i < cells; i++) {
      const dt = new Date(view.y, view.m - 1, 1 - lead + i);
      const d = dt.getDate(), m = dt.getMonth() + 1, y = dt.getFullYear(), w = dt.getDay();
      const L = AL.toLunar(d, m, y), hs = holsOn(d, m, y, L), es = evsOn(d, m, y, L);
      const cls = ['cell'];
      if (m !== view.m) cls.push('out');
      if (w === 0) cls.push('sun'); else if (w === 6) cls.push('sat');
      if (hs.some(function (h) { return h.off; })) cls.push('off');
      if (y === T.y && m === T.m && d === T.d) cls.push('today');
      if (y === sel.y && m === sel.m && d === sel.d) cls.push('sel');
      const key = L.d === 1 || L.d === 15;
      const lun = L.d === 1 ? L.d + '/' + L.m + (L.leap ? 'N' : '') : L.d;
      let dots = '';
      if (hs.length) dots += '<i class="' + (hs.some(function (h) { return h.off; }) ? 'o' : '') + '"></i>';
      es.slice(0, 2).forEach(function (e) { dots += '<i style="background:' + esc(e.color || COLORS[0]) + '"></i>'; });
      html += '<button class="' + cls.join(' ') + '" data-y="' + y + '" data-m="' + m + '" data-d="' + d + '" aria-label="' + d + '/' + m + '/' + y + '">' +
        '<span class="num">' + d + '</span><span class="lun' + (key ? ' k' : '') + '">' + lun + '</span>' +
        (dots ? '<span class="dots">' + dots + '</span>' : '') + '</button>';
    }
    const g = $('grid');
    g.innerHTML = html;
    if (dir) { g.classList.remove('slide-l', 'slide-r'); void g.offsetWidth; g.classList.add(dir > 0 ? 'slide-l' : 'slide-r'); }
  }

  function evLine(e) {
    const bits = [];
    if (e.time) bits.push(e.time);
    bits.push(isLunar(e.cal) ? 'Âm lịch' : 'Dương lịch');
    if (e.repeat && e.repeat !== 'Không') bits.push(e.repeat.toLowerCase());
    return bits.join(' · ');
  }

  let lastSel = '';
  function renderDay() {
    const d = sel.d, m = sel.m, y = sel.y;
    const L = AL.toLunar(d, m, y), hs = holsOn(d, m, y, L), es = evsOn(d, m, y, L);
    const selKey = y + '-' + m + '-' + d, flip = lastSel && lastSel !== selKey;
    lastSel = selKey;
    let h = '<div class="day-head"><div class="coin' + (flip ? ' flip' : '') + '"><b>' + d + '</b></div><div>' +
      '<h2>' + DOW[new Date(y, m - 1, d).getDay()] + ', ' + pad(d) + '/' + pad(m) + '/' + y + '</h2>' +
      '<p class="lunar">Âm lịch: ' + lunarText(L) + ' năm ' + AL.yearName(L.y) + '</p>' +
      '<p class="cc">Ngày ' + AL.dayName(L.jd) + ' · Tháng ' + AL.monthName(L.m, L.y) + ' · Tiết ' + AL.tiet(L.jd) + '</p></div></div>';
    if (hs.length) {
      h += '<div class="sec"><h3>Ngày lễ</h3>' + hs.map(function (x) {
        return '<div class="hol' + (x.off ? ' off' : '') + '"><div><b>' + esc(x.name) + '</b>' + (x.note ? '<small>' + esc(x.note) + '</small>' : '') +
          '</div>' + (x.off ? '<span class="badge">Nghỉ lễ</span>' : '') + '</div>';
      }).join('') + '</div>';
    }
    if (D.quotes.length) {
      const qq = D.quotes[(Math.imul(L.jd, 2654435761) >>> 0) % D.quotes.length];
      h += '<div class="sec"><h3>Lời dạy hôm nay</h3><figure class="quote"><blockquote>' + esc(qq.vi) + '</blockquote>' +
        (qq.zh ? '<p class="zh">' + esc(qq.zh) + '</p>' : '') + '<figcaption>' + esc(qq.who ? qq.who + ' · ' : '') + 'Kiếm Lai</figcaption></figure></div>';
    }
    h += '<div class="sec"><h3>Sự kiện</h3>' + es.map(function (e) {
      return '<button class="ev" data-ev="' + esc(e.id) + '" style="--c:' + esc(e.color || COLORS[0]) + '"><div><div class="t">' + esc(e.title) + '</div><small>' +
        esc(evLine(e)) + (e.note ? ' · ' + esc(e.note) : '') + '</small></div></button>';
    }).join('') + '<button class="add-line" data-add><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Thêm sự kiện ngày này</button></div>';
    h += '<div class="sec"><h3>Giờ hoàng đạo</h3><div class="tags">' + AL.hoangDao(L.jd).map(function (x) { return '<span class="tag">' + x + '</span>'; }).join('') + '</div></div>';
    $('day').innerHTML = h;
  }

  function renderMonthList() {
    const rows = [];
    for (let d = 1; d <= dim(view.y, view.m); d++) {
      const L = AL.toLunar(d, view.m, view.y);
      const w = DOW_S[new Date(view.y, view.m - 1, d).getDay()];
      holsOn(d, view.m, view.y, L).forEach(function (x) {
        rows.push('<button class="row' + (x.off ? ' off' : '') + '" data-pick="' + d + '"><div class="d"><b>' + d + '</b><span>' + w + '</span></div><div><b>' + esc(x.name) +
          '</b><small>' + (isLunar(x.cal) ? 'Âm lịch ' + x.day + '/' + x.month : 'Âm lịch ' + L.d + '/' + L.m) + (x.off ? ' · Nghỉ lễ' : '') + '</small></div></button>');
      });
      evsOn(d, view.m, view.y, L).forEach(function (e) {
        rows.push('<button class="row" data-pick="' + d + '"><div class="d" style="border-color:' + esc(e.color || COLORS[0]) + '"><b>' + d + '</b><span>' + w + '</span></div><div><b>' + esc(e.title) +
          '</b><small>' + esc(evLine(e)) + '</small></div></button>');
      });
    }
    $('monthList').innerHTML = '<h3>Trong tháng ' + view.m + '</h3>' + (rows.join('') || '<p class="empty" style="padding:0 0 4px 18px">Tháng này chưa có ngày lễ hay sự kiện.</p>');
  }

  /* ---------- Điều hướng ---------- */
  function go(y, m, d, dir) {
    view = { y: y, m: m };
    if (d) sel = { y: y, m: m, d: Math.min(d, dim(y, m)) };
    render(dir);
  }
  function shift(k) {
    let m = view.m + k, y = view.y;
    if (m < 1) { m = 12; y--; } else if (m > 12) { m = 1; y++; }
    const d = (y === T.y && m === T.m) ? T.d : 1;
    go(y, m, d, k);
  }
  $('prev').onclick = function () { shift(-1); };
  $('next').onclick = function () { shift(1); };
  $('todayBtn').onclick = function () {
    const dir = T.y * 12 + T.m - (view.y * 12 + view.m);
    go(T.y, T.m, T.d, dir ? Math.sign(dir) : 0);
  };
  $('grid').addEventListener('click', function (ev) {
    const b = ev.target.closest('.cell');
    if (!b) return;
    const y = +b.dataset.y, m = +b.dataset.m, d = +b.dataset.d;
    if (m !== view.m) { go(y, m, d, (y * 12 + m) > (view.y * 12 + view.m) ? 1 : -1); return; }
    sel = { y: y, m: m, d: d };
    render();
  });
  $('day').addEventListener('click', function (ev) {
    const e = ev.target.closest('[data-ev]');
    if (e) { openEvent(D.events.filter(function (x) { return x.id === e.dataset.ev; })[0]); return; }
    if (ev.target.closest('[data-add]')) openEvent(null);
  });
  $('monthList').addEventListener('click', function (ev) {
    const r = ev.target.closest('[data-pick]');
    if (!r) return;
    sel = { y: view.y, m: view.m, d: +r.dataset.pick };
    render();
    $('day').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('addBtn').onclick = function () { openEvent(null); };

  // Vuốt ngang để đổi tháng.
  [$('cal'), $('hero')].forEach(function (el) {
    let x0 = 0, y0 = 0, on = false;
    el.addEventListener('touchstart', function (e) { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; on = true; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (!on) return; on = false;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) shift(dx < 0 ? 1 : -1);
    }, { passive: true });
  });

  /* ---------- Bảng trượt ---------- */
  function openSheet(html) {
    $('sheet').innerHTML = '<div class="grab"></div>' + html;
    $('sheetWrap').hidden = false;
    $('sheet').scrollTop = 0;
    return $('sheet');
  }
  function closeSheet() { $('sheetWrap').hidden = true; $('sheet').innerHTML = ''; }
  $('sheetWrap').addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('sheetWrap').hidden) closeSheet(); });

  /* Chọn tháng / tra âm lịch */
  $('monthBtn').onclick = function () {
    let y = view.y;
    const L = AL.toLunar(sel.d, sel.m, sel.y);
    const s = openSheet('<h2>Chọn tháng</h2>' +
      '<div class="year-step"><button id="pyPrev" aria-label="Năm trước"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg></button><b id="pyLabel"></b>' +
      '<button id="pyNext" aria-label="Năm sau"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button></div>' +
      '<div class="picker-months" id="pm"></div>' +
      '<h2 style="font-size:1rem">Tra ngày âm sang dương</h2>' +
      '<div class="cols"><label class="f"><span>Ngày âm</span><select id="lD">' + opts(1, 30, L.d) + '</select></label>' +
      '<label class="f"><span>Tháng âm</span><select id="lM">' + monthOpts(L.m) + '</select></label>' +
      '<label class="f"><span>Năm âm</span><input id="lY" type="number" inputmode="numeric" value="' + L.y + '"></label></div>' +
      '<label class="f" style="display:flex;gap:8px;align-items:center"><input id="lLeap" type="checkbox" style="width:auto;min-height:0"' + (L.leap ? ' checked' : '') + '> <span style="margin:0">Tháng nhuận</span></label>' +
      '<div class="acts"><button class="btn main" id="lGo">Đến ngày này</button></div>');
    function draw() {
      s.querySelector('#pyLabel').textContent = y + ' · ' + AL.yearName(y);
      s.querySelector('#pm').innerHTML = Array.from({ length: 12 }, function (_, i) {
        return '<button data-m="' + (i + 1) + '" class="' + (y === view.y && i + 1 === view.m ? 'on' : '') + '">Th ' + (i + 1) + '</button>';
      }).join('');
    }
    draw();
    s.querySelector('#pyPrev').onclick = function () { y--; draw(); };
    s.querySelector('#pyNext').onclick = function () { y++; draw(); };
    s.querySelector('#pm').onclick = function (e) {
      const b = e.target.closest('[data-m]'); if (!b) return;
      const m = +b.dataset.m;
      closeSheet();
      go(y, m, (y === T.y && m === T.m) ? T.d : 1, Math.sign(y * 12 + m - (view.y * 12 + view.m)));
    };
    s.querySelector('#lGo').onclick = function () {
      const r = AL.toSolar(+s.querySelector('#lD').value, +s.querySelector('#lM').value, +s.querySelector('#lY').value, s.querySelector('#lLeap').checked ? 1 : 0);
      if (!r || !r[2]) { toast('Năm đó không có tháng nhuận này.', true); return; }
      const back = AL.toLunar(r[0], r[1], r[2]);
      if (back.d !== +s.querySelector('#lD').value) { toast('Tháng âm đó chỉ có 29 ngày.', true); return; }
      closeSheet();
      go(r[2], r[1], r[0], 0);
    };
  };
  function opts(a, b, v) { let s = ''; for (let i = a; i <= b; i++) s += '<option value="' + i + '"' + (i === v ? ' selected' : '') + '>' + i + '</option>'; return s; }
  function monthOpts(v) { let s = ''; for (let i = 1; i <= 12; i++) s += '<option value="' + i + '"' + (i === v ? ' selected' : '') + '>' + i + ' (' + AL.MONTH_VI[i] + ')</option>'; return s; }

  /* Thêm / sửa sự kiện */
  function openEvent(e) {
    const L = AL.toLunar(sel.d, sel.m, sel.y);
    const st = { cal: e ? (isLunar(e.cal) ? 'Âm' : 'Dương') : 'Dương', color: (e && e.color) || COLORS[0] };
    const sDate = e && !isLunar(e.cal)
      ? (e.year || sel.y) + '-' + pad(+e.month || sel.m) + '-' + pad(+e.day)
      : sel.y + '-' + pad(sel.m) + '-' + pad(sel.d);
    const lD = e && isLunar(e.cal) ? +e.day : L.d, lM = e && isLunar(e.cal) ? (+e.month || L.m) : L.m, lY = e && isLunar(e.cal) ? (+e.year || L.y) : L.y;
    const s = openSheet('<h2>' + (e ? 'Sửa sự kiện' : 'Thêm sự kiện') + '</h2>' +
      '<label class="f"><span>Tiêu đề</span><input id="fT" maxlength="200" placeholder="Ví dụ: Sinh nhật mẹ" value="' + esc(e ? e.title : '') + '"></label>' +
      '<div class="seg" id="fCal"><button data-c="Dương">Dương lịch</button><button data-c="Âm">Âm lịch</button></div>' +
      '<div id="fSolar"><label class="f"><span>Ngày dương</span><input id="fDate" type="date" value="' + sDate + '"></label></div>' +
      '<div id="fLunar" class="cols"><label class="f"><span>Ngày âm</span><select id="fLD">' + opts(1, 30, lD) + '</select></label>' +
      '<label class="f"><span>Tháng âm</span><select id="fLM">' + monthOpts(lM) + '</select></label>' +
      '<label class="f"><span>Năm âm</span><input id="fLY" type="number" inputmode="numeric" value="' + lY + '"></label></div>' +
      '<div class="cols2"><label class="f"><span>Lặp lại</span><select id="fR">' + REPEATS.map(function (r) {
        return '<option' + ((e ? e.repeat : 'Không') === r ? ' selected' : '') + '>' + r + '</option>';
      }).join('') + '</select></label>' +
      '<label class="f"><span>Giờ (không bắt buộc)</span><input id="fTime" type="time" value="' + esc(e ? e.time : '') + '"></label></div>' +
      '<p class="hint" id="fHint"></p>' +
      '<label class="f"><span>Ghi chú</span><textarea id="fN" maxlength="2000">' + esc(e ? e.note : '') + '</textarea></label>' +
      '<div class="sw" id="fC">' + COLORS.map(function (c) { return '<button style="--c:' + c + '" data-col="' + c + '" aria-label="Màu ' + c + '"></button>'; }).join('') + '</div>' +
      '<div class="acts">' + (e ? '<button class="btn del" id="fDel">Xoá</button>' : '') + '<button class="btn main" id="fSave">Lưu</button></div>');
    const q = function (sel) { return s.querySelector(sel); };
    function sync() {
      s.querySelectorAll('#fCal button').forEach(function (b) { b.classList.toggle('on', b.dataset.c === st.cal); });
      s.querySelectorAll('#fC button').forEach(function (b) { b.classList.toggle('on', b.dataset.col === st.color); });
      q('#fSolar').hidden = st.cal !== 'Dương';
      q('#fLunar').hidden = st.cal !== 'Âm';
      const r = q('#fR').value;
      q('#fHint').textContent = r === 'Hằng năm'
        ? (st.cal === 'Âm' ? 'Nhắc mỗi năm vào đúng ngày âm này (như giỗ, sinh nhật âm).' : 'Nhắc mỗi năm vào đúng ngày dương này.')
        : r === 'Hằng tháng' ? (st.cal === 'Âm' ? 'Nhắc mỗi tháng âm, ví dụ mùng 1 và rằm.' : 'Nhắc mỗi tháng vào ngày này.') : '';
    }
    q('#fCal').onclick = function (ev) {
      const b = ev.target.closest('[data-c]'); if (!b || b.dataset.c === st.cal) return;
      if (b.dataset.c === 'Âm') {
        const p = q('#fDate').value.split('-').map(Number);
        if (p[0]) { const x = AL.toLunar(p[2], p[1], p[0]); q('#fLD').value = x.d; q('#fLM').value = x.m; q('#fLY').value = x.y; }
      } else {
        const r = AL.toSolar(+q('#fLD').value, +q('#fLM').value, +q('#fLY').value, 0);
        if (r && r[2]) q('#fDate').value = r[2] + '-' + pad(r[1]) + '-' + pad(r[0]);
      }
      st.cal = b.dataset.c; sync();
    };
    q('#fC').onclick = function (ev) { const b = ev.target.closest('[data-col]'); if (b) { st.color = b.dataset.col; sync(); } };
    q('#fR').onchange = sync;
    sync();
    if (!e) setTimeout(function () { q('#fT').focus(); }, 280);
    q('#fSave').onclick = function () {
      const p = { id: e ? e.id : '', title: q('#fT').value.trim(), cal: st.cal, repeat: q('#fR').value, time: q('#fTime').value, note: q('#fN').value, color: st.color };
      if (!p.title) { toast('Hãy nhập tiêu đề.', true); q('#fT').focus(); return; }
      if (st.cal === 'Dương') {
        const parts = q('#fDate').value.split('-').map(Number);
        if (!parts[0]) { toast('Hãy chọn ngày.', true); return; }
        p.year = parts[0]; p.month = parts[1]; p.day = parts[2];
      } else {
        p.day = +q('#fLD').value; p.month = +q('#fLM').value; p.year = +q('#fLY').value;
      }
      saveEventAny(p).then(function (saved) {
        const i = D.events.findIndex(function (x) { return x.id === saved.id; });
        if (i >= 0) D.events[i] = saved; else D.events.push(saved);
        closeSheet(); render(); toast(LOCAL ? 'Đã lưu trên máy này' : 'Đã lưu vào Google Sheet');
      }).catch(fail);
    };
    if (e) q('#fDel').onclick = function () {
      if (!confirm('Xoá sự kiện "' + e.title + '"?')) return;
      deleteEventAny(e.id).then(function () {
        D.events = D.events.filter(function (x) { return x.id !== e.id; });
        closeSheet(); render(); toast('Đã xoá');
      }).catch(fail);
    };
  }

  /* Tranh tháng */
  $('settingsBtn').onclick = openThemes;
  function openThemes() {
    const s = openSheet('<h2>Tranh 12 tháng</h2><div class="thumbs" id="th">' +
      Array.from({ length: 12 }, function (_, i) {
        const t = theme(i + 1);
        return '<button class="thumb" data-m="' + (i + 1) + '"><div class="pic" id="pic' + (i + 1) + '"></div><div><b>Tháng ' + (i + 1) + ' · ' + esc(t.film || 'Chưa đặt') + '</b><small>' +
          esc(t.title || '') + ' · ' + (imageList(t).length ? imageList(t).length + ' ảnh' : 'tranh vẽ') + '</small></div></button>';
      }).join('') + '</div>' +
      '<div class="acts" style="margin-top:14px"><button class="btn" id="reload">Tải lại từ Sheet</button>' +
      (D.sheetUrl ? '<a class="btn" href="' + esc(D.sheetUrl) + '" target="_blank" rel="noopener" style="text-decoration:none">Mở Google Sheet</a>' : '') + '</div>');
    for (let i = 1; i <= 12; i++) paintArt(s.querySelector('#pic' + i), theme(i), 't' + i);
    s.querySelector('#th').onclick = function (e) { const b = e.target.closest('[data-m]'); if (b) openTheme(+b.dataset.m); };
    s.querySelector('#reload').onclick = function () {
      api('boot').then(function (r) {
        D.months = r.months; D.holidays = r.holidays; D.events = r.events; D.sheetUrl = r.sheetUrl;
        show.key = ''; closeSheet(); render(); toast('Đã tải lại dữ liệu');
      }).catch(fail);
    };
  }
  function openTheme(m) {
    const t = theme(m);
    let imgs = imageList(t);
    const s = openSheet('<h2>Tranh tháng ' + m + '</h2>' +
      '<p class="hint" style="margin:0 0 10px">Ảnh phim của tháng (nhiều ảnh sẽ tự chạy trình chiếu). Không có ảnh thì app dùng tranh vẽ động.</p>' +
      '<div class="imgs" id="gal"></div>' +
      '<div class="cols2" style="grid-template-columns:1fr auto"><label class="f"><span>Dán link ảnh (Google Drive hoặc link ảnh)</span><input id="tI" placeholder="https://..."></label>' +
      '<div class="f"><span>&nbsp;</span><button class="btn" id="tAdd" style="min-height:46px;padding:0 16px">Thêm</button></div></div>' +
      '<label class="f"><span>Phim</span><input id="tF" value="' + esc(t.film) + '" placeholder="Ví dụ: Kiếm Lai"></label>' +
      '<label class="f"><span>Tiêu đề</span><input id="tT" value="' + esc(t.title) + '"></label>' +
      '<label class="f"><span>Châm ngôn (tiếng Việt)</span><textarea id="tL">' + esc(t.line) + '</textarea></label>' +
      '<label class="f"><span>Câu gốc (chữ Hán)</span><input id="tZ" value="' + esc(t.zh) + '"></label>' +
      '<label class="f"><span>Màu chủ đạo (tô màu tranh vẽ và núi)</span><input id="tC" type="color" value="' + esc(t.color || '#3f7fbf') + '"></label>' +
      '<div class="acts"><button class="btn" id="tBack">Quay lại</button><button class="btn main" id="tSave">Lưu</button></div>');
    const q = function (x) { return s.querySelector(x); };
    const draft = function () { return { month: String(m), film: q('#tF').value, title: q('#tT').value, line: q('#tL').value, zh: q('#tZ').value, image: imgs.join('\n'), color: q('#tC').value }; };
    function drawGal() {
      const g = q('#gal');
      g.innerHTML = imgs.map(function (u, i) {
        return '<div class="it" data-i="' + i + '"><button data-del="' + i + '" aria-label="Bỏ ảnh"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>';
      }).join('') + '<label class="add">+ Thêm ảnh<br>từ máy<input id="tFile" type="file" accept="image/*" multiple></label>';
      imgs.forEach(function (u, i) {
        const box = g.querySelector('[data-i="' + i + '"]');
        srcOf(u).then(function (src) { loadImg(src, function (im) { box.insertBefore(im, box.firstChild); }); }).catch(function () { box.insertAdjacentHTML('afterbegin', '<p class="hint" style="padding:8px">Không tải được</p>'); });
      });
      q('#tFile').onchange = upload;
    }
    q('#gal').onclick = function (e) {
      const b = e.target.closest('[data-del]');
      if (!b) return;
      imgs.splice(+b.dataset.del, 1); drawGal();
    };
    q('#tAdd').onclick = function () {
      const u = q('#tI').value.trim();
      if (!/^(https?:\/\/|app:img_\w+$)/i.test(u)) { toast('Link ảnh phải bắt đầu bằng https://', true); return; }
      imgs.push(u); q('#tI').value = ''; drawGal();
    };
    function upload() {
      const files = Array.from(this.files || []);
      if (!files.length) return;
      let chain = Promise.resolve(), n = 0;
      files.forEach(function (f) {
        chain = chain.then(function () {
          return new Promise(function (res, rej) {
            const rd = new FileReader();
            rd.onload = function () { res(rd.result); }; rd.onerror = function () { rej(new Error('Không đọc được ảnh.')); };
            rd.readAsDataURL(f);
          }).then(function (raw) { return shrink(raw, 1600, 0.85); }).then(function (u) {
            return api('uploadImage', { month: m, data: u.split(',')[1] }).then(function (r) {
              const id = driveId(r.image);
              if (id) { IDB.set(id, u); imgMem.set(id, Promise.resolve(u)); }
              imgs.push(r.image); n++; drawGal();
            });
          });
        });
      });
      // Lưu ngay để ảnh vừa tải không bị lạc nếu đóng bảng.
      chain.then(function () { return api('saveMonth', draft()); }).then(function (row) {
        upsertMonth(row); toast('Đã thêm ' + n + ' ảnh vào tháng ' + m);
      }).catch(fail);
    }
    drawGal();
    q('#tBack').onclick = openThemes;
    q('#tSave').onclick = function () {
      api('saveMonth', draft()).then(function (row) {
        upsertMonth(row); show.key = ''; render(); openThemes(); toast('Đã lưu tranh tháng ' + m);
      }).catch(fail);
    };
  }
  function upsertMonth(row) {
    if (!row) return;
    const i = D.months.findIndex(function (x) { return +x.month === +row.month; });
    if (i >= 0) D.months[i] = row; else D.months.push(row);
    if (+row.month === view.m) { show.key = ''; renderHero(); }
  }

  // Mở lại sau nửa đêm: cập nhật ngày hôm nay.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    const n = todayParts();
    if (n.d !== T.d || n.m !== T.m || n.y !== T.y) { T = n; render(); }
  });

  if (LOCAL) $('settingsBtn').hidden = true;
  const foot = document.querySelector('.foot');
  if (foot && LOCAL) foot.textContent = 'Lịch Kiếm Lai · sự kiện của bạn lưu trên máy này';
  render();
  // App cài trên điện thoại: lấy tranh, châm ngôn, ngày lễ mới nhất từ Sheet.
  if (PWA && PWA.api && window.fetch) {
    fetch(PWA.api + '?api=public').then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.months || !d.months.length) return;
      D.months = d.months; D.quotes = d.quotes || D.quotes; D.holidays = d.holidays || D.holidays;
      try { localStorage.setItem(DKEY, JSON.stringify(d)); } catch (e) { /* bộ nhớ đầy */ }
      show.key = ''; render();
    }).catch(function () { /* không có mạng: dùng dữ liệu đã lưu */ });
  }
})();
