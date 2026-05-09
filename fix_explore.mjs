import fs from 'fs';

let code = fs.readFileSync('client/src/pages/explore.tsx', 'utf8');

// 1. Remove duplicate state
code = code.replace(
    'const [activeKidsCategory, setActiveKidsCategory] = useState("All");\n    const [activeKidsCategory, setActiveKidsCategory] = useState("All");',
    'const [activeKidsCategory, setActiveKidsCategory] = useState("All");'
);
code = code.replace(
    'const [activeKidsCategory, setActiveKidsCategory] = useState("All");\r\n    const [activeKidsCategory, setActiveKidsCategory] = useState("All");',
    'const [activeKidsCategory, setActiveKidsCategory] = useState("All");'
);

// 2. Remove duplicate tabs trigger
const trigger = `                                <TabsTrigger
                                    value="kids"
                                    className="rounded-full px-8 py-2.5 text-xs font-bold tracking-[0.2em] uppercase data-[state=active]:bg-white data-[state=active]:text-black transition-all"
                                >
                                    Kidswear
                                </TabsTrigger>`;
code = code.replace(trigger + '\n' + trigger, trigger);
code = code.replace(trigger + '\r\n' + trigger, trigger);

fs.writeFileSync('client/src/pages/explore.tsx', code);
