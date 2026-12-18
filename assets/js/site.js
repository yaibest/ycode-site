/* code.yai.best: one script for every page; each part runs only when its element is there */

(function(){
"use strict";
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches||location.hash==="#still";
if(reduce) document.documentElement.classList.add("still");   /* nothing fades or moves in */

/* ================= particle logo ================= */
// The icon's three shapes in its own 512-box coordinates (packaging/icons/source/ycode-icon.svg).
var GLYPH=["M91 82L148 139L215 72H245L106 211H76L133 154L76 97Z","M73 125L105 157L73 189L58 174L75 157L58 140Z","M165 191H224V211H165Z"];
function sampleLogo(n){
  var S=360, oc=document.createElement("canvas"); oc.width=oc.height=S;
  var c=oc.getContext("2d"); c.fillStyle="#fff";
  c.translate(S/2,S/2); c.scale(1.62,1.62); c.translate(-151.5,-141.5);
  GLYPH.forEach(function(d){c.fill(new Path2D(d))});
  var data=c.getImageData(0,0,S,S).data, pts=[];
  for(var y=0;y<S;y+=2)for(var x=0;x<S;x+=2) if(data[(y*S+x)*4+3]>128) pts.push([x,y]);
  var out=new Float32Array(n*3);
  for(var i=0;i<n;i++){
    var p=pts[(Math.random()*pts.length)|0];
    out[i*3]=(p[0]+Math.random()*2-S/2)/(S/2);
    out[i*3+1]=(p[1]+Math.random()*2-S/2)/(S/2);
    out[i*3+2]=(Math.random()-.5)*.16;
  }
  return out;
}
function cloud(n,r,shell){
  var out=new Float32Array(n*3);
  for(var i=0;i<n;i++){
    var u=Math.random()*2-1, a=Math.random()*Math.PI*2, s=Math.sqrt(1-u*u), rr=r*(1+(Math.random()-.5)*shell);
    out[i*3]=s*Math.cos(a)*rr; out[i*3+1]=u*rr; out[i*3+2]=s*Math.sin(a)*rr;
  }
  return out;
}
var BAND=[[106,165,255],[240,164,58],[69,192,138],[106,165,255],[240,100,90]];
var LV=6, DL=4;

// One field per canvas. opts: {density, logo:bool, center:[x,y] fractions, size, interactive}
function Field(cv,opts){
  var g=cv.getContext("2d"), W=0,H=0,DPR=1;
  var area=Math.max(1,cv.clientWidth*cv.clientHeight);
  var N=opts.logo?Math.max(1900,Math.min(4800,Math.round(area/100))):0;
  var D=Math.round((opts.logo?N*.35:area/420));
  D=Math.min(D,4000);
  var to=N?sampleLogo(N):null, from=N?cloud(N,1.9,.35):null, dust=cloud(D,1.55,.55);
  var delay=new Float32Array(N), tw=new Float32Array(N+D), ox=new Float32Array(N+D), oy=new Float32Array(N+D), vx=new Float32Array(N+D), vy=new Float32Array(N+D);
  for(var i=0;i<N;i++) delay[i]=Math.random()*.6;
  for(i=0;i<N+D;i++) tw[i]=Math.random()*6.283;
  var buckets=[]; for(i=0;i<LV*DL;i++) buckets.push([]);
  var mx=-1e4,my=-1e4,tx=0,ty=0,rx=0,ry=0,t0=performance.now(),running=false,visible=false;
  if(opts.interactive&&!reduce){
    addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;tx=mx/W-.5;ty=my/H-.5},{passive:true});
    document.addEventListener("pointerleave",function(){mx=my=-1e4});
  }
  function resize(){DPR=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR); if(reduce)start()}
  addEventListener("resize",resize); resize();
  function ease(x){return x<0?0:x>1?1:1-Math.pow(1-x,3)}

  function frame(now){
    if(!running) return;
    var t=(now-t0)/1000, T=reduce?0:now/1000;
    rx+=(ty*.35-rx)*.05; ry+=(tx*.6-ry)*.05;
    var ay=Math.sin(T*.25)*.32+ry, ax=Math.sin(T*.18)*.08+rx;
    var cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
    var narrow=W<700, scale=Math.min(W,H)*opts.size, CX=W*opts.center[0], CY=H*opts.center[1], F=5;
    var ph=(T%5.5)/5.5, pass=Math.floor(T/5.5)%BAND.length, bc=-1.9+ph*3.8;
    for(var b=0;b<buckets.length;b++) buckets[b].length=0;
    for(var i=0;i<N+D;i++){
      var x,y,z,core=i<N;
      if(core){
        var k=reduce?1:ease((t-delay[i]*.65)/1.15), j=i*3;
        x=from[j]+(to[j]-from[j])*k; y=from[j+1]+(to[j+1]-from[j+1])*k; z=from[j+2]+(to[j+2]-from[j+2])*k;
        x+=Math.sin(T*1.3+tw[i])*.006; y+=Math.cos(T*1.1+tw[i])*.006;
      }else{
        var d=(i-N)*3,a=T*.06,dx=dust[d],dz=dust[d+2];
        x=dx*Math.cos(a)-dz*Math.sin(a); y=dust[d+1]; z=dx*Math.sin(a)+dz*Math.cos(a);
        if(opts.logo){x*=W/H*1.15;}else{x*=1.6;y*=1.1}
      }
      var X=x*cy+z*sy, Z=-x*sy+z*cy, Y=y*cx-Z*sx; Z=y*sx+Z*cx;
      if(F+Z<1.5) continue;
      var p=F/(F+Z), px=CX+X*scale*p, py=CY+Y*scale*p;
      if(opts.interactive&&!reduce){
        var ddx=px+ox[i]-mx, ddy=py+oy[i]-my, r2=ddx*ddx+ddy*ddy, R=58;
        if(r2<R*R){var f=(1-Math.sqrt(r2)/R)*2.2/Math.sqrt(r2+1);vx[i]+=ddx*f;vy[i]+=ddy*f}
        vx[i]+=-ox[i]*.06; vy[i]+=-oy[i]*.06; vx[i]*=.82; vy[i]*=.82; ox[i]+=vx[i]; oy[i]+=vy[i];
        px+=ox[i]; py+=oy[i];
      }
      if(px<-4||py<-4||px>W+4||py>H+4) continue;
      var depth=Math.max(0,Math.min(DL-1,((Z+1.2)/2.4*DL)|0)), lvl=0;
      if(core){var q=((x*.8+y*.6)-bc)/.22;lvl=Math.min(LV-1,Math.round(Math.exp(-q*q)*(LV-1)))}
      var sz=(core?1.6:1.0)*p*DPR*(narrow?1.1:1);
      buckets[lvl*DL+depth].push(px*DPR,py*DPR,sz,core?1:.45+.3*Math.sin(T*.9+tw[i]));
    }
    g.clearRect(0,0,cv.width,cv.height);
    var bcol=BAND[pass];
    for(var lv=0;lv<LV;lv++){
      var m=lv/(LV-1), r=Math.round(222+(bcol[0]-222)*m), gg=Math.round(226+(bcol[1]-226)*m), bl=Math.round(232+(bcol[2]-232)*m);
      for(var dl=0;dl<DL;dl++){
        var arr=buckets[lv*DL+dl]; if(!arr.length) continue;
        g.fillStyle="rgba("+r+","+gg+","+bl+","+((.95-dl*.2)*(lv?1:.8)).toFixed(3)+")";
        g.beginPath();
        for(var n=0;n<arr.length;n+=4){var s=arr[n+2]*(arr[n+3]<1?arr[n+3]+.3:1);g.rect(arr[n]-s/2,arr[n+1]-s/2,s,s)}
        g.fill();
      }
    }
    if(reduce) running=false; else requestAnimationFrame(frame);
  }
  function start(){if(!running&&visible&&!document.hidden){running=true;requestAnimationFrame(frame)}}
  new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)start();else running=false},{threshold:0}).observe(cv);
  document.addEventListener("visibilitychange",function(){if(document.hidden)running=false;else start()});
}
var f1=document.getElementById("field"), f2=document.getElementById("field2");
if(f1) Field(f1,{logo:true,center:[.5,.5],size:.28,interactive:true});
if(f2) Field(f2,{logo:false,center:[.5,.5],size:.5,interactive:false});

