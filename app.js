window.onerror=function(msg,src,line){
  var m=document.getElementById('main');
  if(m){
    m.innerHTML='<section class="sub-page"><div class="alert-box alert-bad">خطأ في الصفحة (السطر '+line+'): '+msg+'</div><button class="alt" onclick="renderHome()">العودة للرئيسية</button></section>';
  }
};

var $=function(id){return document.getElementById(id)},
    studentKey='',studentName='',currentCourseId='',currentCourseLabel='',
    currentCat='',currentCatLabel='',data,idx=0,sessionAnswers={},sending=false,
    IS_MAINTENANCE=false;

var GAS_WEB_APP_URL='https://script.google.com/macros/s/AKfycbxa9V-1lxB4HGbqrr37bVj6f9W4eeyDXHSvdT6h3Q2qTzrfVHAA97REnaGjec7Q_i5R9A/exec';
var TUGRA_IMG = 'Gemini_Generated_Image_c9ef75574bb91485.jpeg';

var IMPORTANT_LINKS = [
  {title:'واتساب مِشْكَاة',url:''},
  {title:'مجتمع كلية التمريض - واتساب',url:'https://chat.whatsapp.com/DqLI8zCP3Eb9yIqXAj1M3B'},
  {title:'فيسبوك كلية التمريض',url:'https://www.facebook.com/share/g/1EjaP22Exg/'},
  {title:'بوابة الطالب',url:'https://student.aabu.edu.jo/nreg/SignOut'},
  {title:'مودل آل البيت',url:'https://aabu.site/'}
];

var PROCEDURE_GROUPS = [
  {id:'calc',label:'الحاسبات والتحويلات'},
  {id:'refs',label:'القيم والمراجع'},
  {id:'fund',label:'الأساسيات ومكافحة العدوى'},
  {id:'dev',label:'الأجهزة والأنابيب والسوائل'},
  {id:'assess',label:'التقييم السريري'}
];

var PROCEDURE_ITEMS = [
  {g:'calc',ar:'معدل التسريب الوريدي',en:'IV Drip Rate',ready:true,fn:function(){renderProcedureTool('iv');}},
  {g:'calc',ar:'حساب معدل نبض التخطيط',en:'ECG Heart Rate',ready:true,fn:function(){renderProcedureTool('ecg');}},
  {g:'calc',ar:'تحويل الوحدات الطبية',en:'Unit Conversions',ready:true,fn:function(){renderProcedureTool('conv');}},
  {g:'refs',ar:'العلامات الحيوية',en:'Vital Signs',ready:true,fn:function(){renderProcedureTool('vs');}},
  {g:'refs',ar:'قيم المختبر المرجعية',en:'Lab Ranges',ready:true,fn:function(){renderProcedureTool('labs');}},
  {g:'refs',ar:'اختصارات الأدوية',en:'Medication Abbreviations',ready:true,fn:function(){renderProcedureTool('abbr');}},
  {g:'refs',ar:'المصطلحات والاختصارات الطبية',en:'Medical Terminology',ready:false},
  {g:'fund',ar:'أنواع اللفافات',en:'Bandage',ready:false},
  {g:'fund',ar:'الغسل والتعقيم',en:'Asepsis',ready:false},
  {g:'fund',ar:'اللباس الوقائي والقفازات',en:'Gown & Gloves (PPE)',ready:false},
  {g:'fund',ar:'أماكن قياس النبض',en:'Pulse Sites',ready:false},
  {g:'fund',ar:'أنواع ترتيب السرير',en:'Bed Making',ready:false},
  {g:'fund',ar:'وضعيات المرضى',en:'Patient Positioning',ready:false},
  {g:'fund',ar:'أنواع ميزان الحرارة',en:'Thermometers',ready:false},
  {g:'dev',ar:'أنواع الإبر والحقن',en:'Injections',ready:false},
  {g:'dev',ar:'أنواع وأحجام الكانيولا',en:'Cannula',ready:false},
  {g:'dev',ar:'أنواع وأحجام الأجهزة التنفسية',en:'Respiratory Devices',ready:false},
  {g:'dev',ar:'أنواع السوائل الوريدية',en:'IV Fluids',ready:false},
  {g:'dev',ar:'أنواع الأنبوب الأنفي المعدي',en:'NG Tube',ready:false},
  {g:'assess',ar:'خطوات عمل تخطيط القلب',en:'ECG Steps',ready:false},
  {g:'assess',ar:'الحالات النفسية والإدراكية',en:'Mental & Cognitive Status',ready:false},
  {g:'assess',ar:'أشكال الصدر غير الطبيعية و AP:TR',en:'Abnormal Chest Shapes',ready:false},
  {g:'assess',ar:'الفحص البدني وأصوات القلب والرئة',en:'Physical Assessment & Sounds',ready:false}
];

function showToast(txt){
  var t=$('toast');if(!t)return;
  t.textContent=txt;t.style.display='block';
  setTimeout(function(){t.style.display='none';},2400);
}

function shareSite(){
  var url=window.location.href;
  if(navigator.share){
    navigator.share({title:'مِشْكَاة — منصة تمريضية تعليمية',text:'منصة تعليمية وتدريبية لطلبة التمريض',url:url}).catch(function(){});
  }else if(navigator.clipboard){
    navigator.clipboard.writeText(url).then(function(){showToast('تم نسخ رابط الموقع');});
  }else{
    showToast('انسخ الرابط من شريط العنوان');
  }
}

function openFeedbackModal(){var m=$('feedbackModal');if(m)m.classList.add('show');}
function closeFeedbackModal(){var m=$('feedbackModal');if(m)m.classList.remove('show');}
function submitFeedback(){
  var txt=($('feedbackText').value||'').trim();
  if(!txt){showToast('اكتب ملاحظتك أولاً');return;}
  $('feedbackText').value='';
  closeFeedbackModal();
  showToast('شكراً لك، تم تسجيل ملاحظتك');
}

function showMaintenance(customMsg){
  IS_MAINTENANCE = true;
  var hdr = document.querySelector('header.site-header');
  if (hdr) hdr.style.display = 'none';
  var topBtn = $('backToTop');
  if (topBtn) topBtn.style.display = 'none';
  var m = $('main');m.innerHTML = '';
  var s = el('section', null, 'sub-page coming-soon-box');
  s.appendChild(el('div', '🛠️', 'cs-icon'));
  s.appendChild(el('h2', 'الموقع موقوف حالياً'));
  s.appendChild(el('p', customMsg || 'الموقع موقوف حالياً، يرجى العودة في وقت آخر.'));
  m.appendChild(s);
}

function checkMaintenanceStatus(){
  postGas_({ action: 'status' }, function(st){
    if (st && st.status === 'OFF') {
      showMaintenance(st.message);
    } else if (IS_MAINTENANCE) {
      IS_MAINTENANCE = false;
      var hdr = document.querySelector('header.site-header');
      if (hdr) hdr.style.display = '';
      renderHome();
    }
  }, function(){});
}

function runSearchQuery(q){
  var sr=$('searchResults');
  if(!sr||IS_MAINTENANCE)return;
  q=(q||'').trim().toLowerCase();
  if(!q){sr.classList.remove('show');sr.innerHTML='';return;}
  var items=[
    {t:'الرئيسية',sub:'الصفحة الأولى',fn:function(){renderHome();}},
    {t:'قسم الفصول الدراسية',sub:'الأسئلة والحالات',fn:function(){renderSemestersHub();}},
    {t:'خانة الأسئلة (Questions)',sub:'Adult - I MCQ',fn:function(){renderCourses();}},
    {t:'صفحة الحالات (Cases)',sub:'21 حالة سريرية',fn:function(){renderCaseStep1();}},
    {t:'قسم الإجراءات العمليّة',sub:'حاسبات وإجراءات',fn:function(){renderProceduresHub('all');}},
    {t:'قسم الأدوية (Drug Guide)',sub:'صفحة منفصلة',fn:function(){renderComingSoon('procedures','قسم الأدوية (Drug Guide)');}},
    {t:'خطة التخصص',sub:'قريباً',fn:function(){renderComingSoon('home','خطة التخصص');}},
    {t:'قسم المواد الجامعيّة',sub:'قريباً',fn:function(){renderComingSoon('courses','قسم المواد الجامعيّة');}},
    {t:'قسم الشروحات والملخصات',sub:'قريباً',fn:function(){renderComingSoon('notes','قسم الشروحات والملخصات');}},
    {t:'التحديثات',sub:'روابط مهمة',fn:function(){renderUpdatesHub();}}
  ];
  PROCEDURE_ITEMS.forEach(function(p){
    items.push({t:p.ar+' ('+p.en+')',sub:'إجراء عملي',fn:function(){
      if(p.ready&&p.fn)p.fn();else renderComingSoon('procedures',p.ar+' ('+p.en+')');
    }});
  });
  MEDICAL_CASES.forEach(function(c){
    items.push({t:c.ar+' ('+c.en+')',sub:'حالة سريرية',fn:function(){renderCaseStep2(c);}});
  });
  var matches=items.filter(function(it){
    return it.t.toLowerCase().indexOf(q)!==-1||it.sub.toLowerCase().indexOf(q)!==-1;
  }).slice(0,8);
  sr.innerHTML='';
  if(!matches.length){
    sr.appendChild(el('div','لا توجد نتائج مطابقة','search-res-item'));
  }else{
    matches.forEach(function(m){
      var row=el('div',null,'search-res-item');
      row.appendChild(el('span',m.t));
      row.appendChild(el('small',m.sub));
      row.onclick=function(){sr.classList.remove('show');$('globalSearch').value='';m.fn();};
      sr.appendChild(row);
    });
  }
  sr.classList.add('show');
}
function triggerSearch(){var gs=$('globalSearch');if(gs)runSearchQuery(gs.value);}

document.addEventListener('DOMContentLoaded',function(){
  var toggle=$('menuToggle'),nav=$('navLinks'),themeBtn=$('themeToggle');
  if(toggle&&nav){toggle.onclick=function(){nav.classList.toggle('open');};}
  window.addEventListener('scroll',function(){
    var btn=$('backToTop');
    if(btn && !IS_MAINTENANCE)btn.style.display=(window.scrollY>260)?'inline-flex':'none';
  });

  if(localStorage.getItem('mishkat_theme')==='dark'){
    document.body.classList.add('dark-mode');
    if(themeBtn)themeBtn.textContent='☀️';
  }
  if(themeBtn){
    themeBtn.onclick=function(){
      var isDark=document.body.classList.toggle('dark-mode');
      themeBtn.textContent=isDark?'☀️':'🌙';
      localStorage.setItem('mishkat_theme',isDark?'dark':'light');
    };
  }

  var gs=$('globalSearch'),sr=$('searchResults');
  if(gs&&sr){
    gs.oninput=function(){runSearchQuery(gs.value);};
    document.addEventListener('click',function(e){
      if(!gs.contains(e.target)&&!sr.contains(e.target))sr.classList.remove('show');
    });
  }
});

function setActiveNav(key){
  var nav=$('navLinks');if(nav)nav.classList.remove('open');
  document.querySelectorAll('.nav-btn').forEach(function(b){
    b.classList.toggle('active',b.getAttribute('data-nav')===key);
  });
}

var COURSES=[
  {
    id:'adult1',label:'Adult - I',ready:true,
    cats:[
      {id:'resp',label:'Respiratory system'},
      {id:'cv',label:'Cardiovascular system'},
      {id:'gi',label:'Gastrointestinal & Hepatic system'},
      {id:'gen',label:'General Review (Meds, Abbreviations & Calculations)'}
    ]
  },
  {id:'adult2',label:'Adult - II',ready:false,note:'أسئلة مساق Adult - II لم تُضف بعد.',cats:[]}
];

