(() => {
// The site works without JavaScript; these controls enhance navigation and images.
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const target=button.dataset.filter;
  filters.forEach(b => {b.classList.toggle('active', b===button); b.setAttribute('aria-pressed', String(b===button));});
  let visible=0;
  document.querySelectorAll('[data-category]').forEach(card => {card.hidden = target !== 'all' && !card.dataset.category.split(' ').includes(target); if (!card.hidden) visible++;});
  const announce=document.getElementById('filter-result'); if(announce) announce.textContent=`${visible} projects shown`;
}));
const buttons=document.querySelectorAll('.img-button');
if(buttons.length){
 const overlay=document.createElement('div');overlay.className='lightbox';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label','Expanded engineering figure');overlay.setAttribute('aria-modal','true');
 const img=document.createElement('img');const close=document.createElement('button');close.textContent='Close ×';overlay.append(img,close);document.body.append(overlay);
 let previous;
 function dismiss(){overlay.hidden=true;document.body.style.overflow='';if(previous)previous.focus();}
 buttons.forEach(b=>b.addEventListener('click',()=>{previous=b;const source=b.querySelector('img');img.src=source.src;img.alt=source.alt;overlay.hidden=false;document.body.style.overflow='hidden';close.focus();}));
 close.addEventListener('click',dismiss);overlay.addEventListener('click',e=>{if(e.target===overlay)dismiss()});document.addEventListener('keydown',e=>{if(!overlay.hidden&&e.key==='Escape')dismiss();if(!overlay.hidden&&e.key==='Tab'){e.preventDefault();close.focus();}});
}

})();
