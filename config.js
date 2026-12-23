// ===== Site configuration — edit here only =====
window.SITE_CONFIG = {
  projectName: "The Official 67 Coin",
  ticker: "67",
  ca: "0xcomingsoon",            // replace with the live contract address when ready
  defaultChain: "ETH",
  xUrl: "https://x.com/67officialpage",
  telegramUrl: "https://t.me/TheOfficial67Coin",
  chains: {
    ETH:  { label: "ETH",  name: "Ethereum",  dex: "Uniswap",  buy: "https://app.uniswap.org/swap?outputCurrency={ca}&chain=mainnet", chart: "https://dexscreener.com/ethereum/{ca}", explorer: "https://etherscan.io/token/{ca}" },
  }
};
