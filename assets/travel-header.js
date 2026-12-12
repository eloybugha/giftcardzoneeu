(() => {
  const brandTemplate = document.createElement('template');
  brandTemplate.innerHTML = `
    <style>
      :host { display: inline-flex; }
      a {
        display: inline-flex;
        align-items: center;
        gap: .6rem;
        padding: .3rem .6rem;
        border-radius: .65rem;
        background: #041532;
        color: #fff;
        font: 1rem/1.2 system-ui, sans-serif;
        text-decoration: none;
      }
      a:focus-visible {
        outline: 2px solid #b58200;
        outline-offset: 3px;
      }
      .mark {
        display: inline-flex;
        align-items: center;
        gap: .2rem;
        color: #ffe568;
        font-weight: 800;
      }
      img { display: block; width: 40px; height: 40px; }
      .copy { display: grid; gap: .15rem; }
      strong { font-size: clamp(.95rem, 3vw, 1.2rem); }
      small { color: #e3dcff; font-size: .75rem; }
    </style>
    <a href="/" aria-label="GiftCardZoneEU Travel Booking home">
      <span class="mark" aria-hidden="true">
        <img src="/assets/gz-logo.png" alt="" width="40" height="40">
        GZ
      </span>
      <span class="copy">
        <strong>Travel Booking</strong>
        <small>GiftCardZoneEU</small>
      </span>
    </a>`;

  const headerTemplate = document.createElement('template');
  headerTemplate.innerHTML = `
    <style>
      :host { display: block; }
      header {
        background: #041532;
        color: #fff;
        font: 1rem/1.6 system-ui, sans-serif;
      }
      .bar {
        width: min(100% - 2rem, 70rem);
        margin: 0 auto;
        padding: .9rem 0;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: .75rem 1.3rem;
      }
      nav { display: flex; flex-wrap: wrap; gap: .6rem 1.3rem; }
      nav a { color: #fff; font-weight: 620; text-underline-offset: .22em; }
      nav a:focus-visible { outline: 2px solid #ffe568; outline-offset: 4px; }
    </style>
    <header>
      <div class="bar">
        <gz-travel-brand></gz-travel-brand>
        <nav aria-label="Main navigation">
          <a href="/travel/">Travel</a>
          <a href="/partners/">Partners</a>
        </nav>
      </div>
    </header>`;

  function register(name, template) {
    if (customElements.get(name)) return;

    customElements.define(name, class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
      }
    });
  }

  register('gz-travel-brand', brandTemplate);
  register('gz-travel-header', headerTemplate);
})();
