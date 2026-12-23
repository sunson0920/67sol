// ===== Site configuration — edit here only =====
window.SITE_CONFIG = {
  projectName: "The Official 67 Coin",
  ticker: "67",
  ca: "0xcomingsoon",            // replace with the live contract address when ready
  defaultChain: "SOL",           // BSC | SOL | ETH | BASE
  xUrl: "https://x.com/67officialpage",
  telegramUrl: "https://t.me/TheOfficial67Coin",
  chains: {
    SOL:  { label: "SOL",  buy: "https://jup.ag/swap/SOL-{ca}",            chart: "https://dexscreener.com/solana/{ca}",  explorer: "https://solscan.io/token/{ca}" },
    BSC:  { label: "BSC",  buy: "https://pancakeswap.finance/swap?outputCurrency={ca}", chart: "https://dexscreener.com/bsc/{ca}", explorer: "https://bscscan.com/token/{ca}" },
    ETH:  { label: "ETH",  buy: "https://app.uniswap.org/swap?outputCurrency={ca}&chain=mainnet", chart: "https://dexscreener.com/ethereum/{ca}", explorer: "https://etherscan.io/token/{ca}" },
    BASE: { label: "BASE", buy: "https://app.uniswap.org/swap?outputCurrency={ca}&chain=base", chart: "https://dexscreener.com/base/{ca}", explorer: "https://basescan.org/token/{ca}" }
  }
};
