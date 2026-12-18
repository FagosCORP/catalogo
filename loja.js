(()=>{
 const tel=window.whatsappLoja;
 if(!/^\d{10,15}$/.test(tel))return;
 const a=document.createElement('a');
 a.className='lojaZap';a.target='_blank';a.rel='noopener noreferrer';
 a.textContent='Falar no WhatsApp';
 document.body.append(a);
 function atualizar(){
 const h=document.querySelector('#sheet h2, .sheet h2, [role="dialog"] h2');
 const produto=h&&h.getClientRects().length?h.innerText:'';
 const modelo=produto?document.querySelector('#sheet .model')?.innerText:'';
 const nome=[produto||document.title.split('·')[0],modelo].filter(Boolean).join(' — ');
 a.href='https://wa.me/'+tel+'?text='+encodeURIComponent('Olá! Gostaria de saber mais sobre '+nome.trim()+'.'+(location.protocol.startsWith('http')?' '+location.href:''));
 }
 atualizar();a.addEventListener('click',atualizar);
 a.addEventListener('pointerdown',atualizar);
 if(!document.querySelector('#bk')&&!location.pathname.endsWith('/index.html')&&location.pathname.endsWith('.html')){
 let b=document.createElement('a');b.className='lojaZap homeLoja';b.href='index.html';b.textContent='‹ Catálogos';document.body.append(b)
 }
})();
