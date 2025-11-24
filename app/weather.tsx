import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { OPEN_WEATHER_API_KEY } from './config';

export default function WeatherScreen() {
  const [city, setCity] = useState('Hanoi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  async function fetchWeather() {
    if (!OPEN_WEATHER_API_KEY) {
      setError('Chưa có API key. Thêm vào app/config.ts');
      return;
    }
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${OPEN_WEATHER_API_KEY}`
      );
      if (!res.ok) throw new Error('Không tìm thấy thành phố');
      const json = await res.json();
      setData(json);
    } catch (e: any) {
      setError(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thời tiết</Text>
      <TextInput value={city} onChangeText={setCity} style={styles.input} placeholder="Nhập tên thành phố" placeholderTextColor="#999" />
      <TouchableOpacity style={styles.button} onPress={fetchWeather}>
        <Text style={styles.buttonText}>Kiểm tra</Text>
      </TouchableOpacity>
      <View style={{ height: 20 }} />
      {loading && <ActivityIndicator size="large" color="#4f46e5" />}
      {error && <Text style={styles.error}>{error}</Text>}
      {data && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>{data.name}</Text>
          <Text style={styles.temp}>{Math.round(data.main?.temp)}°C</Text>
          <Text style={styles.description}>{data.weather?.[0]?.description}</Text>
          <View style={styles.divider} />
          <Text style={styles.detail}>💧 Độ ẩm: {data.main?.humidity}%</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e1e4e8', padding: 16, borderRadius: 12, marginBottom: 16, fontSize: 16, color: '#1a1a1a' },
  button: { backgroundColor: '#4f46e5', padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  error: { color: '#ef4444', fontSize: 14, textAlign: 'center' },
  resultCard: { backgroundColor: '#fff', padding: 24, borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  resultTitle: { fontSize: 20, fontWeight: '600', color: '#1a1a1a', marginBottom: 8 },
  temp: { fontSize: 48, fontWeight: '700', color: '#4f46e5', marginVertical: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 16 },
  divider: { width: '100%', height: 1, backgroundColor: '#f0f0f0', marginVertical: 16 },
  detail: { fontSize: 16, color: '#666' },
});