var LAB_REFS={
  wbc:{ref:'4.5–11.0 ×10^9/L',min:4.5,max:11.0,hi:'Leukocytosis',lo:'Leukopenia',units:[{u:'×10^9/L',f:1,d:1},{u:'/µL (mm³)',f:0.001,d:0}]},
  rbc_m:{ref:'4.7–6.1 ×10^12/L',min:4.7,max:6.1,hi:'Erythrocytosis',lo:'Erythropenia',units:[{u:'×10^12/L',f:1,d:1},{u:'M/µL',f:1,d:1}]},
  rbc_f:{ref:'4.2–5.4 ×10^12/L',min:4.2,max:5.4,hi:'Erythrocytosis',lo:'Erythropenia',units:[{u:'×10^12/L',f:1,d:1},{u:'M/µL',f:1,d:1}]},
  plt:{ref:'150–400 ×10^9/L',min:150,max:400,hi:'Thrombocytosis',lo:'Thrombocytopenia',units:[{u:'×10^9/L',f:1,d:0},{u:'/µL',f:0.001,d:0}]},
  hb_m:{ref:'13–18 g/dL',min:13,max:18,hi:'High Hb',lo:'Anemia',units:[{u:'g/dL',f:1,d:1},{u:'g/L',f:0.1,d:0}]},
  hb_f:{ref:'12–16 g/dL',min:12,max:16,hi:'High Hb',lo:'Anemia',units:[{u:'g/dL',f:1,d:1},{u:'g/L',f:0.1,d:0}]},
  mcv:{ref:'80–94 fL',min:80,max:94,hi:'Macrocytic',lo:'Microcytic'},
  hct_m:{ref:'41–50%',min:41,max:50,hi:'High Hct',lo:'Anemia'},
  hct_f:{ref:'36–44%',min:36,max:44,hi:'High Hct',lo:'Anemia'},
  urea:{ref:'6–24 mg/dL',min:6,max:24,hi:'High Urea',lo:'Low Urea',units:[{u:'mg/dL',f:1,d:1},{u:'mmol/L',f:2.801,d:1}]},
  cr:{ref:'0.7–1.3 mg/dL',min:0.7,max:1.3,hi:'High Creatinine',lo:'Low Creatinine',units:[{u:'mg/dL',f:1,d:2},{u:'µmol/L',f:0.01131,d:0}]},
  na:{ref:'135–145 mEq/L',min:135,max:145,hi:'Hypernatremia',lo:'Hyponatremia',units:[{u:'mEq/L',f:1,d:0},{u:'mmol/L',f:1,d:0}]},
  k:{ref:'3.5–5.3 mEq/L',min:3.5,max:5.3,hi:'Hyperkalemia',lo:'Hypokalemia',units:[{u:'mEq/L',f:1,d:1},{u:'mmol/L',f:1,d:1}]},
  cl:{ref:'96–106 mEq/L',min:96,max:106,hi:'High Chloride',lo:'Low Chloride',units:[{u:'mEq/L',f:1,d:0},{u:'mmol/L',f:1,d:0}]},
  ca:{ref:'8.5–10.2 mg/dL',min:8.5,max:10.2,hi:'Hypercalcemia',lo:'Hypocalcemia',units:[{u:'mg/dL',f:1,d:1},{u:'mmol/L',f:4.0,d:2}]},
  glu:{ref:'60–110 mg/dL',min:60,max:110,hi:'Hyperglycemia',lo:'Hypoglycemia',units:[{u:'mg/dL',f:1,d:0},{u:'mmol/L',f:18.018,d:1}]},
  alt:{ref:'7–55 U/L',min:7,max:55,hi:'High ALT',lo:'Low ALT'},
  ast:{ref:'8–48 U/L',min:8,max:48,hi:'High AST',lo:'Low AST'},
  alp:{ref:'40–129 U/L',min:40,max:129,hi:'High ALP',lo:'Low ALP'},
  alb:{ref:'3.5–5.0 g/dL',min:3.5,max:5.0,hi:'Hyperalbuminemia',lo:'Hypoalbuminemia',units:[{u:'g/dL',f:1,d:1},{u:'g/L',f:0.1,d:0}]},
  tp:{ref:'6.3–7.9 g/dL',min:6.3,max:7.9,hi:'High Protein',lo:'Low Protein',units:[{u:'g/dL',f:1,d:1},{u:'g/L',f:0.1,d:0}]},
  bil_t:{ref:'0.1–1.2 mg/dL',min:0.1,max:1.2,hi:'Jaundice / High Bilirubin',lo:'Normal',units:[{u:'mg/dL',f:1,d:1},{u:'µmol/L',f:0.05848,d:0}]},
  chol:{ref:'125–200 mg/dL',min:125,max:200,hi:'Hypercholesterolemia',lo:'Hypocholesterolemia',units:[{u:'mg/dL',f:1,d:0},{u:'mmol/L',f:38.67,d:1}]},
  hdl:{ref:'>60 mg/dL',min:60,max:999,hi:'Optimal',lo:'Low HDL',isMinGood:true,units:[{u:'mg/dL',f:1,d:0},{u:'mmol/L',f:38.67,d:2}]},
  ldl:{ref:'<100 mg/dL',min:0,max:100,hi:'High LDL',lo:'Optimal',isMaxGood:true,units:[{u:'mg/dL',f:1,d:0},{u:'mmol/L',f:38.67,d:1}]},
  trig:{ref:'<150 mg/dL',min:0,max:150,hi:'High Triglycerides',lo:'Optimal',isMaxGood:true,units:[{u:'mg/dL',f:1,d:0},{u:'mmol/L',f:88.57,d:2}]},
  ptt:{ref:'25–35 sec',min:25,max:35,hi:'Prolonged coagulation',lo:'Shortened'},
  pt:{ref:'12–15 sec',min:12,max:15,hi:'Prolonged coagulation',lo:'Shortened'},
  inr:{ref:'0.9–1.1',min:0.9,max:1.1,hi:'Prolonged coagulation',lo:'Low INR'},
  ph:{ref:'7.35–7.45',min:7.35,max:7.45,hi:'Alkalosis',lo:'Acidosis'},
  po2:{ref:'80–100 mmHg',min:80,max:100,hi:'High O2',lo:'Hypoxemia'},
  paco2:{ref:'35–45 mmHg',min:35,max:45,hi:'Hypocapnia',lo:'Hypercapnia'},
  hco3:{ref:'22–27 mEq/L',min:22,max:27,hi:'Alkalosis',lo:'Acidosis',units:[{u:'mEq/L',f:1,d:0},{u:'mmol/L',f:1,d:0}]},
  lipase:{ref:'0–160 U/L',min:0,max:160,hi:'Elevated Lipase',lo:'Normal',isMaxGood:true},
  amylase:{ref:'30–110 U/L',min:30,max:110,hi:'Elevated Amylase',lo:'Low Amylase'},
  uacr:{ref:'<30 mg/g',min:0,max:30,hi:'Albuminuria / Kidney Damage Risk',lo:'Normal',isMaxGood:true,units:[{u:'mg/g',f:1,d:0},{u:'mg/mmol',f:8.84,d:1}]}
};

var BP_AGE_TABLE=[
  {min:1,max:5,label:'1–5 سنوات (Toddler/Preschool)',minBp:'80/55',normBp:'95/65',maxBp:'110/79'},
  {min:6,max:13,label:'6–13 سنة (School Age)',minBp:'90/60',normBp:'105/70',maxBp:'115/80'},
  {min:14,max:19,label:'14–19 سنة (Adolescent)',minBp:'105/73',normBp:'117/77',maxBp:'120/81'},
  {min:20,max:24,label:'20–24 سنة (Young Adult)',minBp:'108/75',normBp:'120/79',maxBp:'132/83'},
  {min:25,max:29,label:'25–29 سنة',minBp:'109/76',normBp:'121/80',maxBp:'133/84'},
  {min:30,max:34,label:'30–34 سنة',minBp:'110/77',normBp:'122/81',maxBp:'134/85'},
  {min:35,max:39,label:'35–39 سنة',minBp:'111/78',normBp:'123/82',maxBp:'135/86'},
  {min:40,max:44,label:'40–44 سنة',minBp:'112/79',normBp:'125/83',maxBp:'137/87'},
  {min:45,max:49,label:'45–49 سنة',minBp:'115/80',normBp:'127/84',maxBp:'139/88'},
  {min:50,max:54,label:'50–54 سنة',minBp:'116/81',normBp:'129/85',maxBp:'142/89'},
  {min:55,max:59,label:'55–59 سنة',minBp:'118/82',normBp:'131/86',maxBp:'144/90'},
  {min:60,max:120,label:'60–64+ سنة',minBp:'121/83',normBp:'134/87',maxBp:'147/91'}
];

function getBpRefByAge(age){
  if(age===null||isNaN(age))return BP_AGE_TABLE[3];
  for(var i=0;i<BP_AGE_TABLE.length;i++){
    if(age>=BP_AGE_TABLE[i].min&&age<=BP_AGE_TABLE[i].max)return BP_AGE_TABLE[i];
  }
  return BP_AGE_TABLE[BP_AGE_TABLE.length-1];
}

/* ====== تصنيف الضغط (الحدود داخل النظام فقط) ====== */
function classifyBp(bpStr){
  if(!bpStr)return {code:'',label:'—',cls:'',sys:null,dia:null,invalid:false};
  var m=bpStr.match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);
  if(!m)return {code:'invalid',label:'قيمة غير واقعية.',cls:'hi',sys:null,dia:null,invalid:true};
  var sys=Number(m[1]),dia=Number(m[2]);
  if(sys<40||sys>300||dia<20||dia>200||sys<=dia){
    return {code:'invalid',label:'قيمة غير واقعية.',cls:'hi',sys:sys,dia:dia,invalid:true};
  }
  var pp = sys - dia;
  var ppNote = (pp <= 25) ? ' (تنبيه: فرق ضغط ضيق Narrow Pulse Pressure = '+pp+' mmHg)' : '';
  if(sys>=180||dia>=120)return {code:'crisis',label:'Hypertensive Crisis — مرتفع جداً وحرج'+ppNote,cls:'hi',sys:sys,dia:dia,invalid:false};
  if(sys>=140||dia>=90){
    var why=(sys<140&&dia>=90)?' (بسبب ارتفاع الانبساطي ≥90)':'';
    return {code:'stage2',label:'Stage 2 HTN — مرتفع'+why+ppNote,cls:'hi',sys:sys,dia:dia,invalid:false};
  }
  if((sys>=130&&sys<=139)||(dia>=80&&dia<=89))return {code:'stage1',label:'Stage 1 HTN — مرتفع'+ppNote,cls:'hi',sys:sys,dia:dia,invalid:false};
  if(sys<90||dia<60)return {code:'low',label:'Hypotension — منخفض'+ppNote,cls:'lo',sys:sys,dia:dia,invalid:false};
  if(sys>=120&&sys<=129&&dia<80)return {code:'elevated',label:'Elevated — مرتفع حدودي'+ppNote,cls:'lo',sys:sys,dia:dia,invalid:false};
  if(sys<120&&dia<80)return {code:'normal',label:'Normal — طبيعي'+ppNote,cls:'ok',sys:sys,dia:dia,invalid:false};
  return {code:'elevated',label:'Elevated — مرتفع حدودي'+ppNote,cls:'lo',sys:sys,dia:dia,invalid:false};
}

/* ====== فحص العلامات الحيوية (العمر 1–120 والحدود مخفية داخل النظام) ====== */
function interpretVital(type,val){
  if(val===null||isNaN(val))return {label:'',cls:'',invalid:false};
  if(type==='age'){
    if(val<1||val>120)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    return {label:'',cls:'',invalid:false};
  }
  if(type==='hr'){
    if(val<20||val>260)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    if(val>180||val<40)return {label:'حرج/نادر جداً — يتطلب تقييماً فورياً',cls:'hi',invalid:false};
    if(val>100)return {label:'Tachycardia — مرتفع',cls:'hi',invalid:false};
    if(val<60)return {label:'Bradycardia — منخفض',cls:'lo',invalid:false};
    return {label:'Normal — طبيعي',cls:'ok',invalid:false};
  }
  if(type==='rr'){
    if(val<0||val>70)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    if(val>35||val<8)return {label:'حرج/نادر جداً — يتطلب تقييماً فورياً',cls:'hi',invalid:false};
    if(val>20)return {label:'Tachypnea — مرتفع',cls:'hi',invalid:false};
    if(val<12)return {label:'Bradypnea — منخفض',cls:'lo',invalid:false};
    return {label:'Normal — طبيعي',cls:'ok',invalid:false};
  }
  if(type==='temp'){
    if(val<28||val>44)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    if(val>40.5||val<34)return {label:'حرج/نادر جداً — يتطلب تقييماً فورياً',cls:'hi',invalid:false};
    if(val>37.5)return {label:'Fever — مرتفع',cls:'hi',invalid:false};
    if(val<36.5)return {label:'Hypothermia — منخفض',cls:'lo',invalid:false};
    return {label:'Normal — طبيعي',cls:'ok',invalid:false};
  }
  if(type==='spo2'){
    if(val<40||val>100)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    if(val<88)return {label:'Severe Hypoxemia — حرج جداً',cls:'hi',invalid:false};
    if(val<95)return {label:'Hypoxemia — منخفض',cls:'lo',invalid:false};
    return {label:'Normal — طبيعي',cls:'ok',invalid:false};
  }
  if(type==='pain'){
    if(val<0||val>10)return {label:'قيمة غير واقعية.',cls:'hi',invalid:true};
    if(val>=7)return {label:'Severe Pain — شديد',cls:'hi',invalid:false};
    if(val>=4)return {label:'Moderate Pain — متوسط',cls:'lo',invalid:false};
    if(val>=1)return {label:'Mild Pain — خفيف',cls:'ok',invalid:false};
    return {label:'No Pain (0) — بدون ألم',cls:'ok',invalid:false};
  }
  return {label:'',cls:'',invalid:false};
}

