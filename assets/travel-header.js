(() => {
  const name = 'gz-travel-header';
  if (customElements.get(name)) return;

  const template = document.createElement('template');
  template.innerHTML = `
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

      .brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
      }

      .brand img {
        width: 52px;
        height: 52px;
        flex: none;
        object-fit: contain;
      }

      .copy { display: grid; gap: 2px; }

      .name {
        color: #e3dcff;
        font-size: clamp(16px, 2.5vw, 22px);
        font-weight: 800;
        line-height: 1.1;
      }

      .plane {
        display: inline-block;
        color: #ffda47;
        transform: translateY(-.22em) rotate(-18deg);
      }

      .tagline {
        color: #ffe568;
        font-size: clamp(12px, 2.8vw, 17px);
        line-height: 1.25;
      }

      nav { display: flex; flex-wrap: wrap; gap: .6rem 1.3rem; }

      nav a {
        color: #fff;
        font-weight: 620;
        text-underline-offset: .22em;
      }

      a:focus-visible {
        outline: 2px solid #ffe568;
        outline-offset: 4px;
      }

      @media (max-width: 480px) {
        .brand { gap: 6px; }
        .brand img { width: 40px; height: 40px; }
        .name { font-size: 15px; }
        .tagline { font-size: 10px; }
      }
    </style>

    <header>
      <div class="bar">
        <a class="brand" href="/" aria-label="GiftCardZoneEU home">
          <img src="/assets/gz-logo.png" alt="" width="52" height="52">
          <span class="copy">
            <span class="name">
              GiftCardZoneEU <span class="plane" aria-hidden="true">✈︎</span>
            </span>
            <span class="tagline">Travel • Tickets • Routes • Deals</span>
          </span>
        </a>

        <nav aria-label="Main navigation">
          <a href="/travel/">Travel</a>
          <a href="/partners/">Partners</a>
        </nav>
      </div>
    </header>`;

  customElements.define(name, class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
    }
  });
})();
