// import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
// import { useState, useEffect } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import { getBusesByRoute } from '@/services/transport';
// import { generateJourney } from '@/services/journey';

// export default function GenerateJourney() {
//   const [start, setStart] = useState('');
//   const [end, setEnd] = useState('');
//   const [busList, setBusList] = useState<string[]>([]);
//   const [bus, setBus] = useState('');
//   const [via, setVia] = useState('');
//   const [userId, setUserId] = useState('');
//   const [loadingVia, setLoadingVia] = useState(false);
//   const [ticket, setTicket] = useState<any>(null);

//   // ✅ Fetch buses ONLY when start & end look complete
//   useEffect(() => {
//     if (start.length >= 4 && end.length >= 4) {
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

//   // ✅ FETCH VIA ONLY WHEN USER CLICKS VIA FIELD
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

//   const handleGenerateJourney = async () => {
//     if (!start || !end || !bus || !userId) {
//       Alert.alert('Error', 'Please fill all required fields');
//       return;
//     }

//     try {
//       await generateJourney({
//         start_point: start,
//         end_point: end,
//         bus_number: bus,
//         via,
//         user_id: userId,
//       });

//       Alert.alert('Success', 'Journey Generated 🎉');

//       setTicket({
//         user_id: userId,
//         start_point: start,
//         end_point: end,
//         bus_number: bus,
//         via,
//       });

//       // reset
//       setStart('');
//       setEnd('');
//       setBus('');
//       setBusList([]);
//       setVia('');
//       setUserId('');
//     } catch (e: any) {
//       Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Generate Journey</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Start Point"
//         value={start}
//         onChangeText={setStart}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="End Point"
//         value={end}
//         onChangeText={setEnd}
//       />

//       <View style={styles.pickerWrapper}>
//         <Picker selectedValue={bus} onValueChange={setBus}>
//           <Picker.Item label="Select Bus Number" value="" />
//           {busList.map(b => (
//             <Picker.Item key={b} label={b} value={b} />
//           ))}
//         </Picker>
//       </View>

//       {/* ✅ VIA FIELD – CLICK TO FETCH */}
//       <TouchableOpacity onPress={fetchViaFromBackend}>
//         <TextInput
//           style={[styles.input, styles.viaInput]}
//           placeholder={loadingVia ? 'Fetching via route...' : 'Tap to fetch via route'}
//           value={via}
//           editable={false}
//           multiline
//         />
//       </TouchableOpacity>

//       <TextInput
//         style={styles.input}
//         placeholder="User ID"
//         value={userId}
//         onChangeText={setUserId}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
//         <Text style={styles.buttonText}>Generate Journey</Text>
//       </TouchableOpacity>

//       {ticket && (
//         <View style={styles.ticket}>
//           <Text style={styles.ticketTitle}>Ticket Info</Text>
//           <Text>User ID: {ticket.user_id}</Text>
//           <Text>Bus: {ticket.bus_number}</Text>
//           <Text>Start: {ticket.start_point}</Text>
//           <Text>End: {ticket.end_point}</Text>
//           <Text>Via: {ticket.via}</Text>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20, backgroundColor: '#F4F6FA', flexGrow: 1 },
//   title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
//   input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   viaInput: { minHeight: 70, textAlignVertical: 'top' },
//   pickerWrapper: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   button: { backgroundColor: '#3F51B5', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
//   buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
//   ticket: { marginTop: 20, padding: 15, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
//   ticketTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
// });

// import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
// import { useState, useEffect } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import { getBusesByRoute } from '@/services/transport';
// import { generateJourney } from '@/services/journey';
// import { useNavigation } from '@react-navigation/native';

// export default function GenerateJourney() {
//   const navigation = useNavigation<any>(); // access navigation

//   const [start, setStart] = useState('');
//   const [end, setEnd] = useState('');
//   const [busList, setBusList] = useState<string[]>([]);
//   const [bus, setBus] = useState('');
//   const [via, setVia] = useState('');
//   const [userId, setUserId] = useState('');
//   const [loadingVia, setLoadingVia] = useState(false);
//   const [ticket, setTicket] = useState<any>(null);
//   const [userExists, setUserExists] = useState(true); // track if user exists

