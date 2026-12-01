(() => {
  const script = document.currentScript;
  if (!script) return;

  // Hide the offer from January 1, 2027, in the visitor's local time.
  const expiresAt = new Date(2027, 0, 1);
  if (new Date() >= expiresAt) return;

  const promo = document.createElement("p");
  promo.className = "note";

  const code = document.createElement("strong");
  code.textContent = "CJ10";

  promo.append(
    "New to 12Go? Enter ",
    code,
    " at checkout for 10% off, up to US$6.75. Valid through December 31, 2026."
  );

  script.before(promo);
})();
