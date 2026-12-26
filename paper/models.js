import {extra} from './extra.js';
import {placeModel} from './places.js';

export const types = Object.freeze({
  gion:'car', hakata:'station', hotel:'hotel', airport:'plane', tower:'tower',
  ezo:'shop', kushida:'torii', sumiyoshi:'torii', hakozaki:'torii', tenjin:'shop',
  tenjinX:'christmas', hirao:'ramen', shinshin:'ramen', yatai:'stall', nishijin:'station',
  kawataro:'squid', aritaSt:'station', glover:'church', chinatown:'gate', megane:'bridge',
  yufuinSt:'station', yunotsubo:'shop', kinrin:'lake', yakuin:'shop', riverain:'shop',
  canal:'shop', ohori:'lake', karatsuH:'inn', kagami:'peak', yobuko:'stall',
  nanatsu:'cliff', castle:'castle', hado:'light', tashima:'torii', manbo:'squid',
  kburger:'burger', arita:'kiln', takeo:'gate', takeoS:'torii', yoshino:'museum',
  takezaki:'oyster', tosuPO:'shop', tosuL:'stall', yufuin:'inn', abomb:'museum',
  inasa:'peak', ngsH:'hotel'
});

export function landmark(key,kit) {
  const {C,card,box,roof}=kit;
  const {red,navy,blue,sea,pine,ink,gold,milk,sand}=C;
  if(placeModel(key,kit)) return;
  const type=Object.hasOwn(types,key)?types[key]:'pin';
  function windowRow(p,x,y,n,gap,w,h,dark=navy) {
    for(let i=0;i<n;i++){
      const u=x+i*gap;
      p.rect(u,y,w,h,dark,1);
      p.rect(u+1,y+1,w-2,h*.57,i%3===2?gold:'#acd9d2');
      p.line([u-1,y+h,u+w+1,y+h],milk,1.6);
    }
  }
  if(type==='pin'){
    card([44,99,14,48,13,30,20,15,35,6,52,3,69,7,84,20,88,39,83,53,56,99],0,red,p=>{
      p.oval(50,39,23,23,milk);p.oval(50,39,14,14,blue);p.oval(46,33,5,4,sea);
    });
  }else if(type==='hotel'){
    box(7,43,84,57,34,12,'#c46040',p=>{
      windowRow(p,12,49,6,13,10,14);
      p.rect(9,67,80,6,milk);windowRow(p,11,77,6,13,10,16);
    });
    box(21,14,56,86,33,15,milk,p=>{
      for(let i=0;i<3;i++)windowRow(p,27,22+17*i,4,12,8,12);
      p.rect(23,71,52,29,navy);
      p.rect(33,78,32,22,gold);p.rect(38,80,22,20,blue);p.rect(48,80,2,20,milk);
    });
    box(18,12,62,6,39,18,blue);
    box(29,70,41,8,16,29,red,p=>p.rect(30,72,39,3,gold));
    card([38,24,38,1,61,1,61,24],21,red,p=>{
      p.rect(43,5,4,15,milk);p.rect(53,5,4,15,milk);p.rect(44,10,12,4,milk);
    });
  }else if(type==='plane'){
    card([5,100,5,87,28,83,36,88,61,87,78,78,96,86,96,100],-11,blue,p=>{
      for(let i=0;i<4;i++)p.rect(10+i*25,91,12,3,milk);
    });
    card([4,72,15,58,8,36,17,33,31,47,48,39,29,12,40,9,68,30,83,24,94,25,
      99,31,96,38,84,45,69,51,48,86,35,88,43,60,17,71],0,milk,p=>{
      p.poly([8,36,17,33,30,46,19,51],red);
      p.poly([3,68,84,37,96,36,90,44,17,74],blue);
      p.poly([43,56,70,48,46,86,35,88],sand);
      p.poly([36,83,51,79,47,86,35,88],red);
      p.poly([32,16,29,12,40,9,46,14],red);
      for(let i=0;i<7;i++)p.oval(36+i*6,49-i*2.35,1.8,2.5,navy);
      p.poly([83,29,94,26,98,31,87,34],navy);
    });
    card([38,98,38,67,47,67,47,98],-4,navy);
  }else if(['station','tower','shop','christmas','ramen','kiln','church','gate','bridge','lake','museum','oyster'].includes(type)){
    extra(type,kit);
  }else coastal(type,key,kit);
}
// 唐津、呼子一帶及取車點的立件：同樣用 100 × 100 裁紙格，y 向下、底邊為摺痕。
function coastal(type,key,kit){
  const {C,card,box,roof}=kit;
  const {red,navy,blue,sea,pine,ink,gold,milk,sand}=C;
  const rock='#8a7a6a', moss='#6f9a6e', stone='#b9ab95', white='#fff8e6';
  if(type==='car'){
    card([4,100,4,92,62,92,62,100],-14,navy,p=>{ for(let i=0;i<4;i++) p.rect(8+i*14,95,9,2,milk); });
    box(8,58,84,30,34,10,red,p=>{
      p.rect(12,62,76,6,'#e66b4f'); p.rect(14,72,72,3,milk);
      p.oval(16,64,3,2,gold); p.oval(84,64,3,2,gold);
    });
    box(24,36,52,24,28,4,'#d75a42',p=>{ p.rect(28,40,20,15,'#bfe3e0',2); p.rect(52,40,20,15,'#bfe3e0',2); p.line([50,38,50,58],ink,2); });
    for(const x of [24,76]) card([x-12,100,x-14,90,x-10,81,x,78,x+10,81,x+14,90,x+12,100],14,ink,p=>{ p.oval(x,90,7,7,stone); p.oval(x,90,3,3,ink); });
    card([66,30,66,6,98,6,98,30],-20,milk,p=>{ p.rect(70,10,24,16,red,2); p.rect(73,13,18,4,milk); p.rect(73,20,12,3,gold); });
    card([80,100,80,30,84,30,84,100],-21,navy);
  }else if(type==='torii'){
    for(const x of [22,70]) box(x,24,9,76,8,4,red,p=>{ p.rect(x,90,9,10,ink); p.rect(x+1,26,3,60,'#e0674c'); });
    box(10,30,80,7,7,6,red,p=>p.rect(12,31,76,2,'#e46a4f'));
    card([2,22,6,12,20,15,50,14,80,15,94,12,98,22,90,21,50,21,10,21],10,ink,p=>{ p.rect(10,16,80,3,'#6b4038'); });
    card([44,30,44,21,56,21,56,30],9,ink,p=>p.rect(46,23,8,5,gold));
    card([20,42,80,42,78,46,22,46],12,milk,p=>{ for(const x of [30,42,58,70]) p.poly([x,46,x+3,46,x+2,54,x+1,54],milk); });
    for(const [x,z] of [[8,-6],[90,-8]]) card([x-7,100,x-6,80,x,64,x+6,80,x+7,100],z,pine,p=>{ p.poly([x-4,90,x,74,x+4,90],moss); });
  }else if(type==='stall'){
    box(8,62,84,38,26,6,'#9b6a45',p=>{ for(let i=0;i<5;i++) p.rect(12+i*16,66,13,30,'#b98458'); p.rect(8,62,84,5,ink); });
    for(let i=0;i<6;i++){
      const x=14+i*13;
      card([x-6,64,x-5,57,x,54,x+5,57,x+6,64],12,i%2?milk:'#e9b98c',p=>{ p.oval(x,59,3,2,i%2?'#c2a17d':milk); });
    }
    card([2,40,10,20,90,20,98,40],10,red,p=>{
      for(let i=0;i<8;i++) p.poly([10+i*10,20,15+i*10,20,13+i*10,40,7+i*10,40],milk);
      for(let i=0;i<9;i++) p.oval(6+i*11,40,5.5,3.5,i%2?red:milk);
    });
    for(const x of [10,88]) card([x-2,100,x-2,40,x+2,40,x+2,100],8,ink);
    card([30,52,30,44,70,44,70,52],11,navy,p=>{ for(let i=0;i<5;i++) p.poly([34+i*8,50,37+i*8,46,40+i*8,50],sea); });
  }else if(type==='squid'){
    card([4,100,8,90,50,86,92,90,96,100],-4,navy,p=>{ p.oval(50,94,38,3,blue); p.line([10,97,90,97],milk,1.5); });
    card([38,88,30,72,34,40,42,22,50,6,58,22,66,40,70,72,62,88],6,'#f3ead6',p=>{
      p.poly([50,10,58,24,42,24],'#e9d9bd'); p.oval(44,62,4,5,ink); p.oval(56,62,4,5,ink);
      p.oval(44,61,1.5,2,milk); p.oval(56,61,1.5,2,milk);
      for(let i=0;i<5;i++) p.line([40+i*5,30,38+i*6,52],'#d8c7a6',1.5);
    });
    for(let i=0;i<6;i++){ const x=34+i*6.5; card([x-2,86,x+2,86,x+4+(i%2?3:-3),99,x+(i%2?2:-2),99],8,'#efe1c4',p=>p.oval(x+1,95,1.5,1.5,'#d39a7c')); }
    card([72,70,72,50,96,50,96,70],-10,red,p=>{ p.rect(76,54,16,12,milk); p.poly([80,64,84,56,88,64],red); });
    card([4,82,6,72,20,70,26,78,22,86],10,'#cfe6c4',p=>p.line([8,78,22,77],'#8fb68a',2));
  }else if(type==='inn'){
    box(10,56,80,44,30,4,white,p=>{
      for(let i=0;i<4;i++) p.rect(15+i*19,62,13,14,'#7a5a43',1);
      for(let i=0;i<4;i++) p.rect(17+i*19,64,9,10,'#f2d49a');
      p.rect(38,82,24,18,'#5b3b2f'); p.rect(40,82,20,9,navy); p.line([50,82,50,91],milk,1.5);
    });
    roof(2,32,96,26,40,10,'#355a5f');
    card([60,30,58,20,62,10,58,2,64,6,66,16,62,24,64,30],-14,'#f4f1e8',p=>{});
    card([70,30,68,20,72,10,68,2,74,6,76,16,72,24,74,30],-16,'#f4f1e8',p=>{});
    for(const x of [6,94]) card([x-6,100,x-5,82,x,70,x+5,82,x+6,100],14,pine,p=>p.poly([x-3,92,x,78,x+3,92],moss));
    card([40,100,40,92,60,92,60,100],16,stone,p=>{ p.rect(42,94,16,2,milk); });
  }else if(type==='peak'){
    card([0,100,10,70,28,52,46,30,58,24,70,34,84,56,100,100],-10,'#6a9077',p=>{
      p.poly([46,30,58,24,64,30,54,40],'#86a98a'); for(let i=0;i<6;i++) p.poly([14+i*13,96,19+i*13,78,24+i*13,96],'#517a63');
    });
    card([0,100,14,82,34,74,56,80,76,74,92,84,100,100],4,'#4e7a63',p=>{ for(let i=0;i<9;i++) p.poly([4+i*11,100,8+i*11,88,12+i*11,100],moss); });
    box(46,14,22,12,14,-4,milk,p=>{ p.rect(48,16,18,5,'#bfe3e0'); });
    card([42,14,57,4,72,14],-3,red,p=>p.rect(50,8,14,3,gold));
    card([2,24,2,14,24,14,24,24],-12,'#e9f0e6',p=>{ p.oval(13,19,8,3,'#ffffff'); });
    card([76,20,78,12,96,12,98,20],-12,'#e9f0e6',p=>{ p.oval(87,16,8,3,'#ffffff'); });
  }else if(type==='cliff'){
    card([0,100,2,60,8,36,20,20,40,12,62,14,80,24,92,40,98,62,100,100],-6,rock,p=>{
      for(const [x,y] of [[22,78],[46,74],[72,80]]) { p.oval(x,y+6,11,16,ink); p.oval(x,y+8,8,12,'#2c3f4a'); }
      for(let i=0;i<7;i++) p.line([6+i*14,22+i%3*4,4+i*14,98],'#6c5d50',2.5);
      p.poly([20,20,40,12,62,14,80,24,60,22,40,18],moss);
    });
    card([0,100,4,88,16,84,30,90,46,84,62,90,78,84,92,88,100,100],10,sea,p=>{ for(let i=0;i<7;i++) p.oval(8+i*14,92,6,2.5,milk); });
    for(const x of [18,58,84]) card([x-8,24,x-6,14,x,6,x+6,14,x+8,24],-8,pine,p=>p.poly([x-4,20,x,10,x+4,20],moss));
  }else if(type==='castle'){
    card([2,100,10,66,90,66,98,100],8,stone,p=>{ for(let r=0;r<4;r++) for(let i=0;i<8;i++) p.rect(8+i*11+(r%2)*5,70+r*8,9,6,'#a39780',1); });
    box(18,50,64,18,30,2,white,p=>{ for(let i=0;i<4;i++) p.rect(24+i*14,55,6,8,ink); });
    roof(12,40,76,12,36,6,'#2d4a55');
    box(28,30,44,12,24,0,white,p=>{ for(let i=0;i<3;i++) p.rect(33+i*13,33,6,6,ink); });
    roof(22,20,56,12,28,4,'#2d4a55');
    box(36,10,28,12,18,-2,white,p=>{ p.rect(44,13,12,6,ink); });
    roof(31,0,38,12,22,2,'#2d4a55');
    card([30,8,32,2,36,6],6,gold); card([64,6,68,2,70,8],6,gold);
  }else if(type==='light'){
    card([0,100,4,84,20,78,40,82,64,76,86,80,100,100],10,rock,p=>{ p.poly([10,92,26,82,40,90],moss); p.poly([60,90,78,80,92,94],'#6d6158'); });
    card([34,82,38,30,62,30,66,82],2,white,p=>{
      p.rect(37,48,26,5,red); p.rect(36,66,28,5,red);
      p.rect(46,58,8,10,navy,3); p.rect(47,36,6,8,sea,2);
    });
    box(36,20,28,10,14,4,navy,p=>{ p.rect(40,22,20,6,'#ffe7a0'); });
    card([34,20,50,6,66,20],2,red,p=>p.oval(50,8,3,3,gold));
    card([60,30,96,22,96,38],-6,'#fff4bf',p=>{});
    card([4,40,8,30,22,26,30,34,26,42],-10,milk,p=>{ p.line([8,36,26,34],sea,1.5); });
  }else if(type==='burger'){
    card([6,100,10,94,90,94,94,100],-2,'#e8e2d2',p=>{ p.line([12,97,88,97],ink,1); });
    card([12,94,10,86,90,86,88,94],2,'#d08a3e',p=>{ p.rect(12,88,76,3,'#e9a75a'); });
    card([8,86,14,80,26,84,36,78,50,84,62,78,76,84,88,80,92,86],4,'#79a85b',p=>{});
    card([12,82,12,72,88,72,88,82],5,'#6a3a26',p=>{ for(let i=0;i<8;i++) p.line([16+i*9,74,20+i*9,80],'#8a5236',2); });
    card([10,74,14,70,86,70,90,74,80,76,20,76],6,'#f3c64b',p=>{});
    card([8,72,10,56,22,42,40,34,60,34,78,42,90,56,92,72],8,'#dc9a45',p=>{
      p.poly([22,46,40,38,52,38,34,48],'#efb769');
      for(const [x,y] of [[30,50],[44,44],[58,46],[70,54],[50,56],[38,60],[62,62]]) p.oval(x,y,2.6,1.4,'#fff1cf');
    });
    card([66,52,62,20,80,20,76,52],-8,'#e7d3b4',p=>{ p.rect(66,24,10,22,red); p.rect(68,28,6,4,milk); });
  }else landmark('other',kit);
}
