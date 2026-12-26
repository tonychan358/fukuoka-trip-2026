import * as T from '../vendor/three.module.js';

// 以投影位置記錄剪影及其高度，讓貼地的影子較窄，遠離紙面的影子較軟。
const castVertex=`
 varying float h;
 void main(){
   vec3 v=(modelMatrix*vec4(position,1.)).xyz;
   h=clamp(v.y/180.,0.,1.);
   gl_Position=vec4((v.xz+vec2(.71,-.445)*v.y)/460.,h*1.8-.9,1.);
 }`;
const floorFrag=`
  varying vec2 st;
  uniform sampler2D page;
  uniform sampler2D shadow;
  void main(){
    vec3 paper=texture2D(page,st).rgb;
    vec2 uv=vec2(st.x,1.-st.y);
    float h=texture2D(shadow,uv).r;
    float s=0.;
    float penumbra=mix(.0013,.010,clamp(h*2.,0.,1.));
    for(int i=0;i<10;i++){
      float a=float(i)*2.4;
      float r=sqrt((float(i)+.5)*.1)*penumbra;
      float d=texture2D(shadow,uv+vec2(cos(a),sin(a))*r).r;
      s+=d<.999 ? 1.-d*.42 : 0.;
    }
    gl_FragColor=vec4(paper*mix(vec3(1.),vec3(.53,.70,.75),s*.1),1.);
  }`;
const postFrag=`
 varying vec2 st;
 uniform vec2 px;
 uniform sampler2D colours;
 uniform sampler2D depths;
 uniform float focal;
 void main(){
   float z=texture2D(depths,st).x;
   float dist=10.*3000./(3000.-z*2990.);
   float edge=abs(st.y-.5);
   float away=abs(dist/focal-1.);
   float coc=smoothstep(.225,.53,edge*.83+away*.36);
   float radius=coc*coc*.013;
   vec3 tone=texture2D(colours,st).rgb;
   if(radius>px.y*.35){
     vec2 dir=vec2(.707,.707);
     for(int i=0;i<14;i++){
       dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
       vec2 offset=radius*dir*sqrt((float(i)+.6)/14.)*vec2(px.x/px.y,1.);
       tone+=texture2D(colours,st+offset).rgb;
     }
     tone/=15.;
   }
   gl_FragColor=vec4(tone*(1.-.095*dot(st-.5,st-.5)),1.);
 }`;

export function lens(container) {
  const renderer=new T.WebGLRenderer({alpha:false,antialias:false,powerPreference:'low-power'});
  const el=renderer.domElement;
  el.style.cssText='display:block;width:100%;height:100%;touch-action:none;cursor:grab';
  el.setAttribute('aria-hidden','true');
  container.append(el);
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(28,1,10,3000);
  const shadow=new T.WebGLRenderTarget(1024,1024);
  const cast=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:castVertex,
    fragmentShader:'varying float h;void main(){gl_FragColor=vec4(h,h,h,1.);}'});
  const floor=new T.Mesh(new T.PlaneGeometry(920,920),new T.ShaderMaterial({
    uniforms:{page:{value:null},shadow:{value:shadow.texture}},
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:floorFrag
  }));
  floor.rotation.x=-Math.PI/2;
  floor.scale.set(4,4,1);
  // 放大底頁的實體範圍，印刷與投影仍使用同一世界座標。
  const uv=floor.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,(uv.getX(i)-.5)*4+.5,(uv.getY(i)-.5)*4+.5);
  scene.add(floor);
  const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:2});
  const screen=new T.Scene(), postCam=new T.Camera();
  const post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,
    uniforms:{colours:{value:target.texture},depths:{value:target.depthTexture},
      px:{value:new T.Vector2()},focal:{value:680}},
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:postFrag
  }));
  post.frustumCulled=false;
  screen.add(post);
  let distance=680;
  function resize(w,h) {
    const dpr=Math.min(2,window.devicePixelRatio||1);
    const width=Math.round(w*dpr),height=Math.round(h*dpr);
    renderer.setSize(width,height,false);
    target.setSize(width,height);
    post.material.uniforms.px.value.set(1/width,1/height);
    cam.aspect=w/h;
    distance=Math.max(340,400/cam.aspect)/(2*Math.tan(14*Math.PI/180));
    cam.updateProjectionMatrix();
  }
  function aim(yaw,zoom,pitch){
    const radius=distance/zoom;
    cam.position.setFromSphericalCoords(radius,Math.PI/2-pitch,yaw);
    cam.lookAt(0,0,0); cam.updateMatrixWorld();
    post.material.uniforms.focal.value=radius;
  }
  function draw(updateShadow){
    if(updateShadow){
      floor.visible=false; scene.overrideMaterial=cast;
      renderer.setClearColor(0xffffff);
      renderer.setRenderTarget(shadow); renderer.render(scene,cam);
      floor.visible=true; scene.overrideMaterial=null;
    }
    renderer.setRenderTarget(target); renderer.render(scene,cam);
    renderer.setRenderTarget(null); renderer.render(screen,postCam);
  }
  function setPage(texture){ floor.material.uniforms.page.value=texture }
  function dispose(){
    for(const mesh of [post,floor]){mesh.geometry.dispose();mesh.material.dispose()}
    shadow.dispose(); cast.dispose(); target.dispose(); renderer.dispose(); el.remove();
  }
  return {el,scene,cam,resize,aim,draw,setPage,dispose};
}
