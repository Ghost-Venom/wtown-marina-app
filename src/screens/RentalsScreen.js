import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { rentals } from '../data';
import { Card, SectionTitle, Pill, PrimaryButton } from '../components/ui';

export default function RentalsScreen({ onNavigate }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(4) }}
      showsVerticalScrollIndicator={false}
    >
      <SectionTitle sub="Pontoons & lakeside campsites">Rentals</SectionTitle>

      {rentals.map((r) => (
        <Card key={r.id} style={{ marginBottom: spacing(1.5) }}>
          <View style={styles.rowTop}>
            <Text style={styles.emoji}>{r.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{r.name}</Text>
              <Text style={styles.price}>{r.price}</Text>
            </View>
          </View>
          <Text style={styles.desc}>{r.desc}</Text>
          <View style={styles.pills}>
            <Pill>{r.duration}</Pill>
            <Pill>{r.capacity}</Pill>
          </View>
          <PrimaryButton
            label="Request This Rental"
            onPress={() => onNavigate('book', { rentalId: r.id })}
            style={{ marginTop: spacing(1.75) }}
          />
        </Card>
      ))}

      <Text style={styles.footnote}>
        Rates and availability are confirmed by the marina. Submit a request and we'll get back to
        you.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.sky },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: spacing(1.5) },
  emoji: { fontSize: 34 },
  name: { fontSize: 18, fontWeight: '800', color: colors.navy },
  price: { fontSize: 15, fontWeight: '700', color: colors.teal, marginTop: 2 },
  desc: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: spacing(1.25) },
  pills: { flexDirection: 'row', gap: spacing(1), marginTop: spacing(1.5), flexWrap: 'wrap' },
  footnote: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: spacing(1),
  },
});
