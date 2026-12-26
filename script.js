const app=document.querySelector('#app');
const car='<path d="M30 90L45 65H75L95 45H145L170 65L200 72V90Z"/><circle cx="70" cy="95" r="12"/><circle cx="165" cy="95" r="12"/>';
const chip='<rect x="80" y="30" width="70" height="70" rx="8"/><path d="M95 30V12M115 30V12M135 30V12M95 100V118M115 100V118M135 100V118M80 50H60M80 80H60M150 50H170M150 80H170"/>';
const art={car,chip,
laser:'<rect x="30" y="50" width="45" height="35" rx="8"/><path d="M75 67H200M75 60L190 25M75 75L190 110"/>',
sound:'<circle cx="60" cy="65" r="22"/><path d="M100 45Q120 65 100 85M125 30Q158 65 125 100M150 15Q196 65 150 115"/>',
battery:'<rect x="45" y="35" width="130" height="65" rx="8"/><path d="M175 55H190V80H175M70 50V85M95 50V85M120 50V85"/>',
camera:'<rect x="55" y="35" width="120" height="75" rx="12"/><circle cx="115" cy="72" r="24"/><path d="M85 35L95 18H135L145 35"/>',
gps:'<path d="M115 115C65 65 75 15 115 15S165 65 115 115Z"/><circle cx="115" cy="50" r="14"/>',
net:'<circle cx="115" cy="65" r="15"/><circle cx="45" cy="30" r="12"/><circle cx="185" cy="30" r="12"/><circle cx="115" cy="115" r="10"/><path d="M57 36L101 59M173 36L129 59M115 80V105"/>',
code:'<path d="M70 35L35 65L70 95M160 35L195 65L160 95M130 25L100 105"/>',
wheel:'<circle cx="115" cy="65" r="52"/><circle cx="115" cy="65" r="14"/><path d="M63 65H101M129 65H167M115 79V117"/>'};
// [إيموجي، صورة، السؤال، خيارات (الأول صحيح)، تلميح، شرح]
const levels=[
{n:'🟢 سهل',t:30,q:[
['🔦','laser','على ماذا يعتمد LiDAR؟',['الليزر','الصوت','الراديو','المغناطيس'],'شعاع ضوئي دقيق.','يقيس زمن عودة نبضات الليزر.'],
['📷','camera','أي مكوّن يقرأ إشارات المرور؟',['الكاميرا','البطارية','المحرك','المكابح'],'يحتاج إلى «الرؤية».','تحلّل رؤية الحاسوب صور الكاميرا.'],
['🛰️','gps','ما وظيفة GPS؟',['تحديد الموقع','شحن البطارية','إيقاف السيارة','تدوير العجلات'],'يتصل بالأقمار.','يحسب الموقع من عدة أقمار صناعية.'],
['🔋','battery','ما مصدر طاقة السيارة الكهربائية؟',['حزمة البطاريات','الرادار','الشاشة','الكاميرا'],'تُشحن بالكهرباء.','Battery Pack هو خزان الطاقة.'],
['🔊','sound','HC-SR04 يقيس:',['المسافة','الحرارة','اللون','الوزن'],'يستعمل الصدى.','يحسب المسافة من زمن الصدى.']]},
{n:'🟡 متوسط',t:25,q:[
['🧠','chip','ما المرحلة التي تلي Sensing؟',['Perception','Execution','Control','Planning'],'بعد الاستشعار يأتي الفهم.','تُفسَّر البيانات بعد جمعها.'],
['🔋','battery','ما وظيفة BMS؟',['مراقبة البطارية وحمايتها','تخطيط المسار','قراءة الإشارات','توجيه العجلات'],'B تعني Battery.','يراقب الجهد والتيار والحرارة.'],
['⚙️','wheel','لماذا نستعمل L298N مع Arduino؟',['لقيادة المحركات','لتحديد الموقع','لالتقاط الصور','لتخزين الطاقة'],'المنفذ لا يعطي تياراً كافياً.','دارة قيادة تتحكم في الاتجاه والسرعة.'],
['💻','code','ما لغة برمجة Arduino الأساسية؟',['C++','HTML','CSS','SQL'],'من عائلة C.','برامج Arduino مبنية على C++.'],
['📶','net','هل كل سيارة متصلة ذاتية القيادة؟',['لا','نعم','الكهربائية فقط','ليلاً فقط'],'الاتصال شيء والقيادة شيء آخر.','المركبة المتصلة تتبادل البيانات فقط.']]},
{n:'🔴 صعب',t:20,q:[
['🧩','net','ما معنى Sensor Fusion؟',['دمج بيانات عدة حساسات','لحام الحساسات','تبديل حساس بآخر','إيقاف الحساسات'],'Fusion تعني الدمج.','يعطي تقديراً أوثق.'],
['🧑‍✈️','car','في Level 2 من يراقب الطريق؟',['السائق باستمرار','النظام وحده','لا أحد','شركة التأمين'],'أتمتة جزئية.','يساعد النظام في التوجيه والسرعة تحت إشراف السائق.'],
['🚘','car','ماذا يميز Level 3؟',['النظام يقود بشروط ويطلب التدخل عند الحاجة','يقود في كل الظروف','تنبيهات فقط','مساعدة في السرعة فقط'],'أتمتة مشروطة.','على المستخدم استعادة التحكم عند الطلب.'],
['📡','sound','على أي ظاهرة يعتمد الرادار لقياس السرعة؟',['تأثير دوبلر','انكسار الضوء','التأثير الكهروضوئي','الاحتكاك'],'تغير التردد مع الحركة.','تغيّر تردد الموجة المرتدة يدل على السرعة.'],
['⚡','chip','في قسمة t / 58 بكود HC-SR04، ما وحدة الناتج؟',['سنتيمتر','متر','مليمتر','ثانية'],'t بالميكروثانية.','كل 58 ميكروثانية ذهاباً وإياباً تقابل 1 سم تقريباً.']]}];
const el=(tag,html,parent=app,cls='')=>{const e=document.createElement(tag);e.innerHTML=html;e.className=cls;parent.append(e);return e};
const clear=()=>app.innerHTML='';
let L,i,score,timer,used;
function home(){clearInterval(timer);clear();el('p','اختر المستوى. لكل مستوى مساعدة 50:50 مرة واحدة، ووقت إضافي مرة واحدة، وتلميح لكل سؤال.');
levels.forEach(l=>el('button',`${l.n} — ${l.q.length} أسئلة، ${l.t} ثانية للسؤال`,app,'level').onclick=()=>{L=l;i=score=0;used={};ask()})}
function ask(){clear();const[emo,img,q,opts,hint,why]=L.q[i],card=el('div','',app,'card');
el('p',`${L.n} | السؤال ${i+1} من ${L.q.length} | ⭐ ${score}`,card);
const clock=el('b','',card),bar=el('i','',el('div','',card,'bar'));
el('div',`<svg viewBox="0 0 230 130" role="img" aria-label="رسم توضيحي للسؤال">${art[img]}</svg>`,card);
el('div',emo,card,'emoji');el('h2',q,card);
const btns=opts.map((t,k)=>({t,k,r:Math.random()})).sort((a,b)=>a.r-b.r).map(o=>{const b=el('button',o.t,card,'opt');b.dataset.k=o.k;return b});
const helps=el('div','',card),msg=el('p','',card);msg.id='msg';msg.setAttribute('aria-live','polite');
let left=L.t;const show=()=>{clock.textContent=`⏱️ ${left}`;bar.style.width=Math.min(100,left/L.t*100)+'%';bar.classList.toggle('low',left<=5)};show();
const end=chosen=>{clearInterval(timer);btns.forEach(b=>{b.disabled=true;if(b.dataset.k==='0')b.classList.add('good')});[...helps.children].forEach(b=>b.disabled=true);
const ok=chosen&&chosen.dataset.k==='0';if(ok)score++;else if(chosen)chosen.classList.add('bad');
msg.textContent=(ok?'✅ أحسنت! ':chosen?'❌ خطأ. ':'⌛ انتهى الوقت. ')+why;
el('button',i<L.q.length-1?'السؤال التالي':'عرض النتيجة',card).onclick=()=>{i++;i<L.q.length?ask():result()}};
btns.forEach(b=>b.onclick=()=>end(b));
el('button','💡 تلميح',helps).onclick=e=>{msg.textContent='💡 '+hint;e.target.disabled=true};
const half=el('button','✂️ 50:50',helps);half.disabled=used.half;half.onclick=()=>{used.half=half.disabled=true;btns.filter(b=>b.dataset.k!=='0').slice(0,2).forEach(b=>b.disabled=true)};
const more=el('button','⏳ +10 ثوان',helps);more.disabled=used.more;more.onclick=()=>{used.more=more.disabled=true;left+=10;show()};
timer=setInterval(()=>{left--;show();if(left<=0)end()},1000)}
function result(){clear();const p=Math.round(score/L.q.length*100),card=el('div','',app,'card');
el('div',p>=80?'🏆':p>=50?'👍':'📚',card,'emoji');el('h2',`نتيجتك: ${score} من ${L.q.length} (${p}%)`,card);
el('p',p>=80?'ممتاز!':p>=50?'جيد، يمكنك التحسن.':'راجع المعلومات وحاول مجدداً.',card);
el('button','🔁 أعد المستوى',card).onclick=()=>{i=score=0;used={};ask()};el('button','🏠 المستويات',card).onclick=home}
home();