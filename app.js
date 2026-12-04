/* Connects the lesson pages to the cipher code. */
(function () {
  const $ = (id) => document.getElementById(id);
  const t = window.siteI18n;

  const checks = $("checks");
  if (checks) {
    const vOk = vigenereSelfTest();
    const result = (ok) => t.text(ok ? "selfCheckPassed" : "selfCheckFailed");
    checks.textContent = t.text("selfCheckVigenere") + ": " + result(vOk);
  }

  const source = (fns) => fns.map((f) => f.toString()).join("\n\n");
  if ($("v-code")) {
    $("v-code").textContent = source([keyToShifts, isLetter, shiftLetter, vigenereRun, vigenereEncrypt, vigenereDecrypt]);
  }
  if ($("rsa-code")) {
    $("rsa-code").textContent =
      "const RSA_MIN_PRIME = 17n;\nconst RSA_MAX_PRIME = 1000n;\n\n" +
      source([rsaIsPrime, rsaGcd, rsaModInverse, rsaModPow, rsaEncodeUtf8, rsaDecodeUtf8, rsaGenerateKeyPair, rsaEncryptText, rsaDecryptText]);
  }

  if ($("v-input")) {
    let vMode = "encrypt";

    function setVMode(mode) {
      vMode = mode;
      document.querySelectorAll(".mode").forEach((button) =>
        button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
      runVigenere();
    }

    function drawTape(steps) {
      const tape = $("v-tape");
      tape.replaceChildren();
      const legend = document.createElement("div");
      legend.className = "tape-legend";
      for (const key of ["tapeInput", "tapeKey", "tapeOutput"]) {
        const span = document.createElement("span");
        span.textContent = t.text(key);
        legend.appendChild(span);
      }
      tape.appendChild(legend);
      const limit = 24;
      for (const step of steps.slice(0, limit)) {
        const col = document.createElement("div");
        col.className = "tape-col" + (step.keyLetter ? "" : " tape-gap");
        [["t-in", step.input], ["t-key", step.keyLetter], ["t-out", step.output]].forEach(([cls, text]) => {
          const cell = document.createElement("span");
          cell.className = cls;
          cell.textContent = text.trim() === "" ? "\u00a0" : text;
          col.appendChild(cell);
        });
        tape.appendChild(col);
      }
      if (steps.length > limit) {
        const more = document.createElement("div");
        more.className = "tape-more";
        more.textContent = t.text("tapeMore", { count: steps.length - limit });
        tape.appendChild(more);
      }
    }

    function runVigenere() {
      $("v-error").textContent = "";
      try {
        const run = vMode === "encrypt" ? vigenereEncrypt : vigenereDecrypt;
        const result = run($("v-input").value, $("v-key").value);
        $("v-output").value = result.output;
        drawTape(result.steps);
      } catch (error) {
        $("v-output").value = "";
        $("v-tape").replaceChildren();
        $("v-error").textContent = t.error(error.message);
      }
    }

    document.querySelectorAll(".mode").forEach((button) =>
      button.addEventListener("click", () => setVMode(button.dataset.mode)));
    $("v-input").addEventListener("input", runVigenere);
    $("v-key").addEventListener("input", runVigenere);
    $("v-swap").addEventListener("click", () => {
      $("v-input").value = $("v-output").value;
      setVMode(vMode === "encrypt" ? "decrypt" : "encrypt");
    });

    runVigenere();
  }

  if ($("rsa-input")) {
    let keyPair = null;
    const encryptButton = $("rsa-encrypt");
    const decryptButton = $("rsa-decrypt");
    const generateButton = $("rsa-generate");

    function generateKeyPair() {
      encryptButton.disabled = true;
      decryptButton.disabled = true;
      $("rsa-output").value = "";
      $("rsa-error").textContent = "";
      $("rsa-trace").hidden = true;
      try {
        keyPair = rsaGenerateKeyPair($("rsa-p").value, $("rsa-q").value);
        $("rsa-key-status").textContent = t.text("rsaKeysReady");
        const values = keyPair.parameters;
        $("rsa-key-details").textContent = t.text("rsaParameters", {
          p: values.p, q: values.q, n: values.n, phi: values.phi, e: values.e, d: values.d
        });
        encryptButton.disabled = false;
        decryptButton.disabled = false;
      } catch (error) {
        keyPair = null;
        $("rsa-key-details").textContent = "";
        $("rsa-key-status").textContent = "";
        $("rsa-error").textContent = t.error(error.message);
      }
    }

    function rsaFail(error) {
      $("rsa-output").value = "";
      $("rsa-trace").hidden = true;
      $("rsa-error").textContent = t.error(error.message);
    }

    function showTrace(trace, operation) {
      const displayed = trace.slice(0, 12).map((step) =>
        `${step.input}^${step.exponent} mod ${keyPair.publicKey.n} = ${step.output}`);
      if (trace.length > displayed.length) {
        displayed.push(t.text("rsaTraceMore", { count: trace.length - displayed.length }));
      }
      $("rsa-trace").textContent = [
        t.text(operation === "encrypt" ? "rsaTraceEncrypt" : "rsaTraceDecrypt"),
        ...displayed
      ].join("\n");
      $("rsa-trace").hidden = false;
    }

    generateButton.addEventListener("click", generateKeyPair);
    encryptButton.addEventListener("click", () => {
      $("rsa-error").textContent = "";
      try {
        const trace = [];
        $("rsa-output").value = rsaEncryptText($("rsa-input").value, keyPair.publicKey, trace);
        showTrace(trace, "encrypt");
      } catch (error) {
        rsaFail(error);
      }
    });

    decryptButton.addEventListener("click", () => {
      $("rsa-error").textContent = "";
      try {
        const trace = [];
        $("rsa-output").value = rsaDecryptText($("rsa-input").value, keyPair.privateKey, trace);
        showTrace(trace, "decrypt");
      } catch (error) {
        rsaFail(error);
      }
    });

    $("rsa-swap").addEventListener("click", () => {
      $("rsa-input").value = $("rsa-output").value;
      $("rsa-output").value = "";
      $("rsa-error").textContent = "";
      $("rsa-trace").hidden = true;
    });

    generateKeyPair();
  }
})();
