// Simple JS for mobile menu and add-to-cart feedback
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  if(btn && nav){
    btn.addEventListener('click', ()=> nav.classList.toggle('show'));
  }
  const btn2 = document.getElementById('menuBtn2');
  const nav2 = document.getElementById('navLinks2');
  if(btn2 && nav2){
    btn2.addEventListener('click', ()=> nav2.classList.toggle('show'));
  }
 // ⬅ leximi (MDN: localStorage.getItem)
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // ⬅ ruajtja (MDN: localStorage.setItem)
  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
  }
  // Add to cart buttons - simple visual feedback
  document.querySelectorAll('.btn.add').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const name = b.dataset.name || 'Produkt';
      const price = b.dataset.price || '';
      b.textContent = 'U shtua ✓';
      b.disabled = true;
      setTimeout(()=>{ b.textContent = 'Shto ne karroce'; b.disabled = false; }, 1400);
      // tiny toast
      showToast(`${name} u shtua ne karroce — ${price} €`);
    })
  });

  function showToast(msg){
    const t = document.createElement('div');
    t.className='toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=> t.classList.add('visible'), 20);
    setTimeout(()=> t.classList.remove('visible'), 3400);
    setTimeout(()=> t.remove(), 4000);
  }
});