/* ==========================================================================
   عيادة الحكيم عبد العزيز م — عامل الخدمة (PWA)
   استراتيجية: cache-first للأصول، network-first لصفحات التنقل،
   مع الرجوع إلى النسخة المخزنة عند انقطاع الاتصال.
   ========================================================================== */

var CACHE_NAME = "hakim-clinic-v1.1.24";

var PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/app.css",
  "./assets/js/data.js",
  "./assets/js/app.js",
  "./assets/fonts/cairo-arabic.woff2",
  "./assets/fonts/cairo-latin.woff2",
  "./assets/fonts/readex-arabic.woff2",
  "./assets/fonts/readex-latin.woff2",
  "./assets/icons/icon-16.png",
  "./assets/icons/icon-32.png",
  "./assets/icons/icon-180.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-1024.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/maskable-512.png",
  "./assets/img/clinic-logo.jpg",
  "./assets/img/business-card.jpg",
  "./assets/img/og-share.jpg",
  "./assets/img/services/consultation.jpg",
  "./assets/img/services/consultation-phototherapy-1.jpg",
  "./assets/img/services/consultation-phototherapy-2.jpg",
  "./assets/img/services/cryolipolyse.jpg",
  "./assets/img/services/hydrafacial.jpg",
  "./assets/img/services/laser-soprano.jpg",
  "./assets/img/services/cosmetic-led.jpg",
  "./assets/img/services/cosmetic-fractional-laser.jpg",
  "./assets/img/services/cosmetic-q-switch.jpg",
  "./assets/img/services/filler-botox.jpg",
  "./assets/img/services/prp-hair.jpg",
  "./assets/img/services/hair-trichoscope.jpg",
  "./assets/img/services/mesotherapy.jpg",
  "./assets/img/services/surgery.jpg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        // نُخزّن الأصول واحدًا تلو الآخر بدل addAll المتوازي، لأن الخادم
        // المحلي أحادي الخيط وقد تتعثر بعض الطلبات المتزامنة. فشل أصل
        // واحد لا يمنع تثبيت عامل الخدمة ولا يمنع تخزين بقية الأصول.
        return PRECACHE.reduce(function (chain, url) {
          return chain.then(function () {
            var request = new Request(url, { cache: "reload" });
            return fetch(request)
              .then(function (response) {
                if (!response || !response.ok) return null;
                return cache.put(request, response);
              })
              .catch(function () {
                return null;
              });
          });
        }, Promise.resolve());
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key !== CACHE_NAME) return caches.delete(key);
          return null;
        }));
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // صفحات التنقل: الشبكة أولًا ثم النسخة المخزنة
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          // لا نخزّن صفحات الخطأ (مثل 502) حتى لا نفسد نسخة العمل دون اتصال.
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(request, copy);
            });
            return response;
          }
          return caches.match(request)
            .then(function (cached) {
              return cached || caches.match("./index.html");
            })
            .then(function (cached) {
              return cached || response;
            });
        })
        .catch(function () {
          return caches.match(request).then(function (cached) {
            return cached || caches.match("./index.html");
          });
        })
    );
    return;
  }

  // الأصول: المخزن أولًا مع تحديث في الخلفية
  event.respondWith(
    caches.match(request).then(function (cached) {
      var network = fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(request, copy);
            });
          }
          return response;
        })
        .catch(function () {
          return cached;
        });

      return cached || network;
    })
  );
});
