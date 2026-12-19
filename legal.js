/* Axiom Legal Center – shared header, navigation and footer for every legal page */
(() => {
  const PAGES = [
    ['./legal.html', 'Overview'],
    ['./terms.html', 'Terms of Use'],
    ['./privacy.html', 'Privacy Policy'],
    ['./usage-policy.html', 'Usage Policy'],
    ['./billing.html', 'Subscriptions & Billing'],
    ['./widerruf.html', 'Right of Withdrawal'],
    ['./kuendigen.html', 'Cancel Subscription'],
    ['./konto-loeschen.html', 'Delete Account'],
    ['./impressum.html', 'Legal Notice']
  ];
  const here = './'+location.pathname.split('/').pop();
  const inApp = window.self !== window.top; // inside the Axiom app window
  const logo = `<img width="28" height="28" src="./icons/icon-192.png" alt="">`;

  const header = document.createElement('header');
  header.className = 'lg-top';
  header.innerHTML = `<a class="lg-brand" href="./legal.html">${logo}Axiom Code <span>Legal</span></a>${inApp ? '' : '<a class="lg-back" href="./" target="_top">Download for Windows</a>'}`;
  document.body.prepend(header);

  const main = document.querySelector('main');
  if (main) {
    const wrap = document.createElement('div');
    wrap.className = 'lg-wrap';
    const nav = document.createElement('nav');
    nav.className = 'lg-nav';
    nav.setAttribute('aria-label', 'Legal');
    nav.innerHTML = `<div class="lg-nav-title">Legal</div>${PAGES.map(([href, label]) => `<a href="${href}"${href === here ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('')}`;
    main.parentNode.insertBefore(wrap, main);
    wrap.appendChild(nav);
    wrap.appendChild(main);
  }

  const footer = document.createElement('footer');
  footer.className = 'lg-foot';
  footer.innerHTML = `<span>© ${new Date().getFullYear()} Axiom AI · Felice</span>${PAGES.slice(1).map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}`;
  document.body.appendChild(footer);
})();
