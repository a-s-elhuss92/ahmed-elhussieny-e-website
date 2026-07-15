const fs = require('fs');
let blueprint = JSON.parse(fs.readFileSync('firebase-blueprint.json', 'utf8'));

blueprint.collections.courses.schema.properties.trailerUrl = {
  "type": "string"
};

fs.writeFileSync('firebase-blueprint.json', JSON.stringify(blueprint, null, 2));
