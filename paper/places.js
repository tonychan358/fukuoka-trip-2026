// 每個行程地點的專屬立件：同樣用 100 × 100 裁紙格，y 向下、底邊為摺痕，z 正向為近景。
const blob = (x, y, a, b, n = 18) => {
  const pts = [];
  for (let i = 0; i < n; i++) { const t = i * 2 * Math.PI / n; pts.push(x + Math.cos(t) * a, y + Math.sin(t) * b); }
  return pts;
};
const dome = (x, y, a, b, n = 12) => {          // upper half-ellipse sitting on y
  const pts = [x - a, y];
  for (let i = 1; i < n; i++) { const t = Math.PI - i * Math.PI / n; pts.push(x + Math.cos(t) * a, y - Math.sin(t) * b); }
  pts.push(x + a, y);
  return pts;
};
const rectPts = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h];

export function placeModel(key, kit) {
  const {C, card, box, roof} = kit;
  const {ink, navy, blue, sea, pine, red, gold, milk} = C;
  const wood = '#7a5a43', dark = '#3a3030', stone = '#a7a196', moss = '#6f9a6e', glass = '#9fd0cf', white = '#fff8e6';
  const windows = (p, x, y, cols, rows, gx, gy, w, h, c = glass) => {
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) p.rect(x + i * gx, y + j * gy, w, h, c, 1);
  };
  const yufuDake = z => {                          // 由布岳: twin peaks with snow
    card([0, 70, 18, 40, 30, 22, 40, 30, 50, 16, 64, 34, 82, 46, 100, 70], z, '#6a8a8f', p => {
      p.poly([24, 30, 30, 22, 36, 28, 32, 32], white); p.poly([45, 22, 50, 16, 56, 22, 50, 26], white);
    });
  };
  const pine2 = (x, z, h = 22) => card([x - 7, 100, x - 6, 100 - h * .55, x, 100 - h, x + 6, 100 - h * .55, x + 7, 100], z, pine, p => p.poly([x - 3, 96, x, 100 - h * .7, x + 3, 96], moss));
  const lantern = (x, y, z, c = red) => card(blob(x, y, 4, 5.5), z, c, p => { p.rect(x - 4, y - 1, 8, 1.6, gold); p.rect(x - 1.5, y - 6, 3, 1.5, ink); });
  const bag = (x, z, c) => card([x, 100, x, 84, x + 4, 84, x + 4, 80, x + 10, 80, x + 10, 84, x + 14, 84, x + 14, 100], z, c, p => p.rect(x + 2, 90, 10, 3, milk));

  switch (key) {
    case 'nishijin': {                             // 西新商店街：拱廊招牌＋手推車菜檔
      box(12, 46, 76, 54, 10, -16, milk, p => { windows(p, 16, 52, 4, 2, 18, 14, 14, 9, '#f2d49a'); p.rect(12, 46, 76, 4, red); });
      card([4, 100, 4, 30, 96, 30, 96, 100, 88, 100, 88, 42, 12, 42, 12, 100], -8, navy, p => {
        p.rect(20, 33, 60, 7, gold); for (let i = 0; i < 6; i++) p.rect(24 + i * 9, 35, 5, 3, ink);
      });
      box(26, 76, 48, 14, 14, 8, '#9b6a45', p => { for (let i = 0; i < 4; i++) p.rect(29 + i * 11, 79, 8, 8, '#b98458'); });
      card([24, 78, 26, 66, 36, 62, 50, 64, 64, 61, 74, 66, 76, 78], 10, '#79a85b', p => {
        for (const [x, y, c] of [[32, 70, red], [42, 67, gold], [52, 70, '#f08a3a'], [62, 67, red], [70, 72, gold]]) p.oval(x, y, 4, 3.5, c);
      });
      for (const x of [32, 68]) card(blob(x, 92, 6, 6), 12, ink, p => { p.oval(x, 92, 3, 3, stone); });
      card([74, 84, 92, 70, 94, 72, 76, 86], 12, wood);
      break;
    }
    case 'yufuinSt': {                             // 由布院站：黑木站舍＋高中庭＋由布岳
      yufuDake(-22);
      box(10, 56, 80, 44, 18, -4, dark, p => { windows(p, 15, 62, 5, 1, 15, 0, 10, 16, '#f2d49a'); p.rect(40, 82, 20, 18, '#5b3b2f'); });
      box(34, 30, 32, 28, 14, -2, dark, p => { for (let i = 0; i < 4; i++) p.rect(37 + i * 7, 34, 4, 20, '#f2d49a'); });
      card(rectPts(30, 27, 40, 4), 0, ink);
      card(rectPts(6, 53, 88, 4), -1, ink);
      card([60, 100, 60, 92, 96, 92, 96, 100], 12, '#8b8b8b', p => { p.line([62, 96, 94, 96], milk, 1.5); });
      break;
    }
    case 'tenjin': {                               // 天神：百貨大樓＋玻璃樓＋地下街入口＋購物袋
      box(8, 16, 42, 84, 18, -10, '#d9cfc0', p => { windows(p, 12, 22, 4, 7, 9, 10, 6, 6); p.rect(8, 16, 42, 5, red); });
      box(54, 34, 38, 66, 14, -14, blue, p => { for (let y = 38; y < 98; y += 8) p.line([54, y, 92, y], glass, 2); });
      card([56, 100, 56, 80, 90, 80, 90, 100], 6, red, p => { p.rect(60, 84, 26, 6, milk); p.rect(66, 92, 14, 8, ink); });
      bag(14, 12, gold); bag(30, 14, red);
      break;
    }
    case 'yakuin': {                               // 藥院器皿店：木架上的碗碟
      box(8, 26, 84, 74, 12, -10, '#c9a27a', p => { for (const y of [46, 68, 90]) p.rect(8, y, 84, 3, wood); });
      const pots = [[18, 46, sea], [34, 46, milk], [52, 46, '#d98b6a'], [72, 46, navy], [22, 68, '#efd9a8'], [42, 68, blue], [64, 68, milk], [82, 68, '#a9c28f']];
      pots.forEach(([x, y, c], i) => card(i % 2 ? [x - 8, y - 10, x + 8, y - 10, x + 5, y, x - 5, y] : [x - 5, y - 14, x + 5, y - 14, x + 6, y - 5, x + 4, y, x - 4, y, x - 6, y - 5], -2, c, p => p.rect(x - 5, y - (i % 2 ? 8 : 11), 10, 1.5, ink)));
      card([34, 100, 30, 86, 36, 74, 44, 70, 56, 70, 64, 74, 70, 86, 66, 100], 10, '#e7d3b4', p => { p.rect(32, 82, 36, 3, blue); p.oval(50, 90, 6, 4, sea); });
      break;
    }
    case 'riverain': {                             // Riverain：玻璃商場＋頂層美術館框＋那珂川
      box(10, 22, 80, 70, 18, -10, sea, p => { for (let x = 14; x < 90; x += 10) p.line([x, 22, x, 92], glass, 2); for (let y = 30; y < 92; y += 12) p.line([10, y, 90, y], navy, 1.5); });
      card(rectPts(28, 12, 44, 14), -4, gold, p => { p.rect(31, 15, 38, 8, milk); p.poly([36, 22, 44, 16, 52, 22], sea); p.oval(60, 18, 3, 3, red); });
      card([0, 100, 0, 90, 20, 86, 40, 90, 60, 86, 80, 90, 100, 86, 100, 100], 10, blue, p => { for (let i = 0; i < 6; i++) p.oval(8 + i * 17, 94, 5, 1.6, milk); });
      break;
    }
    case 'canal': {                                // 運河城：彎曲彩色樓＋運河噴泉
      card([0, 100, 0, 30, 20, 24, 40, 28, 40, 100], -16, '#c8684f', p => { windows(p, 4, 34, 3, 6, 12, 10, 7, 5, '#f6c8a0'); });
      card([36, 100, 36, 18, 56, 12, 76, 18, 76, 100], -12, '#e0a04a', p => { windows(p, 40, 24, 3, 7, 12, 10, 7, 5, milk); });
      card([70, 100, 70, 34, 86, 28, 100, 32, 100, 100], -14, '#5a8a9a', p => { windows(p, 74, 40, 2, 5, 12, 10, 7, 5, glass); });
      card([0, 100, 0, 84, 100, 84, 100, 100], 6, sea, p => { p.line([0, 88, 100, 88], milk, 1.5); });
      for (const x of [30, 50, 70]) card([x - 2, 86, x - 1, 56, x + 1, 56, x + 2, 86], 4, '#e8f6f6', p => p.oval(x, 56, 3, 3, white));
      break;
    }
    case 'ezo': {                                  // BOSS E・ZO：棒球巨蛋旁的絕景大樓
      card(dome(34, 100, 34, 34), -18, '#cfd6d8', p => { for (let i = 0; i < 5; i++) p.line([6 + i * 14, 100, 34, 68], '#a8b4b8', 1.5); });
      box(56, 8, 26, 92, 14, -6, '#ece8df', p => { windows(p, 60, 30, 3, 6, 7, 10, 5, 6); p.rect(56, 14, 26, 10, red); p.rect(60, 16, 18, 5, milk); });
      card([82, 16, 98, 60, 96, 61, 80, 17], -4, ink);
      card(blob(92, 50, 3, 4), -3, gold);
      break;
    }
    case 'tosuPO': {                               // 鳥栖 Outlets：美式拱廊＋鐘樓＋購物袋
      box(4, 48, 92, 52, 14, -10, '#f1e2c4', p => { for (let i = 0; i < 5; i++) p.path(`M${10 + i * 17} 100v-26a6 6 0 0 1 12 0v26Z`, '#7aa3a8'); p.rect(4, 48, 92, 4, red); });
      box(38, 18, 24, 32, 12, -6, '#e6cfa3', p => { p.oval(50, 30, 7, 7, milk); p.line([50, 30, 50, 25, 53, 30], ink, 1.6); });
      card([36, 18, 50, 6, 64, 18], -5, navy);
      bag(8, 10, '#6aa3b0'); bag(78, 10, red);
      break;
    }
    case 'yunotsubo': {                            // 湯之坪街道：兩邊小店、布簾、可樂餅
      yufuDake(-24);
      box(4, 52, 36, 48, 12, -8, white, p => { p.rect(8, 70, 28, 14, navy); p.line([22, 70, 22, 84], milk, 1.5); });
      roof(0, 38, 44, 16, 22, -6, '#4a4a4a');
      box(60, 56, 36, 44, 12, -8, '#e8d7b6', p => { p.rect(64, 72, 28, 14, red); p.line([78, 72, 78, 86], milk, 1.5); });
      roof(56, 42, 44, 16, 22, -6, '#5a4636');
      card([40, 100, 44, 84, 56, 84, 60, 100], 10, '#e8c27a', p => { p.oval(50, 88, 7, 4, '#c98a3a'); p.rect(44, 94, 12, 3, red); });
      lantern(46, 50, -2); lantern(56, 52, -2);
      break;
    }
    case 'kushida': {                              // 櫛田神社：博多祇園山笠飾り山
      box(26, 80, 48, 20, 14, 2, red, p => { p.rect(26, 80, 48, 4, gold); for (let i = 0; i < 4; i++) p.rect(30 + i * 11, 88, 7, 8, ink); });
      card([22, 80, 26, 58, 36, 50, 50, 46, 64, 50, 74, 58, 78, 80], 4, '#4f8fa0', p => { for (let i = 0; i < 6; i++) p.oval(28 + i * 9, 74, 4, 2, white); });
      card([36, 62, 38, 34, 44, 26, 50, 22, 56, 26, 62, 34, 64, 62], 6, '#d4b06a', p => {
        p.oval(50, 32, 5, 6, '#f2dcc0'); p.rect(44, 38, 12, 16, red); p.poly([44, 40, 30, 30, 32, 28, 46, 36], gold);
        p.poly([56, 40, 66, 20, 68, 21, 58, 42], ink); p.rect(42, 54, 16, 6, navy);
      });
      card([40, 24, 44, 8, 50, 2, 56, 8, 60, 24], -4, pine, p => p.poly([46, 20, 50, 8, 54, 20], moss));
      lantern(16, 60, 2); lantern(84, 60, 2);
      break;
    }
    case 'sumiyoshi': {                            // 住吉神社：石鳥居＋門松（元旦初詣）
      box(24, 52, 52, 30, 18, -16, '#b7864f', p => { p.rect(30, 58, 40, 20, '#f2d49a'); p.line([50, 58, 50, 78], wood, 2); });
      roof(16, 36, 68, 18, 30, -12, '#6b4a3a');
      for (const x of [26, 66]) box(x, 30, 8, 70, 7, 4, stone, p => p.rect(x + 1, 32, 2, 64, '#c3bdb2'));
      card([12, 28, 16, 20, 50, 22, 84, 20, 88, 28, 50, 30], 6, '#8f897e');
      card(rectPts(20, 36, 60, 5), 6, '#8f897e');
      for (const x of [10, 90]) {
        card([x - 7, 100, x - 7, 86, x + 7, 86, x + 7, 100], 12, '#c9a27a', p => p.rect(x - 7, 90, 14, 2, red));
        for (const [dx, h] of [[-3, 56], [0, 50], [3, 58]]) card([x + dx - 1.6, 86, x + dx - 1.6, h + 2, x + dx, h, x + dx + 1.6, h + 2, x + dx + 1.6, 86], 13, '#6fa05a');
        card(blob(x, 82, 9, 6), 14, pine);
      }
      break;
    }
    case 'hakozaki': {                             // 筥崎宮：樓門＋「敵國降伏」金扁額
      box(20, 62, 60, 38, 16, -4, red, p => { p.rect(36, 70, 28, 30, ink); p.rect(22, 66, 10, 30, white); p.rect(68, 66, 10, 30, white); });
      roof(10, 46, 80, 18, 30, 0, '#2d4a55');
      box(28, 30, 44, 16, 12, -6, red, p => { windows(p, 32, 34, 4, 1, 10, 0, 6, 8, white); });
      roof(18, 12, 64, 20, 26, -4, '#2d4a55');
      card(rectPts(36, 40, 28, 14), 6, gold, p => { p.rect(38, 42, 24, 10, navy); for (let i = 0; i < 4; i++) p.rect(40 + i * 6, 44, 4, 6, gold); });
      for (let i = 0; i < 5; i++) lantern(12 + i * 19, 96, 14, i % 2 ? red : milk);
      break;
    }
    case 'tashima': {                              // 田島神社：海邊石鳥居（縣內最古）
      card([0, 100, 0, 70, 30, 62, 60, 68, 100, 60, 100, 100], -18, sea, p => { for (let i = 0; i < 5; i++) p.oval(12 + i * 20, 78, 7, 2, milk); });
      for (const x of [28, 64]) box(x, 34, 8, 60, 7, 0, stone, p => p.rect(x + 1, 36, 2, 54, '#c3bdb2'));
      card([16, 30, 20, 22, 50, 25, 80, 22, 84, 30, 50, 33], 2, '#8f897e');
      card(rectPts(24, 40, 52, 5), 2, '#8f897e');
      card([0, 100, 6, 88, 20, 84, 36, 90, 50, 86, 66, 90, 84, 84, 100, 90, 100, 100], 10, '#8a7a6a', p => { p.poly([8, 94, 20, 88, 30, 94], moss); });
      card([74, 60, 80, 54, 92, 54, 96, 60], -16, white, p => p.rect(80, 50, 2, 6, ink));
      break;
    }
    case 'takeoS': {                               // 武雄神社大楠：樹齡三千年、樹洞有祠
      card([30, 100, 34, 70, 30, 50, 40, 44, 50, 48, 60, 42, 70, 50, 66, 70, 70, 100], -4, '#7a5a43', p => {
        p.path('M44 100v-16a6 8 0 0 1 12 0v16Z', dark); for (let i = 0; i < 5; i++) p.line([36 + i * 7, 52, 34 + i * 8, 98], '#5b4332', 2);
      });
      for (const [x, y, a, b, z, c] of [[22, 34, 22, 18, -10, pine], [76, 32, 22, 18, -10, pine], [50, 22, 30, 20, -8, '#4d8a6e'], [34, 46, 16, 10, -2, moss], [66, 44, 16, 10, -2, moss]])
        card(blob(x, y, a, b), z, c, p => p.oval(x - a * .3, y - b * .3, a * .4, b * .3, '#8fb68a'));
      card(rectPts(46, 88, 8, 4), 2, gold);
      for (const x of [12, 88]) box(x - 2, 74, 4, 26, 3, 8, red);
      card([6, 74, 50, 70, 94, 74, 94, 78, 6, 78], 8, red);
      break;
    }
    case 'yatai': {                                // 中洲屋台：布簾、紅燈籠、河邊倒影
      card([0, 100, 0, 88, 100, 88, 100, 100], 12, navy, p => { for (const [x, c] of [[20, gold], [50, red], [80, '#7ac6d0']]) p.rect(x - 8, 92, 16, 2, c); });
      box(14, 56, 72, 32, 16, -4, '#8b5a3c', p => { p.rect(14, 56, 72, 6, ink); });
      card([12, 56, 12, 38, 88, 38, 88, 56], 2, '#f4efe4', p => { for (let i = 0; i < 6; i++) p.line([12 + i * 15, 38, 12 + i * 15, 56], '#b3a999', 1.2); p.rect(30, 42, 40, 8, red); });
      card(rectPts(8, 30, 84, 8), -2, '#4a3a2e');
      for (let i = 0; i < 4; i++) lantern(18 + i * 21, 26, 0);
      card([30, 74, 32, 66, 46, 66, 48, 74], 6, milk, p => { p.rect(32, 66, 14, 3, '#e5b25a'); });
      card([54, 74, 56, 66, 70, 66, 72, 74], 6, milk, p => { p.rect(56, 66, 14, 3, '#e5b25a'); });
      break;
    }
    case 'tosuL': {                                // 道の市場：帳篷下的柑、菜、米袋
      card([4, 46, 50, 26, 96, 46], -6, '#2f6f5e', p => { for (let i = 0; i < 6; i++) p.poly([10 + i * 15, 46, 17 + i * 15, 40, 24 + i * 15, 46], milk); });
      for (const x of [8, 92]) card([x - 2, 100, x - 2, 46, x + 2, 46, x + 2, 100], -6, wood);
      box(10, 72, 80, 28, 14, 0, '#b98458', p => { for (let i = 0; i < 3; i++) p.rect(14 + i * 26, 76, 22, 20, '#9b6a45'); });
      card([12, 74, 16, 64, 26, 60, 36, 64, 38, 74], 4, '#f08a3a', p => { for (const [x, y] of [[20, 68], [28, 66], [32, 70]]) p.oval(x, y, 3, 3, gold); });
      card([40, 74, 44, 62, 54, 58, 62, 62, 64, 74], 4, '#79a85b', p => p.oval(52, 66, 5, 4, '#a9c28f'));
      card([68, 74, 68, 56, 86, 56, 86, 74], 4, white, p => { p.rect(70, 62, 14, 6, red); });
      break;
    }
    case 'inasa': {                                // 稻佐山：夜景燈海＋纜車＋電視塔
      card([0, 100, 10, 64, 30, 40, 48, 26, 62, 30, 80, 48, 100, 70, 100, 100], -12, '#26445a', p => {
        for (let i = 0; i < 40; i++) p.oval(6 + (i * 37) % 90, 72 + (i * 13) % 26, .9, .9, i % 3 ? gold : white);
      });
      for (const x of [44, 56]) card([x - 2, 30, x, 6, x + 2, 30], -10, red, p => p.rect(x - 1, 14, 2, 3, white));
      card([4, 20, 96, 56, 96, 57.5, 4, 21.5], -4, ink);
      box(66, 46, 14, 10, 8, -2, red, p => p.rect(68, 48, 10, 4, '#ffe7a0'));
      break;
    }
    case 'yufuin': {                               // 由布院溫泉旅館：茅草屋頂、湯煙、由布岳
      yufuDake(-24);
      box(14, 62, 72, 38, 18, -6, '#8b6a4a', p => { windows(p, 20, 68, 4, 1, 16, 0, 12, 12, '#f2d49a'); p.rect(42, 84, 16, 16, dark); });
      card([6, 64, 20, 40, 34, 30, 66, 30, 80, 40, 94, 64], -2, '#b5935a', p => { for (let i = 0; i < 8; i++) p.line([12 + i * 10, 62, 22 + i * 8, 34], '#8f6f3e', 1.6); });
      card(blob(76, 92, 20, 7), 8, stone, p => { p.oval(76, 91, 16, 5, sea); p.oval(72, 90, 6, 2, '#a9dde0'); });
      break;
    }
    case 'ngsH': {                                 // 長崎酒店：斜坡房屋、港口大船
      card([0, 100, 0, 50, 30, 36, 60, 30, 100, 44, 100, 100], -18, '#6a9077', p => {
        for (let i = 0; i < 12; i++) p.rect(6 + (i * 29) % 86, 44 + (i * 7) % 30, 7, 5, i % 2 ? white : '#e9c9a0');
      });
      box(30, 30, 30, 70, 14, -6, white, p => { windows(p, 34, 36, 3, 6, 8, 10, 5, 6); p.rect(38, 88, 14, 12, navy); });
      card([56, 100, 58, 90, 98, 90, 96, 100], 10, '#3b6f8a', p => p.line([58, 94, 96, 94], milk, 1.4));
      card([62, 90, 62, 76, 90, 76, 92, 90], 12, white, p => { windows(p, 66, 80, 4, 1, 6, 0, 3, 3, blue); p.rect(80, 70, 4, 6, red); });
      break;
    }
    case 'takeo': {                                // 武雄溫泉樓門：朱漆龍宮門
      box(16, 60, 68, 40, 16, -4, white, p => { p.path('M40 100v-18a10 10 0 0 1 20 0v18Z', dark); p.rect(16, 60, 68, 4, red); for (const x of [18, 78]) p.rect(x, 64, 4, 36, red); });
      roof(8, 46, 84, 16, 28, 0, '#3e5560');
      box(30, 28, 40, 18, 12, -6, red, p => { windows(p, 34, 32, 4, 1, 9, 0, 5, 8, white); });
      roof(20, 10, 60, 20, 24, -4, '#3e5560');
      card(blob(50, 72, 3, 3), 4, gold);
      card(blob(80, 92, 12, 5), 10, sea, p => p.oval(80, 91, 8, 3, '#a9dde0'));
      break;
    }
    case 'abomb': {                                // 原爆資料館／和平公園：和平祈念像＋紙鶴
      box(30, 78, 40, 22, 16, -4, stone, p => p.rect(34, 84, 32, 4, '#c3bdb2'));
      card([28, 78, 30, 66, 40, 62, 42, 46, 38, 40, 36, 6, 44, 6, 46, 36, 58, 36, 62, 40, 94, 40, 94, 48, 62, 49, 60, 60, 70, 66, 72, 78], -2, '#5f8f86', p => {
        p.rect(44, 40, 14, 20, '#77a39a'); p.rect(32, 70, 38, 3, '#4c776f'); p.rect(38, 10, 3, 26, '#77a39a');
      });
      card(blob(52, 28, 6, 7), -1, '#5f8f86', p => p.oval(50, 26, 3, 3, '#77a39a'));
      for (const [x, y, c] of [[12, 86, red], [24, 94, gold], [80, 88, sea], [92, 96, '#d86fa0']])
        card([x - 10, y, x - 2, y - 4, x, y - 12, x + 2, y - 4, x + 10, y, x, y + 3], 10, c);
      break;
    }
    case 'takeya': {                               // 竹屋：大正木造老屋、布簾、鰻重
      box(10, 40, 80, 60, 16, -10, '#5b4332', p => {
        for (let x = 14; x < 88; x += 4) p.line([x, 46, x, 72], '#8a6a4f', 1.2);
        p.rect(30, 76, 40, 18, navy); for (const x of [40, 50, 60]) p.line([x, 76, x, 94], milk, 1.2);
      });
      roof(4, 24, 92, 18, 30, -6, '#3e3a38');
      card(rectPts(32, 24, 36, 8), -4, '#e9d9b4', p => { for (let i = 0; i < 3; i++) p.rect(38 + i * 9, 26, 6, 4, ink); });
      card([60, 100, 60, 84, 92, 84, 92, 100], 12, '#2a1f1f', p => { p.rect(62, 86, 28, 4, red); p.rect(63, 90, 26, 8, '#9a5a2a'); p.line([64, 93, 88, 93], '#c98a3a', 1.4); });
      break;
    }
    case 'hirao': {                                // 天麩羅ひらお：即炸天婦羅＋醃魷魚
      card([4, 100, 4, 60, 96, 60, 96, 100], -10, '#4a3a2e', p => { p.rect(8, 64, 84, 12, '#e8dcc4'); for (let i = 0; i < 4; i++) p.rect(14 + i * 20, 67, 12, 6, navy); });
      card(blob(30, 86, 16, 8), 4, '#2a1f1f', p => p.oval(30, 85, 13, 6, '#efe7d6'));
      for (const [x, r] of [[24, -1], [34, 1]]) card([x - 10, 86 + r, x - 4, 78, x + 6, 74, x + 10, 76, x + 2, 84, x - 6, 90], 6, '#e3a548', p => { p.poly([x + 6, 74, x + 10, 76, x + 9, 72], red); });
      card(blob(68, 88, 10, 7), 4, milk, p => p.oval(68, 86, 7, 4, '#f6f2e6'));
      card(blob(86, 90, 6, 5), 6, blue, p => p.oval(86, 89, 4, 2.5, '#c6735b'));
      break;
    }
    default: return false;
  }
  return true;
}
