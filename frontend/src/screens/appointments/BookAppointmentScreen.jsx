
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { createAppointment } from '../../services/appointmentService';
import { COLORS, RADIUS } from '../../theme';

const dates = [0, 1, 2].map((offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset + 1);
  return date;
});

const times = ['10:00', '11:30', '14:00', '16:30'];

export default function BookAppointmentScreen({ route, navigation }) {
  const doctor = route.params?.doctor;

  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState(times[3]);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const fmt = (selectedDate) =>
    selectedDate.toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
    });

  const confirm = async () => {
    if (!doctor?.name) {
      Alert.alert(
        'Doctor unavailable',
        'Please select a doctor first.'
      );
      return;
    }

    setLoading(true);

    try {
      const appointmentDate = new Date(date);
      const [hours, minutes] = time.split(':').map(Number);

      appointmentDate.setHours(hours, minutes, 0, 0);

      await createAppointment({
        doctorId: String(
          doctor.id || doctor._id || doctor.name
        ),
        doctorName: doctor.name,
        specialty: doctor.specialty || 'General Physician',
        appointmentAt: appointmentDate.toISOString(),
        reason: reason.trim(),
      });

      Alert.alert(
        'Appointment Saved',
        'Your appointment record was saved to your patient account. This is not a clinic-confirmed booking.',
        [
          {
            text: 'View Appointments',
            onPress: () => {
              navigation.navigate('MainTabs', {
                screen: 'Appointments',
              });
            },
          },
          {
            text: 'OK',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Could Not Book Appointment',
        error?.message || 'Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Header
        title="Book Appointment"
        navigation={navigation}
      />

      {/* Selected doctor */}
      <View style={styles.doctor}>
        <Text style={styles.name}>
          {doctor?.name || 'Selected doctor'}
        </Text>

        <Text style={styles.sub}>
          {doctor?.specialty || 'General Physician'}
          {doctor?.hospital ? ` • ${doctor.hospital}` : ''}
        </Text>
      </View>

      {/* Date selection */}
      <Text style={styles.heading}>Select Date</Text>

      <View style={styles.row}>
        {dates.map((selectedDate) => {
          const isSelected =
            fmt(date) === fmt(selectedDate);

          return (
            <Text
              key={selectedDate.toISOString()}
              onPress={() => setDate(selectedDate)}
              style={[
                styles.chip,
                isSelected && styles.selected,
              ]}
            >
              {fmt(selectedDate)}
            </Text>
          );
        })}
      </View>

      {/* Time selection */}
      <Text style={styles.heading}>Available Time</Text>

      <View style={styles.wrap}>
        {times.map((selectedTime) => {
          const isSelected = time === selectedTime;

          return (
            <Text
              key={selectedTime}
              onPress={() => setTime(selectedTime)}
              style={[
                styles.time,
                isSelected && styles.selected,
              ]}
            >
              {selectedTime}
            </Text>
          );
        })}
      </View>

      {/* Appointment reason */}
      <Text style={styles.heading}>
        Reason (optional)
      </Text>

      <TextInput
        value={reason}
        onChangeText={setReason}
        placeholder="Brief reason for appointment"
        placeholderTextColor={COLORS.muted}
        multiline
        style={styles.input}
      />

      {/* Appointment summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>
          Appointment Summary
        </Text>

        <Text style={styles.summaryText}>
          {doctor?.name || 'Selected doctor'}
        </Text>

        <Text style={styles.summaryText}>
          {fmt(date)} • {time}
        </Text>

        <Text style={styles.summaryText}>
          {doctor?.specialty || 'General Physician'}
        </Text>
      </View>

      <PrimaryButton
        title="Save Appointment"
        onPress={confirm}
        loading={loading}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  doctor: {
    backgroundColor: COLORS.blueSoft,
    padding: 17,
    borderRadius: RADIUS.md,
  },

  name: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
  },

  sub: {
    color: COLORS.muted,
    marginTop: 4,
  },

  heading: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 22,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  chip: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontWeight: '700',
  },

  time: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontWeight: '700',
    minWidth: 75,
    textAlign: 'center',
  },

  selected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    color: '#fff',
  },

  input: {
    backgroundColor: '#fff',
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 65,
    textAlignVertical: 'top',
    color: COLORS.text,
  },

  summary: {
    marginTop: 24,
    marginBottom: 15,
    padding: 17,
    backgroundColor: '#fff',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryTitle: {
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 7,
  },

  summaryText: {
    color: COLORS.muted,
    marginTop: 4,
  },
});
