import React, { useRef, useState } from 'react';
import { FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';

const IMAGES = Array.from({ length: 12 }).map((_, i) => `https://picsum.photos/seed/${i + 1}/600/600`);
const { width, height } = Dimensions.get('window');

export default function GalleryScreen() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const flatRef = useRef<FlatList<string> | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Gallery</Text>
      <FlatList
        data={IMAGES}
        keyExtractor={(it) => it}
        numColumns={3}
        renderItem={({ item, index: idx }) => (
          <TouchableOpacity onPress={() => { setIndex(idx); setVisible(true); }} style={styles.thumbWrap}>
            <Image source={{ uri: item }} style={styles.thumb} />
          </TouchableOpacity>
        )}
      />

      <Modal visible={visible} transparent={false} onRequestClose={() => setVisible(false)}>
        <FlatList
          ref={(r) => { flatRef.current = r; }}
          data={IMAGES}
          horizontal
          pagingEnabled
          initialScrollIndex={index}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
          keyExtractor={(it) => it}
          renderItem={({ item }) => (
            <View style={{ width, height, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
              <Image source={{ uri: item }} style={{ width: width, height: width, resizeMode: 'contain' }} />
              <TouchableOpacity onPress={() => setVisible(false)} style={styles.closeBtn}>
                <Text style={{ color: '#fff' }}>Close</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1a1a1a' },
  thumbWrap: { flex: 1 / 3, padding: 6 },
  thumb: { width: '100%', aspectRatio: 1, borderRadius: 12, backgroundColor: '#e1e4e8' },
  closeBtn: { position: 'absolute', top: 50, right: 20, padding: 12, backgroundColor: '#4f46e5', borderRadius: 12 },
});
