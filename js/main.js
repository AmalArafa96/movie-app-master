

document.addEventListener('DOMContentLoaded', () => {//كل عناصر الصفحه تحمل 
  const nav = document.querySelector('nav.navbar');
  if (!nav) return;//مالقتش nav ماتكملش

 
  function toggleShadow() {
    if (window.scrollY > 0) {//>0 معناها بتحرك 
      nav.classList.add('shadow');
    } else {
      nav.classList.remove('shadow');
    }
  }
  

  toggleShadow();

  // يتابع مع كل Scroll
  window.addEventListener('scroll', toggleShadow, { passive: true });
});


