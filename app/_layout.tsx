import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: 'Đăng nhập' }} />
        <Stack.Screen name="students" options={{ title: 'Danh sách sinh viên' }} />
        <Stack.Screen name="countdown" options={{ title: 'Đếm ngược' }} />
        <Stack.Screen name="todo" options={{ title: 'Công việc' }} />
        <Stack.Screen name="gallery" options={{ title: 'Thư viện ảnh' }} />
        <Stack.Screen name="weather" options={{ title: 'Thời tiết' }} />
        <Stack.Screen name="posts" options={{ title: 'Bài viết' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
