(function(){
var S=[{n:'Haircut',m:30,p:'150 EGP'},{n:'Consultation',m:45,p:'250 EGP'},{n:'Deep cleaning',m:60,p:'400 EGP'},{n:'Check-up',m:30,p:'200 EGP'}];
var K='booking-demo-v1',B=JSON.parse(localStorage.getItem(K)||'[]'),sel={};
function $(i){return document.getElementById(i)}
function show(id){['p1','p2','p3','done'].forEach(function(x){$(x).hidden=x!==id});var n={p1:1,p2:2,p3:3,done:3}[id];[1,2,3].forEach(function(i){$('s'+i).classList.toggle('on',i<=n)})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
S.forEach(function(s){var c=el('div','card');c.append(el('b','',s.n),el('span','',s.m+' min - '+s.p));c.onclick=function(){sel.s=s;buildDays();show('p2')};$('svc').appendChild(c)});
function iso(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function buildDays(){$('days').innerHTML='';$('slots').innerHTML='';var t=new Date();for(var i=1;i<=10;i++){var d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);if(d.getDay()===5)continue;(function(d){var b=el('div','d');b.append(el('small','',d.toLocaleDateString('en',{weekday:'short'})),el('b','',d.getDate()),el('small','',d.toLocaleDateString('en',{month:'short'})));b.onclick=function(){sel.d=d;[].forEach.call(document.querySelectorAll('.d'),function(o){o.classList.remove('on')});b.classList.add('on');slots()};$('days').appendChild(b)})(d)}}
function slots(){$('slots').innerHTML='';for(var h=10;h<18;h++)['00','30'].forEach(function(m){var tm=h+':'+m,taken=B.some(function(b){return b.day===iso(sel.d)&&b.time===tm});var t=el('div','t'+(taken?' x':''),tm);t.onclick=function(){sel.t=tm;$('sum').textContent=sel.s.n+' - '+sel.d.toDateString()+' at '+tm;show('p3')};$('slots').appendChild(t)})}
document.querySelectorAll('[data-back]').forEach(function(b){b.onclick=function(){show(b.dataset.back)}});
function list(){$('my').innerHTML='';if(!B.length)$('my').appendChild(el('li','','No bookings yet'));B.forEach(function(b){var li=el('li');li.append(el('span','',b.svc+' - '+b.day+' '+b.time+' - '+b.name));var x=el('button','','Cancel');x.onclick=function(){B=B.filter(function(o){return o!==b});save()};li.appendChild(x);$('my').appendChild(li)})}
function save(){localStorage.setItem(K,JSON.stringify(B));list()}
$('f').onsubmit=function(e){e.preventDefault();B.push({svc:sel.s.n,day:iso(sel.d),time:sel.t,name:$('n').value.trim()});save();$('msg').textContent=sel.s.n+' on '+sel.d.toDateString()+' at '+sel.t+'. Thank you, '+$('n').value.trim()+'.';$('f').reset();show('done')};
$('again').onclick=function(){show('p1')};list()})();
