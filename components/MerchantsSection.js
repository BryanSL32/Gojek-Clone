import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';

export default function MerchantsSection() {
  const merchants = [
    { id: '1', name: 'Cafe Roti', emoji: '☕', rating: '4.8', distance: '0.8 km' },
    { id: '2', name: 'Nasi Goreng', emoji: '🍗', rating: '4.8', distance: '1.7 km' },
    { id: '3', name: 'Soto Ayam', emoji: '🍲', rating: '4.9', distance: '1.5 km' },
    { id: '4', name: 'Bakso Enak', emoji: '🍝', rating: '4.6', distance: '2.0 km' },
    { id: '5', name: 'Mie Goreng', emoji: '🍜', rating: '4.7', distance: '1.2 km' },
    { id: '6', name: 'Ayam Bakar', emoji: '🍖', rating: '4.5', distance: '2.3 km' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Restoran Terdekat</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {merchants.map((merchant) => (
          <Pressable key={merchant.id} style={styles.merchantCard}>
            <View style={styles.merchantImageContainer}>
              <Text style={styles.merchantEmoji}>{merchant.emoji}</Text>
            </View>
            <Text style={styles.merchantName} numberOfLines={1}>
              {merchant.name}
            </Text>
            <View style={styles.merchantMeta}>
              <Text style={styles.merchantRating}>⭐ {merchant.rating}</Text>
              <Text style={styles.merchantDot}>•</Text>
              <Text style={styles.merchantDistance}>{merchant.distance}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  merchantCard: {
    width: 140,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 10,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#eeeeee',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  merchantImageContainer: {
    width: '100%',
    height: 80,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  merchantEmoji: {
    fontSize: 36,
  },
  merchantName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  merchantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  merchantRating: {
    fontSize: 11,
    color: '#d63031',
    fontWeight: '600',
  },
  merchantDot: {
    fontSize: 11,
    color: '#888888',
    marginHorizontal: 4,
  },
  merchantDistance: {
    fontSize: 11,
    color: '#666666',
  },
});