/* 地热能源站 · 交互脚本 */
(function () {
  "use strict";

  /* 导航当前页高亮 */
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var base = href.split("/").pop();
    if (base === path) a.classList.add("active");
    else if (path === "" && base === "index.html") a.classList.add("active");
  });

  /* 滚动渐入 */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("on");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("on"); });
  }

  /* 数字滚动 */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (isNaN(target)) return;
    var dur = 1400, start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          animateCount(en.target);
          io2.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-count]").forEach(function (el) { io2.observe(el); });
  }

  /* 滚动进度条 + 回到顶部 + 首屏视差 */
  var bar = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  var heroImg = document.querySelector(".hero-bg img");
  var pageImgs = document.querySelectorAll(".page-hero img.pg-bg");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var doc = document.documentElement;
    if (bar) {
      var max = doc.scrollHeight - doc.clientHeight;
      var p = max > 0 ? y / max : 0;
      bar.style.width = (p * 100).toFixed(2) + "%";
    }
    if (toTop) toTop.classList.toggle("show", y > 600);
    if (heroImg && y < window.innerHeight * 1.3) {
      heroImg.style.transform = "translateY(" + (y * 0.14) + "px) scale(1.08)";
    }
    pageImgs.forEach(function (img) {
      var top = img.getBoundingClientRect().top + y;
      if (y > top - window.innerHeight && y < top + window.innerHeight) {
        img.style.transform = "translateY(" + ((y - top) * 0.1) + "px) scale(1.06)";
      }
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
