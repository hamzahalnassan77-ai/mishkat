function openCourse(course){
  if(IS_MAINTENANCE)return;
  setActiveNav('semesters');
  if(!course.ready){var er=$('err');if(er)er.textContent=course.note||'أسئلة هذا المساق لم تُضف بعد.';return;}
  currentCourseId=course.id;currentCourseLabel=course.label;
  var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
  s.appendChild(el('p','المساق: '+course.label,'intro'));
  var inp=el('input');inp.type='text';inp.id='name';inp.placeholder='اسمك الثلاثي';inp.value=studentName;s.appendChild(inp);
  s.appendChild(el('p','اختر الموضوع الذي تريد البدء به:','cat-title'));
  course.cats.forEach(function(c){var b=el('button',c.label,'cat');b.onclick=function(){begin(c.id,c.label)};s.appendChild(b);});
  var backBtn=el('button','العودة لاختيار المساق','alt');backBtn.onclick=function(){renderCourses()};s.appendChild(backBtn);
  var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome()};s.appendChild(homeBtn);
  var err=el('p');err.id='err';err.setAttribute('role','alert');s.appendChild(err);
  s.appendChild(el('div','made by IIO_OI7','brand-home'));m.appendChild(s);window.scrollTo(0,0);
}

function begin(catId,catLabel){
  if(IS_MAINTENANCE)return;
  var nameInput=$('name');studentName=nameInput?nameInput.value:'';
  if(!studentName.trim()){var er=$('err');if(er)er.textContent='اكتب اسمك الثلاثي';return;}
  var buttons=document.querySelectorAll('button.cat');buttons.forEach(function(x){x.disabled=true});
  $('err').textContent='';currentCat=catId;currentCatLabel=catLabel;
  call(function(d){studentKey=d.key;data=d;idx=0;sessionAnswers={};renderQ();},
       function(e){$('err').textContent=e.message;buttons.forEach(function(x){x.disabled=false});}).start(studentName,catId);
}

function makeExitBtn(){
  var b=el('button','مغادرة وعرض النتيجة النهائية','exit'),armed=false;
  b.onclick=function(){if(armed)return send(true);armed=true;b.textContent='اضغط مرة ثانية لتأكيد المغادرة وحفظ نتيجتك';};
  return b;
}

function renderQ(){
  if(IS_MAINTENANCE)return;
  var q=data.questions[idx],total=data.questions.length,m=$('main');m.innerHTML='';
  var wrap=el('div',null,'sub-page');
  var s=el('section',null,'en');s.appendChild(el('p',q.q));
  var fb=el('div'),nextBtn=el('button',idx+1<total?'السؤال التالي':'عرض النتيجة النهائية','main');nextBtn.style.display='none';
  var btns=[];
  q.o.forEach(function(opt){
    var b=el('button',opt.t,'opt');
    b.onclick=function(){
      sessionAnswers[q.i]=opt.t;
      btns.forEach(function(x){x.disabled=true;if(x.textContent===q.correct)x.classList.add('right');});
      fb.innerHTML='';
      if(opt.t===q.correct){fb.className='fb ok';fb.textContent='إجابة صحيحة ✔';}
      else{
        b.classList.add('wrong');fb.className='fb no';fb.appendChild(el('div','إجابة خاطئة — الصحيحة: '+q.correct));
        if(opt.w){var ww=el('div',null,'exp');ww.appendChild(el('b','ليش إجابتك خطأ: '));ww.appendChild(document.createTextNode(opt.w));fb.appendChild(ww);}
        if(q.exp){var wr=el('div',null,'exp');wr.appendChild(el('b','ليش الإجابة الصحيحة صح: '));wr.appendChild(document.createTextNode(q.exp));fb.appendChild(wr);}
      }
      nextBtn.style.display='block';
    };
    btns.push(b);s.appendChild(b);
  });
  s.appendChild(fb);nextBtn.onclick=function(){idx++;if(idx<total)renderQ();else send(false)};
  wrap.appendChild(s);wrap.appendChild(nextBtn);
  if(idx+1<total)wrap.appendChild(makeExitBtn());
  wrap.appendChild(el('div','IIO_OI7','brand-wm'));
  var errP=el('p');errP.id='err';wrap.appendChild(errP);m.appendChild(wrap);window.scrollTo(0,0);
}

function send(isEarly){
  if(sending)return;sending=true;
  var buttons=document.querySelectorAll('button');buttons.forEach(function(x){x.disabled=true});
  call(function(r){
    sending=false;var m=$('main');m.innerHTML='';var s=el('section',null,'sub-page');
    s.appendChild(el('div','IIO_OI7','brand-top'));
    if(r.answered>0){s.appendChild(el('h2','نتيجتك: '+r.score+' من '+r.answered));s.appendChild(el('p','عدد الأسئلة التي قدّمتها: '+r.answered));if(r.bestNote)s.appendChild(el('div',r.bestNote,'note-box'));}
    else{s.appendChild(el('h2','لم تقم بحل أي سؤال بعد'));}
    if(r.hasMore){
      var contBtn=el('button','استكمال الاختبار','main');
      contBtn.onclick=function(){contBtn.disabled=true;call(function(d){studentKey=d.key;data=d;idx=0;sessionAnswers={};renderQ();},function(e){contBtn.disabled=false;var er=$('err');if(er)er.textContent=e.message;}).start(studentName,currentCat);};
      s.appendChild(contBtn);
    }
    var homeBtn=el('button','العودة للصفحة الرئيسية','alt');homeBtn.onclick=function(){renderHome()};s.appendChild(homeBtn);
    s.appendChild(el('div','صلِّ على النبي قبل الخروج - واستعن بالله','salawat'));
    m.appendChild(s);var errP=el('p');errP.id='err';m.appendChild(errP);window.scrollTo(0,0);
  },function(e){
    sending=false;buttons.forEach(function(x){x.disabled=false});
    var er=$('err');if(er)er.textContent=e.message+' (جرّب مرة ثانية)';
  }).submit(studentKey,currentCat,sessionAnswers,isEarly);
}