/* ====== الحالات السريرية الـ 21 (Goal قصير + Outcome مفصّل SMART + شرح عربي للتدخلات) ====== */
var MEDICAL_CASES=[
  {
    id:'htn',ar:'ارتفاع ضغط الدم',en:'Hypertension',
    labs:[
      {label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},
      {label:'الصوديوم (Sodium, Na+)',refKey:'na'},
      {label:'البوتاسيوم (Potassium, K+)',refKey:'k'},
      {label:'الكرياتينين (Creatinine)',refKey:'cr'},
      {label:'اليوريا (Urea / BUN)',refKey:'urea'},
      {label:'الكوليسترول الكلي (Total Cholesterol)',refKey:'chol'},
      {label:'البروتين الدهني عالي الكثافة (HDL)',refKey:'hdl'},
      {label:'البروتين الدهني منخفض الكثافة (LDL)',refKey:'ldl'},
      {label:'الدهون الثلاثية (Triglycerides)',refKey:'trig'},
      {label:'سكر الصيام (Fasting Glucose)',refKey:'glu'},
      {label:'تحليل البول (Urinalysis - Protein/Blood)'},
      {label:'نسبة الألبومين للكرياتينين بالبول (UACR)',refKey:'uacr'}
    ],
    imaging:[
      'تخطيط القلب (ECG - 12-lead)',
      'إيكو القلب (Echocardiogram)',
      'أشعة الصدر (Chest X-ray — عند الاشتباه بتضخم القلب أو احتقان)',
      'دوبلر الشرايين الكلوية (Renal Doppler Ultrasound — للاشتباه بثانوية)',
      'قياس الضغط 24 ساعة (Ambulatory BP Monitoring - ABPM)'
    ],
    physical:[
      'فرق الضغط بين الذراعين > 15–20 mmHg (BP difference between arms)',
      'عدم انتظام النبض القمي (Irregular apical pulse / Arrhythmia)',
      {label:'وذمة محيطية (Peripheral edema)',subLabel:'حدد موقع الوذمة:',subOptions:['الكاحلين (Ankle / Pedal)','مقدمة الساق (Pretibial)','العجزية (Sacral)','معممة (Generalized)']},
      'تغيرات قاع العين (Fundoscopic changes)',
      'صوت القلب الثالث (S3 gallop)',
      'صوت القلب الرابع (S4 gallop)',
      {label:'فرقعة رئوية (Lung crackles)',subLabel:'حدد مكان الفرقعة:',subOptions:['قاعدية ثنائية (Bibasilar)','الرئة اليمنى (Right lung)','الرئة اليسرى (Left lung)','منتشرة (Diffuse)']}
    ],
    symptoms:[
      'صداع في مؤخرة الرأس (Occipital headache)',
      'دوخة أو دوار (Dizziness)',
      'عدم وضوح الرؤية (Blurred vision)',
      'طنين الأذن (Tinnitus)',
      'شعور بخفقان أو تسارع ضربات القلب (Palpitations)',
      'ضيق نفس مع الجهد (Dyspnea on exertion)',
      'رعاف (Epistaxis)',
      {label:'بدون أعراض (Asymptomatic)',exclusive:true}
    ],
    diagnoses:[
      {
        dx:'Risk for decreased cardiac output',tier:'abc',baseScore:80,
        rt:'increased vascular resistance, myocardial hypertrophy, and elevated afterload',
        reason:'تشخيص خطر مرتبط مباشرة بالدورة الدموية (Circulation) ضمن قاعدة ABC، ويتقدم على احتياجات هرم ماسلو عند ارتفاع الضغط أو وجود علامات عبء قلبي.',
        goal:'To maintain adequate cardiac output.',
        outcome:'Within 24 hours, the patient will demonstrate stable BP (<140/90 mmHg or target range), regular pulse (60–100 bpm), clear lung sounds, and absence of peripheral edema or dizziness.',
        assessment:[
          {t:'Monitor blood pressure in both arms and apical pulse every 1–2 hours.',r:'To detect inter-arm differences, hemodynamic instability, and arrhythmias early.',ar:'مراقبة ضغط الدم في الذراعين والنبض القمي كل 1–2 ساعة — للكشف المبكر عن فرق الضغط بين الذراعين واضطرابات النبض.'},
          {t:'Assess for signs of decreased perfusion (dizziness, blurred vision, decreased urine output, cool extremities).',r:'To identify early target organ hypoperfusion.',ar:'تقييم علامات ضعف التروية (دوخة، تشوش رؤية، قلة بول، برودة أطراف) — لاكتشاف نقص تروية الأعضاء مبكراً.'},
          {t:'Auscultate heart sounds (S3/S4) and lung fields for crackles.',r:'To detect ventricular strain and early pulmonary congestion.',ar:'الاستماع لأصوات القلب (S3/S4) والرئتين — لكشف إجهاد البطين أو الاحتقان الرئوي المبكر.'}
        ],
        nursing:[
          {t:'Maintain bed rest in a semi-Fowler’s position during acute elevation.',r:'To decrease venous return and myocardial oxygen demand.',ar:'إبقاء المريض في وضعية شبه الجلوس أثناء الارتفاع الحاد — لتقليل العائد الوريدي وجهد عضلة القلب.'},
          {t:'Limit sodium intake and encourage calm rest periods.',r:'To reduce circulating fluid volume and sympathetic stimulation.',ar:'تقليل الصوديوم وتوفير فترات راحة هادئة — لتخفيف احتباس السوائل وتنبيه الجهاز العصبي.'}
        ],
        orders:[
          {t:'Administer prescribed antihypertensive medications as ordered.',r:'To lower systemic vascular resistance and afterload.',ar:'إعطاء أدوية خفض الضغط الموصوفة — لتقليل مقاومة الأوعية الدموية والحمل البعدي.'},
          {t:'Obtain 12-lead ECG and serum electrolytes/creatinine/UACR per doctor\'s order.',r:'To monitor for left ventricular hypertrophy, arrhythmias, and renal involvement.',ar:'عمل تخطيط قلب وفحص الأملاح والكرياتينين وUACR — لمتابعة تضخم البطين أو تأثر الكلى.'}
        ]
      },
      {
        dx:'Risk for imbalanced blood pressure (NANDA 2024–2026)',tier:'abc',baseScore:75,
        rt:'fluctuating vascular tone, inconsistent medication adherence, and triggers such as stress or sodium intake',
        reason:'تشخيص محدّث من NANDA 2024–2026 مرتبط مباشرة بتوازن الدورة الدموية (Circulation/ABC) لمراقبة التقلبات الحادة والهبوط أو الارتفاع المفاجئ.',
        goal:'To maintain balanced blood pressure.',
        outcome:'Throughout the shift, the patient will maintain blood pressure within the prescribed target range without acute hypertensive spikes (>180/120 mmHg) or dizziness upon standing.',
        assessment:[
          {t:'Measure orthostatic vital signs (lying, sitting, standing) when adjusting therapy.',r:'To identify orthostatic hypotension and fall risk.',ar:'قياس العلامات الحيوية الانتصابية (استلقاء، جلوس، وقوف) — لكشف هبوط الضغط الانتصابي وخطر السقوط.'},
          {t:'Monitor for triggers such as acute pain, anxiety, caffeine, or missed doses.',r:'To prevent sudden blood pressure fluctuations.',ar:'مراقبة المحفزات مثل الألم أو القلق أو الكافيين أو نسيان الجرعات — لمنع التذبذب المفاجئ بالضغط.'}
        ],
        nursing:[
          {t:'Instruct the patient to rise slowly from bed or chair before standing.',r:'To prevent syncope and falls caused by sudden postural BP drops.',ar:'توجيه المريض للنهوض ببطء من السرير — لمنع الدوخة والسقوط بسبب هبوط الضغط المفاجئ.'},
          {t:'Reinforce adherence to scheduled medication timing.',r:'To maintain steady therapeutic drug levels.',ar:'التأكيد على الالتزام بمواعيد الدواء — للحفاظ على مستوى ثابت للدواء بالدم.'}
        ],
        orders:[
          {t:'Consider 24-hour ABPM and adjust medications per doctor\'s order.',r:'To capture true BP variability across daily activities and sleep.',ar:'مناقشة فحص الضغط 24 ساعة وتعديل الخطة الدوائية — لقياس تقلبات الضغط اليومية بدقة.'}
        ]
      },
      {
        dx:'Acute pain',tier:'maslow',baseScore:50,
        rt:'elevated cerebral vascular pressure manifesting as occipital headache',
        reason:'حاجة فسيولوجية مباشرة ضمن هرم ماسلو (تسكين الألم والراحة)، تتقدم في حال أبلغ المريض عن ألم أو صداع في مؤخرة الرأس.',
        goal:'To decrease patient\'s level of pain.',
        outcome:'The patient will report a reduction in pain score to ≤3/10 (or 0/10) within 2 hours of intervention.',
        assessment:[
          {t:'Assess pain location, severity, and duration using a 0–10 pain scale.',r:'To determine the severity of pain and monitor changes.',ar:'تقييم مكان وشدة ومدة الألم بمقياس (0–10) — لتحديد شدة الألم ومتابعة التحسن.'},
          {t:'Reassess blood pressure alongside headache reports.',r:'To detect changes in BP related to pain.',ar:'إعادة قياس الضغط مع شكوى الصداع — لاكتشاف ارتفاع الضغط المصاحب للألم.'}
        ],
        nursing:[
          {t:'Provide a calm, quiet, and dimly lit environment.',r:'To reduce stress and promote relaxation.',ar:'توفير بيئة هادئة وخافتة الإضاءة — لتقليل التوتر والمساعدة على الاسترخاء.'},
          {t:'Apply a cool cloth to the forehead and encourage deep breathing.',r:'To promote non-pharmacologic comfort.',ar:'وضع كمادة باردة على الجبين وتشجيع التنفس العميق — لتخفيف الانزعاج بدون أدوية.'}
        ],
        orders:[
          {t:'Administer prescribed analgesics per doctor\'s order if needed.',r:'To relieve pain and improve comfort.',ar:'إعطاء المسكنات الموصوفة حسب أمر الطبيب — لتسكين الألم وتحسين راحة المريض.'}
        ]
      },
      {
        dx:'Deficient knowledge',tier:'maslow',baseScore:30,requiresKnowledgeDeficit:true,
        rt:'lack of information regarding hypertension management, medication adherence, and lifestyle modifications',
        reason:'يظهر هذا التشخيص فقط لأنك أكدت وجود نقص معرفة لدى المريض حول مرضه أو علاجه في خانة المعطيات.',
        goal:'To improve patient\'s knowledge.',
        outcome:'Before discharge, the patient will verbalize understanding of hypertension, list the medication schedule, and demonstrate proper home BP measurement.',
        assessment:[
          {t:'Assess the patient\'s understanding of hypertension, medications, and barriers to learning.',r:'To identify knowledge deficits and misconceptions.',ar:'تقييم فهم المريض لمرضه وأدويته — لتحديد الفجوات المعرفية والمفاهيم الخاطئة.'}
        ],
        nursing:[
          {t:'Teach proper home blood pressure measurement and keeping a daily log.',r:'To promote active self-monitoring and accurate follow-up.',ar:'تعليم المريض الطريقة الصحيحة لقياس الضغط في البيت وتسجيله — لدعم المتابعة الدقيقة.'},
          {t:'Educate on low-sodium diet (DASH) and strict medication adherence even when asymptomatic.',r:'To prevent rebound hypertension and chronic complications.',ar:'التثقيف حول تقليل الملح والالتزام بالدواء حتى لو اختفت الأعراض — لمنع المضاعفات.'}
        ],
        orders:[
          {t:'Coordinate dietitian referral and follow-up outpatient appointment as ordered.',r:'To support long-term adherence and multidisciplinary care.',ar:'التنسيق مع أخصائي التغذية وموعد المراجعة — لدعم الالتزام طويل المدى.'}
        ]
      }
    ]
  },
  {id:'angina',ar:'الذبحة الصدرية',en:'Angina',labs:[{label:'تروبونين (Troponin I/T)'},{label:'إنزيم القلب (CK-MB)'},{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'البوتاسيوم (Potassium, K+)',refKey:'k'},{label:'الكوليسترول الكلي (Total Cholesterol)',refKey:'chol'},{label:'سكر الصيام (Fasting Glucose)',refKey:'glu'}],imaging:['تخطيط القلب (ECG - 12-lead)','اختبار الجهد (Stress test)','قسطرة الشرايين التاجية (Coronary Angiography)'],physical:['شحوب الجلد (Pallor)','تعرق بارد (Diaphoresis)','صوت القلب الثالث (S3)','صوت القلب الرابع (S4)','إعادة امتلاء الشعيرات (Capillary refill)','النبض الطرفي (Peripheral pulses)'],symptoms:['ألم أو ضغط صدري (Chest pain/pressure)','انتشار الألم للذراع/الفك (Radiating pain)','ضيق نفس مع الجهد (Dyspnea)','غثيان (Nausea)','إرهاق (Fatigue)','دوخة (Dizziness)'],diagnoses:[{dx:'Acute pain',tier:'abc',baseScore:90,rt:'myocardial ischemia from reduced coronary blood flow',reason:'إيقاف نقص التروية القلبية وتسكين الألم أولوية قصوى ضمن ABC (Circulation).',goal:'To relieve patient\'s chest pain.',outcome:'The patient will report chest pain reduced to 0/10 within 15–30 minutes and maintain a stable ECG.',assessment:[{t:'Assess chest pain characteristics and obtain vital signs.',r:'To identify worsening ischemia.',ar:'تقييم صفات ألم الصدر والعلامات الحيوية — لاكتشاف تفاقم نقص التروية.'}],nursing:[{t:'Place the patient on bed rest and keep calm.',r:'To decrease myocardial oxygen demand.',ar:'الراحة التامة في السرير — لتقليل حاجة القلب للأكسجين.'}],orders:[{t:'Administer prescribed nitrates and obtain 12-lead ECG.',r:'To dilate coronary arteries and confirm rhythm.',ar:'إعطاء النترات الموصوفة وعمل تخطيط قلب — لتوسيع الشرايين التاجية ومتابعة الإيقاع.'}]}]},
  {id:'mi',ar:'احتشاء عضلة القلب',en:'Myocardial Infarction',labs:[{label:'تروبونين (Troponin I/T)'},{label:'إنزيم القلب (CK-MB)'},{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'زمن البروثرومبين (PT)',refKey:'pt'},{label:'النسبة المعيارية الدولية (INR)',refKey:'inr'},{label:'زمن الثرومبوبلاستين الجزئي (PTT)',refKey:'ptt'},{label:'الكرياتينين (Creatinine)',refKey:'cr'}],imaging:['تخطيط القلب (ECG - ST changes)','أشعة الصدر (Chest X-ray)'],physical:['تغير الوعي (Altered LOC)','برودة الجلد (Cool skin)','شحوب الجلد (Pallor)','تعرق بارد (Diaphoresis)','عدم انتظام النبض (Arrhythmias)','انتفاخ الوريد الوداجي (JVD)','فرقعة رئوية (Crackles)'],symptoms:['ألم صدري شديد >20 دقيقة','انتشار الألم للذراع/الفك/الظهر','تعرق غزير بارد','ضيق نفس حاد','غثيان وإقياء','قلق شديد'],diagnoses:[{dx:'Decreased cardiac output',tier:'abc',baseScore:95,rt:'altered myocardial contractility and rhythm disturbances',reason:'الحفاظ على التروية الحيوية أولوية قصوى ضمن ABC (Circulation).',goal:'To improve cardiac output.',outcome:'The patient will maintain stable BP, HR, SpO2, and urine output >30 mL/hr throughout the shift.',assessment:[{t:'Monitor ECG rhythm continuously and check hemodynamic status.',r:'To detect lethal arrhythmias early.',ar:'مراقبة تخطيط القلب بشكل مستمر — لاكتشاف اضطرابات النظم الخطرة مبكراً.'}],nursing:[{t:'Maintain strict bed rest in semi-Fowler’s position.',r:'To reduce cardiac workload.',ar:'الراحة التامة في وضعية شبه الجلوس — لتقليل العبء على القلب.'}],orders:[{t:'Administer prescribed antiplatelets and anticoagulants as ordered.',r:'To restore and maintain coronary blood flow.',ar:'إعطاء مضادات الصفائح والمميعات الموصوفة — للحفاظ على تروية الشرايين التاجية.'}]}]},
  {id:'hf',ar:'فشل القلب',en:'Heart Failure',labs:[{label:'الببتيد المدر للصوديوم (BNP / NT-proBNP)'},{label:'الصوديوم (Sodium, Na+)',refKey:'na'},{label:'البوتاسيوم (Potassium, K+)',refKey:'k'},{label:'الكرياتينين (Creatinine)',refKey:'cr'},{label:'اليوريا (Urea)',refKey:'urea'},{label:'ألبومين الدم (Albumin)',refKey:'alb'},{label:'البروتين الكلي (Total Protein)',refKey:'tp'},{label:'الأكسجين الشرياني (PO2)',refKey:'po2'}],imaging:['إيكو القلب (Echocardiogram - EF%)','أشعة الصدر (Chest X-ray)'],physical:['انتفاخ الوريد الوداجي (JVD)','فرقعة رئوية ثنائية (Bilateral crackles)','وذمة انطباعية (Pitting edema)','صوت القلب الثالث (S3)','تضخم الكبد (Hepatomegaly)','استسقاء البطن (Ascites)'],symptoms:['ضيق نفس مع الجهد (DOE)','ضيق نفس عند الاستلقاء (Orthopnea)','استيقاظ ليلي لضيق النفس (PND)','سعال رغوي','وذمة القدمين','زيادة وزن سريعة'],diagnoses:[{dx:'Excess fluid volume',tier:'abc',baseScore:85,rt:'compromised regulatory mechanisms and reduced renal perfusion',reason:'الاحتقان السائلي يؤثر مباشرة على التنفس والدورة الدموية (ABC).',goal:'To decrease excess fluid volume.',outcome:'The patient will demonstrate decreased edema, clear breath sounds, and balanced I&O by the end of the shift.',assessment:[{t:'Monitor daily weights and strict I&O.',r:'To accurately evaluate fluid balance.',ar:'مراقبة الوزن اليومي والسوائل الداخلة والخارجة — لتقييم توازن السوائل بدقة.'}],nursing:[{t:'Restrict fluids/sodium and elevate head of bed.',r:'To ease breathing and reduce preload.',ar:'تقييد السوائل والملح ورفع رأس السرير — لتسهيل التنفس وتقليل الحمل القبلي.'}],orders:[{t:'Administer prescribed diuretics and monitor electrolytes.',r:'To promote fluid excretion and prevent hypokalemia.',ar:'إعطاء مدرات البول ومراقبة الأملاح — للتخلص من السوائل الزائدة ومنع هبوط البوتاسيوم.'}]}]},
  {id:'pe_edema',ar:'وذمة الرئة',en:'Pulmonary Edema',labs:[{label:'حموضة الدم الشرياني (pH)',refKey:'ph'},{label:'الأكسجين الشرياني (PO2)',refKey:'po2'},{label:'ثاني أكسيد الكربون الشرياني (PaCO2)',refKey:'paco2'},{label:'البيكربونات (HCO3)',refKey:'hco3'},{label:'الببتيد المدر للصوديوم (BNP)'}],imaging:['أشعة الصدر (Chest X-ray)','تخطيط القلب (ECG)'],physical:['استخدام عضلات التنفس المساعدة (Accessory muscles)','فرقعة رئوية منتشرة (Diffuse crackles)','أزيز (Wheezes)','زرقة (Cyanosis)','تسارع القلب (Tachycardia)','تسارع التنفس (Tachypnea)','انتفاخ الوريد الوداجي (JVD)'],symptoms:['ضيق نفس حاد ومفاجئ','اختناق','سعال رغوي وردي','تعرق غزير','زرقة','قلق شديد'],diagnoses:[{dx:'Impaired gas exchange',tier:'abc',baseScore:95,rt:'alveolar-capillary membrane changes secondary to pulmonary edema',reason:'إعاقة تبادل الغازات تهدد الحياة فوراً ضمن ABC (Breathing).',goal:'To improve gas exchange.',outcome:'The patient\'s SpO2 will remain above 95% by the end of my shift.',assessment:[{t:'Monitor SpO2, respiratory rate, and lung sounds continuously.',r:'To detect impending respiratory failure.',ar:'مراقبة الأكسجين والتنفس وأصوات الرئة باستمرار — لكشف أي فشل تنفسي مبكراً.'}],nursing:[{t:'Position in high-Fowler’s position with legs dangling.',r:'To maximize lung expansion and reduce venous return.',ar:'وضع المريض بوضعية الجلوس العالي مع إنزال القدمين — لتوسيع الرئة وتخفيف العائد الوريدي.'}],orders:[{t:'Administer high-flow oxygen and IV diuretics as ordered.',r:'To improve oxygenation and clear alveolar fluid.',ar:'إعطاء الأكسجين ومدرات البول الوريدية — لتحسين الأكسجة وإزالة سوائل الرئة.'}]}]},
  {id:'dvt',ar:'تجلط الأوردة العميقة',en:'Deep Vein Thrombosis',labs:[{label:'دي دايمر (D-dimer)'},{label:'زمن البروثرومبين (PT)',refKey:'pt'},{label:'النسبة المعيارية الدولية (INR)',refKey:'inr'},{label:'زمن الثرومبوبلاستين الجزئي (PTT)',refKey:'ptt'},{label:'الصفائح الدموية (Platelets)',refKey:'plt'}],imaging:['دوبلر الأوردة (Venous Doppler Ultrasound)'],physical:['تورم أحادي في الساق (Unilateral leg swelling)','احمرار موضعي (Erythema)','سخونة موضعية (Local warmth)','إيلام عند اللمس (Tenderness)','النبض الطرفي (Peripheral pulses)'],symptoms:['تورم ساق واحدة','ألم أو شد في الربلة','احمرار','سخونة موضعية'],diagnoses:[{dx:'Ineffective peripheral tissue perfusion',tier:'abc',baseScore:85,rt:'venous obstruction and impaired return',reason:'منع تفاقم الجلطة والانصمام أولوية ضمن الدورة الدموية (ABC).',goal:'To improve peripheral tissue perfusion.',outcome:'The patient will demonstrate reduced leg swelling and intact peripheral pulses without signs of PE.',assessment:[{t:'Measure calf circumference and check distal pulses.',r:'To track progression or resolution of clot.',ar:'قياس محيط الساق وفحص النبض الطرفي — لمتابعة تحسن أو تفاقم التورم.'}],nursing:[{t:'Never massage the affected leg; elevate limb as ordered.',r:'To prevent dislodging the thrombus.',ar:'عدم تدليك الساق المصابة نهائياً ورفعها — لمنع تحرك الجلطة للرئة.'}],orders:[{t:'Administer anticoagulants and monitor INR/PTT.',r:'To prevent clot extension.',ar:'إعطاء مميعات الدم ومراقبة INR/PTT — لمنع كبر الجلطة.'}]}]},
  {id:'bronchitis',ar:'التهاب الشعب الهوائية',en:'Bronchitis',labs:[{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'مزرعة القشع (Sputum culture)'}],imaging:['أشعة الصدر (Chest X-ray)'],physical:['خرخشة (Rhonchi)','أزيز (Wheezing)','استخدام عضلات التنفس المساعدة (Accessory muscles)'],symptoms:['سعال ببلغم','أزيز','ضيق نفس مع الجهد','حمى خفيفة','قشعريرة'],diagnoses:[{dx:'Ineffective airway clearance',tier:'abc',baseScore:90,rt:'excessive mucus production and airway inflammation',reason:'تنظيف المجرى التنفسي أولوية قصوى ضمن ABC (Airway).',goal:'To maintain a patent airway.',outcome:'The patient will demonstrate clearer breath sounds and effective sputum expectoration within 24 hours.',assessment:[{t:'Auscultate breath sounds and assess sputum characteristics.',r:'To evaluate airway obstruction.',ar:'سماع أصوات التنفس وتقييم البلغم — لتقدير مدى انسداد المجرى التنفسي.'}],nursing:[{t:'Encourage fluids and teach effective coughing.',r:'To thin secretions.',ar:'تشجيع السوائل والسعال الفعّال — لتسييل الإفرازات وتسهيل خروجها.'}],orders:[{t:'Administer prescribed bronchodilators.',r:'To relieve bronchospasm.',ar:'إعطاء موسعات القصبات الموصوفة — لتخفيف تشنج الشعب الهوائية.'}]}]},
  {id:'emphysema',ar:'النفاخ الرئوي',en:'Emphysema',labs:[{label:'الأكسجين الشرياني (PO2)',refKey:'po2'},{label:'ثاني أكسيد الكربون الشرياني (PaCO2)',refKey:'paco2'},{label:'الهيموغلوبين (Hb)',refKey:'hb_m'}],imaging:['أشعة الصدر (Chest X-ray)','اختبار وظائف الرئة (Spirometry / PFTs)'],physical:['صدر برميلي (Barrel chest)','زفير مطول (Prolonged expiration)','تنفس الشفاه المزمومة (Pursed-lip breathing)','انخفاض أصوات التنفس (Diminished breath sounds)'],symptoms:['ضيق نفس مزمن','سعال جاف','نقص وزن','إرهاق'],diagnoses:[{dx:'Impaired gas exchange',tier:'abc',baseScore:90,rt:'alveolar destruction and air trapping',reason:'تحسين الأكسجة وتقليل احتباس الهواء ضمن ABC (Breathing).',goal:'To improve gas exchange.',outcome:'The patient will maintain baseline SpO2 with decreased dyspnea by the end of the shift.',assessment:[{t:'Monitor SpO2 and work of breathing.',r:'To detect CO2 retention or hypoxia.',ar:'مراقبة الأكسجين وجهد التنفس — لكشف احتباس CO2 أو نقص الأكسجة.'}],nursing:[{t:'Teach pursed-lip breathing.',r:'To prevent small airway collapse.',ar:'تعليم تنفس الشفاه المزمومة — لمنع انغلاق القصيبات الصغيرة.'}],orders:[{t:'Administer low-flow oxygen as ordered.',r:'To prevent suppression of hypoxic drive.',ar:'إعطاء أكسجين بتدفق منخفض — لتجنب تثبيط مركز التنفس.'}]}]},
  {id:'pneumonia',ar:'الالتهاب الرئوي',en:'Pneumonia',labs:[{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'مزرعة القشع (Sputum culture)'},{label:'مزرعة الدم (Blood cultures)'},{label:'الأكسجين الشرياني (PO2)',refKey:'po2'}],imaging:['أشعة الصدر (Chest X-ray)'],physical:['فرقعة رئوية (Crackles)','أصوات تنفس قصبية (Bronchial breath sounds)','حمى (Fever)','قشعريرة (Chills)','تسارع القلب (Tachycardia)','تسارع التنفس (Tachypnea)'],symptoms:['حمى عالية','قشعريرة','سعال ببلغم','ألم صدري جنبي','ضيق نفس','ارتباك'],diagnoses:[{dx:'Ineffective airway clearance',tier:'abc',baseScore:90,rt:'tracheobronchial secretions and infection',reason:'إزالة الإفرازات وعلاج العدوى أولوية ضمن ABC (Airway).',goal:'To maintain clear airways.',outcome:'The patient will maintain SpO2 ≥95% and show reduced adventitious sounds within 24–48 hours.',assessment:[{t:'Monitor temperature, WBC, and breath sounds.',r:'To evaluate infection response.',ar:'مراقبة الحرارة وكريات الدم البيضاء وأصوات الرئة — لتقييم الاستجابة للعلاج.'}],nursing:[{t:'Encourage hydration and incentive spirometry.',r:'To prevent atelectasis and thin mucus.',ar:'تشجيع السوائل وجهاز التنفس الحثي — لمنع انخماص الرئة.'}],orders:[{t:'Administer prescribed IV antibiotics.',r:'To eradicate the causative pathogen.',ar:'إعطاء المضادات الحيوية الوريدية — للقضاء على البكتيريا المسببة.'}]}]},
  {id:'tb',ar:'السل',en:'Tuberculosis',labs:[{label:'مسحة القشع (AFB smear)'},{label:'مزرعة السل (MTB culture)'},{label:'ALT',refKey:'alt'},{label:'AST',refKey:'ast'}],imaging:['أشعة الصدر (Chest X-ray)'],physical:['نقص الوزن (Weight loss)','فرقعة قمة الرئة (Apical crackles)','تضخم العقد اللمفاوية (Lymphadenopathy)','حمى (Fever)'],symptoms:['سعال > 3 أسابيع','نفث الدم (Hemoptysis)','تعرق ليلي','نقص وزن','فقدان شهية'],diagnoses:[{dx:'Risk for infection',tier:'maslow',baseScore:75,rt:'Mycobacterium tuberculosis transmission and inadequate isolation',reason:'منع انتقال العدوى أولوية أمان ضمن هرم ماسلو.',goal:'To prevent infection transmission.',outcome:'Airborne precautions will be strictly maintained throughout the patient\'s hospital stay.',assessment:[{t:'Monitor compliance with mask and isolation.',r:'To ensure safety of others.',ar:'مراقبة الالتزام بالكمامة والعزل — لحماية الآخرين من العدوى.'}],nursing:[{t:'Place in negative-pressure room; wear N95 respirator.',r:'To prevent airborne spread.',ar:'وضع المريض بغرفة ضغط سالب وارتداء كمامة N95 — لمنع الانتشار بالهواء.'}],orders:[{t:'Administer multi-drug anti-TB therapy as ordered.',r:'To eradicate the organism.',ar:'إعطاء أدوية السل الموصوفة — للقضاء على الميكروب.'}]}]},
  {id:'asthma',ar:'الربو',en:'Asthma',labs:[{label:'قياس الجريان الزفيري (PEF)'},{label:'الأكسجين الشرياني (PO2)',refKey:'po2'},{label:'ثاني أكسيد الكربون الشرياني (PaCO2)',refKey:'paco2'}],imaging:['أشعة الصدر (Chest X-ray)'],physical:['أزيز (Wheezing)','انقباض الأضلاع (Retractions)','تسارع التنفس (Tachypnea)','تسارع القلب (Tachycardia)'],symptoms:['أزيز صدري','ضيق نفس مفاجئ','سعال ليلي','ضيق الصدر'],diagnoses:[{dx:'Ineffective breathing pattern',tier:'abc',baseScore:92,rt:'bronchospasm and airway edema',reason:'توسيع القصبات يعيد التهوية ضمن ABC (Breathing).',goal:'To improve breathing pattern.',outcome:'The patient will show increased PEF and reduced wheezing within 2 hours.',assessment:[{t:'Assess respiratory effort and peak flow.',r:'To measure severity of obstruction.',ar:'تقييم جهد التنفس ومقياس التدفق — لقياس شدة الانسداد.'}],nursing:[{t:'Position in high-Fowler’s and stay calm with patient.',r:'To reduce anxiety and ease breathing.',ar:'وضع المريض بوضعية الجلوس العالي وتهدئته — لتخفيف القلق وتسهيل التنفس.'}],orders:[{t:'Administer short-acting beta-agonists and corticosteroids.',r:'To relieve bronchospasm and inflammation.',ar:'إعطاء موسعات القصبات والكورتيزون — لتوسيع الشعب وتخفيف الالتهاب.'}]}]},
  {id:'copd',ar:'مرض الانسداد الرئوي المزمن',en:'Chronic Obstructive Pulmonary Disease',labs:[{label:'حموضة الدم الشرياني (pH)',refKey:'ph'},{label:'PaCO2',refKey:'paco2'},{label:'HCO3',refKey:'hco3'},{label:'الهيموغلوبين (Hb)',refKey:'hb_m'}],imaging:['أشعة الصدر (Chest X-ray)','Spirometry'],physical:['صدر برميلي (Barrel chest)','أزيز (Wheezes)','زفير مطول (Prolonged expiration)','وذمة محيطية (Peripheral edema)'],symptoms:['ضيق نفس مزمن','سعال مزمن','أزيز','إرهاق'],diagnoses:[{dx:'Ineffective airway clearance',tier:'abc',baseScore:90,rt:'chronic bronchoconstriction and mucus hypersecretion',reason:'تخفيف الانسداد والإفرازات أولوية ضمن ABC (Airway).',goal:'To maintain effective airway clearance.',outcome:'The patient will demonstrate improved breathing comfort and secretion removal within 24 hours.',assessment:[{t:'Monitor SpO2 and lung sounds.',r:'To identify exacerbations early.',ar:'مراقبة الأكسجين وأصوات الرئة — لاكتشاف التفاقم مبكراً.'}],nursing:[{t:'Teach diaphragmatic and pursed-lip breathing.',r:'To enhance exhalation.',ar:'تعليم التنفس الحجابي والشفاه المزمومة — لتحسين الزفير.'}],orders:[{t:'Administer prescribed bronchodilators and low-flow O2.',r:'To improve airflow safely.',ar:'إعطاء موسعات القصبات وأكسجين منخفض التدفق — لتحسين التنفس بأمان.'}]}]},
  {id:'anemia',ar:'فقر الدم',en:'Anemia',labs:[{label:'الهيموغلوبين (Hemoglobin, Hb)',refKey:'hb_m'},{label:'الهيماتوكريت (Hematocrit, Hct)',refKey:'hct_m'},{label:'كريات الدم الحمراء (RBC)',refKey:'rbc_m'},{label:'متوسط حجم الكرية (MCV)',refKey:'mcv'},{label:'الصفائح الدموية (Platelets)',refKey:'plt'}],imaging:['لا يوجد تصوير إلزامي (Optional CXR)'],physical:['شحوب الملتحمة (Conjunctival pallor)','شحوب الأظافر (Nail bed pallor)','تسارع القلب (Tachycardia)','هبوط ضغط انتصابي (Orthostatic hypotension)'],symptoms:['إرهاق شديد','دوخة','ضيق نفس مع الجهد','خفقان','برودة الأطراف'],diagnoses:[{dx:'Fatigue',tier:'maslow',baseScore:70,rt:'decreased oxygen-carrying capacity of blood',reason:'نقص Hb يسبب الإرهاق المباشر وتراجع القدرة الفسيولوجية.',goal:'To decrease patient\'s fatigue.',outcome:'The patient will perform daily activities with scheduled rest periods and report improved energy within 48 hours.',assessment:[{t:'Monitor Hb/Hct and activity tolerance.',r:'To evaluate oxygen-carrying capacity.',ar:'مراقبة قوة الدم وتحمل المجهود — لتقييم قدرة الدم على حمل الأكسجين.'}],nursing:[{t:'Cluster care and schedule rest periods.',r:'To conserve energy.',ar:'تجميع الرعاية وتحديد فترات راحة — للحفاظ على طاقة المريض.'}],orders:[{t:'Administer prescribed iron/vitamin supplements or transfusions.',r:'To correct anemia.',ar:'إعطاء مكملات الحديد أو نقل الدم حسب الأمر — لعلاج فقر الدم.'}]}]},
  {id:'appendicitis',ar:'التهاب الزائدة الدودية',en:'Appendicitis',labs:[{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'تحليل البول (Urinalysis)'}],imaging:['سونار البطن (Abdominal Ultrasound)','أشعة مقطعية للبطن (Abdominal CT)'],physical:['إيلام نقطة ماكبيرني (McBurney tenderness)','إيلام ارتدادي (Rebound tenderness)','علامة روفسينغ (Rovsing sign)','تيبس عضلي (Guarding)','حمى (Fever)'],symptoms:['ألم ينتقل للربع السفلي الأيمن (RLQ)','فقدان الشهية','غثيان','إقياء','حمى خفيفة'],diagnoses:[{dx:'Acute pain',tier:'maslow',baseScore:80,rt:'inflammation and distension of the appendix',reason:'تقييم الألم ومنع الانفجار أولوية فسيولوجية وأمان.',goal:'To decrease patient\'s level of pain.',outcome:'The patient will report pain reduced to ≤3/10 within 2 hours without signs of perforation.',assessment:[{t:'Monitor pain level and abdominal rigidity.',r:'To detect perforation early.',ar:'مراقبة شدة الألم وتيبس البطن — لاكتشاف الانفجار مبكراً.'}],nursing:[{t:'Keep patient NPO and avoid heat application/laxatives.',r:'To prevent rupture.',ar:'إبقاء المريض صائماً وتجنب الكمادات الساخنة والملينات — لمنع انفجار الزائدة.'}],orders:[{t:'Prepare for surgery and administer IV fluids/antibiotics.',r:'To treat infection and prevent sepsis.',ar:'التحضير للجراحة وإعطاء السوائل والمضادات — لعلاج العدوى ومنع التسمم.'}]}]},
  {id:'pancreatitis',ar:'التهاب البنكرياس',en:'Pancreatitis',labs:[{label:'إنزيم الليبيز (Serum Lipase)',refKey:'lipase'},{label:'إنزيم الأميليز (Serum Amylase)',refKey:'amylase'},{label:'الكالسيوم (Calcium, Ca)',refKey:'ca'},{label:'سكر الدم (Glucose)',refKey:'glu'},{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'}],imaging:['أشعة مقطعية للبطن (Abdominal CT)','سونار البطن (Abdominal US)'],physical:['إيلام شرسوفي (Epigastric tenderness)','انتفاخ البطن (Abdominal distension)','علامة كولين (Cullen sign)','علامة غراي تيرنر (Grey Turner sign)','تسارع القلب (Tachycardia)'],symptoms:['ألم شرسوفي يمتد للظهر','غثيان وإقياء متكرر','انتفاخ بطني','جفاف'],diagnoses:[{dx:'Acute pain',tier:'maslow',baseScore:82,rt:'autodigestion and inflammation of pancreatic tissue',reason:'السيطرة على الألم وتقليل التحفيز البنكرياسي.',goal:'To decrease patient\'s level of pain.',outcome:'The patient will report pain ≤3/10 within 2 hours and maintain stable hemodynamics.',assessment:[{t:'Assess epigastric pain, serum lipase, and vital signs.',r:'To track inflammation.',ar:'تقييم الألم وإنزيم الليبيز والعلامات الحيوية — لمتابعة الالتهاب.'}],nursing:[{t:'Maintain NPO status to rest the pancreas.',r:'To reduce enzyme secretion.',ar:'إبقاء المريض صائماً (NPO) — لإراحة البنكرياس وتقليل إفراز الإنزيمات.'}],orders:[{t:'Administer IV fluids and prescribed analgesics.',r:'To maintain perfusion and comfort.',ar:'إعطاء السوائل الوريدية والمسكنات — للحفاظ على التروية والراحة.'}]}]},
  {id:'jaundice',ar:'اليرقان الانسدادي',en:'Obstructive Jaundice',labs:[{label:'البيليروبين الكلي (Total Bilirubin)',refKey:'bil_t'},{label:'الفوسفاتاز القلوي (ALP)',refKey:'alp'},{label:'ALT',refKey:'alt'},{label:'AST',refKey:'ast'},{label:'INR',refKey:'inr'}],imaging:['سونار البطن (Abdominal Ultrasound)','MRCP / ERCP'],physical:['يرقان الصلبة (Scleral icterus)','اصفرار الجلد (Skin jaundice)','آثار حكة (Excoriation)','تضخم الكبد (Hepatomegaly)'],symptoms:['يرقان','بول داكن','براز فاتح','حكة جلدية'],diagnoses:[{dx:'Risk for bleeding',tier:'abc',baseScore:80,rt:'impaired vitamin K absorption and clotting factor synthesis',reason:'نقص فيتامين K يرفع خطر النزف ويؤثر على الدورة الدموية (ABC).',goal:'To prevent bleeding.',outcome:'The patient will maintain stable INR and remain free from bruising or active bleeding during hospitalization.',assessment:[{t:'Monitor INR, platelets, and bleeding signs.',r:'To detect coagulopathy early.',ar:'مراقبة INR والصفائح وعلامات النزف — لاكتشاف اضطراب التخثر مبكراً.'}],nursing:[{t:'Apply prolonged pressure to venipuncture sites.',r:'To prevent hematoma.',ar:'الضغط لفترة أطول على مكان سحب الدم — لمنع التجمع الدموي.'}],orders:[{t:'Administer prescribed vitamin K.',r:'To restore clotting factor synthesis.',ar:'إعطاء فيتامين K الموصوف — لدعم تصنيع عوامل التخثر.'}]}]},
  {id:'hernia',ar:'الفتق',en:'Hernia',labs:[{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'الصوديوم (Na+)',refKey:'na'}],imaging:['سونار الفتق (Inguinal/Abdominal US)','أشعة البطن (Abdominal X-ray / CT)'],physical:['بروز ظاهر (Visible bulge)','احمرار موضعي (Erythema)','سخونة موضعية (Warmth)','انتفاخ البطن (Distension)'],symptoms:['بروز مع السعال أو الوقوف','ألم موضعي','إقياء','عدم خروج غازات'],diagnoses:[{dx:'Acute pain',tier:'maslow',baseScore:75,rt:'tissue protrusion and mechanical tension',reason:'مراقبة الاختناق أو الانحباس.',goal:'To decrease patient\'s level of pain.',outcome:'The patient will report reduced discomfort and no signs of hernia strangulation.',assessment:[{t:'Assess bulge tenderness, color, and bowel sounds.',r:'To detect incarceration.',ar:'تقييم الألم ولون البروز وأصوات الأمعاء — لاكتشاف انحباس الفتق.'}],nursing:[{t:'Advise avoiding heavy lifting and straining.',r:'To reduce intra-abdominal pressure.',ar:'تجنب رفع الأثقال أو الشد — لتقليل الضغط داخل البطن.'}],orders:[{t:'Prepare for surgical repair if indicated.',r:'To provide definitive treatment.',ar:'التحضير للإصلاح الجراحي إن لزم — كعلاج جذري.'}]}]},
  {id:'stones',ar:'حصوات المرارة',en:'Gallstones',labs:[{label:'ALT',refKey:'alt'},{label:'AST',refKey:'ast'},{label:'ALP',refKey:'alp'},{label:'Total Bilirubin',refKey:'bil_t'}],imaging:['سونار البطن (Abdominal Ultrasound)','MRCP'],physical:['إيلام الربع العلوي الأيمن (RUQ tenderness)','علامة ميرفي (Murphy sign)','يرقان (Jaundice)'],symptoms:['مغص مراري بعد وجبة دسمة','انتشار للكتف الأيمن','غثيان','إقياء'],diagnoses:[{dx:'Acute pain',tier:'maslow',baseScore:80,rt:'biliary duct obstruction by calculi',reason:'تخفيف المغص ومنع المضاعفات.',goal:'To relieve biliary colic.',outcome:'The patient will report pain reduced to ≤3/10 within 2 hours.',assessment:[{t:'Assess RUQ pain and triggers.',r:'To guide diet and care.',ar:'تقييم ألم الربع العلوي الأيمن ومحفزاته — لتوجيه النظام الغذائي والرعاية.'}],nursing:[{t:'Educate on low-fat diet.',r:'To prevent gallbladder contraction.',ar:'التثقيف حول تقليل الدهون — لمنع انقباض المرارة.'}],orders:[{t:'Administer prescribed analgesics/antispasmodics.',r:'To relieve duct spasm.',ar:'إعطاء المسكنات ومضادات التشنج — لتخفيف تشنج القناة الصفراوية.'}]}]},
  {id:'cholecystitis',ar:'التهاب المرارة',en:'Cholecystitis',labs:[{label:'كريات الدم البيضاء (WBC)',refKey:'wbc'},{label:'ALT',refKey:'alt'},{label:'AST',refKey:'ast'},{label:'ALP',refKey:'alp'},{label:'البيليروبين الكلي (Total Bilirubin)',refKey:'bil_t'},{label:'إنزيم الأميليز (Amylase)',refKey:'amylase'},{label:'إنزيم الليبيز (Lipase)',refKey:'lipase'}],imaging:['سونار البطن (Abdominal Ultrasound)','مسح القنوات الصفراوية (HIDA Scan)','أشعة مقطعية للبطن (CT Abdomen)'],physical:['علامة ميرفي الإيجابية (Positive Murphy sign)','إيلام الربع العلوي الأيمن (RUQ tenderness)','تيبس عضلي (Guarding)','إيلام ارتدادي (Rebound tenderness)','حمى (Fever)','تسارع القلب (Tachycardia)','يرقان الصلبة (Scleral icterus)','كتلة مرارية محسوسة (Palpable gallbladder mass)'],symptoms:['ألم حاد ومستمر في RUQ','انتشار للكتف الأيمن','حمى','قشعريرة','غثيان','إقياء متكرر','فقدان شهية','يرقان'],diagnoses:[{dx:'Acute pain',tier:'maslow',baseScore:82,rt:'acute gallbladder wall inflammation and biliary distension',reason:'السيطرة على الألم والالتهاب ومنع الانثقاب.',goal:'To decrease patient\'s level of pain.',outcome:'The patient will report pain ≤3/10 and maintain stable vital signs within 2 hours.',assessment:[{t:'Assess Murphy sign, pain score, and fever.',r:'To evaluate severity.',ar:'تقييم علامة ميرفي والألم والحرارة — لتقدير شدة الالتهاب.'}],nursing:[{t:'Maintain NPO status.',r:'To rest the gallbladder.',ar:'إبقاء المريض صائماً (NPO) — لإراحة المرارة.'}],orders:[{t:'Administer IV fluids, antibiotics, and analgesics.',r:'To treat infection and pain.',ar:'إعطاء السوائل والمضادات والمسكنات — لعلاج الالتهاب والألم.'}]}]},
  {id:'hep_viral',ar:'التهاب الكبد الفيروسي',en:'Viral Hepatitis',labs:[{label:'ALT',refKey:'alt'},{label:'AST',refKey:'ast'},{label:'ALP',refKey:'alp'},{label:'Total Bilirubin',refKey:'bil_t'},{label:'Albumin',refKey:'alb'},{label:'Total Protein',refKey:'tp'},{label:'INR',refKey:'inr'}],imaging:['سونار الكبد (Liver Ultrasound)'],physical:['يرقان (Jaundice)','تضخم الكبد (Hepatomegaly)','إيلام RUQ (RUQ tenderness)'],symptoms:['إرهاق شديد','يرقان','فقدان شهية','غثيان','بول داكن'],diagnoses:[{dx:'Fatigue',tier:'maslow',baseScore:70,rt:'hepatic inflammation and altered metabolic energy',reason:'دعم الطاقة وتقليل العبء الكبدي.',goal:'To decrease patient\'s fatigue.',outcome:'The patient will tolerate light activity with scheduled rest periods.',assessment:[{t:'Monitor LFTs and energy levels.',r:'To track recovery.',ar:'مراقبة وظائف الكبد ومستوى الطاقة — لمتابعة التعافي.'}],nursing:[{t:'Encourage frequent rest and avoid hepatotoxins.',r:'To support liver healing.',ar:'تشجيع الراحة وتجنب الأدوية الضارة بالكبد — لدعم تعافي الكبد.'}],orders:[{t:'Monitor labs and follow antiviral orders if prescribed.',r:'To track viral status.',ar:'متابعة الفحوصات والأدوية الموصوفة — لتقييم حالة الفيروس.'}]}]},
  {id:'cirrhosis',ar:'تشمع الكبد',en:'Liver Cirrhosis',labs:[{label:'Albumin',refKey:'alb'},{label:'Total Protein',refKey:'tp'},{label:'INR',refKey:'inr'},{label:'Platelets',refKey:'plt'},{label:'Na+',refKey:'na'},{label:'K+',refKey:'k'},{label:'Creatinine',refKey:'cr'}],imaging:['سونار البطن (Abdominal Ultrasound)'],physical:['استسقاء (Ascites)','وذمة انطباعية (Pitting edema)','أورام عنكبوتية (Spider angiomas)','احمرار راحة اليد (Palmar erythema)','رعشة الكبد (Asterixis)','يرقان (Jaundice)'],symptoms:['انتفاخ البطن','تورم الساقين','يرقان','حكة','كدمات','اعتلال دماغي'],diagnoses:[{dx:'Excess fluid volume',tier:'abc',baseScore:85,rt:'portal hypertension and hypoalbuminemia',reason:'تراكم السوائل والضغط البابي يؤثر على التنفس والدورة الدموية (ABC).',goal:'To decrease excess fluid volume.',outcome:'The patient will show decreased ascites and stable daily weight within 48 hours.',assessment:[{t:'Measure abdominal girth and daily weights.',r:'To track fluid accumulation.',ar:'قياس محيط البطن والوزن اليومي — لمتابعة تراكم السوائل.'}],nursing:[{t:'Restrict sodium and fluids as prescribed.',r:'To prevent worsening ascites.',ar:'تقييد الملح والسوائل — لمنع زيادة الاستسقاء.'}],orders:[{t:'Administer diuretics and monitor serum Na+/K+.',r:'To promote safe fluid removal.',ar:'إعطاء مدرات البول ومراقبة الصوديوم والبوتاسيوم — للتخلص الآمن من السوائل.'}]}]}
];

