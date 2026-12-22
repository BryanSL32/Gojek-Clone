import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function ServiceGrid() {
  const services = [
    { id: '1', name: 'Go-Ride', emoji: '🏍️', color: '#e8f5e9' },
    { id: '2', name: 'Go-Food', emoji: '🍕', color: '#ffebee' },
    { id: '3', name: 'Go-Send', emoji: '📦', color: '#e3f2fd' },
    { id: '4', name: 'Go-Play', emoji: '🎮', color: '#f3e5f5' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Layanan Populer</Text>
      <View style={styles.serviceGrid}>
        {services.map((service) => (
          <Pressable
            key={service.id}
            style={({ pressed }) => [
              styles.serviceCard,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View style={[styles.iconContainer, { backgroundColor: service.color }]}>
              <Text style={styles.serviceEmoji}>{service.emoji}</Text>
            </View>
            <Text style={styles.serviceName}>{service.name}</Text>
          </Pressable>
        ))}
      </View>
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
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceEmoji: {
    fontSize: 28,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
});