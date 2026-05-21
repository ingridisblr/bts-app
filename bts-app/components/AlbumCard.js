import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { typeColor } from '../services/musicbrainzApi';

export default function AlbumCard({ album, onPress }) {
  const type = album['primary-type'] || 'Release';
  const date = album['first-release-date'] || 'Data desconhecida';
  const year = date.substring(0, 4);
  const color = typeColor(type);
  const title = album.title;

  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(album)} activeOpacity={0.8}>
      <View style={[styles.cover, { backgroundColor: color }]}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        <Text style={styles.year}>{year}</Text>
        <View style={[styles.typeBadge, { backgroundColor: color + '33', borderColor: color }]}>
          <Text style={[styles.typeText, { color }]}>{type}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1e1e2e',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  cover: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 4,
  },
  title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  year: {
    color: '#aaa',
    fontSize: 12,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 2,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
