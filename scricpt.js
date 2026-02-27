// Password check and music start
function checkPassword() {
  const input = document.getElementById("password").value;
  const correct = "0707200720082009";
  const music = document.getElementById("bgMusic");

  if (input === correct) {
    music.play(); // music starts
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
  } else {
    document.getElementById("error").innerText = "Hmm... that doesn't feel like my man.";
  }
}

// Move from page2 to page3
function nextPage() {
  document.getElementById("page2").classList.remove("active");
  document.getElementById("page3").classList.add("active");
}

// Show letter on click
function showLetter() {
  document.getElementById("letter").style.display = "block";
}

// Create floating particles
function createParticles() {
  const body = document.body;
  for(let i=0; i<30; i++){
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.animationDuration = 2 + Math.random() * 3 + "s";
    body.appendChild(particle);
  }
}
createParticles();