/* ================= nav turns solid on scroll (always solid on inner pages) ================= */
var nav=document.getElementById("nav");
if(nav&&f1){
  var updateNav=function(){nav.classList.toggle("solid",scrollY>36)};
  updateNav();
  addEventListener("scroll",updateNav,{passive:true});
}

/* ================= the visitor's system: the hero's button and the download cards ================= */
var ua=navigator.userAgent||"", os="";
// iPadOS Safari can request desktop pages with a Macintosh user agent.
if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1)) os="ios";
else if(/Windows/i.test(ua)) os="win";
else if(/Linux|X11/i.test(ua)&&!/Android/i.test(ua)) os="linux";
else if(/Macintosh/i.test(ua)) os="mac";
var dl=document.getElementById("heroDl"), me=document.querySelector('.plat[data-os="'+os+'"]');
if(me) me.classList.add("me");
if(dl&&dl.dataset[os]&&(os!=="ios"||me)){
  dl.firstChild.textContent=dl.dataset[os]+" ";
  if(os==="ios"){
    dl.href=me.querySelector(".ios-link").href;
    var note=document.querySelector(".platform-note");
    note.textContent=note.dataset.ios;
  }
}

/* ================= user-initiated films ================= */
function activateFilm(video,url){
  if(!video.hasAttribute("src")){
    if(video.dataset.poster) video.poster=video.dataset.poster;
    video.querySelectorAll("track").forEach(function(t){t.src=t.dataset.src});
    video.src=url;
  }
  video.play().catch(function(){ /* Native controls remain available. */ });
}
function plainClick(e){
  return !e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0;
}