function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}

function postGas_(payload,ok,fail){
  fetch(GAS_WEB_APP_URL,{
    method:'POST',
    headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify(payload)
  })
  .then(function(res){return res.text();})
  .then(function(txt){
    var json;
    try{json=JSON.parse(txt);}catch(e){throw new Error('استجابة غير صالحة من السيرفر');}
    if(!json||json.ok!==true)throw new Error((json&&json.error)||'فشل الاتصال بالسيرفر');
    if(ok)ok(json.data);
  })
  .catch(function(err){
    if(fail)fail(err||new Error('تعذر الاتصال بالسيرفر'));
  });
}

function call(ok,fail){
  return {
    start:function(name,cat){postGas_({action:'start',name:name,cat:cat},ok,fail);},
    submit:function(key,cat,answers,isEarly){postGas_({action:'submit',key:key,cat:cat,answers:answers,isEarly:isEarly},ok,fail);}
  };
}

/* ====== الرئيسية ====== */
function renderHome(){
  if(IS_MAINTENANCE)return;
  setActiveNav('home');
  var m=$('main');m.innerHTML='';

  var hero=el('div',null,'hero-split');
  var textCol=el('div');
  textCol.appendChild(el('div','منصة تعليمية لطلبة التمريض','hero-kicker'));
  textCol.appendChild(el('h1','مِشْكَاة','hero-title'));
  textCol.appendChild(el('div','مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ','hero-ayah'));
  textCol.appendChild(el('p','مساحةٌ صُنعت لتبني علمًا نافعًا، وأثرًا يبقى، علمٌ يُشارك، وتجربةٌ تُنقل، لتكون الفائدة أعمّ والخطوات للأمام أوثق.','hero-desc'));
  var acts=el('div',null,'hero-actions');
  var b1=el('button','قسم الفصول الدراسية ←','btn-pill-main');b1.onclick=function(){renderSemestersHub();};
  var b2=el('button','قسم الإجراءات العمليّة','btn-pill-alt');b2.onclick=function(){renderProceduresHub('all');};
  acts.appendChild(b1);acts.appendChild(b2);textCol.appendChild(acts);
  hero.appendChild(textCol);

  var visCol=el('div',null,'hero-visual');
  var tc=el('div',null,'tugra-circle');
  var tImg=document.createElement('img');
  tImg.src=TUGRA_IMG;tImg.alt='طغراء مشكاة';
  tc.appendChild(tImg);
  visCol.appendChild(tc);
  visCol.appendChild(el('p','مِشْكَاة','hero-visual-name'));
  visCol.appendChild(el('p','ℍ𝕒𝕞𝕫𝕒𝕙 𝔸𝕝-𝕟𝕒𝕤𝕤𝕒𝕟','hero-visual-author'));
  hero.appendChild(visCol);
  m.appendChild(hero);

  var strip=el('div',null,'compact-sections');
  [
    {icon:'📚',title:'الفصول الدراسية',sub:'اختبارات وحالات سريرية',fn:function(){renderSemestersHub();}},
    {icon:'🧮',title:'قسم الإجراءات العمليّة',sub:'حاسبات وإجراءات',fn:function(){renderProceduresHub('all');}},
    {icon:'🎓',title:'قسم المواد الجامعيّة',sub:'قريباً ..',fn:function(){renderComingSoon('courses','قسم المواد الجامعيّة');}},
    {icon:'📝',title:'الشروحات والملخصات',sub:'قريباً ..',fn:function(){renderComingSoon('notes','قسم الشروحات والملخصات');}},
    {icon:'🔔',title:'التحديثات',sub:'',fn:function(){renderUpdatesHub();}}
  ].forEach(function(item){
    var card=el('div',null,'compact-card');
    card.appendChild(el('div',item.icon,'compact-icon'));
    var txt=el('div');
    txt.appendChild(el('h3',item.title));
    if(item.sub)txt.appendChild(el('p',item.sub));
    card.appendChild(txt);
    card.onclick=item.fn;
    strip.appendChild(card);
  });
  m.appendChild(strip);

  var planCard=el('div',null,'study-plan-banner');
  planCard.appendChild(el('h3','خطة التخصص'));
  planCard.appendChild(el('p','( قريباً .. ) — شرح مبسّط لكل مادة ومساق وماذا يُؤخذ فيه.'));
  planCard.appendChild(el('span','قريباً ..','status-pill'));
  planCard.onclick=function(){renderComingSoon('home','خطة التخصص');};
  m.appendChild(planCard);

  var footer=el('footer',null,'site-footer');
  footer.appendChild(el('h4','مِشْكَاة — منصة تمريضية تعليمية'));
  footer.appendChild(el('p','محتوى تعليمي وتدريبي مبسّط لطلبة التمريض، لا يُغني عن المراجع المعتمدة أو الإشراف السريري المباشر.'));
  footer.appendChild(el('div','made by IIO_OI7','brand-home'));
  m.appendChild(footer);

  window.scrollTo(0,0);
}

