function renderCaseStep1(){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('div','تنبيه خصوصية مهم: هذه الأداة للتدريب التعليمي فقط. يُمنع إدخال أي اسم أو رقم ملف أو بيانات حقيقية تعرّف بهوية المريض.','alert-box alert-warn'));
  s.appendChild(el('p','الخطوة الأولى: اختر التشخيص الطبي أو ابحث عنه','intro'));
  var search=el('input');search.type='search';search.placeholder='ابحث بالعربي أو الإنجليزي...';s.appendChild(search);
  var sel=el('select');sel.size=6;s.appendChild(sel);
  var nextBtn=el('button','التالي: المعطيات السريرية','main');s.appendChild(nextBtn);
  var backBtn=el('button','العودة لقسم الفصول الدراسية','alt');backBtn.onclick=function(){renderSemestersHub()};s.appendChild(backBtn);
  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome()};s.appendChild(homeBtn);
  function fill(){
    var q=(search.value||'').trim().toLowerCase();
    var list=MEDICAL_CASES.filter(function(c){return !q||c.ar.toLowerCase().indexOf(q)!==-1||c.en.toLowerCase().indexOf(q)!==-1;});
    sel.innerHTML='';
    list.forEach(function(c,i){var o=document.createElement('option');o.value=c.id;o.textContent=c.ar+' ('+c.en+')';if(i===0)o.selected=true;sel.appendChild(o);});
    nextBtn.disabled=!list.length;
  }
  search.oninput=fill;fill();
  nextBtn.onclick=function(){var chosen=MEDICAL_CASES.find(function(c){return c.id===sel.value});if(chosen)renderCaseStep2(chosen);};
  m.appendChild(s);window.scrollTo(0,0);
}

function getRefForSex(refKey,sex){
  if(!refKey)return null;
  if(sex==='female'){if(refKey==='rbc_m')return LAB_REFS.rbc_f;if(refKey==='hb_m')return LAB_REFS.hb_f;if(refKey==='hct_m')return LAB_REFS.hct_f;}
  return LAB_REFS[refKey]||null;
}

function formatRefForUnit(refObj, unitObj){
  if(!refObj) return 'Result';
  if(!unitObj || unitObj.f === 1) return 'Normal: ' + refObj.ref;
  var d = unitObj.d !== undefined ? unitObj.d : 1;
  var mn = (refObj.min / unitObj.f).toFixed(d);
  var mx = (refObj.max / unitObj.f).toFixed(d);
  if(refObj.isMinGood) return 'Normal: >' + mn + ' ' + unitObj.u;
  if(refObj.isMaxGood) return 'Normal: <' + mx + ' ' + unitObj.u;
  return 'Normal: ' + mn + '–' + mx + ' ' + unitObj.u;
}

