import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // bundled with Expo

const C = {
  bg: '#0B100F', card: '#16201D', cardAlt: '#1C2A26', text: '#FFFFFF',
  muted: '#9AA5A1', green: '#7BD88F', pill: '#2A3A35', gold: '#E8B93C',
};

type Tab = 'Home' | 'Energy' | 'Invest' | 'Feed';
const TABS: { name: Tab; icon: keyof typeof Ionicons.glyphMap }[] = [
  { name: 'Home', icon: 'grid-outline' },
  { name: 'Energy', icon: 'flash-outline' },
  { name: 'Invest', icon: 'leaf-outline' },
  { name: 'Feed', icon: 'newspaper-outline' },
];

const IMG = {
  map: require('./assets/map.png'),
  stock1: require('./assets/stock1.png'),
  stock2: require('./assets/stock2.png'),
  coin: require('./assets/coin.png'),
  indicator: require('./assets/home_indicator.png'),
  active1: require('./assets/active1.png'),
  active2: require('./assets/active2.png'),
  feed: require('./assets/feed.png'),
};

const STOCKS = [
  { id: '1', name: 'Millmando', delta: '0.523', info: '15.8% returns in 3 months', img: IMG.stock1 },
  { id: '2', name: 'Millmando', delta: '0.267', info: '7.5% returns in 9 months', img: IMG.stock2 },
  { id: '3', name: 'Millmando', delta: '0.310', info: '9.1% returns in 6 months', img: IMG.stock1 },
];
const ACTIVE = [{ id: 'a', img: IMG.active1 }, { id: 'b', img: IMG.active2 }, { id: 'c', img: IMG.active1 }];

const SectionHeader = ({ title }: { title: string }) => (
  <View style={s.sectionRow}>
    <Text style={s.sectionTitle}>{title}</Text>
    <Pressable style={s.seeAll}>
      <Text style={s.seeAllText}>See all</Text>
      <Ionicons name="chevron-forward" size={14} color={C.text} />
    </Pressable>
  </View>
);

function HomeBody() {
  return (
    <ScrollView style={s.flex} contentContainerStyle={s.bodyContent} showsVerticalScrollIndicator={false}>
      {/* Total investment card */}
      <View style={s.totalCard}>
        <View style={s.totalLeft}>
          <View style={s.increasePill}>
            <Text style={s.increaseText}>⌃ 5.041% aggregated increase</Text>
          </View>
          <View>
            <Text style={s.muted}>Total investment</Text>
            <Text style={s.amount}>$4,251.56</Text>
          </View>
        </View>
        <Image source={IMG.coin} style={s.coin} resizeMode="contain" />
      </View>

      {/* Map placeholder */}
      <Image source={IMG.map} style={s.map} resizeMode="cover" />

      <SectionHeader title="Available Stocks" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hRow}>
        {STOCKS.map(st => (
          <View key={st.id} style={s.stockCard}>
            <Image source={st.img} style={s.stockImg} resizeMode="cover" />
            <View style={s.stockTitleRow}>
              <Text style={s.stockName}>{st.name}</Text>
              <View style={s.deltaPill}><Text style={s.deltaText}>⌃ {st.delta}</Text></View>
            </View>
            <Text style={s.muted}>{st.info}</Text>
          </View>
        ))}
      </ScrollView>

      <SectionHeader title="Active investments" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hRow}>
        {ACTIVE.map(a => (
          <View key={a.id} style={s.stockCard}>
            <Image source={a.img} style={s.stockImg} resizeMode="cover" />
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

function FeedBody() {
  return (
    <View style={s.feed}>
      <Image source={IMG.feed} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <Pressable style={s.back}><Ionicons name="chevron-back" size={20} color={C.text} /></Pressable>
      <View style={s.progressTrack}><View style={s.progressThumb} /></View>
      <Text style={s.feedTitle}>Creating energy hurricanes in the environment.</Text>
    </View>
  );
}

export default function FlexboxScreen() {
  const [tab, setTab] = useState<Tab>('Home');
  return (
    <View style={s.root}>
      {/* HEADER */}
      {tab === 'Home' && (
        <View style={s.header}>
          <Ionicons name="alert-circle-outline" size={24} color={C.text} />
        </View>
      )}

      {/* BODY (flex: 1 fills the space between header and footer) */}
      <View style={s.flex}>{tab === 'Feed' ? <FeedBody /> : <HomeBody />}</View>

      {/* FIXED FOOTER */}
      <View style={s.footer}>
        {TABS.map(t => (
          <Pressable key={t.name} style={s.tab} onPress={() => setTab(t.name)}>
            <Ionicons name={t.icon} size={22} color={tab === t.name ? C.text : C.muted} />
            <Text style={[s.tabLabel, tab === t.name && { color: C.text }]}>{t.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  flex: { flex: 1 },

  header: { height: 56, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 20 },
  bodyContent: { paddingHorizontal: 14, paddingBottom: 16 },

  totalCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1F332C', borderRadius: 16, padding: 12, height: 76 },
  totalLeft: { justifyContent: 'space-between', alignItems: 'flex-start' },
  increasePill: { backgroundColor: C.pill, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  increaseText: { color: C.green, fontSize: 10 },
  muted: { color: C.muted, fontSize: 12 },
  amount: { color: C.text, fontSize: 16, fontWeight: '700' },
  coin: { width: 96, height: 84, alignSelf: 'center', marginTop: -14 },
  coinText: { color: '#fff', fontSize: 24, fontWeight: '800' },

  map: { height: 138, backgroundColor: '#121A18', borderRadius: 16, marginTop: 14, overflow: 'hidden' },
  mapDot: { position: 'absolute', width: 14, height: 14, borderRadius: 3, backgroundColor: '#8A6B3B' },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  sectionTitle: { color: C.text, fontSize: 15 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.pill, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  seeAllText: { color: C.text, fontSize: 13 },

  hRow: { gap: 10 },
  stockCard: { width: 146, backgroundColor: C.card, borderRadius: 14, padding: 7 },
  stockImg: { height: 106, borderRadius: 10, marginBottom: 8 },
  stockTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  stockName: { color: C.text, fontSize: 14, fontWeight: '600' },
  deltaPill: { backgroundColor: C.pill, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  deltaText: { color: C.green, fontSize: 10 },

  footer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingTop: 10, paddingBottom: 14, backgroundColor: C.bg },
  indicator: { width: '100%', height: 20 },
  tab: { flex: 1, alignItems: 'center', gap: 4 },
  tabLabel: { color: C.muted, fontSize: 11 },

  // Feed screen
  feed: { flex: 1, overflow: 'hidden', backgroundColor: '#5B5C54', borderRadius: 28, justifyContent: 'flex-end', padding: 16, flexDirection: 'column' },
  back: { position: 'absolute', top: 12, left: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', alignItems: 'center' },
  progressTrack: { position: 'absolute', right: 10, top: 110, bottom: 20, width: 3, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 },
  progressThumb: { width: 3, height: 36, backgroundColor: '#fff', borderRadius: 2 },
  feedTitle: { color: C.text, fontSize: 32, fontWeight: '600', lineHeight: 40, width: '85%', marginBottom: 12 },
});
