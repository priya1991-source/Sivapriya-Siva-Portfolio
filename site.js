const root=document.querySelector('main')
const names=['Uniscrap','FedEx Yard','FedEx LPN']
const lines=['A second life for campus essentials.','When the dock is full, where does the trailer go?','One serial number, one traceable item.']
const stories=[
[
['Would students trust a stranger with a sale?','In 38 interviews, 72% of students said they used Facebook Marketplace or WhatsApp groups. Yet 64% reported a negative experience and just 24% found it easy to locate relevant items. For someone arriving on campus without a local network, finding a desk and feeling safe collecting it were part of the same problem.'],
['A smaller market was worth testing','I led two junior designers and ran co-design workshops with the team. A campus boundary meant fewer listings, but 87% wanted a student-only space and 72% preferred a campus radius filter. We prioritised nearby discovery, private messages and approved meeting points for the UNSW pilot.'],
['What the badge meant','Students only needed to verify their university email address. In our research, 79% of students valued verified seller badges, so I placed the badge beside the seller’s name. Buyers could see at a glance that the seller had access to a university inbox. Ratings showed how previous exchanges went.'],
['From a photo to a handover','Sellers could add up to six photos, a price and a short description, with suggested tags to speed up categorisation. Buyers could narrow the feed to 2–5 km, save an item and arrange pickup in chat without sharing a number. I also mapped refunds and disputes so both sides could follow an exchange after pickup.'],
['What changed in testing','Across three usability tests, students completed core tasks such as listing an item and browsing categories 40% faster after the revisions. Everyone in the final round finished without help. Several students said they would return monthly. Actual repeat use was still an open question.'],
['What I’d measure after launch','The team produced 100+ high-fidelity screens using 40+ shared components in 12 weeks. To check whether the campus boundary left enough choice, I’d track listings that reach a completed exchange within 14 days, alongside verification drop-off and reports per 100 exchanges.']
],
[
['An appointment could still lead to a queue','At the GTAA warehouse serving Canadian airport stores, each truck had a scheduled arrival. A dispatcher still had to decide where to send a driver if the preferred door was occupied. The schedule alone couldn’t answer that question.'],
['Building the map from the ground up','I had limited access to competing warehouse software and no existing FedEx yard map or component library to build from. I compared satellite views with warehouse layouts and live operational data. I also studied how games show moving objects in crowded spaces, then drew 2D vehicle types and colour-coded their status.'],
['The exception shaped the flow','At check-in, an available door takes the assigned trailer. If the doors are full, the dispatcher routes it to a waiting slot. I brought trailer details into a pop-up on the map so a dispatcher could inspect a delay without leaving the yard view. Colour alerts flagged waits of 45–60 minutes and longer.'],
['Two ways to confirm a move','On the desktop, I proposed dragging a trailer from a waiting slot to a dock. The team approved the interaction, which created and executed the move task. On the radio-frequency handheld, the operator scans the starting slot, reviews the suggested destination and confirms the trailer. The physical checks still matter on the floor.'],
['Five fewer clicks per trailer','The move shortcut removed five manual clicks per transfer. At 100 moves that would save 500 clicks. The project summary reports a 15% productivity increase and 30% customer growth. Rollout notes cite 25–30% productivity gains across major customers. The reporting periods and baselines weren’t specified, so I use the click count to describe the interaction itself.'],
['How I’d check the next release','I’d compare median time from check-in to correct assignment, the share of trailers waiting over 45 minutes and incorrect moves per 100 transfers. Faster dispatch only helps if drivers reach the right door.']
],
[
['A complete pallet could hide a missing record','An advance shipment notice (ASN) lists expected goods. Each handling unit has a licence plate number (LPN). Operators could receive a pallet in the warehouse system, yet they kept item serials separately. Finding a single device later could mean working through multiple pallets by hand.'],
['Where to capture the serial','I reviewed the receiving process with stakeholders and mapped the point where the operator has both labels in hand. Recording the serial then adds work at the dock, but it preserves the link between shipment, handling unit and item. That link is critical for electronics and regulated goods.'],
['Why a longer page failed','A single shipment can contain many LPNs. Expanding every item would make staff scroll through unrelated records. Competitive analysis informed a card layout. I introduced filters and collapsed each result to a summary, with item details available on demand.'],
['One record, two levels of detail','Inside an LPN, the operator assigns a major serial to the case and adds minor serials for individual items. The adjacent list shows what has been added before Save. Submit commits the item details and serials to that LPN. Lot numbers support batch tracing and the audit log follows subsequent movements.'],
['Finding the item again','I took the prototype through usability testing and peer review, then supported implementation. From ASN management, staff can edit a receipt, search by LPN, lot or serial and expand the matching card. Keeping the actions in one place reduced scrolling and made the same fields available for later corrections.'],
['What the 25% means','The project reported a 25% efficiency improvement for the single-page workflow and revised action panel. To separate lookup gains from the cost of extra entry, I’d time receiving and retrieval independently and audit the proportion of serials linked to the correct pallet.']
]]
const facts=[['38 interviews','3 usability tests','40% faster tasks','12 weeks to MVP'],['5 clicks saved per move','45 min alert threshold','15% productivity gain'],['25% efficiency gain','2 serial levels','3 search keys']]
const focus=[
['A safe place to meet','Once students agree on a price, the next decision is where to meet. A SafeSpot gives them a specific campus location while keeping contact details private.','<div class="chat"><b>←　Maya　✓</b><div>Is the lamp still available?</div><div>Yes! Meet at the library?</div><div>See you at 3.</div><strong>⌖　Library SafeSpot</strong></div>'],
['The wait is visible','A trailer marker opens the appointment, elapsed wait and destination together. Dispatchers can act on the longest delay while keeping the other doors in sight.','<div class="topline">Trailer T46 <span>×</span></div><div class="entry">Waiting · WS010 <strong>48 min</strong></div><div class="entry">Appointment <b>08:27</b></div><div class="scan">Move to door D0010　→</div>'],
['One scan still missing','Three recorded serials against four expected units leaves a gap. Keeping that count beside the list lets the operator check the physical case before saving.','<div class="topline">Add minor serials <span>3 / 4</span></div><div class="entry">Major serial <b>CS–204</b></div><div class="codes">SN–511　 SN–512　 SN–513</div><div class="scan">＋　Add serial</div>']]
const screens=[
`<div class="device"><div class="island"></div><div class="apphead">Uniscrap <span>⌕　♡</span></div><div class="filters">UNSW　·　Newly listed　·　2 km</div><div class="person">Maya　 ✓ Email verified</div><div class="lamp"></div><div class="apphead">Desk lamp <b>$15</b></div><div>Campus library · 600 m</div><div class="cta">Message Maya</div></div>`,
`<div class="window"><div class="topline">Yard overview <span>09:15</span></div><div class="map"><div>North loading area</div><div class="bays">${['T14','T22','Free','T31','T09','Free'].map((t,i)=>'<div>0'+(i+1)+'<i class="'+(t==='Free'?'free':'truck')+'"></i>'+t+'</div>').join('')}</div></div><div class="apphead">T46 · Waiting <span>Door 03 available</span></div></div>`,
`<div class="window"><div class="topline">ASN 2481 / LPNs <span>7 units</span></div><div class="codes">⌕　 Search LPN, lot or serial</div><div class="entry">LPN 18 <span>3 of 3　✓</span></div><div class="entry">LPN 19 <strong>3 of 4</strong></div><div class="codes">SN–511　 SN–512　 SN–513</div><div class="scan">▥　 Scan remaining serial</div></div>`]
const snaps=['University email verified','Door 03 available','1 serial pending']
const taglines=['Library SafeSpot · 600 m','North yard · 09:15','Shipment 2481 · LPN 19']
function scene(n){return `<div class="stage s${n}"><div class="photo"></div>${screens[n]}<div class="float"><span>${snaps[n]}</span>${taglines[n]}</div></div>`}
const link=n=>'#case-'+(n+1)
function home(){
return `<section class="hero"><div><small>Product manager & designer　 /　 Sydney</small><h1>Sivapriya<br><strong>Siva.</strong></h1><p>I love finding creative ways to solve complex product problems. I’ve brought that curiosity to e-commerce, logistics, student marketplaces and AI recruiting.</p><a class="btn" href="#work">Explore my work　↓</a></div><div class="fan">${names.map((t,i)=>`<a class="print s${i}" href="${link(i)}"><div class="photo"></div><div>0${i+1}　${t} ↗</div></a>`).join('')}</div></section>
<section id="work"><div class="heading"><h2>A few of my favourites</h2><small>01 — 03</small></div>${projects.map((p,i)=>`<a class="project" href="${link(i)}">${scene(i)}<div><small>0${i+1}　 /　 ${p[1]}</small><h2>${lines[i]}</h2><b>${names[i]}</b><p>${p[3]}</p><span class="under">Read case study　↗</span></div></a>`).join('')}</section>
<section id="about"><small>About me</small><h2>My first design lessons came from operations.</h2><p>At <b>Amazon</b>, I worked in imaging operations, checking colour accuracy and retouching product photos. I also worked on dashboards that helped teams track volumes and deadlines. That’s where I first saw how much the design of an internal tool could shape someone’s working day.</p>
<p>At <b>FedEx</b>, I took that curiosity onto the warehouse floor. I interviewed staff, watched how they handled incoming goods and tested designs on handheld scanners and desktop screens. I kept asking myself, “What does the operator need to know while the pallet is still in front of them?”</p>
<p>At <b>Uniscrap</b>, I led product design and managed the scope of a student marketplace. I mentored two junior designers and used student interviews to decide which features belonged in the first release. At <b>JobGen.AI</b>, I worked directly with the founders on an AI recruiting product, taking the redesign from discovery through delivery.</p>
<p>I founded <b>Priya Digi Labs</b> to build products around problems I’ve experienced myself. <b>FitFriend</b> helps beginners plan and log workouts around their available time and equipment. <b>Attendance Tracker</b> grew out of the time I spent copying handwritten shifts into spreadsheets. Now a manager can photograph a timesheet, review the entries and calculate hours.</p></section>`}
function detail(i){
const p=projects[i],next=(i+1)%3,f=focus[i]
return `<article class="s${i}"><div class="intro"><a href="#work">← Back to my favourites</a><h1>${names[i]}</h1><h3>${lines[i]}</h3><p>${p[2]}　 /　 ${p[1]}</p></div>
${scene(i)}<div class="caption">Reconstructed interface · Sample data · AI-generated photography</div>
<div class="facts">${facts[i].map(v=>'<div><b>'+v.split(' ')[0]+'</b>'+v.slice(v.indexOf(' '))+'</div>').join('')}</div>
${stories[i].map(([title,body],j)=>`<section class="chapter"><div><small>0${j+1}　 /　 ${['Context','Discovery','Iteration','Workflow','Results','Measurement'][j]}</small><h3>${title}</h3></div><p>${body}</p></section>
${j===2?`<section class="feature"><div><small>Component close-up · Example</small><h2>${f[0]}</h2><p>${f[1]}</p></div><div class="zoom">${f[2]}</div></section>`:''}`).join('')}
<a class="under" href="https://www.behance.net/gallery/${p[4]}">Original case study on Behance ↗</a>
<a class="next" href="${link(next)}"><small>Next project</small><h2>${names[next]} ↗</h2></a></article>`
}
let active
function render(){
const hash=location.hash.slice(1),i=['case-1','case-2','case-3'].indexOf(hash)

if(active!==i){active=i;root.innerHTML=i<0?home():detail(i);document.title=(names[i]||'Product management & design')+' — Sivapriya Siva'
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('enter');obs.unobserve(e.target)}}))
root.querySelectorAll('.chapter,.feature,.project,.decision').forEach(e=>obs.observe(e))}
const target=document.getElementById(hash);if(target)target.scrollIntoView();else scrollTo(0,0)}
onhashchange=render;render()