/* ====== قسم التحديثات ====== */
function renderUpdatesHub(){
  if(IS_MAINTENANCE)return;
  setActiveNav('updates');
  var m=$('main');m.innerHTML='';
  var s=el('section',null,'sub-page');
  s.appendChild(el('h2','التحديثات','section-heading'));
  s.appendChild(el('p','أبرز الروابط المهمة وإعلانات المنصة والكلية للوصول السريع','section-sub'));

  var grid=el('div',null,'qr-links-grid');
  IMPORTANT_LINKS.forEach(function(item){
    var card=el('div',null,'qr-link-card');
    var info=el('div',null,'qr-link-info');
    info.appendChild(el('h4',item.title));
    if(item.url){
      var a=document.createElement('a');
      a.href=item.url;a.target='_blank';a.rel='noopener';
      a.className='qr-link-btn';a.textContent='فتح الرابط ←';
      info.appendChild(a);
    }else{
      info.appendChild(el('span','قريباً ..','status-pill'));
    }
    card.appendChild(info);

    var qrBox=el('div',null,'qr-img-box');
    if(item.url){
      var qrImg=document.createElement('img');
      qrImg.src='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data='+encodeURIComponent(item.url);
      qrImg.alt='QR Code';
      qrBox.appendChild(qrImg);
    }else{
      qrBox.appendChild(el('small','QR',''));
    }
    card.appendChild(qrBox);
    grid.appendChild(card);
  });
  s.appendChild(grid);

  var back=el('button','العودة للصفحة الرئيسية','alt');
  back.onclick=function(){renderHome();};
  s.appendChild(back);
  m.appendChild(s);
  window.scrollTo(0,0);
}