//   // Fetch buses when start & end are valid
//   useEffect(() => {
//     if (start.length >= 4 && end.length >= 4) {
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

//   // Fetch via route on click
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

//   // Check if user exists
//   const checkUserExists = async () => {
//     if (!userId) return;
//     try {
//       const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
//       const data = await res.json();
//       setUserExists(data.exists);
//     } catch {
//       Alert.alert('Error', 'Failed to check user');
//     }
//   };

//   // Generate journey
//   const handleGenerateJourney = async () => {
//   if (!start || !end || !bus || !userId) {
//     Alert.alert('Error', 'Please fill all required fields');
//     return;
//   }

//   // ✅ check if user exists before proceeding
//   try {
//     const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
//     const data = await res.json();
//     if (!data.exists) {
//       setUserExists(false);
//       Alert.alert('Error', 'User does not exist. Please register first.');
//       return; // stop journey creation
//     } else {
//       setUserExists(true);
//     }
//   } catch {
//     Alert.alert('Error', 'Failed to check user');
//     return;
//   }

//   // If user exists, proceed to generate journey
//   try {
//     await generateJourney({
//       start_point: start,
//       end_point: end,
//       bus_number: bus,
//       via,
//       user_id: userId,
//     });

//     Alert.alert('Success', 'Journey Generated 🎉');

//     setTicket({
//       user_id: userId,
//       start_point: start,
//       end_point: end,
//       bus_number: bus,
//       via,
//     });

//     // reset
//     setStart('');
//     setEnd('');
//     setBus('');
//     setBusList([]);
//     setVia('');
//     setUserId('');
//     setUserExists(true);
//   } catch (e: any) {
//     Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
//   }
// };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Generate Journey</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Start Point"
//         value={start}
//         onChangeText={setStart}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="End Point"
//         value={end}
//         onChangeText={setEnd}
//       />

//       <View style={styles.pickerWrapper}>
//         <Picker selectedValue={bus} onValueChange={setBus}>
//           <Picker.Item label="Select Bus Number" value="" />
//           {busList.map(b => (
//             <Picker.Item key={b} label={b} value={b} />
//           ))}
//         </Picker>
//       </View>

//       <TouchableOpacity onPress={fetchViaFromBackend}>
//         <TextInput
//           style={[styles.input, styles.viaInput]}
//           placeholder={loadingVia ? 'Fetching via route...' : 'Tap to fetch via route'}
//           value={via}
//           editable={false}
//           multiline
//         />
//       </TouchableOpacity>

//       <TextInput
//         style={styles.input}
//         placeholder="User ID"
//         value={userId}
//         onChangeText={setUserId}
//         onEndEditing={checkUserExists} // check if user exists
//       />

//       {!userExists && (
//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: '#FF5722' }]}
//           onPress={() => navigation.navigate('TempRegister')} // redirect to TempRegister
//         >
//           <Text style={styles.buttonText}>Register</Text>
//         </TouchableOpacity>
//       )}

//       <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
//         <Text style={styles.buttonText}>Generate Journey</Text>
//       </TouchableOpacity>

//       {ticket && (
//         <View style={styles.ticket}>
//           <Text style={styles.ticketTitle}>Ticket Info</Text>
//           <Text>User ID: {ticket.user_id}</Text>
//           <Text>Bus: {ticket.bus_number}</Text>
//           <Text>Start: {ticket.start_point}</Text>
//           <Text>End: {ticket.end_point}</Text>
//           <Text>Via: {ticket.via}</Text>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20, backgroundColor: '#F4F6FA', flexGrow: 1 },
//   title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
//   input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   viaInput: { minHeight: 70, textAlignVertical: 'top' },
//   pickerWrapper: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
//   button: { backgroundColor: '#3F51B5', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
//   buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
//   ticket: { marginTop: 20, padding: 15, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
//   ticketTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
// });

// import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
// import { useState, useEffect } from 'react';
// import { Picker } from '@react-native-picker/picker';
// import { getBusesByRoute } from '@/services/transport';
// import { generateJourney } from '@/services/journey';
// import { useNavigation } from '@react-navigation/native';

// export default function GenerateJourney() {
//   const navigation = useNavigation<any>(); // access navigation

