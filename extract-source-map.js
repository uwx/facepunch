var fs = require('fs-extra');
var out = JSON.parse(fs.readFileSync('proc.json', 'utf8'));

(async () => {
  const keys = Object.keys(out);
  const big = {};
  
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const v = out[k];
    const f = k.slice('webpack:///'.length).replace(/[\?<>:\*\|":]/g, '_');
    if (!f) {
      big[k] = v;
      continue;
    }
    await fs.outputFile(f, v);
    console.log(k);
  }
  
  await fs.writeFile('___decompresults.json', JSON.stringify(big, null, 1));
})();