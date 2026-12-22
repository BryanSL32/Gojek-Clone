import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';

export default function Header({ userName = 'Bryan', location = 'Jakarta Pusat' }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.greeting}>Selamat Pagi, {userName}! 👋</Text>
        <Text style={styles.location}>📍 {location}</Text>
      </View>
      <Pressable style={styles.avatar}>
        <Text style={styles.avatarText}>👤</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#00b894',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 45 : 55,
    paddingBottom: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#e0e0e0',
    fontWeight: '500',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
  },
  avatarText: {
    fontSize: 22,
  },
});