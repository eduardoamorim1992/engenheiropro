const flows = {
  juros:['?','—','+ R$ 968'],
  fluxo:['− R$ 1.600','+ R$ 880','+ R$ 1.210'],
  investimento:['− R$ 1.000','+ R$ 1.200']
};
export function timeline(id) {
  return flows[id] ? '<div class="time" aria-label="Linha do tempo">'+flows[id].map((value,i)=>`<span><b>Ano ${i}</b>${value}</span>`).join('')+'</div>' : '';
}
const graphNames={limite:'Aproximação ao limite',derivada:'Reta tangente',integral:'Área sob a curva'};
const format = n => n.toLocaleString('pt-BR',{maximumFractionDigits:4});
export function plot(id) {
  if (!graphNames[id]) return '';
  const limit=id==='limite', integral=id==='integral';
  return `<section class="card"><h2>${graphNames[id]}</h2><canvas class="plot" width="480" height="235" id="plot" data-plot="${id}" role="img" aria-label="${graphNames[id]}"></canvas>
  ${limit?'<label for="side">Lado de aproximação</label><select id="side"><option value="-1">Esquerda (x &lt; 2)</option><option value="1">Direita (x &gt; 2)</option></select>':''}
  <label class="answer-label" for="graph-range">${limit?'Distância até x = 2':integral?'Limite superior da integral':'Posição do ponto de tangência'}</label>
  <input type="range" id="graph-range" min="${limit?'.01':integral?'0':'-2'}" max="${limit?'1.5':integral?'3':'2'}" step="${limit?'.01':'.05'}" value="${limit?'.7':integral?'2':'1'}">
  <p class="plot-label" id="graph-output" aria-live="polite"></p></section>`;
}
export function drawGraph(root) {
  const canvas=root.querySelector('#plot');
  if (!canvas) return;
  const id=canvas.dataset.plot, limit=id==='limite', integral=id==='integral';
  const range=root.querySelector('#graph-range'), side=root.querySelector('#side');
  const value=Number(range.value), x=limit?2+Number(side.value)*value:value;
  const f=limit?t=>t+2:t=>t*t;
  const xmin=integral?-.25:-2.5, xmax=limit?4.5:3.25;
  const ymin=-1, ymax=limit?7:10;
  const X=t=>37+415*(t-xmin)/(xmax-xmin), Y=y=>205-182*(y-ymin)/(ymax-ymin);
  const ctx=canvas.getContext('2d');
  const line=(coords,color,width=2)=>{
    ctx.beginPath();
    coords.forEach(([a,b],i)=>i?ctx.lineTo(X(a),Y(b)):ctx.moveTo(X(a),Y(b)));
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
  };
  const sample=(a,b,fn)=>Array.from({length:81},(_,i)=>{const t=a+(b-a)*i/80;return [t,fn(t)];});
  ctx.clearRect(0,0,480,235);
  ctx.font='13px system-ui';ctx.fillStyle='#596078';
  for(let t=Math.ceil(xmin);t<=xmax;t++){
    line([[t,ymin],[t,ymax]],'#e2dff2',1);
    ctx.fillText(t,X(t)-4,221);
  }
  for(let y=0;y<=ymax;y+=2){
    line([[xmin,y],[xmax,y]],'#e2dff2',1);
    ctx.fillText(y,12,Y(y)+4);
  }
  line([[xmin,0],[xmax,0]],'#716981',1);
  line([[0,ymin],[0,ymax]],'#716981',1);
  ctx.save();
  ctx.beginPath();ctx.rect(X(xmin),Y(ymax),415,182);ctx.clip();
  if (integral) {
    ctx.beginPath();ctx.moveTo(X(0),Y(0));
    sample(0,x,f).forEach(([a,b])=>ctx.lineTo(X(a),Y(b)));
    ctx.lineTo(X(x),Y(0));ctx.closePath();ctx.fillStyle='#a38bf68c';ctx.fill();
  }
  if (!limit&&!integral) line([[xmin,2*x*xmin-x*x],[xmax,2*x*xmax-x*x]],'#16755d',2);
  line(sample(xmin,xmax,f),'#5739cb',3);
  function dot(a,b,hollow) {
    ctx.beginPath();ctx.arc(X(a),Y(b),5,0,Math.PI*2);
    ctx.fillStyle=hollow?'#f8f7ff':'#16755d';ctx.fill();
    ctx.strokeStyle=hollow?'#5739cb':'#16755d';ctx.lineWidth=2;ctx.stroke();
  }
  if (limit) dot(2,4,true);
  dot(x,f(x),false);
  ctx.restore();
  root.querySelector('#graph-output').textContent=limit?`x = ${format(x)} · f(x) = ${format(f(x))} · lacuna em (2, 4)`:integral?`De 0 a ${format(x)} · área = ${format(x**3/3)}`:`x = ${format(x)} · f(x) = ${format(f(x))} · inclinação = ${format(2*x)}`;
}
