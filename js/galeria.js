// Galería: busca img/galeria1 ... galeria8 con cualquiera de estas extensiones
(()=>{
const EXT=["jpg","jpeg","png","webp","JPG","JPEG","PNG"];
const mosaico=document.getElementById("mosaico"),visor=document.getElementById("visor"),grande=visor.querySelector("img");
let actual=0;
for(let n=1;n<=8;n++){
const b=document.createElement("button"),img=new Image();let i=0;
b.type="button";b.setAttribute("aria-label","Ampliar foto "+n);
img.alt="Momento de la familia Pacífico, foto "+n;img.decoding="async";
img.onerror=()=>{if(++i<EXT.length)img.src=`img/galeria${n}.${EXT[i]}`;else b.remove()};
img.src=`img/galeria${n}.${EXT[0]}`;
b.append(img);mosaico.append(b);
b.onclick=()=>{actual=[...mosaico.children].indexOf(b);mostrar();visor.showModal()};
}
function mostrar(){const f=mosaico.children[actual].firstChild;grande.src=f.src;grande.alt=f.alt}
function mover(d){const t=mosaico.children.length;actual=(actual+d+t)%t;mostrar()}
visor.querySelector(".ant").onclick=()=>mover(-1);
visor.querySelector(".sig").onclick=()=>mover(1);
visor.querySelector(".cerrar").onclick=()=>visor.close();
visor.onclick=e=>{if(e.target===visor)visor.close()};
visor.onkeydown=e=>{if(e.key==="ArrowLeft")mover(-1);if(e.key==="ArrowRight")mover(1)};
})();