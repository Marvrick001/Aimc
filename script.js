document.addEventListener("DOMContentLoaded", () => {
  const buyButton = document.querySelector(".buy-button");
  buyButton.addEventListener("click", () => {
    alert("Redirecting to Jupiter Exchange...");
  });
});
async function loadAIMCData() {
  const response = await fetch("https://api.dexscreener.com/latest/dex/tokens/8h2JQ1zmntEaCZX4LQzaBVHEapuYRYUENy4Jtyvzpump");
  const data = await response.json();

  if (data.pairs && data.pairs.length > 0) {
    const pair = data.pairs[0];
    document.getElementById("price").textContent = "$" + Number(pair.priceUsd).toFixed(8);
    document.getElementById("mcap").textContent = "$" + Number(pair.fdv).toLocaleString();
    document.getElementById("volume").textContent = "$" + Number(pair.volume.h24).toLocaleString();
    document.getElementById("circulating").textContent = Number(pair.liquidity.base).toLocaleString() + " AIMC";
  }
}

loadAIMCData();
setInterval(loadAIMCData, 60000); // refresh every 60 seconds