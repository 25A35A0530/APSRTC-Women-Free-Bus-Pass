import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Linking } from 'react-native'; // commented out for now

export default function SoSMessage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [msgSent, setMsgSent] = useState(false); // ✅ track message sent

  const emergencyNumbers: Record<string, string> = {
    Fire: '101',
    Police: '100',
    Ambulance: '102',
    BusIssues: '1800-123-456',
    Accident: '108',
  };

  const handleSOS = () => {
    if (!selected) {
      setMsgSent(false);
      return;
    }

    const number = emergencyNumbers[selected];
    if (!number) {
      setMsgSent(false);
      return;
    }

    // ✅ Instead of calling, just show confirmation
    setMsgSent(true);

    // Optionally, hide the message after 3 seconds
    setTimeout(() => setMsgSent(false), 3000);

    // Uncomment below when you want actual calling
    // Linking.openURL(`tel:${number}`).catch(() => {
    //   Alert.alert('Error', 'Unable to make the call');
    // });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SOS Emergency</Text>

      {Object.keys(emergencyNumbers).map((type) => (
        <TouchableOpacity
          key={type}
          style={[styles.option, selected === type && styles.selectedOption]}
          onPress={() => setSelected(type)}
        >
          <Text style={styles.optionText}>{type}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
        <Text style={styles.sosButtonText}>SOS SEND</Text>
      </TouchableOpacity>

      {msgSent && (
        <Text style={styles.msgSentText}>
          Message sent for {selected} emergency!
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#F4F6FA' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
  option: { padding: 15, width: '80%', borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15, alignItems: 'center', backgroundColor: '#fff' },
  selectedOption: { backgroundColor: '#FFCDD2', borderColor: '#F44336' },
  optionText: { fontSize: 18 },
  sosButton: { marginTop: 30, padding: 15, borderRadius: 8, backgroundColor: '#D32F2F', width: '60%', alignItems: 'center' },
  sosButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  msgSentText: { marginTop: 20, fontSize: 16, color: 'green', fontWeight: 'bold' }, // ✅ confirmation text style
});
