'use strict';
const activities=[
 ['decode','file','Spec decoder','Tap the fields in seven example descriptions.'],
 ['wall','ruler','Pipe wall viewer','Compare outside diameter, wall and bore.'],
 ['matrix','stack','Material comparison','Match a pipe, fitting, flange and valve body.'],
 ['bid','list','Supplier challenge','Spot differences in a sample offer.'],
 ['trace','search','Certificate check','Match a marked item to the correct report.']
];
let exercise=null;
function practice(arg){
 const entry=activities.find(a=>a[0]===arg);
 if(entry||arg==='quiz')return `<div class="activity"><a href="#practice" class="return">${icon('back',17)} Practice</a>${arg==='quiz'?'<div id="exam"></div>':'<div id="widget"></div>'}</div>`;
 return heading('Apply what you learned','Practice room','Use a tool on its own or test your understanding with 12 short situations.')+
 `<section class="examBanner"><div><div class="kicker">12 questions · No timer</div><h2>Final knowledge check</h2><p>${state.played?'Your best score is '+state.best+' out of 12.':'See the reason for each answer and revisit the related lesson.'}</p></div>
 <a href="#practice/quiz" class="btn mint">${state.played?'Try again':'Start quiz'} ${icon('arrow')}</a></section>
 <h2>Practice tools</h2><div class="toolGrid">${activities.map(([key,ic,title,sub])=>`<a href="#practice/${key}"><span class="toolIcon">${icon(ic,23)}</span><h3>${title}</h3><p>${sub}</p>${icon('arrow',19)}</a>`).join('')}</div>`
}
function preparePractice(arg){
 if(arg==='quiz')beginExam(exam.map((_,i)=>i));
 else if(activities.some(a=>a[0]===arg))widget(arg)
}
function selectBox(id,items,current){
 return `<select id="${id}" aria-label="${id==='decSelect'?'Example description':'Material family'}">${items.map((r,i)=>`<option value="${i}" ${i===current?'selected':''}>${r[0]}</option>`).join('')}</select>`
}
function widget(key){
 const kind=key.replace(/[0-9]/g,''), idx=parseInt(key.slice(-1))||0;
 const box=$('#widget');if(!box)return;
 box.className='widget';
 if(kind==='joint'){
 box.innerHTML='<div class="jointBox">'+diagram()+'</div><div class="caption">Tap a label to learn what each part does. Bolts omitted.</div>';return
 }
 const [,ic,title,sub]=activities.find(a=>a[0]===kind);
 box.innerHTML=`<div class="toolHeader"><div class="kicker">${icon(ic,17)} Interactive exercise</div><h2>${title}</h2><p>${sub}</p></div><div class="toolBody"></div>`;
 const body=$('.toolBody',box);
 if(kind==='decode'){
 body.innerHTML=selectBox('decSelect',descriptions,idx)+'<div id="decode"></div>';decoder(0);
 }else if(kind==='matrix'){
 body.innerHTML=selectBox('matSelect',families,idx)+'<div id="matrix"></div>';material()
 }else if(kind==='wall'){
 body.innerHTML=`<div class="sizeButtons" aria-label="Select pipe size">${sizes.map(([n,dn])=>`<button data-size="${n}">NPS ${n}<small>DN ${dn}</small></button>`).join('')}</div><div id="cross"></div>`;
 wall(4)
 }else if(kind==='bid'){
 body.innerHTML=`<p><b>Order review</b> · Select every row where the offered wording differs or a requirement is missing. Compare the literal fields separately, including the grade letter.</p>
 <div class="bids"><div class="bidHead"><span>Field</span><span>Required</span><span>Offered</span></div>
 ${bids.map((r,i)=>`<label><input type="checkbox" value="${i}"><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span></label>`).join('')}</div>
 <button class="btn" data-bid>Check my review ${icon('arrow',18)}</button>
 <div id="bidResult" aria-live="polite"></div>`
 }else{
 body.innerHTML=`<div class="mill"><small>MARKING ON PIPE</small>ASTM A106 GR B &nbsp; · &nbsp; NPS 4 &nbsp; · &nbsp; HEAT H729</div>
 <p>Choose the only report whose three fields match the marking.</p>
 <div class="choices">${[['A106 Gr B','NPS 4','H792'],['A106 Gr B','NPS 4','H729'],['A53 Gr B','NPS 4','H729']].map((r,i)=>`<button class="choice" data-trace="${i}"><span>${'ABC'[i]}</span>${r.join(' · ')}</button>`).join('')}</div>
 <div class="feedback" id="traceResult" role="status"></div>`
 }
}
function decoder(j){
 const [,,refs,tokens]=descriptions[+$('#decSelect').value],token=tokens[j];
 $('#decode').innerHTML=`<div class="tokens">${tokens.map(([name],i)=>`<button data-token="${i}" aria-pressed="${i===j}">${name}</button>`).join('')}</div>
 <div class="tokenCopy" aria-live="polite"><small>Field ${j+1} of ${tokens.length}</small><h3>${token[0]} · ${token[1]}</h3><p>${token[2]}</p>
 <button class="textBtn" data-token="${(j+1)%tokens.length}">${j===tokens.length-1?'First field':'Next field'} ${icon('arrow',16)}</button></div>
 <small>Examples only. Real orders require further details.</small>${sourceList(refs)}`
}
function material(){
 const r=families[+$('#matSelect').value];
 $('#matrix').innerHTML=grid([['Product form','ASTM example'],...['Pipe','Butt-weld fitting','Forged flange','Cast valve body'].map((name,i)=>[name,r[i+1]])])+
 `<p><strong>What to check</strong> · ${r[5]}</p><small>These grade examples illustrate naming by product form. Each choice needs independent approval. Include any required suffixes and classes.</small>${sourceList('mat')}`
}
function wall(n){
 const [,dn,od,t1,t2]=sizes[n-1];
 $$('.sizeButtons button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===n));
 $('#cross').innerHTML=`<div class="od">NPS ${n} · DN ${dn} · Outside diameter <b>${od.toFixed(2)} mm</b></div>
 <div class="pipes">${[t1,t2].map((t,i)=>{
 const inside=od-2*t,r=58*inside/od;
 return `<div><strong>Schedule ${i?80:40}</strong>
 <svg role="img" aria-label="Pipe section with ${t} mm wall and ${inside.toFixed(2)} mm bore" viewBox="0 0 150 142">
 <circle cx="75" cy="71" r="58" stroke="#0f4153" fill="${i?'#173f55':'#08796a'}"/>
 <circle cx="75" cy="71" r="${r}" fill="#fff"/>
 <path d="M${75-r} 69H${75+r}m-5-3 5 3-5 3M${75-r+5} 66l-5 3 5 3" fill="none" stroke="#5d7482"/>
 <text x="75" y="57" text-anchor="middle" fill="#17374a" font-weight="700" font-size="13">${inside.toFixed(2)}</text>
 <text x="75" y="86" text-anchor="middle" fill="#486679" font-size="10">ID in mm</text></svg>
 <span>Wall <b>${t.toFixed(2)} mm</b></span></div>`
 }).join('')}</div>
 <div class="math" aria-live="polite"><b>Schedule 40 bore</b><br>${od.toFixed(2)} − (2 × ${t1.toFixed(2)}) = ${(od-2*t1).toFixed(2)} mm<br>With Schedule 80 the opening is <b>${((t2-t1)*2).toFixed(2)} mm smaller</b>.</div>
 <small>Nominal steel dimensions in mm. No allowances for tolerance, coatings or lining. Use the project table for actual work.</small>${sourceList('b10m dim')}`
}
function assessBid(){
 const diff=[0,2,4,6], flagged=$$('.bids input').filter(b=>b.checked).map(b=>+b.value);
 const missed=diff.filter(i=>!flagged.includes(i)),extra=flagged.filter(i=>!diff.includes(i));
 const result=$('#bidResult');
 const report=missed.length||extra.length?'You found '+(4-missed.length)+' of 4 differences. '+extra.length+' matching fields flagged.':'You found all four differences.';
 result.innerHTML=`<h3>${report}</h3><p><b>Hold for clarification.</b> The same grade letter in different specifications cannot establish equivalence.</p>${bids.map((row,i)=>`<div class="reviewLine"><span class="${diff.includes(i)?'flag':'ok'}">${diff.includes(i)?'Flag':'Same'}</span><div><b>${row[0]}</b> · ${row[3]}</div></div>`).join('')}<button class="textBtn" data-retrybid>${icon('rewind',16)} Reset exercise</button>`;
 result.scrollIntoView({block:'nearest'})
}
function beginExam(ids){
 exercise={ids,pos:0,missed:[],answered:false};showExam()
}
function showExam(){
 const {ids,pos,missed}=exercise, el=$('#exam');
 const n=ids.length,done=pos===n;
 if(done){
 const score=n-missed.length;
 if(n===exam.length){state.best=Math.max(state.best,score);state.played=true;persist()}
 el.innerHTML=`<div class="pageTitle"><div class="kicker">Quiz complete</div><h1>${score} out of ${n} correct</h1>
 <p>${missed.length?'Review each missed topic or try those questions again.':'You answered every question in this round correctly.'}</p></div>
 <div class="examActions">${missed.length?'<button class="btn" data-missed>Retry missed questions</button>':''}<button class="btn secondary" data-restart>Retake full quiz</button></div>
 ${missed.map(id=>rowLink('#lesson/'+(exam[id][0]+1),lessons[exam[id][0]].title,exam[id][1])).join('')}`;
 }else{
 const id=ids[pos],q=exam[id].slice(1);
 exercise.answered=false;
 el.innerHTML=`<div class="kicker">Question ${pos+1} of ${n}</div>${bar(pos,n)}
 <h2>${q[0]}</h2><div class="choices">${choices(q,(id*7+Math.floor(id/4)+1)%3)}</div>
 <div id="report" aria-live="polite"></div>`;
 $('.track',el).setAttribute('aria-label','Questions answered')
 }
 window.scrollTo(0,0)
}
function examAnswer(btn){
 if(exercise.answered)return;
 exercise.answered=true;
 const {ids,pos}=exercise, id=ids[pos],q=exam[id],ok=+btn.dataset.option===0;
 if(!ok){exercise.missed.push(id);btn.classList.add('bad')}
 $$('#exam .choice').forEach(b=>{b.disabled=true;if(+b.dataset.option===0)b.classList.add('good')});
 $('#report').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><div><b>${ok?'Correct.':'The answer is '+q[2]+'.'}</b> ${q[5]}</div></div>
 <button class="btn" data-next>${pos===ids.length-1?'See results':'Next question'} ${icon('arrow',18)}</button>`;
 $('[data-next]').focus({preventScroll:true})
}
function handleTool(el){
 const a=el.dataset;
 if('token'in a){decoder(+a.token);$('.tokens [aria-pressed=true]').focus({preventScroll:true})}
 else if('size'in a)wall(+a.size);
 else if('bid'in a)assessBid();
 else if('retrybid'in a){widget('bid');$('#widget').scrollIntoView({block:'start'})}
 else if('trace'in a){
 const j=+a.trace;
 $$('.toolBody .choice').forEach(b=>b.classList.remove('good','bad'));
 const mark=j===1?'good':'bad';el.classList.add(mark);
 $('#traceResult').className='feedback '+mark;
 $('#traceResult').textContent=['Read the last three digits again. H792 does not match H729.','Correct. All three fields agree. This is only an identity check. The full order, tests, document type and validation still need review.','The heat matches but the product is A53. The pipe marking calls for A106.'][j]
 }else if('option'in a&&el.closest('#exam'))examAnswer(el);
 else if('next'in a){exercise.pos++;showExam()}
 else if('restart'in a)beginExam(exam.map((_,i)=>i));
 else if('missed'in a)beginExam(exercise.missed.slice())
}
function changeTool(el){
 if(el.id==='matSelect')material();
 if(el.id==='decSelect')decoder(0);
 if(el.matches('.bids input'))$('#bidResult').innerHTML=''
}
