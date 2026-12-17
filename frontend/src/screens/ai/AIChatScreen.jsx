import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import PrimaryButton from '../../components/common/PrimaryButton';
import { analyzeSymptoms } from '../../services/aiService';
import { useAuth } from '../../context/AuthContext';
import { COLORS, RADIUS } from '../../theme';

const suggestions = ['Fever', 'Headache', 'Cough', 'Stomach pain'];

export default function AIChatScreen({ navigation }) {
  const { user } = useAuth();
  const [symptoms, setSymptoms] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I can share general health information. What symptoms are you experiencing?' }
  ]);
  const [loading, setLoading] = useState(false);

  const submit = async (value = symptoms) => {
    if (!value.trim() || loading) return;
    const text = value.trim();
    setMessages(prev => [...prev, { role: 'user', text }]);
    setSymptoms('');
    setLoading(true);
    try {
      const result = await analyzeSymptoms({ symptoms: text, patient: user });
      const heading = result.risk === 'urgent' ? 'Urgent warning' : 'General guidance';
      setMessages(prev => [...prev, { role: 'ai', text: `${heading}

${result.recommendation}

${result.disclaimer}`, urgent: result.risk === 'urgent' }]);
      if (result.risk === 'urgent') {
        Alert.alert('Potential emergency', 'Your symptoms may need urgent medical assessment. Do not wait for this app.', [
          { text: 'Emergency options', onPress: () => navigation.navigate('Emergency') },
          { text: 'Close' }
        ]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'I could not provide guidance just now. Please try again, or contact a healthcare professional if you are concerned.' }]);
    } finally { setLoading(false); }
  };

  return (
    <Screen contentStyle={styles.content}>
      <Header title="Symptom guidance" navigation={navigation} />
      <View style={styles.notice}>
        <Ionicons name="information-circle-outline" size={19} color={COLORS.primary}/>
        <Text style={styles.noticeText}>General educational guidance only. This tool does not diagnose conditions or replace a clinician.</Text>
      </View>

      <View style={styles.intro}>
        <View style={styles.botIcon}><Ionicons name="medical" size={23} color="#fff"/></View>
        <View style={styles.introCopy}><Text style={styles.introTitle}>MedAssist Assistant</Text><Text style={styles.introSub}>You can write in English or Urdu</Text></View>
        <View style={styles.status}><View style={styles.statusDot}/><Text style={styles.statusText}>Ready</Text></View>
      </View>

      {messages.map((message, index) => (
        <View key={`${index}-${message.role}`} style={[styles.messageRow, message.role === 'user' && styles.userRow]}>
          {message.role === 'ai' && <View style={styles.smallBot}><Ionicons name="sparkles" size={14} color={COLORS.primary}/></View>}
          <View style={[styles.bubble, message.role === 'user' ? styles.userBubble : styles.aiBubble, message.urgent && styles.urgentBubble]}>
            {message.urgent && <Text style={styles.urgentTitle}>⚠ Please seek urgent medical help</Text>}
            <Text style={[styles.messageText, message.role === 'user' && styles.userText]}>{message.text}</Text>
          </View>
        </View>
      ))}

      {loading && <Text style={styles.typing}>Preparing general guidance…</Text>}

      <Text style={styles.suggestionLabel}>You can start with</Text>
      <View style={styles.suggestions}>
        {suggestions.map(item => <Pressable key={item} onPress={() => submit(item)} style={styles.suggestion}><Text style={styles.suggestionText}>{item}</Text></Pressable>)}
      </View>

      <Pressable onPress={() => Alert.alert('Voice input', 'Voice transcription is not connected in this review build. You can type your symptoms below.')} style={styles.voice}>
        <Ionicons name="mic-outline" size={18} color={COLORS.primary}/><Text style={styles.voiceText}>Voice input (not connected yet)</Text>
      </Pressable>
      <Input label="Describe your symptoms" value={symptoms} onChangeText={setSymptoms} multiline placeholder="Tell us what you are feeling…" />
      <PrimaryButton title={loading ? 'Please wait…' : 'Send message'} onPress={() => submit()} loading={loading} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 30 },
  notice: { flexDirection: 'row', gap: 8, backgroundColor: COLORS.blueSoft, padding: 11, borderRadius: 13, marginBottom: 15 },
  noticeText: { flex: 1, color: COLORS.primaryDark, fontSize: 11.5, lineHeight: 17 },
  intro: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, marginBottom: 12 },
  botIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  introCopy: { flex: 1, marginLeft: 10 },
  introTitle: { color: COLORS.text, fontSize: 14, fontWeight: '900' },
  introSub: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.success },
  statusText: { color: COLORS.success, fontSize: 10, fontWeight: '800' },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 10 },
  userRow: { justifyContent: 'flex-end' },
  smallBot: { width: 25, height: 25, borderRadius: 9, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center', marginRight: 6 },
  bubble: { maxWidth: '86%', borderRadius: 17, padding: 13 },
  aiBubble: { backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.border, borderBottomLeftRadius: 5 },
  userBubble: { backgroundColor: COLORS.primary, borderBottomRightRadius: 5 },
  urgentBubble: { backgroundColor: COLORS.dangerSoft, borderColor: '#FCA5A5', borderWidth: 1 },
  urgentTitle: { color: '#991B1B', fontWeight: '900', fontSize: 12, marginBottom: 6 },
  messageText: { color: COLORS.text, fontSize: 13, lineHeight: 20 },
  userText: { color: '#fff' },
  typing: { color: COLORS.muted, fontSize: 11, fontStyle: 'italic', marginBottom: 10, marginLeft: 30 },
  suggestionLabel: { color: COLORS.text, fontSize: 12, fontWeight: '800', marginTop: 7, marginBottom: 9 },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  suggestion: { backgroundColor: COLORS.tealSoft, borderWidth: 1, borderColor: '#B8E6DF', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 8 },
  suggestionText: { color: COLORS.primaryDark, fontSize: 11, fontWeight: '800' },
  voice: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 8 },
  voiceText: { color: COLORS.primary, fontSize: 11, fontWeight: '700' }
});
