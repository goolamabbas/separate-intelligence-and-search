;(()=>{
function update(){
 let id=location.hash.slice(1), el=document.getElementById(id);
 if(!document.querySelector('#resume')){
 const context={snapshot:'snapshot','try-snapshot':'snapshot',figures:'figures','ordinary-figures':'figures','financial-check':'figures',friday:'friday',evening:'friday',python:'python',pack:'pack',launch:'launch'};
 const c=document.querySelector('header .pill');
 if(c&&c.getAttribute('href').includes('?try=')){
 if(!c.dataset.base)c.dataset.base=c.getAttribute('href');
 const href=new URL(c.dataset.base,location.href);
 if(Object.hasOwn(context,id))href.searchParams.set('try',context[id]);
 c.href=href.href;
 }
 }
 if(!el)return;
 let opened=false;
 for(let e=el;e;e=e.parentElement)if(e.tagName==='DETAILS'&&!e.open){e.open=true;opened=true}
 if(opened||id.startsWith('try-')||id==='features')requestAnimationFrame(()=>el.scrollIntoView());
}
window.addEventListener('hashchange',update);window.addEventListener('load',update);
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash)setTimeout(update,0)})
})();
