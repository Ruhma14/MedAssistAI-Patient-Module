
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../../components/common/Screen';
import FeatureCard from '../../components/cards/FeatureCard';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { COLORS, RADIUS } from '../../theme';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { language, setLanguage } = useLanguage();

  const firstName = user?.name?.trim()?.split(' ')[0] || 'there';

  const toggleLanguage = () =>
    setLanguage(language === 'English' ? 'اردو' : 'English');

  return (
    <Screen contentStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Text style={styles.eyebrow}>MEDASSIST AI</Text>
          <Text style={styles.greeting}>Good day, {firstName}</Text>
          <Text style={styles.subtitle}>
            Your health, organized in one place.
          </Text>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Profile')}
          style={styles.avatar}
          accessibilityLabel="Open profile"
        >
          <Text style={styles.avatarText}>
            {user?.name?.[0]?.toUpperCase() || 'P'}
          </Text>
        </Pressable>
      </View>

      {/* Language and workspace */}
      <View style={styles.utilityRow}>
        <View style={styles.privateTag}>
          <Ionicons
            name="shield-checkmark-outline"
            size={14}
            color={COLORS.primary}
          />
          <Text style={styles.privateText}>Patient workspace</Text>
        </View>

        <Pressable onPress={toggleLanguage} style={styles.language}>
          <Ionicons
            name="language-outline"
            size={15}
            color={COLORS.primary}
          />
          <Text style={styles.languageText}>
            {language === 'English' ? 'اردو' : 'English'}
          </Text>
        </Pressable>
      </View>

      {/* AI symptom guidance */}
      <Pressable
        onPress={() => navigation.navigate('AIChat')}
        style={({ pressed }) => [
          styles.aiCard,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.aiTop}>
          <View style={styles.aiIcon}>
            <Ionicons name="chatbubbles" size={25} color="#FFFFFF" />
          </View>

          <View style={styles.aiBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.aiBadgeText}>HEALTH ASSISTANT</Text>
          </View>
        </View>

        <Text style={styles.aiTitle}>
          What’s bothering you today?
        </Text>

        <Text style={styles.aiDescription}>
          Describe your symptoms and get general health guidance
          in English or Urdu.
        </Text>

        <View style={styles.aiAction}>
          <Text style={styles.aiActionText}>
            Start symptom guidance
          </Text>
          <Ionicons
            name="arrow-forward"
            size={17}
            color={COLORS.primary}
          />
        </View>

        <Ionicons
          name="medical-outline"
          size={92}
          color="rgba(255,255,255,0.12)"
          style={styles.aiWatermark}
        />
      </Pressable>

      {/* Quick services */}
      <SectionTitle title="Quick services" />

      <View style={styles.grid}>
        <FeatureCard
          compact
          icon="search-outline"
          title="Find a doctor"
          subtitle="Browse specialists"
          onPress={() => navigation.navigate('Doctors')}
          color="#087E8B"
        />

        <FeatureCard
          compact
          icon="calendar-outline"
          title="Appointments"
          subtitle="Manage your visits"
          onPress={() => navigation.navigate('Appointments')}
          color="#2563EB"
        />

        <FeatureCard
          compact
          icon="folder-open-outline"
          title="Medical records"
          subtitle="Your health documents"
          onPress={() => navigation.navigate('Records')}
          color="#7C5CE7"
        />

        <FeatureCard
          compact
          icon="heart-outline"
          title="Health monitoring"
          subtitle="Record your readings"
          onPress={() => navigation.navigate('Health')}
          color="#D97706"
        />
      </View>

      {/* Emergency assistance */}
      <SectionTitle title="Need help quickly?" />

      <Pressable
        onPress={() => navigation.navigate('Emergency')}
        style={({ pressed }) => [
          styles.emergency,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.emergencyIcon}>
          <Ionicons
            name="call"
            size={21}
            color={COLORS.danger}
          />
        </View>

        <View style={styles.emergencyCopy}>
          <Text style={styles.emergencyTitle}>
            Emergency assistance
          </Text>
          <Text style={styles.emergencyText}>
            Open emergency options and your saved contacts.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={19}
          color={COLORS.danger}
        />
      </Pressable>

      {/* Improved privacy and medical disclaimer */}
      <View style={styles.footerCard}>
        <View style={styles.footerIcon}>
          <Ionicons
            name="shield-checkmark-outline"
            size={19}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.footerCopy}>
          <Text style={styles.footerTitle}>
            Your health information
          </Text>

          <Text style={styles.footerNote}>
            Your patient profile and connected records are stored in the configured backend database.
            MedAssist AI provides general health guidance and does
            not replace professional medical care.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },

  headerCopy: {
    flex: 1,
    paddingRight: 12,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '900',
  },

  greeting: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 5,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 12.5,
    marginTop: 4,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '900',
  },

  utilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 15,
  },

  privateTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  privateText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: '700',
  },

  language: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 7,
  },

  languageText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 12,
  },

  aiCard: {
    overflow: 'hidden',
    backgroundColor: '#087F82',
    borderRadius: RADIUS.lg,
    padding: 18,
    marginBottom: 9,
  },

  aiTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  aiIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.19)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#A7F3D0',
  },

  aiBadgeText: {
    color: '#E6FFFB',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.7,
  },

  aiTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 16,
  },

  aiDescription: {
    color: '#D9F5F2',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    maxWidth: '90%',
  },

  aiAction: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 9,
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginTop: 16,
  },

  aiActionText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: '900',
  },

  aiWatermark: {
    position: 'absolute',
    right: -8,
    bottom: 4,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  emergency: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerSoft,
    borderColor: '#FECACA',
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: 13,
    marginTop: 2,
  },

  emergencyIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emergencyCopy: {
    flex: 1,
    marginHorizontal: 11,
  },

  emergencyTitle: {
    color: '#991B1B',
    fontWeight: '900',
    fontSize: 13,
  },

  emergencyText: {
    color: '#7F1D1D',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },

  footerCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EAF7F5',
    borderWidth: 1,
    borderColor: '#CDECE6',
    borderRadius: RADIUS.md,
    padding: 13,
    marginTop: 20,
    marginBottom: 5,
  },

  footerIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  footerCopy: {
    flex: 1,
    marginLeft: 11,
  },

  footerTitle: {
    color: COLORS.primaryDark,
    fontWeight: '800',
    fontSize: 12,
    marginBottom: 4,
  },

  footerNote: {
    color: COLORS.muted,
    fontSize: 10.5,
    lineHeight: 16,
  },

  pressed: {
    opacity: 0.82,
  },
});
