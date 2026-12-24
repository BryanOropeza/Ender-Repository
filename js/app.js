const $=id=>document.getElementById(id);
const TOPES=[6,7,10,11,12,15,20,35,40,90];
const wsp=n=>"https://wa.me/51965951888?text="+encodeURIComponent("Hola Ender, quiero cotizar el plan "+n);
const precio=p=>(p[1]>10&&p[0]!=="Multisalud"&&p[0]!=="Medicvida Nacional"?"desde ":"")+"S/ "+p[1].toFixed(2);
function buscar(){
const n=[...$("necesito").querySelectorAll("[aria-pressed=true]")].map(b=>b.textContent),t=TOPES[+$("tope").value];
$("valor").textContent="S/ "+t;
$("tope").style.setProperty("--lleno",$("tope").value/(TOPES.length-1)*100+"%");
const r=P.filter(p=>p[1]<=t&&n.every(x=>p[2].includes(x)));
$("lista").innerHTML=r.length?r.map(p=>`<div class="res"><span><strong>${p[0]}</strong><br>${precio(p)} al día</span><a href="${wsp(p[0])}">Cotizar</a></div>`).join(""):"<p>Ningún plan cumple todo. Sube el presupuesto o quita un filtro.</p>";
}
$("necesito").onclick=e=>{const b=e.target.closest("button");if(b){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");buscar()}};
$("tope").oninput=buscar;
let sel=[1,4];

function comparar(){
  [...$("selector").children].forEach((b,i)=>b.setAttribute("aria-pressed",sel.includes(i)));

  const s=sel.map(i=>P[i]);

  const fila=(t,f)=>`<tr><th>${t}</th>${s.map(p=>`<td>${f(p)}</td>`).join("")}</tr>`;

  const esOncologico=p=>p[0].startsWith("Oncológico");

  const dato=(c,k)=>p=>
    DETALLE[p[0]]
      ? DETALLE[p[0]][k]
      : (c==="Chequeo preventivo anual"&&p[2].includes(C))||
        (c==="Programa de maternidad"&&p[2].includes(M))
          ? "Incluido"
          : "Consultar";

  const tablaOncologica=()=>{
    const campos=[
      ["Cobertura máxima anual",p=>p[3]],
      ["Deducible anual",p=>"No aplica"],
      ["Atención ambulatoria",p=>DETALLE[p[0]][0]],
      ["Atención hospitalaria",p=>DETALLE[p[0]][1]],
      ["Tratamientos cubiertos",p=>DETALLE[p[0]][8].replaceAll("<br>","<br>")],
      ["Información importante",p=>`<a href="/pdf/${p[5]}.pdf" target="_blank" rel="noopener">Ver detalles</a>`]
    ];

    return campos.map(([t,f])=>fila(t,f)).join("");
  };

  const tablaGeneral=()=>{
    return `
      ${fila("Cobertura máxima anual",p=>p[3])}
      ${fila("Red de clínicas",p=>p[4])}
      ${CAMPOS.map((c,k)=>fila(c,dato(c,k))).join("")}
      ${fila("Odontología",p=>p[2].includes(O)?"Incluido":"No figura")}
      ${fila("Información importante",p=>
  `<a href="${p[5].startsWith("/")?p[5]:"pdf/"+p[5]}.pdf" target="_blank" rel="noopener">Ver detalles</a>`
)}
    `;
  };

  const todosOncologicos=s.length>0&&s.every(esOncologico);

  $("tabla").innerHTML=s.length?`
    <table>
      ${fila("Plan",p=>`<strong>${p[0]}</strong><span class="precio">${precio(p)}</span>al día`)}
      ${todosOncologicos
        ? tablaOncologica()
        : tablaGeneral()
      }
      ${fila("",p=>`<a href="${wsp(p[0])}">Cotizar</a>`)}
    </table>
  `:"";
}

P.forEach((p,i)=>{const b=document.createElement("button");b.textContent=p[0];b.onclick=()=>{sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i].slice(-3);comparar()};$("selector").append(b)});
const pista=document.querySelector(".pista"),copia=pista.firstElementChild.cloneNode(true);copia.setAttribute("aria-hidden","true");pista.append(copia);
const cinta=pista.parentElement;
let quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
function mover(){cinta.classList.toggle("pausa",quieto);cinta.classList.toggle("activa",!quieto);$("pausa").textContent=quieto?"Reanudar movimiento":"Pausar movimiento"}
$("pausa").onclick=()=>{quieto=!quieto;mover()};
mover();
const svg=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const temas={
light:["claro",svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>')],
dark:["oscuro",svg('<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>')],
system:["del sistema",svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>')]};
let actual="system";try{actual=localStorage.getItem("tema")||actual}catch(e){}
if(!temas[actual])actual="system";
function tema(t){
actual=t;
if(t==="system")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
$("tema").innerHTML=temas[t][1];
$("tema").title="Tema "+temas[t][0];
$("tema").setAttribute("aria-label","Tema "+temas[t][0]+". Cambiar tema");
try{localStorage.setItem("tema",t)}catch(e){}
}
$("tema").onclick=()=>{const k=Object.keys(temas);tema(k[(k.indexOf(actual)+1)%k.length])};
tema(actual);buscar();comparar();