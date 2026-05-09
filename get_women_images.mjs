import fs from 'fs';

const fetchUrls = async () => {
    const queries = ['women pants', 'silk slip dress', 'satin evening gown'];
    let output = '';
    for (const q of queries) {
        try {
            const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(q)}&per_page=1`);
            const data = await resp.json();
            if (data.results && data.results.length > 0) {
                output += `${q}: ${data.results[0].urls.regular}\n`;
            } else {
                output += `${q}: Not found\n`;
            }
        } catch (e) {
            console.error(`Error fetching for ${q}:`, e.message);
        }
    }
    console.log(output);
};

fetchUrls();
