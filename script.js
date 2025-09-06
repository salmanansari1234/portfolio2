// Typing effect in hero section
const text = document.querySelector(".text");
const phrases = ["MERN Stack Developer", "Front-End Developer", "Problem Solving"];
let i = 0, j = 0, currentPhrase = [], isDeleting = false;

function typeLoop() {
  if (!isDeleting && j < phrases[i].length) {
    currentPhrase.push(phrases[i][j]);
    j++;
  } else if (isDeleting && j > 0) {
    currentPhrase.pop();
    j--;
  }

  text.innerHTML = currentPhrase.join('');

  if (j === phrases[i].length) {
    isDeleting = true;
    setTimeout(typeLoop, 2000); // Pause before deleting
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % phrases.length;
  }

  setTimeout(typeLoop, isDeleting ? 60 : 120);
}

typeLoop();

