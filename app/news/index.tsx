import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function NewsIndex() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tin tức</Text>
        <Text style={styles.subtitle}>Xem các bài viết mới nhất</Text>
      </View>
      
      <TouchableOpacity style={styles.button} onPress={() => router.push('/posts')}>
        <Text style={styles.icon}>📰</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.buttonTitle}>Xem bài viết</Text>
          <Text style={styles.buttonSubtitle}>Danh sách các bài viết từ API</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: { flex: 1, padding: 20, backgroundColor: '#f5f7fa' }, 
  header: { marginBottom: 24 },
  title: { fontSize: 32, fontWeight: '700', color: '#1a1a1a', marginBottom: 4 }, 
  subtitle: { fontSize: 16, color: '#666' },
  button: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 16, 
    flexDirection: 'row', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: { fontSize: 32, marginRight: 16 },
  buttonTitle: { fontSize: 18, fontWeight: '600', color: '#1a1a1a' },
  buttonSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  arrow: { fontSize: 32, color: '#ccc', marginLeft: 8 },
});
