import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatDuration } from '../services/musicbrainzApi';

export default function TrackRow({ track, accentColor }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.number, { color: accentColor }]}>{track.number}</Text>
      <Text style={styles.title} numberOfLines={1}>{track.title}</Text>
      <Text style={styles.duration}>{formatDuration(track.length)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a3e',
  },
  number: {
    width: 28,
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    flex: 1,
    color: '#e0e0e0',
    fontSize: 14,
  },
  duration: {
    color: '#777',
    fontSize: 13,
    marginLeft: 8,
  },
});
