import '@expo/metro-runtime';

// MSW on by default. Set EXPO_PUBLIC_MOCK_API=false in .env to use a real backend.
// Use require() here — dynamic import() breaks Metro's module graph (unknown module "1003").
const shouldMock = process.env.EXPO_PUBLIC_MOCK_API !== 'false';

if (shouldMock) {
  require('./msw.polyfills.js');
  const { server } = require('./src/mocks/server.js');
  server.listen({ onUnhandledRequest: 'bypass' });
}

require('expo-router/entry');