/* ====== قسم الإجراءات العمليّة ====== */
function renderProceduresHub(activeGroup){
  if(IS_MAINTENANCE)return;
  setActiveNav('procedures');
  var m=$('main');m.innerHTML='';
  var s=el('section',null,'sub-page');
  s.appendChild(el('h2','قسم الإجراءات العمليّة','section-heading'));
  s.appendChild(el('p','اختر المجموعة أو ابحث مباشرة عن الإجراء أو الحاسبة المطلوبة.','section-sub'));

  var search=el('input',null,'proc-search');
  search.type='search';
  search.placeholder='ابحث في الإجراءات العمليّة...';
  s.appendChild(search);

  var tabs=el('div',null,'ref-tabs');
  var allBtn=el('button','الكل','ref-tab'+(activeGroup==='all'?' active':''));
  allBtn.type='button';allBtn.onclick=function(){renderProceduresHub('all');};
  tabs.appendChild(allBtn);
  PROCEDURE_GROUPS.forEach(function(g){
    var b=el('button',g.label,'ref-tab'+(activeGroup===g.id?' active':''));
    b.type='button';b.onclick=function(){renderProceduresHub(g.id);};
    tabs.appendChild(b);
  });
  s.appendChild(tabs);

  var drugBanner=el('div',null,'hub-card');
  drugBanner.style.marginBottom='14px';
  drugBanner.appendChild(el('h3','💊 قسم الأدوية (Drug Guide)'));
  drugBanner.appendChild(el('span','صفحة منفصلة — قريباً ..','status-pill'));
  drugBanner.onclick=function(){renderComingSoon('procedures','قسم الأدوية (Drug Guide)');};
  s.appendChild(drugBanner);

  var grid=el('div',null,'proc-grid');
  function fillGrid(){
    var q=(search.value||'').trim().toLowerCase();
    grid.innerHTML='';
    PROCEDURE_ITEMS.filter(function(it){
      var okG=(activeGroup==='all'||it.g===activeGroup);
      var okQ=(!q||it.ar.toLowerCase().indexOf(q)!==-1||it.en.toLowerCase().indexOf(q)!==-1);
      return okG&&okQ;
    }).forEach(function(it){
      var card=el('div',null,'proc-card');
      var top=el('div');
      top.appendChild(el('h4',it.ar));
      top.appendChild(el('div',it.en,'proc-en'));
      card.appendChild(top);
      card.appendChild(el('span',it.ready?'جاهز':'قريباً ..','status-pill'+(it.ready?' ready':'')));
      card.onclick=function(){
        if(it.ready&&it.fn)it.fn();
        else renderComingSoon('procedures',it.ar+' ('+it.en+')');
      };
      grid.appendChild(card);
    });
  }
  search.oninput=fillGrid;
  fillGrid();
  s.appendChild(grid);

  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome();};s.appendChild(homeBtn);
  m.appendChild(s);window.scrollTo(0,0);
}

