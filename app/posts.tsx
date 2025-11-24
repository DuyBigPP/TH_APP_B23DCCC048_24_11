import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RefreshCw } from 'lucide-react-native';

export default function PostsScreen() {
  const [posts, setPosts] = useState<any[]>([]);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [query, setQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(20);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('https://w-api.baomoi.com/api/v1/content/get/list-by-custom?listType=region&imgSize=w100_r1x1&shortName=HO_CHI_MINH&ctime=1763968235&version=0.7.53&sig=ceba824e73abcf54fdb2ba4168b09bb03d01c0b48325666cfe3dccc6f10290e9&apiKey=kI44ARvPwaqL7v0KuDSM0rGORtdY1nnw');
      const json = await res.json();
      if (json.err === 0 && json.data?.items) {
        setAllPosts(json.data.items);
        setPosts(json.data.items.slice(0, 20));
        setDisplayCount(20);
      }
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  }

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  function loadMore() {
    if (loadingMore || displayCount >= allPosts.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      const newCount = displayCount + 20;
      setPosts(allPosts.slice(0, newCount));
      setDisplayCount(newCount);
      setLoadingMore(false);
    }, 500);
  }

  const filtered = posts.filter((p) => p.title?.toLowerCase().includes(query.toLowerCase()) || p.description?.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tin tức</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <TextInput placeholder="Tìm kiếm" style={styles.input} value={query} onChangeText={setQuery} placeholderTextColor="#999" />
        <TouchableOpacity style={styles.reloadButton} onPress={load}>
          <RefreshCw size={20} color="#fff" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(it) => String(it.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Image source={{ uri: item.thumb }} style={styles.thumbnail} />
            <View style={styles.content}>
              <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.itemBody} numberOfLines={3}>{item.description}</Text>
              <Text style={styles.publisher}>{item.publisher?.name}</Text>
            </View>
          </TouchableOpacity>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListFooterComponent={() => loadingMore ? <ActivityIndicator size="large" color="#4f46e5" style={{ marginVertical: 20 }} /> : displayCount >= allPosts.length && allPosts.length > 0 ? <Text style={styles.noMore}>Đã hết ({allPosts.length} bài)</Text> : null}
        ListEmptyComponent={() => loading ? <ActivityIndicator size="large" color="#4f46e5" style={{ marginTop: 20 }} /> : <Text style={styles.noMore}>Không có bài viết</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e1e4e8', padding: 12, borderRadius: 12, flex: 1, fontSize: 16, color: '#1a1a1a' },
  reloadButton: { backgroundColor: '#4f46e5', width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  item: { padding: 12, backgroundColor: '#fff', borderRadius: 12, marginVertical: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2, flexDirection: 'row', gap: 12 },
  thumbnail: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#e1e4e8' },
  content: { flex: 1 },
  itemTitle: { fontWeight: '600', fontSize: 15, color: '#1a1a1a', marginBottom: 4 },
  itemBody: { color: '#666', fontSize: 13, lineHeight: 18, marginBottom: 6 },
  publisher: { fontSize: 12, color: '#999', fontWeight: '500' },
  noMore: { textAlign: 'center', color: '#999', marginVertical: 16 },
});
