// import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
// import { useState, useEffect } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import { api } from '@/services/api';
// import { getBusesByRoute } from '@/services/transport';

// export default function TempRegister() {
//   // Temporary User Fields
//   const [fullName, setFullName] = useState('');
//   const [age, setAge] = useState('');
//   const [phone, setPhone] = useState('');
//   const [tempUserId, setTempUserId] = useState('');

//   // Journey Fields
//   const [start, setStart] = useState('');
//   const [end, setEnd] = useState('');
//   const [busList, setBusList] = useState<string[]>([]);
//   const [bus, setBus] = useState('');
//   const [via, setVia] = useState('');
//   const [loadingVia, setLoadingVia] = useState(false);
//   const [ticket, setTicket] = useState<any>(null);

//   // Register Temporary User
//   const handleRegister = async () => {
//     if (!fullName || !age || !phone) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }

//     try {
//       const res = await api.post('/journeys/temp-register/', {
//         full_name: fullName,
//         age: parseInt(age),
//         phone_number: phone,
//       });

//       setTempUserId(res.data.temp_user_id);
//       Alert.alert('Success', `Temporary User ID: ${res.data.temp_user_id}`);
//     } catch (e: any) {
//       Alert.alert('Error', e.response?.data?.error || 'Failed to register');
//     }
//   };

//   // Fetch buses based on start & end
//   useEffect(() => {
//     if (start.length >= 2 && end.length >= 2) {
//       fetchBuses();
//     }
//   }, [start, end]);

//   const fetchBuses = async () => {
//     try {
//       const res = await getBusesByRoute(start, end);
//       setBusList(res.data.bus_numbers || []);
//       if (!res.data.bus_numbers?.length) {
//         Alert.alert('No buses', 'No buses found for this route.');
//       }
//     } catch {
//       Alert.alert('Error', 'Failed to fetch buses');
//     }
//   };

//   // Fetch via route from backend
//   const fetchViaFromBackend = async () => {
//     if (!start || !end) {
//       Alert.alert('Error', 'Please enter start and end points first');
//       return;
//     }

//     try {
//       setLoadingVia(true);

//       const res = await fetch(
//         `http://127.0.0.1:8000/api/journeys/fetch-via/?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
//       );

//       const data = await res.json();
//       setVia(data.via || '');

//     } catch {
//       Alert.alert('Error', 'Failed to fetch via route');
//       setVia('');
//     } finally {
//       setLoadingVia(false);
//     }
//   };


//   // Generate Journey
//   const handleGenerateJourney = async () => {
//     if (!start || !end || !bus || !tempUserId) {
//       Alert.alert('Error', 'Please fill all journey fields');
//       return;
//     }

//     try {
//       const journeyRes = await api.post('/journeys/temp-generate/', {
//         temp_user_id: tempUserId,
//         start_point: start,
//         end_point: end,
//         bus_number: bus,
//         via,
//       });

//       setTicket({
//         user_id: tempUserId,
//         full_name: fullName,
//         start,
//         end,
//         bus,
//         via,
//       });

//       Alert.alert('Success', `Journey Generated!`);
//       // Reset journey fields only
//       setStart('');
//       setEnd('');
//       setBus('');
//       setBusList([]);
//       setVia('');
//     } catch (e: any) {
//       Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Temporary Registration</Text>
//       <TextInput placeholder="Full Name" style={styles.input} value={fullName} onChangeText={setFullName} />
//       <TextInput placeholder="Age" style={styles.input} value={age} keyboardType="numeric" onChangeText={setAge} />
//       <TextInput placeholder="Phone Number" style={styles.input} value={phone} keyboardType="phone-pad" onChangeText={setPhone} />

//       <TouchableOpacity style={styles.button} onPress={handleRegister}>
//         <Text style={styles.buttonText}>Submit</Text>
//       </TouchableOpacity>

//       {tempUserId ? (
//         <View style={styles.result}>
//           <Text>Temporary User ID: {tempUserId}</Text>
//         </View>
//       ) : null}

//       {tempUserId && (
//         <>
//           <Text style={[styles.title, { marginTop: 30 }]}>Generate Journey</Text>

//           <TextInput placeholder="Start Point" style={styles.input} value={start} onChangeText={setStart} />
//           <TextInput placeholder="End Point" style={styles.input} value={end} onChangeText={setEnd} />

//           <View style={styles.pickerWrapper}>
//             <Picker selectedValue={bus} onValueChange={setBus}>
//               <Picker.Item label="Select Bus Number" value="" />
//               {busList.map(b => (
//                 <Picker.Item key={b} label={b} value={b} />
//               ))}
//             </Picker>
//           </View>

