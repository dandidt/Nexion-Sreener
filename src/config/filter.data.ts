// filter.data.ts
export type FieldOptionGroup = {
  title: string;
  options: { label: string; value: string }[];
};

export const FIELD_OPTIONS_GROUPED: FieldOptionGroup[] = [
  {
    title: "Core",
    options: [
      { label: "Price", value: "PRICE" },
      { label: "OI $", value: "OI $" },
      { label: "Funding", value: "FUNDING" },
      { label: "MCAP", value: "MCAP" },
    ],
  },
  {
    title: "Change %",
    options: [
      { label: "CHG 5M %", value: "CHG 5M %" },
      { label: "CHG 15M %", value: "CHG 15M %" },
      { label: "CHG 1H %", value: "CHG 1H %" },
      { label: "CHG 4H %", value: "CHG 4H %" },
      { label: "CHG 8H %", value: "CHG 8H %" },
      { label: "CHG 12H %", value: "CHG 12H %" },
      { label: "CHG 1D %", value: "CHG 1D %" },
    ],
  },
  {
    title: "Change $",
    options: [
      { label: "CHG 5M $", value: "CHG 5M $" },
      { label: "CHG 15M $", value: "CHG 15M $" },
      { label: "CHG 1H $", value: "CHG 1H $" },
      { label: "CHG 4H $", value: "CHG 4H $" },
      { label: "CHG 8H $", value: "CHG 8H $" },
      { label: "CHG 12H $", value: "CHG 12H $" },
      { label: "CHG 1D $", value: "CHG 1D $" },
    ],
  },
  {
    title: "Volume",
    options: [
      { label: "VOL 5M", value: "VOL 5M" },
      { label: "VOL 15M", value: "VOL 15M" },
      { label: "VOL 1H", value: "VOL 1H" },
      { label: "VOL 4H", value: "VOL 4H" },
      { label: "VOL 8H", value: "VOL 8H" },
      { label: "VOL 12H", value: "VOL 12H" },
      { label: "VOL 1D", value: "VOL 1D" },
    ],
  },
  {
    title: "Trades",
    options: [
      { label: "TRD 5M", value: "TRD 5M" },
      { label: "TRD 15M", value: "TRD 15M" },
      { label: "TRD 1H", value: "TRD 1H" },
      { label: "TRD 4H", value: "TRD 4H" },
      { label: "TRD 8H", value: "TRD 8H" },
      { label: "TRD 12H", value: "TRD 12H" },
      { label: "TRD 1D", value: "TRD 1D" },
    ],
  },
  {
    title: "Volatility",
    options: [
      { label: "VLT 5M", value: "VLT 5M" },
      { label: "VLT 15M", value: "VLT 15M" },
      { label: "VLT 1H", value: "VLT 1H" },
      { label: "VLT 4H", value: "VLT 4H" },
      { label: "VLT 8H", value: "VLT 8H" },
      { label: "VLT 12H", value: "VLT 12H" },
      { label: "VLT 1D", value: "VLT 1D" },
    ],
  },
  {
    title: "Oi Change %",
    options: [
      { label: "OI CHG 5M %", value: "OI CHG 5M %" },
      { label: "OI CHG 15M %", value: "OI CHG 15M %" },
      { label: "OI CHG 1H %", value: "OI CHG 1H %" },
      { label: "OI CHG 4H %", value: "OI CHG 4H %" },
      { label: "OI CHG 8H %", value: "OI CHG 8H %" },
      { label: "OI CHG 12H %", value: "OI CHG 12H %" },
      { label: "OI CHG 1D %", value: "OI CHG 1D %" },
    ],
  },
  {
    title: "Oi Change $",
    options: [
      { label: "OI CHG 5M $", value: "OI CHG 5M $" },
      { label: "OI CHG 15M $", value: "OI CHG 15M $" },
      { label: "OI CHG 1H $", value: "OI CHG 1H $" },
      { label: "OI CHG 4H $", value: "OI CHG 4H $" },
      { label: "OI CHG 8H $", value: "OI CHG 8H $" },
      { label: "OI CHG 12H $", value: "OI CHG 12H $" },
      { label: "OI CHG 1D $", value: "OI CHG 1D $" },
    ],
  },
  {
    title: "CVD",
    options: [
      { label: "CVD 5M", value: "CVD 5M" },
      { label: "CVD 15M", value: "CVD 15M" },
      { label: "CVD 1H", value: "CVD 1H" },
      { label: "CVD 4H", value: "CVD 4H" },
      { label: "CVD 8H", value: "CVD 8H" },
      { label: "CVD 12H", value: "CVD 12H" },
      { label: "CVD 1D", value: "CVD 1D" },
    ],
  },
  {
    title: "Vol Change %",
    options: [
      { label: "VOL CHG 5M %", value: "VOL CHG 5M %" },
      { label: "VOL CHG 15M %", value: "VOL CHG 15M %" },
      { label: "VOL CHG 1H %", value: "VOL CHG 1H %" },
      { label: "VOL CHG 4H %", value: "VOL CHG 4H %" },
      { label: "VOL CHG 8H %", value: "VOL CHG 8H %" },
      { label: "VOL CHG 12H %", value: "VOL CHG 12H %" },
      { label: "VOL CHG 1D %", value: "VOL CHG 1D %" },
    ],
  },
  {
    title: "Vol Change $",
    options: [
      { label: "VOL CHG 5M $", value: "VOL CHG 5M $" },
      { label: "VOL CHG 15M $", value: "VOL CHG 15M $" },
      { label: "VOL CHG 1H $", value: "VOL CHG 1H $" },
      { label: "VOL CHG 4H $", value: "VOL CHG 4H $" },
      { label: "VOL CHG 8H $", value: "VOL CHG 8H $" },
      { label: "VOL CHG 12H $", value: "VOL CHG 12H $" },
      { label: "VOL CHG 1D $", value: "VOL CHG 1D $" },
    ],
  },
  {
    title: "Btc Corr",
    options: [
      { label: "COR 5M", value: "COR 5M" },
      { label: "COR 15M", value: "COR 15M" },
      { label: "COR 1H", value: "COR 1H" },
      { label: "COR 4H", value: "COR 4H" },
      { label: "COR 8H", value: "COR 8H" },
      { label: "COR 12H", value: "COR 12H" },
      { label: "COR 1D", value: "COR 1D" },
    ],
  },
];

export const OPERATOR_OPTIONS = [
  { label: ">", value: ">" },
  { label: ">=", value: ">=" },
  { label: "<", value: "<" },
  { label: "<=", value: "<=" },
  { label: "=", value: "=" },
  { label: "|x| >", value: "|x| >" },
];