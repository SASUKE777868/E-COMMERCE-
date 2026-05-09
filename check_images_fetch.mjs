import fs from 'fs';

const main = async () => {
    const fileContent = fs.readFileSync('client/src/lib/products.ts', 'utf-8');
    const urlRegex = /img:\s*"([^"]+)"/g;
    let match;
    const urls = [];
    while ((match = urlRegex.exec(fileContent)) !== null) {
        let url = match[1];
        if (url.startsWith('/')) {
            url = `http://localhost:5000${url}`;
        }
        urls.push(url);
    }

    console.log(`Checking ${urls.length} images...`);
    const broken = [];
    for (const url of urls) {
        try {
            const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(3000) });
            if (!res.ok) {
                broken.push({ url, status: res.status });
            }
        } catch (e) {
            broken.push({ url, error: e.message });
        }
    }

    console.log('--- BROKEN URLS ---');
    broken.forEach(b => console.log(b.url));
    console.log('-------------------');
};

main();
