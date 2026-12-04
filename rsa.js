/* Textbook RSA for learning only. Tiny primes and no padding make this insecure. */
const RSA_MIN_PRIME = 17n;
const RSA_MAX_PRIME = 1000n;

function rsaIsPrime(value) {
  if (value < 2n) return false;
  for (let divisor = 2n; divisor * divisor <= value; divisor++) {
    if (value % divisor === 0n) return false;
  }
  return true;
}

function rsaGcd(a, b) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

function rsaModInverse(value, modulus) {
  let oldR = value, r = modulus;
  let oldS = 1n, s = 0n;
  while (r !== 0n) {
    const quotient = oldR / r;
    [oldR, r] = [r, oldR - quotient * r];
    [oldS, s] = [s, oldS - quotient * s];
  }
  if (oldR !== 1n) throw new Error("The public exponent has no modular inverse.");
  return (oldS % modulus + modulus) % modulus;
}

function rsaModPow(base, exponent, modulus) {
  if (modulus <= 0n || exponent < 0n) throw new Error("Invalid RSA arithmetic parameters.");
  let result = 1n % modulus;
  base %= modulus;
  while (exponent > 0n) {
    if (exponent % 2n === 1n) result = (result * base) % modulus;
    exponent /= 2n;
    base = (base * base) % modulus;
  }
  return result;
}

function rsaEncodeUtf8(text) {
  const bytes = [];
  for (let index = 0; index < text.length; index++) {
    let codePoint = text.codePointAt(index);
    if (codePoint > 0xffff) index++;
    else if (codePoint >= 0xd800 && codePoint <= 0xdfff) codePoint = 0xfffd;

    if (codePoint <= 0x7f) {
      bytes.push(codePoint);
    } else if (codePoint <= 0x7ff) {
      bytes.push(0xc0 | (codePoint >> 6), 0x80 | (codePoint & 0x3f));
    } else if (codePoint <= 0xffff) {
      bytes.push(0xe0 | (codePoint >> 12), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
    } else {
      bytes.push(0xf0 | (codePoint >> 18), 0x80 | ((codePoint >> 12) & 0x3f),
        0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
    }
  }
  return bytes;
}

function rsaDecodeUtf8(bytes) {
  const output = [];
  for (let index = 0; index < bytes.length;) {
    const first = bytes[index++];
    let codePoint, remaining, minimum;
    if (first <= 0x7f) {
      codePoint = first;
      remaining = 0;
      minimum = 0;
    } else if (first >= 0xc2 && first <= 0xdf) {
      codePoint = first & 0x1f;
      remaining = 1;
      minimum = 0x80;
    } else if (first >= 0xe0 && first <= 0xef) {
      codePoint = first & 0x0f;
      remaining = 2;
      minimum = 0x800;
    } else if (first >= 0xf0 && first <= 0xf4) {
      codePoint = first & 0x07;
      remaining = 3;
      minimum = 0x10000;
    } else {
      throw new Error("Decryption did not produce valid UTF-8 text.");
    }

    if (index + remaining > bytes.length) throw new Error("Decryption did not produce valid UTF-8 text.");
    for (let count = 0; count < remaining; count++) {
      const next = bytes[index++];
      if ((next & 0xc0) !== 0x80) throw new Error("Decryption did not produce valid UTF-8 text.");
      codePoint = (codePoint << 6) | (next & 0x3f);
    }
    if (codePoint < minimum || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) {
      throw new Error("Decryption did not produce valid UTF-8 text.");
    }

    if (codePoint <= 0xffff) {
      output.push(String.fromCharCode(codePoint));
    } else {
      codePoint -= 0x10000;
      output.push(String.fromCharCode(0xd800 + (codePoint >> 10), 0xdc00 + (codePoint & 0x3ff)));
    }
  }
  return output.join("");
}

function rsaGenerateKeyPair(pInput, qInput) {
  if (!/^\d+$/.test(String(pInput)) || !/^\d+$/.test(String(qInput))) {
    throw new Error("Enter whole-number prime values.");
  }
  const p = BigInt(pInput), q = BigInt(qInput);
  if (p < RSA_MIN_PRIME || q < RSA_MIN_PRIME || p > RSA_MAX_PRIME || q > RSA_MAX_PRIME) {
    throw new Error("Use prime values from 17 through 1000 for this toy demonstration.");
  }
  if (!rsaIsPrime(p) || !rsaIsPrime(q)) throw new Error("Both values must be prime numbers.");
  if (p === q) throw new Error("Choose two different prime numbers.");

  const n = p * q;
  if (n <= 255n) throw new Error("The product p × q must be greater than 255 to encrypt UTF-8 bytes.");
  const phi = (p - 1n) * (q - 1n);
  let e = 17n;
  while (e < phi && rsaGcd(e, phi) !== 1n) e += 2n;
  if (e >= phi) throw new Error("Could not choose a public exponent for these primes.");
  const d = rsaModInverse(e, phi);

  return {
    publicKey: { e, n },
    privateKey: { d, n },
    parameters: { p, q, n, phi, e, d }
  };
}

function rsaEncryptText(text, publicKey, trace) {
  const bytes = rsaEncodeUtf8(text);
  const encrypted = Array.from(bytes, (byte) => {
    const value = rsaModPow(BigInt(byte), publicKey.e, publicKey.n);
    if (trace) trace.push({ input: byte, exponent: publicKey.e, output: value });
    return value.toString();
  });
  return encrypted.join(",");
}

function rsaDecryptText(ciphertext, privateKey, trace) {
  const clean = ciphertext.trim();
  if (clean === "") return "";
  if (!/^\d+(?:\s*,\s*\d+)*$/.test(clean)) {
    throw new Error("Enter comma-separated decimal ciphertext values.");
  }
  const values = clean.split(",").map((part) => BigInt(part.trim()));
  const bytes = values.map((value) => {
    if (value < 0n || value >= privateKey.n) throw new Error("A ciphertext value is outside the RSA key range.");
    const decrypted = rsaModPow(value, privateKey.d, privateKey.n);
    if (decrypted > 255n) throw new Error("Decryption produced a value outside the UTF-8 byte range.");
    if (trace) trace.push({ input: value, exponent: privateKey.d, output: decrypted });
    return Number(decrypted);
  });
  return rsaDecodeUtf8(bytes);
}

if (typeof module !== "undefined") {
  module.exports = {
    rsaGenerateKeyPair,
    rsaEncryptText,
    rsaDecryptText,
    rsaModPow,
    rsaEncodeUtf8,
    rsaDecodeUtf8,
    rsaIsPrime,
    rsaGcd,
    rsaModInverse
  };
}
