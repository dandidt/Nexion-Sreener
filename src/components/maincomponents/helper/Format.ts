// utils/format.ts

type Formatter = (val: any) => string;

/* ================= FORMAT FUNCTIONS ================= */

export const formatNumber = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);

  const sign = val > 0 ? "+" : val < 0 ? "-" : "";
  return `${sign}${formatted}`;
};

export const formatNumberShort = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(abs);

  const sign = val < 0 ? "-" : "";
  return `${sign}${formatted}`;
};

export const formatUSD = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  let decimals = 2;

  if (abs !== 0 && abs < 1) {
    decimals = Math.min(10, Math.ceil(Math.abs(Math.log10(abs))) + 2);
  }

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  const sign = val > 0 ? "+" : val < 0 ? "-" : "";
  return `${sign}$${formatted}`;
};

export const formatUSDClear = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  let decimals = 2;

  if (abs !== 0 && abs < 1) {
    decimals = Math.min(10, Math.ceil(Math.abs(Math.log10(abs))) + 2);
  }

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  return `$${formatted}`;
};

export const formatUSDShort = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(abs);

  const sign = val > 0 ? "+" : val < 0 ? "-" : "";
  return `${sign}${formatted}`;
};

export const formatUSDShortClear = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(abs);

  const sign = val < 0 ? "-" : "";
  return `${sign}${formatted}`;
};

export const formatPercent = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  let decimals = 2;

  if (abs !== 0 && abs < 1) {
    decimals = Math.min(6, Math.ceil(Math.abs(Math.log10(abs))) + 1);
  }

  const formatted = val.toFixed(decimals);
  const sign = val > 0 ? "+" : "";
  return `${sign}${formatted}%`;
};

export const formatPercentClear = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const abs = Math.abs(val);
  let decimals = 2;

  if (abs !== 0 && abs < 1) {
    decimals = Math.min(6, Math.ceil(Math.abs(Math.log10(abs))) + 1);
  }

  return `${val.toFixed(decimals)}%`;
};

export const formatPercentFunding = (val: any): string => {
  if (val == null || isNaN(val)) return "N/A";

  const percent = val * 100;
  const abs = Math.abs(percent);
  let decimals = 2;

  if (abs !== 0 && abs < 1) {
    decimals = Math.min(6, Math.ceil(Math.abs(Math.log10(abs))) + 1);
  }

  const formatted = percent.toFixed(decimals);
  const sign = percent > 0 ? "+" : "";
  return `${sign}${formatted}%`;
};

/* ================= FORMATTER MAP ================= */

export const FORMATTERS: Record<string, Formatter> = {
  // Core
  price: formatUSDClear,
  openInterestUsd: formatUSDShortClear,
  fundingRate: formatPercentFunding,
  mcap: formatUSDShortClear,

  // Change %
  "tf5m.changePercent": formatPercent,
  "tf15m.changePercent": formatPercent,
  "tf1h.changePercent": formatPercent,
  "tf4h.changePercent": formatPercent,
  "tf8h.changePercent": formatPercent,
  "tf12h.changePercent": formatPercent,
  "tf1d.changePercent": formatPercent,

  // Change $
  "tf5m.changeDollar": formatUSD,
  "tf15m.changeDollar": formatUSD,
  "tf1h.changeDollar": formatUSD,
  "tf4h.changeDollar": formatUSD,
  "tf8h.changeDollar": formatUSD,
  "tf12h.changeDollar": formatUSD,
  "tf1d.changeDollar": formatUSD,

  // Volume
  "tf5m.volume": formatUSDShortClear,
  "tf15m.volume": formatUSDShortClear,
  "tf1h.volume": formatUSDShortClear,
  "tf4h.volume": formatUSDShortClear,
  "tf8h.volume": formatUSDShortClear,
  "tf12h.volume": formatUSDShortClear,
  "tf1d.volume": formatUSDShortClear,

  // Trades
  "tf5m.trades": formatNumberShort,
  "tf15m.trades": formatNumberShort,
  "tf1h.trades": formatNumberShort,
  "tf4h.trades": formatNumberShort,
  "tf8h.trades": formatNumberShort,
  "tf12h.trades": formatNumberShort,
  "tf1d.trades": formatNumberShort,

  // Volatility
  "tf5m.volatility": formatPercentClear,
  "tf15m.volatility": formatPercentClear,
  "tf1h.volatility": formatPercentClear,
  "tf4h.volatility": formatPercentClear,
  "tf8h.volatility": formatPercentClear,
  "tf12h.volatility": formatPercentClear,
  "tf1d.volatility": formatPercentClear,

  // OI Change %
  "tf5m.oiChange": formatPercent,
  "tf15m.oiChange": formatPercent,
  "tf1h.oiChange": formatPercent,
  "tf4h.oiChange": formatPercent,
  "tf8h.oiChange": formatPercent,
  "tf12h.oiChange": formatPercent,
  "tf1d.oiChange": formatPercent,

  // OI Change $
  "tf5m.oiChangeDollar": formatUSDShort,
  "tf15m.oiChangeDollar": formatUSDShort,
  "tf1h.oiChangeDollar": formatUSDShort,
  "tf4h.oiChangeDollar": formatUSDShort,
  "tf8h.oiChangeDollar": formatUSDShort,
  "tf12h.oiChangeDollar": formatUSDShort,
  "tf1d.oiChangeDollar": formatUSDShort,

  // CVD
  "tf5m.vdelta": formatUSDShort,
  "tf15m.vdelta": formatUSDShort,
  "tf1h.vdelta": formatUSDShort,
  "tf4h.vdelta": formatUSDShort,
  "tf8h.vdelta": formatUSDShort,
  "tf12h.vdelta": formatUSDShort,
  "tf1d.vdelta": formatUSDShort,

  // Volume Change %
  "tf5m.volumeChange": formatPercent,
  "tf15m.volumeChange": formatPercent,
  "tf1h.volumeChange": formatPercent,
  "tf4h.volumeChange": formatPercent,
  "tf8h.volumeChange": formatPercent,
  "tf12h.volumeChange": formatPercent,
  "tf1d.volumeChange": formatPercent,

  // Volume Change $
  "tf5m.volumeChangeDollar": formatUSDShort,
  "tf15m.volumeChangeDollar": formatUSDShort,
  "tf1h.volumeChangeDollar": formatUSDShort,
  "tf4h.volumeChangeDollar": formatUSDShort,
  "tf8h.volumeChangeDollar": formatUSDShort,
  "tf12h.volumeChangeDollar": formatUSDShort,
  "tf1d.volumeChangeDollar": formatUSDShort,

  // BTC Correlation
  "tf5m.btcCorrelation": formatNumber,
  "tf15m.btcCorrelation": formatNumber,
  "tf1h.btcCorrelation": formatNumber,
  "tf4h.btcCorrelation": formatNumber,
  "tf8h.btcCorrelation": formatNumber,
  "tf12h.btcCorrelation": formatNumber,
  "tf1d.btcCorrelation": formatNumber,
};