function makeLabsBlock(title,items,naId,extraPlaceholder,extraId,getSex){
  var block=el('div',null,'rect-block'),head=el('div',null,'rect-head');head.appendChild(document.createTextNode(title));
  var naLbl=document.createElement('label');naLbl.className='na-label';var cb=document.createElement('input');cb.type='checkbox';cb.id=naId;
  naLbl.appendChild(cb);naLbl.appendChild(document.createTextNode('غير متوفرة (All N/A)'));head.appendChild(naLbl);block.appendChild(head);
  var grid=el('div',null,'chip-grid'),rows=[];
  items.forEach(function(item){
    var row=el('div',null,'item-row'),top=el('div',null,'item-top');top.appendChild(el('div',item.label,'item-title'));
    var refObj=getRefForSex(item.refKey,getSex());
    var unitSel=null;
    var refBadge=el('div',refObj?'Normal: '+refObj.ref:'Result','item-ref');top.appendChild(refBadge);row.appendChild(top);
    var ctrl=el('div',null,'item-controls'),inp=document.createElement('input');inp.type='text';inp.className='res-inp';inp.placeholder='اكتب النتيجة...';
    ctrl.appendChild(inp);

    if(refObj && refObj.units && refObj.units.length){
      unitSel=document.createElement('select');
      unitSel.className='unit-sel';
      refObj.units.forEach(function(uo,idx){
        var opt=document.createElement('option');
        opt.value=idx;
        opt.textContent=uo.u;
        unitSel.appendChild(opt);
      });
      ctrl.appendChild(unitSel);
    }

    var naCb=document.createElement('input');naCb.type='checkbox';var naItemLbl=document.createElement('label');naItemLbl.className='na-item';naItemLbl.appendChild(naCb);naItemLbl.appendChild(document.createTextNode('غير متوفر'));
    ctrl.appendChild(naItemLbl);row.appendChild(ctrl);
    var interp=el('div','','interp-tag');row.appendChild(interp);

    function getUnitObj(curRef){
      if(!curRef || !curRef.units || !unitSel) return null;
      return curRef.units[Number(unitSel.value)||0];
    }

    function refreshInterp(){
      var curRef=getRefForSex(item.refKey,getSex());
      var uObj=getUnitObj(curRef);
      refBadge.textContent=formatRefForUnit(curRef,uObj);
      if(naCb.checked||cb.checked){interp.className='interp-tag';interp.textContent='';return;}
      var num=parseFloat(inp.value);
      if(!curRef||isNaN(num)){interp.className='interp-tag';interp.textContent='';return;}
      var baseVal=uObj?(num*uObj.f):num;
      if(curRef.isMinGood){
        if(baseVal<curRef.min){interp.className='interp-tag lo';interp.textContent=curRef.lo+' — منخفض';}
        else{interp.className='interp-tag ok';interp.textContent='Optimal — طبيعي';}
        return;
      }
      if(curRef.isMaxGood){
        if(baseVal>curRef.max){interp.className='interp-tag hi';interp.textContent=curRef.hi+' — مرتفع';}
        else{interp.className='interp-tag ok';interp.textContent='Optimal — طبيعي';}
        return;
      }
      if(baseVal>curRef.max){interp.className='interp-tag hi';interp.textContent=curRef.hi+' — مرتفع';}
      else if(baseVal<curRef.min){interp.className='interp-tag lo';interp.textContent=curRef.lo+' — منخفض';}
      else{interp.className='interp-tag ok';interp.textContent='Normal — طبيعي';}
    }
    naCb.onchange=function(){
      inp.disabled=naCb.checked;
      if(unitSel)unitSel.disabled=naCb.checked;
      if(naCb.checked)inp.value='';
      refreshInterp();
    };
    inp.oninput=refreshInterp;
    if(unitSel)unitSel.onchange=refreshInterp;
    grid.appendChild(row);
    rows.push({item:item,inp:inp,naCb:naCb,unitSel:unitSel,getUnitObj:getUnitObj,refreshInterp:refreshInterp});
  });
  block.appendChild(grid);
  var extraWrap=el('div',null,'extra-wrap'),extraInp=document.createElement('input');extraInp.type='text';extraInp.id=extraId;extraInp.placeholder=extraPlaceholder;extraWrap.appendChild(extraInp);block.appendChild(extraWrap);
  cb.onchange=function(){
    rows.forEach(function(r){
      r.inp.disabled=r.naCb.disabled=cb.checked;
      if(r.unitSel)r.unitSel.disabled=cb.checked;
      if(cb.checked){r.inp.value='';r.naCb.checked=false;}
      r.refreshInterp();
    });
    extraInp.disabled=cb.checked;if(cb.checked)extraInp.value='';
  };
  block._refreshAll=function(){rows.forEach(function(r){r.refreshInterp();});};
  block._getSelected=function(){
    if(cb.checked)return null;
    var arr=[];
    rows.forEach(function(r){
      if(r.naCb.checked){arr.push(r.item.label+': غير متوفر');return;}
      var val=r.inp.value.trim();
      if(val){
        var curRef=getRefForSex(r.item.refKey,getSex());
        var uObj=r.getUnitObj(curRef);
        var uTxt=uObj?(' '+uObj.u):'';
        arr.push(r.item.label+': '+val+uTxt);
      }
    });
    var ex=extraInp.value.trim();if(ex)arr.push(ex);
    return arr.length?arr:[];
  };
  return block;
}

