import { LocaleConfig } from "../types/index.js";

export const deDE: LocaleConfig = {
  code: "de-DE",
  decimal: ",",
  thousands: ".",
  units: {},
  suffixes: {
    thousand: "Tsd",
    million: "Mio",
    billion: "Mrd",
    trillion: "Bio",
  },
};

export default deDE;
