/* Bursa Eryapı Grup · etkileşimler (bağımlılık yok) */
(function () {
  "use strict";
  var kok = document.documentElement;
  kok.classList.add("js");
  var azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* üst bar gölgesi */
  var ust = document.querySelector("[data-ust]");
  function kaydir() { if (ust) ust.classList.toggle("is-kaydi", window.scrollY > 8); }
  kaydir();
  window.addEventListener("scroll", kaydir, { passive: true });

  /* mobil menü */
  var menuBtn = document.querySelector("[data-menu-ac]");
  var menu = document.querySelector("[data-mobil-menu]");
  if (menuBtn && menu) {
    menu.hidden = false;
    menu.setAttribute("inert", "");
    function menuKapat(odakGeri) {
      menu.classList.remove("is-acik");
      menu.setAttribute("inert", "");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.querySelector(".gizli").textContent = "Menüyü aç";
      document.body.classList.remove("menu-acik");
      if (odakGeri) menuBtn.focus();
    }
    menuBtn.addEventListener("click", function () {
      var acik = menuBtn.getAttribute("aria-expanded") === "true";
      if (acik) { menuKapat(false); return; }
      menu.removeAttribute("inert");
      menu.classList.add("is-acik");
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.querySelector(".gizli").textContent = "Menüyü kapat";
      document.body.classList.add("menu-acik");
      var ilk = menu.querySelector("a");
      if (ilk) ilk.focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-acik")) menuKapat(true);
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 999) menuKapat(false); });
  }

  /* görünür oldukça belir */
  var gorunenler = document.querySelectorAll("[data-gorun]");
  if ("IntersectionObserver" in window && !azHareket) {
    var gozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) { g.target.classList.add("is-gorunur"); gozcu.unobserve(g.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    gorunenler.forEach(function (el) { gozcu.observe(el); });
  } else {
    gorunenler.forEach(function (el) { el.classList.add("is-gorunur"); });
  }

  /* kat kat */
  document.querySelectorAll("[data-katkat]").forEach(function (bolum) {
    var dugmeler = bolum.querySelectorAll(".kk__kat");
    var bantlar = bolum.querySelectorAll(".kk__bant");
    function sec(ad) {
      dugmeler.forEach(function (d) {
        var aktif = d.dataset.kat === ad;
        d.classList.toggle("is-aktif", aktif);
        d.setAttribute("aria-pressed", aktif ? "true" : "false");
      });
      bantlar.forEach(function (b) { b.classList.toggle("is-aktif", b.dataset.kat === ad); });
    }
    dugmeler.forEach(function (d) {
      d.addEventListener("click", function () { sec(d.dataset.kat); });
      d.addEventListener("mouseenter", function () { sec(d.dataset.kat); });
    });
    bantlar.forEach(function (b) {
      b.addEventListener("click", function () { sec(b.dataset.kat); });
      b.addEventListener("mouseenter", function () { sec(b.dataset.kat); });
    });
    sec("zemin");
  });

  /* sekmeler (daire tipleri) */
  document.querySelectorAll("[data-sekmeler]").forEach(function (liste) {
    var sekmeler = Array.prototype.slice.call(liste.querySelectorAll("[role=tab]"));
    function ac(sekme, odakla) {
      sekmeler.forEach(function (s) {
        var secili = s === sekme;
        s.setAttribute("aria-selected", secili ? "true" : "false");
        s.tabIndex = secili ? 0 : -1;
        s.classList.toggle("is-aktif", secili);
        document.getElementById(s.getAttribute("aria-controls")).hidden = !secili;
      });
      if (odakla) sekme.focus();
    }
    sekmeler.forEach(function (s, i) {
      s.addEventListener("click", function () { ac(s, false); });
      s.addEventListener("keydown", function (e) {
        var yeni = null;
        if (e.key === "ArrowRight") yeni = sekmeler[(i + 1) % sekmeler.length];
        if (e.key === "ArrowLeft") yeni = sekmeler[(i - 1 + sekmeler.length) % sekmeler.length];
        if (e.key === "Home") yeni = sekmeler[0];
        if (e.key === "End") yeni = sekmeler[sekmeler.length - 1];
        if (yeni) { e.preventDefault(); ac(yeni, true); }
      });
    });
  });

  /* yatay görsel şeridi */
  document.querySelectorAll("[data-serit]").forEach(function (serit) {
    var liste = serit.querySelector(".serit__liste");
    var oklar = serit.querySelectorAll("[data-serit-yon]");
    function guncelle() {
      var son = liste.scrollWidth - liste.clientWidth - 4;
      oklar[0].disabled = liste.scrollLeft <= 4;
      oklar[1].disabled = liste.scrollLeft >= son;
    }
    oklar.forEach(function (ok) {
      ok.addEventListener("click", function () {
        liste.scrollBy({ left: Number(ok.dataset.seritYon) * liste.clientWidth * 0.8, behavior: azHareket ? "auto" : "smooth" });
      });
    });
    liste.addEventListener("scroll", guncelle, { passive: true });
    window.addEventListener("resize", guncelle);
    new MutationObserver(guncelle).observe(serit.closest("[role=tabpanel]") || serit, { attributes: true, attributeFilter: ["hidden"] });
    guncelle();
  });

  /* ışık kutusu */
  var isik = document.querySelector("[data-isik]");
  if (isik && typeof isik.showModal === "function") {
    var img = isik.querySelector("[data-isik-img]");
    var alt = isik.querySelector("[data-isik-alt]");
    var sayac = isik.querySelector("[data-isik-sayac]");
    var grup = [], sira = 0, tetikleyen = null;
    function goster(i) {
      sira = (i + grup.length) % grup.length;
      var a = grup[sira];
      img.src = a.getAttribute("href");
      img.alt = a.dataset.alt || "";
      alt.textContent = a.dataset.alt || "";
      sayac.textContent = grup.length > 1 ? (sira + 1) + " / " + grup.length : "";
      isik.querySelector("[data-isik-onceki]").hidden = grup.length < 2;
      isik.querySelector("[data-isik-sonraki]").hidden = grup.length < 2;
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-galeri]");
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      tetikleyen = a;
      grup = Array.prototype.slice.call(document.querySelectorAll('[data-galeri="' + a.dataset.galeri + '"]'));
      goster(grup.indexOf(a));
      isik.showModal();
      document.body.style.overflow = "hidden";
    });
    isik.querySelector("[data-isik-kapat]").addEventListener("click", function () { isik.close(); });
    isik.querySelector("[data-isik-onceki]").addEventListener("click", function () { goster(sira - 1); });
    isik.querySelector("[data-isik-sonraki]").addEventListener("click", function () { goster(sira + 1); });
    isik.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") goster(sira + 1);
      if (e.key === "ArrowLeft") goster(sira - 1);
    });
    isik.addEventListener("click", function (e) { if (e.target === isik || e.target.classList.contains("isik__fig")) isik.close(); });
    isik.addEventListener("close", function () {
      document.body.style.overflow = "";
      img.removeAttribute("src");
      if (tetikleyen) tetikleyen.focus();
    });
    var dokunX = null;
    isik.addEventListener("touchstart", function (e) { dokunX = e.touches[0].clientX; }, { passive: true });
    isik.addEventListener("touchend", function (e) {
      if (dokunX === null) return;
      var fark = e.changedTouches[0].clientX - dokunX;
      if (Math.abs(fark) > 50) goster(sira + (fark < 0 ? 1 : -1));
      dokunX = null;
    });
  }

  /* form */
  var konuParam = new URLSearchParams(location.search).get("konu");
  document.querySelectorAll("[data-form]").forEach(function (form) {
    var zaman = form.querySelector("[data-form-zaman]");
    if (zaman) zaman.value = String(Date.now());
    var konu = form.querySelector("[data-form-konu]");
    if (konu && konuParam) {
      Array.prototype.forEach.call(konu.options, function (o) { if (o.value.indexOf(konuParam) === 0) konu.value = o.value; });
    }
    var durum = form.querySelector("[data-form-durum]");
    var gonder = form.querySelector("[data-form-gonder]");

    function alanKontrol(input) {
      var kutu = input.closest(".alan");
      var hata = document.getElementById(input.id + "-hata");
      var gecerli = input.checkValidity();
      if (input.name === "telefon" && gecerli) gecerli = input.value.replace(/\D/g, "").length >= 10;
      if (kutu) kutu.classList.toggle("is-hatali", !gecerli);
      if (hata) hata.hidden = gecerli;
      input.setAttribute("aria-invalid", gecerli ? "false" : "true");
      if (hata) input.setAttribute("aria-describedby", hata.id);
      return gecerli;
    }
    form.querySelectorAll("input[required], input[type=email]").forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value || input.type === "checkbox") alanKontrol(input); });
      input.addEventListener("input", function () { if (input.closest(".is-hatali")) alanKontrol(input); });
      input.addEventListener("change", function () { if (input.type === "checkbox") alanKontrol(input); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ilkHata = null;
      form.querySelectorAll("input[required], input[type=email]").forEach(function (input) {
        if (!alanKontrol(input) && !ilkHata) ilkHata = input;
      });
      if (ilkHata) {
        ilkHata.focus();
        durum.textContent = "Lütfen işaretli alanları kontrol edin.";
        durum.className = "form__durum is-hata";
        return;
      }
      gonder.disabled = true;
      durum.textContent = "Gönderiliyor…";
      durum.className = "form__durum";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (sonuc) {
          if (sonuc.ok) {
            form.reset();
            if (zaman) zaman.value = String(Date.now());
            durum.textContent = "Mesajınız bize ulaştı. En kısa sürede size dönüş yapacağız.";
            durum.className = "form__durum is-tamam";
          } else {
            durum.textContent = sonuc.mesaj || "Mesaj gönderilemedi. Lütfen bizi telefonla arayın veya e-posta gönderin.";
            durum.className = "form__durum is-hata";
          }
        })
        .catch(function () {
          durum.textContent = "Bağlantı kurulamadı. Lütfen bizi telefonla arayın veya e-posta gönderin.";
          durum.className = "form__durum is-hata";
        })
        .then(function () { gonder.disabled = false; });
    });
  });
})();
