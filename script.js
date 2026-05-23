document.addEventListener("DOMContentLoaded", () => {
   const percentageElement = document.getElementById('percentage');
   const progressBar = document.getElementById('progress-bar');
   const loader = document.getElementById('loader');
   const mainContent = document.getElementById('main-content');
   const body = document.body;

   let count = 0;
   const duration = 2500;
   const interval = duration / 100;

   const counter = setInterval(() => {
      count++;

      percentageElement.innerText = `${count}%`;
      progressBar.style.width = `${count}%`;

      if (count === 100) {
         clearInterval(counter);

         setTimeout(() => {
            loader.classList.add('opacity-0');
            setTimeout(() => {
               loader.style.display = 'none';
               body.classList.remove('overflow-hidden');
               mainContent.classList.remove('opacity-0');
            }, 1000);

            confetti();
            typeMain();
         }, 400);
      }
   }, interval);
});

const mainContent = document.getElementById('main-content')
const buttonsLetter = document.getElementById('buttonsLetter')
const finalLetter = document.getElementById('final-letter')

// Efecto typewriter
const wordsMain = ["HAPPY BIRTHDAY, GRECIA!! 🎂"];
const texto = "ESPERO QUE TE LA PASES DE LO MEJOR HOY EN TU DÍA ESPECIAL \n QUE COMAS MUCHO PASTEL Y NO ENGORDES MUCHO JAJAJA 🎂🎁";
let indice = 0;
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeMain() {
   currentWord = wordsMain[0];
   document.getElementById("typewriter").textContent = currentWord.substring(0, j + 1);
   j++;
   if (j < currentWord.length) {
      setTimeout(typeMain, 100);
   }
}


function typeSecond() {
   document.getElementById("second").textContent = texto.substring(0, indice + 1);
   indice++;

   if (indice < texto.length) {
      setTimeout(typeSecond, 100);
   }
}

const nextButton = document.getElementById('next')
const backButton = document.getElementById('back')

nextButton.addEventListener('click', function() {
   mainContent.classList.add('hidden')
   buttonsLetter.classList.remove('hidden')

   typeSecond();
   confetti({
      position: { x: 10, y: 0 },	// Origin position
      count: 1000,			// Number of particles
      size: 1,			// Size of the particles
      velocity: 200,		// Initial particle velocity
      fade: false			// Particles fall off the screen, or fade out
   });
})

backButton.addEventListener('click', () => {
   mainContent.classList.remove('hidden')
   buttonsLetter.classList.add('hidden')

   confetti({
      position: { x: 600, y: 0 },
      count: 1000,			// Number of particles
      size: 1,			// Size of the particles
      velocity: 200,		// Initial particle velocity
      fade: false			// Particles fall off the screen, or fade out
   });
})


const envelope = document.getElementById("envelope-container");
const backLetterButton = document.getElementById('backLetter');
const homeButton = document.getElementById('home');

envelope.addEventListener("click", () => {
   envelope.classList.toggle("open");
   
   setTimeout(() => {
      buttonsLetter.classList.add("hidden");
      finalLetter.classList.remove("hidden");
      finalLetter.classList.add("flex");
      releaseBalloons();
      confetti();
   }, 1500);
});

backLetterButton.addEventListener('click', () => {
   finalLetter.classList.add('hidden');
   finalLetter.classList.remove('flex');
   buttonsLetter.classList.remove('hidden');
   envelope.classList.remove('open');

   confetti();
})

homeButton.addEventListener('click', () => {
   finalLetter.classList.add('hidden');
   finalLetter.classList.remove('flex');
   mainContent.classList.remove('hidden');
   envelope.classList.remove('open');

   confetti();
})


function releaseBalloons() {
   const balloonContainer = document.body;
   // Colores pastel que combinan con tu tema
   const colors = ['#f472b6', '#fb7185', '#38bdf8', '#a78bfa', '#facc15', '#a3e635']; 

   for (let i = 0; i < 25; i++) {
      let balloon = document.createElement('div');
      balloon.className = 'balloon';
      
      balloon.style.left = Math.random() * 100 + 'vw';
      
      // Color aleatorio de nuestra paleta
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      balloon.style.backgroundColor = randomColor;
      balloon.style.color = randomColor;
      
      const duration = Math.random() * 3 + 5;
      const delay = Math.random() * 2;
      
      balloon.style.animationDuration = `${duration}s`;
      balloon.style.animationDelay = `${delay}s`;
      
      balloonContainer.appendChild(balloon);

      setTimeout(() => {
         balloon.remove();
      }, (duration + delay) * 1000);
   }
}

const btnBalloons = document.getElementById('btn-balloons');
const btnConfetti = document.getElementById('btn-confetti');

btnBalloons.addEventListener('click', () => {
   releaseBalloons();
});
btnConfetti.addEventListener('click', () => {
   let positionList = [
      { x: window.innerWidth * 0.50, y: window.innerHeight * 0.60 },
      { x: window.innerWidth * 0.25, y: window.innerHeight * 0.40 },
      { x: window.innerWidth * 0.75, y: window.innerHeight * 0.30 },
   ];
   for (let i = 0; i < positionList.length; i++) {
      setTimeout(() => confetti({ position: positionList[i] }), i * 250);
   }
})