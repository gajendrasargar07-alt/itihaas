// ITIHAAS — scroll reveal + nav state
(function () {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Screenshot mode: ?flat=1 disables reveal animation so captures are complete
  if (new URLSearchParams(location.search).has("flat")) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    document.documentElement.style.scrollBehavior = "auto";
  }
})();
