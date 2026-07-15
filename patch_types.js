const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf8');

content = content.replace(/export interface CompetitionItem \{([\s\S]*?)\}/, `export interface CompetitionItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  description: string;
  achievements?: string[];
  imagePath?: string;
  github?: string;
  linkedin?: string;
  feedback?: string;
  technicalChallenges?: string[];
  awardCertificateUrl?: string;
}`);

fs.writeFileSync('src/types.ts', content);
