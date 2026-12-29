const viewer=document.querySelector('dialog')
document.querySelectorAll('figure button').forEach(button=>button.onclick=()=>{
 const image=button.querySelector('img')
 Object.assign(viewer.querySelector('img'),{src:image.src,alt:image.alt})
 viewer.showModal()
})
viewer.onclick=()=>viewer.close()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 target.querySelector('.thumb')?.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:850,easing:'cubic-bezier(.16,1,.3,1)'})
 target.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:500,easing:'ease-out'})
 reveal.unobserve(target)
 }))
 document.querySelectorAll('.row,figure button,iframe').forEach(el=>reveal.observe(el))
}
