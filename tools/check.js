const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let m, i=0, bad=0;
while ((m = re.exec(html))) {
  i++;
  const code = m[1];
  if (!code.trim()) continue;
  try { new Function(code); console.log('script', i, 'OK, chars', code.length); }
  catch(e) { bad++; console.log('script', i, 'SYNTAX ERROR:', e.message); }
}
console.log('total scripts:', i, 'errors:', bad);
