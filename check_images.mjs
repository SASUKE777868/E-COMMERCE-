import fs from 'fs';
import https from 'https';
import http from 'http';

const checkUrl = (url) => {
    return new Promise((resolve) => {
        const lib = url.startsWith('https') ? https : http;
        const req = lib.get(url, (res) => {
            resolve({ url, status: res.statusCode });
        }).on('error', (err) => {
            resolve({ url, status: 'error', error: err.message });
        });
        // Timeout
        req.setTimeout(5000, () => {
            req.destroy();
            resolve({ url, status: 'timeout' });
        });
    });
};

const main = async () => {
    const fileContent = fs.readFileSync('client/src/pages/explore.tsx', 'utf-8');
    const urlRegex = /img:\s*"([^"]+)"/g;
    let match;
    const urls = [];
    while ((match = urlRegex.exec(fileContent)) !== null) {
        urls.push(match[1]);
    }

    console.log(`Found ${urls.length} images to check.`);

    const results = await Promise.all(urls.map(url => checkUrl(url)));

    const broken = results.filter(r => r.status >= 400 || r.status === 'error' || r.status === 'timeout');

    if (broken.length > 0) {
        console.log('Broken images found:');
        console.log(JSON.stringify(broken, null, 2));
    } else {
        console.log('All images are working properly!');
    }
};

main();
