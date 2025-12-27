const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add web-specific module resolution
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web') {
    if (moduleName === 'expo-secure-store') {
      return {
        filePath: __dirname + '/expo-secure-store.web.js',
        type: 'sourceFile',
      };
    }
    if (moduleName === 'expo-clipboard') {
      return {
        filePath: __dirname + '/expo-clipboard.web.js',
        type: 'sourceFile',
      };
    }
    if (moduleName === 'expo-local-authentication') {
      return {
        filePath: __dirname + '/expo-local-authentication.web.js',
        type: 'sourceFile',
      };
    }
  }
  
  // Default resolver
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
