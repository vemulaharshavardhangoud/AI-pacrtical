
const main=document.querySelector('main');
const meta=[
 ['✳','#e5efbc','Rational agents, PEAS and state spaces.'],
 ['⌘','#f9d9b9','Heuristics, A*, minimax and game trees.'],
 ['⊨','#dfdcef','Logic, resolution and expert systems.'],
 ['⊞','#d0e8e2','Constraint propagation, STRIPS and action plans.'],
 ['∿','#d9e6f3','Bayesian reasoning, hidden states and policies.'],
 ['⋈','#f4dedf','Classifiers, neural networks and responsible deployment.']
];
function read(key, fallback, box=localStorage){try{return JSON.parse(box.getItem('atlas-v1-'+key))??fallback}catch{return fallback}}
function write(key,value,box=localStorage){try{box.setItem('atlas-v1-'+key,JSON.stringify(value))}catch{}}
const saved=new Set(read('saved',[])),done=new Set(read('done',[]));
let test=read('session',null,sessionStorage);
const pad=n=>String(n).padStart(2,'0');
const id=(u,l)=>`${u}.${l}`;
const unitLink=i=>`#unit/${i+1}`;
const lessonLink=(i,j)=>`#lesson/${i+1}/${j+1}`;
const checked=(i,j)=>done.has(id(i,j));
function next(){for(let i=0;i<units.length;i++)for(let j=0;j<units[i].pages.length;j++)if(!checked(i,j))return lessonLink(i,j);return lessonLink(0,0)}
function book(){return `<div class="art" aria-hidden="true"><i class="tab"></i><div class="book"><small>RECALL ATLAS / 01AI0511</small><strong>AI</strong><span class="contour"></span></div></div>`}
function card(i){const u=units[i];return `<article class="unit"><span class="glyph" aria-hidden="true" style="--tone:${meta[i][1]}">${meta[i][0]}</span><button class="bookmark" data-save="${i}" aria-label="${saved.has(i)?'Unsave':'Save'} ${u.name}" aria-pressed="${saved.has(i)}"><i class="bm"></i></button><span class="unitno">Unit ${pad(i+1)}</span><h3><a href="${unitLink(i)}">${u.name}</a></h3><p>${meta[i][2]}</p><div class="cardfoot">3 lessons · ${u.pages.filter((_,j)=>checked(i,j)).length}/3 completed</div></article>`}
function library(onlySaved){
 const completed=done.size;
 main.innerHTML=(onlySaved?`<div class="crumb">Study library / Saved</div><div class="inner"><h1>Saved units</h1><p class="intro">Your bookmarks on this device.</p></div>`:
 `<div class="crumb">Study library &nbsp;/&nbsp; Semester 05</div><section class="hero"><div class="heroleft"><div class="kicker">Course 01AI0511</div><h1>Artificial<br><em>Intelligence</em></h1><p>Study notes, worked examples and practice questions for Marwadi CSE (AI &amp; ML).</p><div class="actions"><a class="button" href="${next()}">${completed===0?'Start studying':completed===18?'Review lessons':'Continue studying'}</a><a class="ghost" href="#mock">Take a mock test</a></div></div>${book()}</section><div class="coursebar"><span>6 units &nbsp;·&nbsp; 18 lessons &nbsp;·&nbsp; 18 practice questions</span><span class="progress"><span class="meter"><i style="width:${completed/18*100}%"></i></span>${completed}/18 completed</span></div>`)+
 `<section><div class="sectionhead"><h2>${onlySaved?'Bookmarks':'Course units'}</h2><label class="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search units" placeholder="Find a topic…"></label></div><div class="grid" id="cards"></div><p class="empty" id="empty" hidden></p></section>`;
 const input=main.querySelector('input');
 function filter(){const term=input.value.trim().toLowerCase();const ids=units.map((_,i)=>i).filter(i=>(!onlySaved||saved.has(i))&&[units[i].name,meta[i][2],...units[i].pages.map(p=>p.title)].join(' ').toLowerCase().includes(term));main.querySelector('#cards').innerHTML=ids.map(card).join('');const e=main.querySelector('#empty');e.hidden=!!ids.length;e.textContent=!saved.size&&onlySaved?'Use the bookmark on a unit to save it here.':'No matching units. Try a topic such as search or planning.'}
 input.oninput=filter;filter();
 main.querySelector('#cards').onclick=e=>{const b=e.target.closest('[data-save]');if(!b)return;const i=Number(b.dataset.save);saved.has(i)?saved.delete(i):saved.add(i);write('saved',[...saved]);filter();(main.querySelector(`[data-save="${i}"]`)||input).focus()};
}
function unit(i){const u=units[i];main.innerHTML=`<section class="inner"><a class="back" href="#library">Study library</a><div class="kicker">Unit ${pad(i+1)}</div><h1>${u.name}</h1><p class="intro">${u.full}</p><div class="list">${u.pages.map((p,j)=>`<a class="item" href="${lessonLink(i,j)}"><span class="num">${pad(j+1)}</span><b>${p.title}</b><small>${checked(i,j)?'Completed':'Read'}</small></a>`).join('')}</div><div class="actions"><button class="button" id="practice">Practise this unit</button></div></section>`;main.querySelector('#practice').onclick=()=>start(i)}
function lesson(i,j){const u=units[i],p=u.pages[j];const nextUrl=j<2?lessonLink(i,j+1):i<5?unitLink(i+1):'#mock';main.innerHTML=`<section class="inner"><a class="back" href="${unitLink(i)}">${u.name}</a><div class="kicker">Unit ${pad(i+1)} · Lesson ${j+1} of 3</div><h1>${p.title}</h1><article class="reader">${p.body}</article><div class="actions"><button class="button" id="mark" aria-pressed="${checked(i,j)}">${checked(i,j)?'Completed ✓':'Mark as complete'}</button><a class="ghost" href="${nextUrl}">${j<2?'Next lesson':i<5?'Next unit':'Take mock test'}</a></div></section>`;main.querySelector('#mark').onclick=e=>{const k=id(i,j);done.has(k)?done.delete(k):done.add(k);write('done',[...done]);e.target.textContent=checked(i,j)?'Completed ✓':'Mark as complete';e.target.setAttribute('aria-pressed',checked(i,j))}}
function shuffle(entries){let a=[...entries];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function saveTest(){write('session',test,sessionStorage)}
function start(i){const pool=i==null?shuffle(questions.flatMap((q,u)=>shuffle(q.map((_,j)=>[u,j])).slice(0,2))):shuffle(questions[i].map((_,j)=>[i,j]));test={pool,answers:[],i:0,unit:i??null};saveTest();if(location.hash==='#test')render();else location.hash='test'}
function mock(){main.innerHTML=`<section class="inner"><a class="back" href="#library">Study library</a><div class="kicker">Practice · All units</div><h1>Mock test</h1><p class="intro">Answer 12 original multiple-choice questions, two from each unit. Work at your own pace, then review your score and explanations.</p><div class="actions">${test&&test.i<test.pool.length?'<a class="button" href="#test">Resume practice</a>':''}<button class="ghost" id="start">Start a new mock</button></div></section>`;main.querySelector('#start').onclick=()=>start(null)}
function examination(){
 if(!test){mock();return}
 const {pool,answers,i}=test,title=test.unit==null?'Mock test':units[test.unit].name;
 if(i>=pool.length){const n=pool.filter(([u,j],k)=>answers[k]===questions[u][j][2]).length;main.innerHTML=`<section class="inner"><a class="back" href="#library">Study library</a><div class="kicker">${title} · Results</div><h1>Your score</h1><p class="score">${n} / ${pool.length}</p><div class="quiz">${pool.map(([u,j],k)=>{const [q,opts,a,why]=questions[u][j];return `<div class="review"><small>${answers[k]===a?'Correct':'Review'} · Unit ${u+1}</small><h3>${q}</h3><p>Your choice: ${opts[answers[k]]}</p><b>Answer: ${opts[a]}</b><p>${why}</p><a href="${unitLink(u)}">Review unit ${u+1}</a></div>`}).join('')}</div><div class="actions"><button class="button" id="retry">Practise again</button></div></section>`;main.querySelector('#retry').onclick=()=>start(test.unit);return}
 const [u,j]=pool[i], [q,opts]=questions[u][j];
 main.innerHTML=`<section class="inner"><a class="back" href="#mock">Practice overview</a><div class="kicker">Question ${i+1} of ${pool.length} · Unit ${u+1}</div><h1>${title}</h1><form class="quiz"><h3 id="prompt">${q}</h3><div class="choices" role="radiogroup" aria-labelledby="prompt">${opts.map((o,k)=>`<label class="choice"><input type="radio" required name="answer" value="${k}">${o}</label>`).join('')}</div><button class="button" type="submit">${i===pool.length-1?'See my results':'Submit answer'}</button></form></section>`;
 main.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);if(!f.has('answer'))return;test.answers.push(Number(f.get('answer')));test.i++;saveTest();render()}
}
function render(){const [key,num,sub]=location.hash.slice(1).split('/'),i=Number(num)-1,j=Number(sub)-1;
 document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+(key==='saved'?'saved':key==='mock'||key==='test'?'mock':'library');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(key==='saved')library(true);else if(key==='mock')mock();else if(key==='test')examination();else if(key==='unit'&&units[i])unit(i);else if(key==='lesson'&&units[i]?.pages[j])lesson(i,j);else library(false);
 document.title=(main.querySelector('h1')?.textContent.replace('ArtificialIntelligence','Artificial Intelligence')||'Study library')+' · Recall Atlas';window.scrollTo(0,0);
}
for (const [key,url] of [['support',supportUrl],['workbook',workbookUrl]]){try{const u=new URL(url);if(u.protocol==='https:'){let a=document.getElementById(key);a.href=u.href;a.hidden=false}}catch{}}
window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true})});render();