function renderProcedureTool(tab){
  if(IS_MAINTENANCE)return;
  setActiveNav('procedures');
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('h2','قسم الإجراءات العمليّة','section-heading'));

  var tabs=el('div',null,'ref-tabs');
  [
    {id:'iv',label:'معدل التسريب الوريدي (IV)'},
    {id:'ecg',label:'حساب ECG'},
    {id:'conv',label:'تحويل الوحدات'},
    {id:'vs',label:'العلامات الحيوية'},
    {id:'labs',label:'قيم المختبر'},
    {id:'abbr',label:'اختصارات الأدوية'}
  ].forEach(function(d){
    var b=el('button',d.label,'ref-tab'+(tab===d.id?' active':''));
    b.type='button';b.onclick=function(){renderProcedureTool(d.id);};
    tabs.appendChild(b);
  });
  s.appendChild(tabs);

  var body=el('div');
  if(tab==='iv'){
    var c=el('div',null,'calc-card');
    c.appendChild(el('h3','حاسبة معدل التسريب الوريدي (IV Drip Rate)'));
    c.appendChild(el('p','احسب معدل التسريب بوحدة مل/ساعة (mL/hr) وبوحدة قطرة/دقيقة (gtt/min).','desc'));
    var g=el('div',null,'calc-grid');
    g.innerHTML=
      '<div class="calc-field"><label>الحجم الكلي (Volume in mL)</label><input type="number" id="iv_vol" placeholder="مثال: 1000"></div>'+
      '<div class="calc-field"><label>الزمن بالساعات (Time in Hours)</label><input type="number" id="iv_hrs" step="0.1" placeholder="مثال: 8"></div>'+
      '<div class="calc-field"><label>معامل التنقيط (Drop Factor - gtt/mL)</label><select id="iv_df"><option value="10">10 gtt/mL (Macrodrip)</option><option value="15">15 gtt/mL (Macrodrip)</option><option value="20" selected>20 gtt/mL (Macrodrip)</option><option value="60">60 gtt/mL (Microdrip)</option></select></div>';
    c.appendChild(g);
    var res=el('div','أدخل الحجم والزمن لحساب المعدل.','calc-result');res.id='iv_res';
    c.appendChild(res);body.appendChild(c);
    setTimeout(function(){
      function calcIV(){
        var v=parseFloat($('iv_vol').value),h=parseFloat($('iv_hrs').value),df=parseFloat($('iv_df').value);
        if(!v||!h||h<=0){$('iv_res').textContent='أدخل الحجم والزمن بشكل صحيح لحساب المعدل.';return;}
        var mlHr=v/h,gttMin=(v*df)/(h*60);
        $('iv_res').innerHTML='معدل المضخة (Pump Rate): <strong>'+mlHr.toFixed(1)+' mL/hr</strong><br>معدل التنقيط اليدوي (Drip Rate): <strong>'+Math.round(gttMin)+' gtt/min</strong> ('+gttMin.toFixed(1)+' /min)';
      }
      if($('iv_vol')){$('iv_vol').oninput=calcIV;$('iv_hrs').oninput=calcIV;$('iv_df').onchange=calcIV;}
    },0);
  }else if(tab==='ecg'){
    var c=el('div',null,'calc-card');
    c.appendChild(el('h3','حاسبة معدل ضربات القلب من تخطيط القلب (ECG Heart Rate)'));
    c.appendChild(el('p','تعتمد على سرعة الورق القياسية 25 mm/sec.','desc'));
    var g=el('div',null,'calc-grid');
    g.innerHTML=
      '<div class="calc-field"><label>عدد المربعات الكبيرة بين R–R (للإيقاع المنتظم)</label><input type="number" id="ecg_lg" step="0.1" placeholder="مثال: 4"></div>'+
      '<div class="calc-field"><label>عدد المربعات الصغيرة بين R–R (للإيقاع المنتظم)</label><input type="number" id="ecg_sm" placeholder="مثال: 20"></div>'+
      '<div class="calc-field"><label>عدد موجات R خلال 6 ثوانٍ (30 مربع كبير)</label><input type="number" id="ecg_6s" placeholder="مثال: 8"></div>';
    c.appendChild(g);
    var res=el('div','أدخل قيمة واحدة في أي خانة للحصول على الناتج الفوري.','calc-result');res.id='ecg_res';
    c.appendChild(res);body.appendChild(c);
    setTimeout(function(){
      function calcECG(){
        var lg=parseFloat($('ecg_lg').value),sm=parseFloat($('ecg_sm').value),s6=parseFloat($('ecg_6s').value),out=[];
        if(lg>0)out.push('قاعدة 300 (المربعات الكبيرة): <strong>'+Math.round(300/lg)+' bpm</strong>');
        if(sm>0)out.push('قاعدة 1500 (المربعات الصغيرة): <strong>'+Math.round(1500/sm)+' bpm</strong>');
        if(s6>0)out.push('قاعدة 6 ثوانٍ (×10): <strong>'+Math.round(s6*10)+' bpm</strong>');
        $('ecg_res').innerHTML=out.length?out.join('<br>'):'أدخل قيمة واحدة في أي خانة للحصول على الناتج الفوري.';
      }
      if($('ecg_lg')){$('ecg_lg').oninput=calcECG;$('ecg_sm').oninput=calcECG;$('ecg_6s').oninput=calcECG;}
    },0);
  }else if(tab==='conv'){
    var c=el('div',null,'calc-card');
    c.appendChild(el('h3','محوّل الوحدات الطبية (Unit Conversions)'));
    var g=el('div',null,'calc-grid');
    g.innerHTML=
      '<div class="calc-field"><label>القيمة</label><input type="number" id="cv_val" step="any" placeholder="مثال: 1"></div>'+
      '<div class="calc-field"><label>نوع التحويل</label><select id="cv_type">'+
      '<option value="g_mg">جرام (g) ← مليجرام (mg)</option><option value="mg_g">مليجرام (mg) ← جرام (g)</option>'+
      '<option value="mg_mcg">مليجرام (mg) ← ميكروجرام (mcg)</option><option value="mcg_mg">ميكروجرام (mcg) ← مليجرام (mg)</option>'+
      '<option value="l_ml">لتر (L) ← مليلتر (mL)</option><option value="ml_l">مليلتر (mL) ← لتر (L)</option>'+
      '<option value="lb_kg">باوند (lb) ← كيلوجرام (kg)</option><option value="kg_lb">كيلوجرام (kg) ← باوند (lb)</option>'+
      '<option value="c_f">مئوي (°C) ← فهرنهايت (°F)</option><option value="f_c">فهرنهايت (°F) ← مئوي (°C)</option></select></div>';
    c.appendChild(g);
    var res=el('div','أدخل القيمة واختر نوع التحويل.','calc-result');res.id='cv_res';
    c.appendChild(res);body.appendChild(c);
    setTimeout(function(){
      function doConv(){
        var v=parseFloat($('cv_val').value),t=$('cv_type').value;
        if(isNaN(v)){$('cv_res').textContent='أدخل القيمة واختر نوع التحويل.';return;}
        var txt='';
        if(t==='g_mg')txt=v+' g = '+(v*1000)+' mg';else if(t==='mg_g')txt=v+' mg = '+(v/1000)+' g';
        else if(t==='mg_mcg')txt=v+' mg = '+(v*1000)+' mcg';else if(t==='mcg_mg')txt=v+' mcg = '+(v/1000)+' mg';
        else if(t==='l_ml')txt=v+' L = '+(v*1000)+' mL';else if(t==='ml_l')txt=v+' mL = '+(v/1000)+' L';
        else if(t==='lb_kg')txt=v+' lb = '+(v/2.20462).toFixed(2)+' kg';else if(t==='kg_lb')txt=v+' kg = '+(v*2.20462).toFixed(2)+' lb';
        else if(t==='c_f')txt=v+' °C = '+((v*9/5)+32).toFixed(1)+' °F';else if(t==='f_c')txt=v+' °F = '+((v-32)*5/9).toFixed(1)+' °C';
        $('cv_res').innerHTML='النتيجة: <strong dir="ltr">'+txt+'</strong>';
      }
      if($('cv_val')){$('cv_val').oninput=doConv;$('cv_type').onchange=doConv;}
    },0);
  }else if(tab==='vs'){
    var list=el('div',null,'ref-item-list');
    [['Heart Rate (HR)','60–100 /min'],['Respiratory Rate (RR)','12–20 /min'],['Temperature (Oral)','36.5–37.5 °C'],['Oxygen Saturation (SpO2)','95–100 %'],['Blood Pressure (Normal)','< 120/80 mmHg'],['Pain Scale','0–10 (0 = None, 7–10 = Severe)']].forEach(function(it){
      var row=el('div',null,'ref-item');row.appendChild(el('strong',it[0]));row.appendChild(el('span',it[1]));list.appendChild(row);
    });
    body.appendChild(list);
  }else if(tab==='labs'){
    var list=el('div',null,'ref-item-list');
    Object.keys(LAB_REFS).forEach(function(k){
      var row=el('div',null,'ref-item');row.appendChild(el('strong',k.toUpperCase().replace('_',' ')));row.appendChild(el('span',LAB_REFS[k].ref));list.appendChild(row);
    });
    body.appendChild(list);
  }else if(tab==='abbr'){
    var list=el('div',null,'ref-item-list');
    [['PO','By mouth (فموياً)'],['IV / IM / SC','Intravenous / Intramuscular / Subcutaneous'],['BID / TID / QID','2x / 3x / 4x daily'],['PRN','As needed (عند الحاجة)'],['NPO','Nothing by mouth (صائم)'],['STAT','Immediately (فوراً)'],['AC / PC','Before / After meals'],['HS','At bedtime (عند النوم)']].forEach(function(it){
      var row=el('div',null,'ref-item');row.appendChild(el('strong',it[0]));row.appendChild(el('span',it[1]));list.appendChild(row);
    });
    body.appendChild(list);
  }
  s.appendChild(body);
  var backBtn=el('button','العودة لقائمة الإجراءات العمليّة','alt');backBtn.onclick=function(){renderProceduresHub('all');};s.appendChild(backBtn);
  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome();};s.appendChild(homeBtn);
  m.appendChild(s);window.scrollTo(0,0);
}

