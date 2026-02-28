document.addEventListener("DOMContentLoaded", function () {

  const enterBtn = document.getElementById("enter-btn");
  const passwordInput = document.getElementById("password-input");
  const mainContent = document.getElementById("main-content");
  const loginScreen = document.querySelector(".login-screen");

  // 🔐 Your birthday combination
  const secret = "07072007-20082009";

  function unlock() {
    if (passwordInput.value.trim() === secret) {
      loginScreen.style.display = "none";
      mainContent.classList.remove("hidden");
    } else {
      alert("Wrong date combination 💜 Try again.");
    }
  }

  enterBtn.addEventListener("click", unlock);

  // Allow Enter key
  passwordInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      unlock();
    }
  });

});