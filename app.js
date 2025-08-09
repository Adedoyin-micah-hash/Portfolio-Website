/* assets/js/app.js
   JS for interactivity: mobile nav, animations, slider, skill bars, form handling.
*/

document.addEventListener('DOMContentLoaded', ()=>{

  /* MOBILE NAV TOGGLE */
  const header = document.querySelector('.header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if(menuToggle){
    menuToggle.addEventListener('click', ()=>{
      nav.classList.toggle('open');
      menuToggle.classList.toggle('active');
    });
  }

  /* SMOOTH SCROLL FOR ALL ANCHORS */
  document.querySelectorAll('a[data-scroll]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  /* SKILL BAR ANIMATION ON VIEW */
  const skillBars = document.querySelectorAll('.progress > span');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const width = el.getAttribute('data-width') || '80%';
        el.style.width = width;
        obs.unobserve(el);
      }
    });
  }, {threshold:0.4});
  skillBars.forEach(s => obs.observe(s));

  /* SIMPLE CASE STUDY SLIDER */
  document.querySelectorAll('.slider').forEach(slider=>{
    const track = slider.querySelector('.slider-track');
    const slides = Array.from(track.children);
    let idx=0;

    // controls
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    function update() {
      track.style.transform = `translateX(-${idx * 100}%)`;
    }
    if(nextBtn) nextBtn.addEventListener('click', ()=>{ idx=(idx+1)%slides.length; update(); });
    if(prevBtn) prevBtn.addEventListener('click', ()=>{ idx=(idx-1+slides.length)%slides.length; update(); });

    // Auto-advance
    let auto = setInterval(()=>{ idx=(idx+1)%slides.length; update(); }, 6000);
    slider.addEventListener('mouseenter', ()=>clearInterval(auto));
    slider.addEventListener('mouseleave', ()=> auto=setInterval(()=>{ idx=(idx+1)%slides.length; update(); }, 6000));
  });

  /* Contact form (basic example) */
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', async e=>{
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      // Simple front-end validation
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const msg = contactForm.querySelector('[name="message"]').value.trim();
      if(!name || !email || !msg){
        alert('Please complete all fields.');
        btn.disabled = false; btn.textContent = 'Send message';
        return;
      }
      // Replace with real request or email endpoint (e.g., Netlify Forms, Formspree)
      setTimeout(()=>{
        btn.disabled = false; btn.textContent = 'Send message';
        contactForm.reset();
        alert('Thanks — message sent. I will reply within 24 hours.');
      }, 900);
    });
  }

});
