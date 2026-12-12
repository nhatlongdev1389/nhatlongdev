(() => {
  "use strict";

  const donateConfig = {
    bankName: "VIETCOMBANK",
    accountName: "NGUYEN NGOC HAO",
    accountNumber: "1050795880",
    transferDescription: "Support My Photography",
    paymentUrl: ""
  };

  const hasValue = value => typeof value === "string" && value.trim().length > 0;

  function setText(id, value) {
    const element = document.querySelector(id);
    const row = element?.closest(".transfer-row");
    if (!element || !row) return;
    if (!hasValue(value)) {
      row.hidden = true;
      return;
    }
    element.textContent = value;
    row.hidden = false;
  }

  function setupCopy() {
    const button = document.querySelector("#copy-account");
    const accountNumber = document.querySelector("#account-number");
    if (!button || !accountNumber || !hasValue(donateConfig.accountNumber)) {
      button?.setAttribute("hidden", "");
      return;
    }

    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(donateConfig.accountNumber);
        button.textContent = "Copied";
        window.setTimeout(() => {
          button.textContent = "Copy";
        }, 1800);
      } catch {
        button.textContent = "Copy failed";
      }
    });
  }

  function setupPaymentLink() {
    const button = document.querySelector("#support-link");
    if (!button || !hasValue(donateConfig.paymentUrl)) {
      button?.setAttribute("hidden", "");
      return;
    }
    button.href = donateConfig.paymentUrl;
  }

  function setupQr() {
    const image = document.querySelector("#donate-qr-image");
    const placeholder = document.querySelector("#donate-qr-placeholder");
    if (!image || !placeholder) return;

    image.addEventListener("load", () => {
      image.hidden = false;
      placeholder.hidden = true;
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      placeholder.hidden = false;
    });

    if (image.complete) {
      if (image.naturalWidth > 0) {
        image.hidden = false;
        placeholder.hidden = true;
      } else {
        image.hidden = true;
        placeholder.hidden = false;
      }
    }
  }

  function init() {
    setText("#bank-name", donateConfig.bankName);
    setText("#account-name", donateConfig.accountName);
    setText("#account-number", donateConfig.accountNumber);
    setText("#transfer-description", donateConfig.transferDescription);
    setupCopy();
    setupPaymentLink();
    setupQr();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
