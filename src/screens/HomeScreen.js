import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { marina, amenities, updates } from '../data';
import { Card, SectionTitle, PrimaryButton, GhostButton, Notice } from '../components/ui';

export default function HomeScreen({ onNavigate }) {
  const pinned = updates.find((u) => u.pinned);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(4) }}
      showsVerticalScrollIndicator={false}
    >
      <Card style={styles.hero}>
        <Text style={styles.heroKicker}>WELCOME TO</Text>
        <Text style={styles.heroTitle}>{marina.name}</Text>
        <Text style={styles.heroBlurb}>{marina.blurb}</Text>
        <PrimaryButton
          label="Book a Rental"
          onPress={() => onNavigate('book')}
          style={{ marginTop: spacing(2) }}
        />
        <GhostButton
          label="View Rentals"
          onPress={() => onNavigate('rentals')}
          style={{ marginTop: spacing(1.25) }}
        />
      </Card>

      {pinned ? (
        <View style={{ marginTop: spacing(2) }}>
          <Notice title={pinned.title} body={pinned.body} />
        </View>
      ) : null}

      <View style={{ marginTop: spacing(2) }}>
        <SectionTitle sub="On the water & on the dock">What's Here</SectionTitle>
        <View style={styles.grid}>
          {amenities.map((a) => (
            <View key={a.label} style={styles.amenity}>
              <Text style={styles.amenityIcon}>{a.icon}</Text>
              <Text style={styles.amenityLabel}>{a.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ marginTop: spacing(2) }}>
        <SectionTitle>Quick Actions</SectionTitle>
        <View style={{ gap: spacing(1.25) }}>
          <QuickRow label="📅  See updates & events" onPress={() => onNavigate('updates')} />
          <QuickRow
            label={`📞  Call ${marina.phone}`}
            onPress={() => Linking.openURL(`tel:${marina.phoneRaw}`)}
          />
          <QuickRow
            label="🧭  Get directions"
            onPress={() =>
              Linking.openURL(
                `https://maps.google.com/?q=${encodeURIComponent(marina.mapsQuery)}`
              )
            }
          />
          <QuickRow label="ℹ️  Hours & contact" onPress={() => onNavigate('info')} />
        </View>
      </View>
    </ScrollView>
  );
}

function QuickRow({ label, onPress }) {
  return (
    <Card style={styles.quick}>
      <Text style={styles.quickText} onPress={onPress}>
        {label}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.sky },
  hero: { backgroundColor: colors.white },
  heroKicker: { color: colors.teal, fontWeight: '800', letterSpacing: 1.5, fontSize: 12 },
  heroTitle: { color: colors.navy, fontSize: 28, fontWeight: '900', marginTop: 4 },
  heroBlurb: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: spacing(1) },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(1.25) },
  amenity: {
    width: '31.5%',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    paddingVertical: spacing(1.75),
  },
  amenityIcon: { fontSize: 26 },
  amenityLabel: { color: colors.ink, fontWeight: '700', fontSize: 12, marginTop: 6, textAlign: 'center' },
  quick: { paddingVertical: spacing(1.75) },
  quickText: { color: colors.navy, fontWeight: '700', fontSize: 16 },
});
