fetch('https://unsplash.com/napi/search/photos?query=bikini&per_page=3')
    .then(r => r.json())
    .then(d => {
        d.results.forEach((r, i) => console.log(`Bikini ${i + 1}: ${r.urls.small}`));
    });
fetch('https://unsplash.com/napi/search/photos?query=swim+trunks+men&per_page=2')
    .then(r => r.json())
    .then(d => {
        d.results.forEach((r, i) => console.log(`Trunks ${i + 1}: ${r.urls.small}`));
    });
