// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
    rules: {
      // `@env` is provided via Babel (react-native-dotenv); it's not resolvable by ESLint
      'import/no-unresolved': ['error', { ignore: ['^@env$'] }],
    },
  },
]);