//   const [start, setStart] = useState('');
//   const [end, setEnd] = useState('');
//   const [busList, setBusList] = useState<string[]>([]);
//   const [bus, setBus] = useState('');
//   const [via, setVia] = useState('');
//   const [userId, setUserId] = useState('');
//   const [loadingVia, setLoadingVia] = useState(false);
//   const [ticket, setTicket] = useState<any>(null);
//   const [userExists, setUserExists] = useState(true);

//   // Fetch buses when start & end are valid
//   useEffect(() => {
//     if (start.length >= 4 && end.length >= 4) {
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

//   const checkUserExists = async () => {
//     if (!userId) return;
//     try {
//       const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
//       const data = await res.json();
//       setUserExists(data.exists);
//     } catch {
//       Alert.alert('Error', 'Failed to check user');
//     }
//   };

//   const handleGenerateJourney = async () => {
//     if (!start || !end || !bus || !userId) {
//       Alert.alert('Error', 'Please fill all required fields');
//       return;
//     }

//     try {
//       const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
//       const data = await res.json();
//       if (!data.exists) {
//         setUserExists(false);
//         Alert.alert('Error', 'User does not exist. Please register first.');
//         return;
//       } else {
//         setUserExists(true);
//       }
//     } catch {
//       Alert.alert('Error', 'Failed to check user');
//       return;
//     }

//     try {
//       await generateJourney({
//         start_point: start,
//         end_point: end,
//         bus_number: bus,
//         via,
//         user_id: userId,
//       });

//       Alert.alert('Success', 'Journey Generated 🎉');

//       setTicket({
//         user_id: userId,
//         start_point: start,
//         end_point: end,
//         bus_number: bus,
//         via,
//       });

//       // reset
//       setStart('');
//       setEnd('');
//       setBus('');
//       setBusList([]);
//       setVia('');
//       setUserId('');
//       setUserExists(true);
//     } catch (e: any) {
//       Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Generate Journey</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Start Point"
//         value={start}
//         onChangeText={setStart}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="End Point"
//         value={end}
//         onChangeText={setEnd}
//       />

//       <View style={styles.selectBox}>
//         <Picker selectedValue={bus} onValueChange={setBus}>
//           <Picker.Item label="Select Bus Number" value="" />
//           {busList.map(b => (
//             <Picker.Item key={b} label={b} value={b} />
//           ))}
//         </Picker>
//       </View>

//       <TouchableOpacity onPress={fetchViaFromBackend}>
//         <TextInput
//           style={[styles.input, styles.viaInput]}
//           placeholder={loadingVia ? 'Fetching via route...' : 'Tap to fetch via route'}
//           value={via}
//           editable={false}
//           multiline
//         />
//       </TouchableOpacity>

//       <TextInput
//         style={styles.input}
//         placeholder="User ID"
//         value={userId}
//         onChangeText={setUserId}
//         onEndEditing={checkUserExists}
//       />

//       {!userExists && (
//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: '#FF5722' }]}
//           onPress={() => navigation.navigate('TempRegister')}
//         >
//           <Text style={styles.buttonText}>Register</Text>
//         </TouchableOpacity>
//       )}

//       <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
//         <Text style={styles.buttonText}>Generate Journey</Text>
//       </TouchableOpacity>

//       {ticket && (
//         <View style={styles.ticket}>
//           <Text style={styles.ticketTitle}>Ticket Info</Text>
//           <Text>User ID: {ticket.user_id}</Text>
//           <Text>Bus: {ticket.bus_number}</Text>
//           <Text>Start: {ticket.start_point}</Text>
//           <Text>End: {ticket.end_point}</Text>
//           <Text>Via: {ticket.via}</Text>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// // ⚡ Conductor-style styles directly in this file
// const styles = StyleSheet.create({
//   container: { padding: 20, backgroundColor: '#F4F6FA', flexGrow: 1 },
//   title: { fontSize: 22, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
//   input: { backgroundColor: '#FFF', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 12 },
//   viaInput: { minHeight: 70, textAlignVertical: 'top' },
//   selectBox: { backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', marginBottom: 12 },
//   button: { backgroundColor: '#2563EB', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
//   buttonText: { color: '#FFF', fontWeight: '600' },
//   ticket: { marginTop: 20, padding: 15, backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#CBD5E1' },
//   ticketTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
// });

