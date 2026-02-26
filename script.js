const btn = document.getElementById("menuBtn");
const mobile = document.getElementById("mobileMenu");

btn.onclick = () => mobile.classList.toggle("hidden");

window.addEventListener("load", () => {
	setTimeout(() => soal.classList.remove("opacity-0"), 400);
	setTimeout(() => jawaban.classList.remove("opacity-0"), 600);
	setTimeout(() => benar.classList.remove("opacity-0"), 200);
});
