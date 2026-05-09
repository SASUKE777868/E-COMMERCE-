import fs from 'fs';
const fetchUrls = async () => {
    const queries = ['cropped leather jacket women', 'women white blouse', 'foundation cosmetics', 'rose gold watch women'];
    let output = '';
    for (const q of queries) {
        const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(q)}&per_page=1`);
        const data = await resp.json();
        if (data.results && data.results.length > 0) {
            output += `${q}: ${data.results[0].urls.regular}\n`;
        }
    }
    fs.writeFileSync('urls_replacement_womens.txt', output);
};
fetchUrls();
