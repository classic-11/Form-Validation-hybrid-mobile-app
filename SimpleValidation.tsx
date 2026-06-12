import { useState } from 'react';
import { View, Text, TextInput, Switch, Pressable, Alert, StyleSheet } from 'react-native';

const SimpleValidation = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const emailPattern = /\S+@\S+\.\S+/;
  const ageNumber = parseInt(age);

  const handleSubmit = () => {
    if (!username.trim() || !email.trim() || !age.trim()) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    if (!emailPattern.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }
    if (isNaN(ageNumber) || ageNumber < 18) {
      Alert.alert('Error', 'Age must be a number and 17+');
      return;
    }
    if (!acceptTerms) {
      Alert.alert('Error', 'You must accept the terms');
      return;
    }
    Alert.alert('Success', `Welcome, ${username}!`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Form Validation</Text>

      <Text>Username (required)</Text>
      <TextInput style={styles.input} value={username}
        onChangeText={setUsername} placeholder="Enter username" />

      <Text>Email (required & valid format)</Text>
      <TextInput style={styles.input} value={email}
        onChangeText={setEmail} placeholder="Enter email"
        keyboardType="email-address" />

      <Text>Age (required, number ≥ 18)</Text>
      <TextInput style={styles.input} value={age}
        onChangeText={setAge} placeholder="Enter age"
        keyboardType="numeric" />

      <View style={styles.switchRow}>
        <Text>Accept Terms</Text>
        <Switch value={acceptTerms} onValueChange={setAcceptTerms} />
      </View>

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
    </View>
  );
}

export default SimpleValidation;

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center',
    marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#888', borderRadius: 5,
    padding: 10, marginBottom: 15 },
  switchRow: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 20 },
  button: { backgroundColor: '#007AFF', padding: 12,
    borderRadius: 6, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
});