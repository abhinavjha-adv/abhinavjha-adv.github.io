{
 for(const c of document.querySelectorAll('.stack td')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
 const gate=document.getElementById('gate'),agree=document.getElementById('agree');
 if(gate&&agree){
  let ok=false;
  try{ok=sessionStorage.getItem('bci-ok')==='1'}catch(e){}
  if(ok){gate.hidden=true}else{document.body.style.overflow='hidden';agree.focus()}
  agree.addEventListener('click',()=>{
   gate.hidden=true;document.body.style.overflow='';
   try{sessionStorage.setItem('bci-ok','1')}catch(e){}
  });
 }
 for(const b of document.querySelectorAll('.copy')){
  b.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}
   catch(e){b.textContent='Select and copy'}
   setTimeout(()=>{b.textContent='Copy'},1800);
  });
 }
}
