/* New Year sale — strip aur hero slide.
   Dono SALE_END ke baad khud ghayab ho jate hain; koi file edit nahi karni parti.
   Band karna ho to SALE_END guzri hui tareekh kar dein, ya ye file hata dein. */
(function () {
  "use strict";

  var SALE_END = "2027-01-31";          // aakhri din (shamil)
  var STORE_KEY = "fe-sale-dismissed-ny27";

  var endsAt = new Date(SALE_END + "T23:59:59");
  var now = new Date();
  var live = now <= endsAt;

  var strip = document.querySelector(".sale-strip");
  var slide = document.querySelector(".eco-slide--newyear");

  /* Sale khatam — dono DOM se nikal do, taake slider ki ginti bhi theek rahe */
  if (!live) {
    if (strip) strip.parentNode.removeChild(strip);
    if (slide) slide.parentNode.removeChild(slide);
    return;
  }

  /* Slide: hidden hata kar pehli slide bana do */
  if (slide) {
    slide.removeAttribute("hidden");
    var track = slide.parentNode;
    if (track.firstElementChild !== slide) track.insertBefore(slide, track.firstElementChild);
    Array.prototype.forEach.call(track.children, function (s) { s.classList.remove("is-active"); });
    slide.classList.add("is-active");
  }

  /* Strip: pehle dekho ke user ne band to nahi kiya */
  var dismissed = false;
  try { dismissed = localStorage.getItem(STORE_KEY) === "1"; } catch (e) {}

  if (!strip || dismissed) return;

  var days = Math.max(0, Math.ceil((endsAt - now) / 86400000));
  var daysEl = strip.querySelector(".sale-strip__days");
  if (daysEl) {
    daysEl.textContent = days === 0 ? "Last day"
      : days === 1 ? "Ends tomorrow"
      : "Ends in " + days + " days";
  }

  document.documentElement.classList.add("sale-on");

  var close = strip.querySelector(".sale-strip__close");
  if (close) {
    close.addEventListener("click", function () {
      document.documentElement.classList.remove("sale-on");
      try { localStorage.setItem(STORE_KEY, "1"); } catch (e) {}
    });
  }
})();