//           <TouchableOpacity onPress={fetchViaFromBackend}>
//             <TextInput
//               style={[styles.input, styles.viaInput]}
//               placeholder={loadingVia ? 'Fetching via route...' : 'Tap to fetch via route'}
//               value={via}
//               editable={false}
//               multiline
//             />
//           </TouchableOpacity>

//           <TextInput
//             placeholder="User ID"
//             style={styles.input}
//             value={tempUserId}
//             editable={false}
//           />

//           <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
//             <Text style={styles.buttonText}>Generate Journey</Text>
//           </TouchableOpacity>
//         </>
//       )}

//       {ticket && (
//         <View style={styles.ticket}>
//           <Text style={styles.ticketTitle}>Ticket Info</Text>
//           <Text>User ID: {ticket.user_id}</Text>
//           <Text>Name: {ticket.full_name}</Text>
//           <Text>Bus: {ticket.bus}</Text>
//           <Text>Start: {ticket.start}</Text>
//           <Text>End: {ticket.end}</Text>
//           <Text>Via: {ticket.via}</Text>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20, flexGrow: 1, backgroundColor: '#F4F6FA' },
//   title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
//   input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   viaInput: { minHeight: 70, textAlignVertical: 'top' },
//   pickerWrapper: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   button: { backgroundColor: '#3F51B5', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
//   buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
//   result: { marginTop: 10, padding: 10, backgroundColor: '#e0ffe0', borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
//   ticket: { marginTop: 20, padding: 15, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
//   ticketTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
// });

import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView, Modal } from 'react-native';
import { useState, useEffect } from 'react';
import { Picker } from '@react-native-picker/picker';
import { api } from '@/services/api';
import { getBusesByRoute } from '@/services/transport';

