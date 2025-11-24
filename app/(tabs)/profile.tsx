import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ProfileTab() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>DU</Text>
        </View>
        <Text style={styles.name}>Demo User</Text>
        <Text style={styles.email}>demo@example.com</Text>
      </View>
      
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tên đăng nhập</Text>
          <Text style={styles.infoValue}>demo</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>demo@example.com</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Vai trò</Text>
          <Text style={styles.infoValue}>Người dùng</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: { flex: 1, padding: 20, backgroundColor: '#f5f7fa' }, 
  header: { alignItems: 'center', marginBottom: 32, marginTop: 20 },
  avatar: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#4f46e5', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#fff' },
  name: { fontSize: 24, fontWeight: '700', color: '#1a1a1a', marginBottom: 4 },
  email: { fontSize: 16, color: '#666' },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  infoLabel: { fontSize: 16, color: '#666' },
  infoValue: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  divider: { height: 1, backgroundColor: '#f0f0f0' },
});
