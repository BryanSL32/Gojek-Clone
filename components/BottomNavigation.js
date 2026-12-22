import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';

export default function BottomNavigation() {
  const navItems = [
    { id: '1', icon: '🏠', label: 'Home', active: true },
    { id: '2', icon: '📊', label: 'Activity', active: false },
    { id: '3', icon: '💬', label: 'Inbox', active: false },
    { id: '4', icon: '👤', label: 'Account', active: false },
  ];

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item) => (
        <Pressable key={item.id} style={styles.navItem}>
          <Text style={[styles.navIcon, item.active && styles.navIconActive]}>
            {item.icon}
          </Text>
          <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 4,
    flex: 1,
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 2,
    opacity: 0.6,
  },
  navIconActive: {
    opacity: 1,
  },
  navLabel: {
    fontSize: 11,
    color: '#777777',
    fontWeight: '500',
  },
  navLabelActive: {
    color: '#00b894',
    fontWeight: '700',
  },
});