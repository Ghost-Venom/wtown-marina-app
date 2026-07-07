import React from 'react';
import { Text, ScrollView, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme';
import { updates } from '../data';
import { Card, SectionTitle, Pill } from '../components/ui';

function fmt(d) {
  try {
    return new Date(d + 'T00:00:00').toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch (e) {
    return d;
  }
}

export default function UpdatesScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ padding: spacing(2), paddingBottom: spacing(4) }}
      showsVerticalScrollIndicator={false}
    >
      <SectionTitle sub="News, events & announcements">Updates</SectionTitle>

      {updates.map((u) => (
        <Card key={u.id} style={{ marginBottom: spacing(1.5) }}>
          <View style={styles.row}>
            <Text style={styles.date}>{fmt(u.date)}</Text>
            {u.pinned ? <Pill>📌 Pinned</Pill> : null}
          </View>
          <Text style={styles.title}>{u.title}</Text>
          <Text style={styles.body}>{u.body}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.sky },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  date: { color: colors.teal, fontWeight: '800', fontSize: 12, letterSpacing: 0.5 },
  title: { color: colors.navy, fontSize: 18, fontWeight: '800', marginTop: 6 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 6 },
});