function makeYesNoBlock(title,items,naId,extraPlaceholder,extraId){
  var block=el('div',null,'rect-block'),head=el('div',null,'rect-head');head.appendChild(document.createTextNode(title));
  var naLbl=document.createElement('label');naLbl.className='na-label';var cb=document.createElement('input');cb.type='checkbox';cb.id=naId;naLbl.appendChild(cb);naLbl.appendChild(document.createTextNode('غير متوفرة (All N/A)'));head.appendChild(naLbl);block.appendChild(head);
  var grid=el('div',null,'chip-grid'),rows=[];

  function syncExclusive(){
    var exRow = rows.find(function(r){return r.exclusive && r.state.val==='yes';});
    rows.forEach(function(r){
      if(r.exclusive) return;
      var dis = cb.checked || !!exRow;
      r.btns.forEach(function(b){b.disabled=dis;});
      if(exRow){
        r.state.val=null;
        r.btns.forEach(function(b){b.classList.remove('active');});
        if(r.subWrap)r.subWrap.classList.remove('show');
      }
    });
  }

  items.forEach(function(it){
    var isObj = (typeof it === 'object' && it !== null);
    var txt = isObj ? it.label : it;
    var isExclusive = !!(isObj && it.exclusive);
    var row=el('div',null,'item-row'),top=el('div',null,'item-top');top.appendChild(el('div',txt,'item-title'));
    var grp=el('div',null,'yn-group'),yesBtn=el('button','نعم (Yes)','yn-btn yes'),noBtn=el('button','لا (No)','yn-btn no'),naBtn=el('button','غير متوفر','yn-btn na');
    yesBtn.type=noBtn.type=naBtn.type='button';
    var state={val:null};
    var subWrap=null, subSel=null;
    if(isObj && it.subOptions && it.subOptions.length){
      subWrap=el('div',null,'sub-opt-wrap');
      subWrap.appendChild(el('label',it.subLabel || 'حدد التفاصيل:'));
      subSel=document.createElement('select');
      it.subOptions.forEach(function(optTxt){
        var o=document.createElement('option');o.value=optTxt;o.textContent=optTxt;subSel.appendChild(o);
      });
      subWrap.appendChild(subSel);
    }

    function setVal(v){
      state.val=(state.val===v)?null:v;
      yesBtn.classList.toggle('active',state.val==='yes');
      noBtn.classList.toggle('active',state.val==='no');
      naBtn.classList.toggle('active',state.val==='na');
      if(subWrap) subWrap.classList.toggle('show', state.val==='yes');
      if(isExclusive) syncExclusive();
    }
    yesBtn.onclick=function(){setVal('yes');};
    noBtn.onclick=function(){setVal('no');};
    naBtn.onclick=function(){setVal('na');};
    grp.appendChild(yesBtn);grp.appendChild(noBtn);grp.appendChild(naBtn);
    top.appendChild(grp);row.appendChild(top);
    if(subWrap) row.appendChild(subWrap);
    grid.appendChild(row);
    rows.push({label:txt,state:state,btns:[yesBtn,noBtn,naBtn],exclusive:isExclusive,subWrap:subWrap,subSel:subSel});
  });
  block.appendChild(grid);
  var extraWrap=el('div',null,'extra-wrap'),extraInp=document.createElement('input');extraInp.type='text';extraInp.id=extraId;extraInp.placeholder=extraPlaceholder;extraWrap.appendChild(extraInp);block.appendChild(extraWrap);
  cb.onchange=function(){
    rows.forEach(function(r){
      r.btns.forEach(function(b){b.disabled=cb.checked;if(cb.checked)b.classList.remove('active');});
      if(cb.checked){r.state.val=null;if(r.subWrap)r.subWrap.classList.remove('show');}
    });
    extraInp.disabled=cb.checked;if(cb.checked)extraInp.value='';
    syncExclusive();
  };
  block._getSelected=function(){
    if(cb.checked)return null;
    var arr=[];
    rows.forEach(function(r){
      if(r.state.val==='yes'){
        var det = (r.subSel && r.subWrap && r.subWrap.classList.contains('show')) ? (' ['+r.subSel.value+']') : '';
        arr.push(r.label+det+': نعم (Yes)');
      }else if(r.state.val==='no'){arr.push(r.label+': لا (No)');}
      else if(r.state.val==='na'){arr.push(r.label+': غير متوفر');}
    });
    var ex=extraInp.value.trim();if(ex)arr.push(ex);
    return arr.length?arr:[];
  };
  return block;
}

