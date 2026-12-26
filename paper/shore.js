import * as T from '../vendor/three.module.js';
import {C,canvas,random} from './stock.js';

const pitch=46*Math.PI/180, distance=170/Math.tan(14*Math.PI/180);
// 將版面上的設計座標還原成紙頁上的位置，補償遠處的透視縮短。
export function ground(x,y) {
  const z=(y-170)/(Math.sin(pitch)+(y-170)*Math.cos(pitch)/distance);
  const k=1-z*Math.cos(pitch)/distance;
  return [(x-200)*k,z,k];
}
export function layout(n) {
  const patterns={
    1:[[200,219,159]],
    2:[[99,233,129],[291,162,128]],
    3:[[73,246,124],[201,153,122],[326,237,117]],
    4:[[91,245,112],[253,275,108],[326,141,100],[153,126,101]],
    5:[[64,240,100],[187,272,104],[326,234,97],[280,111,100],[127,125,94]],
    6:[[60,250,89],[195,268,100],[334,242,92],[322,123,90],[202,142,88],[93,125,82]],
    10:[[47,265,72],[143,255,75],[242,282,72],[348,249,71],[294,173,75],
        [185,184,77],[74,169,73],[144,96,66],[238,91,80],[337,92,72]]
  };
  return patterns[n]||patterns[10].slice(0,n);
}

function spline(points){
  const path=new Path2D();
  const p=points.map(([x,y])=>ground(x,y));
  path.moveTo(p[0][0],p[0][1]);
  for(let i=0;i<p.length-1;i++) {
    const a=p[i-1]||p[i], b=p[i], c=p[i+1], d=p[i+2]||c;
    path.bezierCurveTo(b[0]+(c[0]-a[0])*.18,b[1]+(c[1]-a[1])*.18,
      c[0]-(d[0]-b[0])*.18,c[1]-(d[1]-b[1])*.18,c[0],c[1]);
  }
  return path;
}
export function coastline(spots) {
  const ctx=canvas(1792),rnd=random(12989);
  ctx.translate(896,896);ctx.scale(1792/920,1792/920);
  ctx.lineJoin=ctx.lineCap='round';
  const stroke=(path,c,w,dash=[])=>{
    ctx.setLineDash(dash); ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(path);
  };
  ctx.fillStyle='#70b2bc'; ctx.fillRect(-460,-460,920,920);
  // 青海波和碎銀色的反光印在海面。
  for(let y=-460;y<470;y+=11) for(let x=-490;x<470;x+=33) {
    const arc=new Path2D();
    const dx=x+(y%22===-10?16:0);
    for(let r=6;r<17;r+=4) {
      arc.moveTo(dx-r,y);arc.arc(dx,y,r,Math.PI,Math.PI*2);
    }
    stroke(arc,'#e3f6e548',1.05);
  }
  const close=spots.length<4;
  const coast=spline([[-160,330],[-55,278],[11,217],[27,150],[93,90],[109,37],[208,30],
      [290,-1],[407,46],[390,115],[432,185],[416,273],[350,298],
      [close?244:275,close?268:344],[136,321],[35,345],[-160,330]]);
  coast.closePath();
  stroke(coast,'#4796a5',80);stroke(coast,'#8ec8c4',62);
  stroke(coast,'#c8e6d3',33);stroke(coast,'#fffae2',23);
  stroke(coast,'#d7b787',16);stroke(coast,'#ffedbe',13);
  ctx.fillStyle=C.sand;ctx.fill(coast);
  ctx.save();ctx.clip(coast);
  for(let j=0;j<110;j++){
    const x=rnd()*540-270,y=rnd()*600-300,r=rnd()*50+22;
    const dye=ctx.createRadialGradient(x,y,0,x,y,r);
    dye.addColorStop(0,j%2?'#b9bb7966':'#fff5de91');dye.addColorStop(1,'#f1dfaa00');
    ctx.fillStyle=dye;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  for(let j=0;j<600;j++) {
    const x=rnd()*530-265,y=rnd()*600-300;
    ctx.fillStyle=j%2?'#b28e5842':'#fff9d8bd';
    ctx.beginPath();ctx.ellipse(x,y,rnd()*2.3+.65,1.1,rnd()-.5,0,Math.PI*2);ctx.fill();
    if(j%7===0){
      const b=new Path2D('M0 1L-3 -4M1 1L2 -5M3 1L6 -2');
      ctx.save();ctx.translate(x,y); stroke(b,'#929b598c',1.35);ctx.restore();
    }
  }
  let route;
  if(spots.length===10){
    route=[[-51,306],[43,283],[140,274],[238,301],[337,275],[368,226],
      [305,194],[179,205],[69,187],[52,139],[137,112],[230,106],[339,109],[417,63]];
  } else if(spots.length===3){
    route=[[-20,319],[72,273],[112,245],[155,188],[211,177],[261,212],[318,260],[411,253]];
  } else if(spots.length<3){
    route=[[-10,310],[85,268],[172,261],[260,201],[338,183],[384,77]];
  } else {
    route=[[-25,314],...spots.map(([x,y])=>[x,y+23])];
    const [x,y]=route.at(-1);
    route.push([x-52,y-37],[x+16,28]);
  }
  const road=spline(route);
  const w=spots.length>6?15:20;
  ctx.save();ctx.translate(1,2);stroke(road,'#ad815884',w+7);ctx.restore();
  stroke(road,'#fff8dc',w+6); stroke(road,'#b66e48',w+1);
  stroke(road,'#dc9464',w-1); stroke(road,'#fff6d9',2.2,[6,7]);
  ctx.restore();
  for(const [x,y,s] of spots){
    const [u,v,k]=ground(x,y);
    ctx.save();ctx.translate(u,v);ctx.scale(s*k/100,s*k/260);
    const shade=ctx.createRadialGradient(1,0,0,1,0,55);
    shade.addColorStop(0,'#3d5e59a8');shade.addColorStop(.42,'#536c5765');shade.addColorStop(1,'#73693900');
    ctx.fillStyle=shade;ctx.fillRect(-55,-55,112,110);ctx.restore();
  }
  // 纖維附於紙面，拖曳鏡頭時隨紙頁一起移動。
  const page=ctx.getImageData(0,0,1792,1792), data=page.data;
  for(let i=0;i<data.length;i+=4){
    const change=(rnd()+rnd()-1)*17;
    data[i]+=change; data[i+1]+=change; data[i+2]+=change;
  }
  ctx.putImageData(page,0,0);
  const texture=new T.CanvasTexture(ctx.canvas);
  texture.anisotropy=2; texture.wrapS=texture.wrapT=T.MirroredRepeatWrapping;
  return texture;
}
