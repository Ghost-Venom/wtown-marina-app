import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { marina, hours } from '../data';
import { Card, SectionTitle } from '../components/ui';

export default function InfoScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(4) }}
      showsVerticalScrollIndicator={false}
    >
      <SectionTitle sub="Hours, contact & location">Marina Info</SectionTitle>

      <Card style={{ marginBottom: spacing(1.5) }}>
        <Text style={styles.cardTitle}>Hours</Text>
        {hours.map((h) => (
          <View key={h.day} style={styles.hourRow}>
            <Text style={styles.day}>{h.day}</Text>
            <Text style={styles.time}>{h.time}</Text>
          </View>
        ))}
        <Text style={styles.note}>Hours are seasonal — call ahead to confirm.</Text>
      </Card>

      <Card style={{ marginBottom: spacing(1.5) }}>
        <Text style={styles.cardTitle}>Contact</Text>
        <ContactRow
          icon="📞"
          label={marina.phone}
          onPress={() => Linking.openURL(`tel:${marina.phoneRaw}`)}
        />
        <ContactRow
          icon="✉️"
          label={marina.email}
          onPress={() => Linking.openURL(`mailto:${marina.email}`)}
        />
        <ContactRow
          icon="🌐"
          label="wtownmarina.com"
          onPress={() => Linking.openURL(marina.website)}
        />
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Location</Text>
        <Text style={styles.address}>{marina.address}</Text>
        <ContactRow
          icon="🧭"
          label="Open in Maps"
          onPress={() =>
            Linking.openURL(
              `https://maps.google.com/?q=${encodeURIComponent(marina.mapsQuery)}`
            )
          }
        />
      </Card>

      <Text style={styles.footer}>© 2026 Williamstown Marina</Text>
    </ScrollView>
  );
}

function ContactRow({ icon, label, onPress }) {
  return (
    <Text style={styles.contact} onPress={onPress}>
      {icon}  {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.sky },
  cardTitle: { fontSize: 17, fontWeight: '800', color: colors.navy, marginBottom: spacing(1) },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing(0.75),
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  day: { color: colors.ink, fontWeight: '700', fontSize: 14 },
  time: { color: colors.muted, fontSize: 14 },
  note: { color: colors.muted, fontSize: 13, marginTop: spacing(1), fontStyle: 'italic' },
  contact: {
    color: colors.teal,
    fontSize: 16,
    fontWeight: '700',
    paddingVertical: spacing(1),
  },
  address: { color: colors.ink, fontSize: 15, lineHeight: 22, marginBottom: spacing(0.5) },
  footer: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: spacing(2.5) },
});
