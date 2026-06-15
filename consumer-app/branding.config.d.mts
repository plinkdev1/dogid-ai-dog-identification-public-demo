export type Branding = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  assistant: {
    name: string;
    title: string;
  };
  navStyle: "tabs" | "drawer";
  scanButton: "docked" | "floating";
  desktopLayout: "full" | "frame";
  colors: {
    primary: string;
    primaryStrong: string;
    primarySoft: string;
  };
  themeColorHex: string;
  assets: {
    icon: string;
    mark: string;
  };
};

export declare const BRANDING: Branding;
