/* 자동 생성(vite.config.ts offlineCache) — 직접 고치지 마세요 */
const CACHE = "dcov2-12011350"
const FILES = ["./","./index.html","./favicon.ico","./favicon.svg","./assets/index-zbPVuQe4.js","./assets/Giants-Bold-C7tBkz-r.woff2","./assets/Giants-Regular-BfM8-PQo.woff2","./assets/GmarketSansBold.subset-C6o9itU-.woff2","./assets/GmarketSansMedium.subset-Cm6MDECE.woff2","./assets/PretendardVariable-CJuje-Rk.woff2","./assets/ad1-CNvKymFC.webp","./assets/ad2-CJ33GTBb.webp","./assets/ad3-lLQN2wgG.webp","./assets/ad4-JKmUA67b.webp","./assets/ad5-DdMZRTkp.webp","./assets/ad6-B9vgNfSM.webp","./assets/ad7-ChACk79n.webp","./assets/ad9-BsKZQ59a.webp","./assets/cannabis-BfQ2go3N.webp","./assets/dong_police-CCQloJXA.webp","./assets/ecstasy-CHYvqVt-.webp","./assets/flyer-IDhFW5Vw.webp","./assets/flyer-crease-DMkE2HHb.webp","./assets/hero-XJpdAHTw.webp","./assets/index-BiZwNVFw.css","./assets/jelly-Bo93WF1P.webp","./assets/lsd-B24-K9FD.webp","./assets/meth-DEHznXXa.webp","./assets/rainbow-M205DRgw.webp","./assets/room-BeFSzIMk.webp","./assets/sol_detective-YzCKX_MQ.webp","./assets/table-pbDevbL5.webp","./assets/thumb-BsaKjp6X.webp","./assets/tile-event-CoM2i04f.webp","./assets/tile-live-ssq0SzVg.webp","./assets/tile-mini-CDKWAnDO.webp","./assets/tile-powerball-EwhJdBk_.webp","./assets/tile-slot-CRR5BboK.webp","./assets/tile-sports-3kUYkaFy.webp","./assets/vip-poster-Bru5C0Ia.webp","./assets/vite-BipodSl7.svg"]
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('dcov2-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  if (req.mode === 'navigate') {
    // 화면: 인터넷 먼저, 3초 넘거나 끊겼으면 저장본
    e.respondWith(
      new Promise((resolve) => {
        let done = false
        const fallback = () => caches.match('./index.html').then((r) => r || caches.match('./'))
        const t = setTimeout(() => { if (!done) { done = true; resolve(fallback()) } }, 3000)
        fetch(req)
          .then((res) => {
            if (done) return
            done = true; clearTimeout(t)
            if (res.ok) caches.open(CACHE).then((c) => c.put('./index.html', res.clone()))
            resolve(res)
          })
          .catch(() => { if (!done) { done = true; clearTimeout(t); resolve(fallback()) } })
      }),
    )
    return
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
      return res
    })),
  )
})