function makeImagingBlock(title,items,naId,extraPlaceholder,extraId){
  var block=el('div',null,'rect-block'),head=el('div',null,'rect-head');head.appendChild(document.createTextNode(title));
  var naLbl=document.createElement('label');naLbl.className='na-label';var cb=document.createElement('input');cb.type='checkbox';cb.id=naId;naLbl.appendChild(cb);naLbl.appendChild(document.createTextNode('غير متوفرة (All N/A)'));head.appendChild(naLbl);block.appendChild(head);
  var grid=el('div',null,'chip-grid'),rows=[];
  items.forEach(function(txt){
    var row=el('div',null,'item-row'),top=el('div',null,'item-top');top.appendChild(el('div',txt,'item-title'));row.appendChild(top);
    var ctrl=el('div',null,'item-controls'),box=document.createElement('input');box.type='checkbox';var lbl=document.createElement('label');lbl.className='na-item';lbl.appendChild(box);lbl.appendChild(document.createTextNode('موجود'));
    var naCb=document.createElement('input');naCb.type='checkbox';var naL=document.createElement('label');naL.className='na-item';naL.appendChild(naCb);naL.appendChild(document.createTextNode('غير متوفر'));
    var note=document.createElement('input');note.type='text';note.className='res-inp';note.placeholder='النتيجة / ملاحظة...';note.disabled=true;
    box.onchange=function(){if(box.checked)naCb.checked=false;note.disabled=!box.checked;if(!box.checked)note.value='';};
    naCb.onchange=function(){if(naCb.checked){box.checked=false;note.disabled=true;note.value='';}};
    ctrl.appendChild(lbl);ctrl.appendChild(naL);ctrl.appendChild(note);row.appendChild(ctrl);grid.appendChild(row);rows.push({label:txt,box:box,naCb:naCb,note:note});
  });
  block.appendChild(grid);
  var extraWrap=el('div',null,'extra-wrap'),extraInp=document.createElement('input');extraInp.type='text';extraInp.id=extraId;extraInp.placeholder=extraPlaceholder;extraWrap.appendChild(extraInp);block.appendChild(extraWrap);
  cb.onchange=function(){rows.forEach(function(r){r.box.disabled=r.naCb.disabled=cb.checked;r.note.disabled=true;if(cb.checked){r.box.checked=false;r.naCb.checked=false;r.note.value='';}});extraInp.disabled=cb.checked;if(cb.checked)extraInp.value='';};
  block._getSelected=function(){if(cb.checked)return null;var arr=[];rows.forEach(function(r){if(r.naCb.checked)arr.push(r.label+': غير متوفر');else if(r.box.checked)arr.push(r.note.value.trim()?r.label+': '+r.note.value.trim():r.label);});var ex=extraInp.value.trim();if(ex)arr.push(ex);return arr.length?arr:[];};
  return block;
}

