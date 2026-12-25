import { LocaleConfig } from "../types/index.js";

export const enUS: LocaleConfig = {
  code: "en-US",
  decimal: ".",
  thousands: ",",
  units: {},
  suffixes: {
    thousand: "K",
    million: "M",
    billion: "B",
    trillion: "T",
  },
};

export default enUS;
