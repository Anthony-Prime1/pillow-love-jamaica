const $=s=>document.querySelector(s)
const names=['Blue Rose','Tropical Bloom','Ocean Peony','Pineapple Kiss','Little Teddy','Teddy Duo','Midnight Daisy','Retro Cocoa','Blue Blossom','Island Hibiscus','Sunset Lily','Vintage Garden']
const prints=['Blue roses and delicate golden flowers on powder blue','Pink hibiscus and tropical leaves with pink ruffles','Pink peonies on teal with a pink lace trim','Orange pineapple and palm leaves on mint green with pink trim','Brown teddy in a red jacket with white ruffles','Two brown teddy bears in festive scarves','White daisies on navy with orange ruffles','Cream flowers on a brown geometric print with orange ruffles','Tiny white blossoms on dusty blue','Pink hibiscus on mint green with white lace','Orange lily and green foliage with pink ruffles','Cream and burgundy flowers on deep green']
const phone='18763251091'
const shape=id=>id<4?'Heart':'Square'
const link=msg=>'https://wa.me/'+phone+'?text='+encodeURIComponent(msg)
document.querySelectorAll('.chat').forEach(a=>a.href=link("Hi Pillow Love! I'd like to ask about your pillows."))
const icons=()=>document.querySelectorAll('[data-i]').forEach(i=>i.style.setProperty('--icon','url(icons/'+i.dataset.i+'.svg)'))
const video=$('video'),play=$('#play')
function playback(){
 $('.hero').classList.toggle('paused',video.paused)
 play.setAttribute('aria-label',video.paused?'Play video':'Pause video')
 $('#play i').dataset.i=video.paused?'play':'pause'
 icons()
}
video.onplay=video.onpause=playback
play.onclick=()=>video.paused?video.play():video.pause()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(playback)
for(const [x,y,size] of [[84,17,23],[95,33,32],[55,22,31],[91,64,19],[50,70,22],[77,90,21],[63,9,18]]){
 $('.lights').innerHTML+=`<span style="left:${x}%;top:${y}%;font-size:${size}px;animation-delay:-${x%5}s">✦</span>`
}
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
const grid=$('#grid'),input=$('input'),dialog=$('dialog'),photo=$('.photo'),tabs=[...document.querySelectorAll('.tabs button')]
let filter=0,id,count
const favorites=new Set(JSON.parse(localStorage.getItem('favorites')||'[]'))
function render(reveal=true){
 tabs.forEach((b,i)=>{b.classList.toggle('active',filter===i);b.setAttribute('aria-pressed',filter===i)})
 $('small').textContent=favorites.size||''
 $('.row h2').textContent=filter===3?'Saved Pillows':'Shop Pillows'
 const list=names.map((_,i)=>i).filter(i=>
 (filter===0||filter===1&&i<4||filter===2&&i>=4||filter===3&&favorites.has(i))&&
 input.value.trim().toLowerCase().split(/\s+/).every(word=>(names[i]+' '+shape(i)+' '+prints[i]+' pillow').toLowerCase().includes(word)))
 grid.innerHTML=list.map(i=>`<article data-id="${i}">
 <button class="picture" aria-label="View ${names[i]}"><img src="pillow${i}.webp" alt="${prints[i]}"><span class="sale">25% OFF</span></button>
 <button class="fav ${favorites.has(i)?'on':''}" aria-label="Save ${names[i]}" aria-pressed="${favorites.has(i)}"><i data-i="heart"></i></button>
 <button class="title">${names[i]}</button>
 <div class="price"><strong>J$3,000</strong><del>J$4,000</del></div>
 <button class="quick"><svg><use href="#wa"/></svg>Order on WhatsApp</button>
 </article>`).join('')||`<div class="empty">${filter===3?'Tap a heart to save a pillow here.':'No designs found. Try a different search or shape.'}</div>`
 icons()
 if(reveal) revealProducts()
}
function select(i){
 filter=i;input.value='';$('#find').hidden=true;render()
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
$('#saved').onclick=()=>{select(3);$('#shop').scrollIntoView()}
$('#search').onclick=()=>{select(0);$('#find').hidden=false;input.focus({preventScroll:true});$('#shop').scrollIntoView()}
input.oninput=render
$('#find button').onclick=()=>select(filter)
document.querySelectorAll('a[href="#shop"]').forEach(a=>a.onclick=()=>select(0))
function quantity(n){
 count=n;$('output').textContent=count
 $('.quantity button').disabled=n===1
 updateOrder()
}
grid.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 id=Number(button.closest('article').dataset.id)
 if(button.matches('.fav')){
  if(favorites.has(id))favorites.delete(id);else favorites.add(id)
  localStorage.setItem('favorites',JSON.stringify([...favorites]));render(false);celebrate(id);return
 }
 $('#notes').value=''
 count=1
 changeDesign(id)
 dialog.showModal();dialog.scrollTop=0
}
function changeDesign(i){
 id=i
 $('select').value=id
 $('#name').textContent=names[id]
 $('.details p').textContent=shape(id)+' pillow • '+prints[id]
 $('.photo img').src='pillow'+id+'.webp'
 $('.photo img').alt=prints[id]
 photo.classList.remove('zoom')
 showCard()
 quantity(count||1)
}
$('.quantity button').onclick=()=>quantity(count-1)
$('.quantity button:last-child').onclick=()=>quantity(count+1)
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
photo.onclick=()=>photo.classList.toggle('zoom')
photo.onpointermove=e=>{
 const r=photo.getBoundingClientRect()
 $('.photo img').style.transformOrigin=(e.clientX-r.left)/r.width*100+'% '+(e.clientY-r.top)/r.height*100+'%'
}
const card=$('canvas'), ctx=card.getContext('2d'), pillow=$('.photo img')
const customer=$('#customer'),notes=$('#notes'),save=$('#save'),share=$('#share')
const money=n=>'J$'+n.toLocaleString('en-US')
const instructions='WhatsApp opens with your order text. To include the photo, save it first and attach it in the chat.'
let file,revision=0,objectUrl

