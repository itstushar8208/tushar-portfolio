 // ===== SKILLS ANIMATION =====
const skills = document.querySelectorAll('.skill-box span');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight / 1.1;

  skills.forEach(skill => {
    const skillTop = skill.getBoundingClientRect().top;

    if (skillTop < triggerBottom) {
      skill.style.animationPlayState = 'running';
    }
  });
});

// ===== TYPING ANIMATION =====
const typedText = document.querySelector('.typed');
const textArray = [''];
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (textArrayIndex < textArray.length) {
    if (charIndex < textArray[textArrayIndex].length) {
      typedText.textContent += textArray[textArrayIndex][charIndex];
      charIndex++;
      setTimeout(type, 150);
    } else {
      setTimeout(() => {
        deleteText();
      }, 1000);
    }
  }
}

function deleteText() {
  if (charIndex > 0) {
    typedText.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(deleteText, 100);
  } else {
    textArrayIndex = (textArrayIndex + 1) % textArray.length;
    setTimeout(type, 200);
  }
}

// Start typing animation if element exists
if (typedText) {
  type();
}

// ===== JAVA LOGO FLOATING ANIMATION  =====
const javaLogo = document.querySelector('.java-logo');
if (javaLogo) {
  let position = 0;
  let direction = 1;
  setInterval(() => {
    position += 0.5 * direction;
    if (position > 10 || position < 0) direction *= -1;
    javaLogo.style.transform = `translateY(${position}px)`;
  }, 50);
}
