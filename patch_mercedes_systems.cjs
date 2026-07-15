const fs = require('fs');
let content = fs.readFileSync('src/components/MercedesSystems.tsx', 'utf8');

const importStatement = `
import imgPowertrain from "../assets/images/mb_powertrain_1783699651134.jpg";
import imgThermal from "../assets/images/mb_thermal_1783699666587.jpg";
import imgLubrication from "../assets/images/mb_lubrication_1783699681991.jpg";
import imgAirmatic from "../assets/images/mb_airmatic_1783699694619.jpg";
import img4Matic from "../assets/images/mb_4matic_1783699709301.jpg";
import imgComand from "../assets/images/mb_comand_1783699722302.jpg";
`;

content = content.replace('import EditableImage from "./EditableImage";', 'import EditableImage from "./EditableImage";\n' + importStatement);

content = content.replace('image:\n      "https://images.unsplash.com/photo-1605556272370-d011929bd959?q=80&w=2000&auto=format&fit=crop",', 'image: imgPowertrain,');
content = content.replace('image:\n      "https://images.unsplash.com/photo-1549449174-8b548b8849b2?q=80&w=2000&auto=format&fit=crop",', 'image: imgThermal,');
content = content.replace('image:\n      "https://images.unsplash.com/photo-1507722956910-18e3dd56a57c?q=80&w=2000&auto=format&fit=crop",', 'image: imgLubrication,');
content = content.replace('image:\n      "https://images.unsplash.com/photo-1541899127883-9b24fbab3ba1?q=80&w=2000&auto=format&fit=crop",', 'image: imgAirmatic,');
content = content.replace('image:\n      "https://images.unsplash.com/photo-1550993077-d64e9a56a640?q=80&w=2000&auto=format&fit=crop",', 'image: img4Matic,');
content = content.replace('image:\n      "https://images.unsplash.com/photo-1605561005111-e63d489b0933?q=80&w=2000&auto=format&fit=crop",', 'image: imgComand,');

fs.writeFileSync('src/components/MercedesSystems.tsx', content);
