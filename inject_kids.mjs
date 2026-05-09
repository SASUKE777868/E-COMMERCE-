import fs from 'fs';

let content = fs.readFileSync('client/src/pages/explore.tsx', 'utf-8');
const snippet = fs.readFileSync('kids_data_snippet.ts', 'utf-8');

// 1. Add state activeKidsCategory
content = content.replace(
    /const \[activeWomenCategory, setActiveWomenCategory\] = useState\("All"\);/,
    `const [activeWomenCategory, setActiveWomenCategory] = useState("All");\n    const [activeKidsCategory, setActiveKidsCategory] = useState("All");`
);

// 2. Add kidsCategories, kidsProductsData right after womenCategories
content = content.replace(
    /const womenCategories = \["All", "Shirts", "Pants", "T-Shirts", "Dresses", "Outerwear", "Cosmetics", "Watches", "Swimwear"\];/,
    `const womenCategories = ["All", "Shirts", "Pants", "T-Shirts", "Dresses", "Outerwear", "Cosmetics", "Watches", "Swimwear"];\n\n    ${snippet}`
);

// 3. Add filteredKidsProducts right after filteredWomenProducts
content = content.replace(
    /        return womenProductsData\.filter\(\(p\) => p\.category === activeWomenCategory\);\n    \}, \[activeWomenCategory\]\);/,
    `        return womenProductsData.filter((p) => p.category === activeWomenCategory);\n    }, [activeWomenCategory]);\n\n    const filteredKidsProducts = useMemo(() => {\n        if (activeKidsCategory === "All") return kidsProductsData;\n        return kidsProductsData.filter((p) => p.category === activeKidsCategory);\n    }, [activeKidsCategory]);`
);

// 4. Add KIDSWEAR Tab Trigger
content = content.replace(
    /<TabsList className="bg-white\/5 border border-white\/10 p-1 rounded-full w-full md:w-auto grid grid-cols-2">/,
    `<TabsList className="bg-white/5 border border-white/10 p-1 rounded-full w-full md:w-auto grid grid-cols-3">`
);
content = content.replace(
    /                                    Womenswear\n                                <\/TabsTrigger>/,
    `                                    Womenswear\n                                </TabsTrigger>\n                                <TabsTrigger\n                                    value="kids"\n                                    className="rounded-full px-8 py-2.5 text-xs font-bold tracking-[0.2em] uppercase data-[state=active]:bg-white data-[state=active]:text-black transition-all"\n                                >\n                                    Kidswear\n                                </TabsTrigger>`
);

// 5. Add Kids TabsContent
content = content.replace(
    /                        <\/TabsContent>\n                    <\/Tabs>/,
    `                        </TabsContent>\n\n                        <TabsContent value="kids" className="mt-0 outline-none">\n                            {/* Kids Filters */}\n                            <div className="flex gap-3 overflow-x-auto pb-6 mb-8 mt-2 scrollbar-hide w-full max-w-[100vw]">\n                                {kidsCategories.map((cat) => (\n                                    <button\n                                        key={cat}\n                                        onClick={() => setActiveKidsCategory(cat)}\n                                        className={\`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap transition-all duration-300 \${activeKidsCategory === cat\n                                            ? "bg-white text-black shadow-lg shadow-white/10"\n                                            : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"\n                                            }\`}\n                                    >\n                                        {cat}\n                                    </button>\n                                ))}\n                            </div>\n\n                            <div className="mb-16">\n                                {renderProductGrid(filteredKidsProducts)}\n                            </div>\n                        </TabsContent>\n                    </Tabs>`
);

fs.writeFileSync('client/src/pages/explore.tsx', content);
console.log('Successfully injected Kids section into explore.tsx');
