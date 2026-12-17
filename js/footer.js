function renderSharedFooter() {
  const mount = document.querySelector('[data-site-footer]');
  if (!mount) return;

  mount.innerHTML = `
    <footer id="contact" class="shared-footer">
      <div class="shared-footer__contact">
        <div>
          <p>HAVE SOMETHING IN MIND?</p>
          <a class="shared-footer__invite" href="mailto:Zilassaabo@hotmail.com">Let’s talk.</a>
        </div>
        <address>
          <a class="shared-footer__email" href="mailto:Zilassaabo@hotmail.com">Zilassaabo@hotmail.com</a>
          <a href="tel:+4522270142">+45 22 27 01 42</a>
        </address>
      </div>
      <div class="shared-footer__details">
        <span>CVR - 46318250</span>
        <a href="https://www.instagram.com/zilasarvidsson/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
      </div>
    </footer>
  `;
}

renderSharedFooter();
