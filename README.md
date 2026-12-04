# Cryptography: Classical to Modern

A university project exploring one classic cipher (Vigenère, 1553) and public-key cryptography (RSA, introduced in 1977).
The interactive website demonstrates how both algorithms work and compares their properties.

## Project team
- Kahtan Aldaioub
- Kahtan Zaioud
- Ali Ismail
- Mohamed Ahmed

## Run it
Open `index.html` in a modern browser. Use the navigation to open the Vigenère or RSA lesson, then use the language button to switch between English and Arabic. The RSA lesson uses plain JavaScript `BigInt` arithmetic; there is nothing to install.

For a written Arabic explanation of both algorithms, see [algorithms-ar.md](./algorithms-ar.md).

## Files
- `index.html`  home page and cipher comparison
- `vigenere.html`  guided Vigenère lesson and interactive demo
- `rsa.html`  guided toy RSA lesson with key-generation and modular-exponentiation steps
- `i18n.js`  English/Arabic translations and right-to-left page setup
- `vigenere.js`  Vigenère encrypt/decrypt
- `rsa.js`       toy textbook RSA key generation and modular exponentiation in plain JavaScript
- `app.js`       connects the lesson pages to the cipher code
- `style.css`, `background.svg`  shared design and encryption-themed background
- `tests/test.js`   tests Vigenère and toy RSA arithmetic, encryption, and input validation (`node tests/test.js`)

## How the code is connected to the page
The buttons and inputs in `app.js` call `vigenereEncrypt`, `rsaEncryptText` and related functions directly.
The "Show the source code" panels print each function with `Function.toString()`, so the code on screen
is exactly the code that is running.

## Notes
- The RSA lesson is textbook RSA using tiny primes, no padding, and independent encryption of each byte. It is intentionally insecure and exists only to show the arithmetic; never use it to protect data.
- Real systems need vetted cryptographic libraries, secure random key generation, and correct padding such as OAEP. RSA is generally used to protect symmetric keys, not whole messages.
