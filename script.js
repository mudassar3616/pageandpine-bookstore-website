const books=[
{title:'The River Between Hills',author:'A. Sample',genre:'Fiction',price:1450,icon:'📗'},
{title:'Empires of the Indus (Sample)',author:'B. Example',genre:'History',price:2200,icon:'🏛️'},
{title:'Stars for Beginners',author:'C. Demo',genre:'Science',price:1800,icon:'🔭'},
{title:'Milo the Little Fox',author:'D. Practice',genre:'Children',price:750,icon:'🦊'},
{title:'A Garden in Winter',author:'E. Sample',genre:'Fiction',price:1250,icon:'🌿'},
{title:'How Computers Think',author:'F. Example',genre:'Science',price:2600,icon:'💻'}];
const cart=new Map();const fmt=n=>'Rs '+n.toLocaleString('en-PK');
function render(){const q=document.getElementById('search').value.toLowerCase(),g=document.getElementById('genre').value,s=document.getElementById('sort').value;
let list=books.filter(b=>(g==='all'||b.genre===g)&&(b.title+' '+b.author).toLowerCase().includes(q));
if(s==='low')list.sort((a,b)=>a.price-b.price);else if(s==='high')list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>a.title.localeCompare(b.title));
document.getElementById('grid').innerHTML=list.map(b=>`<article class="card"><div class="cover">${b.icon}</div><h3>${b.title}</h3><p>${b.author} · ${b.genre}</p><p class="price">${fmt(b.price)}</p><button class="btn" data-add="${b.title}">Add to cart</button></article>`).join('');
document.getElementById('empty').hidden=list.length>0;
document.querySelectorAll('[data-add]').forEach(btn=>btn.addEventListener('click',()=>{cart.set(btn.dataset.add,(cart.get(btn.dataset.add)||0)+1);renderCart();}));}
function renderCart(){let total=0,count=0;const items=[];
cart.forEach((qty,title)=>{const b=books.find(x=>x.title===title);total+=b.price*qty;count+=qty;items.push(`<li>${title} x ${qty} — ${fmt(b.price*qty)} <button data-remove="${title}">Remove</button></li>`);});
document.getElementById('cartItems').innerHTML=items.join('')||'<li>Your cart is empty.</li>';
document.getElementById('cartTotal').textContent=fmt(total);document.getElementById('cartCount').textContent=count;
document.querySelectorAll('[data-remove]').forEach(btn=>btn.addEventListener('click',()=>{cart.delete(btn.dataset.remove);renderCart();}));}
['search','genre','sort'].forEach(id=>document.getElementById(id).addEventListener('input',render));
document.getElementById('checkout').addEventListener('click',()=>{document.getElementById('msg').textContent=cart.size?'Sample checkout complete. Thank you! (Practice site — no real order.)':'Add a book first.';if(cart.size){cart.clear();renderCart();}});
render();renderCart();
