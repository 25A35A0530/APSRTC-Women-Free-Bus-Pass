import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useState } from 'react';
import { assignBusRoute } from '@/services/transport';

export default function AssignBusRoute() {
  const [startPoint, setStartPoint] = useState('');
  const [endPoint, setEndPoint] = useState('');
  const [busNumbers, setBusNumbers] = useState('');

  const handleAssign = async () => {
    if (!startPoint || !endPoint || !busNumbers) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    const busesArray = busNumbers
      .split(',')
      .map(b => b.trim())
      .filter(Boolean);

    const payload = {
      start_point: startPoint,
      end_point: endPoint,
      bus_numbers: busesArray,
    };

    console.log('📤 Sending:', payload);

    try {
      const response = await assignBusRoute(payload);
      console.log('✅ Response:', response.data);

      Alert.alert('Success', 'Buses assigned successfully');

      setStartPoint('');
      setEndPoint('');
      setBusNumbers('');
    } catch (error: any) {
      console.log('❌ Error:', error.response?.data || error.message);
      Alert.alert('Error', 'Failed to assign buses');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assign Bus Route</Text>

      <TextInput
        placeholder="Start Point"
        style={styles.input}
        value={startPoint}
        onChangeText={setStartPoint}
      />
      <TextInput
        placeholder="End Point"
        style={styles.input}
        value={endPoint}
        onChangeText={setEndPoint}
      />
      <TextInput
        placeholder="Bus Numbers (e.g. 12A, 45B)"
        style={styles.input}
        value={busNumbers}
        onChangeText={setBusNumbers}
      />

      <TouchableOpacity style={styles.button} onPress={handleAssign}>
        <Text style={styles.buttonText}>Assign</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F4F6FA' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
  button: { backgroundColor: '#3F51B5', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