/* ====== صفحة الحالات (الخطوة 2) ====== */
function renderCaseStep2(c){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('div','تنبيه خصوصية: لا تُدخل أي اسم أو رقم ملف أو بيانات حقيقية تعرّف بهوية المريض.','alert-box alert-warn'));
  s.appendChild(el('p','المعطيات السريرية (Clinical Data) — '+c.ar+' ('+c.en+')','intro'));

  var vsBlock=el('div',null,'rect-block'),vsHead=el('div',null,'rect-head');vsHead.appendChild(document.createTextNode('العلامات الحيوية والألم (Vital Signs, Age, Sex & BP)'));
  var naVsLbl=document.createElement('label');naVsLbl.className='na-label';var cbVs=document.createElement('input');cbVs.type='checkbox';cbVs.id='na_vs';naVsLbl.appendChild(cbVs);naVsLbl.appendChild(document.createTextNode('غير متوفرة'));vsHead.appendChild(naVsLbl);vsBlock.appendChild(vsHead);
  var demo=el('div',null,'demo-grid');
  var ageCell=el('div');ageCell.appendChild(el('div','العمر (Age - سنوات)','k'));var ageInp=document.createElement('input');ageInp.type='number';ageInp.id='f_age';ageInp.min=1;ageInp.max=120;ageInp.placeholder='مثال: 50';ageCell.appendChild(ageInp);var ageTag=el('div','','interp-tag');ageCell.appendChild(ageTag);demo.appendChild(ageCell);
  var sexCell=el('div');sexCell.appendChild(el('div','الجنس (Sex)','k'));var sexSel=document.createElement('select');sexSel.id='f_sex';[['male','ذكر (Male)'],['female','أنثى (Female)']].forEach(function(pair){var o=document.createElement('option');o.value=pair[0];o.textContent=pair[1];sexSel.appendChild(o);});sexCell.appendChild(sexSel);demo.appendChild(sexCell);
  vsBlock.appendChild(demo);

  var strip=el('div',null,'vs-strip');
  var fields=[
    {id:'f_hr',type:'hr',k:'النبض (HR)',hint:'Normal: 60–100',ph:'مثال: 80',t:'number'},
    {id:'f_rr',type:'rr',k:'التنفس (RR)',hint:'Normal: 12–20',ph:'مثال: 16',t:'number'},
    {id:'f_temp',type:'temp',k:'الحرارة (Temp °C)',hint:'Normal: 36.5–37.5',ph:'مثال: 37.0',t:'number'},
    {id:'f_spo2',type:'spo2',k:'الأكسجين (SpO2 %)',hint:'Normal: ≥95%',ph:'مثال: 98',t:'number'},
    {id:'f_pain',type:'pain',k:'شدة الألم (Pain 0–10)',hint:'0–10',ph:'0–10',t:'number'}
  ];
  var vitalTags={},painBadges={},fieldInputs={};
  fields.forEach(function(f){
    var cell=el('div',null,'vs-cell');cell.appendChild(el('div',f.k,'k'));
    var inp=document.createElement('input');inp.type=f.t;inp.id=f.id;inp.placeholder=f.ph;if(f.id==='f_temp')inp.step='0.1';cell.appendChild(inp);fieldInputs[f.id]=inp;
    if(f.type==='pain'){var pills=el('div',null,'pain-pills');[['mild','Mild (1–3)'],['mod','Moderate (4–6)'],['sev','Severe (7–10)']].forEach(function(p){var badge=el('span',p[1],'auto-badge');painBadges[p[0]]=badge;pills.appendChild(badge);});cell.appendChild(pills);}
    var tag=el('div','','interp-tag');vitalTags[f.type]=tag;cell.appendChild(tag);cell.appendChild(el('div',f.hint,'hint'));strip.appendChild(cell);
  });
  vsBlock.appendChild(strip);

  var bpBox=el('div',null,'bp-box'),bpRefLine=el('div','مرجع الضغط حسب العمر: اختر العمر لتحديث القيم','desc');bpBox.appendChild(bpRefLine);
  var bpInp=document.createElement('input');bpInp.type='text';bpInp.id='f_bp';bpInp.placeholder='اكتب قراءة الضغط (مثال: 120/80)...';bpBox.appendChild(bpInp);
  var bpBadges={},bpStrip=el('div',null,'bp-pills');[['normal','Normal'],['elevated','Elevated'],['stage1','Stage 1 HTN'],['stage2','Stage 2 HTN'],['crisis','Crisis'],['low','Hypotension']].forEach(function(b){var badge=el('span',b[1],'auto-badge');bpBadges[b[0]]=badge;bpStrip.appendChild(badge);});bpBox.appendChild(bpStrip);
  var bpAutoLine=el('div','تصنيف الضغط التلقائي من الموقع: —','bp-auto');bpBox.appendChild(bpAutoLine);vsBlock.appendChild(bpBox);s.appendChild(vsBlock);

  var labsBlock=makeLabsBlock('الفحوصات المخبرية (Laboratory Tests)',c.labs,'na_labs','فحوصات مخبرية إضافية مع نتيجتها...','f_labs_extra',function(){return sexSel.value;});s.appendChild(labsBlock);
  var imgBlock=makeImagingBlock('الصور والتصوير الطبي (Imaging & Diagnostics)',c.imaging,'na_img','صور أو ملاحظات إضافية...','f_img_extra');s.appendChild(imgBlock);
  var phyBlock=makeYesNoBlock('الفحص البدني (Physical Examination)',c.physical,'na_phy','ملاحظات إضافية للفحص البدني...','f_phy_extra');s.appendChild(phyBlock);
  var symBlock=makeYesNoBlock('الأعراض المهمة (Symptoms)',c.symptoms,'na_sym','أعراض أو ملاحظات أخرى...','f_sym_extra');s.appendChild(symBlock);

  /* سؤال معرفة المريض لتشخيص Deficient knowledge */
  var knowBlock=el('div',null,'rect-block'),knowHead=el('div',null,'rect-head');
  knowHead.appendChild(document.createTextNode('تقييم معرفة المريض (Patient Knowledge)'));
  knowBlock.appendChild(knowHead);
  var knowGrid=el('div',null,'chip-grid');knowGrid.style.gridTemplateColumns='1fr';
  var kRow=el('div',null,'item-row'),kTop=el('div',null,'item-top');
  kTop.appendChild(el('div','هل لدى المريض نقص معرفة حول مرضه أو أدويته أو خطة العلاج؟ (Knowledge deficit)','item-title'));
  var kGrp=el('div',null,'yn-group');
  var kYes=el('button','نعم (Yes)','yn-btn yes'),kNo=el('button','لا (No)','yn-btn no'),kNa=el('button','غير متوفر','yn-btn na');
  kYes.type=kNo.type=kNa.type='button';
  var knowState={val:null};
  function setKnow(v){
    knowState.val=(knowState.val===v)?null:v;
    kYes.classList.toggle('active',knowState.val==='yes');
    kNo.classList.toggle('active',knowState.val==='no');
    kNa.classList.toggle('active',knowState.val==='na');
  }
  kYes.onclick=function(){setKnow('yes');};
  kNo.onclick=function(){setKnow('no');};
  kNa.onclick=function(){setKnow('na');};
  kGrp.appendChild(kYes);kGrp.appendChild(kNo);kGrp.appendChild(kNa);
  kTop.appendChild(kGrp);kRow.appendChild(kTop);knowGrid.appendChild(kRow);knowBlock.appendChild(knowGrid);
  s.appendChild(knowBlock);

  var chosenBpInfo={code:'',label:'—',invalid:false};
  var hasInvalid = false;

  function updateVitalsAndRef(){
    hasInvalid = false;
    var ageRaw = ageInp.value;
    var age = ageRaw===''?null:Number(ageRaw);
    if(!cbVs.checked && ageRaw!==''){
      var aRes=interpretVital('age',age);
      if(aRes.invalid){ageTag.className='interp-tag hi';ageTag.textContent=aRes.label;hasInvalid=true;}
      else{ageTag.className='interp-tag';ageTag.textContent='';}
    }else{ageTag.className='interp-tag';ageTag.textContent='';}

    var ref=getBpRefByAge(age);
    bpRefLine.textContent='الفئة العمرية: '+ref.label+' — الأدنى: '+ref.minBp+' | الطبيعي: '+ref.normBp+' | الأعلى: '+ref.maxBp;

    fields.forEach(function(f){
      var raw=fieldInputs[f.id].value,tag=vitalTags[f.type];
      if(cbVs.checked||raw===''){tag.className='interp-tag';tag.textContent='';return;}
      var res=interpretVital(f.type,Number(raw));
      if(res.invalid)hasInvalid=true;
      if(!res.label){tag.className='interp-tag';tag.textContent='';return;}
      tag.className='interp-tag '+res.cls;tag.textContent=res.label;
    });

    var painRaw=fieldInputs.f_pain.value,pVal=cbVs.checked||painRaw===''?null:Number(painRaw);
    Object.keys(painBadges).forEach(function(k){painBadges[k].classList.remove('active');});
    if(pVal!==null&&!isNaN(pVal)&&pVal>=0&&pVal<=10){
      if(pVal>=7)painBadges.sev.classList.add('active');else if(pVal>=4)painBadges.mod.classList.add('active');else if(pVal>=1)painBadges.mild.classList.add('active');
    }

    chosenBpInfo=cbVs.checked?{code:'',label:'—',cls:'',invalid:false}:classifyBp(bpInp.value);
    if(chosenBpInfo.invalid)hasInvalid=true;
    Object.keys(bpBadges).forEach(function(k){bpBadges[k].classList.remove('active');});
    if(chosenBpInfo.code&&bpBadges[chosenBpInfo.code])bpBadges[chosenBpInfo.code].classList.add('active');
    bpAutoLine.className='interp-tag'+(chosenBpInfo.cls?' '+chosenBpInfo.cls:'');bpAutoLine.style.display='block';bpAutoLine.textContent='تصنيف الضغط التلقائي من الموقع: '+chosenBpInfo.label;

    if(labsBlock&&labsBlock._refreshAll)labsBlock._refreshAll();
  }

  ageInp.oninput=updateVitalsAndRef;sexSel.onchange=updateVitalsAndRef;bpInp.oninput=updateVitalsAndRef;
  fields.forEach(function(f){fieldInputs[f.id].oninput=updateVitalsAndRef;});
  cbVs.onchange=function(){
    var off=cbVs.checked;
    [ageInp,sexSel,bpInp].forEach(function(x){x.disabled=off;if(off&&x.tagName==='INPUT')x.value='';});
    fields.forEach(function(f){var x=fieldInputs[f.id];x.disabled=off;if(off)x.value='';});
    updateVitalsAndRef();
  };

  var errBox=el('div','','alert-box alert-bad');errBox.style.display='none';s.appendChild(errBox);

  var goBtn=el('button','عرض التشخيصات التمريضية والأولويات مباشرة','main');
  goBtn.onclick=function(){
    updateVitalsAndRef();
    if(hasInvalid){
      errBox.textContent='قيمة غير واقعية.';
      errBox.style.display='block';
      return;
    }
    errBox.style.display='none';
    var off=cbVs.checked;
    var v={
      age:off||ageInp.value===''?null:Number(ageInp.value),
      sex:sexSel.value,
      hr:off||!fieldInputs.f_hr.value?null:Number(fieldInputs.f_hr.value),
      rr:off||!fieldInputs.f_rr.value?null:Number(fieldInputs.f_rr.value),
      temp:off||!fieldInputs.f_temp.value?null:Number(fieldInputs.f_temp.value),
      spo2:off||!fieldInputs.f_spo2.value?null:Number(fieldInputs.f_spo2.value),
      pain:off||!fieldInputs.f_pain.value?null:Number(fieldInputs.f_pain.value),
      bp:off?null:(bpInp.value.trim()||null),
      bpCode:off?'':chosenBpInfo.code,
      bpCat:off?null:chosenBpInfo.label,
      labs:labsBlock._getSelected(),
      img:imgBlock._getSelected(),
      phy:phyBlock._getSelected(),
      sym:symBlock._getSelected(),
      knowledgeDeficit:knowState.val==='yes'
    };
    renderCaseStep3(c,v);
  };
  s.appendChild(goBtn);
  var backBtn=el('button','العودة لاختيار التشخيص الطبي','alt');backBtn.onclick=function(){renderCaseStep1()};s.appendChild(backBtn);
  m.appendChild(s);updateVitalsAndRef();window.scrollTo(0,0);
}

