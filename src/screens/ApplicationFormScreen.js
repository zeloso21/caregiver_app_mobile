import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Switch,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useAuth } from "../AuthContext";
import { api } from "../api";
import { STEPS } from "../fields";
import { colors } from "../theme";

export default function ApplicationFormScreen({ navigation }) {
  const { token } = useAuth();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({});
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isLastStep = step === STEPS.length - 1;
  const current = STEPS[step];

  const setValue = (key, v) => setValues((prev) => ({ ...prev, [key]: v }));

  const validateStep = () => {
    for (const f of current.fields) {
      if (f.required && !(values[f.key] || "").trim()) {
        setError(`'${f.label}'은(는) 필수 항목입니다.`);
        return false;
      }
    }
    setError(null);
    return true;
  };

  const onNext = () => {
    if (!validateStep()) return;
    setStep((s) => s + 1);
  };

  const onBack = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };

  const onSubmit = async () => {
    if (!validateStep()) return;
    if (!consent) {
      setError("개인정보 수집 및 이용에 동의해야 신청이 가능합니다.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await api.createApplication(token, { ...values, consent: true });
      Alert.alert("신청 완료", "신청서가 접수됐습니다. 확인서 PDF가 이메일로 발송됩니다.", [
        { text: "확인", onPress: () => navigation.navigate("List") },
      ]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.stepIndicator}>
        {step + 1} / {STEPS.length} 단계
      </Text>
      <Text style={styles.title}>{current.title}</Text>

      {current.fields.map((f) => (
        <View key={f.key} style={styles.fieldWrap}>
          <Text style={styles.label}>
            {f.label}
            {f.required ? <Text style={styles.required}> *</Text> : null}
          </Text>
          <TextInput
            style={[styles.input, f.multiline && styles.inputMultiline]}
            value={values[f.key] || ""}
            onChangeText={(v) => setValue(f.key, v)}
            keyboardType={f.keyboardType || "default"}
            multiline={!!f.multiline}
          />
        </View>
      ))}

      {isLastStep && (
        <View style={styles.consentRow}>
          <Switch value={consent} onValueChange={setConsent} />
          <Text style={styles.consentText}>개인정보 수집 및 이용에 동의합니다.</Text>
        </View>
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.buttonRow}>
        {step > 0 && (
          <Pressable style={[styles.button, styles.buttonSecondary]} onPress={onBack}>
            <Text style={styles.buttonSecondaryText}>이전</Text>
          </Pressable>
        )}
        {!isLastStep ? (
          <Pressable style={styles.button} onPress={onNext}>
            <Text style={styles.buttonText}>다음</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.button} onPress={onSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>제출하기</Text>}
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.page },
  stepIndicator: { fontSize: 12, color: colors.inkMuted, marginBottom: 4 },
  title: { fontSize: 20, fontWeight: "700", color: colors.ink, marginBottom: 20 },
  fieldWrap: { marginBottom: 14 },
  label: { fontSize: 13, color: colors.inkSecondary, marginBottom: 6 },
  required: { color: colors.err },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.ink,
  },
  inputMultiline: { minHeight: 80, textAlignVertical: "top" },
  consentRow: { flexDirection: "row", alignItems: "center", marginTop: 8, marginBottom: 8 },
  consentText: { marginLeft: 10, fontSize: 13, color: colors.inkSecondary, flexShrink: 1 },
  error: { color: colors.err, fontSize: 13, marginBottom: 8 },
  buttonRow: { flexDirection: "row", gap: 10, marginTop: 12, marginBottom: 40 },
  button: {
    flex: 1,
    backgroundColor: colors.accent,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonSecondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  buttonSecondaryText: { color: colors.ink, fontSize: 16, fontWeight: "600" },
});
