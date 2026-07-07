import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, spacing, radius } from '../theme';
import { rentals, marina } from '../data';
import { Card, SectionTitle, PrimaryButton, Notice } from '../components/ui';

export default function BookScreen({ initialParams }) {
  const [rentalId, setRentalId] = useState(initialParams?.rentalId || rentals[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [party, setParty] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const selected = rentals.find((r) => r.id === rentalId);

  const submit = async () => {
    if (!name.trim() || !phone.trim() || !date.trim()) {
      setError('Please fill in your name, phone, and preferred date.');
      return;
    }
    setError('');

    const subject = `Rental Request — ${selected.name}`;
    const body =
      `New rental request from the Williamstown Marina app:\n\n` +
      `Rental: ${selected.name}\n` +
      `Preferred date: ${date}\n` +
      `Party size: ${party || '—'}\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || '—'}\n\n` +
      `Notes: ${notes || '—'}\n`;

    const url = `mailto:${marina.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    try {
      await Linking.openURL(url);
      setSubmitted(true);
    } catch (e) {
      setError('Could not open your email app. Please call us at ' + marina.phone + '.');
    }
  };

  if (submitted) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.pad}>
        <Card style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 46 }}>✅</Text>
          <Text style={styles.doneTitle}>Request Ready to Send</Text>
          <Text style={styles.doneBody}>
            Your request for {selected.name} was handed to your email app. Send it and the marina
            will confirm availability and rates. Prefer to talk? Call {marina.phone}.
          </Text>
          <PrimaryButton
            label="Make Another Request"
            onPress={() => setSubmitted(false)}
            style={{ marginTop: spacing(2), alignSelf: 'stretch' }}
          />
        </Card>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.pad}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle sub="Tell us what you'd like — we'll confirm availability">
          Request a Booking
        </SectionTitle>

        <Text style={styles.label}>Choose a rental</Text>
        <View style={styles.chips}>
          {rentals.map((r) => {
            const active = r.id === rentalId;
            return (
              <Pressable
                key={r.id}
                onPress={() => setRentalId(r.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {r.emoji} {r.name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Field label="Full name *" value={name} onChangeText={setName} placeholder="Jane Boater" />
        <Field
          label="Phone *"
          value={phone}
          onChangeText={setPhone}
          placeholder="859-000-0000"
          keyboardType="phone-pad"
        />
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field
          label="Preferred date *"
          value={date}
          onChangeText={setDate}
          placeholder="e.g. Sat, July 18"
        />
        <Field
          label="Party size"
          value={party}
          onChangeText={setParty}
          placeholder="How many guests?"
          keyboardType="number-pad"
        />
        <Field
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything else we should know?"
          multiline
        />

        {error ? (
          <View style={{ marginTop: spacing(1) }}>
            <Notice tone="alert" body={error} />
          </View>
        ) : null}

        <PrimaryButton
          label="Send Request"
          onPress={submit}
          style={{ marginTop: spacing(2) }}
        />
        <Text style={styles.footnote}>
          This opens your email app with the request pre-filled to {marina.email}. No payment is
          taken here.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, multiline, ...props }) {
  return (
    <View style={{ marginTop: spacing(1.5) }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMulti]}
        placeholderTextColor={colors.muted}
        multiline={multiline}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.sky },
  pad: { padding: spacing(2), paddingBottom: spacing(6) },
  label: { color: colors.navy, fontWeight: '700', fontSize: 14, marginBottom: 6 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(1.5),
    fontSize: 16,
    color: colors.ink,
  },
  inputMulti: { minHeight: 90, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(1) },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(1),
  },
  chipActive: { borderColor: colors.gold, backgroundColor: colors.sand },
  chipText: { color: colors.muted, fontWeight: '700', fontSize: 13 },
  chipTextActive: { color: colors.navyDark },
  footnote: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: spacing(1.5), textAlign: 'center' },
  doneTitle: { fontSize: 22, fontWeight: '900', color: colors.navy, marginTop: spacing(1) },
  doneBody: { color: colors.muted, fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: spacing(1) },
});
