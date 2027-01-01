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