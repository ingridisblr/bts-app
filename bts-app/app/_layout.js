import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0f0f1a' },
        headerTintColor: '#c084fc',
        headerTitleStyle: { fontWeight: 'bold', color: '#fff' },
        contentStyle: { backgroundColor: '#0f0f1a' },
      }}
    />
  );
}
