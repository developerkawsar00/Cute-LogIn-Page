const panda = document.querySelector(".panda");
const username = document.getElementById("username");
const password = document.getElementById("password");

// Password field e focus korle panda hat diye chokh dhake
password.addEventListener("focus", () => {
  panda.classList.add("cover");
});

// Focus chole gele hat nichey namiye ney
password.addEventListener("blur", () => {
  panda.classList.remove("cover");
});

// Username e focus korle hat jeno nichey thake
username.addEventListener("focus", () => {
  panda.classList.remove("cover");
});