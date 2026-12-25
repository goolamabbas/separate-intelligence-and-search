;(()=>{
const entries={
exa:['Could I borrow a guitar with a library card?','Exa Agent found a library in Brooklyn that lends acoustic guitars for three weeks. Could I take one home the day I joined?','Exa also let me look up a Japanese company in Financial Datasets.','figures','See the six figures','Exa’s Starter credits renew monthly. I use prepaid Developer credits. Searches and page reads can cost money.','https://exa.ai/docs/admin/pricing'],
keenable:['My bag arrived 14 hours late. Would the insurer pay?','Keenable helped Codex find a travel insurance policy with a 12-hour threshold. I thought I’d qualify until I read the exclusions. The same delay on my way home wouldn’t count.','I also tried changing just the day I booked a flight.','past','Would it have saved me $35?','I’d use a signed-in account for its monthly allowance. After that, searches and page reads can draw on your prepaid balance. Keyless access has lower limits.','https://docs.keenable.ai/pricing'],
parallel:['Where would I put my two spare lenses?','I wanted to see inside the exact backpack I was thinking of buying. Codex chose Parallel Image Search and opened two photos. In one, I could see the camera sitting between the lenses.','I also checked what two people would pay to fly to Taipei and back in a day.','fares','Compare the fares','I recommend signing in. Signed-in calls can cost money after your allowance. The $5 monthly Build credit requires a card. The backpack search itself used free, limited access without a key.','https://parallel.ai/pricing'],
octen:['How do you explain a drop in sales to investors?','I wanted to see how another company had done it. Octen helped Codex find slide 8 of a Huntsman presentation. I could then look at slides 9 and 10 to see why the company went from sales to earnings and cash flow.','I tried the same idea with a website that teaches children about gravity.','physics','See how the lesson unfolds','You can use your Octen account and API key without subscribing to a Search Plan. Design Search is billed separately even if you have that plan. A broad search can include several billable queries.','https://docs.octen.ai/overview/pricing'],
perplexity:['Could I sell a postcard of The Great Wave?','I knew Hokusai’s print was in the public domain. Could I use the museum’s photograph of it? With Perplexity connected, Codex found the evidence I needed on the museum’s own site.','In Singapore I tried letting Perplexity work out my evening instead of just finding the show times.','friday','See who worked out the plan','You need a Perplexity API account. You can buy API credits without a subscription to the app. Pro and Max don’t cover these calls. Asking Perplexity to do research can cost more than finding sources.','https://docs.perplexity.ai/docs/getting-started/projects'],
x:['Had the creator of Ruby on Rails changed his mind about AI?','I remembered David Heinemeier Hansson saying he preferred to write his own code. Later I saw him talking about the time AI saved him. Inside Codex I could read his own posts and replies on X, in order.','I also followed two replies about Indian stock market data back to the questions people had asked.','launch','What did “Yes!!” mean?','You’ll need an X developer account and a registered app. Reading posts can use prepaid API credits. This setup requests read-only access.','https://docs.x.com/x-api/getting-started/pricing']
}
const routes={
 guitar:['exa','Find the lending rules yourself','exa.html#try-guitar'],
 agent:['exa','Let Exa investigate the libraries','exa.html#guitar'],
 figures:['exa','The Financial Datasets lookup','exa.html#figures'],
 snapshot:['exa','Compare the two Copilot plans pages','exa.html#try-snapshot'],
 bags:['keenable','Check the baggage exclusions','keenable.html#try-bags'],
 pictures:['parallel','Look inside the backpack','parallel.html#try-pictures'],
 podcast:['parallel','Find the podcast transcript','index.html#podcast'],
 slides:['octen','Read the three slides','octen.html#try-slides'],
 hokusai:['perplexity','Check the museum’s image terms','perplexity.html#try-hokusai'],
 friday:['perplexity','Plan the evening in Singapore','perplexity.html#friday'],
 pack:['perplexity','Pack for the museums','perplexity.html#pack'],
 python:['perplexity','Read an earlier Python downloads page','perplexity.html#python'],
 dhh:['x','Follow David’s replies','x.html#try-dhh'],
 launch:['x','Read Virat’s replies','x.html#launch']
}
const requested=new URLSearchParams(location.search).get('try')
let key='',task='',back='',requestText=""
function render(){
 const [name,url0,info,consent]=providers.find(v=>v[0].toLowerCase()===key)
 const [title,example,more,id,label,cost,price]=entries[key],route=routes[task]
 let goal='',expect='',url=url0,warning='',lead=''
 if(key==='exa'){
 url+='?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa,agent_tools&login'
 const tools='web_search_exa, web_fetch_exa, web_search_advanced_exa, agent_run and agent_run_status'
 goal='Connect all five Exa tools. Agent runs cost money and partner lookups may cost extra. Require separate approval for the operation and spend before each Agent run or partner lookup. A prompt cannot enforce a spending cap.'
 expect='Verify all five tools: '+tools+'.'
 lead='I recommend connecting all five Exa tools. I can search, read pages, use advanced search and, when I choose, start and check an investigation with Agent.'
 if(task==='snapshot'){expect+=' Check for Snapshot on web_search_advanced_exa. Flag any unknown plan eligibility.';lead+=' For Snapshot you’ll use advanced search and need a qualifying plan.'}
 if(task==='guitar')expect+=' Check web_search_exa for finding the library policies and web_fetch_exa for reading them.'
 if(task==='agent')expect+=' Check that agent_run and agent_run_status are available for the library investigation.'
 if(task==='figures')expect+=' Check whether agent_run exposes Exa Connect and Financial Datasets. Report unverified partner access separately.'
 warning='Agent runs cost money. Exa Connect can add fees for partner lookups. Approve each operation and its cost separately. A prompt can’t enforce a spending limit.'
 }else if(key==='x'){
 lead='I’d connect X for reading only. Use a separate registered developer app for each client so a new sign-in doesn’t interrupt another connection.'
 goal='Use only read-only access with a registered X developer app dedicated to this client. Verify existing sign-ins first. Stop if broader permissions are required or posting or other write tools are present. Do not post, reply, like, follow or change any X content.'
 expect='Check for post search and lookup, including access to older posts and the ability to follow replies. Stop if posting or any other write tools appear.'
 }else if(key==='perplexity'){
 lead=task==='python'?'You already know the page address. Check that your assistant can ask for a copy saved by a particular date.':'I’d start with Search for finding sources and Context for reading a page. Ask, Reason and Research let Perplexity work out an answer too.'
 goal='Check for perplexity_search and perplexity_context'+(task==='python'?' with snapshot_as_of.':' and report whether perplexity_ask, perplexity_reason and perplexity_research are available.')+' Let me select the API organisation. Ask before delegating an answer or research.'
 expect='Look for perplexity_search and perplexity_context.'+(task==='python'?' Check for snapshot_as_of, which applies to a known URL.':' For a separate answer, look for perplexity_ask, perplexity_reason and perplexity_research.')
 }else if(key==='parallel'){
 lead=task==='podcast'?'I used ordinary search and page reading for the transcript. You don’t need to pay for a research agent to repeat that search.':'I’d check two things for the backpack. Can my assistant find the photos with Parallel and can it open them to see what’s inside?'
 goal='Check for web_search and web_fetch.'+(task==='podcast'?'':' Check for image_search and whether my assistant has a way to view the photos.')+' Do not start paid research.'
 expect=task==='podcast'?'Look for web_search and web_fetch.':'Look for web_search, web_fetch and image_search. Seeing an image link is different from inspecting the photo.'
 }else if(key==='octen'){
 lead='I’d include Design Search so my assistant can find a slide, and the tool for reading the rest of the presentation.'
 goal='Use the search tool group. Check for design_search and extract. Do not add monitoring or agent tools.'
 expect='Look for design_search and extract for the slides. Check for broad_search if you want to explore a wider topic.'
 }else{
 lead='I’d ask my assistant to find the policy, open it and show me the wording of the exclusion.'
 goal='Use my account for search_web_pages and fetch_page_content. Do not set up monitoring.'
 expect='Look for search_web_pages and fetch_page_content.'
 }
 $('setupHint').setAttribute('aria-live','polite');$('setupHint').textContent=lead
 $('access').textContent=warning
 $('access').hidden=!warning
 $('cost').innerHTML=cost+' <a href="'+price+'">Pricing ↗</a>'
 requestText='Help me connect '+name+' to this app through MCP. Check support and existing connections first. Read the current official app instructions and '+documentation[name]+'. If you cannot configure this app, walk me through it.\n\nServer: '+url+'\n'+goal+'\n\nExplain the scope and charges. Ask before making changes or spending money. Respect existing restrictions and get explicit approval before widening access. Back up affected settings privately. Preserve other connections. Let me sign in personally. Never ask for keys in chat or expose secrets.\n\nCheck the tools actually available in a fresh session of this app without spending money, searching, starting jobs or calling provider tools. '+expect+' If you cannot verify a tool, say so. Report any remaining gaps.'
 $('shortText').value=''
 $('fallback').hidden=true
 $('status').textContent=''
 $('technical').innerHTML=info
 $('address').innerHTML=copy(url,'Copy server address',true)
 $('refs').innerHTML=link(documentation[name],name+' MCP instructions ↗')
 $('cli').hidden=key==='x';$('xroute').hidden=key!=='x'
 $('expect').textContent=expect
 command()
}
function command(){
 const [c,scope,sign,docs]=apps[$('app').selectedIndex],url=$('address').querySelector('p').textContent
 $('setup').innerHTML=key==='x'?'':'<p>'+scope+'</p>'+copy(c.replace('NAME',key)+"'"+url+"'","Copy command",true)+link(docs,'App instructions ↗')
 $('auth').innerHTML=key==='x'?'':sign.replace('NAME',key)+' '+providers.find(v=>v[0].toLowerCase()===key)[3]
}

function choose(){
 const raw=location.hash.slice(1)
 const current=raw.replace(/^source-/,'').replace(/^connect\/([0-5])$/,(_,i)=>providers[+i][0].toLowerCase())
 let next=Object.hasOwn(entries,current)?current:(raw?key||'exa':'exa')
 if(key===next)return
 key=next
 task=Object.hasOwn(routes,requested)&&routes[requested][0]===key?requested:''
 const r=routes[task],name=providers.find(v=>v[0].toLowerCase()===key)[0]
 const [title,example,more,id,label]=entries[key]
 for(let a of all('#providerTabs a')){if(a.id===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 back=r?'<a class="return" href="'+r[2]+'">← Back to your question · '+r[1]+'</a>':''
 $('story').innerHTML=back+'<div class="introCase"><small>What I tried with '+name+'</small><h2>'+title+'</h2><p>'+example+'</p><a class="explore" href="'+key+'.html">Explore my '+name+' examples →</a><p class="also">'+more+' <a href="'+key+'.html#'+id+'">'+label+' →</a></p></div>'
 $('setupLabel').textContent='Connect '+name
 for(let d of all('#choose details'))d.open=false
 $('again').innerHTML=back||link(key+'.html','Choose a question to try with '+name+' →')
 render()
 if(raw&&Object.hasOwn(entries,current))requestAnimationFrame(()=>$('providerTabs').scrollIntoView({block:'start'}))
}
$('sendCopy').onclick=async()=>{
 const payload=requestText
 $('fallback').hidden=true
 try{await navigator.clipboard.writeText(payload);if(payload===requestText)$('status').textContent='Copied ✓'}
 catch{if(payload!==requestText)return;$('status').textContent='Automatic copy failed.';$('fallback').hidden=false;$('shortText').value=payload;$('shortText').focus();$('shortText').select()}
}
$('app').onchange=command
for(let a of all('#providerTabs a'))a.addEventListener('click',()=>{if(a.hash===location.hash)$('providerTabs').scrollIntoView()})
window.addEventListener('hashchange',choose)
choose()
window.addEventListener('load',()=>{if(Object.hasOwn(entries,location.hash.slice(1)))$('providerTabs').scrollIntoView()})
})();
