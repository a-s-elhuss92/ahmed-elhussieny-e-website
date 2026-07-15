const fs = require('fs');
let content = fs.readFileSync('src/components/MercedesSystems.tsx', 'utf8');

const simulateIds = {
  powertrain: 'maf',
  cooling: 'fuse_1',
  lubrication: 'relay_main',
  airmatic: 'relay_fuel',
  "4matic": 'battery',
  comand: 'relay_main',
  distronic: 'injector_1'
};

const images = {
  powertrain: 'https://images.unsplash.com/photo-1605556272370-d011929bd959?q=80&w=2000&auto=format&fit=crop',
  cooling: 'https://images.unsplash.com/photo-1549449174-8b548b8849b2?q=80&w=2000&auto=format&fit=crop',
  lubrication: 'https://images.unsplash.com/photo-1507722956910-18e3dd56a57c?q=80&w=2000&auto=format&fit=crop',
  airmatic: 'https://images.unsplash.com/photo-1541899127883-9b24fbab3ba1?q=80&w=2000&auto=format&fit=crop',
  "4matic": 'https://images.unsplash.com/photo-1550993077-d64e9a56a640?q=80&w=2000&auto=format&fit=crop',
  comand: 'https://images.unsplash.com/photo-1605561005111-e63d489b0933?q=80&w=2000&auto=format&fit=crop',
  distronic: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=2000&auto=format&fit=crop'
};

for (const [id, simId] of Object.entries(simulateIds)) {
  const re = new RegExp(`id: "${id}",([\\s\\S]*?)image:\\s*".*?"`, 'g');
  content = content.replace(re, (match, p1) => {
    return `id: "${id}",${p1}image:\n      "${images[id]}",\n    simulateComponentId: "${simId}"`;
  });
}

fs.writeFileSync('src/components/MercedesSystems.tsx', content);
