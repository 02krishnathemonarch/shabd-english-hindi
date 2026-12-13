const searchForm=document.querySelector('#hero-search');
searchForm.addEventListener('submit',event=>{event.preventDefault();const word=document.querySelector('#hero-input').value.trim();if(word)location.href=`learn.html?word=${encodeURIComponent(word)}`});
document.querySelectorAll('[data-word]').forEach(button=>button.addEventListener('click',()=>{location.href=`learn.html?word=${encodeURIComponent(button.dataset.word)}`}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.site-nav').classList.toggle('open'));
document.querySelectorAll('.site-nav a').forEach(link=>link.addEventListener('click',()=>document.querySelector('.site-nav').classList.remove('open')));
