// src/config/filter.presets.ts

export const PRESET_FILTERS = {
  FilterHV: { field: "VOL 1H", op: ">", value: 10_000_000 },
  FilterOS: { field: "OI CHG 1H %", op: ">", value: 5 },
  FilterBM: { field: "CHG 1H %", op: ">", value: 3 },
  FilterHF: { field: "FUNDING", op: "|x| >", value: 0.05 },
} as const;

export type PresetKey = keyof typeof PRESET_FILTERS;