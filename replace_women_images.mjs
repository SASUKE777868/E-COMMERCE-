import fs from 'fs';

const execute = async () => {
    // 1. Fetch images
    const fetchImage = async (query) => {
        try {
            const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=1`);
            const data = await resp.json();
            if (data.results && data.results.length > 0) {
                return data.results[0].urls.regular;
            }
        } catch (e) {
            console.error(e);
        }
        return null;
    }

    const pantsUrl = await fetchImage('women pants');
    const silkUrl = await fetchImage('silk slip dress');
    const gownUrl = await fetchImage('satin evening gown');

    console.log('Pants:', pantsUrl);
    console.log('Silk:', silkUrl);
    console.log('Gown:', gownUrl);

    if (!pantsUrl || !silkUrl || !gownUrl) {
        console.error('Failed to get one or more URLs');
        return;
    }

    // 2. Read and replace
    let code = fs.readFileSync('client/src/pages/explore.tsx', 'utf8');

    code = code.replace(
        'photo-1539008835657-9e8e9680c956?w=600&q=80',
        pantsUrl.split('unsplash.com/')[1]
    );

    code = code.replace(
        'photo-1496747611176-843222e1e57c?w=600&q=80',
        silkUrl.split('unsplash.com/')[1]
    );

    code = code.replace(
        'photo-1566150905458-1bf1fc113f0d?w=600&q=80',
        gownUrl.split('unsplash.com/')[1]
    );

    fs.writeFileSync('client/src/pages/explore.tsx', code);
    console.log('Done replacement!');
};

execute();
