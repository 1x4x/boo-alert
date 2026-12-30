import {Capacitor} from '@capacitor/core'
import {LocalNotifications as L} from '@capacitor/local-notifications'
const native=Capacitor.isNativePlatform(),icons=ICONS,html=s=>s.replace(/@([a-z-]+)@/g,(_,i)=>icons[i]),$=s=>document.querySelector(s)
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12),key=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),pad=n=>String(n).padStart(2,'0'),fmt=d=>d.toLocaleDateString("en-US",{month:'short',day:'numeric',weekday:'short'})
let s=JSON.parse(localStorage.getItem('mw')||'{}'),page=0,offset=0,today,next,left,done
const save=()=>localStorage.setItem('mw',JSON.stringify(s))
function calc(){
today=add(new Date(),0)
next=s.start?add(new Date(s.start+'T12:00'),s.length):add(today,4)
while(next<today)next=add(next,s.length)
left=Math.round((next-today)/86400000)
done=s.day===key(today)?s.done:[]
}
const tasks=[['pink','@message-circle-heart@','Check in','“Company, space, or a bit of both?”'],['gold','@cookie@','Secure the snacks','Find their favorite. Hide it from Chip.'],['mint','@sparkles@','Take a chore off their plate','The dishes have had a good run.']]
const tabs=['@house@Home','@calendar-days@Calendar','@heart@Care','@settings@Settings']
function missions(){return `<h2>Today’s missions <span>${done.length===3?'All done!':done.length+' / 3 done'}</span></h2>`+tasks.map(([c,i,t,d],n)=>`<button class="task ${done.includes(n)?'done':''}" data-task="${n}" aria-pressed="${done.includes(n)}"><span class="box ${c}">${i}</span><div>${t}<small>${d}</small></div>${done.includes(n)?'@circle-check@':'@circle@'}</button>`).join('')}
function day(d){return `<div class="day ${d>=next&&Math.round((d-next)/86400000)%(s.length||28)===0?'due':d.getTime()===today.getTime()?'now':''}">${d.getDate()}</div>`}
const quote=()=>'<section class="quote"><div class="art chip"></div><p><b>Chip’s field report</b><br>Snacks secured. Quality tested. More snacks required.</p></section>'
const stages=[
[7,'🟢','All quiet in the monster kingdom.'],
[4,'🟡','Chocolate inventory check recommended.'],
[2,'🟠','Activate extra affection mode.'],
[0,'🔴','Operation Cozy Blanket is live.']]
function report(){
const [,dot,msg]=stages.find(([n])=>left>=n)
return '<div class="report">'+dot+' '+msg+'</div>'
}
function home(){return `<div class="hero"><div class="art boo"></div><span class="star">✦</span><span class="star mini">✦</span><button class="pill" data-go="3">@sparkles@ ${s.start?'Cycle plan':'Demo mode'}</button><div class="lead">Period expected${left?' in':''}</div><div class="count">${left?'<b>'+left+'</b> day'+(left===1?'':'s'):'Today'}</div><div class="date">${fmt(next)}</div>${report()}<div class="week">${Array.from({length:7},(_,i)=>{let d=add(today,i);return '<div><small>'+d.toLocaleDateString("en-US",{weekday:'short'})+'</small>'+day(d)+'</div>'}).join('')}</div></div><button class="cta" data-go="3">@bell-ring@ ${s.start?'Manage reminders':'Set up reminders'}</button>${missions()}${quote()}`}
function calendar(){
let d=new Date(today.getFullYear(),today.getMonth()+offset,1,12)
return `<h2>Calendar</h2><section><div class="row"><button class="round" data-shift="-1" aria-label="Previous month">@chevron-left@</button><b>${d.toLocaleDateString("en-US",{month:'long',year:'numeric'})}</b><button class="round" data-shift="1" aria-label="Next month">@chevron-right@</button></div><div class="grid">${['S','M','T','W','T','F','S'].map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat(d.getDay())+Array.from({length:new Date(d.getFullYear(),d.getMonth()+1,0).getDate()},(_,i)=>day(add(d,i))).join('')}</div><small>🟣 Today　 🩷 Estimated start</small></section><section>${s.start?'Next estimate':'Demo estimate'} · ${fmt(next)}<p>Dates repeat every ${s.length||28} days. Timing can vary. Update the start date each cycle with your partner’s permission.</p><button class="link" data-go="3">Edit cycle @arrow-right@</button></section>`}
function settings(){return `<h2>Cycle & reminders</h2><form><section><p>Use only dates your partner agrees to share. Saved locally on this device. Anyone with access to this app can see them.</p><label>Last period start<input required type="date" name="start" max="${key(today)}" value="${s.start||''}"></label><label>Typical cycle length in days<input required type="number" min="10" max="120" name="length" value="${s.length||28}"></label><label>Remind me<select name="lead"><option value="-1" ${(s.lead??-1)===-1?"selected":""}>Boo’s four alerts</option>${[0,1,2,3,5,7].map(n=>`<option value="${n}" ${n===(s.lead??-1)?'selected':''}>${n?n+' day'+(n>1?'s':'')+' before':'On the estimated date'}</option>`).join('')}</select></label><small>Four alerts at 7, 4 and 2 days before, plus the estimated start day. Pick a single day for a discreet check-in instead.</small><label>Local time<input required type="time" name="time" value="${s.time||'09:00'}"></label><label><input type="checkbox" required> My partner agrees to this tracking.</label></section><small>${native?'Save to schedule six cycles of reminders.':'Browser preview · Save first, then download six cycles of reminders for your calendar. Calendar services may sync them.'} Dates are estimates only.</small><button class="cta">Save ${native?'& enable reminders':'cycle'}</button></form>${s.start?'<button class="danger" id="clear">Delete saved data</button>':''}`}
function dates(){
const plan=s.lead===-1?stages:[[s.lead,'','A little kindness goes a long way.']]
let events=[]
for(let i=0;events.length<6*plan.length;i++){
 for(const [lead,dot,msg] of plan){
 let at=add(next,i*s.length-lead)
 at.setHours(...s.time.split(':').map(Number))
 if(at>Date.now()&&events.length<6*plan.length)events.push({at,title:dot?dot+' Boo Alert · '+(lead?lead+' days to go':'Today'):'Time to check in',body:msg})
 }
}
return events
}
function alerts(){return `<h2>Reminders</h2><section>${s.start?(native?(s.enabled?'Scheduled through '+new Date(s.until).toLocaleDateString():'Notifications off. Save again to enable.'):'Calendar reminders'):'Demo mode · No reminders yet'}<p>${s.start?'Next planned check-in · '+fmt(dates()[0].at)+' at '+s.time:'Choose when Boo should give you a heads-up.'}</p>${s.lead===-1||!s.start?stages.map(([n,d,m])=>'<p>'+d+' <b>'+(n?n+' days before':'Estimated start')+'</b><br>'+m+'</p>').join(''):'<div class="task"><span class="box pink">@heart@</span><div>Time to check in<small>A little kindness goes a long way.</small></div></div>'}${s.start&&!native?'<button id="export" class="cta">Download calendar (.ics)</button><p>Import into your calendar and check its alert settings. Remove old events manually after edits or deletion.</p>':''}${native&&s.enabled?'<button class="danger" id="off">Turn off reminders</button>':''}<button class="cta" data-go="3">Edit settings</button></section>`}
function render(){
calc()
$('nav').innerHTML=html(tabs.map((x,i)=>`<button data-go="${i}" class="${i===page?'active':''}">${x.replace(/@$/,'')}</button>`).join(''))
$('main').innerHTML=html('<header><div class="brand">@ghost@ <div>Boo Alert<small class="tagline">A little warning. A lot of love.</small></div></div><button class="round" data-go="4" aria-label="Reminders">@bell@</button></header>'+[home,calendar,()=>quote()+missions()+'<section><b>Let them lead</b><p>Ask what would help today. A date can’t tell you how someone feels.</p></section>',settings,alerts][page]())
}
function go(i){page=i;offset=0;render();scrollTo(0,0)}
async function cancel(){if(native){const {notifications}=await L.getPending();if(notifications.length)await L.cancel({notifications})}}
document.onsubmit=async e=>{
e.preventDefault()
let x=Object.fromEntries(new FormData(e.target))
try{
await cancel()
s={day:s.day,done:s.done,...x,length:Number(x.length),lead:Number(x.lead),enabled:false};save();calc()
if(native&&(await L.requestPermissions()).display==='granted'){
let ds=dates()
await L.schedule({notifications:ds.map(({at,title,body},i)=>({id:i+1,title,body,schedule:{at}}))})
s.enabled=true;s.until=ds.at(-1).at.getTime();save()
}
go(4)
}catch{alert('Could not save or schedule. Check permissions and storage.')}
}
document.onclick=async e=>{
let b=e.target.closest('button');if(!b)return
let {go:g,task,shift}=b.dataset
if(g!=null)return go(+g)
if(shift){offset+=+shift;render()}
if(task!=null){s.day=key(today);s.done=done.includes(+task)?done.filter(i=>i!=task):[...done,+task];save();render()}
if(b.id==='clear'&&confirm('Delete local data and cancel app reminders? Imported calendar events must be removed separately.')){await cancel();s={};localStorage.removeItem('mw');go(0)}
if(b.id==='off'){await cancel();s.enabled=false;save();render()}
if(b.id==='export'){
let iso=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Boo Alert//Care//EN',...dates().flatMap(({at:d,title,body})=>['BEGIN:VEVENT','UID:'+d.getTime()+'@monsterwarning.app','DTSTAMP:'+iso(new Date()),'DTSTART:'+iso(d),'DURATION:PT10M','CLASS:PRIVATE','SUMMARY:'+title,'DESCRIPTION:'+body,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+body,'TRIGGER:PT0M','END:VALARM','END:VEVENT']),'END:VCALENDAR','']
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));a.download='check-ins.ics';a.click()
}}
setInterval(()=>{if(page!==3&&key(today)!==key(new Date()))render()},30000)
render()


