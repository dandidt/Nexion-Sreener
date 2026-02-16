// src/helper/CellStyle.ts

type StylerFn = (value: any) => string | null | undefined;

export const CELL_STYLERS = {
  change: (val: number): string | null => {
    if (val == null || isNaN(val)) return "gray-primary";
    if (typeof val !== "number") return "gray-primary";
    return val > 0 ? "green" : val < 0 ? "red" : "gray-primary";
  },

  correlation: (val: number): string | null => {
    if (val == null || isNaN(val) || typeof val !== "number") {
      return "gray-primary";
    }
    return val > 0.8 ? "text-yellow" : "gray-primary";
  },

  muted: (): string => "gray-primary",
};

export const FIELD_STYLE_MAP: Record<string, StylerFn> = {
  // Core
  fundingRate: CELL_STYLERS.change,

  // Change %
  "tf5m.changePercent": CELL_STYLERS.change,
  "tf15m.changePercent": CELL_STYLERS.change,
  "tf1h.changePercent": CELL_STYLERS.change,
  "tf4h.changePercent": CELL_STYLERS.change,
  "tf8h.changePercent": CELL_STYLERS.change,
  "tf12h.changePercent": CELL_STYLERS.change,
  "tf1d.changePercent": CELL_STYLERS.change,

  // Change $
  "tf5m.changeDollar": CELL_STYLERS.change,
  "tf15m.changeDollar": CELL_STYLERS.change,
  "tf1h.changeDollar": CELL_STYLERS.change,
  "tf4h.changeDollar": CELL_STYLERS.change,
  "tf8h.changeDollar": CELL_STYLERS.change,
  "tf12h.changeDollar": CELL_STYLERS.change,
  "tf1d.changeDollar": CELL_STYLERS.change,

  // OI CHG %
  "tf5m.oiChange": CELL_STYLERS.change,
  "tf15m.oiChange": CELL_STYLERS.change,
  "tf1h.oiChange": CELL_STYLERS.change,
  "tf4h.oiChange": CELL_STYLERS.change,
  "tf8h.oiChange": CELL_STYLERS.change,
  "tf12h.oiChange": CELL_STYLERS.change,
  "tf1d.oiChange": CELL_STYLERS.change,

  // OI CHG $
  "tf5m.oiChangeDollar": CELL_STYLERS.change,
  "tf15m.oiChangeDollar": CELL_STYLERS.change,
  "tf1h.oiChangeDollar": CELL_STYLERS.change,
  "tf4h.oiChangeDollar": CELL_STYLERS.change,
  "tf8h.oiChangeDollar": CELL_STYLERS.change,
  "tf12h.oiChangeDollar": CELL_STYLERS.change,
  "tf1d.oiChangeDollar": CELL_STYLERS.change,

  // CVD
  "tf5m.vdelta": CELL_STYLERS.change,
  "tf15m.vdelta": CELL_STYLERS.change,
  "tf1h.vdelta": CELL_STYLERS.change,
  "tf4h.vdelta": CELL_STYLERS.change,
  "tf8h.vdelta": CELL_STYLERS.change,
  "tf12h.vdelta": CELL_STYLERS.change,
  "tf1d.vdelta": CELL_STYLERS.change,

  // VOL CHG %
  "tf5m.volumeChange": CELL_STYLERS.change,
  "tf15m.volumeChange": CELL_STYLERS.change,
  "tf1h.volumeChange": CELL_STYLERS.change,
  "tf4h.volumeChange": CELL_STYLERS.change,
  "tf8h.volumeChange": CELL_STYLERS.change,
  "tf12h.volumeChange": CELL_STYLERS.change,
  "tf1d.volumeChange": CELL_STYLERS.change,

  // VOL CHG $
  "tf5m.volumeChangeDollar": CELL_STYLERS.change,
  "tf15m.volumeChangeDollar": CELL_STYLERS.change,
  "tf1h.volumeChangeDollar": CELL_STYLERS.change,
  "tf4h.volumeChangeDollar": CELL_STYLERS.change,
  "tf8h.volumeChangeDollar": CELL_STYLERS.change,
  "tf12h.volumeChangeDollar": CELL_STYLERS.change,
  "tf1d.volumeChangeDollar": CELL_STYLERS.change,

  // BTC Corr
  "tf5m.btcCorrelation": CELL_STYLERS.change,
  "tf15m.btcCorrelation": CELL_STYLERS.change,
  "tf1h.btcCorrelation": CELL_STYLERS.change,
  "tf4h.btcCorrelation": CELL_STYLERS.change,
  "tf8h.btcCorrelation": CELL_STYLERS.change,
  "tf12h.btcCorrelation": CELL_STYLERS.change,
  "tf1d.btcCorrelation": CELL_STYLERS.change,
};
