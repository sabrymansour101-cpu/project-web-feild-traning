const products=[
 {id:1,n:"Arduino Uno R3",c:"Boards",p:24,e:"🔌",d:"Classic ATmega328P board for learning and prototyping."},
 {id:2,n:"ESP32 DevKit",c:"Boards",p:9.5,e:"📡",d:"Dual-core with built-in Wi-Fi and Bluetooth."},
 {id:3,n:"Single-Board Computer 4GB",c:"Boards",p:59,e:"🖥️",d:"Pocket Linux computer for projects and servers."},
 {id:4,n:"DHT22 Temp/Humidity",c:"Sensors",p:6.8,e:"🌡️",d:"Accurate digital temperature and humidity sensor."},
 {id:5,n:"HC-SR04 Ultrasonic",c:"Sensors",p:3.2,e:"📏",d:"Distance sensing from 2 cm to 4 m."},
 {id:6,n:"DS3231 RTC Module",c:"Sensors",p:4.5,e:"⏰",d:"Precise real-time clock with battery backup."},
 {id:7,n:"Resistor Kit (600 pcs)",c:"Components",p:7.9,e:"🧱",d:"30 common values, 1/4W, neatly organized."},
 {id:8,n:"LED Assortment (300 pcs)",c:"Components",p:8.4,e:"💡",d:"5mm and 3mm LEDs in assorted colors."},
 {id:9,n:"7-Segment Display",c:"Components",p:1.9,e:"🔢",d:"Common cathode single-digit red display."},
 {id:10,n:"Breadboard 830 pts",c:"Tools",p:5.5,e:"🍞",d:"Solderless breadboard with power rails."},
 {id:11,n:"Digital Multimeter",c:"Tools",p:19,e:"📟",d:"Voltage, current, resistance and continuity."},
 {id:12,n:"Soldering Iron 60W",c:"Tools",p:21,e:"🔥",d:"Adjustable temperature with fine tip."}
];
const cats=["All",...new Set(products.map(p=>p.c))];
const $=s=>document.querySelector(s);
let cart={},filter="All";

function render(){
  $("#grid").innerHTML=products.filter(p=>filter==="All"||p.c===filter).map((p,i)=>`
   <div class="card" style="animation-delay:${i*60}ms">
     <div class="ico">${p.e}</div><span class="cat">${p.c}</span>
     <h3>${p.n}</h3><p>${p.d}</p>
     <div class="row"><span class="price">$${p.p.toFixed(2)}</span>
     <button class="add" data-id="${p.id}">Add +</button></div></div>`).join("");
  document.querySelectorAll(".card").forEach(tilt);
}
$("#filters").innerHTML=cats.map(c=>`<button class="chip ${c==="All"?"on":""}">${c}</button>`).join("");
$("#filters").onclick=e=>{
  if(!e.target.classList.contains("chip"))return;
  document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));
  e.target.classList.add("on");filter=e.target.textContent;render();
};
$("#grid").onclick=e=>{const b=e.target.closest(".add");if(b)add(+b.dataset.id)};

function tilt(el){
  el.addEventListener("mousemove",e=>{
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
  });
  el.addEventListener("mouseleave",()=>el.style.transform="");
}

function add(id){cart[id]=(cart[id]||0)+1;update();toast(products.find(p=>p.id===id).n+" added");
  const b=$("#cartBtn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
function change(id,d){cart[id]+=d;if(cart[id]<=0)delete cart[id];update()}
function update(){
  const ids=Object.keys(cart);let total=0,n=0;
  $("#items").innerHTML=ids.length?ids.map(id=>{
    const p=products.find(x=>x.id==id),q=cart[id];total+=p.p*q;n+=q;
    return `<div class="it"><span class="e">${p.e}</span><div class="n">${p.n}<small>$${p.p.toFixed(2)}</small></div>
    <div class="q"><button data-id="${id}" data-d="-1">−</button><b>${q}</b><button data-id="${id}" data-d="1">+</button></div></div>`}).join("")
    :'<p class="empty">Your cart is empty 🛒</p>';
  $("#total").textContent="$"+total.toFixed(2);$("#count").textContent=n;
}
$("#items").onclick=e=>{const b=e.target.closest("button[data-id]");if(b)change(+b.dataset.id,+b.dataset.d)};
const open=v=>{$("#drawer").classList.toggle("on",v);$("#shade").classList.toggle("on",v)};
$("#cartBtn").onclick=()=>open(true);$("#close").onclick=()=>open(false);$("#shade").onclick=()=>open(false);
$("#buy").onclick=()=>{if(!Object.keys(cart).length)return toast("Add something first");cart={};update();open(false);toast("Order placed. Thank you! 🎉")};
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),1800)}

const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);
  e.target.querySelectorAll("[data-n]").forEach(count);
}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
function count(el){
  const end=+el.dataset.n,t0=performance.now();
  (function f(t){const k=Math.min((t-t0)/1400,1),v=Math.floor(end*(1-Math.pow(1-k,3)));
    el.textContent=v.toLocaleString()+(k<1?"":"+");if(k<1)requestAnimationFrame(f)})(t0);
}

(function(){
  const c=$("#net"),x=c.getContext("2d");let w,h,pts=[];
  function size(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;
    pts=Array.from({length:Math.min(70,Math.floor(w/18))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
  size();addEventListener("resize",size);
  function loop(){
    x.clearRect(0,0,w,h);
    const col=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#2ee6a6";
    x.fillStyle=col;x.strokeStyle=col;
    pts.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      x.globalAlpha=.7;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
      for(let j=i+1;j<pts.length;j++){
        const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<130){x.globalAlpha=(1-d/130)*.35;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}
      }
    });
    requestAnimationFrame(loop);
  }
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)loop();
})();

render();update();