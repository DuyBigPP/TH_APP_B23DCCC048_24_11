import React, { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, TextInput, Text, View, Vibration, TouchableOpacity } from 'react-native';

export default function CountdownScreen() {
  const [seconds, setSeconds] = useState('10');
  const [remaining, setRemaining] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current as any);
    };
  }, []);

  function start() {
    const sec = Math.max(0, Math.floor(Number(seconds) || 0));
    if (sec <= 0) {
      Alert.alert("Vui lòng nhập số giây > 0");
      return;
    }
    setRemaining(sec);
    if (timerRef.current) clearInterval(timerRef.current as any);
    timerRef.current = setInterval(() => {
      setRemaining((r) => {
        if ((r ?? 0) <= 1) {
          if (timerRef.current) clearInterval(timerRef.current as any);
          Vibration.vibrate();
          Alert.alert("Đã hết giờ!");
          return null;
        }
        return (r ?? 0) - 1;
      });
    }, 1000) as any;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đếm ngược</Text>
      <TextInput value={seconds} onChangeText={setSeconds} keyboardType="numeric" style={styles.input} placeholder="Nhập số giây" placeholderTextColor="#999" />
      <TouchableOpacity style={styles.button} onPress={start}>
        <Text style={styles.buttonText}>Bắt đầu</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
      <Text style={styles.big}>{remaining ?? '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e1e4e8', padding: 16, borderRadius: 12, marginBottom: 16, fontSize: 16, color: '#1a1a1a' },
  button: { backgroundColor: '#4f46e5', padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  big: { fontSize: 72, textAlign: 'center', marginTop: 40, fontWeight: '700', color: '#4f46e5' },
});
