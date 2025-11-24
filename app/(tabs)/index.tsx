import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

const FEATURES = [
  { title: 'Danh sách sinh viên', route: '/students', icon: '👥', color: '#4f46e5' },
  { title: 'Đếm ngược', route: '/countdown', icon: '⏱️', color: '#f59e0b' },
  { title: 'Công việc', route: '/todo', icon: '✅', color: '#10b981' },
  { title: 'Thư viện ảnh', route: '/gallery', icon: '🖼️', color: '#ec4899' },
  { title: 'Thời tiết', route: '/weather', icon: '🌤️', color: '#06b6d4' },
  { title: 'Bài viết', route: '/posts', icon: '📰', color: '#8b5cf6' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Tính năng</Text>
        <Text style={styles.subtitle}>Chọn tính năng bạn muốn xem</Text>
      </View>

      <View style={styles.grid}>
        {FEATURES.map((feature) => (
          <TouchableOpacity
            key={feature.route}
            style={[styles.card, { borderLeftColor: feature.color, borderLeftWidth: 4 }]}
            onPress={() => router.push(feature.route as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{feature.icon}</Text>
            <Text style={styles.cardTitle}>{feature.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  grid: {
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    fontSize: 32,
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
});
