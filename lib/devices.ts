import type { WallpaperSettings } from "./schema";

function preset<T extends string>(
  id: T,
  name: string,
  width: number,
  height: number,
) {
  return {
    id,
    name,
    width,
    height,
    topOffsetPercent: id === "iphone-se" ? 0.25 : 0.27,
    bottomOffsetPercent: id === "iphone-se" ? 0.07 : 0.08,
  };
}
export const DEVICES = {
  "iphone-13-mini": preset("iphone-13-mini", "iPhone 13 mini", 1080, 2340),
  "iphone-13": preset("iphone-13", "iPhone 13", 1170, 2532),
  "iphone-13-pro": preset("iphone-13-pro", "iPhone 13 Pro", 1170, 2532),
  "iphone-13-pro-max": preset(
    "iphone-13-pro-max",
    "iPhone 13 Pro Max",
    1284,
    2778,
  ),
  "iphone-14": preset("iphone-14", "iPhone 14", 1170, 2532),
  "iphone-14-plus": preset("iphone-14-plus", "iPhone 14 Plus", 1284, 2778),
  "iphone-14-pro": preset("iphone-14-pro", "iPhone 14 Pro", 1179, 2556),
  "iphone-14-pro-max": preset(
    "iphone-14-pro-max",
    "iPhone 14 Pro Max",
    1290,
    2796,
  ),
  "iphone-15": preset("iphone-15", "iPhone 15", 1179, 2556),
  "iphone-15-plus": preset("iphone-15-plus", "iPhone 15 Plus", 1290, 2796),
  "iphone-15-pro": preset("iphone-15-pro", "iPhone 15 Pro", 1179, 2556),
  "iphone-15-pro-max": preset(
    "iphone-15-pro-max",
    "iPhone 15 Pro Max",
    1290,
    2796,
  ),
  "iphone-16": preset("iphone-16", "iPhone 16", 1179, 2556),
  "iphone-16-plus": preset("iphone-16-plus", "iPhone 16 Plus", 1290, 2796),
  "iphone-16-pro": preset("iphone-16-pro", "iPhone 16 Pro", 1206, 2622),
  "iphone-16-pro-max": preset(
    "iphone-16-pro-max",
    "iPhone 16 Pro Max",
    1320,
    2868,
  ),
  "iphone-16e": preset("iphone-16e", "iPhone 16e", 1170, 2532),
  "iphone-17": preset("iphone-17", "iPhone 17", 1206, 2622),
  "iphone-17-pro": preset("iphone-17-pro", "iPhone 17 Pro", 1206, 2622),
  "iphone-17-pro-max": preset(
    "iphone-17-pro-max",
    "iPhone 17 Pro Max",
    1320,
    2868,
  ),
  "iphone-17e": preset("iphone-17e", "iPhone 17e", 1170, 2532),
  "iphone-air": preset("iphone-air", "iPhone Air", 1260, 2736),
  "iphone-se": preset("iphone-se", "iPhone SE (3rd gen)", 750, 1334),
  "galaxy-s23": preset("galaxy-s23", "Galaxy S23", 1080, 2340),
  "galaxy-s23-plus": preset("galaxy-s23-plus", "Galaxy S23+", 1080, 2340),
  "galaxy-s23-ultra": preset(
    "galaxy-s23-ultra",
    "Galaxy S23 Ultra",
    1440,
    3088,
  ),
  "galaxy-s23-fe": preset("galaxy-s23-fe", "Galaxy S23 FE", 1080, 2340),
  "galaxy-s24": preset("galaxy-s24", "Galaxy S24", 1080, 2340),
  "galaxy-s24-plus": preset("galaxy-s24-plus", "Galaxy S24+", 1440, 3120),
  "galaxy-s24-ultra": preset(
    "galaxy-s24-ultra",
    "Galaxy S24 Ultra",
    1440,
    3120,
  ),
  "galaxy-s24-fe": preset("galaxy-s24-fe", "Galaxy S24 FE", 1080, 2340),
  "galaxy-s25": preset("galaxy-s25", "Galaxy S25", 1080, 2340),
  "galaxy-s25-plus": preset("galaxy-s25-plus", "Galaxy S25+", 1440, 3120),
  "galaxy-s25-ultra": preset(
    "galaxy-s25-ultra",
    "Galaxy S25 Ultra",
    1440,
    3120,
  ),
  "galaxy-s25-fe": preset("galaxy-s25-fe", "Galaxy S25 FE", 1080, 2340),
  "galaxy-s25-edge": preset("galaxy-s25-edge", "Galaxy S25 Edge", 1440, 3120),
  "galaxy-s26": preset("galaxy-s26", "Galaxy S26", 1080, 2340),
  "galaxy-s26-plus": preset("galaxy-s26-plus", "Galaxy S26+", 1440, 3120),
  "galaxy-s26-ultra": preset(
    "galaxy-s26-ultra",
    "Galaxy S26 Ultra",
    1440,
    3120,
  ),
  universal: preset("universal", "Universal", 1080, 2400),
};
export type DeviceConfig = (typeof DEVICES)[keyof typeof DEVICES];
export const DEFAULT_DEVICE = "iphone-16-pro";
export function resolveDevice(settings: WallpaperSettings) {
  const device = DEVICES[settings.device];
  return settings.device === "universal" && settings.customSize
    ? { ...device, ...settings.customSize }
    : device;
}
