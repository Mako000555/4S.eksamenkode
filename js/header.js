function renderSharedHeader() {
  const mount = document.querySelector("[data-site-header]");
  if (!mount) return;

  mount.innerHTML = `
    <header class="shared-header">
      <a class="shared-header__name" href="index.html" aria-label="Zilas Arvidsson — work">Zilas Arvidsson</a>
      <button class="shared-header__toggle" type="button" aria-expanded="false" aria-controls="shared-navigation">Menu</button>
      <nav id="shared-navigation" class="shared-header__nav" aria-label="Primary navigation">
        <a href="index.html#work">WORK</a>
        <a href="about.html">ABOUT</a>
      </nav>
    </header>
  `;

  const toggle = mount.querySelector(".shared-header__toggle");
  const navigation = mount.querySelector(".shared-header__nav");
  toggle?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("is-open") ?? false;
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

renderSharedHeader();
