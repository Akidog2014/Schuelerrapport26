const CACHE_NAME = "schuelerrapport-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./service-worker.js"
];


/* =========================================================
   INSTALLATION
   ========================================================= */

self.addEventListener(
  "install",
  event => {

    event.waitUntil(

      caches
        .open(CACHE_NAME)
        .then(cache => {

          return cache.addAll(
            APP_FILES
          );

        })
        .then(() => {

          return self.skipWaiting();

        })

    );

  }
);


/* =========================================================
   AKTIVIERUNG
   ========================================================= */

self.addEventListener(
  "activate",
  event => {

    event.waitUntil(

      caches
        .keys()
        .then(cacheNames => {

          return Promise.all(

            cacheNames
              .filter(
                cacheName =>
                  cacheName !== CACHE_NAME
              )
              .map(
                cacheName =>
                  caches.delete(cacheName)
              )

          );

        })
        .then(() => {

          return self.clients.claim();

        })

    );

  }
);


/* =========================================================
   OFFLINE / FETCH
   ========================================================= */

self.addEventListener(
  "fetch",
  event => {

    /*
     * Nur GET-Anfragen behandeln.
     */
    if (
      event.request.method !== "GET"
    ) {

      return;

    }


    event.respondWith(

      caches
        .match(event.request)
        .then(cachedResponse => {

          /*
           * Datei ist bereits im Cache.
           */
          if (cachedResponse) {

            return cachedResponse;

          }


          /*
           * Datei noch nicht im Cache.
           * Netzwerk versuchen.
           */
          return fetch(event.request);

        })

    );

  }
);
