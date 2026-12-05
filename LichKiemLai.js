// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: calendar-alt;

/* LỊCH KIẾM LAI – widget màn hình chính và màn hình khóa cho iPhone (app Scriptable).
   Cỡ nhỏ: ngày dương, ngày âm. Cỡ vừa: thêm lịch tháng. Cỡ lớn: thêm châm ngôn hôm nay.
   Tranh tháng tải từ trang Lịch Kiếm Lai một lần rồi lưu trên máy, mất mạng vẫn hiện. */
const SITE = 'https://t-one63.github.io/lich-kiem-lai/';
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
const QUOTES = [["遇事不决，可问春风。春风不语，即随本心。","Gặp việc chưa quyết, hãy hỏi gió xuân. Gió xuân không nói, thì theo bản tâm.","Tề Tĩnh Xuân"],["道理全在书上，做人却在书外。","Đạo lý đều nằm trong sách, còn làm người thì ở ngoài trang sách.",""],["道理，不是弱者只能拿来诉苦喊冤的东西，不是必须要跪下磕头才能开口的言语。","Đạo lý không phải thứ kẻ yếu chỉ dùng để kể khổ kêu oan, cũng không phải lời phải quỳ xuống dập đầu mới được nói ra.",""],["年少时，大抵如此，总觉得不守规矩，才是一件有本事的事情。","Thời niên thiếu đại khái đều vậy, luôn nghĩ không giữ quy củ mới là có bản lĩnh.",""],["君子坐而论道，少年起而行之。","Quân tử ngồi mà luận đạo, thiếu niên đứng dậy mà làm.",""],["是非功过有人心，善恶斤两问阎王。","Phải trái công tội đã có lòng người, thiện ác nặng nhẹ hãy hỏi Diêm Vương.",""],["顺境修力，逆境修心，缺一不可。","Thuận cảnh tu lực, nghịch cảnh tu tâm, thiếu một không được.",""],["不管别人听不听，道理就是道理。","Mặc người khác có nghe hay không, đạo lý vẫn là đạo lý.",""],["与讲理之人饮醇酒，对不讲理之人出快拳。","Với người biết lý thì cùng uống rượu ngon, với kẻ không biết lý thì ra quyền cho nhanh.",""],["意气相投，患难与共，喝水犹胜饮酒。","Ý khí hợp nhau, hoạn nạn có nhau, uống nước còn hơn uống rượu.",""],["我陈平安，唯有一剑，可搬山，倒海，降妖，镇魔，敕神，摘星，断江，摧城，开天！","Ta, Trần Bình An, chỉ có một kiếm: dời núi, lật biển, hàng yêu, trấn ma, sắc thần, hái sao, chặt sông, phá thành, mở trời!","Trần Bình An"],["我叫阿良，善良的良，我是一名剑客。","Ta tên A Lương, chữ Lương trong thiện lương, ta là một kiếm khách.","A Lương"],["活着就是这天底下最大的道理。","Còn sống, chính là đạo lý lớn nhất trong thiên hạ này.","A Lương"],["万事尽量从最坏处打算，未雨绸缪，思虑周全。","Mọi việc cố tính từ chỗ xấu nhất, lo trước khi mưa, nghĩ cho chu toàn.","Trần Bình An"],["读书人白也，无愧浩然，无愧此生。","Người đọc sách Bạch Dã, không thẹn với hạo nhiên, không thẹn với đời này.","Bạch Dã"]];   // [chữ Hán, tiếng Việt, người nói]
const HOLIDAYS = [[1,1,"Dương","Tết Dương lịch",true],[9,1,"Dương","Ngày Học sinh – Sinh viên",false],[3,2,"Dương","Thành lập Đảng Cộng sản Việt Nam",false],[14,2,"Dương","Lễ Tình nhân",false],[27,2,"Dương","Ngày Thầy thuốc Việt Nam",false],[8,3,"Dương","Quốc tế Phụ nữ",false],[26,3,"Dương","Thành lập Đoàn TNCS Hồ Chí Minh",false],[21,4,"Dương","Ngày Sách và Văn hóa đọc Việt Nam",false],[30,4,"Dương","Ngày Giải phóng miền Nam",true],[1,5,"Dương","Quốc tế Lao động",true],[7,5,"Dương","Chiến thắng Điện Biên Phủ",false],[19,5,"Dương","Ngày sinh Chủ tịch Hồ Chí Minh",false],[1,6,"Dương","Quốc tế Thiếu nhi",false],[28,6,"Dương","Ngày Gia đình Việt Nam",false],[27,7,"Dương","Ngày Thương binh Liệt sĩ",false],[19,8,"Dương","Cách mạng tháng Tám",false],[2,9,"Dương","Quốc khánh",true],[10,10,"Dương","Ngày Giải phóng Thủ đô",false],[13,10,"Dương","Ngày Doanh nhân Việt Nam",false],[20,10,"Dương","Ngày Phụ nữ Việt Nam",false],[31,10,"Dương","Halloween",false],[20,11,"Dương","Ngày Nhà giáo Việt Nam",false],[22,12,"Dương","Ngày Quân đội Nhân dân Việt Nam",false],[24,12,"Dương","Đêm Giáng sinh",false],[25,12,"Dương","Lễ Giáng sinh",false],[1,1,"Âm","Tết Nguyên Đán",true],[2,1,"Âm","Mùng 2 Tết",true],[3,1,"Âm","Mùng 3 Tết",true],[15,1,"Âm","Tết Nguyên Tiêu (Rằm tháng Giêng)",false],[3,3,"Âm","Tết Hàn thực",false],[10,3,"Âm","Giỗ Tổ Hùng Vương",true],[15,4,"Âm","Lễ Phật Đản",false],[5,5,"Âm","Tết Đoan Ngọ",false],[15,7,"Âm","Lễ Vu Lan",false],[15,8,"Âm","Tết Trung Thu",false],[23,12,"Âm","Ông Công Ông Táo",false],[30,12,"Âm","Giao thừa",true]]; // [ngày, tháng, 'Dương'|'Âm', tên, nghỉ lễ]

