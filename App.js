import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#00b894" />

      {/* 1. Header Component */}
      <Header userName="Bryan" location="Jakarta Pusat" />

      {/* Main Content Area */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* 2. Service Grid (2x2) */}
        <ServiceGrid />

        {/* 3. Promo Banner Carousel */}
        <PromoBanner />

        {/* 4. Nearby Merchants Section */}
        <MerchantsSection />
      </ScrollView>

      {/* 5. Fixed Bottom Navigation */}
      <BottomNavigation />
    </SafeAreaView>
  );
}

// ==================== COMPONENTS ====================

// 1. Header Component
function Header({ userName = 'Bryan', location = 'Jakarta Pusat' }) {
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

// 2. Service Grid Component (2x2 Layout)
function ServiceGrid() {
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

// 3. Promo Banner Component (Horizontal Scroll)
function PromoBanner() {
  const promos = [
    { id: '1', title: 'Diskon 50% Go-Food', desc: 'Min. transaksi Rp 30rb', emoji: '🎉', bg: '#00b894' },
    { id: '2', title: 'Free Ongkir Go-Send', desc: 'Khusus pengiriman instan', emoji: '🚚', bg: '#0984e3' },
    { id: '3', title: 'Cashback 30% GoPay', desc: 'Berlaku di merchant pilihan', emoji: '💰', bg: '#6c5ce7' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Promo Spesial Untukmu</Text>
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

// 4. Merchants Section Component
function MerchantsSection() {
  const merchants = [
    { id: '1', name: 'Kopi Kenangan Mantan', emoji: '☕', rating: '4.8', distance: '0.8 km' },
    { id: '2', name: 'Nasi Goreng Spesial', emoji: '🍳', rating: '4.7', distance: '1.2 km' },
    { id: '3', name: 'Soto Ayam Madura', emoji: '🍲', rating: '4.9', distance: '1.5 km' },
    { id: '4', name: 'Bakso Solo Super', emoji: '🍜', rating: '4.6', distance: '2.0 km' },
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

// 5. Bottom Navigation Component
function BottomNavigation() {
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

// ==================== STYLES ====================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#00b894',
    paddingHorizontal: 16,
    paddingVertical: 16,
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

  // Main Content Container
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // Section Styles
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },

  // Service Grid (2 Columns)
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

  // Promo Banner Styles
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

  // Merchant Card Styles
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

  // Bottom Navigation Styles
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