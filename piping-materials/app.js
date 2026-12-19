'use strict';
const $ = (sel,el=document)=>el.querySelector(sel);
const $$ = (sel,el=document)=>Array.from(el.querySelectorAll(sel));
const main=$('main'), popup=$('#popup');
const icons={
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 stack:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5M2 16l10 5 10-5',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l6-6m0 0V3l3-1v3l-3 1',
 save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.3L5 21V4a1 1 0 0 1 1-1z',
 search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM16 16l5 5',
 arrow:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7 7-7-7 7-7',
 right:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7',
 done:'m4 12 5 5L20 6',close:'m6 6 12 12M18 6 6 18',
 check:'M22 12a10 10 0 1 1-3-7M7 11l5 5 9-12',
 plus:'M5 12h14M12 5v14',ext:'M10 5H5v14h14v-5M13 4h7v7m0-7L10 14',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.4M3 12h.4M3 18h.4',
 level:'M5 19v-4m6 4V9m6 10V4', rewind:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
 ruler:'M2 15 15 2l7 7L9 22zM6 11l3 3m0-6 2 2m1-5 3 3',
 file:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 11v5m0-9v.4',
 lamp:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4',
 tool:'M7 3h10M10 3v6l-7 10q0 2 2 2h14q2 0 2-2L14 9V3M7 14h10'
};
function icon(name,w=20){return `<svg class="icon" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`}
function textFormat(s){return s.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}
function number(i){return String(i).padStart(2,'0')}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
function grid(rows){return '<div class="tablebox"><table>'+rows.map((r,i)=>'<tr>'+r.map(v=>i?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table></div>'}
function outside(url,label){return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('ext',15)}</a>`}
function sourceList(keys){
 return '<div class="links">'+keys.split(' ').map(k=>outside(links[k],reading[k]||guide.filter(g=>g[0]===k).map(g=>g[1]).join(' · '))).join('')+'</div>'
}
// Embedded browser checks use isolated keys and never overwrite a learner’s results.
const testMode=window.self!==window.top && new URLSearchParams(location.search).get('check');
const storageKey='pipewise-materials-v1'+(testMode?'-test':'');
function storage(){if(testMode==='blocked')throw Error('Simulated storage restriction');return localStorage}
let localOK=true, state={stars:[],checks:{},last:0,best:0,played:false};
try{Object.assign(state,JSON.parse(storage().getItem(storageKey)||'{}'))}catch{localOK=false}
function persist(){try{storage().setItem(storageKey,JSON.stringify(state))}catch{localOK=false}}
function mastered(i){return [0,1].every(q=>state.checks[i+'-'+q])}
function total(){return lessons.filter((_,i)=>mastered(i)).length}
function nextIn(c){let start=c*3;return [start,start+1,start+2].find(i=>!mastered(i))??start}
function resume(){
 if(!mastered(state.last))return state.last;
 const n=lessons.findIndex((_,i)=>i>state.last&&!mastered(i));
 return n>=0?n:Math.max(0,lessons.findIndex((_,i)=>!mastered(i)))
}
function bar(value,max){return `<span class="track" role="progressbar" aria-label="Lessons completed" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}"><i style="width:${value/max*100}%"></i></span>`}
function isSaved(id){return state.stars.includes(id)}
function saveBtn(id,label){
 return `<button class="save circle" data-save="${id}" title="${isSaved(id)?'Unsave':'Save'} ${escapeHTML(label)}" aria-label="Bookmark ${escapeHTML(label)}" aria-pressed="${isSaved(id)}">${icon('save',18)}</button>`
}
let timeout;
function notice(message){
 $('#notice').textContent=message;$('#notice').className='show';
 clearTimeout(timeout);timeout=setTimeout(()=>$('#notice').className='',2300)
}
function saveItem(btn){
 const id=btn.dataset.save, old=isSaved(id);
 state.stars=old?state.stars.filter(x=>x!==id):[...state.stars,id];persist();
 $$('[data-save="'+id+'"]').forEach(b=>{b.setAttribute('aria-pressed',!old);b.title=(old?'Save ':'Unsave ')+b.getAttribute('aria-label').slice(9)});
 $('#starCount').hidden=!state.stars.length;
 if(location.hash==='#saved') render();
 notice(!localOK?'Saved for this session only':old?'Removed from saved items':'Added to saved items')
}
function topNav(active){
 $('#nav').innerHTML=[['learn','book','Learn'],['reference','stack','Reference'],['practice','target','Practice']].map(([id,ic,name])=>
 `<a href="#${id}" ${id===active?'aria-current="page"':''}>${icon(ic,18)}${name}</a>`).join('');
 $('#utils').innerHTML=`<button class="find" aria-label="Search course" data-search>${icon('search',18)}<span>Search</span><kbd>/</kbd></button><a class="savedLink" href="#saved" aria-label="Saved items" title="Saved items" ${active==='saved'?'aria-current="page"':''}>${icon('save',21)}<i id="starCount" ${state.stars.length?'':'hidden'}></i></a>`
}
function diagram(){
 return `<div class="joint"><img src="assets/joint.webp" width="1640" height="906" fetchpriority="high" alt="Two pipe ends with weld neck flanges, separated to show a gasket between the faces. Bolts omitted.">
 <svg class="leaders" viewBox="0 0 1000 552" aria-hidden="true"><path d="M178 175V66H89M585 392V494H687M497 179L548 67H636"/>
 <g><circle cx="178" cy="175" r="8"/><circle cx="585" cy="392" r="8"/><circle cx="497" cy="179" r="8"/></g></svg>
 <button class="part pipe" data-part="0">Pipe ${icon('plus',13)}</button>
 <button class="part flange" data-part="1">Flange ${icon('plus',13)}</button>
 <button class="part gasket" data-part="2">Gasket ${icon('plus',13)}</button></div>`
}
function home(){
 const n=total(), r=resume(), begun=state.begun||n;
 return `<section class="hero">
 <div class="heroText"><div class="kicker">${icon('level',17)} Beginner course <i></i> 18 lessons</div>
 <h1>Piping materials,<br><span>codes &amp; standards</span></h1>
 <p>Learn to read pipe markings, compare materials and check a supplier’s offer, one part at a time.</p>
 <a class="btn mint" href="#lesson/${r+1}">${n===18?'Review course':begun?'Continue learning':'Start learning'} ${icon('arrow',21)}</a></div>
 <div class="heroArt">${diagram()}</div>
 </section>
 <section class="chapterSection"><div class="headRow"><h2>Course chapters</h2><div class="progress"><span><b>${n}</b> of 18 lessons complete</span>${bar(n,18)}</div></div>
 <div class="chapterGrid">${chapters.map((ch,c)=>{
 let done=lessons.slice(c*3,c*3+3).filter((_,j)=>mastered(c*3+j)).length;
 return `<article class="courseCard hue${c}"><a href="#lesson/${nextIn(c)+1}">
 <div class="cover"><span class="chapterNo">${done===3?icon('done',16)+' Completed':'Chapter '+number(c+1)}</span><img src="./assets/${c+1}.webp" alt="${ch[2]}" width="580" height="351"></div>
 <div class="cardBody"><h3>${ch[0]}</h3><p>${ch[1]}</p><div class="cardBottom">${icon(done?'check':'book',16)} ${done?done+' of 3 complete':'3 lessons'} ${icon('arrow',19)}</div></div>
 </a>${saveBtn('c'+c,ch[0])}</article>`}).join('')}</div></section>
 <div class="bottomNote">${icon('info',17)} ${localOK?'Progress and saved items stay in this browser on this device.':'Browser storage is unavailable. Progress will last for this session only.'}</div>`
}
function heading(eyebrow,title,sub){return `<div class="pageTitle"><div class="kicker">${eyebrow}</div><h1>${title}</h1><p>${sub}</p></div>`}
function side(i){
 return `<a class="return" href="#learn">${icon('back',17)} Course chapters</a>
 <div class="courseMenu"><div class="courseTop"><b>Course progress</b><span>${total()} / 18</span>${bar(total(),18)}</div>
 ${chapters.map(([title],c)=>`<details ${Math.floor(i/3)===c?'open':''}><summary><span>${number(c+1)}</span>${title}${icon('down',16)}</summary>${lessons.slice(3*c,3*c+3).map((l,j)=>{const k=c*3+j;return `<a class="lessonLink ${k===i?'current':''}" href="#lesson/${k+1}" ${k===i?'aria-current="step"':''}>${mastered(k)?icon('check',16):'<i></i>'}${l.title}</a>`}).join('')}</details>`).join('')}</div>
 <a href="#reference/glossary" class="return">${icon('book',17)} Open glossary</a>`
}
function learn(i){
 const l=lessons[i],c=Math.floor(i/3);
 state.last=i;state.begun=true;persist();
 return `<div class="reader"><aside id="toc">${side(i)}</aside>
 <article class="lesson"><div class="mobileMenu"><a href="#learn">${icon('back',16)} Chapters</a><button data-toc>${icon('list',17)} All lessons</button></div>
 <div class="lessonMeta"><div class="kicker">Chapter ${number(c+1)} <i></i> Lesson ${i%3+1} of 3</div>${saveBtn('l'+i,l.title)}</div>
 <h1>${l.title}</h1><p class="intro">${l.intro}</p>
 ${l.tool==='joint'||i===1?'<div id="widget"></div>':''}
 ${l.ideas.map(([label,t])=>`<h3>${label}</h3><p>${textFormat(t)}</p>`).join('')}
 ${l.table?grid(l.table):''}${l.tool&&l.tool!=='joint'&&i!==1?'<div id="widget"></div>':''}
 <div class="worked"><div class="kicker">${icon('file',16)} Worked example</div><p>${l.example}</p></div>
 <div class="takeaway">${icon('lamp',22)}<div><b>Remember</b><p>${l.remember}</p></div></div>
 <details class="refs"><summary>Standards &amp; further reading ${icon('down',18)}</summary>${sourceList(l.refs)}<small>Source editions can differ from your project. <a href="#sources">How to use the links</a></small></details>
 <section class="checks"><h2>Quick check</h2><p>Answer both questions correctly to complete this lesson. You can try again.</p>
 ${l.quiz.map((q,j)=>question(q,i,j)).join('')}</section>
 <div id="lessonEnd">${lessonEnd(i)}</div>
 </article></div>`
}
function lessonEnd(i){
 return `${mastered(i)?'<div class="passed">'+icon('check')+' Lesson complete · '+total()+' of 18</div>':''}
 <div class="pager"><a class="return" href="${i===0?'#learn':'#lesson/'+i}">${icon('back',17)} ${i===0?'Chapters':'Previous'}</a>
 <a class="btn" href="${i===17?'#practice':'#lesson/'+(i+2)}">${i===17?'Go to practice':i%3===2?'Next chapter':'Next lesson'} ${icon('arrow')}</a></div>`
}
function choices(q,offset){
 const options=[0,1,2].map((_,j)=>(j+offset)%3);
 return options.map((idx,j)=>`<button class="choice" data-option="${idx}"><span>${'ABC'[j]}</span>${q[1+idx]}</button>`).join('')
}
function question(q,i,j){
 const passed=state.checks[i+'-'+j];
 return `<div class="question" data-lesson="${i}" data-q="${j}"><h4>${j+1}. ${q[0]}</h4>
 ${passed?`<div class="feedback good">${icon('done',18)}<div><b>${q[1]}</b> ${q[4]}</div></div>`:`<div class="choices">${choices(q,(i+j*2+1)%3)}</div><div class="feedback" role="status"></div>`}</div>`
}
function answerLesson(btn){
 const box=btn.closest('.question'),i=+box.dataset.lesson,j=+box.dataset.q,q=lessons[i].quiz[j];
 const ok=btn.dataset.option==='0', msg=$('.feedback',box);
 $$('.choice',box).forEach(b=>b.classList.remove('bad'));btn.classList.add(ok?'good':'bad');
 msg.className='feedback '+(ok?'good':'bad');
 msg.innerHTML=icon(ok?'done':'info',18)+'<div><b>'+(ok?'Correct.':'Try again.')+'</b> '+q[4]+'</div>';
 if(ok){
  $$('.choice',box).forEach(b=>b.disabled=true);state.checks[i+'-'+j]=true;persist();
  if(mastered(i)){$('#lessonEnd').innerHTML=lessonEnd(i);$('#toc').innerHTML=side(i);notice('Lesson complete · '+total()+' of 18')}
 }
}
function record(row,i,gloss=false){
 const [name,cat,title,desc]=gloss?[row[0],'Glossary',row[1],row[2]]:row.slice(1);
 return `<div class="record"><div><div class="recLabel"><b>${name}</b> <span>${cat}</span></div>
 <h3>${title}</h3><p>${desc}</p>${gloss?'':outside(links[row[0]],'Source')}</div>${saveBtn((gloss?'g':'r')+i,name)}</div>`
}
function normal(str){return str.toLowerCase().replace(/[^a-z0-9]/g,'')}
function match(hay,q){return q.trim().split(/\s+/).every(w=>normal(hay).includes(normal(w)))}
function filterRef(){
 const q=$('#refSearch').value,gloss=$('#refSearch').dataset.mode==='glossary',rows=gloss?glossary:guide;
 const category=$('#category')?.value||'All';
 let found=rows.map((r,i)=>[r,i]).filter(([r])=>(category==='All'||r[2]===category)&&match(r.slice(gloss?0:1).join(' '),q));
 $('#counter').textContent=found.length+' '+(gloss?'terms':'references');
 $('#records').innerHTML=found.map(([r,i])=>record(r,i,gloss)).join('')||`<div class="empty">No matches. Try a shorter term or another section. <button class="textBtn" data-clear>Clear filters</button></div>`
}
function reference(mode){
 const g=mode==='glossary';
 return heading('Field guide','Reference library','Find a document by the part you are working on, or look up an unfamiliar term.')+
 `<div class="switcher"><a class="${g?'':'chosen'}" href="#reference">Standards (${guide.length})</a><a class="${g?'chosen':''}" href="#reference/glossary">Glossary (${glossary.length})</a></div>
 <div class="filters"><label class="searchBox">${icon('search')}<input type="search" data-mode="${g?'glossary':'standards'}" id="refSearch" aria-label="Search reference" placeholder="${g?'Try MTC, pipe size or weld':'Try A106, flange or valve'}"></label>
 ${g?'':'<select aria-label="Category" id="category">'+['All',...new Set(guide.map(a=>a[2]))].map(k=>'<option value="'+k+'">'+(k==='All'?'All categories':k)+'</option>').join('')+'</select>'}</div>
 <div class="resultsLine"><span id="counter" aria-live="polite"></span><a href="#sources">Sources &amp; editions ${icon('right',14)}</a></div>
 <div class="recordGrid" id="records"></div>`
}
function rowLink(href,label,desc){return `<a class="rowLink" href="${href}"><div><small>${label}</small><strong>${desc}</strong></div>${icon('right',16)}</a>`}
function saved(){
 const valid=state.stars.filter(k=>({c:chapters,l:lessons,g:glossary,r:guide})[k[0]]?.[+k.slice(1)]);
 const cards=valid.map(k=>{
 const i=+k.slice(1),key=k[0];
 if(key==='g'||key==='r')return record(key==='g'?glossary[i]:guide[i],i,key==='g');
 const c=key==='c',title=c?chapters[i][0]:lessons[i].title;
 return `<div class="record savedRow">${rowLink('#lesson/'+(c?nextIn(i)+1:i+1),(c?'Chapter ':'Lesson ')+number(i+1),title)}${saveBtn(k,title)}</div>`
 }).join('');
 return heading('Personal library','Saved items',localOK?'Your bookmarks are saved in this browser on this device.':'This browser permits bookmarks only during this session.')+(valid.length?'<div class="recordGrid">'+cards+'</div>':`<div class="empty">${icon('save',36)}<h3>Keep a lesson or standard close by</h3><p>Tap its bookmark to find it here.</p><a class="btn" href="#learn">Browse chapters ${icon('arrow')}</a></div>`)
}
function sources(){
 return `<div class="sources">${heading('About this course','Sources &amp; editions','This course explains how to read a requirement. It does not approve materials, calculate safe pressures or replace the applicable codes.')}
 <h2>Which edition should I use?</h2><p>Find the edition and amendments named in the contract, approved design basis and applicable regulations. Check the scope, exclusions, references, tables and notes. Ask the responsible engineer to resolve conflicts before proceeding.</p>
 <h2>Where the examples come from</h2><p>The <a href="#reference">reference library</a> links each document to a publisher’s description, catalogue or supporting guidance. Some pages show a specific or older edition, and complete texts may require a licence. For a real job use the authorised full text. For example, compare the ASME and ASTM editions before treating SA-106 and A106 as interchangeable.</p>
 <p>The illustrations are simplified. Colour, apparent wall thickness and the spacing between displayed parts have no identification or design value. The class CS01, tags, heat numbers, take-off, bid and pressure limits in the exercises are fictitious.</p>
 <h2>Further reading</h2>${sourceList(Object.keys(reading).join(' '))}
 <h2>Your progress</h2><p>The course stores bookmarks, completed checks and your quiz score locally. Clearing site data removes them. External source links open in a new tab.</p><p class="muted">Course 1.0 · 19 December 2026 · <a href="./assets/OFL.txt">Inter font licence</a></p></div>`
}
function modal(title,content,cls=''){
 popup.className=cls;
 popup.innerHTML=`<div class="dialogHeader"><h2 id="dialogTitle">${title}</h2><button class="circle" aria-label="Close" data-close>${icon('close')}</button></div><div class="dialogBody">${content}</div>`;
 if(!popup.open)popup.showModal();
 popup.scrollTop=0
}
function partInfo(i){
 const [title,desc,check,ref,lesson]=[
 ['Pipe','The hollow path the fluid flows through. A wall surrounds the opening, also called the bore.','Look for the product, grade, size and wall. ASTM A106 Grade B with ASME B36.10 dimensions is one example.','a106 b10m',2],
 ['Flange','The broad rim with holes for bolting the joint together. In this weld neck style, a tapered neck joins the pipe.','Look for the material, style, size, class, bore and face. A forged carbon steel flange might specify ASTM A105 and ASME B16.5.','A105 b16',14],
 ['Gasket','A seal compressed between the two flange faces. It helps prevent fluid escaping through tiny gaps.','Look for the gasket type, dimensions, materials and compatible faces. The gold colour here only helps you spot the part.','b20 s10',14]
 ][i];
 modal(title,`<p>${desc}</p><p>${check}</p>${sourceList(ref)}<a class="btn" href="#lesson/${lesson}">Read lesson ${icon('arrow')}</a>`)
}
function globalSearch(){
 modal('Search the course',`<label class="searchBox">${icon('search')}<input autofocus type="search" id="query" aria-label="Course search" placeholder="Search a lesson, code or term"></label><div class="searchHits" id="hits"></div>`);
 $('#query').focus();findHits()
}
function findHits(){
 const q=$('#query').value.trim();
 const hits=$('#hits');
 if(!q){hits.innerHTML='<p>Try a common term</p><div class="chips">'+['A106','Flange','Class 150','PMS','DN','316L','Certificate','IS 4984'].map(w=>'<button data-suggest="'+w+'">'+w+'</button>').join('')+'</div>';return}
 const list=[];
 const add=(display,head,all)=>{
 if(!match(all,q))return;
 const rank=normal(head)===normal(q)?0:normal(head).startsWith(normal(q))?1:match(head,q)?2:3;
 list.push({rank,display})
 };
 lessons.forEach((l,i)=>add(rowLink('#lesson/'+(i+1),'Lesson '+number(i+1),l.title),l.title,[l.title,l.intro,l.ideas.flat().join(' '),l.example,l.remember].join(' ')));
 [guide,glossary].forEach((data,kind)=>data.forEach((r,i)=>{
 const title=kind?r[0]:r[1], label=kind?r[1]:r[3];
 add(rowLink('#reference/'+(kind?'term':'standard')+'/'+i,kind?'Glossary':r[2],title+' · '+label),title+' '+label,r.slice(kind?0:1).join(' '))
 }));
 hits.innerHTML=list.sort((a,b)=>a.rank-b.rank).map(x=>x.display).join('')||'<p>No matches. Try “flange” or “A106”.</p>'
}
function detail(key,i){
 const g=key==='term',row=(g?glossary:guide)[i];
 return `<div class="single"><a class="return" href="#reference${g?'/glossary':''}">${icon('back',17)} ${g?'Glossary':'Reference library'}</a>${record(row,i,g)}
 <h2>Related lessons</h2>${lessons.map((l,n)=>[l,n]).filter(([l])=>g?row[0].split(' / ').some(k=>JSON.stringify(l).toLowerCase().includes(k.toLowerCase())):l.refs.split(' ').includes(row[0])).slice(0,5).map(([l,n])=>rowLink('#lesson/'+(n+1),'Lesson '+number(n+1),l.title)).join('')||rowLink('#learn','All chapters','Explore the course')}</div>`
}
function render(){
 const [page,arg,id]=location.hash.slice(1).split('/');
 if(page==='main'&&main.querySelector('section')){main.focus();return}
 if(popup.open)popup.close();
 const i=Number(arg)-1;
 let active='learn',title='Piping materials, codes & standards',html,after;
 if(page==='lesson'&&lessons[i]){
  title=lessons[i].title;html=learn(i);if(lessons[i].tool)after=()=>widget(lessons[i].tool)
 }else if(page==='reference'){
  active='reference';title='Reference library';
  if((arg==='term'||arg==='standard')&&Number.isInteger(+id)&&(arg==='term'?glossary:guide)[+id])html=detail(arg,+id);
  else{html=reference(arg);after=filterRef}
 }else if(page==='practice'){
  active='practice';title='Practice';html=practice(arg);after=()=>preparePractice(arg)
 }else if(page==='saved'){active='saved';title='Saved items';html=saved()}
 else if(page==='sources'){active='reference';title='Sources & editions';html=sources()}
 else html=home();
 topNav(active);main.innerHTML=html;document.title=title+' · PipeWise';
 if(after)after();main.focus({preventScroll:true});window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(e.target===popup){const b=popup.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)popup.close()}
 if(!el)return;
 const a=el.dataset;
 if(el.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(el.matches('a[href^="#"]')){
  if(popup.open)popup.close();
  if(el.hash===location.hash){e.preventDefault();render()}return
 }
 if(a.save)saveItem(el);
 else if('search'in a)globalSearch();
 else if('close'in a)popup.close();
 else if('toc'in a)modal('All lessons',side(+location.hash.split('/')[1]-1),'tocModal');
 else if('suggest'in a){$('#query').value=a.suggest;findHits();$('#query').focus()}
 else if('clear'in a){$('#refSearch').value='';if($('#category'))$('#category').value='All';filterRef()}
 else if('part'in a)partInfo(+a.part);
 else if('option'in a&&el.closest('.question'))answerLesson(el);
 else if(el.tagName==='BUTTON')handleTool(el)
});
document.addEventListener('input',e=>{if(e.target.id==='refSearch')filterRef();if(e.target.id==='query')findHits()});
document.addEventListener('change',e=>{if(e.target.id==='category')filterRef();else changeTool(e.target)});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!popup.open&&!e.target.matches('input,select,textarea')){e.preventDefault();globalSearch()}
});
window.addEventListener('hashchange',render);
window.addEventListener('DOMContentLoaded',render);
