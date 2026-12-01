import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.gistgh.app",
  appName: "GistGH",
  webDir: "dist",
  backgroundColor: "#07080c",
  android: {
    allowMixedContent: false,
  },
  server: {
    androidScheme: "https",
  },
};

export default config;
