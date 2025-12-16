/**
 * Modular exponentiation: (base^exp) % mod
 */
function power(base: bigint, exp: bigint, mod: bigint): bigint {
  let res = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) res = (res * base) % mod;
    base = (base * base) % mod;
    exp /= 2n;
  }
  return res;
}

/**
 * Miller-Rabin composite check
 * Returns true if 'n' is definitely composite based on base 'a'.
 * Returns false if 'n' is probably prime.
 */
function checkComposite(n: bigint, a: bigint, d: bigint, s: number): boolean {
  let x = power(a, d, n);
  if (x === 1n || x === n - 1n) return false;
  for (let r = 1; r < s; r++) {
    x = (x * x) % n;
    if (x === n - 1n) return false;
  }
  return true;
}

/**
 * Miller-Rabin Primality Test
 * Deterministic for n < 3,317,044,064,279,371 using specific bases.
 * Probabilistic for larger numbers (but with extremely high confidence).
 */
export function isPrimeBigInt(n: bigint): boolean {
  if (n <= 1n) return false;
  if (n <= 3n) return true;
  if (n % 2n === 0n || n % 3n === 0n) return false;

  // Write n - 1 as d * 2^s
  let d = n - 1n;
  let s = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    s++;
  }

  // Bases to test
  // For strictly deterministic up to ~3.3e14: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
  // For larger numbers, these bases + random ones provide near-certainty for practical apps.
  const witnesses = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
  
  for (const a of witnesses) {
    if (n === a) return true; // It's one of the primes
    if (checkComposite(n, a, d, s)) return false;
  }

  // For very large numbers, add a few random rounds for extra safety
  // (Though for < 2^64 the above is strictly deterministic)
  if (n > 3317044064279371n) {
     for(let i=0; i<5; i++) {
        // Simple random generator for BigInt range [2, n-2]
        const rand = BigInt(Math.floor(Math.random() * 100000)) + 2n; 
        if (checkComposite(n, rand, d, s)) return false;
     }
  }

  return true;
}

/**
 * Attempt to find a small factor for display purposes.
 * Returns null if no small factor is found quickly.
 */
export function getSmallFactor(n: bigint): string | null {
  if (n % 2n === 0n) return "2";
  if (n % 3n === 0n) return "3";
  if (n % 5n === 0n) return "5";
  
  // Quick check up to 1000
  let limit = 1000n;
  if (n < limit) limit = n;
  
  for (let i = 7n; i * i <= n && i < limit; i += 6n) {
    if (n % i === 0n) return i.toString();
    if (n % (i + 2n) === 0n) return (i + 2n).toString();
  }
  return null;
}