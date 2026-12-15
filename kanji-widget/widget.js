// Chữ Hán mỗi ngày: 1 chữ Hán N5 mỗi ngày, trong con dấu đỏ.
// kanji | Hán Việt | âm On | âm Kun | nghĩa | cách nhớ | ví dụ | cách đọc ví dụ | nghĩa ví dụ | số nét
const DATA = `
一|NHẤT|イチ・イツ|ひと(つ)|một|Một nét ngang là số 1|一つ|ひとつ|một cái|1
二|NHỊ|ニ|ふた(つ)|hai|Hai nét ngang là số 2|二人|ふたり|hai người|2
三|TAM|サン|みっ(つ)|ba|Ba nét ngang là số 3|三月|さんがつ|tháng Ba|3
四|TỨ|シ|よ・よん|bốn|Ô cửa sổ 4 góc có rèm bên trong|四月|しがつ|tháng Tư|5
五|NGŨ|ゴ|いつ(つ)|năm|Hai nét ngang kẹp số 5 viết cách điệu|五日|いつか|ngày mùng 5|4
六|LỤC|ロク|むっ(つ)|sáu|Người đội nón, dang hai chân|六本|ろっぽん|sáu cái (dài)|4
七|THẤT|シチ|なな|bảy|Số 7 lộn ngược bị gạch ngang|七時|しちじ|7 giờ|2
八|BÁT|ハチ|やっ(つ)|tám|Hai nét tách hai bên như cái bát úp|八百屋|やおや|hàng rau|2
九|CỬU|キュウ・ク|ここの(つ)|chín|Cánh tay co lại có móc như số 9|九時|くじ|9 giờ|2
十|THẬP|ジュウ|とお|mười|Dấu cộng (+) là số 10|十分|じゅっぷん|10 phút|2
百|BÁCH|ヒャク|—|trăm|Một (一) trên chữ trắng (白): một trăm|三百|さんびゃく|ba trăm|6
千|THIÊN|セン|ち|nghìn|Một nét phẩy trên chữ thập (十)|千円|せんえん|1.000 yên|3
万|VẠN|マン・バン|—|vạn|Một (一) cái móc lớn gom cả vạn thứ|一万円|いちまんえん|10.000 yên|3
円|VIÊN|エン|まる(い)|yên, tròn|Cái ví mở ra đựng đồng yên|百円|ひゃくえん|100 yên|4
日|NHẬT|ニチ・ジツ|ひ・か|mặt trời, ngày|Mặt trời trong khung vuông|日本|にほん|Nhật Bản|4
月|NGUYỆT|ゲツ・ガツ|つき|mặt trăng, tháng|Vầng trăng khuyết có hai vệt mây|月曜日|げつようび|thứ Hai|4
火|HỎA|カ|ひ|lửa|Ngọn lửa có hai tia bắn ra|火曜日|かようび|thứ Ba|4
水|THỦY|スイ|みず|nước|Dòng nước chảy rẽ sang hai bên|水曜日|すいようび|thứ Tư|4
木|MỘC|モク・ボク|き|cây|Thân cây có cành ngang và rễ|木曜日|もくようび|thứ Năm|4
金|KIM|キン|かね|vàng, tiền|Mái nhà che vàng chôn dưới đất (土)|お金|おかね|tiền|8
土|THỔ|ド・ト|つち|đất|Mầm cây nhú lên khỏi mặt đất|土曜日|どようび|thứ Bảy|3
山|SƠN|サン|やま|núi|Ba đỉnh núi, đỉnh giữa cao nhất|富士山|ふじさん|núi Phú Sĩ|3
川|XUYÊN|セン|かわ|sông|Ba dòng nước chảy song song|小川|おがわ|con suối|3
田|ĐIỀN|デン|た|ruộng|Thửa ruộng chia làm 4 ô|田中|たなか|họ Tanaka|5
人|NHÂN|ジン・ニン|ひと|người|Người đang bước đi bằng hai chân|日本人|にほんじん|người Nhật|2
口|KHẨU|コウ・ク|くち|miệng|Cái miệng há ra hình vuông|人口|じんこう|dân số|3
目|MỤC|モク|め|mắt|Con mắt dựng đứng, có hai mí|目薬|めぐすり|thuốc nhỏ mắt|5
耳|NHĨ|ジ|みみ|tai|Vành tai với các nếp gấp|耳鼻科|じびか|khoa tai mũi|6
手|THỦ|シュ|て|tay|Bàn tay xòe ra với các ngón|上手|じょうず|giỏi|4
足|TÚC|ソク|あし・た(りる)|chân, đủ|Miệng (口) ở trên bàn chân|足りる|たりる|đủ|7
力|LỰC|リョク・リキ|ちから|sức lực|Cánh tay đang gồng cơ bắp|電力|でんりょく|điện lực|2
男|NAM|ダン・ナン|おとこ|đàn ông|Dùng sức (力) làm ruộng (田)|男の子|おとこのこ|bé trai|7
女|NỮ|ジョ・ニョ|おんな|phụ nữ|Người phụ nữ ngồi khoanh tay|女の人|おんなのひと|phụ nữ|3
子|TỬ|シ・ス|こ|con|Em bé quấn tã dang hai tay|子ども|こども|trẻ em|3
父|PHỤ|フ|ちち|bố|Bố cầm hai chiếc rìu bắt chéo|お父さん|おとうさん|bố|4
母|MẪU|ボ|はは|mẹ|Người mẹ, hai chấm là bầu sữa|お母さん|おかあさん|mẹ|5
友|HỮU|ユウ|とも|bạn|Hai bàn tay nắm lấy nhau|友達|ともだち|bạn bè|4
名|DANH|メイ・ミョウ|な|tên|Tối (夕) phải gọi tên bằng miệng (口)|名前|なまえ|tên|6
先|TIÊN|セン|さき|trước|Người (儿) đi trước dẫn đầu|先生|せんせい|giáo viên|6
生|SINH|セイ・ショウ|い(きる)・う(まれる)|sống, sinh ra|Mầm cây mọc lên từ đất|学生|がくせい|học sinh|5
学|HỌC|ガク|まな(ぶ)|học|Đứa trẻ (子) dưới mái trường|大学|だいがく|đại học|8
校|HIỆU|コウ|—|trường học|Cây (木) trồng trong sân trường|学校|がっこう|trường học|10
年|NIÊN|ネン|とし|năm|Người gánh lúa sau mỗi năm thu hoạch|今年|ことし|năm nay|6
今|KIM|コン|いま|bây giờ|Mái nhà che khoảnh khắc hiện tại|今日|きょう|hôm nay|4
時|THỜI|ジ|とき|giờ, lúc|Mặt trời (日) và chùa (寺) báo giờ|時間|じかん|thời gian|10
間|GIAN|カン・ケン|あいだ・ま|khoảng giữa|Mặt trời (日) chiếu qua khe cổng (門)|人間|にんげん|con người|12
分|PHÂN|ブン・フン|わ(かる)|phút, chia, hiểu|Con dao (刀) chia đôi (八)|分かる|わかる|hiểu|4
半|BÁN|ハン|なか(ば)|một nửa|Vật bị một nét dọc cắt đôi|半分|はんぶん|một nửa|5
午|NGỌ|ゴ|—|giờ Ngọ, trưa|Bò (牛) mất sừng: trưa bò nghỉ|午後|ごご|buổi chiều|4
前|TIỀN|ゼン|まえ|trước|Con dao (刂) ở phía trước|午前|ごぜん|buổi sáng|9
後|HẬU|ゴ・コウ|あと・うし(ろ)|sau|Bước chân (彳) chậm, đi phía sau|後ろ|うしろ|phía sau|9
上|THƯỢNG|ジョウ|うえ・あ(がる)|trên|Vạch chỉ lên phía trên mặt đất|屋上|おくじょう|sân thượng|3
下|HẠ|カ・ゲ|した・さ(がる)|dưới|Vạch chỉ xuống dưới mặt đất|地下鉄|ちかてつ|tàu điện ngầm|3
左|TẢ|サ|ひだり|bên trái|Tay trái cầm thước thợ (工)|左手|ひだりて|tay trái|5
右|HỮU|ウ・ユウ|みぎ|bên phải|Tay phải đưa đồ ăn vào miệng (口)|右手|みぎて|tay phải|5
中|TRUNG|チュウ|なか|trong, giữa|Mũi tên xuyên qua chính giữa bia|中国|ちゅうごく|Trung Quốc|4
外|NGOẠI|ガイ・ゲ|そと|bên ngoài|Tối (夕) ra ngoài xem bói (卜)|外国|がいこく|nước ngoài|5
北|BẮC|ホク|きた|phía Bắc|Hai người quay lưng tránh gió Bắc|北海道|ほっかいどう|Hokkaido|5
南|NAM|ナン|みなみ|phía Nam|Mái nhà có chữ thập (十) đón nắng|南口|みなみぐち|cửa Nam|9
東|ĐÔNG|トウ|ひがし|phía Đông|Mặt trời (日) mọc sau cái cây (木)|東京|とうきょう|Tokyo|8
西|TÂY|セイ・サイ|にし|phía Tây|Chim về tổ khi trời lặn phía Tây|西口|にしぐち|cửa Tây|6
大|ĐẠI|ダイ・タイ|おお(きい)|to, lớn|Người dang rộng tay: to thế này|大きい|おおきい|to, lớn|3
小|TIỂU|ショウ|ちい(さい)・こ|nhỏ|Que nhỏ ở giữa hai hạt nhỏ|小さい|ちいさい|nhỏ|3
高|CAO|コウ|たか(い)|cao, đắt|Tòa tháp nhiều tầng cao vút|高い|たかい|cao, đắt|10
安|AN|アン|やす(い)|rẻ, bình an|Phụ nữ (女) dưới mái nhà thì bình an|安い|やすい|rẻ|6
新|TÂN|シン|あたら(しい)|mới|Cây (木) vừa bị rìu (斤) chặt còn mới|新聞|しんぶん|báo|13
古|CỔ|コ|ふる(い)|cũ|Chuyện qua mười (十) miệng (口) đã cũ|古い|ふるい|cũ|5
長|TRƯỜNG|チョウ|なが(い)|dài, trưởng|Ông già có mái tóc dài|社長|しゃちょう|giám đốc|8
白|BẠCH|ハク|しろ|trắng|Tia sáng (丿) trên mặt trời (日)|白い|しろい|trắng|5
雨|VŨ|ウ|あめ|mưa|Giọt mưa rơi từ đám mây xuống|大雨|おおあめ|mưa to|8
天|THIÊN|テン|あめ・あま|trời|Bầu trời (一) trên đầu người lớn (大)|天気|てんき|thời tiết|4
気|KHÍ|キ・ケ|—|khí, tinh thần|Hơi nước bốc lên từ nồi cơm|元気|げんき|khỏe|6
空|KHÔNG|クウ|そら・あ(く)|bầu trời, trống|Lỗ (穴) trên đầu thợ (工): thấy trời|空港|くうこう|sân bay|8
花|HOA|カ|はな|hoa|Cỏ (艹) biến hóa (化) thành hoa|花見|はなみ|ngắm hoa|7
食|THỰC|ショク|た(べる)|ăn|Người (人) dưới mái ăn đồ ngon (良)|食べる|たべる|ăn|9
飲|ẨM|イン|の(む)|uống|Đồ ăn (食) và người há miệng (欠)|飲み物|のみもの|đồ uống|12
見|KIẾN|ケン|み(る)|nhìn, xem|Con mắt (目) trên đôi chân đi xem|見る|みる|nhìn|7
聞|VĂN|ブン|き(く)|nghe|Áp tai (耳) vào cổng (門) để nghe|聞く|きく|nghe|14
読|ĐỘC|ドク|よ(む)|đọc|Lời (言) rao bán (売): đọc to lên|読む|よむ|đọc|14
書|THƯ|ショ|か(く)|viết|Tay cầm bút (聿) viết lên giấy|書く|かく|viết|10
話|THOẠI|ワ|はな(す)|nói chuyện|Lời nói (言) từ cái lưỡi (舌)|電話|でんわ|điện thoại|13
言|NGÔN|ゲン・ゴン|い(う)|nói|Lời nói thốt ra từ miệng (口)|言う|いう|nói|7
行|HÀNH|コウ・ギョウ|い(く)|đi|Hình ngã tư đường phố|銀行|ぎんこう|ngân hàng|6
来|LAI|ライ|く(る)|đến|Cây (木) trĩu lúa: mùa sau sẽ đến|来年|らいねん|năm sau|7
出|XUẤT|シュツ|で(る)|ra|Hai ngọn núi chồng lên: leo ra ngoài|出口|でぐち|lối ra|5
入|NHẬP|ニュウ|はい(る)|vào|Người cúi đầu chui vào|入口|いりぐち|lối vào|2
休|HƯU|キュウ|やす(む)|nghỉ|Người (亻) tựa vào cây (木) nghỉ ngơi|休み|やすみ|ngày nghỉ|6
買|MÃI|バイ|か(う)|mua|Lưới (罒) và vỏ sò (貝, tiền xưa)|買い物|かいもの|mua sắm|12
会|HỘI|カイ|あ(う)|gặp, hội|Mọi người tụ họp dưới mái nhà|会社|かいしゃ|công ty|6
社|XÃ|シャ|やしろ|công ty, đền|Bàn thờ (礻) dựng trên đất (土)|神社|じんじゃ|đền thần|7
電|ĐIỆN|デン|—|điện|Tia sét giữa cơn mưa (雨)|電車|でんしゃ|tàu điện|13
車|XA|シャ|くるま|xe|Nhìn từ trên: xe có hai bánh và trục|自転車|じてんしゃ|xe đạp|7
駅|DỊCH|エキ|—|nhà ga|Ngựa (馬) dừng nghỉ ở trạm|駅員|えきいん|nhân viên ga|14
道|ĐẠO|ドウ|みち|con đường|Cái đầu (首) đi trên đường (辶)|歩道|ほどう|vỉa hè|12
国|QUỐC|コク|くに|đất nước|Ngọc (玉) quý nằm trong biên giới|国語|こくご|quốc ngữ|8
語|NGỮ|ゴ|かた(る)|ngôn ngữ|Lời nói (言) của ta (吾)|日本語|にほんご|tiếng Nhật|14
本|BẢN|ホン|もと|sách, gốc|Cây (木) có vạch đánh dấu gốc|本屋|ほんや|hiệu sách|5
何|HÀ|カ|なに・なん|cái gì|Người (亻) hỏi: cái gì đây?|何時|なんじ|mấy giờ|7
毎|MỖI|マイ|—|mỗi|Mẹ (母) đội nón làm việc mỗi ngày|毎日|まいにち|mỗi ngày|6
週|CHU|シュウ|—|tuần|Đi (辶) hết một vòng (周): một tuần|毎週|まいしゅう|mỗi tuần|11
店|ĐIẾM|テン|みせ|cửa hàng|Mái hiên (广) có quầy bày hàng|店員|てんいん|người bán hàng|8`;
const K = DATA.trim().split("\n").map(l => { const [k, hv, on, kun, mean, tip, ex, exr, exm, n] = l.split("|"); return { k, hv, on, kun, mean, tip, ex, exr, exm, n: +n }; });
const N = K.length;

