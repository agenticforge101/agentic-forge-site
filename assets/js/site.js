/*
  Mira by Agentic Forge
  Small progressive enhancements. The page works without this file:
  the nav shows as plain links and the videos use the browser's own controls.
*/
(function () {
  'use strict';

  var doc = document;
  // Preserve incoming links from the earlier single-page portfolio.
  function followPortfolioLink() {
    if (/^#(evaluation|robotics|services|skills)$/.test(location.hash)) {
      location.replace('portfolio.html' + location.hash);
    }
  }
  followPortfolioLink();
  window.addEventListener('hashchange', followPortfolioLink);

  // With no JS, the same links jump to the working contact button.
  var booking = doc.getElementById('book');
  if (booking) {
    doc.querySelectorAll('a[href="#book"]').forEach(function (link) {
      link.href = booking.href;
    });
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: show a hairline once the page has scrolled ---------------------- */

  var header = doc.querySelector('.site-header');
  var ticking = false;

  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  }

  if (header) {
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
    updateHeader();
  }

  /* Header CTA: goes green once the hero button has scrolled out of view ---- */

  var heroCta = doc.querySelector('[data-hero-cta]');
  var headerCta = doc.querySelector('.header-cta');

  if (heroCta && headerCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      headerCta.classList.toggle('is-primary', !entries[0].isIntersecting);
    }, { rootMargin: '-72px 0px 0px 0px' }).observe(heroCta);
  }

  /* Mobile menu ------------------------------------------------------------- */

  var menuBtn = doc.querySelector('.menu-btn');
  var nav = doc.getElementById('site-nav');

  function menuIsOpen() {
    return menuBtn.getAttribute('aria-expanded') === 'true';
  }

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    doc.documentElement.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function (event) {
      setMenu(!menuIsOpen());
      if (menuIsOpen() && event.detail === 0) nav.querySelector('a').focus();
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuIsOpen()) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
    });

    doc.addEventListener('focusin', function (event) {
      if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (menuIsOpen() && window.innerWidth >= 960) setMenu(false);
    });
  }

  /* Demo videos ------------------------------------------------------------- */

  var players = Array.prototype.slice.call(doc.querySelectorAll('.player'));

  function parts(player) {
    return {
      video: player.querySelector('video'),
      cover: player.querySelector('.player-cover')
    };
  }

  function pauseOthers(video) {
    players.forEach(function (other) {
      var candidate = other.querySelector('video');
      if (candidate && candidate !== video && !candidate.paused) candidate.pause();
    });
  }

  // Start a demo, optionally from a given second.
  function startDemo(player, seconds) {
    var p = parts(player);
    if (!p.video) return;

    pauseOthers(p.video);
    if (p.cover) p.cover.hidden = true;
    p.video.controls = true;

    if (typeof seconds === 'number' && !isNaN(seconds)) {
      if (p.video.readyState >= 1) {
        p.video.currentTime = seconds;
      } else {
        p.video.addEventListener('loadedmetadata', function () {
          p.video.currentTime = seconds;
        }, { once: true });
      }
    }

    // play() is called straight from the click so Safari allows sound.
    var started = p.video.play();
    if (started && typeof started.catch === 'function') started.catch(function () {});
    p.video.focus({ preventScroll: true });
  }

  players.forEach(function (player) {
    var p = parts(player);
    if (!p.video || !p.cover) return;

    // Swap the browser's controls for one clear play button until playback starts.
    p.video.controls = false;
    p.cover.hidden = false;

    p.cover.addEventListener('click', function () {
      startDemo(player, 0);
    });

    // Native controls can also resume a paused video.
    p.video.addEventListener('play', function () {
      if (!p.video.paused) pauseOthers(p.video);
    });

    // Back to the poster when a demo finishes.
    p.video.addEventListener('ended', function () {
      p.video.controls = false;
      p.cover.hidden = false;
      p.video.load();
    });
  });

  /* "Watch from 0:29" links: jump a demo to that moment --------------------- */

  Array.prototype.forEach.call(doc.querySelectorAll('[data-seek]'), function (link) {
    link.addEventListener('click', function (event) {
      var player = doc.querySelector('.player[data-demo="' + link.getAttribute('data-demo') + '"]');
      if (!player) return;

      event.preventDefault();
      player.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      startDemo(player, parseFloat(link.getAttribute('data-seek')));
    });
  });
})();