import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { getBusesByRoute } from '@/services/transport';
import { generateJourney } from '@/services/journey';
import { useNavigation } from '@react-navigation/native';

export default function GenerateJourney() {
  const navigation = useNavigation<any>(); // access navigation

  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [busList, setBusList] = useState<string[]>([]);
  const [bus, setBus] = useState('');
  const [via, setVia] = useState('');
  const [userId, setUserId] = useState('');
  const [loadingVia, setLoadingVia] = useState(false);
  const [ticket, setTicket] = useState<any>(null);
  const [userExists, setUserExists] = useState(true);

  // Fetch buses when start & end are valid
  useEffect(() => {
    if (start.length >= 4 && end.length >= 4) {
      fetchBuses();
    }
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

  const checkUserExists = async () => {
    if (!userId) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
      const data = await res.json();
      setUserExists(data.exists);
    } catch {
      Alert.alert('Error', 'Failed to check user');
    }
  };

  const handleGenerateJourney = async () => {
    if (!start || !end || !bus || !userId) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/users/check/${userId}/`);
      const data = await res.json();
      if (!data.exists) {
        setUserExists(false);
        Alert.alert('Error', 'User does not exist. Please register first.');
        return;
      } else {
        setUserExists(true);
      }
    } catch {
      Alert.alert('Error', 'Failed to check user');
      return;
    }

    try {
      await generateJourney({
        start_point: start,
        end_point: end,
        bus_number: bus,
        via,
        user_id: userId,
      });

      Alert.alert('Success', 'Journey Generated 🎉');

      setTicket({
        user_id: userId,
        start_point: start,
        end_point: end,
        bus_number: bus,
        via,
      });

      // reset
      setStart('');
      setEnd('');
      setBus('');
      setBusList([]);
      setVia('');
      setUserId('');
      setUserExists(true);
    } catch (e: any) {
      Alert.alert('Error', e.response?.data?.error || 'Journey creation failed');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header with SOS button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Generate Journey</Text>
        <TouchableOpacity
          style={styles.sosButtonHeader}
          onPress={() => navigation.navigate('sosscreen')}
        >
          <Text style={styles.sosButtonTextHeader}>SOS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Start Point"
          value={start}
          onChangeText={setStart}
        />

        <TextInput
          style={styles.input}
          placeholder="End Point"
          value={end}
          onChangeText={setEnd}
        />

        <View style={styles.selectBox}>
          <Picker selectedValue={bus} onValueChange={setBus}>
            <Picker.Item label="Select Bus Number" value="" />
            {busList.map(b => (
              <Picker.Item key={b} label={b} value={b} />
            ))}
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

        <TextInput
          style={styles.input}
          placeholder="User ID"
          value={userId}
          onChangeText={setUserId}
          onEndEditing={checkUserExists}
        />

        {!userExists && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#FF5722' }]}
            onPress={() => navigation.navigate('TempRegister')}
          >
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.button} onPress={handleGenerateJourney}>
          <Text style={styles.buttonText}>Generate Journey</Text>
        </TouchableOpacity>

        {ticket && (
          <View style={styles.ticket}>
            <Text style={styles.ticketTitle}>Ticket Info</Text>
            <Text>User ID: {ticket.user_id}</Text>
            <Text>Bus: {ticket.bus_number}</Text>
            <Text>Start: {ticket.start_point}</Text>
            <Text>End: {ticket.end_point}</Text>
            <Text>Via: {ticket.via}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    paddingTop: 15,
    paddingBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  sosButtonHeader: {
    backgroundColor: '#D32F2F',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  sosButtonTextHeader: { color: '#fff', fontWeight: '700', fontSize: 14 },
  container: { padding: 20, flexGrow: 1, backgroundColor: '#F4F6FA' },
  input: { backgroundColor: '#FFF', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 12 },
  viaInput: { minHeight: 70, textAlignVertical: 'top' },
  selectBox: { backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', marginBottom: 12 },
  button: { backgroundColor: '#2563EB', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#FFF', fontWeight: '600' },
  ticket: { marginTop: 20, padding: 15, backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#CBD5E1' },
  ticketTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
});
