const fs = require('fs');
const path = require('path');

for (const name of fs.readdirSync(__dirname)) {
  if (!name.endsWith('.b64')) continue;
  const target = path.join(__dirname, name.slice(0, -4));
  fs.writeFileSync(target, Buffer.from(fs.readFileSync(path.join(__dirname, name), 'utf8'), 'base64'));
  console.log('decoded', path.basename(target));
}
