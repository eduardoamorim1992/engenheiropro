import {courses} from './content.js';
import {grade} from './math.js';
import {drawGraph, plot, timeline} from './visual.js';

const key = 'meu-tutor-v1';
const defaults = () => ({version:1,current:['eco','juros',0,false], records:{}, errors:[], plans:{}, exams:{}, diagnoses:{}});
function read() {
  try { return {...defaults(), ...JSON.parse(localStorage.getItem(key))}; } catch { return defaults(); }
}
let state = read();
const main = document.querySelector('main');
const nav = document.querySelector('#nav');
let noticeTimer;
function notify(message) {
  const notice = document.querySelector('#notice');
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>notice.textContent='',3500);
}
function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); } catch { notify('Não foi possível gravar neste navegador. Exporte um backup.'); }
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = (label, action, primary=false) => `<button type="button" class="btn ${primary?'primary':''}" data-action="${action}">${label}</button>`;
const link = (label, url, primary=false) => `<a class="btn ${primary?'primary':''}" href="#${url}">${label}</a>`;
const intro = (title,desc,tag='') => `<div class="intro">${tag?'<div class="eyebrow">'+tag+'</div>':''}<h1>${title}</h1><p>${desc}</p></div>`;
const list = steps => '<ol class="steps">'+steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>';
const course = id => courses.find(c=>c.id===id);
const lesson = (c,id) => c?.lessons.find(l=>l.id===id);
const path = (c,l,i=0,v=false) => `aula/${c.id}/${l.id}/${i}${v?'/nova':''}`;
const recKey = (c,l,i,v) => [c.id,l.id,i,v?'nova':'original'].join('/');
const resolved = (c,l) => l.questions.every((_,i)=>[false,true].some(v=>state.records[recKey(c,l,i,v)]?.solved));
const completion = c => c.lessons.filter(l=>resolved(c,l)).length;
const plan = c => state.plans[c.id] ||= {date:c.id==='eco'?'2026-12-04':'',minutes:35,topics:[],agenda:[]};
function localDate(date) {
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
const brDate = s => s ? s.split('-').reverse().join('/') : 'Sem data marcada';

function courseCard(c) {
  const count=completion(c);
  return `<article class="card"><div class="icon ${c.id==='calc'?'teal':''}" aria-hidden="true">${c.id==='calc'?'∫':'%'}</div>
  <h3>${c.name}</h3><p class="muted">${c.desc}</p><div class="progress" role="progressbar" aria-label="Aulas concluídas" aria-valuenow="${count}" aria-valuemin="0" aria-valuemax="${c.lessons.length}"><span style="width:${count/c.lessons.length*100}%"></span></div>
  <span class="tag">${count} de ${c.lessons.length} aulas concluídas</span><div class="actions">${link('Abrir disciplina','disciplina/'+c.id)}</div></article>`;
}
function home() {
  const [id,lid,index,v]=state.current;
  const c=course(id)||courses[0];
  const l=lesson(c,lid)||c.lessons[0];
  const records=Object.values(state.records);
  const completed=courses.reduce((n,item)=>n+completion(item),0);
  return intro('Seu painel de estudo','Revise conceitos, pratique e acompanhe seu progresso.','ENGENHARIA MECÂNICA')+
    `<section class="hero"><div class="eyebrow">CONTINUAR ESTUDO</div><h2>${l.title}</h2><p>${c.name} · Questão ${Number(index)+1}</p>${link(records.length?'Retomar aula':'Começar aula',path(c,l,index,v))}</section>
    <div class="grid stats"><div class="card stat"><strong>${completed}</strong><span>Aulas concluídas</span></div><div class="card stat"><strong>${records.filter(r=>r.solo).length}</strong><span>Resoluções sem ajuda</span></div><div class="card stat"><strong>${state.errors.filter(e=>!e.reviewed).length}</strong><span>Erros para revisar</span></div></div>
    <div class="section-head"><h2>Disciplinas</h2></div><div class="grid">${courses.map(courseCard).join('')}</div>
    <div class="section-head"><h2>Agenda de prova</h2></div><div class="list">${courses.map(c=>`<a class="row" href="#agenda/${c.id}"><strong>${c.name}</strong><small>${brDate(plan(c).date)} · Editar agenda</small></a>`).join('')}</div>`;
}
function discipline(c) {
  return `<a class="back" href="#disciplinas">Todas as disciplinas</a>`+intro(c.name,c.desc,c.tag)+
    `<div class="card"><h2>Escolha seu ponto de partida</h2><p class="muted">Faça o diagnóstico ou abra qualquer aula da trilha.</p><div class="actions">${link('Fazer diagnóstico','diagnostico/'+c.id,true)}${link('Planejar prova','agenda/'+c.id)}${link('Fazer simulado','prova/'+c.id)}</div></div>
    <h2>Trilha de aulas</h2><div class="list">${c.lessons.map(l=>`<a class="row" href="#${path(c,l)}"><strong>${l.title}</strong><small>${resolved(c,l)?'Concluída':l.questions.length+' '+(l.questions.length===1?'questão':'questões')}</small></a>`).join('')}</div>`;
}
function practiceQuestion(l,index,variation) {
  const original=l.questions[index];
  if (!variation) return original;
  return {...original.variant,reason:original.reason,
    inputs:original.reason==='discount'?[1452,1.1,2]:undefined,
    focus:original.reason==='factor'?'x × 4 = 4x e 4 × x = 4x. Esses são os dois produtos cruzados. Somamos 4x + 4x = 8x.':undefined};
}
function response(q, id, value='',label='Sua resposta') {
  const choosing=q.choices;
  return `<label class="answer-label" for="${id}">${label}</label>`+(choosing?
    `<select id="${id}" name="answer" required><option value="">Selecione</option>${choosing.map(opt=>`<option value="${esc(opt)}" ${opt===value?'selected':''}>${esc(opt)}</option>`).join('')}</select>`:
    `<textarea id="${id}" name="answer" required maxlength="1800" spellcheck="false" placeholder="Escreva a resposta ou a conta, uma operação por linha.">${esc(value)}</textarea>`);
}
function showFeedback(result) {
  const first = result.correct ? 'Resultado correto.' : 'Confira o resultado.';
  const reasoning = result.reasoning === true ? ' A operação ou o formato solicitado também está correto.' : '';
  return `<div class="feedback ${result.passed?'good':''}"><strong>${first}${reasoning}</strong>${result.passed?'':`<p>${esc(result.adjustment)}</p>`}</div>`;
}
let mode;
function lessonPage(c,l,index,variation) {
  mode={c,l,index,variation};
  state.current=[c.id,l.id,index,variation];
  const id=recKey(c,l,index,variation);
  const record=state.records[id] ||= {attempts:[],help:[],draft:''};
  save();
  const q=practiceQuestion(l,index,variation);
  const next = index+1<l.questions.length ? path(c,l,index+1) :
    (c.lessons[c.lessons.indexOf(l)+1] ? path(c,c.lessons[c.lessons.indexOf(l)+1]) : 'prova/'+c.id);
  return `<a class="back" href="#disciplina/${c.id}">${c.name}</a>`+intro(l.title,l.idea,'AULA')+
  `<div class="lesson-grid"><div><section class="card"><h2>Exemplo resolvido</h2>${timeline(l.id)}${list(l.example)}</section>${plot(l.id)}</div>
    <section class="card exercise"><div class="eyebrow">${variation?'NOVA QUESTÃO':'PRÁTICA GUIADA'}</div><h2>Questão ${index+1} de ${l.questions.length}</h2><p>${esc(q.prompt)}</p>
    <form id="study-form" class="fields">${response(q,'answer',record.draft)}<div class="actions"><button class="btn primary">Corrigir resposta</button></div></form>
    <div id="feedback" aria-live="polite">${record.attempts.length?showFeedback(record.attempts.at(-1).result):''}</div>
    <div class="actions answer-tools">${btn('Quero uma dica','hint')}${btn('Travei nesse passo','stuck')}${btn('Explique só esta parte','focus')}${btn('Ver resolução','solution')}</div>
    <div id="help-box" aria-live="polite"></div>
    <div id="advance" ${record.solved?'':'hidden'}><div class="actions">${link('Próxima aplicação',next,true)}${variation?'':link('Praticar com novos números',path(c,l,index,true))}</div>
    <div class="actions">${btn('Consegui sozinho','level/solo')}${btn('Consegui com ajuda','level/help')}${btn('Preciso revisar','level/review')}</div><p id="practice-level" class="plot-label">${levelLabel(record.level)}</p></div></section></div>`;
}
const levelLabel = value => ({solo:'Marcada como: consegui sozinho.',help:'Marcada como: consegui com ajuda.',review:'Marcada para revisar.'}[value] || '');
function remember(c,l,index,variation,raw,result,source) {
  const uid=recKey(c,l,index,variation);
  if (result.passed) return;
  const entry={uid,cid:c.id,lid:l.id,index,variation,raw,adjustment:result.adjustment,source};
  const existing=state.errors.findIndex(e=>e.uid===uid && e.source===source && !e.reviewed);
  if (existing<0) state.errors.unshift(entry);
  else state.errors[existing]=entry;
}
function errorPage() {
  return intro('Caderno de erros','Revise o primeiro ajuste e tente uma versão da questão.')+
    (state.errors.length?state.errors.map((e,i)=>{
      const c=course(e.cid), l=lesson(c,e.lid);
      if (!l?.questions[e.index]) return '';
      return `<article class="card result-list"><div class="meta"><span>${esc(e.source)}</span>${e.reviewed?'<span>Revisado</span>':''}</div><h2>${l.title}</h2>
      <p>${esc(practiceQuestion(l,e.index,e.variation).prompt)}</p><strong>Sua resposta</strong><pre>${esc(e.raw||'Em branco')}</pre><strong>Primeiro ajuste</strong><p>${esc(e.adjustment)}</p>
      <div class="actions">${link('Tentar questão de revisão',path(c,l,e.index,!e.variation),true)}${e.reviewed?'':btn('Marcar como revisado','review/'+i)}</div></article>`;
    }).join(''):'<div class="card"><h2>Nenhum erro registrado</h2><p>As questões que precisarem de ajuste vão aparecer aqui.</p>'+link('Abrir disciplinas','disciplinas')+'</div>');
}

function examItems(c, diagnostic) {
  const all=c.lessons.flatMap(l=>l.questions.map((_,i)=>({l,i})));
  if (!diagnostic) return all;
  const ids=c.id==='eco'?['economia','micro','juros','fluxo']:['base','fatoracao','limite','derivada'];
  return ids.map(id=>({l:lesson(c,id),i:0}));
}
function examPage(c,diagnostic) {
  const bag=diagnostic?state.diagnoses:state.exams;
  const entry=bag[c.id] ||= {answers:[],index:0};
  const items=examItems(c,diagnostic);
  mode={c,diagnostic,entry,items};
  const title=diagnostic?'Diagnóstico':'Simulado';
  const introHtml=`<a class="back" href="#disciplina/${c.id}">${c.name}</a>`+intro(title+' de '+c.name,diagnostic?'As respostas orientam a escolha da primeira aula.':'Responda uma questão por vez. A correção aparece no final.');
  if (entry.done) {
    const results=items.map(({l,i},n)=>grade(entry.answers[n]||'',practiceQuestion(l,i,!diagnostic)));
    const start=items[results.findIndex(r=>!r.passed)]?.l;
    return introHtml+`<div class="card"><h2>${results.filter(r=>r.passed).length} de ${items.length} respostas completas</h2>
      ${diagnostic?`<p>${start?'Ponto de partida sugerido: '+start.title:'Você pode avançar para exercícios mistos no simulado.'}</p>`:''}
      <div class="actions">${start?link('Estudar '+start.title,path(c,start),true):link(diagnostic?'Abrir simulado':'Voltar à trilha',diagnostic?'prova/'+c.id:'disciplina/'+c.id,true)}${link('Ver caderno de erros','erros')}${btn('Refazer '+title.toLowerCase(),'restart')}</div></div>
      ${items.map(({l,i},n)=>{const q=practiceQuestion(l,i,!diagnostic);return `<article class="card result-list"><h3>${n+1}. ${l.title}</h3><p>${esc(q.prompt)}</p><strong>Sua resposta</strong><pre>${esc(entry.answers[n]||'Em branco')}</pre>${showFeedback(results[n])}<details><summary>Ver resolução</summary>${list(q.steps)}</details></article>`;}).join('')}`;
  }
  const {l,i}=items[entry.index];
  const q=practiceQuestion(l,i,!diagnostic);
  return introHtml+`<section class="card exercise"><div class="eyebrow">QUESTÃO ${entry.index+1} DE ${items.length}</div><h2>${l.title}</h2><p>${esc(q.prompt)}</p><form id="exam-form" class="fields">
    ${response(q,'exam-answer',entry.answers[entry.index])}<div class="actions">${entry.index?btn('Questão anterior','exam-back'):''}
    <button class="btn primary" formnovalidate>${entry.index===items.length-1?'Entregar para corrigir':'Salvar e avançar'}</button></div></form></section>`;
}

function agendaPage(c) {
  mode={c};
  const p=plan(c);
  return `<a class="back" href="#disciplina/${c.id}">${c.name}</a>`+intro('Agenda de prova','Escolha a data, os minutos por dia e os temas. Depois edite as sessões geradas.')+
  `<section class="card"><form id="agenda-form" class="fields"><div class="grid">
    <label>Data da prova<input type="date" name="date" value="${esc(p.date)}" required></label>
    <label>Minutos disponíveis por dia<input type="number" min="5" max="600" name="minutes" value="${p.minutes}" required></label></div>
    <fieldset class="checkboxes"><legend>Temas cobrados</legend>${c.lessons.map(l=>`<label><input type="checkbox" name="topics" value="${l.id}" ${p.topics.includes(l.id)?'checked':''}>${l.title}</label>`).join('')}</fieldset><div class="actions"><button class="btn primary" value="generate">Gerar agenda</button><button class="btn" value="save">Salvar dados da prova</button></div>
    </form></section><h2>Sessões de estudo</h2><div class="list">${p.agenda.map((item,i)=>`<article class="card fields"><label>Data<input type="date" data-agenda="${i}/date" value="${esc(item.date)}"></label><label>Atividade<input class="agenda-input" data-agenda="${i}/task" value="${esc(item.task)}" maxlength="250"></label><label>Minutos<input type="number" data-agenda="${i}/minutes" min="1" max="600" value="${item.minutes}"></label><label><span><input type="checkbox" data-agenda="${i}/done" ${item.done?'checked':''}> Concluída</span></label><div>${btn('Remover sessão','remove/'+i)}</div></article>`).join('')||'<p class="muted">A agenda ainda está vazia.</p>'}</div>
    ${btn('Adicionar sessão','add-session')}`;
}
function makeAgenda(c,p) {
  const today=new Date(); today.setHours(0,0,0,0);
  const end=new Date(p.date+'T00:00:00');
  if (end<today) return null;
  const days=Math.max(1,Math.round((end-today)/86400000));
  const topics=c.lessons.filter(l=>!p.topics.length||p.topics.includes(l.id));
  const tasks=[...topics.map(l=>'Aula · '+l.title),'Revisão · Caderno de erros','Simulado · '+c.name];
  const count=Math.min(days,tasks.length);
  const groups=Array.from({length:count},()=>[]);
  tasks.forEach((task,i)=>groups[Math.floor(i*count/tasks.length)].push(task));
  return groups.map((group,i)=>{
    const date=new Date(today);
    date.setDate(today.getDate()+Math.floor(i*(days-1)/Math.max(1,count-1)));
    return {date:localDate(date),task:group.join(' / '),minutes:p.minutes,done:false};
  });
}

const pages=[['inicio','⌂','Continuar estudo'],['disciplinas','▤','Disciplinas'],['erros','▧','Caderno de erros'],['simulado','◷','Simulado']];
function render(move=false) {
  const [page='inicio',id,lid,rawIndex,v]=(location.hash.slice(1)||'inicio').split('/');
  const c=course(id);
  const l=lesson(c,lid);
  const index=Number(rawIndex||0);
  mode=null;
  const active=page==='prova'?'simulado':(['aula','disciplina','agenda','diagnostico'].includes(page)?'disciplinas':page);
  nav.innerHTML=pages.map(([route,icon,label])=>`<a class="nav-link ${route===active?'active':''}" href="#${route}" ${route===active?'aria-current="page"':''}><b aria-hidden="true">${icon}</b>${label}</a>`).join('');
  if (page==='aula' && l?.questions[index]) main.innerHTML=lessonPage(c,l,index,v==='nova');
  else if (page==='disciplina'&&c) main.innerHTML=discipline(c);
  else if (page==='agenda'&&c) main.innerHTML=agendaPage(c);
  else if ((page==='prova'||page==='diagnostico')&&c) main.innerHTML=examPage(c,page==='diagnostico');
  else if (page==='disciplinas') main.innerHTML=intro('Disciplinas','Escolha sua trilha e pratique no seu ritmo.')+'<div class="grid">'+courses.map(courseCard).join('')+'</div>';
  else if (page==='erros') main.innerHTML=errorPage();
  else if (page==='simulado') main.innerHTML=intro('Simulado','Escolha uma disciplina para praticar nas condições de prova.')+'<div class="grid">'+courses.map(c=>`<article class="card"><h2>${c.name}</h2><p>${examItems(c,false).length} questões com correção ao final.</p>${link(state.exams[c.id]?.done?'Ver resultado':state.exams[c.id]?'Retomar simulado':'Iniciar simulado','prova/'+c.id,true)}</article>`).join('')+'</div>';
  else main.innerHTML=home();
  drawGraph(main);
  if (move) {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
}

const studyRecord = ({c,l,index,variation}) => state.records[recKey(c,l,index,variation)];
main.addEventListener('input', e=>{
  if (['graph-range','side'].includes(e.target.id)) return drawGraph(main);
  if (e.target.id==='answer') studyRecord(mode).draft=e.target.value;
  else if (e.target.id==='exam-answer') mode.entry.answers[mode.entry.index]=e.target.value;
  else if (e.target.dataset.agenda) {
    const [i,field]=e.target.dataset.agenda.split('/');
    if (field==='minutes'&&!e.target.validity.valid) return;
    plan(mode.c).agenda[i][field]=field==='done'?e.target.checked:field==='minutes'?Number(e.target.value):e.target.value;
  } else return;
  save();
});
main.addEventListener('submit', e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  if (e.target.id==='study-form') {
    const {c,l,index,variation}=mode;
    const record=studyRecord(mode);
    const raw=String(data.get('answer')||'').trim();
    if (!raw) return notify('Escreva uma resposta para corrigir.');
    const result=grade(raw,practiceQuestion(l,index,variation));
    record.attempts.push({raw,result,at:new Date().toISOString()});
    record.draft=raw;
    if (result.passed) {
      record.solved=true;
      record.solo ||= record.help.length===0;
      record.level ||= record.solo?'solo':'help';
      main.querySelector('#advance').hidden=false;
      main.querySelector('#practice-level').textContent=levelLabel(record.level);
      const alternate=recKey(c,l,index,!variation);
      state.errors.filter(item=>item.uid===alternate).forEach(item=>item.reviewed=true);
    }
    remember(c,l,index,variation,raw,result,'Estudo');
    main.querySelector('#feedback').innerHTML=showFeedback(result);
    save();
  } else if (e.target.id==='exam-form') {
    const {c,diagnostic,entry,items}=mode;
    entry.answers[entry.index]=String(data.get('answer')||'');
    if (entry.index===items.length-1) {
      entry.done=true;
      items.forEach(({l,i},n)=>{
        const raw=entry.answers[n]||'';
        remember(c,l,i,!diagnostic,raw,grade(raw,practiceQuestion(l,i,!diagnostic)),diagnostic?'Diagnóstico':'Simulado');
      });
    } else entry.index++;
    save();
    render(true);
  } else if (e.target.id==='agenda-form') {
    const p=plan(mode.c);
    p.date=String(data.get('date'));
    p.minutes=Number(data.get('minutes'));
    p.topics=data.getAll('topics');
    if (e.submitter?.value==='generate') {
      const agenda=makeAgenda(mode.c,p);
      if (agenda) p.agenda=agenda;
      else notify('Escolha a data de hoje ou uma data futura para gerar sessões.');
    }
    save();
    render();
  }
});
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-action]');
  if (!button) return;
  const [action,param]=button.dataset.action.split('/');
  if (action==='export') {
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    const a=document.createElement('a');
    a.href=url;
    a.download='meu-tutor-backup.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    return;
  }
  if (action==='review') {
    state.errors[Number(param)].reviewed=true;
    save();
    return render();
  }
  if (['restart','exam-back'].includes(action)) {
    const {c,diagnostic,entry}=mode;
    if (action==='restart') delete (diagnostic?state.diagnoses:state.exams)[c.id];
    else entry.index--;
    save();
    return render(true);
  }
  if (['remove','add-session'].includes(action)) {
    const p=plan(mode.c);
    if (action==='remove') p.agenda.splice(Number(param),1);
    else p.agenda.push({date:localDate(new Date()),task:'Revisão',minutes:p.minutes,done:false});
    save();
    return render();
  }
  const record=studyRecord(mode);
  if (action==='level') {
    record.level=param;
    if (param==='review') remember(mode.c,mode.l,mode.index,mode.variation,record.draft,{passed:false,adjustment:'Refaça a questão e explique a primeira operação.'},'Revisão');
    main.querySelector('#practice-level').textContent=levelLabel(param);
    return save();
  }
  const {c,l,index,variation}=mode;
  const q=practiceQuestion(l,index,variation);
  const box=main.querySelector('#help-box');
  record.help.push({action,at:new Date().toISOString()});
  save();
  if (action==='solution') {
    box.innerHTML=`<div class="feedback info"><strong>Resolução</strong>${list(q.steps)}<div class="actions">${link('Tentar outra questão',path(c,l,index,!variation),true)}</div></div>`;
  } else if (action==='focus' && q.focus) {
    box.innerHTML=`<div class="feedback info"><strong>Termo do meio</strong><p>${esc(q.focus)}</p></div>`;
  } else if (action==='focus' || action==='stuck') {
    box.innerHTML=`<div class="feedback info"><label for="focus-step">Qual operação você quer revisar?</label><select id="focus-step">
      ${q.steps.map((_,n)=>`<option value="${n}">Passo ${n+1}</option>`).join('')}</select><p id="focus-output">${esc(q.steps[0])}</p></div>`;
    box.querySelector('select').onchange=event=>box.querySelector('#focus-output').textContent=q.steps[Number(event.target.value)];
  } else box.innerHTML=`<div class="feedback info"><strong>Dica</strong><p>${esc(q.steps[0])}</p></div>`;
});