export default function TempRegister() {
  // Temporary User Fields
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [tempUserId, setTempUserId] = useState('');

  // Journey Fields
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [busList, setBusList] = useState<string[]>([]);
  const [bus, setBus] = useState('');
  const [via, setVia] = useState('');
  const [loadingVia, setLoadingVia] = useState(false);
  const [ticket, setTicket] = useState<any>(null);

  // Modal visibility for ticket
  const [modalVisible, setModalVisible] = useState(false);

  // Register Temporary User
  const handleRegister = async () => {
    if (!fullName || !age || !phone) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      const res = await api.post('/journeys/temp-register/', {
        full_name: fullName,
        age: parseInt(age),
        phone_number: phone,
      });

      setTempUserId(res.data.temp_user_id);
      Alert.alert('Success', `Temporary User ID: ${res.data.temp_user_id}`);
    } catch (e: any) {
      Alert.alert('Error', e.response?.data?.error || 'Failed to register');
    }
  };

  // Fetch buses based on start & end
  useEffect(() => {
    if (start.length >= 2 && end.length >= 2) fetchBuses();
  }, [start, end]);

  const fetchBuses = async () => {
    try {
      const res = await getBusesByRoute(start, end);
      setBusList(res.data.bus_numbers || []);
      if (!res.data.bus_numbers?.length) {
        Alert.alert('No buses', 'No buses found for this route.');
      }
    } catch {
      Alert.alert('Error', 'Failed to fetch buses');
    }
  };

  // Fetch via route from backend
  const fetchViaFromBackend = async () => {
    if (!start || !end) {
      Alert.alert('Error', 'Please enter start and end points first');
      return;
    }

    try {
      setLoadingVia(true);
      const res = await fetch(
        `http://127.0.0.1:8000/api/journeys/fetch-via/?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
      );
      const data = await res.json();
      setVia(data.via || '');
    } catch {
      Alert.alert('Error', 'Failed to fetch via route');
      setVia('');
    } finally {
      setLoadingVia(false);
    }
  };

  // Generate Journey
  const handleGenerateJourney = async () => {
    if (!start || !end || !bus || !tempUserId) {
      Alert.alert('Error', 'Please fill all journey fields');
      return;
    }

    try {
      const journeyRes = await api.post('/journeys/temp-generate/', {
        temp_user_id: tempUserId,
        start_point: start,
        end_point: end,
        bus_number: bus,
        via,
      });

      setTicket({
        user_id: tempUserId,
        full_name: fullName,
        start,
        end,
        bus,
        via,
      });

      setModalVisible(true); // show ticket modal
      // Reset journey fields
      setStart('');
      setEnd('');
      setBus('');
      setBusList([]);
      setVia('');
    } catch (e: any) {
      Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Temporary Registration</Text>

      {/* Registration Form */}
      <View style={styles.card}>
        <TextInput placeholder="Full Name" style={styles.input} value={fullName} onChangeText={setFullName} />
        <TextInput placeholder="Age" style={styles.input} value={age} keyboardType="numeric" onChangeText={setAge} />
        <TextInput placeholder="Phone Number" style={styles.input} value={phone} keyboardType="phone-pad" onChangeText={setPhone} />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>

        {tempUserId && (
          <View style={styles.successBox}>
            <Text>Temporary User ID: <Text style={{ fontWeight: '700' }}>{tempUserId}</Text></Text>
          </View>
        )}
      </View>

      {/* Journey Form */}
      {tempUserId && (
        <View style={styles.card}>
          <Text style={[styles.title, { marginBottom: 15 }]}>Generate Journey</Text>

          <TextInput placeholder="Start Point" style={styles.input} value={start} onChangeText={setStart} />
          <TextInput placeholder="End Point" style={styles.input} value={end} onChangeText={setEnd} />

          <View style={styles.pickerWrapper}>
            <Picker selectedValue={bus} onValueChange={setBus}>
              <Picker.Item label="Select Bus Number" value="" />
              {busList.map(b => <Picker.Item key={b} label={b} value={b} />)}
            </Picker>
          </View>

          <TouchableOpacity onPress={fetchViaFromBackend}>
            <TextInput
              style={[styles.input, styles.viaInput]}
              placeholder={loadingVia ? 'Fetching via route...' : 'Tap to fetch via route'}
              value={via}
              editable={false}
              multiline
            />
          </TouchableOpacity>

          <TextInput placeholder="User ID" style={styles.input} value={tempUserId} editable={false} />

          <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
            <Text style={styles.buttonText}>Generate Journey</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Ticket Modal */}
      {/* Ticket Modal */}
{ticket && (
  <Modal visible={modalVisible} transparent animationType="slide">
    <View style={styles.modalOverlay}>
      <View style={styles.ticketModal}>
        <View style={styles.ticketHeader}>
          <Text style={styles.ticketTitle}>🎫 Journey Ticket</Text>
          <Text style={styles.ticketSubtitle}>Temp User ID: {ticket.user_id}</Text>
        </View>

        {/* Journey Details */}
        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>Passenger</Text>
          <Text style={styles.sectionContent}>{ticket.full_name}</Text>
        </View>

        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>Bus Number</Text>
          <Text style={styles.sectionContent}>{ticket.bus}</Text>
        </View>

        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>Start Point</Text>
          <Text style={styles.sectionContent}>{ticket.start}</Text>
        </View>

        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>End Point</Text>
          <Text style={styles.sectionContent}>{ticket.end}</Text>
        </View>

        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>Route</Text>
          <Text style={styles.sectionContent}>
            {ticket.start} {ticket.via ? ` -> ${ticket.via.split(',').join(' -> ')} ->` : ''} {ticket.end}
          </Text>
        </View>

        <TouchableOpacity style={[styles.button, { marginTop: 20 }]} onPress={() => setModalVisible(false)}>
          <Text style={styles.buttonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
)}

    </ScrollView>
  );
}

// ⚡ Enhanced styles
const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#F4F6FA',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 25,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
    color: '#111',
  },
  input: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 12,
    fontSize: 16,
  },
  viaInput: { minHeight: 70, textAlignVertical: 'top' },
  pickerWrapper: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#FFF', fontWeight: '600', fontSize: 16 },
  successBox: {
    marginTop: 10,
    padding: 12,
    backgroundColor: '#E6FFFA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#B2F5EA',
  },
  ticket: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  ticketModal: {
  backgroundColor: '#FFF',
  width: '90%',
  padding: 25,
  borderRadius: 15,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  shadowColor: '#000',
  shadowOpacity: 0.15,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 10 },
  elevation: 5,
},

ticketHeader: {
  borderBottomWidth: 1,
  borderBottomColor: '#D1D5DB',
  paddingBottom: 12,
  marginBottom: 15,
},

ticketTitle: {
  fontSize: 20,
  fontWeight: '700',
  textAlign: 'center',
  color: '#111',
},

ticketSubtitle: {
  fontSize: 14,
  textAlign: 'center',
  color: '#555',
  marginTop: 4,
},

ticketSection: {
  marginBottom: 12,
  paddingVertical: 8,
  borderBottomWidth: 1,
  borderBottomColor: '#F0F0F0',
},

sectionTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#555',
  marginBottom: 2,
},

sectionContent: {
  fontSize: 16,
  fontWeight: '500',
  color: '#111',
},
});
