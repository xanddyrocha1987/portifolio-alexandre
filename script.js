// === Header Toogle Start === //
let MenuBtn = document.getElementById('MenuBtn')
MenuBtn.addEventListener('click', ()=> {
  document.querySelector('body').classList.toggle('toggle-header')
  MenuBtn.classList.toggle('fa-xmark')
})

console.log('Hello Wolrd')
// === Header Toogle End === //

// ======================================================================// 

// === Typing Animation Start === //
let type = new Typed('.TypingAnimation', {
  strings: ['Profissional Stream', 'Designer', 'Desenvolvedor Front-End'],
  typeSpeed: 100,
  backSpeed: 50,
  backDelay: 2000,
  loop: true,
});

// === Typing Animation End === //

// ======================================================================// 

// === Skill Bar Animation Start === //
const progressBars = document.querySelectorAll('.inner-bar');
window.addEventListener('scroll', function() {
  progressBars.forEach(function (progressBar) {
     const rect = progressBar.getBoundingClientRect();
     if(rect.top < window.innerHeight && rect.bottom >= 0) {
      const width = progressBar.getAttribute('data-width');
      progressBar.style.width = width + '%'
     }
  });
});


// === Skill Bar Animation End === //


// ======================================================================// 

// === Active link State On scroll Start === //

// get all nav links
let navLinks = document.querySelectorAll('header nav ul li a')
// get all sections
let Section = document.querySelectorAll('section')
window.addEventListener('scroll', ()=> {
   const scrollPos = window.scrollY + 10
   Section.forEach(section => {
    if (scrollPos > section.offsetTop && scrollPos < ( section.offsetTop + section.offsetHeight)) {
      navLinks.forEach(link => {
       link.classList.remove('active');
       if(section.getAttribute('id') === link.getAttribute('href').substring(1)) {
        link.classList.add("active");
       }
      });
    }
   });
});


// === Active link State On scroll End === //

// ======================================================================// 