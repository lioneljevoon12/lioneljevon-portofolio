# lioneljevon-portofolio
Portofolio


## SEO

Situs ini statis (tanpa build step). Konten proyek, pengalaman, dan sertifikasi dirender oleh JavaScript dari `assets/js/*-data.js`,
jadi ada skrip kecil (tanpa dependency) yang menyalin versinya ke HTML agar terbaca crawler (JSON-LD `ItemList` + fallback `<noscript>`)
dan membuat `sitemap.xml`. Jalankan setiap kali data berubah:

```
node scripts/build-seo.js
```

Domain kanonis diatur lewat konstanta `BASE` di `scripts/build-seo.js` dan string `https://lioneljevon-portofolio.vercel.app`
di `robots.txt` serta tag canonical/OG tiap halaman.
