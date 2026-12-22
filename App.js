import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import Header from './components/Header';
import ServiceGrid from './components/ServiceGrid';
import PromoBanner from './components/PromoBanner';
import MerchantsSection from './components/MerchantsSection';
import BottomNavigation from './components/BottomNavigation';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#00b894" translucent={false} />

      {/* 1. Header Component */}
      <Header userName="Bryan" location="Medan" />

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});