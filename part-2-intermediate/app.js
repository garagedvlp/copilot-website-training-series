'use strict';
const products = [
 {id:'cake1',name:'Strawberry Cake',category:'cake',price:6,icon:'🍰',description:'Sample strawberry slice.'},
 {id:'cake2',name:'Chocolate Cupcake',category:'cake',price:4,icon:'🧁',description:'Sample cocoa cupcake.'},
 {id:'pastry1',name:'Butter Croissant',category:'pastry',price:3,icon:'🥐',description:'Sample flaky pastry.'},
 {id:'pastry2',name:'Cinnamon Roll',category:'pastry',price:4,icon:'🥮',description:'Sample cinnamon pastry.'},
 {id:'bread1',name:'Country Bread',category:'bread',price:7,icon:'🍞',description:'Sample rustic loaf.'},
 {id:'bread2',name:'Baguette',category:'bread',price:5,icon:'🥖',description:'Sample crusty baguette.'}
];
const grid=document.querySelector('#product-grid');
const search=document.querySelector('#search');
const status=document.querySelector('#status');
const count=document.querySelector('#favorites-count');
let category='all';
function loadFavorites(){try{const saved=JSON.parse(localStorage.getItem('sunny-favorites')||'[]');return new Set(Array.isArray(saved)?saved.filter(id=>products.some(p=>p.id===id)):[])}catch{return new Set()}}
const favorites=loadFavorites();
function saveFavorites(){try{localStorage.setItem('sunny-favorites',JSON.stringify([...favorites]))}catch{status.textContent='Storage unavailable; favorites will last until you close this page.'}}
function render(){const query=search.value.trim().toLowerCase();const visible=products.filter(p=>(category==='all'||p.category===category)&&p.name.toLowerCase().includes(query));grid.replaceChildren();for(const p of visible){const card=document.createElement('article');card.className='card';const emoji=document.createElement('div');emoji.className='emoji';emoji.setAttribute('aria-hidden','true');emoji.textContent=p.icon;const h=document.createElement('h3');h.textContent=p.name;const desc=document.createElement('p');desc.textContent=p.description;const price=document.createElement('p');price.textContent=`$${p.price.toFixed(2)} (sample)`;const button=document.createElement('button');button.type='button';button.dataset.id=p.id;button.setAttribute('aria-pressed',String(favorites.has(p.id)));button.textContent=favorites.has(p.id)?'Remove favorite':'Add favorite';card.append(emoji,h,desc,price,button);grid.append(card)}status.textContent=`Showing ${visible.length} of ${products.length} products.`;count.textContent=`${favorites.size} favorite${favorites.size===1?'':'s'}`}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});render()}));
search.addEventListener('input',render);
grid.addEventListener('click',event=>{const button=event.target.closest('button[data-id]');if(!button)return;const id=button.dataset.id;favorites.has(id)?favorites.delete(id):favorites.add(id);saveFavorites();render()});
render();