names.forEach((name,i)=>$('select').add(new Option(name+' · '+shape(i),i)))
$('select').onchange=e=>changeDesign(Number(e.target.value))
function showCard(){
 card.hidden=false
 photo.hidden=true
 $('#toggle').textContent='Zoom in on pillow'
}
$('#toggle').onclick=()=>{
 if(card.hidden)return showCard()
 card.hidden=true
 photo.hidden=false
 photo.classList.add('zoom')
 pillow.style.transformOrigin='50% 50%'
 $('#toggle').textContent='Back to order photo'
}
customer.oninput=notes.oninput=()=>{showCard();updateOrder()}
function drawOrder(total,buyer,note){
 const ink='#431923',wine='#971936'
 function line(text,y,font,color=ink){
  ctx.fillStyle=color
  ctx.font=font
  ctx.fillText(text,400,y,700)
 }
 function wrap(text,y,size,limit){
  ctx.font='500 '+size+'px DM, sans-serif'
  let row=''
  for(const word of text.split(/\s+/)){
   const next=(row+' '+word).trim()
   if(row && ctx.measureText(next).width>700 && --limit>0){
    line(row,y,ctx.font);y+=size+7;row=word
   }else row=next
  }
  line(row,y,ctx.font)
 }
 ctx.textAlign='center'
 ctx.fillStyle='#fffdfa';ctx.fillRect(0,0,800,960)
 ctx.fillStyle=wine;ctx.fillRect(0,0,800,78)
 line('Pillow Love   ·   Jamaica',52,'500 34px F, serif','white')
 ctx.drawImage(pillow,200,90,400,400)
 line(names[id],535,'500 54px F, serif',wine)
 wrap(shape(id)+' pillow • '+prints[id],581,27,2)
 ctx.fillStyle='#fce8e4';ctx.fillRect(0,648,800,88)
 line(count+' × J$3,000     ·     Subtotal '+total,705,'bold 37px DM, sans-serif',wine)
 line(buyer?'For '+buyer:'Christmas order',784,'bold 29px DM, sans-serif')
 wrap(note,826,23,4)
}
async function updateOrder(){
 const current=++revision
 const buyer=customer.value.trim(),note=notes.value.trim(),total=money(count*3000)
 $('#subtotal').textContent=total
 const message=[buyer?'Hi Pillow Love! My name is '+buyer+'.':'Hi Pillow Love!',
  'I’d like to order '+count+' × '+names[id]+' ('+shape(id)+' pillow).',
  prints[id]+'.','Christmas price J$3,000 each. Subtotal '+total+'.',
  note && 'My notes: '+note,'Can you confirm availability and delivery options?'].filter(Boolean).join('\n')
 $('#buy').href=link(message)
 file=null;share.hidden=true;save.removeAttribute('href')
 $('#hint').textContent=instructions
 try{
  await Promise.all([pillow.decode(),document.fonts.ready])
  if(current!==revision)return
  drawOrder(total,buyer,note)
  const blob=await new Promise(resolve=>card.toBlob(resolve,'image/jpeg',.94))
  if(current!==revision)return
  if(!blob)throw Error()
  file=new File([blob],names[id].replaceAll(' ','-')+'-order.jpg',{type:'image/jpeg'})
  if(objectUrl)URL.revokeObjectURL(objectUrl)
  objectUrl=URL.createObjectURL(file)
  save.href=objectUrl;save.download=file.name
  if(navigator.share && navigator.canShare?.({files:[file]})){
   share.hidden=false
   $('#hint').textContent='Share photo via WhatsApp to +1 876 325 1091 or to yourself. Open WhatsApp sends you to our chat with text only.'
  }
 }catch{
  if(current!==revision)return
  $('#hint').textContent='The photo could not be prepared. Your WhatsApp text is ready.'
  card.hidden=true;photo.hidden=false;$('#toggle').textContent='Back to order photo'
 }
}
share.onclick=async()=>{
 if(!file)return
 try{await navigator.share({files:[file]})}
 catch(error){if(error.name!=='AbortError')$('#hint').textContent=instructions}
}

