import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.blockoria.game',
  appName: 'BLOCKORIA',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#10131c',
  ios: {
    contentInset: 'automatic'
  },
  android: {
    backgroundColor: '#10131c'
  }
};

export default config;
