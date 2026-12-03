import fs from 'node:fs';

export function readInput(metaURL, filename = 'input.txt'){ return fs.readFileSync(new URL(filename, metaURL), 'utf8').trim()
}