const GOLD = '#e8c26a', CREAM = '#fff1cf', RED = '#c43024', PINK = '#ff8a7a', JADE = '#06171c';
const THU = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const now = new Date();
const D = now.getDate(), M = now.getMonth() + 1, Y = now.getFullYear();
const L = AL.toLunar(D, M, Y);
const lunarText = 'Âm ' + L.d + '/' + L.m + (L.leap ? ' nhuận' : '');
const yearText = 'Năm ' + AL.yearName(L.y);
const quote = QUOTES[(Math.imul(L.jd, 2654435761) >>> 0) % QUOTES.length];

function holidaysOn(d, m, y) {
  const l = AL.toLunar(d, m, y);
  return HOLIDAYS.filter(function (h) {
    if (h[2] === 'Dương') return h[0] === d && h[1] === m;
    if (l.leap || h[1] !== l.m) return false;
    return h[0] === l.d || (h[0] === 30 && l.m === 12 && AL.isLastLunarDay(d, m, y));
  });
}
const todayHol = holidaysOn(D, M, Y).map(function (h) { return h[3]; }).join(' · ');

async function monthImage() {
  const name = M === 7 ? (D % 2 ? 'img_07a' : 'img_07b') : 'img_' + String(M).padStart(2, '0');
  const fm = FileManager.local();
  const dir = fm.joinPath(fm.documentsDirectory(), 'lich-kiem-lai');
  if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
  const file = fm.joinPath(dir, name + '.jpg');
  if (fm.fileExists(file)) return fm.readImage(file);
  try {
    const r = new Request(SITE + 'img/' + name + '.jpg');
    r.timeoutInterval = 15;
    const img = await r.loadImage();
    fm.writeImage(file, img);
    return img;
  } catch (e) { return null; } // chưa có mạng: dùng nền ngọc bích
}

