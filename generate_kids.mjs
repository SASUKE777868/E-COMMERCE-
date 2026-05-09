import fs from 'fs';

const categories = [
    { name: 'Shirts', query: 'kids shirts clothing' },
    { name: 'Pants', query: 'kids pants clothing' },
    { name: 'Outerwear', query: 'kids coats jackets' },
    { name: 'Dresses', query: 'kids dresses clothing' },
    { name: 'Shoes', query: 'kids shoes sneakers' }
];

const fetchProducts = async () => {
    let products = [];
    let idCounter = 100;

    for (const cat of categories) {
        console.log(`Fetching ${cat.name}...`);
        try {
            const resp = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(cat.query)}&per_page=20`);
            const data = await resp.json();

            if (data.results) {
                for (let i = 0; i < Math.min(20, data.results.length); i++) {
                    const result = data.results[i];
                    // Random price between $25 and $85
                    const price = Math.floor(Math.random() * 60) + 25;

                    products.push({
                        id: idCounter++,
                        name: `Kids ${cat.name} Style ${i + 1}`,
                        price: `$${price}`,
                        category: cat.name,
                        img: `${result.urls.regular}`
                    });
                }
            }
        } catch (e) {
            console.error(`Error fetching ${cat.name}:`, e);
        }
    }

    // Format output
    let tsxOutput = `const kidsCategories = ["All", "Shirts", "Pants", "Outerwear", "Dresses", "Shoes"];\n\n`;
    tsxOutput += `    const kidsProductsData = [\n`;
    for (const p of products) {
        tsxOutput += `        { id: ${p.id}, name: "${p.name}", price: "${p.price}", category: "${p.category}", img: "${p.img}" },\n`;
    }
    tsxOutput += `    ];\n`;

    fs.writeFileSync('kids_data_snippet.ts', tsxOutput);
    console.log(`Generated ${products.length} products.`);
};

fetchProducts();
