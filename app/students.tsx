import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const students = Array.from({ length: 20 }).map((_, i) => ({
  id: `${i + 1}`,
  name: `Student ${i + 1}`,
  age: 18 + (i % 5),
  class: `Class ${String.fromCharCode(65 + (i % 4))}`,
}));

export default function StudentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Students</Text>
      <FlatList
        data={students}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => Alert.alert('Student', `${item.name}`)}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{`Age: ${item.age} • ${item.class}`}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  item: { padding: 16, backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  name: { fontSize: 17, fontWeight: '600', color: '#1a1a1a' },
  meta: { marginTop: 6, color: '#666', fontSize: 14 },
});