/* ---------- Vẽ (đơn vị điểm, máy tự nhân theo độ nét màn hình) ---------- */
function canvas(w, h) {
  const c = new DrawContext();
  c.size = new Size(w, h);
  c.opaque = false;
  c.respectScreenScale = true;
  return c;
}
function box(c, hex, a, x, y, w, h, r) {
  c.setFillColor(new Color(hex, a));
  if (!r) { c.fillRect(new Rect(x, y, w, h)); return; }
  const p = new Path();
  p.addRoundedRect(new Rect(x, y, w, h), r, r);
  c.addPath(p);
  c.fillPath();
}
function txt(c, s, x, y, w, h, font, hex, a, align) {
  c.setFont(font);
  c.setTextColor(new Color(hex, a == null ? 1 : a));
  if (align === 'l') c.setTextAlignedLeft(); else if (align === 'r') c.setTextAlignedRight(); else c.setTextAlignedCenter();
  c.drawTextInRect(s, new Rect(x, y, w, h));
}
// Ảnh phủ kín khung; fy là vị trí theo chiều dọc được giữ ở giữa (0 = đỉnh ảnh).
function background(c, img, W, H, fy) {
  if (!img) {
    for (let i = 0; i < 20; i++) box(c, i % 2 ? '#0b3038' : '#0a2a30', 1, 0, i * H / 20, W, H / 20 + 1);
    return;
  }
  const s = Math.max(W / img.size.width, H / img.size.height), w = img.size.width * s, h = img.size.height * s;
  const y = Math.min(0, Math.max(H - h, H / 2 - h * fy));
  c.drawImageInRect(img, new Rect((W - w) / 2, y, w, h));
}
// Phủ tối dần từ trái (a0) sang phải (a1).
function shade(c, x0, x1, H, a0, a1) {
  box(c, JADE, a1, x0, 0, x1 - x0, H);
  const n = 16, da = 1 - Math.pow((1 - a0) / (1 - a1), 1 / n);
  for (let i = 1; i <= n; i++) box(c, JADE, da, x0, 0, (x1 - x0) * (n - i + 1) / (n + 1), H);
}
function frame(c, W, H) {
  const p = new Path();
  p.addRoundedRect(new Rect(3, 3, W - 6, H - 6), 19, 19);
  c.addPath(p);
  c.setStrokeColor(new Color(GOLD, 0.55));
  c.setLineWidth(1);
  c.strokePath();
}
// Khối ngày hôm nay, căn giữa trong cột rộng w bắt đầu từ x.
function info(c, x, y, w, big) {
  const ds = D + '/' + M, df = (ds.length <= 3 ? 46 : ds.length === 4 ? 42 : 37) * (big ? 1.05 : 1);
  txt(c, THU[now.getDay()], x, y, w, 20, Font.semiboldSystemFont(14), CREAM);
  txt(c, ds, x, y + 19, w, df * 1.25, Font.heavySystemFont(df), GOLD);
  txt(c, lunarText, x, y + 20 + df * 1.2, w, 20, Font.mediumSystemFont(14.5), CREAM);
  txt(c, yearText, x, y + 40 + df * 1.2, w, 16, Font.systemFont(11), CREAM, 0.72);
  if (todayHol) txt(c, todayHol, x, y + 56 + df * 1.2, w, 28, Font.semiboldSystemFont(10.5), PINK);
}
function grid(c, x, y, w, h) {
  box(c, JADE, 0.6, x, y, w, h, 14);
  const off = (new Date(Y, M - 1, 1).getDay() + 6) % 7, days = new Date(Y, M, 0).getDate();
  const rows = Math.ceil((off + days) / 7), cw = (w - 6) / 7, hh = Math.max(15, h * 0.1), rh = (h - hh - 8) / rows;
  const x0 = x + 3, y0 = y + 4, sf = Math.min(rh * 0.5, cw * 0.42), lf = Math.max(6.5, sf * 0.6);
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(function (t, i) {
    txt(c, t, x0 + i * cw, y0 + (hh - 12) / 2, cw, 14, Font.semiboldSystemFont(Math.min(11, hh * 0.6)), i === 6 ? PINK : GOLD, 0.9);
  });
  for (let i = 0; i < rows * 7; i++) {
    const dt = new Date(Y, M - 1, 1 - off + i), d = dt.getDate(), m = dt.getMonth() + 1, yy = dt.getFullYear();
    const cx = x0 + (i % 7) * cw, cy = y0 + hh + Math.floor(i / 7) * rh;
    const l = AL.toLunar(d, m, yy), hol = holidaysOn(d, m, yy), today = m === M && d === D, a = m === M ? 1 : 0.35;
    if (today) box(c, RED, 1, cx + 2, cy + 0.5, cw - 4, rh - 1, Math.min(8, rh / 3));
    const top = cy + (rh - sf * 1.15 - lf * 1.1) / 2;
    const col = today ? CREAM : (i % 7 === 6 || hol.some(function (h) { return h[4]; })) ? PINK : hol.length ? '#ffc38a' : CREAM;
    txt(c, String(d), cx, top - 1, cw, sf * 1.4, Font.semiboldSystemFont(sf), col, a);
    txt(c, l.d === 1 ? l.d + '/' + l.m : String(l.d), cx, top + sf * 1.12, cw, lf * 1.5, Font.systemFont(lf),
      today ? CREAM : (l.d === 1 || l.d === 15) ? GOLD : CREAM, today ? 0.9 : a * 0.62);
  }
}

