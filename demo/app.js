/**
 * Solana Pay Mini Kit - Core Demo Logic
 * Compliant with Solana Pay Spec (solana:<recipient>?amount=<amount>&spl-token=<mint>&label=...&message=...)
 */

// Official Mainnet USDC SPL Token Mint on Solana
const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";

let qrcode = null;
let currentSolanaPayUri = "";

document.addEventListener("DOMContentLoaded", () => {
  initQRCode();
  updateInvoice();

  // Event Listeners
  document.getElementById("btn-generate").addEventListener("click", updateInvoice);
  document.getElementById("amount").addEventListener("input", updateInvoice);
  document.getElementById("token").addEventListener("change", updateInvoice);
  document.getElementById("memo").addEventListener("input", updateInvoice);
  document.getElementById("recipient-address").addEventListener("input", updateInvoice);

  document.getElementById("btn-copy-link").addEventListener("click", copySolanaPayUri);
  document.getElementById("btn-simulate-pay").addEventListener("click", simulatePaymentSuccess);
});

function initQRCode() {
  const qrBox = document.getElementById("qrcode-box");
  qrBox.innerHTML = "";
  qrcode = new QRCode(qrBox, {
    text: "https://solanapay.com",
    width: 200,
    height: 200,
    colorDark: "#0c0e14",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

function generateSolanaPayUri(recipient, amount, token, memo) {
  // Construct standard Solana Pay URI
  const encodedRecipient = encodeURIComponent(recipient.trim());
  let uri = `solana:${encodedRecipient}?amount=${amount}`;

  if (token === "USDC") {
    uri += `&spl-token=${USDC_MINT}`;
  }

  if (memo && memo.trim().length > 0) {
    uri += `&message=${encodeURIComponent(memo.trim())}`;
    uri += `&label=${encodeURIComponent("Solana Pay Mini Kit")}`;
  }

  return uri;
}

function updateInvoice() {
  const recipient = document.getElementById("recipient-address").value || "7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs";
  const amount = parseFloat(document.getElementById("amount").value) || 25;
  const token = document.getElementById("token").value;
  const memo = document.getElementById("memo").value || "Web3 Invoice";

  currentSolanaPayUri = generateSolanaPayUri(recipient, amount, token, memo);

  // Update QR Code
  if (qrcode) {
    qrcode.clear();
    qrcode.makeCode(currentSolanaPayUri);
  }

  // Update Summary UI
  document.getElementById("summary-amount").innerText = `${amount.toFixed(2)} ${token}`;
  document.getElementById("summary-memo").innerText = memo;

  // Update Wallet Deep Link
  // Phantom & Solflare open solana: protocols directly on mobile
  const walletBtn = document.getElementById("btn-pay-wallet");
  walletBtn.href = currentSolanaPayUri;

  // Reset status to awaiting
  resetPaymentStatus();
}

function copySolanaPayUri() {
  if (!navigator.clipboard) {
    alert("URI: " + currentSolanaPayUri);
    return;
  }

  navigator.clipboard.writeText(currentSolanaPayUri).then(() => {
    const btnText = document.getElementById("copy-btn-text");
    const originalText = btnText.innerText;
    btnText.innerText = "Copied to Clipboard! ✓";
    setTimeout(() => {
      btnText.innerText = originalText;
    }, 2000);
  });
}

function resetPaymentStatus() {
  const indicator = document.getElementById("status-indicator");
  indicator.className = "status-indicator waiting";
  indicator.innerHTML = `
    <span class="status-spinner"></span>
    <span id="status-text">Awaiting on-chain transaction...</span>
  `;
}

function simulatePaymentSuccess() {
  const indicator = document.getElementById("status-indicator");
  const randomTxHash = "5Kq..." + Math.random().toString(36).substring(2, 8) + "..." + Math.random().toString(36).substring(2, 6);
  
  indicator.className = "status-indicator paid";
  indicator.innerHTML = `
    <span style="font-size: 1.2rem;">✅</span>
    <span><strong>Payment Confirmed!</strong> (Tx: ${randomTxHash})</span>
  `;
}
