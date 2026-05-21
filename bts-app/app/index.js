import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useBTSData } from '../hooks/useBTSData';
import AlbumCard from '../components/AlbumCard';
import FilterBar from '../components/FilterBar';

export default function HomeScreen() {
  const router = useRouter();
  const { artist, albums, loading, error } = useBTSData();
  const [filter, setFilter] = useState('Todos');

  const filtered = useMemo(() => {
    if (filter === 'Todos') return albums;
    return albums.filter(
      (a) => a['primary-type']?.toLowerCase() === filter.toLowerCase()
    );
  }, [albums, filter]);

  const handleAlbumPress = (album) => {
    router.push({
      pathname: '/tracks',
      params: {
        albumId: album.id,
        albumTitle: album.title,
        albumType: album['primary-type'] || 'Release',
        albumDate: album['first-release-date'] || '',
      },
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#c084fc" />
        <Text style={styles.loadingText}>Carregando discografia do BTS...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <Text style={styles.errorSub}>Verifique sua conexão com a internet.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: 'BTS Discografia' }} />

      {}
      <View style={styles.artistHeader}>
        <View style={styles.artistAvatar}>
          <Text style={styles.avatarText}>BTS</Text>
        </View>
        <View style={styles.artistInfo}>
          <Text style={styles.artistName}>BTS (방탄소년단)</Text>
          <Text style={styles.artistSub}>
            {artist?.['life-span']?.begin?.substring(0, 4) ?? '2013'} · Seoul, Coreia do Sul
          </Text>
          <Text style={styles.albumCount}>{albums.length} lançamentos</Text>
        </View>
      </View>

      {}
      <FilterBar active={filter} onChange={setFilter} />

      {}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <AlbumCard album={item} onPress={handleAlbumPress} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum item nessa categoria.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0f0f1a',
  },
  loadingText: {
    color: '#c084fc',
    fontSize: 15,
  },
  errorText: {
    color: '#f87171',
    fontSize: 16,
    fontWeight: '700',
  },
  errorSub: {
    color: '#888',
    fontSize: 13,
  },
  artistHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
    backgroundColor: '#1a0533',
    borderBottomWidth: 1,
    borderBottomColor: '#2a1045',
  },
  artistAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#7b2fbe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 20,
  },
  artistInfo: {
    flex: 1,
    gap: 3,
  },
  artistName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },
  artistSub: {
    color: '#c084fc',
    fontSize: 13,
  },
  albumCount: {
    color: '#888',
    fontSize: 12,
  },
  list: {
    paddingTop: 8,
    paddingBottom: 32,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 48,
    fontSize: 15,
  },
});
