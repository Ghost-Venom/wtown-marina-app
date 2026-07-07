import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { colors, radius, spacing, shadow } from '../theme';
import { marina } from '../data';

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ children, sub }) {
  return (
    <View style={{ marginBottom: spacing(1.5) }}>
      <Text style={styles.sectionTitle}>{children}</Text>
      {sub ? <Text style={styles.sectionSub}>{sub}</Text> : null}
    </View>
  );
}

export function Pill({ children }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillText}>{children}</Text>
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && styles.btnDisabled,
        pressed && !disabled && styles.btnPressed,
        style,
      ]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

export function GhostButton({ label, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.ghost, pressed && { opacity: 0.6 }, style]}
    >
      <Text style={styles.ghostText}>{label}</Text>
    </Pressable>
  );
}

export function Notice({ title, body, tone = 'info' }) {
  const toneStyle =
    tone === 'alert'
      ? { bg: '#FBEAE8', border: colors.danger, text: colors.danger }
      : { bg: colors.sand, border: colors.gold, text: colors.ink };
  return (
    <View
      style={[
        styles.notice,
        { backgroundColor: toneStyle.bg, borderLeftColor: toneStyle.border },
      ]}
    >
      {title ? (
        <Text style={[styles.noticeTitle, { color: toneStyle.text }]}>{title}</Text>
      ) : null}
      {body ? <Text style={styles.noticeBody}>{body}</Text> : null}
    </View>
  );
}

export function BrandHeader({ subtitle }) {
  return (
    <View style={styles.brand}>
      <Image source={require('../../assets/logo.png')} style={styles.brandLogo} resizeMode="contain" />
      <View style={{ flex: 1 }}>
        <Text style={styles.brandName}>{marina.name}</Text>
        <Text style={styles.brandSub}>{subtitle || marina.tagline}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing(2),
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow,
  },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: colors.navy },
  sectionSub: { fontSize: 14, color: colors.muted, marginTop: 2 },
  pill: {
    backgroundColor: colors.sky,
    paddingHorizontal: spacing(1.25),
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  pillText: { color: colors.teal, fontWeight: '700', fontSize: 12 },
  btn: {
    backgroundColor: colors.gold,
    paddingVertical: spacing(1.75),
    borderRadius: radius.pill,
    alignItems: 'center',
    ...shadow,
  },
  btnPressed: { backgroundColor: colors.goldDark },
  btnDisabled: { backgroundColor: '#CBB98F' },
  btnText: { color: colors.navyDark, fontWeight: '800', fontSize: 16 },
  ghost: {
    paddingVertical: spacing(1.75),
    borderRadius: radius.pill,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  ghostText: { color: colors.navy, fontWeight: '800', fontSize: 16 },
  notice: {
    borderLeftWidth: 4,
    borderRadius: radius.sm,
    padding: spacing(1.5),
    marginBottom: spacing(1.25),
  },
  noticeTitle: { fontWeight: '800', fontSize: 15, marginBottom: 2 },
  noticeBody: { color: colors.ink, fontSize: 14, lineHeight: 20 },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.5),
    paddingHorizontal: spacing(2),
    paddingBottom: spacing(1.5),
  },
  brandLogo: { width: 52, height: 52, borderRadius: radius.sm },
  brandName: { color: colors.white, fontSize: 20, fontWeight: '900' },
  brandSub: { color: '#CDE4EE', fontSize: 13, marginTop: 2 },
});
