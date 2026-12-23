import { randomBytes, pbkdf2Sync } from 'node:crypto';

const ITER = 20_000;
const ALPHA = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';

let key = process.argv[2];
if (!key) {
  do key = [...randomBytes(12)].map((b) => ALPHA[b % ALPHA.length]).join('');
  while (!/[a-z]/i.test(key) || !/\d/.test(key));
}
if (key.length < 8 || !/^[a-z0-9]+$/i.test(key) || !/[a-z]/i.test(key) || !/\d/.test(key)) {
  console.error('La clave debe tener al menos 8 caracteres, solo letras y números, con ambos.');
  process.exit(1);
}

const salt = randomBytes(16).toString('hex');
const hash = pbkdf2Sync(key, salt, ITER, 32, 'sha256').toString('hex');
console.log(`Clave:  ${key}\nHash:   ${salt}:${hash}`);
