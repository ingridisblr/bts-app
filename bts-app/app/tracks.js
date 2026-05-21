import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { fetchAlbumTracks, typeColor, formatDuration } from '../services/musicbrainzApi';
import TrackRow from '../components/TrackRow';

export default function TracksScreen() {
  const { albumId, albumTitle, albumType, albumDate } = useLocalSearchParams();
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const color = typeColor(albumType);
  const year = albumDate?.substring(0, 4) ?? '';

  useEffect(() => {
    fetchAlbumTracks(albumId)
      .then(setTracks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [albumId]);

  const totalDuration = tracks.reduce((acc, t) => acc + (t.length || 0), 0);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: albumTitle, headerStyle: { backgroundColor: color + 'cc' } }} />

      {}
      <View style={[styles.cover, { backgroundColor: color }]}>
        <Text style={styles.coverInitials}>
          {albumTitle
            .split(' ')
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() ?? '')
            .join('')}
        </Text>
        <Text style={styles.coverTitle}>{albumTitle}</Text>
        <Text style={styles.coverMeta}>
          BTS · {year} · {albumType}
        </Text>
      </View>

      {}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={color} />
          <Text style={styles.loadingText}>Carregando faixas...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>❌ {error}</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={tracks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TrackRow track={item} accentColor={color} />
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Faixas não encontradas.</Text>
            }
            ListFooterComponent={
              tracks.length > 0 ? (
                <View style={styles.footer}>
                  <Text style={styles.footerText}>
                    {tracks.length} faixas · Duração total: {formatDuration(totalDuration)}
                  </Text>
                  <Text style={styles.footerSub}>
                    Fonte: MusicBrainz (musicbrainz.org)
                  </Text>
                </View>
              ) : null
            }
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  cover: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    gap: 6,
  },
  coverInitials: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 64,
    fontWeight: '900',
    lineHeight: 70,
  },
  coverTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  coverMeta: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    color: '#aaa',
    fontSize: 14,
  },
  errorText: {
    color: '#f87171',
    fontSize: 15,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 32,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    color: '#888',
    fontSize: 13,
  },
  footerSub: {
    color: '#555',
    fontSize: 11,
  },
});
