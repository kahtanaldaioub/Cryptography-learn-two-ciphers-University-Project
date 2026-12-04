// Run with: node tests/test.js
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const v = require("../vigenere.js");
const rsa = require("../rsa.js");
const i18n = require("../i18n.js");

function runTests() {
  assert.strictEqual(v.vigenereEncrypt("ATTACKATDAWN", "LEMON").output, "LXFOPVEFRNHR");
  assert.strictEqual(v.vigenereDecrypt("Lxfopv, ef rnhr!", "lemon").output, "Attack, at dawn!");
  assert.ok(v.vigenereSelfTest());
  assert.throws(() => v.vigenereEncrypt("HELLO", "123"), /key needs at least one letter/);

  const keyPair = rsa.rsaGenerateKeyPair(61, 53);
  assert.deepStrictEqual(keyPair.parameters, {
    p: 61n, q: 53n, n: 3233n, phi: 3120n, e: 17n, d: 2753n
  });
  assert.strictEqual(rsa.rsaModPow(65n, 17n, 3233n), 2790n);
  assert.strictEqual(rsa.rsaModPow(2790n, 2753n, 3233n), 65n);
  assert.strictEqual(rsa.rsaIsPrime(61n), true);
  assert.strictEqual(rsa.rsaIsPrime(63n), false);
  assert.strictEqual(rsa.rsaGcd(17n, 3120n), 1n);
  assert.strictEqual(rsa.rsaModInverse(17n, 3120n), 2753n);
  assert.deepStrictEqual(rsa.rsaEncodeUtf8("A"), [65]);
  assert.deepStrictEqual(rsa.rsaEncodeUtf8("é"), [0xc3, 0xa9]);
  assert.deepStrictEqual(rsa.rsaEncodeUtf8("😀"), [0xf0, 0x9f, 0x98, 0x80]);
  assert.strictEqual(rsa.rsaDecodeUtf8([0xf0, 0x9f, 0x98, 0x80]), "😀");
  assert.throws(() => rsa.rsaDecodeUtf8([0xc0, 0x80]), /valid UTF-8 text/);

  for (const text of ["", "A", "Hello, RSA!", "Ünïcödé ✓", "مرحبا"]) {
    const trace = [];
    const ciphertext = rsa.rsaEncryptText(text, keyPair.publicKey, trace);
    assert.strictEqual(rsa.rsaDecryptText(ciphertext, keyPair.privateKey), text);
    assert.strictEqual(trace.length, rsa.rsaEncodeUtf8(text).length);
  }
  assert.strictEqual(rsa.rsaEncryptText("A", keyPair.publicKey), "2790");
  assert.strictEqual(
    rsa.rsaEncryptText("same message", keyPair.publicKey),
    rsa.rsaEncryptText("same message", keyPair.publicKey)
  );
  assert.strictEqual(rsa.rsaDecryptText(rsa.rsaEncryptText("", keyPair.publicKey), keyPair.privateKey), "");
  assert.throws(() => rsa.rsaGenerateKeyPair("61", "61"), /two different prime numbers/);
  assert.throws(() => rsa.rsaGenerateKeyPair("61", "55"), /Both values must be prime/);
  assert.throws(() => rsa.rsaGenerateKeyPair("11", "13"), /17 through 1000/);
  assert.throws(() => rsa.rsaGenerateKeyPair("foo", "53"), /whole-number prime values/);
  assert.throws(() => rsa.rsaDecryptText("not numbers", keyPair.privateKey), /comma-separated decimal/);
  assert.throws(() => rsa.rsaDecryptText("3233", keyPair.privateKey), /outside the RSA key range/);
  const invalidUtf8 = rsa.rsaModPow(255n, keyPair.publicKey.e, keyPair.publicKey.n).toString();
  assert.throws(() => rsa.rsaDecryptText(invalidUtf8, keyPair.privateKey), /valid UTF-8 text/);

  assert.strictEqual(i18n.translateError("Enter a key.", "ar"), i18n.translations.ar.errorEnterKey);
  assert.strictEqual(
    i18n.translateError("Both values must be prime numbers.", "ar"),
    i18n.translations.ar.errorPrimeInvalid
  );

  for (const page of ["index.html", "vigenere.html", "rsa.html"]) {
    const html = fs.readFileSync(path.join(__dirname, "..", page), "utf8");
    for (const attribute of ["data-i18n", "data-i18n-aria"]) {
      const keys = new RegExp(attribute + '="([^"]+)"', "g");
      let match;
      while ((match = keys.exec(html)) !== null) {
        assert.ok(i18n.translations.en[match[1]], `${page} is missing English translation: ${match[1]}`);
        assert.ok(i18n.translations.ar[match[1]], `${page} is missing Arabic translation: ${match[1]}`);
      }
    }
  }

  console.log("All tests passed.");
}

try {
  runTests();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
