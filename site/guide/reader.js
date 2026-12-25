const $ = (id) => document.getElementById(id),
  all = (q) => Array.from(document.querySelectorAll(q)),
  esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"),
  link = (u, n) => '<a href="' + u + '">' + n + "</a>",
  copy = (s, n = "Copy prompt", code = false) =>
    '<div class="copyblock"><p class="' +
    (code ? "mono" : "") +
    '">' +
    esc(s) +
    '</p><button type="button" class="copier">' +
    n +
    '</button><span role="status"></span></div>';
document.addEventListener("click", async (e) => {
  let b = e.target.closest(".copier");
  if (!b) return;
  let p = b.previousElementSibling;
  try {
    await navigator.clipboard.writeText(p.textContent);
    b.nextElementSibling.textContent = "Copied ✓";
  } catch {
    let r = document.createRange();
    r.selectNodeContents(p);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    b.nextElementSibling.textContent = "Selected. Use Copy.";
  }
});
function tabs(name, fn) {
  let a = all('[data-switch="' + name + '"] button');
  a.forEach(
    (b, i) =>
      (b.onclick = () => {
        a.forEach((t) => t.setAttribute("aria-pressed", t === b));
        fn(i);
      }),
  );
  a[0].click();
}
for(const panel of all('.flip')){
 const buttons=[...panel.querySelectorAll('.row button')],answers=[...panel.querySelectorAll('.answer')]
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach((item,j)=>{item.setAttribute('aria-pressed',i===j);answers[j].hidden=i!==j})})
}
for(const form of all('.packing')){
 const result=form.querySelector('.answer')
 form.onsubmit=e=>{e.preventDefault()
 const data=new FormData(form), notes=[]
 if(data.get('size')==='0') notes.push('Swap A4 for A5. A4 is 17.6 mm too tall for MoMA’s 11-inch limit.')
 if(data.has('colour'))notes.push('Leave the coloured pencils. MoMA rules them out. I couldn’t confirm them at the other two.')
 if(!data.has('lead'))notes.push('Bring a graphite pencil for sketching.')
 if(data.has('bag'))notes.push('Leave the backpack. The Met allows a small one carried in front or by hand, but MoMA requires you to check it.')
 result.hidden=false
 result.innerHTML=notes.length?'<strong>Here’s what I’d change</strong>'+notes.map(s=>'<p>'+s+'</p>').join(''):'<strong>I’d take these.</strong>A5 and graphite fit the shared rules I found. Check the outer dimensions of the cover too.'
 }
 form.onchange=form.onreset=()=>result.hidden=true
}
for(const b of all('.bars button'))b.onclick=()=>{
 all('.bars button').forEach(t=>t.setAttribute('aria-pressed',b===t))
 const i=+b.dataset.count
 document.querySelector('.countout').textContent=i<3?'Five matches on '+(18+i)+' December. Across the three days, none of the 15 used the literal name GPT-Ada. Open an example below.':(i===3?'7 of 7,939':'5 of 7,937')+' matches came from OpenAI. These are post counts, including replies. I only sampled the other posts.'
}
if(document.querySelector('.rail') && !document.getElementById('providerTabs')){
 const intro=document.querySelector('article>small')
 if(intro)for(const s of all('article>section'))s.insertAdjacentHTML('afterbegin','<div class="way"><a href="#main">↑ '+intro.textContent.split(' ·')[0]+'</a><a href="index.html#discover">All discoveries</a></div>')
}

const show=document.querySelector('#slides .photo')
if(show){
 show.classList.add('single')
 show.querySelector('small').textContent='Open all three slides together ↗'
 const labels=['Slide 5, revenue bridge','Slide 6, lines of business','Slide 7, Broadcast']
 const move=i=>{show.querySelector('img').style.transform='translateX('+(-100*i/3)+'%)';show.querySelector('img').alt=labels[i]}
 move(0)
 document.querySelectorAll('#slides .photo + .flip button').forEach((b,i)=>b.addEventListener('click',()=>move(i)))
}

// The Perplexity examples replay saved answers. Keep earlier bookmarks usable.
if (document.querySelector('article.perplexity')) {
  function revealExample() {
    const id = location.hash.slice(1)
    const target = $(id === 'start' ? 'setup' : id)
    if (!target?.matches('details')) return
    target.open = true
    target.querySelector('summary').focus({preventScroll:true})
    target.scrollIntoView()
  }
  window.addEventListener('hashchange', revealExample)
  window.addEventListener('load', revealExample)
  for (const a of all('.perplexity a[href^="#"]')) {
    a.addEventListener('click', () => {
      if (location.hash === a.hash) revealExample()
    })
  }
  for (const choice of all('.perplexity .choice')) {
    const field = choice.closest('fieldset')
    function sync() {
      for (const panel of field.querySelectorAll('[data-for]')) {
        panel.hidden = !$(panel.dataset.for).checked
      }
    }
    field.addEventListener('change', sync)
    sync()
  }
}
