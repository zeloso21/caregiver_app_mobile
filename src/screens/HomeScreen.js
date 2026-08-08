import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { colors } from "../theme";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1658314755707-1fbdf7c40145?w=1000&q=75&auto=format&fit=crop";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Image source={{ uri: HERO_IMAGE_URL }} style={styles.hero} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.eyebrow}>안내</Text>
        <Text style={styles.title}>가족 간병인 등록이란?</Text>
        <Text style={styles.paragraph}>
          가족 간병인 등록은 사설 간병인 보험이나 간병비 지원 특약에 가입한 경우, 가족이 직접
          환자를 간병하고 보험금을 청구하기 위해 간병 시작 전에 전문 중개 협회나 플랫폼을 통해
          진행하는 사전 절차입니다.
        </Text>
        <View style={styles.noticeBox}>
          <Text style={styles.noticeTitle}>⚠️ 반드시 사전에 등록하세요</Text>
          <Text style={styles.noticeText}>
            사후 등록 시에는 보험 혜택이 소급 적용되지 않으므로, 반드시 입원 및 간병 시작{" "}
            <Text style={styles.bold}>전에</Text> 등록해야 합니다.
          </Text>
        </View>

        <Text style={styles.sectionLabel}>메뉴 안내</Text>
        <MenuHint title="간병인 보험가입" desc="가입한 보험 상품이 가족 간병을 지원하는지 확인" />
        <MenuHint title="간병인 매칭" desc="희망 기간·성별·연령대를 알려주시면 매칭을 도와드립니다" />
        <MenuHint title="가족간병신청서" desc="신청자·환자·간병인 정보를 제출하고 확인서를 발급받으세요" />
        <MenuHint title="진행절차" desc="등록 전 확인사항과 절차를 단계별로 안내합니다" />
      </View>
    </ScrollView>
  );
}

function MenuHint({ title, desc }) {
  return (
    <View style={styles.menuHint}>
      <Text style={styles.menuHintTitle}>{title}</Text>
      <Text style={styles.menuHintDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  hero: { width: "100%", height: 200, backgroundColor: colors.border },
  body: { padding: 20 },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.accent,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 4,
  },
  title: { fontSize: 22, fontWeight: "700", color: colors.ink, marginTop: 4, marginBottom: 14 },
  paragraph: { fontSize: 14.5, color: colors.inkSecondary, lineHeight: 23 },
  noticeBox: {
    backgroundColor: colors.accentSoft,
    borderRadius: 10,
    padding: 14,
    marginTop: 18,
  },
  noticeTitle: { fontSize: 13, fontWeight: "700", color: colors.ink, marginBottom: 6 },
  noticeText: { fontSize: 13, color: colors.inkSecondary, lineHeight: 20 },
  bold: { fontWeight: "700", color: colors.ink },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.inkMuted,
    marginTop: 28,
    marginBottom: 10,
  },
  menuHint: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 12,
  },
  menuHintTitle: { fontSize: 14.5, fontWeight: "600", color: colors.ink },
  menuHintDesc: { fontSize: 12.5, color: colors.inkMuted, marginTop: 3 },
});
