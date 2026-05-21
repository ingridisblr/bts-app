import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const FILTERS = ['Todos', 'Album', 'EP', 'Single'];

export default function FilterBar({ active, onChange }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map((f) => (
        <TouchableOpacity
          key={f}
          style={[styles.tab, active === f && styles.activeTab]}
          onPress={() => onChange(f)}
        >
          <Text style={[styles.tabText, active === f && styles.activeText]}>{f}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#1e1e2e',
    borderWidth: 1,
    borderColor: '#333',
  },
  activeTab: {
    backgroundColor: '#7b2fbe',
    borderColor: '#7b2fbe',
  },
  tabText: {
    color: '#aaa',
    fontWeight: '600',
    fontSize: 13,
  },
  activeText: {
    color: '#fff',
  },
});
