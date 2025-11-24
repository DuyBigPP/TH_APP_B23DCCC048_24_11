import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plus, Edit2, Trash2 } from 'lucide-react-native';

const STORAGE_KEY = '@demo_todos_v1';

type Todo = { id: string; title: string; done?: boolean };

export default function TodoScreen() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {
      console.warn(e);
    }
  }

  async function persist(next: Todo[]) {
    setTodos(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn(e);
    }
  }

  function add() {
    if (!text.trim()) return Alert.alert('Enter a name');
    const next = [{ id: Date.now().toString(), title: text.trim(), done: false }, ...todos];
    setText('');
    persist(next);
  }

  function toggleDone(id: string) {
    persist(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id: string) {
    persist(todos.filter((t) => t.id !== id));
  }

  function edit(id: string) {
    const t = todos.find((x) => x.id === id);
    if (!t) return;
    Alert.prompt('Edit', undefined, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'OK', onPress: (val: string | undefined) => persist(todos.map((x) => (x.id === id ? { ...x, title: val || x.title } : x))) },
    ], 'plain-text', t.title);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Công việc</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="Nhập công việc mới" placeholderTextColor="#999" />
        <TouchableOpacity style={styles.addButton} onPress={add}>
          <Plus size={24} color="#fff" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
      <FlatList
        style={{ marginTop: 12 }}
        data={todos}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity onPress={() => toggleDone(item.id)} style={{ flex: 1 }}>
              <Text style={{ textDecorationLine: item.done ? 'line-through' : 'none', color: item.done ? '#999' : '#1a1a1a', fontSize: 15 }}>{item.title}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.editButton} onPress={() => edit(item.id)}>
              <Edit2 size={18} color="#666" strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => remove(item.id)}>
              <Trash2 size={18} color="#ef4444" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e1e4e8', padding: 14, borderRadius: 12, flex: 1, fontSize: 16, color: '#1a1a1a' },
  addButton: { backgroundColor: '#4f46e5', width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  row: { padding: 14, backgroundColor: '#fff', borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  editButton: { padding: 8 },
  deleteButton: { padding: 8 },
});
