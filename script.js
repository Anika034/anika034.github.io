const menu=document.querySelector('.menu-toggle'), nav=document.getElementById('navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)})
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const links=[...nav.querySelectorAll('a')];const sections=links.map(l=>document.querySelector(l.hash));
let scrollQueued=false;
function markActive(){let current=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<=120)current=s}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5)current=sections.at(-1);links.forEach(l=>{const active=l.hash==='#'+current.id;l.classList.toggle('active',active);if(active)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});scrollQueued=false}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(markActive)}},{passive:true});markActive();
const copy=document.getElementById('copy-email'),status=document.getElementById('copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('usmaatiuaanika@gmail.com');status.textContent='Email copied.'}catch{status.textContent='Unable to copy automatically. Select the email address above to copy it.'}});