(function(){
  var film=document.getElementById("ycode-tour");
  if(!film) return;
  var stage=film.closest(".cinema"), close=stage.querySelector(".close-tour");
  var preview=stage.querySelector(".teaser"), stop=stage.querySelector(".stop-teaser");
  var observer, finished=false;
  function stopPreview(){
    finished=true;
    if(observer) observer.disconnect();
    if(preview) preview.pause();
    stage.classList.remove("previewing");
    stop.hidden=true;
  }
  // Reuse a single short passage from the localized Dock recording.
  if(preview&&!reduce&&matchMedia("(min-width:861px) and (pointer:fine)").matches&&
      !(navigator.connection&&navigator.connection.saveData)){
    preview.addEventListener("playing",function(){
      if(finished) return;
      stage.classList.add("previewing");
      stop.hidden=false;
    });
    preview.addEventListener("timeupdate",function(){if(preview.currentTime>=9.8) stopPreview()});
    preview.addEventListener("ended",stopPreview);
    preview.addEventListener("error",stopPreview);
    stop.addEventListener("click",function(){
      stopPreview();
      stage.querySelector(".cover-play").focus({preventScroll:true});
    });
    observer=new IntersectionObserver(function(entries){
      if(finished) return;
      if(entries[0].intersectionRatio<.72){
        preview.pause();
        stage.classList.remove("previewing");
        stop.hidden=true;
        return;
      }
      if(!preview.hasAttribute("src")){
        preview.muted=true;
        preview.src=preview.dataset.src;
        preview.currentTime=2;
      }
      preview.play().catch(function(error){if(error.name!=="AbortError") stopPreview()});
    },{threshold:.72});
    observer.observe(stage);
  }
  document.querySelectorAll('a[aria-controls="ycode-tour"]').forEach(function(link){
    link.addEventListener("click",function(e){
      if(!plainClick(e)) return;
      e.preventDefault();
      stopPreview();
      stage.classList.add("playing");
      film.hidden=close.hidden=false;
      activateFilm(film,link.href);
      stage.scrollIntoView({block:"center",behavior:reduce?"instant":"smooth"});
      film.focus({preventScroll:true});
    });
  });
  function dismiss(){
    film.pause();
    film.hidden=close.hidden=true;
    stage.classList.remove("playing");
    stage.querySelector(".cover-play").focus({preventScroll:true});
  }
  close.addEventListener("click",dismiss);
  stage.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&!film.hidden&&!document.fullscreenElement) dismiss();
  });
})();

document.querySelectorAll("a.watch").forEach(function(link){
  var dialog=document.getElementById(link.getAttribute("aria-controls"));
  if(!dialog||!dialog.showModal) return;
  var video=dialog.querySelector("video");
  link.addEventListener("click",function(event){
    if(!plainClick(event)) return;
    event.preventDefault();
    var film=document.getElementById("ycode-tour");
    if(film) film.pause();
    dialog.showModal();
    activateFilm(video,link.href);
  });
  dialog.addEventListener("click",function(e){if(e.target===dialog) dialog.close()});
  dialog.addEventListener("close",function(){video.pause()});
});

