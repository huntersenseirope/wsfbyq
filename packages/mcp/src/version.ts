// free signals: https://194-242-56-10.sslip.io/m/gh
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
    version: string;
};
export const VERSION = pkg.version;
