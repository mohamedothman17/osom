(function(){"use strict";var w=window.Hub,h=window.HubDecide,A=h.C,N=h.h,g=w.esc,I=w.$,T=w.$$,L=w.ic,u=N.num,D=N.f,M=N.fi,R=N.pct,P=N.inp,H=N.cell,C=N.wait,E=N.name,B=N.rm,O=N.add;function W(n){var t=n.slots,e=n.specs.map(function(s){var a=u(s.cap);return{avail:t.map(function(o){return!!(s.av||{})[o.id]}),cap:isNaN(a)?-1:Math.max(0,Math.floor(a))}}),r=n.specs.map(function(s){return s.id}),i=n.cases.map(function(s){return{st:t.map(function(a){return+(s.st||{})[a.id]||0}),pref:r.indexOf(s.pref)}});return{specs:e,cases:i}}h.schedModel=W,h.tools.sched={no:"05",title:"جدولة الجلسات وتوزيع الحالات",color:"violet",people:!0,say:"وزّع الحالات على الأخصائيين والمواعيد حسب المتاح والسعة والتفضيلات",what:"بتسكّن أكبر عدد ممكن من الحالات في مواعيد متاحة للطرفين من غير ما أخصائي يتحمّل فوق سعته، وبعدها بتقلّل التفضيلات اللي ما اتحققتش. وبتكتب سبب كل تسكين.",when:"لما يبقى عندك حالات أكتر من إنك توزّعها في دماغك: مركز إرشاد، عيادة مدرسية، أو مواعيد تطبيق فردي لمشاركين في بحث.",ex:"8 حالات بأكواد (من غير أسماء) و3 أخصائيين و4 مواعيد في الأسبوع. البيانات افتراضية.",def:function(){return{slots:[{id:"t1",name:""},{id:"t2",name:""}],specs:[{id:"p1",name:"",cap:"",av:{}}],cases:[{id:"q1",code:"",st:{},pref:""}],reviewer:""}},example:function(){var n={slots:[{id:"t1",name:"الأحد 10"},{id:"t2",name:"الأحد 12"},{id:"t3",name:"الثلاثاء 10"},{id:"t4",name:"الخميس 11"}],specs:[{id:"p1",name:"أخصائي أ",cap:"3",av:{t1:1,t2:1,t3:1,t4:1}},{id:"p2",name:"أخصائي ب",cap:"3",av:{t1:1,t3:1,t4:1}},{id:"p3",name:"أخصائي ج",cap:"2",av:{t2:1,t4:1}}],cases:[],reviewer:""},t=[["2100","p1"],["1200",""],["0210","p2"],["1021",""],["2001","p3"],["0120",""],["1102","p1"],["0012",""]];return t.forEach(function(e,r){var i={};n.slots.forEach(function(s,a){i[s.id]=+e[0][a]}),n.cases.push({id:"q"+(r+1),code:"ح-0"+(r+1),st:i,pref:e[1]})}),n},form:function(n){var t=n.slots.map(function(s,a){return E(s,a,"ميعاد")}),e=n.specs.map(function(s,a){return E(s,a,"أخصائي")}),r=t.map(function(s){return'<th scope="col">'+g(s)+"</th>"}).join(""),i=["مش متاح","متاح","مفضّل"];return'<div class="card mdc-card"><h2>1. المواعيد</h2><p class="muted">كل ميعاد = جلسة واحدة لكل أخصائي. من 1 لـ 8.</p><div class="mdc-fields">'+n.slots.map(function(s,a){return'<div class="mdc-li">'+H("slots."+a+".name",s.name,"الميعاد "+(a+1),!0,"ميعاد "+(a+1))+(n.slots.length>1?B("del-slots",a,"الميعاد "+(a+1)):"")+"</div>"}).join("")+"</div>"+O("add-slots","زوّد ميعاد",n.slots.length>=8)+'</div><div class="card mdc-card"><h2>2. الأخصائيين</h2><p class="muted">دوس على الخانة عشان تبدّل بين متاح ومش متاح. السعة = أقصى عدد جلسات ياخدها (سيبها فاضية لو من غير حد).</p><div class="mdc-scroll" tabindex="0" role="group" aria-label="الأخصائيين"><table class="mdc-matrix"><thead><tr><th scope="col" class="mdc-corner">الأخصائي</th><th scope="col">السعة</th>'+r+"</tr></thead><tbody>"+n.specs.map(function(s,a){return'<tr><th scope="row"><span class="mdc-th">'+H("specs."+a+".name",s.name,"الأخصائي "+(a+1),!0,"أخصائي "+(a+1))+(n.specs.length>1?B("del-specs",a,"الأخصائي "+(a+1)):"")+"</span></th><td>"+H("specs."+a+".cap",s.cap,"سعة الأخصائي "+(a+1),!1,"من غير حد")+"</td>"+n.slots.map(function(o,l){var v=(s.av||{})[o.id]?1:0;return'<td><button type="button" class="mdc-tri" data-s="'+v+'" data-act="av" data-arg="'+a+"|"+o.id+'" data-keep="av'+a+"-"+l+'" aria-label="'+g(e[a]+"، "+t[l]+": "+i[v])+'">'+i[v]+"</button></td>"}).join("")+"</tr>"}).join("")+"</tbody></table></div>"+O("add-specs","زوّد أخصائي",n.specs.length>=6)+'</div><div class="card mdc-card"><h2>3. الحالات</h2><p class="muted"><strong>اكتب أكواد بس، من غير أسماء.</strong> دوس على الخانة: مش متاح ← متاح ← مفضّل.</p><div class="mdc-scroll" tabindex="0" role="group" aria-label="الحالات"><table class="mdc-matrix"><thead><tr><th scope="col" class="mdc-corner">كود الحالة</th>'+r+'<th scope="col">أخصائي مطلوب</th></tr></thead><tbody>'+n.cases.map(function(s,a){return'<tr><th scope="row"><span class="mdc-th">'+H("cases."+a+".code",s.code,"كود الحالة "+(a+1),!0,"ح-"+(a+1))+(n.cases.length>1?B("del-cases",a,"الحالة "+(a+1)):"")+"</span></th>"+n.slots.map(function(o,l){var v=+(s.st||{})[o.id]||0;return'<td><button type="button" class="mdc-tri" data-s="'+v+'" data-act="cs" data-arg="'+a+"|"+o.id+'" data-keep="cs'+a+"-"+l+'" aria-label="'+g((s.code||"حالة "+(a+1))+"، "+t[l]+": "+i[v])+'">'+i[v]+"</button></td>"}).join("")+'<td><select data-p="cases.'+a+'.pref" aria-label="الأخصائي المطلوب للحالة '+(a+1)+'"><option value="">أي أخصائي</option>'+w.opts(n.specs.map(function(o,l){return[o.id,e[l]]}),s.pref)+"</select></td></tr>"}).join("")+"</tbody></table></div>"+O("add-cases","زوّد حالة",n.cases.length>=40)+'</div><div class="card mdc-card"><h2>4. مين هيراجع؟</h2><label class="mdc-f"><span class="mdc-fl">اسم المسؤول اللي هيراجع المسودة ويعتمدها<span class="hint">لازم عشان تنزّل الجدول. الاسم بيتكتب على المسودة.</span></span><input type="text" data-p="reviewer" data-gate value="'+g(n.reviewer||"")+'" autocomplete="off"></label></div>'},gate:function(n){return String(n.reviewer||"").trim()?"":"اكتب اسم المسؤول اللي هيراجع المسودة الأول."},act:function(n,t,e){var r=String(e||"").split("|"),i=/^(add|del)-(slots|specs|cases)$/.exec(t);if(t==="av"){var s=n.specs[+r[0]];s.av=s.av||{},s.av[r[1]]=s.av[r[1]]?0:1}else if(t==="cs"){var a=n.cases[+r[0]];a.st=a.st||{},a.st[r[1]]=((+a.st[r[1]]||0)+1)%3}else i&&i[1]==="add"?n[i[2]].push(i[2]==="slots"?{id:w.uid(),name:""}:i[2]==="specs"?{id:w.uid(),name:"",cap:"",av:{}}:{id:w.uid(),code:"",st:{},pref:""}):i&&n[i[2]].splice(+e,1)},out:function(n){var t=n.slots.map(function(c,f){return E(c,f,"ميعاد")}),e=n.specs.map(function(c,f){return E(c,f,"أخصائي")}),r=n.cases.map(function(c,f){return String(c.code||"").trim()||"ح-"+(f+1)}),i=W(n);if(!i.specs.some(function(c){return c.avail.some(Boolean)}))return C("حدّد مواعيد متاحة لأخصائي واحد على الأقل، أو حمّل المثال.");if(!i.cases.some(function(c){return c.st.some(Boolean)}))return C("حدّد لكل حالة المواعيد المتاحة ليها.");var s=A.schedule(n.slots.length,i.specs,i.cases,1,1),a=String(n.reviewer||"").trim(),o=0,l=0;s.detail.forEach(function(c){c&&(c.hadSlotPref&&!c.slotPref&&o++,c.specAsked&&!c.specMet&&l++)});var v='<div class="mdc-scroll" tabindex="0" role="group" aria-label="مسودة الجدول"><table class="mdc-table mdc-grid-s"><thead><tr><th scope="col">الأخصائي</th>'+t.map(function(c){return'<th scope="col">'+g(c)+"</th>"}).join("")+'<th scope="col">الحمل</th></tr></thead><tbody>'+e.map(function(c,f){var j=0,S=t.map(function(d,y){var p=-1;return s.detail.forEach(function(x,U){x&&x.p===f&&x.t===y&&(p=U)}),p>-1&&j++,"<td>"+(p>-1?'<span class="mdc-seat">'+g(r[p])+"</span>":i.specs[f].avail[y]?'<span class="mdc-free">فاضي</span>':'<span class="mdc-free">—</span>')+"</td>"}).join("");return'<tr><th scope="row">'+g(c)+"</th>"+S+"<td>"+M(j)+(i.specs[f].cap>=0?" من "+M(i.specs[f].cap):"")+"</td></tr>"}).join("")+"</tbody></table></div>",m='<ul class="mdc-why">'+s.detail.map(function(c,f){if(!c){var j=!1;return i.specs.forEach(function(d){d.avail.forEach(function(y,p){y&&i.cases[f].st[p]&&(j=!0)})}),'<li><span class="mdc-seat">'+g(r[f])+'</span><p class="un">ما اتسكّنتش</p><p class="r un">'+(j?"كل الأماكن الممكنة ليها اتملت، أو سعة الأخصائيين المتاحين في مواعيدها خلصت. محتاجة ميعاد زيادة أو سعة أكبر.":"مفيش ولا ميعاد مشترك بين المتاح ليها والمتاح لأي أخصائي.")+"</p></li>"}var S=["الحالة والأخصائي متاحين في الميعاد ده"];return c.slotPref?S.push("وهو من مواعيدها المفضّلة"):c.hadSlotPref&&S.push("الميعاد مش من المفضّلة عندها: تسكينها في مفضّل كان هيقلّل عدد الحالات المتسكّنة أو يكسر تفضيلات أكتر"),c.specAsked&&S.push(c.specMet?"ومع الأخصائي المطلوب":"مش مع الأخصائي المطلوب: هو مش متاح في مواعيدها أو سعته خلصت"),'<li><span class="mdc-seat">'+g(r[f])+"</span><p><strong>"+g(t[c.t])+"</strong> مع <strong>"+g(e[c.p])+'</strong></p><p class="r">'+S.join("، ")+".</p></li>"}).join("")+"</ul>",k='<div class="mdc-draft"><span class="mdc-draft-k">مسودة، مش جدول نهائي</span><p>'+(a?"يراجعها ويعتمدها: <strong>"+g(a)+"</strong>. ":"<strong>لسه ما اتكتبش اسم المسؤول عن المراجعة.</strong> ")+'الأداة ما تعرفش حاجة عن الحالات غير المواعيد والتفضيلات. الأولوية الإكلينيكية، والعلاقة العلاجية، وظروف كل حالة قرار المسؤول، مش قرار الخوارزمية.</p></div><ul class="mdc-stats"><li><b class="num">'+s.placed+" من "+i.cases.length+'</b><span>حالة اتسكّنت</span></li><li><b class="num">'+o+'</b><span>تفضيل ميعاد ما اتحققش</span></li><li><b class="num">'+l+'</b><span>طلب أخصائي ما اتحققش</span></li></ul><div class="mdc-res"><h3>المسودة</h3>'+v+'</div><div class="mdc-res"><h3>سبب كل تسكين</h3>'+m+'</div><p class="small muted mdc-method">الطريقة: '+(s.method==="hungarian"?"الخوارزمية المجرية (Hungarian) لمسألة التعيين، لأن سعة الأخصائيين مش مقيِّدة هنا.":"تدفق بأقل تكلفة (min-cost max-flow) لأن فيه سعات مقيِّدة.")+" الطريقتين بيدّوا حل أمثل مضبوط مش تقريبي: أكبر عدد متسكّن أولاً، وبعده أقل عدد تفضيلات مكسورة. ممكن يبقى فيه أكتر من حل بنفس الجودة، والأداة بتعرض واحد منهم. الحالات كلها بتتعامل بنفس الوزن، ومفيش ترتيب للحالات حسب «الاحتياج».</p>",q=[["DRAFT مسودة تحتاج مراجعة واعتماد",w.today()],["المراجِع المسؤول",a],[],["كود الحالة","الميعاد","الأخصائي","تفضيل الميعاد","الأخصائي المطلوب"]].concat(s.detail.map(function(c,f){return c?[r[f],t[c.t],e[c.p],c.hadSlotPref?c.slotPref?"اتحقق":"ما اتحققش":"مفيش",c.specAsked?c.specMet?"اتحقق":"ما اتحققش":"مفيش"]:[r[f],"ما اتسكّنتش","","",""]}));return{html:k,csv:q,json:{status:"DRAFT",reviewer:a,method:s.method,exact:!0,placed:s.placed,cases:i.cases.length,unmetSlotPreferences:o,unmetSpecialistRequests:l,assignments:s.detail.map(function(c,f){return c?{code:r[f],slot:t[c.t],specialist:e[c.p],slotPreferred:c.slotPref,specialistRequestMet:c.specAsked?c.specMet:null}:{code:r[f],slot:null}})}}}},h.tools.queue={no:"06",title:"طابور الانتظار وعدد الأخصائيين",color:"lilac",say:"محتاج كام أخصائي عشان الانتظار ما يطولش؟",what:"بتحسب نسبة انشغال الأخصائيين، واحتمال إن اللي ييجي يستنى، ومتوسط الانتظار وطول الطابور، وأقل عدد أخصائيين يحقق انتظار مقبول.",when:"لتخطيط خدمة بييجي لها الناس من غير ميعاد: مركز إرشاد جامعي، خط مساندة، أو عيادة مفتوحة. لو الشغل كله بمواعيد محجوزة، النموذج ده مش ليك.",ex:"مركز إرشاد بييجي له في المتوسط 4 حالات في الساعة، والجلسة 40 دقيقة، وفيه 4 أخصائيين، والمطلوب انتظار 5 دقايق في المتوسط. الأرقام افتراضية.",def:function(){return{lam:"",svc:"",c:"",target:""}},example:function(){return{lam:"4",svc:"40",c:"4",target:"5"}},form:function(n){return'<div class="card mdc-card"><h2>الخدمة</h2><div class="mdc-fields">'+P("lam",n.lam,"متوسط اللي بييجوا في الساعة")+P("svc",n.svc,"متوسط مدة الجلسة بالدقايق")+P("c",n.c,"عدد الأخصائيين الموجودين")+P("target",n.target,"أقصى متوسط انتظار مقبول بالدقايق",{hint:"اختياري"})+'</div><p class="small muted">خُد المتوسطات من سجل فعلي لأسبوعين على الأقل، وفي ساعات الذروة لوحدها لو الضغط مش ثابت.</p></div>'},out:function(n){var t=u(n.lam),e=u(n.svc),r=u(n.c),i=u(n.target);if(!(t>0)||!(e>0))return C("اكتب متوسط الوصول في الساعة ومتوسط مدة الجلسة، أو حمّل المثال.");if(!(r>=1)||r!==Math.floor(r)||r>200)return C("اكتب عدد الأخصائيين (عدد صحيح).");var s=60/e,a=A.mmc(t,s,r),o=Math.floor(t/s)+1,l=i>0?A.mmcStaff(t,s,i/60):null,v=[],m;for(m=Math.max(1,o-1);m<=Math.max(o+5,r+1,(l||0)+1)&&v.length<12;m++)v.push([m,A.mmc(t,s,m)]);var k='<div class="mdc-scroll" tabindex="0" role="group" aria-label="مقارنة عدد الأخصائيين"><table class="mdc-table"><thead><tr><th scope="col">عدد الأخصائيين</th><th scope="col">نسبة الانشغال</th><th scope="col">احتمال الانتظار</th><th scope="col">متوسط الانتظار (دقيقة)</th><th scope="col">متوسط الطابور</th></tr></thead><tbody>'+v.map(function(d){var y=d[1],p=d[0]===r,x=d[0]===l;return'<tr><th scope="row">'+M(d[0])+(p?" (الحالي)":"")+(x?" (المطلوب)":"")+"</th>"+(y.stable?"<td>"+R(y.rho)+"</td><td>"+R(y.pw)+"</td><td>"+D(y.wq*60,1)+"</td><td>"+D(y.lq,2)+"</td>":"<td>"+R(y.rho)+'</td><td colspan="3">الطابور بيكبر من غير حد</td>')+"</tr>"}).join("")+"</tbody></table></div>",q='<p class="notice">النموذج M/M/c بيفترض إن الناس بتيجي عشوائي (بواسون)، ومدة الجلسة متغيّرة (أُسّية)، والكل بيستنى دوره ومحدش بيمشي. الجلسات اللي مدتها شبه ثابتة بتخلّي الانتظار الحقيقي أقل شوية من المحسوب. اعتبر الأرقام تقدير للتخطيط، مش وعد.</p>',c;a.stable?c='<div class="mdc-hero"><p class="mdc-hero-k">متوسط الانتظار قبل الجلسة</p><p class="mdc-hero-v"><span class="num">'+N.fx(a.wq*60,1)+'</span> <small>دقيقة</small></p><p class="mdc-hero-s">'+R(a.pw,0)+" من اللي بييجوا بيستنوا، واللي بيستنى فعلاً بيستنى في المتوسط "+D(60/a.rate,1)+' دقيقة.</p></div><ul class="mdc-stats"><li><b class="num">'+(a.rho*100).toFixed(0)+'%</b><span>نسبة انشغال الأخصائيين</span></li><li><b class="num">'+N.fx(a.lq,2)+'</b><span>متوسط عدد المنتظرين</span></li><li><b class="num">'+N.fx(a.w*60,1)+"</b><span>دقيقة: الانتظار + الجلسة</span></li>"+(i>0?'<li><b class="num">'+(A.mmcTail(a,i/60)*100).toFixed(1)+"%</b><span>احتمال الانتظار أكتر من "+N.fx(i,0)+" دقيقة</span></li>":"")+"</ul>":c='<div class="mdc-verdict warn"><h3>العدد ده ما يكفيش</h3><p>الحمل '+D(a.a,2)+" جلسة في نفس الوقت في المتوسط، و"+M(r)+" أخصائيين نسبة انشغالهم "+R(a.rho,0)+". الطابور هيفضل يكبر. أقل عدد يخلّي الخدمة مستقرة: <strong>"+M(o)+"</strong>.</p></div>";var f=i>0?'<div class="mdc-verdict '+(l&&l<=r?"ok":"warn")+'"><h3>'+(l&&l<=r?L("check")+"العدد الحالي يحقق الهدف":"محتاج "+(l?M(l)+" أخصائيين":"أكتر من 200 أخصائي"))+"</h3><p>أقل عدد يخلّي متوسط الانتظار "+D(i,0)+" دقايق أو أقل: <strong>"+(l?M(l):"—")+"</strong>"+(l&&l>r?"، يعني "+M(l-r)+" زيادة عن الموجود.":".")+(a.stable&&a.rho>.85?" خد بالك: انشغال فوق 85% معناه إن أي زيادة صغيرة في الوصول بتطوّل الطابور بسرعة، وكمان مفيش وقت للتوثيق والراحة.":"")+"</p></div>":"",j=c+f+'<div class="mdc-res"><h3>لو غيّرت العدد</h3>'+k+"</div>"+q,S=[["طابور الانتظار M/M/c",w.today()],[],["الوصول في الساعة",t],["مدة الجلسة (دقيقة)",e],["معدل الخدمة في الساعة",s.toFixed(4)],["الحمل (إرلانج)",a.a.toFixed(4)],[],["عدد الأخصائيين","الانشغال","احتمال الانتظار","متوسط الانتظار (دقيقة)","متوسط الطابور"]].concat(v.map(function(d){var y=d[1];return y.stable?[d[0],y.rho.toFixed(4),y.pw.toFixed(4),(y.wq*60).toFixed(3),y.lq.toFixed(4)]:[d[0],y.rho.toFixed(4),"غير مستقر","",""]}),l?[[],["العدد المطلوب للهدف",l]]:[]);return{html:j,csv:S,json:{arrivalsPerHour:t,serviceMinutes:e,servers:r,offeredLoad:a.a,utilisation:a.rho,stable:a.stable,pWait:a.pw,meanWaitMinutes:a.stable?a.wq*60:null,meanQueue:a.lq,staffForTarget:l,table:v.map(function(d){return{servers:d[0],utilisation:d[1].rho,pWait:d[1].pw,waitMinutes:d[1].stable?d[1].wq*60:null}})}}}};function $(n){var t=[],e=[];return String(n||"").split(/\r?\n/).forEach(function(r,i){if(r.trim()){var s=r.split(/[,\t;،]/).map(function(l){return l.trim()}),a=u(s[2]),o=s[3]===void 0||s[3]===""?NaN:u(s[3]);if(!s[0]||!s[1]||isNaN(a)){e.push(i+1);return}t.push({code:s[0],area:s[1],disc:a,diff:isNaN(o)?null:o})}}),{items:t,bad:e}}function V(n,t,e){var r={};return t.forEach(function(i){r[i]=e}),String(n||"").split(/[,،\n]/).forEach(function(i){var s=i.split(/[=:]/);s.length===2&&t.indexOf(s[0].trim())>-1&&!isNaN(u(s[1]))&&(r[s[0].trim()]=Math.max(0,Math.floor(u(s[1]))))}),r}h.parseItems=$,h.tools.short={no:"07",title:"تجميع صورة مختصرة من مقياس",color:"mint",people:!0,say:"اختار أحسن k بنود مع الحفاظ على تمثيل كل مجال",what:"من جدول بنودك (المجال، ومعامل التمييز أو ارتباط البند بالدرجة الكلية، والصعوبة لو موجودة) بتختار مجموعة البنود اللي مجموع تمييزها أعلى، بشرط كل مجال ياخد حقه.",when:"لما المقياس طويل على المفحوصين وعايز صورة أقصر، ومعاك تحليل بنود من عينة حقيقية.",ex:"مقياس من 16 بند في 4 مجالات، والمطلوب 8 بنود: 2 على الأقل من كل مجال، ومتوسط صعوبة بين 0.40 و 0.60. الأرقام افتراضية.",def:function(){return{text:"",k:"",each:"1",mins:"",lo:"",hi:""}},example:function(){var n=["الخوف من التقييم","التجنب","الأعراض الجسمية","القلق في التفاعل"],t=[.62,.48,.55,.31,.58,.44,.37,.66,.29,.52,.61,.4,.57,.35,.49,.63],e=[.45,.62,.38,.71,.52,.3,.66,.48,.25,.55,.41,.74,.5,.33,.58,.44];return{text:t.map(function(r,i){return"ب"+(i+1)+"، "+n[i%4]+"، "+r.toFixed(2)+"، "+e[i].toFixed(2)}).join(`
`),k:"8",each:"2",mins:"",lo:"0.40",hi:"0.60"}},form:function(n){return'<div class="card mdc-card mdc-paste"><h2>البنود</h2><label class="mdc-f"><span class="mdc-fl">بند في كل سطر: الكود، المجال، التمييز، الصعوبة<span class="hint">افصل بفاصلة. التمييز = ارتباط البند المصحَّح بالدرجة الكلية أو معامل التمييز. الصعوبة اختيارية (نسبة من 0 لـ 1). تقدر تلصق من Excel.</span></span><textarea data-p="text" spellcheck="false">'+g(n.text)+'</textarea></label></div><div class="card mdc-card"><h2>القيود</h2><div class="mdc-fields">'+P("k",n.k,"عدد بنود الصورة المختصرة k")+P("each",n.each,"أقل عدد من كل مجال")+P("mins",n.mins,"استثناءات لمجالات معيّنة",{text:!0,hint:"اختياري. مثال: التجنب=3، الأعراض الجسمية=1"})+P("lo",n.lo,"أقل متوسط صعوبة",{hint:"اختياري"})+P("hi",n.hi,"أعلى متوسط صعوبة",{hint:"اختياري"})+"</div></div>"},out:function(n){var t=$(n.text),e=t.items,r=u(n.k);if(e.length<2)return C("الصق جدول البنود (الكود، المجال، التمييز، الصعوبة) أو حمّل المثال."+(t.bad.length?" السطور دي مش مقروءة: "+t.bad.join("، ")+".":""));if(!(r>=1)||r!==Math.floor(r)||r>=e.length)return C("اكتب k: عدد صحيح أقل من عدد البنود ("+e.length+").");var i=[];e.forEach(function(p){i.indexOf(p.area)<0&&i.push(p.area)});var s=u(n.each);(isNaN(s)||s<0)&&(s=0);var a=V(n.mins,i,Math.floor(s)),o=u(n.lo),l=u(n.hi),v=!isNaN(o)||!isNaN(l);if(v&&e.some(function(p){return p.diff===null}))return C("حطّيت قيد على الصعوبة، بس فيه بنود من غير صعوبة. اكتب الصعوبة لكل البنود أو شيل القيد.");var m=A.shortForm(e,r,a,isNaN(o)?void 0:o,isNaN(l)?void 0:l,3e6);if(!m.ok)return C(m.why==="mins"?"مجموع الحد الأدنى للمجالات أكبر من k. قلّل الحد الأدنى أو كبّر k.":m.why==="limit"?"المسألة كبيرة ومالقيناش حل في الحد المسموح. خفّف القيود.":"مفيش مجموعة بنود تحقق كل القيود دي مع بعض. وسّع مدى الصعوبة أو قلّل الحد الأدنى.");var k=A.shortForm(e,r,{},void 0,void 0,1e5),q={},c={};i.forEach(function(p){q[p]=0,c[p]=0}),m.set.forEach(function(p){q[e[p].area]++}),k.set.forEach(function(p){c[e[p].area]++});var f=e.reduce(function(p,x){return p+x.disc},0)/e.length,j=i.filter(function(p){return c[p]<a[p]}),S=i.map(function(p){return'<tr><th scope="row">'+g(p)+"</th><td>"+M(q[p])+" من "+M(e.filter(function(x){return x.area===p}).length)+"</td><td>"+m.set.filter(function(x){return e[x].area===p}).map(function(x){return'<span class="mdc-seat">'+g(e[x].code)+"</span> "+D(e[x].disc,2)}).join("  ")+"</td></tr>"}).join(""),d='<div class="mdc-hero"><p class="mdc-hero-k">الصورة المختصرة المقترحة ('+M(r)+' بنود)</p><p class="mdc-hero-v">'+m.set.map(function(p){return g(e[p].code)}).join(" · ")+'</p><p class="mdc-hero-s">متوسط التمييز '+D(m.meanDisc,3)+" (المقياس الكامل "+D(f,3)+")"+(e[0].diff!==null?"، ومتوسط الصعوبة "+D(m.meanDiff,3):"")+'</p></div><div class="mdc-res"><h3>التغطية</h3><div class="mdc-scroll" tabindex="0" role="group" aria-label="تغطية المجالات"><table class="mdc-table mdc-grid-s"><thead><tr><th scope="col">المجال</th><th scope="col">المختار</th><th scope="col">البنود وتمييزها</th></tr></thead><tbody>'+S+"</tbody></table></div><p>"+(j.length?"لو أخدت أعلى "+M(r)+" بنود في التمييز من غير قيود، متوسط التمييز كان هيبقى "+D(k.meanDisc,3)+" بس "+j.map(function(p){return"«"+g(p)+"»"}).join(" و")+" كان هيتمثّل بأقل من المطلوب. القيود كلّفتك "+D(k.meanDisc-m.meanDisc,3)+" في متوسط التمييز مقابل الحفاظ على محتوى المقياس.":"أعلى البنود تمييزاً بتحقق القيود لوحدها"+(Math.abs(k.sum-m.sum)>1e-9?" ما عدا قيد الصعوبة، واللي كلّف "+D(k.meanDisc-m.meanDisc,3)+" في متوسط التمييز.":"، فالقيود ما كلّفتش حاجة."))+'</p></div><p class="small muted mdc-method">الطريقة: '+(m.exact?"تفريع وتحديد (branch and bound)، والحل أمثل مضبوط: مفيش مجموعة تانية تحقق القيود ومجموع تمييزها أعلى (اتفحص "+M(m.nodes)+" احتمال).":"تفريع وتحديد وقف عند حد البحث، فده أحسن حل لقيناه ومش مضمون إنه الأمثل. خفّف القيود أو قلّل البنود للحصول على حل مضبوط.")+'</p><p class="notice">ده اقتراح إحصائي مش مقياس جاهز. اختيار البنود من نفس العينة بيضخّم الأرقام، فالصورة المختصرة لازم تتطبّق على عينة جديدة ويتحسب ثباتها وصدقها من الأول، ومتخصص يراجع إن محتوى كل مجال لسه متمثّل. ودرجاتها ما تتفسّرش بمعايير المقياس الكامل.</p>',y=[["صورة مختصرة",w.today()],["الحل",m.exact?"أمثل مضبوط":"أفضل حل موجود (غير مضمون)"],[],["الكود","المجال","التمييز","الصعوبة","مختار"]].concat(e.map(function(p,x){return[p.code,p.area,p.disc,p.diff===null?"":p.diff,m.set.indexOf(x)>-1?1:0]}),[[],["متوسط التمييز",m.meanDisc.toFixed(4)],["متوسط الصعوبة",e[0].diff!==null?m.meanDiff.toFixed(4):""]]);return{html:d,csv:y,json:{k:r,exact:m.exact,nodes:m.nodes,selected:m.set.map(function(p){return e[p]}),meanDiscrimination:m.meanDisc,meanDifficulty:e[0].diff!==null?m.meanDiff:null,coverage:q,unconstrainedTopK:{meanDiscrimination:k.meanDisc,coverage:c},note:"Statistical suggestion only. Re-validate on a new sample."}}}};function b(n){return'<pre class="mdc-math">'+g(n)+"</pre>"}function F(n,t,e,r){return"<dl><dt>متغيرات القرار</dt><dd>"+n+"</dd><dt>دالة الهدف</dt><dd>"+t+"</dd><dt>القيود</dt><dd>"+e+"</dd></dl>"+(r?'<p class="small muted">'+r+"</p>":"")}h.model={ahp:F("وزن لكل معيار w_i، ودرجة محلية لكل بديل تحت كل معيار v_ai."+b("w = (w_1 … w_n),  w_i > 0"),"المتجه الذاتي الرئيسي لمصفوفة المقارنات A، وبعده الدرجة الكلية:"+b(`A w = λmax w
score_a = Σ_i  w_i · v_ai`),"المصفوفة تبادلية، والأوزان مجموعها 1، والاتساق مقبول:"+b(`a_ji = 1 / a_ij,   Σ w_i = 1
CI = (λmax − n) / (n − 1)
CR = CI / RI(n) ≤ 0.10`),"RI من جدول ساعتي: 0.58، 0.90، 1.12، 1.24، 1.32، 1.41، 1.45، 1.49 لـ n من 3 لـ 10. المتجه الذاتي بيتحسب بالتكرار (power iteration)."),topsis:F("مفيش متغيرات قرار بالمعنى الحرفي: بنحسب لكل بديل معامل قرب C_a."+b("x_aj = قيمة البديل a على المعيار j"),"رتّب تنازلياً حسب:"+b(`r_aj = x_aj / sqrt(Σ_a x_aj²)
v_aj = w_j · r_aj
D+_a = sqrt(Σ_j (v_aj − v+_j)²)
D−_a = sqrt(Σ_j (v_aj − v−_j)²)
C_a = D−_a / (D+_a + D−_a)`),"المثالي والأسوأ حسب نوع المعيار:"+b(`v+_j = max_a v_aj  (مكسب)   أو   min_a v_aj  (تكلفة)
v−_j = العكس
Σ w_j = 1`),""),strata:F("عدد المشاركين من كل طبقة."+b("n_h  صحيح،  h = 1 … H"),"أقل تباين لمتوسط العينة الطبقية:"+b(`min  Var = Σ_h  W_h² · S_h² / n_h · (1 − n_h / N_h)
W_h = N_h / N`),"حجم ثابت أو ميزانية، وحدود لكل طبقة:"+b(`Σ_h n_h = n        أو        c0 + Σ_h c_h · n_h ≤ B
m ≤ n_h ≤ N_h`),"الحل المعروف: n_h ∝ N_h (متناسب)، n_h ∝ N_h·S_h (نيمان)، n_h ∝ N_h·S_h/√c_h (أمثل بالتكلفة)."),power:F("حجم العينة."+b("n  صحيح (في كل مجموعة، أو أزواج، أو كلي)"),"أقل عينة تحقق القوة، أو أعلى قوة في حدود الميزانية:"+b(`min n   s.t.  Power(n; ES, α) ≥ 1 − β
أو
max Power(n; ES, α)   s.t.  Cost(n) ≤ B`),"التكلفة والقوة:"+b(`Cost(n) = F + c · n · g + c_cl · ceil(n · g / m)
Power = P( |T| > t_crit ),   T ~ noncentral t(df, δ)
δ = d·sqrt(n/2)  (مستقلتين)   |   δ = dz·sqrt(n)  (مرتبط)
ANOVA:  λ = f² · N,   F ~ noncentral F(k−1, N−k, λ)`),"g عدد المجموعات، m حجم المجموعة الجاهزة. مع ICC العينة الفعّالة = n ÷ (1 + (m − 1)·ICC)."),sched:F("متغير ثنائي لكل (حالة، أخصائي، ميعاد)."+b("x_ipt ∈ {0, 1}   = 1 لو الحالة i مع الأخصائي p في الميعاد t"),"أكبر عدد متسكّن أولاً، وبعده أقل تفضيلات مكسورة:"+b(`lexmin  ( −Σ x_ipt ,  Σ pen_ipt · x_ipt )
pen_ipt = [t مش مفضّل للحالة i] + [p مش الأخصائي المطلوب]`),b(`Σ_p Σ_t x_ipt ≤ 1            كل حالة مرة واحدة بالكتير
Σ_i x_ipt ≤ 1                 جلسة واحدة لكل أخصائي في الميعاد
Σ_i Σ_t x_ipt ≤ cap_p         سعة الأخصائي
x_ipt = 0  لو الحالة أو الأخصائي مش متاح في t`),"مصفوفة القيود هنا من نوع شبكات التدفق، فالحل الأمثل بيطلع صحيح من غير تفريع."),queue:F("عدد الأخصائيين."+b("c  صحيح"),"أقل عدد يحقق هدف الانتظار:"+b("min c   s.t.  Wq(c) ≤ W*"),"صيغ M/M/c (إرلانج C):"+b(`a = λ / μ,   ρ = a / c < 1
P0 = [ Σ_{k=0}^{c−1} a^k / k!  +  a^c / (c! · (1 − ρ)) ]^−1
Pw = a^c / (c! · (1 − ρ)) · P0
Lq = Pw · ρ / (1 − ρ),   Wq = Lq / λ
P(wait > t) = Pw · exp(−(c·μ − λ) · t)`),""),short:F("متغير ثنائي لكل بند."+b("y_i ∈ {0, 1}   = 1 لو البند i في الصورة المختصرة"),"أعلى مجموع تمييز:"+b("max  Σ_i  d_i · y_i"),b(`Σ_i y_i = k
Σ_{i ∈ مجال a} y_i ≥ m_a          لكل مجال
lo · k ≤ Σ_i b_i · y_i ≤ hi · k     متوسط الصعوبة`),"d_i تمييز البند و b_i صعوبته.")};function _(n){return JSON.stringify(n)}function z(n,t){return`# -*- coding: utf-8 -*-
# `+n+`
# Reproduces the model from the decision tools with the numbers you entered.
# Requires: `+t+`
`}h.py={ahp:function(n){var t=h.ahpAll(n),e=n.crit.map(function(i,s){return E(i,s,"معيار")}),r=n.alts.map(function(i,s){return E(i,s,"بديل")});return z("AHP: principal eigenvector, consistency ratio and final ranking","numpy")+`import numpy as np

criteria = `+_(e)+`
alternatives = `+_(r)+`
A = np.array(`+_(t.A)+`)
per_criterion = [np.array(m) for m in `+_(t.per.map(function(i){return i.A}))+`]
RI = {1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12, 6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45, 10: 1.49}

def priorities(M):
    vals, vecs = np.linalg.eig(M)
    i = np.argmax(vals.real)
    w = np.abs(vecs[:, i].real)
    w = w / w.sum()
    n = len(M)
    lam = vals[i].real
    ci = (lam - n) / (n - 1) if n > 1 else 0.0
    cr = ci / RI[n] if RI[n] else 0.0
    return w, lam, ci, cr

w, lam, ci, cr = priorities(A)
print("criteria weights:")
for name, x in zip(criteria, w):
    print("  %s: %.4f" % (name, x))
print("lambda max = %.4f, CI = %.4f, CR = %.4f" % (lam, ci, cr))
local = []
for name, M in zip(criteria, per_criterion):
    v, l2, c2, r2 = priorities(M)
    local.append(v)
    print("alternatives under %s: CR = %.4f" % (name, r2))
scores = np.array(local).T @ w
for k in np.argsort(-scores):
    print("%s: %.4f" % (alternatives[k], scores[k]))
`},topsis:function(n){var t=n.crit.map(function(i,s){return E(i,s,"معيار")}),e=n.alts.map(function(i,s){return E(i,s,"بديل")}),r=n.alts.map(function(i){return n.crit.map(function(s){var a=u((n.x[i.id]||{})[s.id]);return isNaN(a)?0:a})});return z("TOPSIS with vector normalisation","numpy")+`import numpy as np

criteria = `+_(t)+`
alternatives = `+_(e)+`
X = np.array(`+_(r)+`, dtype=float)
weights = np.array(`+_(n.crit.map(function(i){var s=u(i.w);return isNaN(s)?0:s}))+`, dtype=float)
kinds = `+_(n.crit.map(function(i){return i.kind}))+`  # benefit: larger is better, cost: smaller is better

w = weights / weights.sum()
V = X / np.sqrt((X ** 2).sum(axis=0)) * w
best = np.array([V[:, j].min() if kinds[j] == "cost" else V[:, j].max() for j in range(len(w))])
worst = np.array([V[:, j].max() if kinds[j] == "cost" else V[:, j].min() for j in range(len(w))])
d_plus = np.sqrt(((V - best) ** 2).sum(axis=1))
d_minus = np.sqrt(((V - worst) ** 2).sum(axis=1))
closeness = d_minus / (d_plus + d_minus)
for k in np.argsort(-closeness):
    print("%s: C = %.4f (D+ = %.4f, D- = %.4f)" % (alternatives[k], closeness[k], d_plus[k], d_minus[k]))
`},strata:function(n){var t=n.rows.map(function(e,r){return[E(e,r,"طبقة"),u(e.N)||0,u(e.S)||0,u(e.c)>0?u(e.c):1]});return z("Stratified sample allocation: proportional, Neyman and cost-optimal","Python 3 standard library only")+`import math

# name, N_h, S_h, cost per participant
strata = `+_(t)+`
n = `+(u(n.n)>0?Math.floor(u(n.n)):100)+`
minimum = `+(u(n.min)>=0?Math.floor(u(n.min)):0)+`

def share(weights, n, lo, hi):
    """Proportional shares with bounds; largest remainders keep the total equal to n."""
    H = len(weights)
    fixed = [None] * H
    while True:
        left = n - sum(v for v in fixed if v is not None)
        sw = sum(w for w, v in zip(weights, fixed) if v is None)
        val = [fixed[h] if fixed[h] is not None else left * weights[h] / sw for h in range(H)]
        over = [h for h in range(H) if fixed[h] is None and val[h] > hi[h]]
        if over:
            for h in over:
                fixed[h] = hi[h]
            continue
        under = [h for h in range(H) if fixed[h] is None and val[h] < lo[h]]
        if under:
            for h in under:
                fixed[h] = lo[h]
            continue
        break
    out = [int(fixed[h]) if fixed[h] is not None else int(math.floor(val[h] + 1e-9)) for h in range(H)]
    free = sorted([h for h in range(H) if fixed[h] is None], key=lambda h: -(val[h] - math.floor(val[h] + 1e-9)))
    i = 0
    while sum(out) < n and free:
        h = free[i % len(free)]
        if out[h] < hi[h]:
            out[h] += 1
        i += 1
    return out

N = sum(s[1] for s in strata)
lo = [min(minimum, s[1]) for s in strata]
hi = [s[1] for s in strata]
methods = {
    "proportional": [s[1] for s in strata],
    "neyman": [s[1] * s[2] for s in strata],
    "cost-optimal": [s[1] * s[2] / math.sqrt(s[3]) for s in strata],
}
for label, wts in methods.items():
    nh = share(wts, n, lo, hi)
    var = sum((s[1] / N) ** 2 * s[2] ** 2 / m * (1 - m / s[1]) for s, m in zip(strata, nh) if m > 0)
    cost = sum(s[3] * m for s, m in zip(strata, nh))
    print(label, nh, "SE = %.4f" % math.sqrt(var), "cost = %.0f" % cost)
`},power:function(n){var t=h.powerCalc(n),e=t.err?"ind":t.d;return z("Sample size, power and budget","numpy, scipy")+`import math
import numpy as np
from scipy import stats, special, integrate

design = `+_(e)+`  # ind, paired, anova, corr
effect = `+(t.err?.5:t.es)+`
alpha = `+(t.err?.05:t.alpha)+`
tails = `+(t.err?2:t.tails)+`
target = `+(t.err?.8:t.target)+`
k = `+(t.err||!(t.k>=2)?3:t.k)+`  # groups, used by anova
cost_per_person = `+(t.err?0:t.cost.per)+`
fixed_cost = `+(t.err?0:t.cost.fixed)+`
cluster_size = `+(t.err?0:t.cost.clusterSize)+`
cost_per_cluster = `+(t.err?0:t.cost.perCluster)+`
design_effect = `+(t.err?1:t.deff)+`
budget = `+(t.err||!t.budget?"None":t.budget)+`

def r_density(r, n, rho):
    lg = (math.log(n - 2) + special.gammaln(n - 1) - special.gammaln(n - 0.5) - 0.5 * math.log(2 * math.pi)
          + (n - 1) / 2 * math.log(1 - rho ** 2) - (n - 1.5) * math.log(1 - rho * r) + (n - 4) / 2 * math.log(1 - r * r))
    return math.exp(lg) * special.hyp2f1(0.5, 0.5, n - 0.5, (1 + rho * r) / 2)

def power(n):
    n = n / design_effect
    if design in ("ind", "paired"):
        df = 2 * n - 2 if design == "ind" else n - 1
        nc = effect * math.sqrt(n / 2) if design == "ind" else effect * math.sqrt(n)
        tc = stats.t.ppf(1 - alpha / tails, df)
        p = stats.nct.sf(tc, df, nc)
        return p + (stats.nct.cdf(-tc, df, nc) if tails == 2 else 0)
    if design == "anova":
        N = n * k
        return stats.ncf.sf(stats.f.ppf(1 - alpha, k - 1, N - k), k - 1, N - k, effect ** 2 * N)
    tc = stats.t.ppf(1 - alpha / tails, n - 2)
    rc = tc / math.sqrt(tc ** 2 + n - 2)
    inside = integrate.quad(r_density, -rc if tails == 2 else -1, rc, args=(n, effect), limit=200)[0]
    return 1 - inside

def people(n):
    return n * (2 if design == "ind" else k if design == "anova" else 1)

def cost(n):
    c = fixed_cost + people(n) * cost_per_person
    if cluster_size and cost_per_cluster:
        c += math.ceil(people(n) / cluster_size) * cost_per_cluster
    return c

n = 4 if design == "corr" else 2
while power(n) < target:
    n += 1
print("required n = %d (people: %d), power = %.4f, cost = %.0f" % (n, people(n), power(n), cost(n)))
if budget is not None and (cost_per_person or cost_per_cluster):
    m = 0
    while cost(m + 1) <= budget:
        m += 1
    if m >= (4 if design == "corr" else 2):
        print("budget %.0f buys n = %d, power = %.4f" % (budget, m, power(m)))
    else:
        print("the budget does not cover the smallest possible sample")
`},sched:function(n){var t=h.schedModel(n);return z("Session schedule as a binary programme. DRAFT output: a named responsible person must review it.","numpy, scipy 1.9 or newer")+`import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds

slots = `+_(n.slots.map(function(e,r){return E(e,r,"ميعاد")}))+`
specialists = `+_(n.specs.map(function(e,r){return E(e,r,"أخصائي")}))+`
capacity = `+_(t.specs.map(function(e){return e.cap<0?999:e.cap}))+`
available = `+_(t.specs.map(function(e){return e.avail.map(function(r){return r?1:0})}))+`  # specialist x slot
codes = `+_(n.cases.map(function(e,r){return String(e.code||"").trim()||"ح-"+(r+1)}))+`
state = `+_(t.cases.map(function(e){return e.st}))+`  # case x slot: 0 no, 1 available, 2 preferred
wanted = `+_(t.cases.map(function(e){return e.pref}))+`  # requested specialist index, -1 for none

# one binary variable per feasible (case, specialist, slot)
keys, pen = [], []
for i in range(len(codes)):
    has_pref = 2 in state[i]
    for p in range(len(specialists)):
        for t in range(len(slots)):
            if state[i][t] and available[p][t]:
                keys.append((i, p, t))
                pen.append((1 if has_pref and state[i][t] != 2 else 0) + (1 if wanted[i] >= 0 and wanted[i] != p else 0))
BIG = 10 * len(codes) + 10  # placing a case always beats any number of unmet preferences
cost = np.array(pen, dtype=float) - BIG
rows, upper = [], []
for i in range(len(codes)):  # each case at most once
    rows.append([1 if k[0] == i else 0 for k in keys]); upper.append(1)
for p in range(len(specialists)):
    rows.append([1 if k[1] == p else 0 for k in keys]); upper.append(capacity[p])  # capacity
    for t in range(len(slots)):  # one session per specialist per slot
        rows.append([1 if k[1] == p and k[2] == t else 0 for k in keys]); upper.append(1)
res = milp(cost, constraints=LinearConstraint(np.array(rows), -np.inf, np.array(upper)), integrality=np.ones(len(keys)), bounds=Bounds(0, 1))
placed = [k for k, v in zip(keys, res.x) if v > 0.5]
print("DRAFT - needs review and sign-off by a named responsible person")
print("placed %d of %d, unmet preferences %d" % (len(placed), len(codes), sum(pen[keys.index(k)] for k in placed)))
for i, p, t in sorted(placed):
    print(codes[i], "->", slots[t], "/", specialists[p])
`},queue:function(n){return z("M/M/c queue (Erlang C) and staffing for a target mean wait","Python 3 standard library only")+`from math import factorial, exp

arrivals_per_hour = `+(u(n.lam)>0?u(n.lam):4)+`
service_minutes = `+(u(n.svc)>0?u(n.svc):40)+`
servers = `+(u(n.c)>=1?Math.floor(u(n.c)):4)+`
target_wait_minutes = `+(u(n.target)>0?u(n.target):"None")+`

lam, mu = arrivals_per_hour, 60.0 / service_minutes

def mmc(c):
    a = lam / mu
    rho = a / c
    if rho >= 1:
        return None
    p0 = 1 / (sum(a ** k / factorial(k) for k in range(c)) + a ** c / factorial(c) / (1 - rho))
    pw = a ** c / factorial(c) / (1 - rho) * p0
    lq = pw * rho / (1 - rho)
    return {"utilisation": rho, "p_wait": pw, "queue": lq, "wait_minutes": lq / lam * 60}

r = mmc(servers)
print("unstable: the queue grows without limit" if r is None else r)
if target_wait_minutes is not None:
    c = int(lam / mu) + 1
    while mmc(c) is None or mmc(c)["wait_minutes"] > target_wait_minutes:
        c += 1
    print("servers needed for the target:", c, mmc(c))
`},short:function(n){var t=h.parseItems(n.text),e=[];t.items.forEach(function(o){e.indexOf(o.area)<0&&e.push(o.area)});var r=u(n.each);(isNaN(r)||r<0)&&(r=0);var i=V(n.mins,e,Math.floor(r)),s=u(n.lo),a=u(n.hi);return z("Short-form assembly as a binary programme. A statistical suggestion: re-validate on a new sample.","numpy, scipy 1.9 or newer")+`import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds

# code, content area, discrimination, difficulty (None when missing)
items = [`+t.items.map(function(o){return"("+_(o.code)+", "+_(o.area)+", "+o.disc+", "+(o.diff===null?"None":o.diff)+")"}).join(", ")+`]
k = `+(u(n.k)>=1?Math.floor(u(n.k)):1)+`
minimum = {`+e.map(function(o){return _(o)+": "+i[o]}).join(", ")+`}
diff_lo = `+(isNaN(s)?"None":s)+`
diff_hi = `+(isNaN(a)?"None":a)+`

n = len(items)
disc = np.array([it[2] for it in items], dtype=float)
rows, lower, upper = [np.ones(n)], [k], [k]  # exactly k items
for area, m in minimum.items():  # content coverage
    rows.append(np.array([1.0 if it[1] == area else 0.0 for it in items])); lower.append(m); upper.append(np.inf)
if diff_lo is not None or diff_hi is not None:  # mean difficulty window
    rows.append(np.array([it[3] for it in items], dtype=float))
    lower.append(-np.inf if diff_lo is None else diff_lo * k - 1e-9); upper.append(np.inf if diff_hi is None else diff_hi * k + 1e-9)
res = milp(-disc, constraints=LinearConstraint(np.array(rows), np.array(lower), np.array(upper)), integrality=np.ones(n), bounds=Bounds(0, 1))
if res.x is None:
    print("no set of items meets all the constraints")
else:
    chosen = [it for it, v in zip(items, res.x) if v > 0.5]
    print("Optimal")
    print("selected:", [it[0] for it in chosen])
    print("mean discrimination = %.4f" % (sum(it[2] for it in chosen) / k))
`}};function Q(){return V}var X=[["choose","أختار بين بدائل على أكتر من معيار","ahp"],["strata","أوزّع عينتي على فئات المجتمع","strata"],["power","أعرف العينة اللي تكفي، أو ميزانيتي تجيب إيه","power"],["sched","أوزّع حالات أو مشاركين على أخصائيين ومواعيد","sched"],["queue","أعرف محتاج كام أخصائي عشان الانتظار ما يطولش","queue"],["short","أختصر مقياس طويل وأحافظ على مجالاته","short"]],J={ahp:[["alts","البدائل، افصل بفاصلة",!0],["crit","المعايير، افصل بفاصلة",!0]],topsis:[["alts","البدائل، افصل بفاصلة",!0],["crit","المعايير، افصل بفاصلة",!0]],strata:[["n","حجم العينة الكلي"]],power:[["es","حجم الأثر المتوقع"],["per","تكلفة المشارك"],["budget","الميزانية"]],queue:[["lam","الوصول في الساعة"],["svc","مدة الجلسة بالدقايق"],["c","عدد الأخصائيين"]],short:[["k","عدد بنود الصورة المختصرة"]],sched:[]};function K(n){return String(n||"").split(/[,،\n]/).map(function(t){return t.trim()}).filter(Boolean)}function G(n,t,e){var r=h.tools[t],i=n[t]||(n[t]=r.def()),s=0;return(J[t]||[]).forEach(function(a){var o=String(e[a[0]]||"").trim();if(o)if(s++,a[0]==="alts"||a[0]==="crit"){var l=K(o).slice(0,a[0]==="crit"?7:6);if(l.length<2){s--;return}i[a[0]]=l.map(function(v,m){var k=i[a[0]][m]||{};return t==="topsis"&&a[0]==="crit"?{id:k.id||w.uid(),name:v,w:k.w||"1",kind:k.kind||"benefit"}:{id:k.id||w.uid(),name:v}})}else i[a[0]]=o}),s}h.wizard=function(n){var t=h.D,e=t.wiz||(t.wiz={goal:"",data:"",q:{}});e.q=e.q||{};function r(){var a=X.filter(function(o){return o[0]===e.goal})[0];return a?e.goal==="choose"?e.data==="yes"?"topsis":e.data==="no"?"ahp":"":a[2]:""}function i(a){var o=r(),l=o&&h.tools[o],v='<div class="mdc mdc-wizard"><p class="crumb"><a href="#decide">'+L("back")+'كل أدوات القرار</a></p><header class="head mdc-thead"><span class="mdc-no num" aria-hidden="true">08</span><div><h1>من المشكلة للنموذج</h1><p class="lead">قول لنا عايز تعمل إيه، ونوصّلك للأداة المناسبة، ونكتب لك النموذج الرياضي وسكربت بايثون تشغّله بنفسك.</p></div></header><section class="mdc-q"><h2>1. عايز تعمل إيه؟</h2><ul class="mdc-opts">'+X.map(function(d){return'<li><button type="button" class="mdc-opt" data-goal="'+d[0]+'" aria-pressed="'+(e.goal===d[0])+'">'+h.glyph(d[2])+"<span>"+g(d[1])+"</span></button></li>"}).join("")+"</ul></section>"+(e.goal==="choose"?'<section class="mdc-q" id="mdc-q2"><h2>2. عندك رقم لكل بديل على كل معيار؟</h2><ul class="mdc-opts"><li><button type="button" class="mdc-opt" data-data="yes" aria-pressed="'+(e.data==="yes")+'">'+h.glyph("topsis")+'<span>أيوه، معايا جدول أرقام (تكلفة، وقت، درجات)</span></button></li><li><button type="button" class="mdc-opt" data-data="no" aria-pressed="'+(e.data==="no")+'">'+h.glyph("ahp")+"<span>لأ، هحكم بخبرتي وأقارن كل اتنين مع بعض</span></button></li></ul></section>":"");if(l){var m=!!t[o],k=J[o]||[];v+='<section class="mdc-route" id="mdc-route"><div class="mdc-route-a block '+l.color+'">'+h.glyph(o)+'<p class="block-label">الأداة المناسبة</p><strong>'+g(l.title)+"</strong><p>"+l.what+"</p>"+(l.people?"<p><strong>ناتجها مسودة لازم يراجعها مسؤول.</strong></p>":"")+(k.length?'<div class="mdc-quick">'+k.map(function(d){return'<label class="mdc-f"><span class="mdc-fl">'+g(d[1])+'</span><input type="text" data-q="'+d[0]+'"'+(d[2]?"":' inputmode="decimal" dir="ltr" class="num"')+' value="'+g(e.q[d[0]]||"")+'" autocomplete="off"></label>'}).join("")+'<p class="small">اللي تكتبه هنا هيتملى في الأداة. سيبه فاضي لو عايز تبدأ من هناك.</p></div>':"")+'<div class="row"><button class="btn inked" type="button" id="mdc-open">افتح الأداة</button><button class="btn onblock" type="button" id="mdc-py">'+L("download")+'سكربت بايثون</button></div><p class="small">'+(m?"السكربت هيتكتب بالأرقام المحفوظة عندك في الأداة دي.":"لسه مفيش أرقام محفوظة في الأداة دي، فالسكربت هيتكتب بأرقام المثال.")+'</p></div><div class="mdc-route-b"><h2>النموذج الرياضي</h2><div class="mdc-model-in">'+h.model[o]+"</div></div></section>"}n.innerHTML=v+"</div>";var q=I(".mdc-wizard",n);T("[data-goal]",q).forEach(function(d){d.addEventListener("click",function(){e.goal=d.getAttribute("data-goal"),e.goal!=="choose"&&(e.data=""),w.save(),i(e.goal==="choose"?"#mdc-q2":"#mdc-route")})}),T("[data-data]",q).forEach(function(d){d.addEventListener("click",function(){e.data=d.getAttribute("data-data"),w.save(),i("#mdc-route")})}),T("[data-q]",q).forEach(function(d){d.addEventListener("input",function(){e.q[d.getAttribute("data-q")]=d.value,w.save()})});var c=I("#mdc-open",q);c&&c.addEventListener("click",function(){var d=G(t,o,e.q);w.save(),d&&w.toast("اتملى اللي كتبته في الأداة."),w.go("#decide/"+o)});var f=I("#mdc-py",q);if(f&&f.addEventListener("click",function(){G(t,o,e.q),w.save(),N.dl("decide-"+o+".py",h.py[o](t[o]&&!s(o,t[o])?t[o]:h.tools[o].example()))}),a){var j=I(a,q);if(j){j.scrollIntoView({block:"start",behavior:w.calm()?"auto":"smooth"});var S=I("button, input",j);S&&S.focus({preventScroll:!0})}}}function s(a,o){return JSON.stringify(o)===JSON.stringify(h.tools[a].def())}i()}})();
