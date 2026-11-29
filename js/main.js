const topbar = document.getElementById("topbar"),
  progress = document.getElementById("scrollbar");
function onScroll() {
  let s = window.scrollY,
    max = document.documentElement.scrollHeight - window.innerHeight;
  topbar.classList.toggle("scrolled", s > 20);
  progress.style.width = (max > 0 ? (s / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
document
  .getElementById("menu")
  .addEventListener("click", () =>
    document.getElementById("navlinks").classList.toggle("open"),
  );
document
  .querySelectorAll("#navlinks a")
  .forEach((a) =>
    a.addEventListener("click", () =>
      document.getElementById("navlinks").classList.remove("open"),
    ),
  );
document.getElementById("year").textContent = new Date().getFullYear();
