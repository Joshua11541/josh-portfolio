const followBtn = document.getElementById("follow-btn");
const thanks = document.getElementById("thanks");

followBtn.addEventListener("click", () => {
  thanks.hidden = false;
  followBtn.setAttribute("aria-expanded", "true");
});
