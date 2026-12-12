// CARAT FAN MERCH media interactions (product and cart functions removed).
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
  document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => mainNav?.classList.remove("open")));

  const showcase = document.querySelector(".member-profile-showcase");
  if (showcase) {
    const slug = showcase.dataset.memberSlug;
    const image = showcase.querySelector(".member-profile-slide-image");
    const dots = [...showcase.querySelectorAll("[data-profile-slide]")];
    const slides = [1,2,3].map(n => `images/members/${slug}-${n}.jpg`);
    let current = 0;
    const show = (index) => {
      current = (index + slides.length) % slides.length;
      if (image) { image.style.display = "block"; image.src = slides[current]; }
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    };
    dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
    if (image) image.addEventListener("error", () => { image.style.display = "none"; });
    show(0);
    if (dots.length) setInterval(() => show(current + 1), 4000);
  }

  document.querySelectorAll(".member-profile-video-frame video, .group-video-frame video").forEach(video => {
    const placeholder = video.parentElement?.querySelector(".member-profile-video-placeholder, .group-video-placeholder");
    if (placeholder) video.addEventListener("loadeddata", () => placeholder.style.display = "none");
  });


  // Individual member hero slideshow styled like the homepage slideshow.
  document.querySelectorAll('.member-hero-slideshow').forEach(box => {
    const slug = box.dataset.memberSlug;
    const image = box.querySelector('.member-hero-slide-image');
    const dots = [...box.querySelectorAll('[data-member-hero-slide]')];
    const slideCount = Number(box.dataset.slideCount || 3);
    const slideExt = box.dataset.slideExt || 'jpg';
    const slides = Array.from({ length: slideCount }, (_, i) => `images/members/${slug}-${i + 1}.${slideExt}`);
    let current = 0;
    const show = index => {
      current = (index + slides.length) % slides.length;
      image.style.opacity = '0.25';
      const next = slides[current];
      const probe = new Image();
      probe.onload = () => { image.src = next; image.style.opacity = '1'; };
      probe.onerror = () => { image.style.opacity = '1'; };
      probe.src = next;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    };
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); clearInterval(timer); timer = setInterval(() => show(current + 1), 4000); }));
    let timer = setInterval(() => show(current + 1), 4000);
    show(0);
  });
  // Keep the homepage slideshow on the original SEVENTEEN group photos.
  // The individual member cards below remain separate links to each member page.
  const homeSlides = [
    { image: "images/seventeen-slide-1.webp", label: "ONE TEAM" },
    { image: "images/seventeen-slide-2.webp", label: "THIRTEEN MEMBERS" },
    { image: "images/seventeen-slide-3.webp", label: "MADE FOR CARATS" },
    { image: "images/seventeen-slide-4.webp", label: "SEVENTEEN" },
    { image: "images/seventeen-slide-5.webp", label: "ALWAYS TOGETHER" }
  ];
  const homeImage = document.getElementById("heroSlideshowImage");
  const homeName = document.getElementById("heroSlideName");
  const homeDots = document.getElementById("heroSlideDots");
  if (homeImage && homeDots) {
    let active = 0;
    homeDots.innerHTML = homeSlides.map((slide, i) =>
      `<button type="button" aria-label="Show slideshow image ${i + 1}" data-home-slide="${i}" class="${i === 0 ? "active" : ""}"></button>`
    ).join("");
    const buttons = [...homeDots.querySelectorAll("button")];
    const showHomeSlide = index => {
      active = (index + homeSlides.length) % homeSlides.length;
      const slide = homeSlides[active];
      const preload = new Image();
      preload.onload = () => { homeImage.src = slide.image; };
      preload.onerror = () => {};
      preload.src = slide.image;
      if (homeName) homeName.textContent = slide.label;
      buttons.forEach((button, i) => button.classList.toggle("active", i === active));
    };
    let homeTimer = setInterval(() => showHomeSlide(active + 1), 4000);
    buttons.forEach((button, i) => button.addEventListener("click", () => {
      showHomeSlide(i);
      clearInterval(homeTimer);
      homeTimer = setInterval(() => showHomeSlide(active + 1), 4000);
    }));
    showHomeSlide(0);
  }


});
