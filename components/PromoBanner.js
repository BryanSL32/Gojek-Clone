import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function PromoBanner() {
  const promos = [
    { id: '1', title: 'Diskon 50% Go-Food', desc: 'Min. transaksi Rp 30rb', emoji: '🎉', bg: '#00b894' },
    { id: '2', title: 'Free Ongkir Go-Send', desc: 'Khusus pengiriman instan', emoji: '🚚', bg: '#0984e3' },
    { id: '3', title: 'Cashback 30% GoPay', desc: 'Berlaku di merchant pilihan', emoji: '💰', bg: '#6c5ce7' },
    { id: '4', title: 'Promo Go-Ride', desc: 'Diskon perjalanan hingga 20%', emoji: '🏍️', bg: '#fd79a8' },
    { id: '5', title: 'Voucher Go-Play', desc: 'Main game seru, dapat hadiah!', emoji: '🎮', bg: '#e17055' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Promo Menarik</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {promos.map((promo) => (
          <View key={promo.id} style={[styles.promoBanner, { backgroundColor: promo.bg }]}>
            <Text style={styles.promoEmoji}>{promo.emoji}</Text>
            <View style={styles.promoTextContainer}>
              <Text style={styles.promoTitle}>{promo.title}</Text>
              <Text style={styles.promoDesc}>{promo.desc}</Text>
            </View>
          </View>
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
  promoBanner: {
    width: width * 0.75,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  promoEmoji: {
    fontSize: 36,
    marginRight: 12,
  },
  promoTextContainer: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  promoDesc: {
    fontSize: 12,
    color: '#f0f0f0',
  },
});