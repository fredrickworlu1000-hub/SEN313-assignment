import React, { memo, useEffect, useRef, useState } from 'react';
import {
  FlatList, Platform, Pressable, SafeAreaView, ScrollView,
  StyleSheet, Text, View,
} from 'react-native';
import { theme } from './theme';
import FlexboxScreen from './FlexboxScreen';

const DATA = Array.from({ length: 1000 }, (_, i) => ({ id: String(i), title: `Item ${i}` }));

/* ---------- Task 4: three components that consume the theme ---------- */
const Button = ({ label, onPress }: { label: string; onPress?: () => void }) => (
  <Pressable style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{label}</Text>
  </Pressable>
);

const Badge = ({ label }: { label: string }) => (
  <View style={styles.badge}><Text style={styles.badgeText}>{label}</Text></View>
);

// Task 3: platform-specific shadow/elevation lives in the Card
const Card = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.card}>{children}</View>
);

/* ---------- Task 1: ScrollView vs FlatList ---------- */
const Row = memo(({ title }: { title: string }) => (
  <View style={styles.row}><Text style={styles.body}>{title}</Text></View>
));

function ListDemo() {
  const [mode, setMode] = useState<'ScrollView' | 'FlatList'>('FlatList');
  const [ms, setMs] = useState<number | null>(null);
  const start = useRef(Date.now());

  useEffect(() => {
    start.current = Date.now();
    setMs(null);
    const t = setTimeout(() => setMs(Date.now() - start.current), 0);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.toggleRow}>
        {(['ScrollView', 'FlatList'] as const).map(m => (
          <Pressable key={m} onPress={() => setMode(m)}
            style={[styles.toggle, mode === m && styles.toggleActive]}>
            <Text style={mode === m ? styles.buttonText : styles.body}>{m}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.caption}>Mount time: {ms ?? '...'} ms (open Perf Monitor and scroll fast)</Text>
      {mode === 'ScrollView' ? (
        <ScrollView>{DATA.map(d => <Row key={d.id} title={d.title} />)}</ScrollView>
      ) : (
        <FlatList data={DATA} keyExtractor={d => d.id}
          renderItem={({ item }) => <Row title={item.title} />}
          initialNumToRender={10} windowSize={5} />
      )}
    </View>
  );
}

/* ---------- Task 2: header / scrollable body / fixed footer ---------- */
function FlexDemo() {
  return (
    <View style={styles.flexRoot}>
      <View style={styles.flexHeader}><Text style={styles.buttonText}>Header</Text></View>
      <ScrollView style={styles.flexBody} contentContainerStyle={{ padding: theme.spacing.md }}>
        {Array.from({ length: 20 }, (_, i) => (
          <View key={i} style={styles.flexBlock}><Text style={styles.body}>Body block {i + 1}</Text></View>
        ))}
      </ScrollView>
      <View style={styles.flexFooter}>
        <Text style={styles.body}>Home</Text>
        <Text style={styles.body}>Search</Text>
        <Text style={styles.body}>Profile</Text>
      </View>
    </View>
  );
}

/* ---------- Task 3 + 4 demo screen ---------- */
function CardDemo() {
  return (
    <ScrollView contentContainerStyle={{ padding: theme.spacing.md }}>
      <Card>
        <Text style={styles.title}>Platform: {Platform.OS}</Text>
        <Text style={styles.caption}>
          {Platform.OS === 'ios' ? 'Using shadowColor/Offset/Opacity/Radius' : 'Using elevation'}
        </Text>
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm, marginVertical: theme.spacing.sm }}>
          <Badge label="Themed" /><Badge label="Tokens" />
        </View>
        <Button label="Themed button" />
      </Card>
    </ScrollView>
  );
}

/* ---------- App shell ---------- */
const TABS = ['Lists', 'Flexbox', 'Card'] as const;

export default function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Lists');
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.tabBar}>
        {TABS.map(t => (
          <Pressable key={t} style={styles.tab} onPress={() => setTab(t)}>
            <Text style={[styles.body, tab === t && { color: theme.colors.primary, fontWeight: '700' }]}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ flex: 1 }}>
        {tab === 'Lists' && <ListDemo />}
        {tab === 'Flexbox' && <FlexboxScreen />}
        {tab === 'Card' && <CardDemo />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  body: { ...theme.typography.body, color: theme.colors.text },
  title: { ...theme.typography.title, color: theme.colors.text },
  caption: { ...theme.typography.caption, color: theme.colors.muted, padding: theme.spacing.sm },

  button: {
    backgroundColor: theme.colors.primary, paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md, borderRadius: theme.radius.md, alignItems: 'center',
  },
  buttonText: { color: theme.colors.onPrimary, fontWeight: '600' },
  badge: {
    backgroundColor: theme.colors.success, paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs, borderRadius: theme.radius.lg,
  },
  badgeText: { color: theme.colors.onPrimary, ...theme.typography.caption },

  card: {
    backgroundColor: theme.colors.surface, // required for iOS shadow
    padding: theme.spacing.md, borderRadius: theme.radius.lg,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
      android: { elevation: 6 },
    }),
  },

  row: { padding: theme.spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: theme.colors.muted },
  toggleRow: { flexDirection: 'row', padding: theme.spacing.sm, gap: theme.spacing.sm },
  toggle: { flex: 1, padding: theme.spacing.sm, alignItems: 'center', borderRadius: theme.radius.md, backgroundColor: theme.colors.surface },
  toggleActive: { backgroundColor: theme.colors.primary },

  flexRoot: { flex: 1 },
  flexHeader: { height: 60, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
  flexBody: { flex: 1 },
  flexBlock: { height: 80, backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, marginBottom: theme.spacing.sm, justifyContent: 'center', paddingHorizontal: theme.spacing.md },
  flexFooter: { height: 64, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: theme.colors.surface },

  tabBar: { flexDirection: 'row', backgroundColor: theme.colors.surface },
  tab: { flex: 1, alignItems: 'center', padding: theme.spacing.md },
});
