
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 var lines=document.getElementById('vp-lines');
 if(lines){function plan(){var a=document.querySelector('[name=age]:checked').value,f=document.querySelector('[name=feel]:checked').value,k=document.querySelector('[name=kind]:checked').value;
   var mins={'0-2':20,'3-5':25,'6-9':30,'10-14':30}[a];var extra={excited:0,ok:0,nervous:10,scared:15}[f];
   var face={excited:'🤩',ok:'🙂',nervous:'😟',scared:'😨'}[f];
   var kn={first:'First visit',checkup:'Check-up','ouch':'Sore tooth visit'}[k];
   if(k==='first')mins+=5;
   var price=k==='first'||k==='checkup'?'Free':'€45';
   var tip={excited:'Bring their favourite cuddly toy to sit in the chair too!',ok:'Read a story about the dentist the night before.',nervous:'We’ll start with a “hello visit” to meet the team and see the room.',scared:'Ask about our gentle “tell-show-do” visits and bring headphones for music.'}[f];
   document.getElementById('vp-face').textContent=face;
   lines.innerHTML='<li><span>Visit</span><b>'+kn+'</b></li><li><span>Appointment length</span><b>'+(mins+extra)+' min</b></li><li><span>Comfort extras</span><b>'+(extra?'Extra time + breaks':'Stickers + prize')+'</b></li><li><span>Reward</span><b>Treasure box prize 🎁</b></li>';
   document.getElementById('vp-price').textContent=price;document.getElementById('vp-tip').textContent='💡 '+tip}
  document.querySelectorAll('#visit-plan input').forEach(function(i){i.addEventListener('change',plan)});plan()}
 var st=document.getElementById('b-start');
 if(st){var left=120,tm=null,C=553,zones=['Top left: tiny circles on the outside','Top right: tiny circles on the outside','Bottom left: don’t forget the insides','Bottom right: finish with the chewing tops!'];
  function show(){var m=Math.floor(left/60),s=left%60;document.getElementById('b-time').textContent=m+':'+(s<10?'0':'')+s;document.getElementById('bring-p').style.strokeDashoffset=C*(1-left/120);
   var z=left===120?-1:Math.min(3,Math.floor((120-left)/30));document.querySelectorAll('.bmouth span').forEach(function(e,i){e.classList.toggle('on',i===z)});
   if(left===0)document.getElementById('b-zone').textContent='🎉 All done! Sparkly teeth!';else if(z>=0)document.getElementById('b-zone').textContent=zones[z]}
  st.onclick=function(){if(tm){clearInterval(tm);tm=null;st.textContent='Keep brushing ▶';return}if(left===0)left=120;st.textContent='Pause ⏸';tm=setInterval(function(){left--;show();if(left<=0){clearInterval(tm);tm=null;st.textContent='Brush again ▶'}},1000);show()};
  document.getElementById('b-reset').onclick=function(){clearInterval(tm);tm=null;left=120;st.textContent='Start brushing ▶';show();document.getElementById('b-zone').textContent='Press start and brush along!'};show()}
})();