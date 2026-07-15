const fs = require('fs');
let content = fs.readFileSync('src/components/MercedesSystems.tsx', 'utf8');

content = content.replace(
  '  const [activeSystem, setActiveSystem] = useState(SYSTEMS[0]);',
  '  const [activeSystem, setActiveSystem] = useState(SYSTEMS[0]);\n  const [isModalOpen, setIsModalOpen] = useState(false);'
);

// We should also check for `setIsModalOpen` inside the `EditableImage` overlay to make sure it's there.
fs.writeFileSync('src/components/MercedesSystems.tsx', content);
