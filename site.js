/* Eric Stievenard — galerie boutique (apercu LocWeb, 2026-12-14)
   Prix : envoyes par Eric sur Messenger. A verifier : violon 350 / rue 280 /
   cathedrale 250, pont 480, violons 480, papillon 280 ; eclosion sans prix (sur demande). Titres provisoires.
   Frais de colis : provisoires, Eric doit donner son vrai cout. Paiement non branche. */
(function () {
  'use strict';

  var COLIS = 25; // provisoire

  var TOILES = [
    { id: 'rue', n: 'Vers la cathédrale', d: 'Une rue de Clermont, les passants aux foulards rouges, la cathédrale au bout.', prix: 280, img: 'rue', w: 1400, h: 823, format: 'paysage' },
    { id: 'violon', n: 'Le violon', d: 'Toile en relief : un vrai violon, ses archets et des partitions pris dans la peinture.', prix: 350, img: 'violon', w: 1400, h: 1668, format: 'portrait' },
    { id: 'pont', n: 'Le pont, la ville', d: 'Un grand pont suspendu, la ville en bleu et son reflet dans l’eau. Format panoramique, avec éléments en relief.', prix: 480, img: 'pont', w: 1400, h: 483, format: 'panorama' },
    { id: 'cathedrale', n: 'Clermont, les toits', d: 'Les deux flèches de la cathédrale au-dessus des toits orange de la ville.', prix: 250, img: 'cathedrale', w: 1400, h: 686, format: 'large' },
    { id: 'eclosion', n: 'Éclosion', d: 'Une fleur qui éclate en gris, rose et blanc.', prix: null, img: 'eclosion', w: 577, h: 695, format: 'portrait' },
    { id: 'violons', n: 'Les violons', d: 'Deux vrais violons et leurs archets sur fond noir, éclaboussés de bleu, de vert et de violet. Toile en relief.', prix: 480, img: 'violons', w: 1400, h: 1103, format: 'paysage' },
    { id: 'papillon', n: 'Le papillon', d: 'Un grand papillon jaune et rose en relief, fait de matières et de pièces assemblées sur fond vert.', prix: 280, img: 'papillon', w: 1400, h: 1385, format: 'carre' }
  ];

  var euros = function (n) { return n.toLocaleString('fr-FR') + ' €'; };
  var parId = {}; TOILES.forEach(function (t) { parId[t.id] = t; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- ouverture : les toiles defilent ---------- */
  var defile = $('.defile'), puces = $('.puces'), courant = 0, minuteur;
  defile.innerHTML = TOILES.map(function (t, i) {
    return '<div class="diapo' + (i ? '' : ' active') + '" data-i="' + i + '"><div class="flou" style="background-image:url(photos/' + t.img + '-720.webp)"></div>' +
      '<div class="cadre"><img src="photos/' + t.img + '-1400.webp" alt="' + esc(t.n) + ', toile d\'Eric Stiévenard"' + (i ? ' loading="lazy"' : '') + ' width="' + t.w + '" height="' + t.h + '"></div></div>';
  }).join('');
  puces.innerHTML = TOILES.map(function (t, i) { return '<button type="button" role="tab" aria-selected="' + !i + '" aria-label="' + esc(t.n) + '" data-i="' + i + '"></button>'; }).join('');
  function montrer(i) {
    courant = (i + TOILES.length) % TOILES.length;
    $$('.diapo', defile).forEach(function (d, k) { d.classList.toggle('active', k === courant); });
    $$('button', puces).forEach(function (b, k) { b.setAttribute('aria-selected', String(k === courant)); });
    var t = TOILES[courant];
    $('.l-titre').textContent = t.n;
    $('.l-prix').textContent = t.prix ? euros(t.prix) + ' · pièce unique' : 'Pièce unique';
  }
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lancer() { clearInterval(minuteur); if (!calme) minuteur = setInterval(function () { montrer(courant + 1); }, 5500); }
  puces.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { montrer(+b.dataset.i); lancer(); } });
  defile.addEventListener('click', function (e) { if (e.target.tagName === 'IMG') voir(TOILES[courant]); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(minuteur); else lancer(); });
  /* La toile prend toute la place libre, sans jamais passer sur le texte ni la legende. */
  var ouverture = $('.ouverture'), texte = $('.ouverture-texte'), legende = $('.legende');
  function placer() {
    var o = ouverture.getBoundingClientRect(), t = texte.getBoundingClientRect(), l = legende.getBoundingClientRect();
    var etroit = innerWidth <= 900, marge = Math.max(24, (o.width - 1240) / 2), st = ouverture.style;
    if (etroit) {
      st.setProperty('--c-haut', '24px'); st.setProperty('--c-gauche', '24px'); st.setProperty('--c-droite', '24px');
      st.setProperty('--c-bas', Math.round(o.bottom - t.top + 28) + 'px');
    } else {
      st.setProperty('--c-haut', '48px'); st.setProperty('--c-droite', Math.round(marge) + 'px');
      st.setProperty('--c-gauche', Math.round(t.right - o.left + 56) + 'px');
      st.setProperty('--c-bas', Math.round(o.bottom - l.top + 32) + 'px');
    }
  }
  placer();
  addEventListener('resize', placer);
  if (document.fonts) document.fonts.ready.then(placer);
  montrer(0); lancer();

  /* ---------- accrochage ---------- */
  var mur = $('#accrochage');
  mur.innerHTML = TOILES.map(function (t) {
    var bas = t.prix
      ? '<span class="prix">' + euros(t.prix) + '</span><button class="ajouter" type="button" data-id="' + t.id + '">Acheter</button>'
      : '<span class="prix">Prix sur demande</span><a class="ajouter lien" href="#contact" data-sujet="' + esc(t.n) + '">Me contacter</a>';
    return '<article class="oeuvre ' + t.format + '" data-id="' + t.id + '">' +
      '<button class="toile" type="button" aria-label="Voir « ' + esc(t.n) + ' » en grand"><img src="photos/' + t.img + '-720.webp" alt="' + esc(t.n) + ', toile d\'Eric Stiévenard" loading="lazy" width="' + t.w + '" height="' + t.h + '"></button>' +
      '<div class="cartel"><h3>' + esc(t.n) + '</h3><p>' + esc(t.d) + '</p><p class="unique">Pièce unique, signée</p>' +
      '<div class="bas">' + bas + '</div></div></article>';
  }).join('');

  mur.addEventListener('click', function (e) {
    var a = e.target.closest('.ajouter');
    if (a && a.dataset.id) { ajouter(a.dataset.id); return; }
    if (a && a.dataset.sujet) { var m = $('.form-contact').msg; m.value = 'Bonjour, je suis intéressé(e) par la toile « ' + a.dataset.sujet + ' ». Quel est son prix ?'; return; }
    var v = e.target.closest('.toile');
    if (v) voir(parId[v.closest('.oeuvre').dataset.id]);
  });

  /* ---------- visionneuse ---------- */
  var vis = $('.visionneuse');
  function voir(t) { var i = $('img', vis); i.src = 'photos/' + t.img + '-1400.webp'; i.alt = t.n; vis.hidden = false; $('.fermer', vis).focus(); }
  vis.addEventListener('click', function (e) { if (e.target !== $('img', vis)) vis.hidden = true; });

  /* ---------- panier (une toile = un exemplaire) ---------- */
  var CLE = 'es-panier-1';
  var panier = [];
  try { panier = JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { panier = []; }
  panier = panier.filter(function (id) { return parId[id] && parId[id].prix; });
  var sauver = function () { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {} };

  function ajouter(id) {
    if (panier.indexOf(id) < 0) { panier.push(id); sauver(); toast('« ' + parId[id].n + ' » est dans votre panier'); }
    rendre(); ouvrir(true);
  }

  var form = $('.commande');
  function rendre() {
    var n = panier.length, p = $('.point');
    p.hidden = !n; p.textContent = n;
    $$('.ajouter[data-id]').forEach(function (b) { var dedans = panier.indexOf(b.dataset.id) > -1; b.textContent = dedans ? 'Dans le panier' : 'Acheter'; b.classList.toggle('dedans', dedans); });
    $('.vide').hidden = !!n; form.hidden = !n;
    $('.lignes').innerHTML = panier.map(function (id) {
      var t = parId[id];
      return '<li class="art"><img src="photos/' + t.img + '-720.webp" alt=""><div><b>' + esc(t.n) + '</b><small>Pièce unique</small><button type="button" class="retirer" data-retirer="' + id + '">Retirer</button></div><span class="montant">' + euros(t.prix) + '</span></li>';
    }).join('');
    $('.prix-colis').textContent = euros(COLIS) + ' par toile, emballage soigné';
    var colis = form.mode.value === 'colis';
    $$('.si-colis', form).forEach(function (l) { l.hidden = !colis; });
    var st = panier.reduce(function (s, id) { return s + parId[id].prix; }, 0);
    var liv = colis ? COLIS * n : 0;
    $('.t-toiles').textContent = euros(st);
    $('.t-livraison').textContent = liv ? euros(liv) : 'Gratuit';
    $('.t-total').textContent = euros(st + liv);
    $('.payer').textContent = 'Payer ' + euros(st + liv);
  }
  $('.lignes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-retirer]'); if (!b) return;
    panier = panier.filter(function (id) { return id !== b.dataset.retirer; }); sauver(); rendre();
  });
  form.addEventListener('change', rendre);

  function fenetre(texte) { $('.fenetre-texte').textContent = texte; $('.fenetre').hidden = false; $('.fenetre .btn').focus(); }
  $('.fenetre .btn').addEventListener('click', function () { $('.fenetre').hidden = true; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var alerte = $('.alerte'), manque = [];
    if (!form.nom.value.trim()) manque.push('votre nom');
    if (form.tel.value.replace(/\D/g, '').length < 9) manque.push('votre téléphone');
    if (!/^\S+@\S+\.\S+$/.test(form.email.value.trim())) manque.push('votre e-mail');
    if (form.mode.value === 'colis' && !form.adresse.value.trim()) manque.push('votre adresse');
    if (form.mode.value === 'colis' && !form.ville.value.trim()) manque.push('votre code postal et ville');
    alerte.hidden = !manque.length;
    if (manque.length) { alerte.textContent = 'Il manque ' + manque.join(', ') + '.'; return; }
    fenetre("Sur le vrai site, votre client paierait ici par carte. L'argent arriverait sur votre compte, et vous recevriez la commande par e-mail avec son adresse de livraison. Rien n'a été envoyé et aucun paiement n'a été demandé.");
  });

  $('.form-contact').addEventListener('submit', function (e) {
    e.preventDefault();
    fenetre("Sur le vrai site, ce message vous arriverait par e-mail et en notification sur votre téléphone. Rien n'a été envoyé.");
  });

  /* ---------- tiroir ---------- */
  var tiroir = $('.tiroir'), voile = $('.voile');
  function ouvrir(o) {
    tiroir.classList.toggle('ouvert', o); tiroir.setAttribute('aria-hidden', String(!o)); voile.hidden = !o;
    document.body.style.overflow = o ? 'hidden' : '';
    if (o) $('.fermer', tiroir).focus();
  }
  $('.btn-panier').addEventListener('click', function () { ouvrir(true); });
  $('.fermer', tiroir).addEventListener('click', function () { ouvrir(false); });
  voile.addEventListener('click', function () { ouvrir(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $('.fenetre').hidden = true; vis.hidden = true; ouvrir(false); } });

  var tt;
  function toast(t) { var el = $('.toast'); el.textContent = t; el.classList.add('vu'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('vu'); }, 1800); }

  /* ---------- apparition douce ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('vu'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.oeuvre, .atelier figure, .atelier-texte, .trois > div').forEach(function (el) { el.classList.add('apparait'); io.observe(el); });
  }

  rendre();
})();