const motion=matchMedia('(prefers-reduced-motion: reduce)')
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  observer.unobserve(entry.target)
  if(!motion.matches)entry.target.animate([
   {opacity:0,transform:'translateY(24px) scale(.96)'},
   {opacity:1,transform:'none'}
  ],{duration:510,delay:entry.target.dataset.id%4*60,fill:'backwards',easing:'cubic-bezier(.2,.7,.25,1)'})
 }
})
function revealProducts(){
 observer.disconnect()
 grid.querySelectorAll('article').forEach(el=>observer.observe(el))
}
function celebrate(i){
 if(motion.matches||!favorites.has(i))return
 const heart=grid.querySelector('[data-id="'+i+'"] .fav')
 heart?.animate([{transform:'scale(.7)'},{transform:'scale(1.35) rotate(-14deg)'},{transform:'none'}],450)
}
grid.onpointermove=e=>{
 const tile=e.target.closest('.picture')
 if(!tile||motion.matches||e.pointerType!=='mouse')return
 const r=tile.getBoundingClientRect()
 tile.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*16+'deg')
 tile.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*16+'deg')
}
for(let i=0;i<34;i++){
 const dot=document.createElement('b')
 dot.style.cssText='left:'+Math.random()*99+'%;width:'+(2+Math.random()*5)+'px;animation-duration:'+(6+Math.random()*7)+'s;animation-delay:-'+Math.random()*13+'s'
 $('.lights').append(dot)
}
playback()
render()