/* ================= a video's sources set when it is first wanted ================= */
function load(v){if(!v.dataset.loaded){[].forEach.call(v.querySelectorAll("source"),function(x){x.src=x.dataset.src});v.load();v.dataset.loaded=1}}

/* ================= the tour: built by the page, advanced here; only the shown slot's video plays ================= */
(function(){
  var tl=document.getElementById("tlist"), md=document.getElementById("media"); if(!tl||!md) return;
  var cur=0, t0=0, DUR=7000, paused=reduce, visible=false;
  function play(i){[].forEach.call(md.children,function(e,k){var v=e.querySelector("video");if(!v)return;
      if(k===i&&visible&&!reduce){load(v);v.currentTime=0;v.play().catch(function(){})}else v.pause()})}
  function go(i){cur=i;t0=performance.now();
    var clip=md.children[i].querySelector("video");
    DUR=clip?(Number(clip.dataset.seconds)||12)*1000:6000;
    play(i);
    [].forEach.call(tl.children,function(e,k){e.classList.toggle("on",k===i);e.querySelector(".bar").style.width="0"});
    [].forEach.call(md.children,function(e,k){e.classList.toggle("on",k===i)});
    // Reveal the active tab without moving the page when the tour advances.
    if(tl.scrollWidth>tl.clientWidth){
      var list=tl.getBoundingClientRect(), tab=tl.children[i].getBoundingClientRect();
      if(tab.left<list.left) tl.scrollLeft+=tab.left-list.left;
      else if(tab.right>list.right) tl.scrollLeft+=tab.right-list.right;
    }
  }
  [].forEach.call(tl.children,function(b,i){b.onclick=function(){paused=true;go(i)}});
  go(0);
  var observer=new IntersectionObserver(function(entries){
    visible=entries[0].isIntersecting;
    if(visible) go(cur); else play(-1);
  });
  observer.observe(md);
  (function tick(now){
    if(!visible){requestAnimationFrame(tick);return}
    var p=Math.min(1,(now-t0)/DUR);
    tl.children[cur].querySelector(".bar").style.width=(paused?100:p*100)+"%";
    if(!paused&&p>=1) go((cur+1)%tl.children.length);
    requestAnimationFrame(tick);
  })(performance.now());
})();

/* ================= numbers count up once ================= */
(function(){
  var els=document.querySelectorAll(".cnt"); if(reduce||!els.length) return;
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);
    var el=e.target,to=+el.dataset.to,t0=performance.now();
    (function f(now){var k=Math.min(1,(now-t0)/1200);k=1-Math.pow(1-k,3);el.textContent=Math.round(to*k);if(k<1)requestAnimationFrame(f)})(t0);
  })},{threshold:.5});
  els.forEach(function(e){e.textContent="0";io2.observe(e)});
})();

/* ================= videos: loaded when near, played in view, paused out of it; posters only when motion is reduced ================= */
(function(){
  var vids=document.querySelectorAll("video.lazy"); if(reduce||!vids.length) return;
  var io3=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.intersectionRatio>=.25){ if(v.closest(".off")) return; load(v); var p=v.play(); if(p&&p.catch) p.catch(function(){}); } else v.pause();
  })},{threshold:.25});
  vids.forEach(function(v){io3.observe(v)});
})();

/* ================= switchers (the layouts, the Dock): one of a stack shown ================= */
[].forEach.call(document.querySelectorAll("[data-seg]"),function(b){
  var st=document.getElementById(b.dataset.seg); if(!st) return;
  b.onclick=function(e){var t=e.target.closest("button");if(!t)return;var i=+t.dataset.i;
    [].forEach.call(b.children,function(x,k){x.classList.toggle("on",k===i)});
    [].forEach.call(st.children,function(x,k){x.classList.toggle("on",k===i);x.classList.toggle("off",k!==i);var v=x.querySelector("video");
      if(v){if(k===i&&!reduce){load(v);v.currentTime=0;v.play().catch(function(){})}else v.pause()}})}
});

/* ================= light / dark comparison, the sections fading in ================= */
var cmp=document.getElementById("cmp");
if(cmp) cmp.querySelector("input").oninput=function(e){cmp.style.setProperty("--x",e.target.value+"%")};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(e){io.observe(e)});

/* ================= copy buttons (download checksums, code) ================= */
[].forEach.call(document.querySelectorAll("[data-copy]"),function(b){
  b.onclick=function(){if(navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(function(){b.classList.add("done");setTimeout(function(){b.classList.remove("done")},1200)})}
});
})();
