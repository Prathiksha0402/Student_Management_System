const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (entry.isFile() && full.endsWith('.jsx')) {
      results.push(full);
    }
  }
  return results;
}

function removeBlocks(text, keyword) {
  const lines = text.split(/\r?\n/);
  let out = [];
  let skip = false;
  let depth = 0;

  for (let line of lines) {
    if (!skip) {
      const trimmed = line.trim();
      if (trimmed.startsWith(keyword + ' ') || trimmed.startsWith(keyword + '{') || trimmed.startsWith(keyword + ' ')) {
        if (trimmed.startsWith(keyword + ' ') || trimmed.startsWith('interface ') || trimmed.startsWith('type ')) {
          const rest = trimmed.slice(keyword.length).trim();
          if (keyword === 'interface' || keyword === 'type') {
            if (rest.includes('{')) {
              skip = true;
              depth = (rest.match(/{/g) || []).length - (rest.match(/}/g) || []).length;
              if (depth <= 0) {
                skip = false;
              }
              continue;
            } else {
              continue;
            }
          }
        }
      }
    }

    if (skip) {
      const open = (line.match(/{/g) || []).length;
      const close = (line.match(/}/g) || []).length;
      depth += open - close;
      if (depth <= 0) {
        skip = false;
      }
      continue;
    }

    out.push(line);
  }

  return out.join('\n');
}

function transform(text) {
  let out = text;
  out = out.replace(/^import type .*;\r?$/gm, '');
  out = removeBlocks(out, 'interface');
  out = removeBlocks(out, 'type');
  out = out.replace(/\bas const\b/g, '');
  out = out.replace(/\s+as\s+[A-Za-z0-9_$.<>{}\[\]\| ]+/g, '');
  out = out.replace(/\buseState<[^>]+>/g, 'useState');
  out = out.replace(/\buseRef<[^>]+>/g, 'useRef');
  out = out.replace(/\buseCallback<[^>]+>/g, 'useCallback');
  out = out.replace(/\buseMemo<[^>]+>/g, 'useMemo');
  out = out.replace(/\buseEffect<[^>]+>/g, 'useEffect');
  out = out.replace(/\bcreateContext<[^>]+>/g, 'createContext');
  out = out.replace(/\)\s*:\s*[A-Za-z0-9_\[\]<>| {},]+\s*\{/g, ') {');
  out = out.replace(/\(\s*([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\[\]<>| {},]+\s*\)/g, '($1)');
  out = out.replace(/\(\s*([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\[\]<>| {},]+\s*,\s*([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\[\]<>| {},]+\s*\)/g, '($1, $2)');
  out = out.replace(/catch \(\s*([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\[\]<>| {},]+\s*\)/g, 'catch ($1)');
  out = out.replace(/const\s+\[([^\]]+)\]\s*:\s*[^=]+=/g, 'const [$1] =');
  out = out.replace(/let\s+([A-Za-z0-9_]+)\s*:\s*[^=;\n]+\s*=/g, 'let $1 =');
  out = out.replace(/const\s+([A-Za-z0-9_]+)\s*:\s*[^=;\n]+\s*=/g, 'const $1 =');
  out = out.replace(/\b([A-Za-z0-9_\.\)\]\'\"]+)!/g, '$1');
  return out;
}

const files = walk(path.join(process.cwd(), 'src'));
for (const file of files) {
  const original = fs.readFileSync(file, 'utf8');
  const modified = transform(original);
  if (modified !== original) {
    fs.writeFileSync(file, modified, 'utf8');
    console.log('updated', path.relative(process.cwd(), file));
  }
}