function validBackup(value) {
  const object = x => x && typeof x==='object' && !Array.isArray(x);
  const text = x => typeof x==='string';
  const count = x => Number.isInteger(x) && x>=0;
  const result = r => object(r) && typeof r.correct==='boolean' && typeof r.passed==='boolean' && text(r.adjustment);
  if (!object(value) || value.version!==1 || !Array.isArray(value.current) || value.current.length!==4) return false;
  const [cid,lid,i,v]=value.current;
  if (!count(i) || typeof v!=='boolean' || !lesson(course(cid),lid)?.questions[i]) return false;
  return object(value.records) && Object.values(value.records).every(r=>object(r)&&text(r.draft)&&Array.isArray(r.help)&&Array.isArray(r.attempts)&&r.attempts.every(a=>object(a)&&text(a.raw)&&result(a.result))) &&
    Array.isArray(value.errors) && value.errors.every(e=>object(e)&&text(e.uid)&&text(e.raw)&&text(e.adjustment)&&text(e.source)&&count(e.index)&&lesson(course(e.cid),e.lid)?.questions[e.index]) &&
    object(value.plans) && Object.values(value.plans).every(p=>object(p)&&text(p.date)&&count(p.minutes)&&Array.isArray(p.topics)&&p.topics.every(text)&&Array.isArray(p.agenda)&&p.agenda.every(a=>object(a)&&text(a.date)&&text(a.task)&&count(a.minutes))) &&
    ['exams','diagnoses'].every(bag=>object(value[bag])&&Object.entries(value[bag]).every(([id,e])=>course(id)&&object(e)&&count(e.index)&&e.index<examItems(course(id),bag==='diagnoses').length&&Array.isArray(e.answers)&&e.answers.every(a=>a===null||text(a))));
}
document.querySelector('#import').addEventListener('change',async e=>{
  const file=e.target.files[0];
  if (!file) return;
  try {
    if (file.size>10_000_000) throw Error();
    const backup=JSON.parse(await file.text());
    if (!validBackup(backup)) throw Error();
    if (!confirm('Substituir o progresso local pelo conteúdo deste backup?')) return;
    state=backup;
    save();
    if (location.hash==='#inicio') render(true);
    else location.hash='inicio';
    notify('Backup importado.');
  } catch { notify('Selecione um backup válido deste aplicativo.'); }
  finally { e.target.value=''; }
});
let installEvent;
const installButton=document.querySelector('#install');
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  installEvent=e;
  installButton.hidden=false;
});
installButton.addEventListener('click',async ()=>{
  if (!installEvent) return;
  await installEvent.prompt();
  installEvent=null;
  installButton.hidden=true;
});
window.addEventListener('appinstalled',()=>{installButton.hidden=true;});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
window.addEventListener('hashchange',()=>render(true));
render();
