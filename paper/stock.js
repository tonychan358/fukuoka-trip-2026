import * as T from '../vendor/three.module.js';

export const C = {ink:'#503632', navy:'#24465a', blue:'#327689', sea:'#68abb6', pine:'#3d7266',
  red:'#c84532', gold:'#efa637', milk:'#fff3cf', sand:'#f4e4bb'};
export function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}
export function canvas(w, h=w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c.getContext('2d');
}
function polygon(coords, closed=true) {
  const s = new Path2D();
  for(let i=0; i<coords.length; i+=2) s.lineTo(coords[i], coords[i+1]);
  if(closed) s.closePath();
  return s;
}

// 一層油墨之下的短影和向光的上緣，集中印在同一張圖集。
function printer(ctx) {
  function layer(path,color) {
    ctx.save();
    ctx.translate(1.1,1.6); ctx.fillStyle='#62382c6b'; ctx.fill(path);
    ctx.translate(-1.9,-2.5); ctx.fillStyle='#fff5ccbf'; ctx.fill(path);
    ctx.translate(.8,.9); ctx.fillStyle=color; ctx.fill(path);
    ctx.restore();
  }
  return {
    poly:(a,c)=>layer(polygon(a),c),
    path:(d,c)=>layer(new Path2D(d),c),
    rect(x,y,w,h,c,r=0){ const q=new Path2D(); q.roundRect(x,y,w,h,r); layer(q,c) },
    oval(x,y,w,h,c){ const q=new Path2D(); q.ellipse(x,y,w,h,0,0,Math.PI*2); layer(q,c) },
    line(a,c,w=2){ ctx.strokeStyle=c; ctx.lineWidth=w; ctx.stroke(polygon(a,false)) }
  };
}
export function stock() {
  const size=2048, tile=144, columns=Math.floor(size/tile);
  const ctx=canvas(size), rnd=random(1304014);
  const texture=new T.CanvasTexture(ctx.canvas);
  texture.anisotropy=2;
  const material=new T.ShaderMaterial({
    side:T.DoubleSide, uniforms:{atlas:{value:texture}},
    vertexShader:`
      varying vec2 st;
      varying vec3 tint;
      attribute vec3 dye;
      void main(){
        st=uv;
        vec3 n=normalize(mat3(modelMatrix)*normal);
        float key=max(0., (dot(n,vec3(-.545,.766,.34))+.3)/1.3);
        float fill=max(0.,dot(n,vec3(0.,.28,.96)));
        tint=dye*(vec3(.635,.665,.72)+key*vec3(.43,.38,.29)+.17*fill);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D atlas;
      varying vec2 st;
      varying vec3 tint;
      void main(){
        vec3 ink=st.x<0.?vec3(1.):texture2D(atlas,st).rgb;
        gl_FragColor=vec4(ink*tint,1.);
      }`
  });
  let count=0;
  function print(a,color,paint) {
    if(count>=columns**2) throw Error('印紙圖集已滿');
    const col=count%columns, row=Math.floor(count++/columns);
    const x=col*tile+tile/2, y=row*tile+tile/2, res=tile/120;
    ctx.save(); ctx.translate(x,y); ctx.scale(res,res); ctx.translate(-50,-50);
    ctx.lineCap=ctx.lineJoin='round';
    ctx.fillStyle=color; ctx.fillRect(-10,-10,120,120);
    const path=polygon(a);
    ctx.save(); ctx.clip(path);
    paint?.(printer(ctx));
    const wash=ctx.createLinearGradient(5,20,100,65);
    wash.addColorStop(0,'#fff2ce20'); wash.addColorStop(.48,'#ffddaa00'); wash.addColorStop(1,'#471e2925');
    ctx.fillStyle=wash; ctx.fillRect(-10,-10,120,120);
    // 以較寬的深線及偏向右下的內版，留下左上紙邊。
    ctx.lineWidth=5; ctx.strokeStyle='#fff2bfdb'; ctx.stroke(path);
    ctx.save(); ctx.translate(-1.7,-1.9); ctx.lineWidth=3;
    ctx.strokeStyle='#593530a8'; ctx.stroke(path); ctx.restore();
    ctx.restore();
    ctx.strokeStyle='#553931'; ctx.lineWidth=2.05; ctx.stroke(path);
    for(let i=0;i<620;i++) {
      ctx.fillStyle=rnd()<.5?'#542d2a19':'#ffffe22e';
      ctx.fillRect(rnd()*108-4,rnd()*108-4,.6+rnd()*1.6,.45+rnd()*.8);
    }
    ctx.restore();
    return (u,v)=>[(x+(u-50)*res)/size,1-(y+(v-50)*res)/size];
  }
  function model(draw) {
    const positions=[],uvs=[],colors=[];
    function face(a, project, color, paint, thick=0) {
      const uv=paint===false?null:print(a,color,paint);
      const pts=[], coords=[], colorOf=c=>new T.Color(c).convertLinearToSRGB().toArray();
      for(let i=0;i<a.length;i+=2) {
        const x=a[i], y=a[i+1];
        pts.push(new T.Vector2(x,y)); coords.push(project(x,y));
      }
      const ink=uv?[1,1,1]:colorOf(color), edge=colorOf('#654538');
      const triangle=(p,q,r,dye,tex)=>{
        for(const i of [p,q,r]){
          positions.push(...coords[i]); colors.push(...dye);
          uvs.push(...(tex?tex(pts[i].x,pts[i].y):[-1,-1]));
        }
      };
      const triangles=T.ShapeUtils.triangulateShape(pts,[]);
      for(const [i,j,k] of triangles) triangle(i,k,j,ink,uv);
      if(!thick) return;
      const n=pts.length;
      for(let i=0;i<n;i++){
        const [x,y,z]=coords[i];
        coords.push([x,y,z-thick]); pts.push(pts[i]);
      }
      for(const [i,j,k] of triangles) triangle(i+n,j+n,k+n,ink,uv);
      for(let i=0;i<n;i++){
        const j=(i+1)%n;
        triangle(i,j,i+n,edge); triangle(j,j+n,i+n,edge);
      }
    }
    const flat=(z)=>(x,y)=>[x-50,100-y,z];
    const card=(a,z,c,paint)=>face(a,flat(z),c,paint,1.65);
    const quad=[0,0,100,0,100,100,0,100];
    function plane(corners,base,paint=false) {
      face(quad,(x,y)=>corners[y?x?2:3:x?1:0],base,paint);
    }
    function box(x,y,w,h,d,z,c,paint) {
      const a=x-50, b=a+w, top=100-y, bottom=top-h, back=z-d;
      const p=[a,top,z], q=[b,top,z], r=[b,bottom,z], s=[a,bottom,z];
      const u=[a,top,back], v=[b,top,back], m=[b,bottom,back], n=[a,bottom,back];
      face([x,y,x+w,y,x+w,y+h,x,y+h],flat(z),c,paint);
      plane([u,p,s,n],c); plane([q,v,m,r],c); plane([v,u,n,m],c); plane([u,v,q,p],c);
      for(let i=1;i<=3;i++) {
        const t=bottom+h*i/4, e=Math.min(1,h/18);
        for(const X of [a-.05,b+.05]) {
          plane([[X,t,back],[X,t,z],[X,t-e,z],[X,t-e,back]],'#986342');
        }
      }
    }
    function roof(x,y,w,h,d,z,c) {
      const l=x-50,r=l+w, t=100-y, b=t-h, rear=z-d;
      const a=[l,b,z], f=[r,b,z], g=[r,b,rear], u=[l,b,rear];
      const p=[l+w*.22,t,z-d*.52], q=[r-w*.22,t,z-d*.52];
      function tiles(p) {
        for(let i=9;i<100;i+=15) p.line([i,0,i,99],'#f8dfad6b',3);
        for(let i=26;i<100;i+=32) p.line([0,i,100,i],'#311e2d68',4);
        p.rect(0,86,100,8,C.milk); p.rect(0,94,100,6,C.ink);
      }
      plane([p,q,f,a],c,tiles); plane([q,p,u,g],c,tiles);
      face([0,100,50,0,100,100],(x,y)=>y?x?f:g:q,c,false);
      face([0,100,50,0,100,100],(x,y)=>y?x?u:a:p,c,false);
      plane([a,f,[r,b-2,z],[l,b-2,z]],C.ink);
      plane([p,q,[q[0],t+1.7,q[2]],[p[0],t+1.7,p[2]]],C.gold);
    }
    draw({C,card,box,roof,plane});
    const geo=new T.BufferGeometry();
    for(const [name,data,n] of [['position',positions,3],['uv',uvs,2],['dye',colors,3]])
      geo.setAttribute(name,new T.Float32BufferAttribute(data,n));
    geo.computeVertexNormals();
    return new T.Mesh(geo,material);
  }
  return {model, count:()=>count, dispose(){texture.dispose(); material.dispose();}};
}
