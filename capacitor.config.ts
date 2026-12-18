import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.canacreid.conterku',
  appName: 'ConterKu',
  webDir: 'www',
  backgroundColor: '#F6F6F4',
  android: {
    backgroundColor: '#F6F6F4',
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 900,
      launchAutoHide: true,
      backgroundColor: '#F6F6F4',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#F6F6F4',
      overlaysWebView: false,
    },
  },
};

export default config;
