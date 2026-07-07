import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors, spacing } from './src/theme';
import { BrandHeader } from './src/components/ui';

import HomeScreen from './src/screens/HomeScreen';
import RentalsScreen from './src/screens/RentalsScreen';
import BookScreen from './src/screens/BookScreen';
import UpdatesScreen from './src/screens/UpdatesScreen';
import InfoScreen from './src/screens/InfoScreen';

const TABS = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'rentals', label: 'Rentals', icon: '⛴️' },
  { key: 'book', label: 'Book', icon: '📅' },
  { key: 'updates', label: 'Updates', icon: '📣' },
  { key: 'info', label: 'Info', icon: 'ℹ️' },
];

const SUBTITLES = {
  home: null,
  rentals: 'Rentals & pricing',
  book: 'Request a booking',
  updates: 'News & events',
  info: 'Hours & contact',
};

export default function App() {
  const [tab, setTab] = useState('home');
  const [params, setParams] = useState(null);

  // Navigate between tabs, optionally passing params (e.g. preselected rental).
  const navigate = (next, nextParams = null) => {
    setParams(nextParams);
    setTab(next);
  };

  const renderScreen = () => {
    switch (tab) {
      case 'home':
        return <HomeScreen onNavigate={navigate} />;
      case 'rentals':
        return <RentalsScreen onNavigate={navigate} />;
      case 'book':
        return <BookScreen initialParams={params} />;
      case 'updates':
        return <UpdatesScreen />;
      case 'info':
        return <InfoScreen />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <BrandHeader subtitle={SUBTITLES[tab]} />
      </View>

      <View style={styles.body}>{renderScreen()}</View>

      <View style={styles.tabBar}>
        {TABS.map((t) => {
          const active = t.key === tab;
          return (
            <Pressable key={t.key} style={styles.tab} onPress={() => navigate(t.key)}>
              <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{t.icon}</Text>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{t.label}</Text>
              {active ? <View style={styles.tabDot} /> : <View style={styles.tabDotHidden} />}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.navy,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: colors.navy,
    paddingTop: spacing(1.5),
  },
  body: { flex: 1, backgroundColor: colors.sky },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingBottom: spacing(1),
    paddingTop: spacing(1),
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { fontSize: 20, opacity: 0.55 },
  tabIconActive: { opacity: 1 },
  tabLabel: { fontSize: 11, color: colors.muted, fontWeight: '700', marginTop: 2 },
  tabLabelActive: { color: colors.navy },
  tabDot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: colors.gold,
    marginTop: 3,
  },
  tabDotHidden: { width: 5, height: 5, marginTop: 3 },
});
