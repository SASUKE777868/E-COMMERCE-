import fs from 'fs';
const fetchUrls = async () => {
    let out = '';
    const r1 = await fetch('https://unsplash.com/napi/search/photos?query=bikini&per_page=3');
    const d1 = await r1.json();
    d1.results.forEach((r, i) => out += `Bikini ${i}: ${r.urls.regular}\n`);

    const r2 = await fetch('https://unsplash.com/napi/search/photos?query=swim+trunks+men&per_page=3');
    const d2 = await r2.json();
    d2.results.forEach((r, i) => out += `Trunks ${i}: ${r.urls.regular}\n`);

    fs.writeFileSync('urls.txt', out);
};
fetchUrls();
