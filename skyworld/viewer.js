(()=>{
'use strict';
const $=s=>document.querySelector(s), canvas=$('#canvas'), video=$('#video'), viewport=$('#viewport'), status=$('#status'), welcome=$('#welcome'), seek=$('#seek');
const stations={"jerischke":{"title":"Gerätehaus Jerischke","date":"4. Oktober 2026","duration":37,"yaw":90,"description":"Dach, Fassade und Umgebung lassen sich aus der Ferne betrachten – eine anschauliche Grundlage für Planung und Baudokumentation."},"sacro":{"title":"Sacro im Abendlicht","date":"29. Oktober 2026","duration":29,"yaw":90,"description":"Die Neiße im goldenen Abendlicht: ein Beispiel dafür, wie emotionale Luftaufnahmen Landschaft und Reiseziele erlebbar machen."},"marbach":{"title":"Weinberg Marbach","date":"Oktober 2026","duration":50,"yaw":0,"description":"Über den Weinberg bei Jerischke, Richtung Windräder und zurück zum Dorf. Entdecke die Umgebung aus deiner eigenen Perspektive."},"neisse-oben":{"title":"Weite der Neiße","date":"Oktober 2026","duration":44,"yaw":0,"description":"Der Blick auf die Neiße zwischen Forst (Lausitz) und Bademeusel zeigt, wie die Region aus der Luft zusammenhängt."},"neisse-nah":{"title":"Mitten über der Neiße","date":"Oktober 2026","duration":53,"yaw":30,"description":"Fliege dicht über der Neiße zwischen Forst (Lausitz) und Bademeusel und entdecke die Uferlandschaft aus einer ganz neuen Perspektive."}};
let station='jerischke',yaw=90,pitch=-10,fov=65,drag=null,ready=false,playing=false,hasVideo=false;
const gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false});
function msg(t){status.textContent=t}
const gesture=$('#gesture');let gestureShown=false,gestureTimer=0,lookedAround=false;function hideGesture(){clearTimeout(gestureTimer);gesture.hidden=true}function showGesture(){if(gestureShown||lookedAround)return;gestureShown=true;gesture.hidden=false;gestureTimer=setTimeout(hideGesture,4500)}
function sync(){playing=!video.paused;$('#play').textContent=playing?'Ⅱ':'▷';$('#play').setAttribute('aria-label',playing?'Pausieren':'Wiedergabe starten')}
const format=t=>!Number.isFinite(t)?'0:00':Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
let program,tex,uni={},textureReady=false;
let cpu,sourceCtx,sourcePixels,projection,projectionKey='',out;
const SW=1280,SH=640;
function initSoftware(){cpu=canvas.getContext('2d',{alpha:false});if(!cpu){msg('Dieser Browser unterstützt keine interaktive Darstellung.');return}const src=document.createElement('canvas');src.width=SW;src.height=SH;sourceCtx=src.getContext('2d',{willReadFrequently:true});ready=true;loadStill('jerischke');}
function softwareSource(src){sourceCtx.drawImage(src,0,0,SW,SH);sourcePixels=sourceCtx.getImageData(0,0,SW,SH).data;}
function renderSoftware(){if(!sourcePixels)return;const w=Math.min(640,Math.max(1,Math.round(canvas.clientWidth))),h=Math.max(1,Math.round(w*canvas.clientHeight/canvas.clientWidth));if(!Number.isFinite(h)||h>1000)return;const key=[w,h,yaw,pitch,fov].join(',');if(key!==projectionKey){projectionKey=key;canvas.width=w;canvas.height=h;out=cpu.createImageData(w,h);projection=new Int32Array(w*h);const p=pitch*Math.PI/180,y=yaw*Math.PI/180,cp=Math.cos(p),sp=Math.sin(p),cy=Math.cos(y),sy=Math.sin(y),sc=Math.tan(fov*Math.PI/360),a=w/h;for(let j=0,k=0;j<h;j++){const v=(1-2*(j+.5)/h)*sc;for(let i=0;i<w;i++,k++){const x=(2*(i+.5)/w-1)*a*sc;const n=Math.sqrt(x*x+v*v+1);const yy=v*cp+sp,zz=-v*sp+cp;const xx=x*cy+zz*sy,z=-x*sy+zz*cy;const u=(.5+Math.atan2(xx,z)/(2*Math.PI)+1)%1, t=.5-Math.asin(Math.max(-1,Math.min(1,yy/n)))/Math.PI;projection[k]=(Math.min(SH-1,Math.max(0,Math.floor(t*SH)))*SW+Math.floor(u*SW))*4;}}}const d=out.data;for(let i=0,j=0;i<projection.length;i++,j+=4){const k=projection[i];d[j]=sourcePixels[k];d[j+1]=sourcePixels[k+1];d[j+2]=sourcePixels[k+2];d[j+3]=255}cpu.putImageData(out,0,0);$('#fallback').hidden=true;}
if(gl){
function shader(type,source){let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
try{
program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 pos; varying vec2 uv; void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision highp float; varying vec2 uv; uniform sampler2D pano;uniform float yaw,pitch,scale,aspect;
void main(){vec3 v=normalize(vec3(uv.x*aspect*scale,uv.y*scale,1.));
float cp=cos(pitch),sp=sin(pitch);v=vec3(v.x,v.y*cp+v.z*sp,-v.y*sp+v.z*cp);
float cy=cos(yaw),sy=sin(yaw);v=vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);
float u=fract(.5+atan(v.x,v.z)/6.28318530718);float w=.5-asin(clamp(v.y,-1.,1.))/3.14159265359;
gl_FragColor=texture2D(pano,vec2(u,w));}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let pos=gl.getAttribLocation(program,'pos');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
['yaw','pitch','scale','aspect'].forEach(k=>uni[k]=gl.getUniformLocation(program,k));
ready=true;loadStill('jerischke');
}catch(e){console.error(e);msg('Die 360°-Darstellung wird von diesem Browser nicht unterstützt.')}
}else initSoftware();
function loadStill(name){const img=new Image();img.onload=()=>{if(station!==name||hasVideo)return;if(gl){gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}else softwareSource(img);textureReady=true;render()};img.src='media/'+name+'-pano.jpg'}
function render(){if(!ready||!textureReady)return;canvas.style.visibility='visible';if(!gl){renderSoftware();return}const d=Math.min(devicePixelRatio||1,2),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(!w||!h)return;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.uniform1f(uni.yaw,yaw*Math.PI/180);gl.uniform1f(uni.pitch,pitch*Math.PI/180);gl.uniform1f(uni.scale,Math.tan(fov*Math.PI/360));gl.uniform1f(uni.aspect,w/h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);$('#fallback').hidden=true;}
let raf=0;function frame(){raf=0;if(ready&&video.readyState>=2&&hasVideo){try{if(gl){gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video)}else softwareSource(video);textureReady=true}catch(e){msg('Video konnte nicht in 360° dargestellt werden.')}}render();if(!video.paused&&!raf)raf=requestAnimationFrame(frame)}
function showFrame(){hasVideo=true;if(raf)cancelAnimationFrame(raf);frame()}
video.addEventListener('loadedmetadata',()=>{seek.max=video.duration;$('#duration').textContent=format(video.duration)});
video.addEventListener('timeupdate',()=>{seek.value=video.currentTime;$('#time').textContent=format(video.currentTime)});
video.addEventListener('seeked',showFrame);video.addEventListener('play',()=>{sync();showFrame()});video.addEventListener('playing',showGesture);video.addEventListener('pause',()=>{sync();hideGesture()});video.addEventListener('ended',()=>{sync();hideGesture()});
video.addEventListener('error',()=>{hideGesture();msg('Video konnte nicht geladen werden. Die Panoramaansicht bleibt verfügbar.')});
function start(){if(!ready)return;welcome.hidden=true;msg('');video.play().catch(()=>msg('Video konnte nicht gestartet werden. Bitte erneut auf Wiedergabe tippen.'))}
$('#start').addEventListener('click',start);$('#play').addEventListener('click',()=>video.paused?start():video.pause());
seek.addEventListener('input',()=>{if(video.readyState<1)return;welcome.hidden=true;video.currentTime=+seek.value;showFrame()});
function move(dx,dy){if(dx||dy){lookedAround=true;hideGesture()}yaw=((yaw+dx+180)%360+360)%360-180;pitch=Math.max(-89,Math.min(89,pitch+dy));render()}
canvas.addEventListener('pointerdown',e=>{welcome.hidden=true;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]});
canvas.addEventListener('pointermove',e=>{if(!drag)return;move((drag[0]-e.clientX)*.18,(e.clientY-drag[1])*.18);drag=[e.clientX,e.clientY]});['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{drag=null}));
canvas.addEventListener('keydown',e=>{const dir={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key];if(dir){e.preventDefault();welcome.hidden=true;move(...dir)}});
function zoom(delta){fov=Math.max(35,Math.min(100,fov+delta));render()}
$('#zoomout').onclick=()=>zoom(10);$('#zoomin').onclick=()=>zoom(-10);$('#reset').onclick=()=>{yaw=stations[station].yaw;pitch=-10;fov=65;render()};
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(viewport.requestFullscreen)await viewport.requestFullscreen();else msg('Vollbild ist auf diesem Gerät nicht verfügbar.')}catch{msg('Vollbild ist auf diesem Gerät nicht verfügbar.')}};
function selectStation(name){if(!Object.prototype.hasOwnProperty.call(stations,name)||name===station)return;video.pause();if(raf)cancelAnimationFrame(raf);raf=0;hideGesture();gestureShown=false;lookedAround=false;drag=null;hasVideo=false;textureReady=false;sourcePixels=null;projectionKey='';station=name;const s=stations[name];yaw=s.yaw;pitch=-10;fov=65;video.src='media/'+name+'.mp4';video.load();const fallback=$('#fallback');fallback.src='media/'+name+'-flat.jpg';fallback.alt='Luftaufnahme: '+s.title;fallback.hidden=false;canvas.style.visibility='hidden';$('#tag').textContent='360° · '+s.title.toLocaleUpperCase('de');$('#flight-caption').textContent=s.title+' · '+s.date+' · DJI Avata 360';$('#flight-description').textContent=s.description;$('#time').textContent='0:00';$('#duration').textContent=format(s.duration);seek.max=s.duration;seek.value=0;welcome.hidden=false;msg('');sync();document.querySelectorAll('.flight-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.station===name)));loadStill(name);try{const u=new URL(location.href);u.searchParams.set('flug',name);history.replaceState(null,'',u)}catch{}}
document.querySelectorAll('.flight-card').forEach(b=>b.addEventListener('click',()=>selectStation(b.dataset.station)));
const initial=new URLSearchParams(location.search).get('flug');if(initial&&Object.prototype.hasOwnProperty.call(stations,initial))selectStation(initial);
new ResizeObserver(render).observe(viewport);

})();
