const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

// Fix Stripe apiVersion
content = content.replace(
  "stripeClient = new Stripe(key, { apiVersion: '2023-10-16' });",
  "stripeClient = new Stripe(key, { apiVersion: '2025-01-27.acacia' as any });"
);

// Fix LinkedIn code type
content = content.replace(
  "code: code,",
  "code: code as string,"
);

fs.writeFileSync('server.ts', content);
