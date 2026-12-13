document.getElementById("year").textContent = new Date().getFullYear();

// Showcase clips: play only while on screen (lazy-loads them and saves CPU).
// With reduced motion requested, show controls instead of autoplaying.
const clips = document.querySelectorAll("video[data-autoplay]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  clips.forEach((v) => {
    v.controls = true;
    v.preload = "metadata";
  });
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
      });
    },
    { threshold: 0.25 }
  );
  clips.forEach((v) => observer.observe(v));
}
