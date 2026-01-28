#!/usr/bin/env node
import { basename, dirname, extname, join, resolve, relative, parse } from 'path';
import { existsSync, statSync } from 'fs';
const c = { cyan: '\x1b[36m', reset: '\x1b[0m', magenta: '\x1b[35m', dim: '\x1b[2m', green: '\x1b[32m' };

const args = process.argv.slice(2);
if (args.includes('--version')) { console.log('sky-path v1.0.0'); process.exit(0); }
if (args.includes('--help') || args.length === 0) {
  console.log(`\n${c.magenta}📁 sky-path${c.reset}\n\nUsage:\n  sky-path base /a/b/c.txt    → c.txt\n  sky-path dir /a/b/c.txt     → /a/b\n  sky-path ext /a/b/c.txt     → .txt\n  sky-path join a b c         → a/b/c\n  sky-path resolve ./a        → /full/path/a\n  sky-path rel /a/b /a/c      → ../c\n  sky-path info /path         → Full info\n`);
  process.exit(0);
}

const cmd = args[0];
const path = args[1];

switch (cmd) {
  case 'base': case 'basename': console.log(basename(path)); break;
  case 'dir': case 'dirname': console.log(dirname(path)); break;
  case 'ext': case 'extname': console.log(extname(path)); break;
  case 'join': console.log(join(...args.slice(1))); break;
  case 'resolve': console.log(resolve(path)); break;
  case 'rel': case 'relative': console.log(relative(path, args[2])); break;
  case 'info': {
    const p = parse(resolve(path));
    console.log(`\n${c.cyan}Path Info:${c.reset} ${path}\n`);
    console.log(`  root:  ${p.root}`);
    console.log(`  dir:   ${p.dir}`);
    console.log(`  base:  ${p.base}`);
    console.log(`  name:  ${p.name}`);
    console.log(`  ext:   ${p.ext}`);
    if (existsSync(path)) {
      const s = statSync(path);
      console.log(`  size:  ${s.size} bytes`);
      console.log(`  type:  ${s.isDirectory() ? 'directory' : 'file'}`);
    }
    console.log('');
    break;
  }
  default: console.log(resolve(cmd));
}
