// 地點模型共用 100 × 100 的裁紙格。立繪各有插槽，深度正向為近景。
export function extra(type, kit) {
  const {card, box, roof, C} = kit;
  const {ink, navy, blue, sea, pine, red, gold, milk, sand} = C;
  const jade = '#89a973', sky = '#bee2db', brick = '#aa5032', tile = '#317171';
  const band = (x, y, w, h) => [x,y, x+w,y, x+w,y+h, x,y+h];
  const oval = (x, y, a, b) => {
    const pts = [];
    for (let i = 0; i < 20; i++) {
      const t = i * Math.PI / 10;
      pts.push(x + Math.cos(t) * a, y + Math.sin(t) * b);
    }
    return pts;
  };
  const clock = (p, x, y, r) => {
    p.oval(x,y,r,r,navy);
    p.oval(x,y,r-2,r-2,milk);
    p.line([x,y-r*.58, x,y, x+r*.45,y+r*.2],ink,2.6);
  };
  const arch = (p, x, y, w, h, color) => {
    p.path(`M${x} ${y+h}v${w/2-h}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}Z`,color);
  };

  if (type === 'station') {
    // 高架月台鐘從列車後露出，車前的聯結器置於兩道鋼軌之間。
    box(6,92,88,8,32,16,navy,p => {
      for (const x of [13,32,51,70]) p.rect(x,94,12,4,sand);
    });
    box(76,24,6,68,5,-9,pine);
    card(oval(79,20,17,17),-5,gold,p => clock(p,79,20,14));
    box(28,23,34,7,12,4,navy,p => p.rect(34,25,22,3,sea));
    box(10,29,66,63,20,11,milk,p => {
      p.rect(13,32,60,32,navy,6);
      p.rect(36,34,16,5,gold,1);
      for (const x of [17,45]) {
        p.rect(x,42,25,17,blue,3);
        p.poly([x+2,44, x+10,44, x+3,55],sky);
      }
      p.rect(10,65,66,10,red);
      p.rect(10,77,66,3,gold);
      for (const x of [22,64]) {
        p.oval(x,70,6,6,ink);
        p.oval(x,70,4,4,milk);
      }
      p.rect(13,83,60,9,blue,2);
    });
    box(35,83,16,8,5,16,ink,p => p.rect(39,85,8,3,sand));
  } else if (type === 'tower') {
    // 福岡塔的菱鏡幕牆、兩層觀景台及天線。
    box(48,1,5,22,5,-3,red,p => p.rect(48,6,5,5,milk));
    box(32,18,36,75,19,7,blue,p => {
      p.poly([34,20, 47,20, 47,92, 34,92],sea);
      for (let y = 21; y < 90; y += 15) {
        p.line([33,y, 50,y+15, 67,y],sky,2.2);
        p.line([33,y+15, 50,y, 67,y+15],navy,2.2);
      }
      p.rect(48,19,4,72,milk);
      p.rect(62,19,4,73,sky);
    });
    for (const y of [26,44]) {
      box(26,y,48,9,25,10,navy,p => {
        p.rect(27,y,46,3,milk);
        for (let x = 30; x <= 65; x += 7) p.rect(x,y+4,4,3,gold);
      });
    }
    box(11,86,78,14,32,17,milk,p => {
      p.rect(14,88,72,4,gold);
      for (const x of [18,32,46,60,74]) p.rect(x,93,8,7,navy);
    });
  } else if (type === 'shop') {
    box(11,33,78,67,30,10,'#db895c',p => {
      for (const x of [16,34,52,70]) {
        p.rect(x,39,14,18,milk,2);
        p.rect(x+2,41,10,13,blue);
        p.poly([x+2,41, x+9,41, x+2,51],sky);
      }
      p.rect(14,69,72,31,navy);
      for (const x of [17,62]) {
        p.rect(x,73,21,21,sea);
        p.line([x+3,86, x+12,76],sky,3);
      }
      p.rect(41,72,18,28,gold);
      p.rect(49,72,3,28,ink);
    });
    box(6,58,88,10,12,21,red,p => {
      for (let x = 14; x < 94; x += 16) p.rect(x,58,8,10,milk);
    });
    // 從屋頂插入購物袋標誌。
    card([31,15, 39,15, 41,8, 46,4, 55,4, 60,8, 62,15, 69,15, 72,39, 28,39],12,red,p => {
      p.line([42,18, 44,10, 49,7, 54,7, 58,11, 59,18],milk,4);
      p.poly([50,18, 54,24, 61,26, 55,30, 56,37, 50,33, 43,37, 45,30, 39,26, 46,24],gold);
    });
  } else if (type === 'christmas') {
    box(38,68,24,32,16,6,brick,p => p.rect(40,89,20,6,gold));
    const tiers = [[50,7, 77,43, 65,43, 88,66, 77,66, 95,87, 7,87, 24,66, 12,66, 35,42, 24,42],
      [50,15, 74,47, 63,47, 85,70, 16,70, 37,47, 27,47], [50,15, 70,45, 30,45]];
    tiers.forEach((pts,i) => card(pts,8+i*5,[pine,'#538962',jade][i],p => {
      const y = [70,50,29][i], w = [29,18,10][i];
      p.path(`M${50-w} ${y}q${w} 13 ${2*w} 0v4q-${w} 14 -${2*w} 0Z`,gold);
      for (const k of [-1,0,1]) p.oval(50+k*w,y+(k ? 3 : 9),4,4,(k+i)%2 ? red : milk);
    }));
    card([50,1, 54,9, 64,11, 57,18, 59,28, 50,22, 41,28, 43,18, 36,11, 46,9],21,gold,
      p => p.poly([50,5, 50,17, 39,12, 47,12],milk));
    for (const [x,y,w,c] of [[13,81,23,red],[63,76,21,blue]]) {
      box(x,y,w,100-y,13,23,c,p => {
        p.rect(x+w/2-2,y,4,100-y,gold);
        p.rect(x,y+5,w,4,sand);
      });
    }
  } else if (type === 'ramen') {
    // 筷子夾起麵束，叉燒、半熟蛋和海苔分置碗沿前後。
    card([21,19, 86,4, 89,10, 23,25, 94,18, 95,24, 21,31],-7,brick,
      p => p.line([67,12, 70,25],gold,4));
    card([26,23, 56,18, 53,39, 64,61, 24,61, 30,43],-2,gold,p => {
      for (const x of [31,39,47]) p.line([x,24, x+2,34, x-1,45, x+2,57],milk,4);
    });
    card([13,38, 32,34, 40,61, 19,62],2,pine,p => p.line([18,41, 25,56],jade,4));
    card(oval(50,60,46,16),4,red,p => {
      p.oval(50,60,42,12,gold);
      p.oval(41,53,15,11,'#d77d5a');
      p.path('M31 56Q29 43 46 46Q59 54 45 58Q35 59 40 51L45 52L44 54Q52 53 46 49Q34 46 34 56Z',sand);
      for (const [x,y] of [[19,55],[24,61],[53,61],[57,52]]) p.oval(x,y,4,3,pine);
    });
    card(oval(70,48,13,16),7,milk,p => p.oval(71,49,8,9,gold));
    card([4,59, 22,65, 45,67, 70,66, 96,59, 89,78, 78,89, 67,94, 67,100, 33,100, 33,94, 21,89, 10,76],13,red,p => {
      p.path('M4 59Q50 74 96 59L94 66Q50 82 6 66Z',milk);
      for (let x = 19; x <= 79; x += 15) p.poly([x,74, x+5,80, x,86, x-5,80],gold);
      p.rect(25,90,50,5,navy);
    });
  }

  if (type === 'kiln') {
    // 有田登窯的磚煙囪與染付花瓶。
    box(16,13,19,87,17,-4,brick,p => {
      for (let y = 18; y < 57; y += 10) p.rect(16,y,19,2,'#ecac79');
    });
    box(13,9,25,8,21,-1,ink,p => p.rect(14,10,23,3,gold));
    box(9,59,64,41,21,9,'#c46c47',p => {
      for (let y = 63; y < 99; y += 11) {
        p.rect(9,y,64,2,'#e4a775');
        for (let x = y%2 ? 12 : 20; x < 70; x += 17) p.rect(x,y,2,11,brick);
      }
      arch(p,16,67,36,33,ink);
      p.path('M23 98Q17 85 30 82L28 91Q42 82 37 74Q54 91 43 98Z',red);
      p.path('M28 98Q24 94 34 89L34 94L41 88L40 98Z',gold);
    });
    roof(5,35,71,26,28,12,brick);
    card([61,20, 84,20, 80,30, 80,44, 93,58, 97,71, 93,86, 84,95, 85,100, 60,100,
      61,95, 52,87, 48,72, 51,60, 65,44, 65,30],16,milk,p => {
      for (const y of [21,39,90]) p.rect(56,y,34,5,blue);
      for (let i = 0; i < 6; i++) {
        const a = i*Math.PI/3;
        p.oval(73+12*Math.cos(a),68+12*Math.sin(a),6,6,blue);
      }
      p.oval(73,68,6,6,gold);
    });
  } else if (type === 'church') {
    // 大浦天主堂的三角山牆、十字架與兩側尖拱窗。
    box(8,59,84,41,26,5,milk,p => {
      for (const x of [13,72]) {
        arch(p,x,64,15,28,blue);
        p.rect(x+6,67,3,25,gold);
        p.rect(x,76,15,3,sky);
      }
      p.rect(8,94,84,6,brick);
    });
    roof(3,33,94,28,32,8,tile);
    box(32,39,36,61,11,16,sand,p => {
      arch(p,37,63,26,37,milk);
      arch(p,41,68,18,32,brick);
      p.rect(49,70,2,30,ink);
      p.oval(50,52,10,10,blue);
      p.oval(50,52,6,6,sea);
      p.line([50,45, 50,59],gold,3);
      p.line([43,52, 57,52],gold,3);
    });
    card([27,42, 47,18, 47,12, 41,12, 41,7, 47,7, 47,1, 53,1, 53,7,
      59,7, 59,12, 53,12, 53,18, 73,42],18,navy,p => {
      p.poly([34,42, 50,24, 66,42],milk);
      p.poly([43,41, 50,31, 57,41],tile);
    });
  } else if (type === 'gate') {
    for (const x of [16,70]) {
      box(x,39,14,61,16,7,red,p => p.rect(x+3,39,3,58,'#ed8752'));
      box(x-3,89,20,11,21,10,navy,p => p.rect(x-3,89,20,4,sand));
    }
    box(8,33,84,18,22,10,red,p => {
      p.rect(8,45,84,5,gold);
      for (const x of [15,24,76,85]) p.oval(x,39,3,3,milk);
    });
    roof(2,10,96,24,32,15,tile);
    box(35,33,30,20,4,14,gold,p => {
      p.rect(38,36,24,14,navy);
      p.poly([50,36, 58,43, 50,50, 42,43],gold);
    });
    for (const x of [12,88]) {
      card([x-3,48, x+3,48, x+3,53, x+8,58, x+8,70, x+3,75, x+3,81,
        x-3,81, x-3,75, x-8,70, x-8,58, x-3,53],15,red,p => {
        p.rect(x-4,54,8,4,gold);
        p.rect(x-4,71,8,4,gold);
        p.oval(x-2,64,2,5,'#ffb779');
      });
    }
  } else if (type === 'bridge') {
    // 兩面石拱以橋面連接，每孔透空，下方疊置兩層水紋。
    const stone = '#ae8062';
    const archRow = [3,46, 97,46, 97,100, 88,100, 88,78, 85,69, 77,64, 68,64, 60,69,
      56,78, 56,100, 44,100, 44,78, 40,69, 32,64, 23,64, 15,69, 12,78, 12,100, 3,100];
    for (const z of [-9,11]) {
      card(archRow,z,stone,p => {
        p.rect(3,48,94,5,sand);
        for (const x of [28,72]) {
          p.path(`M${x-22} 82a22 23 0 0 1 44 0h-5a17 18 0 0 0 -34 0Z`,sand);
          p.rect(x-4,56,8,10,ink);
        }
      });
      for (let x = 8; x <= 86; x += 26) box(x,28,5,17,4,z+1,stone);
      card(band(3,25,94,6),z+2,ink,p => p.rect(4,25,92,2,sand));
    }
    box(3,42,94,6,19,10,'#c79b7b');
    card([3,88, 23,84, 46,90, 64,85, 98,88, 93,100, 6,100],14,blue,
      p => p.path('M9 91Q24 85 40 94Q24 90 9 95ZM56 93Q70 84 92 93Q72 89 56 97Z',sky));
  } else if (type === 'lake') {
    // 三層湖岸，一座向水伸出的小亭。
    card([4,87, 10,55, 29,26, 37,24, 52,41, 65,29, 74,32, 95,65, 95,100, 7,100],-12,pine,p => {
      p.poly([12,59, 29,26, 37,24, 52,41, 35,33, 29,40, 26,38],sky);
      p.poly([46,65, 65,30, 74,31, 89,55, 71,42, 67,45, 63,43],jade);
    });
    card([5,80, 21,60, 37,57, 58,66, 78,52, 96,69, 94,100, 6,100],-5,jade,p => {
      for (const [x,y] of [[15,75],[25,68],[32,71],[75,64],[86,70]]) p.oval(x,y,5,6,pine);
    });
    for (const x of [46,73]) box(x,47,6,40,5,3,red);
    roof(36,27,53,22,18,7,navy);
    box(41,70,44,7,12,8,gold);
    card([2,84, 19,76, 45,79, 60,75, 91,76, 99,88, 84,100, 14,100],10,blue,p => {
      p.path('M1 84Q25 73 51 84Q78 76 96 80L100 92Q66 83 46 93Q18 85 0 95Z',sea);
      p.line([29,83, 45,84],milk,3);
      p.line([61,82, 84,81],milk,3);
    });
    card([10,94, 32,88, 58,94, 76,90, 92,93, 81,100, 17,100],17,sky,
      p => p.line([32,95, 56,97],blue,3));
  } else if (type === 'museum') {
    // 石色展館與折鶴。
    box(6,45,88,50,25,7,'#c79c77',p => {
      p.rect(9,51,82,40,navy);
      for (const x of [13,31,49,67]) {
        p.rect(x,56,13,31,blue);
        p.poly([x,56, x+10,56, x,68],sea);
      }
    });
    for (const x of [10,28,46,64,82]) box(x,47,7,47,7,14,sand);
    box(2,38,96,12,33,15,milk,p => p.rect(2,46,96,4,ink));
    box(3,93,94,7,35,20,sand,p => p.rect(6,96,88,2,ink));
    card([14,16, 40,25, 30,3, 58,22, 66,19, 73,6, 89,13, 76,14, 69,30,
      56,39, 42,39, 31,34],13,red,p => {
      p.poly([15,16, 55,31, 42,39],gold);
      p.poly([31,4, 57,23, 51,29],brick);
      p.poly([54,37, 74,10, 68,30],sand);
    });
  } else if (type === 'oyster') {
    // 竹崎的帶殼牡蠣、檸檬角與炭爐。
    box(11,75,78,25,29,12,brick,p => {
      p.rect(15,80,70,13,ink,3);
      for (const x of [21,34,47,60,73]) p.poly([x,90, x+4,81, x+10,90],gold);
      p.rect(12,95,76,4,navy);
    });
    box(6,69,88,9,35,16,navy,p => {
      for (let x = 10; x < 92; x += 8) p.rect(x,69,4,8,sky);
    });
    card([58,14, 76,16, 90,27, 95,43, 61,48],-6,gold,p => {
      p.poly([62,19, 75,22, 86,31, 90,40, 64,44],milk);
      p.poly([66,23, 75,26, 66,39],gold);
      p.poly([69,40, 80,30, 86,37],gold);
    });
    card([13,59, 7,44, 13,35, 12,25, 26,11, 39,14, 47,9, 63,16, 70,31, 69,49,
      59,62, 51,68, 21,68],1,blue,p => {
      p.path('M16 47L21 25L36 17L53 19Q69 22 61 46L42 64L24 62Z',sand);
      for (const x of [25,39,53]) p.line([x,24, 36,56],'#bc8a69',3);
    });
    card([6,50, 20,44, 37,46, 50,42, 69,44, 82,42, 95,53, 85,64,
      68,70, 33,70, 15,62],9,milk,p => {
      p.oval(50,56,32,11,'#c49964');
      p.path('M25 56Q32 43 53 51Q72 42 77 56Q71 66 49 59Q28 66 25 56Z',gold);
      p.oval(53,53,10,5,sand);
      for (const x of [29,41,62]) p.oval(x,56,4,3,pine);
    });
  }
}
