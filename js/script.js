const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".project").forEach((project) => {
  project.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      project.classList.toggle("is-selected");
    }
  });
});

const aboutPortrait = document.querySelector(".about-portrait");

if (aboutPortrait) {
  const portraitImages = [
    "../assets/0313A9D2-340E-4EF3-B331-53CEF344FD16_1_201_a.webp",
    "../assets/943055EA-2BF0-4558-8C5A-29B45D005835_1_201_a.webp",
    "../assets/B2E38972-BA92-4158-9FC7-C67098645FB6_1_201_a.webp",
  ];

  const getCurrentSrc = () => {
    const src = aboutPortrait.getAttribute("src") || "";
    return src;
  };

  const preloadImage = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ src, ok: true });
      img.onerror = () => resolve({ src, ok: false });
      img.src = src;
    });

  const waitForInitialImage = () =>
    new Promise((resolve) => {
      if (aboutPortrait.complete) return resolve();
      aboutPortrait.addEventListener("load", resolve, { once: true });
      aboutPortrait.addEventListener("error", resolve, { once: true });
    });

  const startPortraitAnimation = () => {
    const startSrc = getCurrentSrc();
    let portraitIndex = Math.max(0, portraitImages.indexOf(startSrc));

    setInterval(() => {
      portraitIndex = (portraitIndex + 1) % portraitImages.length;
      aboutPortrait.src = portraitImages[portraitIndex];
    }, 150);
  };

  (async () => {
    await waitForInitialImage();
    await Promise.all(portraitImages.map(preloadImage));
    startPortraitAnimation();
  })();
}
