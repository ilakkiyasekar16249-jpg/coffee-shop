// JS: header scroll, parallax effect, reveal on scroll, nav toggle
document.addEventListener('DOMContentLoaded', function(){
  const header = document.querySelector('.site-header');
  const heroBg = document.querySelector('.hero-bg');
  const heroImg = document.querySelector('.hero-img');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.navlinks');

  // Scroll header background
  window.addEventListener('scroll', function(){
    if(window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    // Parallax hero bg move slightly
    if(heroBg){
      heroBg.style.transform = 'translateY(' + window.scrollY * -0.15 + 'px)';
    }
    if(heroImg){
      heroImg.style.transform = 'translateY(' + window.scrollY * -0.06 + 'px)';
    }
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r=>io.observe(r));

  // Nav toggle for small screens
  navToggle && navToggle.addEventListener('click', ()=>{
    if(getComputedStyle(navLinks).display === 'flex') navLinks.style.display = 'none';
    else navLinks.style.display = 'flex';
  });

  // Demo reserve form: show a toast (non-functional)
  const reserveForm = document.getElementById('reserveForm');
  if(reserveForm){
    reserveForm.addEventListener('submit', function(e){
      e.preventDefault();
      // simple visual confirmation
      const btn = reserveForm.querySelector('button[type="submit"]');
      btn.textContent = 'Requested âœ“';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = 'Request Reservation'; btn.disabled = false; }, 2200);
    });
  }
});