/* ====== محرك الأولويات ====== */
function hasPositiveFinding(arr, keyword){
  if(!arr || !arr.length) return false;
  var kw=keyword.toLowerCase();
  return arr.some(function(item){
    var low=item.toLowerCase();
    return low.indexOf(kw)!==-1 && low.indexOf('نعم (yes)')!==-1;
  });
}

function evaluateCasePriority(c, v){
  var filtered = c.diagnoses.filter(function(d){
    if(d.requiresKnowledgeDeficit && (!v || !v.knowledgeDeficit)) return false;
    return true;
  });

  var ranked = filtered.map(function(d){
    var score = d.baseScore || 50;
    var dynamicWhy = [];
    var isAbc = (d.tier === 'abc');
    var dxLow = d.dx.toLowerCase();

    if(isAbc) score += 100;

    if(v){
      if((v.spo2 !== null && v.spo2 < 95) || (v.rr !== null && (v.rr > 20 || v.rr < 12))){
        if(dxLow.indexOf('gas exchange')!==-1 || dxLow.indexOf('airway')!==-1 || dxLow.indexOf('breathing')!==-1){
          score += 50;
          dynamicWhy.push('اضطراب في التنفس أو انخفاض الأكسجة (SpO2/RR) يرفع أولوية التنفس (ABC).');
        }
      }
      if(v.bpCode === 'crisis'){
        if(dxLow.indexOf('cardiac output')!==-1){ score += 60; dynamicWhy.push('قراءة الضغط في نطاق الأزمة (Hypertensive Crisis ≥180/120).'); }
        if(dxLow.indexOf('imbalanced blood pressure')!==-1){ score += 55; dynamicWhy.push('عدم توازن حاد في ضغط الدم يستدعي مراقبة لصيقة.'); }
      } else if(v.bpCode === 'stage2' || v.bpCode === 'stage1'){
        if(dxLow.indexOf('imbalanced blood pressure')!==-1){ score += 25; dynamicWhy.push('ارتفاع ضغط الدم يعزز أولوية Risk for imbalanced blood pressure.'); }
        if(dxLow.indexOf('cardiac output')!==-1){ score += 20; dynamicWhy.push('ارتفاع العبء الوعائي يزيد خطر تراجع النتاج القلبي.'); }
      }
      if(hasPositiveFinding(v.phy,'arrhythmia') || hasPositiveFinding(v.phy,'crackles') || hasPositiveFinding(v.phy,'edema') || hasPositiveFinding(v.phy,'s3') || hasPositiveFinding(v.phy,'jvd')){
        if(dxLow.indexOf('cardiac output')!==-1 || dxLow.indexOf('fluid volume')!==-1){
          score += 35;
          dynamicWhy.push('وجود علامات سريرية قلبية/احتقانية في الفحص البدني.');
        }
      }
      if(v.pain !== null && v.pain >= 4){
        if(dxLow.indexOf('acute pain')!==-1){
          score += (v.pain >= 7 ? 45 : 30);
          dynamicWhy.push('شدة الألم المسجلة ('+v.pain+'/10) ترفع أولوية تسكين الألم.');
        }
      } else if(hasPositiveFinding(v.sym,'headache') || hasPositiveFinding(v.sym,'pain')){
        if(dxLow.indexOf('acute pain')!==-1){
          score += 20;
          dynamicWhy.push('وجود صداع/ألم مذكور في الأعراض.');
        }
      }
      if(v.knowledgeDeficit && dxLow.indexOf('deficient knowledge')!==-1){
        score += 25;
      }
    }

    return {
      dx: d.dx,
      tier: d.tier || 'maslow',
      rt: d.rt,
      goal: d.goal,
      outcome: d.outcome,
      assessment: d.assessment || [],
      nursing: d.nursing || [],
      orders: d.orders || [],
      reason: dynamicWhy.length ? (d.reason + ' ' + dynamicWhy.join(' ')) : d.reason,
      score: score
    };
  });

  ranked.sort(function(a,b){return b.score - a.score;});
  return ranked;
}

