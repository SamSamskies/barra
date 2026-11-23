// Local entry so Metro resolves from the app package instead of through
// pnpm's nested node_modules symlink from the monorepo server root.
// Without this, Expo Go fails with "Unable to resolve module
// ./artifacts/mobile/node_modules/expo-router/entry" after dependency updates.
import 'expo-router/entry';