// dates, from start.js as they are
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// system, from start.js as it is
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    quiet: (label, action, args, o = {}) => Button({ action, args }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o })),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const SEAL = P("#C8371F", "#C8371F"), RED = P("#B3301A", "#FF8A6E");
const { t, second, main, quiet, round, box, root, well, muted } = system({ ground: P("#FFFFFF", "#151313"), well: P("#F7F1EF", "#241E1C"), ink: P("#1B1B1F", "#F2EEEC"), gray: P("#1B1B1FB3", "#F2EEECB3"), muted: P("#1B1B1F9E", "#F2EEEC8C"), accent: SEAL });

const idx = ctx => ((dayOf(ctx.now, ctx.timeZone) + ctx.state.skip) % N + N) % N;
const isLearned = (ctx, c) => ctx.state.learned.includes(c.k);
const first = s => s.split("・")[0];
const short = c => first(c.on) + (c.kun === "—" ? "" : " · " + first(c.kun));

// the seal: the kanji in white on vermilion; a learned kanji gets a check
const seal = (c, size, font, done) => ZStack({ width: size, height: size, align: "bottomTrailing" },
  RoundedRectangle({ radius: size > 80 ? "concentric" : Math.round(size * 0.18), fill: SEAL }),
  Text(c.k, { font, weight: "bold", color: "#FFFFFF", accentable: true, width: size, height: size }),
  Icon("check-circle", { font: 17, style: "fill", color: "#FFFFFF", padding: 5, hidden: !done, label: "Đã thuộc" }));
