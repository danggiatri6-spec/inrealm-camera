import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";
import { TransformControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/TransformControls.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js";

const $ = id => document.getElementById(id);
const kinds = {backdrop:"背景墙",environment:"环境布景",furniture:"家具",prop:"场景道具",light:"摄影灯",model:"GLB 模型"};
const defaults = {
  backdrop:{name:"背景墙",size:[6,.25,2.8],color:0x526b9b},
  environment:{name:"环境布景",size:[2,2,2],color:0x477d78},
  furniture:{name:"家具",size:[1.8,.9,1],color:0xa87954},
  prop:{name:"道具",size:[.6,.6,.7],color:0x9b80b8},
  light:{name:"摄影灯",size:[.5,.5,1.6],color:0xd3b66c}
};
const now=()=>new Date().toISOString();
const makeProject=()=>({id:crypto.randomUUID(),name:"未命名电影项目",frameRate:24,resolution:{width:1920,height:1080},scenes:[{id:crypto.randomUUID(),name:"主场景",origin:"cinema-built",assets:[],stageBounds:{width:12,depth:8}}],cast:[],cameras:[],shots:[],takes:[],version:2,createdAt:now(),updatedAt:now()});
let project=makeProject(), selectedId=null, objects=new Map(), selectedObject=null, suppressTransform=false;
const sceneData=()=>project.scenes[0], assets=()=>sceneData().assets;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x0c1424);
const camera=new THREE.PerspectiveCamera(45,1,.1,1000); camera.position.set(12,11,14);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping;
$("stage").append(renderer.domElement);
const orbit=new OrbitControls(camera,renderer.domElement); orbit.target.set(0,1,0); orbit.enableDamping=true;
const transform=new TransformControls(camera,renderer.domElement); scene.add(transform.getHelper());
transform.addEventListener("dragging-changed",e=>orbit.enabled=!e.value);
transform.addEventListener("objectChange",()=>{if(!selectedObject||suppressTransform)return;writeTransform(selectedObject);renderInspector();});
transform.addEventListener("mouseUp",()=>sync());
scene.add(new THREE.HemisphereLight(0xdce8ff,0x263047,2.1));
const keyLight=new THREE.DirectionalLight(0xffedcf,2.4);keyLight.position.set(7,12,8);keyLight.castShadow=true;scene.add(keyLight);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),new THREE.MeshStandardMaterial({color:0x111c2d,roughness:.92}));
floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;scene.add(floor);
let stageMesh=null,grid=null;
function rebuildStage(){if(stageMesh){scene.remove(stageMesh);stageMesh.geometry.dispose();}if(grid)scene.remove(grid);const {width,depth}=sceneData().stageBounds||{width:12,depth:8};stageMesh=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),new THREE.MeshStandardMaterial({color:0x1b2a40,roughness:.9,side:THREE.DoubleSide}));stageMesh.rotation.x=-Math.PI/2;stageMesh.receiveShadow=true;scene.add(stageMesh);grid=new THREE.GridHelper(Math.max(width,depth),Math.max(width,depth),0x62799e,0x34445f);grid.scale.set(width/Math.max(width,depth),1,depth/Math.max(width,depth));grid.position.y=.008;scene.add(grid);}
const loader=new GLTFLoader();
function createPrimitive(a){const d=defaults[a.kind]||defaults.prop;let geometry=new THREE.BoxGeometry(1,1,1);if(a.kind==="light")geometry=new THREE.CylinderGeometry(.18,.28,1,16);const material=new THREE.MeshStandardMaterial({color:d.color,roughness:.72});const mesh=new THREE.Mesh(geometry,material);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.assetId=a.id;return mesh;}
function applyTransform(mesh,a){const t=a.transform||{};mesh.position.fromArray(t.position||[0,0,0]);mesh.rotation.set(...(t.rotation||[0,0,0]));mesh.scale.fromArray(t.scale||[1,1,1]);mesh.visible=a.visible!==false;}
function writeTransform(mesh){const a=assets().find(x=>x.id===mesh.userData.assetId);if(!a)return;a.transform={position:mesh.position.toArray(),rotation:[mesh.rotation.x,mesh.rotation.y,mesh.rotation.z],scale:mesh.scale.toArray()};}
function disposeObject(obj){obj.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material){const mats=Array.isArray(n.material)?n.material:[n.material];mats.forEach(m=>{for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();});}});}
function addToScene(a){const previous=objects.get(a.id);if(previous){scene.remove(previous);if(a.kind!=="model")disposeObject(previous);objects.delete(a.id);}
 if(a.kind==="model"&&a.modelData){const bytes=Uint8Array.from(atob(a.modelData),c=>c.charCodeAt(0));loader.parse(bytes.buffer,"",g=>{const root=g.scene;root.userData.assetId=a.id;root.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});applyTransform(root,a);scene.add(root);objects.set(a.id,root);if(selectedId===a.id)selectAsset(a.id);sync();},err=>console.error("GLB parse failed",err));return;}
 const mesh=createPrimitive(a);applyTransform(mesh,a);scene.add(mesh);objects.set(a.id,mesh);
}
function selectAsset(id){selectedId=id;selectedObject=objects.get(id)||null;if(selectedObject){transform.attach(selectedObject);transform.setMode(currentTool==="rotate"?"rotate":currentTool==="scale"?"scale":"translate");}else transform.detach();sync();}
let currentTool="select";
function addAsset(kind){const d=defaults[kind];if(!d)return;const a={id:crypto.randomUUID(),name:d.name,kind,transform:{position:[(Math.random()-.5)*2,0,(Math.random()-.5)*2],rotation:[0,0,0],scale:d.size},visible:true,collisionEnabled:false};assets().push(a);addToScene(a);selectAsset(a.id);}
function renderTree(){const host=$("scene-tree");host.replaceChildren();if(!assets().length){host.innerHTML='<div class="empty-tree">还没有布景。点击上方资源添加，或导入 GLB 模型。</div>';return;}for(const a of [...assets()].reverse()){const row=document.createElement("div");row.className="tree-item"+(a.id===selectedId?" selected":"");row.innerHTML='<span class="tree-dot"></span><span class="tree-name"></span>';row.querySelector(".tree-name").textContent=a.name;row.addEventListener("click",()=>selectAsset(a.id));host.append(row);}}
function renderInspector(){const a=assets().find(x=>x.id===selectedId);$("inspector-empty").hidden=!!a;$("inspector").hidden=!a;if(!a)return;$("asset-name").value=a.name;$("asset-kind").textContent=kinds[a.kind]||a.kind;const t=a.transform;[["pos",t.position],["rot",t.rotation.map(v=>v*180/Math.PI)],["scale",t.scale]].forEach(([prefix,values])=>["x","y","z"].forEach((axis,i)=>$(prefix+"-"+axis).value=Number(values[i].toFixed(2))));$("asset-visible").checked=a.visible!==false;}
function sync(){project.name=$("project-name").value||"未命名电影项目";project.updatedAt=now();$("asset-count").textContent=assets().length;$("stage-width").value=sceneData().stageBounds.width;$("stage-depth").value=sceneData().stageBounds.depth;$("stage-size").textContent="舞台 "+sceneData().stageBounds.width+" × "+sceneData().stageBounds.depth+" m";$("selection-status").textContent=assets().find(a=>a.id===selectedId)?.name||"未选择对象";renderTree();renderInspector();}
function resize(){const r=$("stage").getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
function animate(){requestAnimationFrame(animate);orbit.update();renderer.render(scene,camera);}animate();
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
renderer.domElement.addEventListener("pointerdown",event=>{if(transform.dragging)return;const rect=renderer.domElement.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const roots=[...objects.values()];const hits=raycaster.intersectObjects(roots,true);let hit=hits[0]?.object;while(hit&&!hit.userData.assetId)hit=hit.parent;if(hit?.userData.assetId)selectAsset(hit.userData.assetId);});
function setTool(tool){currentTool=tool;document.querySelectorAll(".tool").forEach(b=>b.classList.toggle("active",b.dataset.tool===tool));if(selectedObject&&tool!=="select"){transform.setMode(tool==="rotate"?"rotate":tool==="scale"?"scale":"translate");transform.attach(selectedObject);}else transform.detach();}
document.querySelectorAll(".asset-button").forEach(b=>b.addEventListener("click",()=>addAsset(b.dataset.kind)));
document.querySelectorAll(".tool").forEach(b=>b.addEventListener("click",()=>setTool(b.dataset.tool)));
$("project-name").addEventListener("change",sync);
$("asset-name").addEventListener("change",e=>{const a=assets().find(x=>x.id===selectedId);if(a){a.name=e.target.value.trim()||a.name;sync();}});
[["pos",0],["rot",1],["scale",2]].forEach(([prefix,index])=>["x","y","z"].forEach((axis,j)=>$(prefix+"-"+axis).addEventListener("change",e=>{const a=assets().find(x=>x.id===selectedId);if(!a)return;const value=Number(e.target.value);if(!Number.isFinite(value))return;const field=index===0?"position":index===1?"rotation":"scale";a.transform[field][j]=index===1?value*Math.PI/180:index===2?Math.max(.1,value):value;const o=objects.get(a.id);if(o){suppressTransform=true;applyTransform(o,a);suppressTransform=false;}sync();})));
$("asset-visible").addEventListener("change",e=>{const a=assets().find(x=>x.id===selectedId);if(a){a.visible=e.target.checked;const o=objects.get(a.id);if(o)o.visible=a.visible;}});
$("delete-asset").addEventListener("click",()=>{const id=selectedId;if(!id)return;const o=objects.get(id);if(o){transform.detach();scene.remove(o);disposeObject(o);objects.delete(id);}project.scenes.forEach(s=>s.assets=s.assets.filter(a=>a.id!==id));selectedId=null;selectedObject=null;sync();});
["stage-width","stage-depth"].forEach((id,i)=>$(id).addEventListener("change",e=>{const n=Math.max(1,Math.min(100,Number(e.target.value)||1));sceneData().stageBounds[i?"depth":"width"]=n;rebuildStage();sync();}));
$("zoom-in").addEventListener("click",()=>{camera.position.multiplyScalar(.88);});
$("zoom-out").addEventListener("click",()=>{camera.position.multiplyScalar(1.14);});
$("frame-stage").addEventListener("click",()=>{camera.position.set(12,11,14);orbit.target.set(0,1,0);});
function bytesToBase64(buffer){const bytes=new Uint8Array(buffer);let binary="";const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+chunk,bytes.length)));return btoa(binary);}
function base64ToBuffer(data){const binary=atob(data),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes.buffer;}
$("import-glb").addEventListener("click",()=>$("glb-input").click());
$("glb-input").addEventListener("change",async e=>{const file=e.target.files?.[0];if(!file)return;try{if(!file.name.toLowerCase().endsWith(".glb"))throw new Error("当前版本请导入 .glb（二进制 glTF）文件；带外部依赖的 .gltf 暂不支持。");if(file.size>30*1024*1024)throw new Error("单个 GLB 暂限 30 MB，避免项目 JSON 过大。");const buffer=await file.arrayBuffer();const data=await new Promise((resolve,reject)=>loader.parse(buffer,"",g=>resolve(g),reject));const root=data.scene;const box=new THREE.Box3().setFromObject(root),size=box.getSize(new THREE.Vector3());if(size.y>0)root.position.y-=box.min.y;const a={id:crypto.randomUUID(),name:file.name.replace(/\.glb$/i,""),kind:"model",modelData:bytesToBase64(buffer),transform:{position:[0,0,0],rotation:[0,0,0],scale:[1,1,1]},visible:true,collisionEnabled:false};assets().push(a);root.userData.assetId=a.id;root.traverse(n=>{n.userData.assetId=a.id;if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});scene.add(root);objects.set(a.id,root);selectAsset(a.id);fitObject(root);sync();}catch(err){alert("GLB 导入失败："+err.message);}e.target.value="";});
function fitObject(o){const box=new THREE.Box3().setFromObject(o),size=box.getSize(new THREE.Vector3()),max=Math.max(size.x,size.y,size.z);if(max>0){const scale=Math.min(4/max,1);o.scale.multiplyScalar(scale);writeTransform(o);}}
$("export-project").addEventListener("click",()=>{for(const a of assets()){const o=objects.get(a.id);if(o)writeTransform(o);}const blob=new Blob([JSON.stringify(project)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=(project.name||"cinema-project").replace(/[^\w\u4e00-\u9fa5-]+/g,"_")+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$("import-project").addEventListener("click",()=>$("file-input").click());
$("file-input").addEventListener("change",async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data.scenes)||!data.scenes[0]||!Array.isArray(data.scenes[0].assets))throw new Error("项目结构不正确");for(const o of objects.values()){scene.remove(o);disposeObject(o);}objects.clear();transform.detach();project=data;selectedId=null;selectedObject=null;$("project-name").value=project.name||"导入项目";rebuildStage();for(const a of assets())addToScene(a);sync();}catch(err){alert("导入失败："+err.message);}e.target.value="";});
$("new-project").addEventListener("click",()=>{if(!confirm("新建项目会清空当前编辑内容，请先导出保存。继续？"))return;for(const o of objects.values()){scene.remove(o);disposeObject(o);}objects.clear();transform.detach();project=makeProject();selectedId=null;selectedObject=null;$("project-name").value=project.name;rebuildStage();sync();});
rebuildStage();$("project-name").value=project.name;sync();new ResizeObserver(resize).observe($("stage"));resize();