/* ====== صفحة الحالات (الخطوة 3: عرض الحل مباشرة) ====== */
function renderCaseStep3(c,v){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  var ranked = evaluateCasePriority(c, v);
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('h2','خطة الرعاية التمريضية والأولويات — '+c.ar,'section-heading'));
  s.appendChild(el('div','تم ترتيب التشخيصات تلقائياً بناءً على معطيات المريض وفق قاعدة ABC (شاملةً تشخيصات الخطر) ثم هرم ماسلو.','note-box'));

  if(typeof evaluateMishkahContradictions === 'function' && v){
    var bpParts = (v.bp || '').match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);
    var cAlerts = evaluateMishkahContradictions({
      sbp: bpParts ? Number(bpParts[1]) : null,
      dbp: bpParts ? Number(bpParts[2]) : null,
      hr: v.hr,
      rr: v.rr,
      spo2: v.spo2,
      isCopd: c.id === 'copd',
      isEmphysema: c.id === 'emphysema',
      isAsthma: c.id === 'asthma',
      isActiveTB: c.id === 'tb'
    });
    if(cAlerts && cAlerts.length){
      cAlerts.forEach(function(al){
        var cls = (al.severity === 'critical' || al.severity === 'error' || al.severity === 'high') ? 'alert-bad' : 'alert-warn';
        s.appendChild(el('div', '⚠️ ' + (al.msgAr || al.alertAr), 'alert-box ' + cls));
      });
    }
  }
  function appendList(container, title, list){
    if(!list || !list.length) return;
    container.appendChild(el('div', title, 'dx-sec-title'));
    var ul=document.createElement('ul');
    list.forEach(function(item){
      var li=document.createElement('li');
      li.innerHTML=
        '<strong>'+item.t+'</strong>'+
        (item.r?('<span class="rat-text">Rationale: '+item.r+'</span>'):'')+
        (item.ar?('<span class="ar-hint">الشرح: '+item.ar+'</span>'):'');
      ul.appendChild(li);
    });
    container.appendChild(ul);
  }

  ranked.forEach(function(d,i){
    var card=el('div',null,'dx-card');
    var h4=el('h4');
    h4.appendChild(document.createTextNode((i+1)+'. '+d.dx));
    var badge=el('span',d.tier==='abc'?'أولوية ABC':'هرم ماسلو','dx-badge '+(d.tier==='abc'?'abc':'maslow'));
    h4.appendChild(badge);
    card.appendChild(h4);
    card.appendChild(el('p','سبب الأولوية: '+d.reason,'desc'));

    var enBox=el('div',null,'dx-en-block');
    enBox.innerHTML=
      '<div><strong>Related to (r/t):</strong> '+d.rt+'</div>'+
      '<div style="margin-top:6px"><strong>Goal:</strong> '+d.goal+'</div>'+
      '<div style="margin-top:6px"><strong>Expected Outcome (SMART):</strong> '+d.outcome+'</div>';

    appendList(enBox,'Assessment:',d.assessment);
    appendList(enBox,'Nursing Interventions:',d.nursing);
    appendList(enBox,'Doctor\'s Orders / Collaborative:',d.orders);

    card.appendChild(enBox);
    s.appendChild(card);
  });

  var backBtn=el('button','تعديل المعطيات السريرية','alt');backBtn.onclick=function(){renderCaseStep2(c);};s.appendChild(backBtn);
  var homeBtn=el('button','العودة لقسم الفصول الدراسية','alt');homeBtn.onclick=function(){renderSemestersHub();};s.appendChild(homeBtn);
  var mainBtn=el('button','العودة للصفحة الرئيسية','alt');mainBtn.onclick=function(){renderHome();};s.appendChild(mainBtn);
  m.appendChild(s);window.scrollTo(0,0);
}