/* ====== قسم الفصول الدراسية ====== */
function renderSemestersHub(){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('h2','قسم الفصول الدراسية','section-heading'));
  s.appendChild(el('p','حيّاكم الله جميعاً، كل سؤال وحالة هنا فرصة لمراجعة معلومة مهمة والاستعداد بشكل أكبر للامتحان.','intro'));
  s.appendChild(el('p','يمكنك اختيار خانة الأسئلة (Questions) لاختبارات الاختيار من متعدد مع تصحيح فوري وحفظ النتيجة، أو الدخول إلى صفحة الحالات السريرية (Cases).','desc'));

  var grid=el('div',null,'home-grid');
  var qCard=el('div',null,'hub-card');
  qCard.appendChild(el('h3','خانة الأسئلة (Questions)'));
  qCard.appendChild(el('p','اختبارات MCQ حسب المساق والموضوع مع تصحيح فوري وتفسير للإجابات.'));
  qCard.appendChild(el('span','Adult - I جاهز','status-pill ready'));
  qCard.onclick=function(){renderCourses();};
  grid.appendChild(qCard);

  var cCard=el('div',null,'hub-card');
  cCard.appendChild(el('h3','صفحة الحالات (Cases)'));
  cCard.appendChild(el('p','Adult - I — تشخيصات ناندا والتدخلات حسب المعطيات السريرية (21 حالة).'));
  cCard.appendChild(el('span','غير جاهز / قيد التطوير','status-pill'));
  cCard.onclick=function(){renderCaseStep1();};
  grid.appendChild(cCard);

  s.appendChild(grid);
  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome();};s.appendChild(homeBtn);
  s.appendChild(el('div','made by IIO_OI7','brand-home'));
  m.appendChild(s);window.scrollTo(0,0);
}

function renderComingSoon(navKey,titleText){
  if(IS_MAINTENANCE)return;
  setActiveNav(navKey);
  var m=$('main');m.innerHTML='';
  var s=el('section',null,'sub-page coming-soon-box');
  s.appendChild(el('div','⏳','cs-icon'));
  s.appendChild(el('h2',titleText));
  s.appendChild(el('p','( قريباً .. ) — نعمل على تجهيز هذا القسم ليُضاف قريباً بإذن الله.'));
  var back=el('button','العودة للصفحة الرئيسية','btn-pill-alt');
  back.onclick=function(){renderHome();};
  s.appendChild(back);
  m.appendChild(s);window.scrollTo(0,0);
}

function renderCourses(){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('p','اختر المساق الذي تريده','cat-title'));
  COURSES.forEach(function(course){var b=el('button',course.label,'cat');b.onclick=function(){openCourse(course)};s.appendChild(b);});
  var backBtn=el('button','العودة لقسم الفصول الدراسية','alt');backBtn.onclick=function(){renderSemestersHub()};s.appendChild(backBtn);
  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome()};s.appendChild(homeBtn);
  var err=el('p');err.id='err';err.setAttribute('role','alert');s.appendChild(err);
  s.appendChild(el('div','made by IIO_OI7','brand-home'));m.appendChild(s);window.scrollTo(0,0);
} 

renderHome();
checkMaintenanceStatus();
setInterval(checkMaintenanceStatus, 25000);

/* ====== نظام سجل التنقل وسهم الرجوع (نسخة محدثة وثابتة للجوال والكمبيوتر) ====== */
var navHistory = [];
var isNavigatingBack = false;

function ensureFloatingBackButton() {
  var existing = document.getElementById('smartBackBtn');
  if (!existing) {
    existing = document.createElement('button');
    existing.id = 'smartBackBtn';
    existing.type = 'button';
    existing.className = 'smart-back-btn';
    existing.innerHTML = '→ رجوع';
    existing.onclick = goBackOneStep;

    var mainEl = document.getElementById('main');
    if (mainEl && mainEl.parentNode) {
      mainEl.parentNode.insertBefore(existing, mainEl);
    } else {
      document.body.insertBefore(existing, document.body.firstChild);
    }
  }
  // إخفاء الزر في الصفحة الرئيسية فقط وإظهاره في كل الصفحات الداخلية
  existing.style.display = (navHistory.length <= 1) ? 'none' : 'inline-flex';
}

function pushNavState(viewName, fn) {
  if (isNavigatingBack) {
    isNavigatingBack = false;
    ensureFloatingBackButton();
    return;
  }
  // تجنب تكرار نفس الصفحة ورا بعضها
  var last = navHistory[navHistory.length - 1];
  if (last && last.name === viewName) {
    ensureFloatingBackButton();
    return;
  }
  navHistory.push({ name: viewName, fn: fn });
  try {
    history.pushState({ idx: navHistory.length - 1 }, '', '#' + viewName);
  } catch (e) {}
  ensureFloatingBackButton();
}

function goBackOneStep() {
  if (navHistory.length > 1) {
    navHistory.pop();
    var prev = navHistory[navHistory.length - 1];
    isNavigatingBack = true;
    prev.fn();
    ensureFloatingBackButton();
  } else {
    isNavigatingBack = true;
    navHistory = [{ name: 'home', fn: renderHome }];
    renderHome();
    ensureFloatingBackButton();
  }
}

window.addEventListener('popstate', function () {
  if (navHistory.length > 1) {
    navHistory.pop();
    var prev = navHistory[navHistory.length - 1];
    isNavigatingBack = true;
    prev.fn();
    ensureFloatingBackButton();
  } else {
    // منع الخروج المفاجئ من الموقع على التلفون بالبقاء على الرئيسية
    try { history.pushState({ idx: 0 }, '', '#home'); } catch (e) {}
    renderHome();
    ensureFloatingBackButton();
  }
});

// ربط دوال التنقل الرئيسية
(function wrapNavFunctions() {
  var targets = [
    { name: 'home', ref: 'renderHome' },
    { name: 'updates', ref: 'renderUpdatesHub' },
    { name: 'procedures', ref: 'renderProceduresHub' },
    { name: 'proc-tool', ref: 'renderProcedureTool' },
    { name: 'semesters', ref: 'renderSemestersHub' },
    { name: 'courses', ref: 'renderCourses' },
    { name: 'soon', ref: 'renderComingSoon' },
    { name: 'case1', ref: 'renderCaseStep1' },
    { name: 'case2', ref: 'renderCaseStep2' },
    { name: 'case3', ref: 'renderCaseStep3' }
  ];

  targets.forEach(function (t) {
    if (typeof window[t.ref] === 'function') {
      var orig = window[t.ref];
      window[t.ref] = function () {
        var args = Array.prototype.slice.call(arguments);
        orig.apply(this, args);
        pushNavState(t.name, function () { orig.apply(this, args); });
      };
    }
  });

  // تسجيل الصفحة الرئيسية كأول محطة في المتصفح لمنع خروج التلفون
  if (navHistory.length === 0) {
    navHistory.push({ name: 'home', fn: renderHome });
    try { history.replaceState({ idx: 0 }, '', '#home'); } catch (e) {}
    ensureFloatingBackButton();
  }
})();