function drawSmall(img) {
  const W = 158, H = 158, c = canvas(W, H);
  background(c, img, W, H, 0.32);
  box(c, JADE, 0.5, 0, 0, W, H);
  info(c, 4, 12, W - 8, true);
  frame(c, W, H);
  return c.getImage();
}
function drawMedium(img) {
  const W = 340, H = 159, c = canvas(W, H);
  background(c, img, W, H, 0.3);
  shade(c, 0, W, H, 0.72, 0.3);
  info(c, 4, 14, 122, false);
  grid(c, 128, 7, W - 135, H - 14);
  frame(c, W, H);
  return c.getImage();
}
function drawLarge(img) {
  const W = 340, H = 356, c = canvas(W, H);
  background(c, img, W, H, 0.3);
  shade(c, 0, W, H, 0.62, 0.38);
  info(c, 4, 14, 122, false);
  box(c, JADE, 0.55, 130, 9, W - 139, 145, 14);
  txt(c, '“' + quote[1] + '”', 140, 17, W - 159, 84, Font.italicSystemFont(12.5), CREAM, 1, 'l');
  txt(c, quote[0], 140, 102, W - 159, 38, new Font('PingFangSC-Regular', 10.5), GOLD, 0.95, 'l');
  if (quote[2]) txt(c, '— ' + quote[2], 140, 137, W - 159, 14, Font.systemFont(10), CREAM, 0.7, 'r');
  grid(c, 7, 160, W - 14, H - 167);
  frame(c, W, H);
  return c.getImage();
}

// Màn hình khóa: hệ thống tự tô một màu nên chỉ dùng chữ.
function lockWidget(w, fam) {
  if (fam === 'accessoryInline') { w.addText(lunarText + ' · ' + AL.yearName(L.y)); return; }
  if (fam === 'accessoryCircular') {
    w.addAccessoryWidgetBackground = true;
    const a = w.addText(String(L.d)); a.font = Font.heavySystemFont(22); a.centerAlignText();
    const b = w.addText('th.' + L.m); b.font = Font.mediumSystemFont(10); b.centerAlignText();
    return;
  }
  const a = w.addText(THU[now.getDay()] + ' ' + D + '/' + M + ' · ' + lunarText);
  a.font = Font.boldSystemFont(13);
  const b = w.addText(todayHol || quote[1]);
  b.font = Font.systemFont(11); b.lineLimit = 2;
}

// Bấm vào widget: Scriptable chạy lại script này với ?open=1 và mở lịch toàn màn hình.
const OPEN_URL = 'scriptable:///run/' + encodeURIComponent(Script.name()) + '?open=1';
async function openCalendar() {
  const wv = new WebView();
  await wv.loadURL(SITE);
  await wv.present(true);
}
const fam = config.widgetFamily || 'medium';
const w = new ListWidget();
const next = new Date(Y, M - 1, D + 1, 0, 0, 5);
w.refreshAfterDate = next; // sang ngày mới thì vẽ lại
w.url = OPEN_URL;
if (fam.indexOf('accessory') === 0) lockWidget(w, fam);
else {
  w.setPadding(0, 0, 0, 0);
  const img = await monthImage();
  w.backgroundImage = fam === 'small' ? drawSmall(img) : fam === 'medium' ? drawMedium(img) : drawLarge(img);
}

if (config.runsInWidget) Script.setWidget(w);
else if (args.queryParameters && args.queryParameters.open) await openCalendar();
else {
  // Chạy trong app: mở lịch, hoặc chọn cỡ để xem thử widget.
  const al = new Alert();
  al.title = 'Lịch Kiếm Lai';
  ['Xem thử widget nhỏ', 'Xem thử widget vừa', 'Xem thử widget lớn', 'Mở lịch'].forEach(function (s) { al.addAction(s); });
  al.addCancelAction('Đóng');
  const pick = await al.presentSheet();
  if (pick === 3) await openCalendar();
  else if (pick >= 0) {
    const pw = new ListWidget();
    pw.setPadding(0, 0, 0, 0);
    pw.url = OPEN_URL;
    const img = await monthImage();
    pw.backgroundImage = [drawSmall, drawMedium, drawLarge][pick](img);
    await [pw.presentSmall, pw.presentMedium, pw.presentLarge][pick].call(pw);
  }
}
Script.complete();
