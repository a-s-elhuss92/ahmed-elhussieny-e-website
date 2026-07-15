const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

content = content.replace('import React from "react";', 'import React, { useState } from "react";');

fs.writeFileSync('src/components/Hero.tsx', content);