const reading = (label, value, font) => HStack({ spacing: 8, ...LEFT }, t(label, font, "semibold", { color: muted, width: font * 2.4, frameAlign: "leading" }), t(value, font, "regular", { lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" }));
const nav = (icon, label, action) => round(icon, label, action, undefined, { background: well, cornerRadius: 10, color: RED });

widget = {
  layout: 2,
  initialState: { skip: 0, learned: [] },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    next(ctx) { ctx.state.skip += 1; },
    prev(ctx) { ctx.state.skip -= 1; },
    toggle(ctx) {
      const c = K[idx(ctx)], l = ctx.state.learned;
      ctx.state.learned = l.includes(c.k) ? l.filter(k => k !== c.k) : [...l, c.k];
    },
  },
  leftOut: { small: ["prev", "toggle"], medium: ["toggle"] },
  render(ctx) {
    const f = ctx.family, i = idx(ctx), c = K[i], done = isLearned(ctx, c);
    const col = { ...root, design: "rounded", align: "leading", spacing: 0 };
    if (f === "small") return VStack(col,
      HStack({ align: "top", spacing: 0, ...LEFT }, seal(c, 52, 34, false), Spacer(), VStack({ margin: { top: -4, trailing: -4 } }, nav("caret-right", "Chữ tiếp", "next"))),
      Spacer({ minLength: 6 }),
      t(c.hv, 17, "bold", { color: RED, ...LEFT }),
      second(c.mean.split(",")[0], 15, { ...LEFT, padding: { top: 6 } }),
      t(short(c), 13, "regular", { ...LEFT, padding: { top: 4 } }));
    if (f === "medium") return HStack({ ...root, design: "rounded", align: "top", spacing: 16 },
      VStack({ spacing: 8, margin: { bottom: -4 } }, seal(c, 80, 48, done),
        HStack({ spacing: 8 }, nav("caret-left", "Chữ trước", "prev"), nav("caret-right", "Chữ tiếp", "next"))),
      VStack({ align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading" },
        t(c.hv, 20, "bold", { color: RED }),
        Spacer({ minLength: 6, maxHeight: 6 }),
        t(c.mean, 15, "regular", LEFT),
        Spacer({ minLength: 8, maxHeight: 8 }),
        HStack({ spacing: 6, ...LEFT }, t("On", 13, "semibold", { color: muted }), t(first(c.on), 13, "regular"),
          t("Kun", 13, "semibold", { color: muted, padding: { leading: 6 } }), t(first(c.kun), 13, "regular", { maxWidth: "infinity", frameAlign: "leading" })),
        Spacer({ minLength: 8, maxHeight: 8 }),
        second(c.tip, 13, { lineLimit: 2, ...LEFT })));
    const xl = f === "extraLarge", count = ctx.state.learned.length;
    const top = HStack({ align: "top", spacing: 16, ...LEFT }, seal(c, 88, 48, done),
      VStack({ align: "leading", spacing: 0, ...LEFT },
        t(c.hv, 28, "bold", { color: RED }),
        t(c.mean, 17, "regular", { lineLimit: 2, padding: { top: 2 } }),
        second(c.n + " nét · chữ " + (i + 1) + "/" + N, 15, { padding: { top: 6 } })));
    const tipBox = VStack({ align: "leading", spacing: 4, ...LEFT }, t("Cách nhớ", 13, "semibold", { color: muted }), t(c.tip, 15, "regular", { lineLimit: 2, ...LEFT }));
    const example = VStack({ align: "leading", spacing: 4, ...LEFT }, t("Ví dụ", 13, "semibold", { color: muted }),
      HStack({ spacing: 8, ...LEFT }, t(c.ex, 15, "semibold", { fixedSize: true }), second(c.exr + " · " + c.exm, 15, { maxWidth: "infinity", frameAlign: "leading" })));
    const buttons = HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } },
      nav("caret-left", "Chữ trước", "prev"),
      quiet(done ? "Đã thuộc" : "Thuộc rồi", "toggle", undefined, { icon: done ? "check-circle" : "circle", height: 40, width: 132 }),
      main("Chữ tiếp", "next", undefined, { icon: "caret-right", maxWidth: "infinity" }));
    const progress = xl ? VStack({ align: "leading", spacing: 8, ...LEFT },
      HStack({ spacing: 8 }, t("Tiến độ N5", 15, "semibold"), second(count + "/" + N + " chữ đã thuộc", 15)),
      Dots({ data: K.map(o => (ctx.state.learned.includes(o.k) ? 1 : 0)), columns: 17, gap: 0.3, shape: "rounded", color: SEAL, today: i, maxWidth: "infinity" })) : null;
    return VStack(col, top, Spacer({ minLength: 12, maxHeight: 12 }),
      reading("On", c.on, 15), Spacer({ minLength: 6, maxHeight: 6 }), reading("Kun", c.kun, 15),
      Spacer({ minLength: 12, maxHeight: 12 }), tipBox, Spacer({ minLength: 12, maxHeight: 12 }), example,
      xl ? Spacer({ minLength: 16, maxHeight: 16 }) : null, progress,
      Spacer({ minLength: 12 }), buttons);
  },
  lockScreen: {
    circular: ctx => { const c = K[idx(ctx)]; return VStack({ spacing: 0 }, Text(c.k, { font: 28, weight: "bold" }), Text(c.hv, { font: 13, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const c = K[idx(ctx)]; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(c.k + "  " + c.hv, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
      Text(short(c), { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text(c.mean, { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const c = K[idx(ctx)]; return Text((c.k + " " + c.hv + " · " + c.mean.split(",")[0]).slice(0, 24)); },
  },
};
