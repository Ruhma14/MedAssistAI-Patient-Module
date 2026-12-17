import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import PrimaryButton from '../../components/common/PrimaryButton';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { COLORS, RADIUS } from '../../theme';

export default function EditProfileScreen({ navigation }) {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [cnic, setCnic] = useState(user?.cnic || '');
  const [age, setAge] = useState(String(user?.age || ''));
  const [gender, setGender] = useState(user?.gender || '');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || '');
  const [allergies, setAllergies] = useState(user?.allergies || '');
  const [conditions, setConditions] = useState(user?.conditions || '');
  const [contacts, setContacts] = useState(
    user?.emergencyContacts?.length
      ? user.emergencyContacts.map(contact => ({ ...contact, relation: contact.relation || contact.relationship || '' }))
      : [{ name: '', relation: '', phone: '' }]
  );
  const [saving, setSaving] = useState(false);

  const updateContact = (index, key, value) => {
    setContacts(prev => prev.map((contact, i) => i === index ? { ...contact, [key]: value } : contact));
  };

  const addContact = () => {
    if (contacts.length >= 3) {
      Alert.alert('Contact limit', 'You can add up to 3 emergency contacts.');
      return;
    }
    setContacts(prev => [...prev, { name: '', relation: '', phone: '' }]);
  };

  const removeContact = index => setContacts(prev => prev.filter((_, i) => i !== index));

  const save = async () => {
    if (!name.trim()) return Alert.alert('Missing name', 'Please enter your full name.');
    if (age.trim() && (!Number.isInteger(Number(age)) || Number(age) < 0 || Number(age) > 120)) {
      return Alert.alert('Invalid age', 'Enter an age between 0 and 120.');
    }
    const cleanedContacts = contacts.filter(contact => contact.name.trim() || contact.phone.trim());
    if (cleanedContacts.some(contact => !contact.name.trim() || !contact.phone.trim())) {
      return Alert.alert('Incomplete contact', 'Please enter both the contact name and phone number, or remove the empty contact.');
    }

    setSaving(true);
    try {
      await updateUser({
        name: name.trim(), phone, cnic, age, gender, bloodGroup,
        allergies, conditions, emergencyContacts: cleanedContacts
      });
      Alert.alert('Profile updated', 'Your changes have been saved to your patient account.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Could not update profile', error?.message || 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen>
      <Header title="Edit Profile" navigation={navigation} />
      <SectionTitle title="Personal Information" />
      <Input label="Full Name" value={name} onChangeText={setName} />
      <Input label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Input label="CNIC" value={cnic} onChangeText={setCnic} keyboardType="number-pad" placeholder="XXXXX-XXXXXXX-X" />
      <Input label="Age" value={age} onChangeText={setAge} keyboardType="number-pad" />
      <Input label="Gender" value={gender} onChangeText={setGender} placeholder="Male / Female / Other" />

      <SectionTitle title="Health Information" />
      <Input label="Blood Group" value={bloodGroup} onChangeText={setBloodGroup} placeholder="B+" />
      <Input label="Allergies" value={allergies} onChangeText={setAllergies} multiline />
      <Input label="Existing Health Conditions" value={conditions} onChangeText={setConditions} multiline />

      <SectionTitle title="Emergency Contacts" />
      <Text style={styles.helper}>Add trusted family members or another person who should receive an emergency alert.</Text>
      {contacts.map((contact, index) => (
        <View key={index} style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Text style={styles.contactTitle}>Emergency Contact {index + 1}</Text>
            {contacts.length > 1 ? <Text style={styles.remove} onPress={() => removeContact(index)}>Remove</Text> : null}
          </View>
          <Input label="Name" value={contact.name} onChangeText={v => updateContact(index, 'name', v)} placeholder="Contact name" />
          <Input label="Relation" value={contact.relation} onChangeText={v => updateContact(index, 'relation', v)} placeholder="Father / Mother / Brother" />
          <Input label="Phone Number" value={contact.phone} onChangeText={v => updateContact(index, 'phone', v)} keyboardType="phone-pad" placeholder="03XX-XXXXXXX" />
        </View>
      ))}
      <PrimaryButton title="+ Add Emergency Contact" variant="outline" onPress={addContact} />
      <PrimaryButton title="Save Changes" onPress={save} loading={saving} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  helper: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginBottom: 10 },
  contactCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: 12, marginBottom: 12 },
  contactHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  contactTitle: { color: COLORS.text, fontWeight: '900', fontSize: 14 },
  remove: { color: COLORS.danger, fontSize: 12, fontWeight: '800' }
});
