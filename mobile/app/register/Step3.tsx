// import React, { useState } from 'react';
// import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
// import { useRegister } from '../../context/RegisterContext';
// import { useRouter } from 'expo-router';
// import AnimatedButton from '../../components/AnimatedButton';

// export default function Step3() {
//   const { data, setData } = useRegister();
//   const router = useRouter();
//   const [editing, setEditing] = useState(false);

//   // Local state to edit details (except phone numbers)
//   const [form, setForm] = useState({
//     full_name: data.full_name || '',
//     age: data.age || '',
//     gender: data.gender || '',
//     state: data.state || '',
//     address: data.address || '',
//     guardian_name: data.guardian_name || '',
//     relation: data.relation || '',
//   });

//   const handleConfirm = async () => {
//   try {
//     // Prepare the payload using FormData
//     const payload = new FormData();

//     // Add user data
//     payload.append('user_phone', data.user_phone || '');
//     payload.append('parent_phone', data.parent_phone || '');
//     payload.append('full_name', form.full_name || '');
//     payload.append('age', form.age && form.age.toString().trim() !== '' ? form.age.toString() : '');  // Ensure age is a string
//     payload.append('gender', form.gender || '');
//     payload.append('state', form.state || '');
//     payload.append('address', form.address || '');
//     payload.append('guardian_name', form.guardian_name || '');
//     payload.append('relation', form.relation || '');

//     // If there is a photo, append it as a file
//     if (data.photo) {
//       // Assuming data.photo is a valid URI (like from a file picker)
//       // You may need to fetch the file using the URI (this depends on how you're getting the file)
//       const file = {
//         uri: data.photo,  // URI of the image
//         name: 'photo.jpg',  // The name of the file
//         type: 'image/jpeg',  // The type of the file
//       };

//       // Create a new File object or Blob
//       const fileBlob = await fetch(file.uri).then((res) => res.blob());
      
//       // Append the fileBlob to FormData
//       payload.append('photo', fileBlob, file.name); // Note: 'file.name' as filename
//     }

//     // Log the payload to check data being sent
//     console.log("Payload sent to backend:", payload);

//     // Send the POST request to your backend API
//     const res = await fetch('http://127.0.0.1:8000/api/users/register/', {
//       method: 'POST',
//       body: payload,  // Use FormData to send the file and other fields
//     });

//     // Parse the response from the backend
//     const json = await res.json();
//     console.log("Registration response:", json);

//     if (!res.ok) {
//       console.error("Backend error details:", json);
//       Alert.alert("Error", `Registration failed: ${json.message || 'Unknown error'}`);
//       return;
//     }

//     if (json.user_id) {
//       // Update context state with the user_id returned from the backend
//       setData((prev) => ({
//         ...prev,
//         ...payload,
//         user_id: json.user_id,
//       }));

//       // Show success alert and navigate to Step 4
//       Alert.alert("Success", `User registered with ID: ${json.user_id}`, [
//         { text: "OK", onPress: () => router.push('/register/Step4') },
//       ]);
//       router.push('/register/Step4');
//     } else {
//       Alert.alert("Error", "Registration failed: No user ID returned from server.");
//     }
//   } catch (err) {
//     console.error("Error during registration:", err);
//     Alert.alert("Error", "Failed to register user due to an unexpected error.");
//   }
// };


//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>Confirm Your Details</Text>

//       {/* Profile Photo */}
//       {data.photo && (
//         <View style={{ alignItems: 'center', marginBottom: 20 }}>
//           <Image source={{ uri: data.photo }} style={{ width: 120, height: 120, borderRadius: 60 }} />
//         </View>
//       )}

//       {/* Full Name */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Full Name</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             value={form.full_name}
//             onChangeText={(v) => setForm({ ...form, full_name: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.full_name || '-'}</Text>
//         )}
//       </View>

//       {/* Age */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Age</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             value={form.age.toString()}
//             onChangeText={(v) => setForm({ ...form, age: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.age || '-'}</Text>
//         )}
//       </View>

//       {/* Gender */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Gender</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             value={form.gender}
//             onChangeText={(v) => setForm({ ...form, gender: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.gender || '-'}</Text>
//         )}
//       </View>

//       {/* State */}
//       <View style={styles.field}>
//         <Text style={styles.label}>State</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             value={form.state}
//             onChangeText={(v) => setForm({ ...form, state: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.state || '-'}</Text>
//         )}
//       </View>

//       {/* Address */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Address</Text>
//         {editing ? (
//           <TextInput
//             style={[styles.input, { height: 80 }]}
//             multiline
//             value={form.address}
//             onChangeText={(v) => setForm({ ...form, address: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.address || '-'}</Text>
//         )}
//       </View>

//       {/* Guardian Name */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Guardian Name</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             value={form.guardian_name}
//             onChangeText={(v) => setForm({ ...form, guardian_name: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.guardian_name || '-'}</Text>
//         )}
//       </View>

//       {/* Relation */}
//       <View style={styles.field}>
//         <Text style={styles.label}>Relation</Text>
//         {editing ? (
//           <TextInput
//             style={styles.input}
//             value={form.relation}
//             onChangeText={(v) => setForm({ ...form, relation: v })}
//           />
//         ) : (
//           <Text style={styles.value}>{form.relation || '-'}</Text>
//         )}
//       </View>

//       {/* User ID (read-only) */}
//       <View style={styles.field}>
//         <Text style={styles.label}>User ID</Text>
//         <Text style={styles.value}>{data.user_id || '-'}</Text>
//       </View>

//       {/* Phone numbers (read-only) */}
//       <View style={styles.field}>
//         <Text style={styles.label}>User Phone</Text>
//         <Text style={styles.value}>{data.user_phone}</Text>
//       </View>
//       <View style={styles.field}>
//         <Text style={styles.label}>Parent Phone</Text>
//         <Text style={styles.value}>{data.parent_phone}</Text>
//       </View>

//       {/* Edit / Confirm Buttons */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//         {!editing && (
//           <TouchableOpacity
//             style={[styles.btn, { flex: 1, marginRight: 10 }]}
//             onPress={() => setEditing(true)}
//           >
//             <Text style={styles.btnText}>Edit</Text>
//           </TouchableOpacity>
//         )}
//         <TouchableOpacity style={[styles.btn, { flex: 1 }]} onPress={handleConfirm}>
//           <Text style={styles.btnText}>Confirm</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
//   field: { marginBottom: 15, padding: 12, backgroundColor: '#f9f9f9', borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
//   label: { fontSize: 14, color: '#666', marginBottom: 4 },
//   value: { fontSize: 16, fontWeight: '500', color: '#333' },
//   input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6 },
//   btn: { backgroundColor: '#007bff', padding: 12, marginTop: 20, borderRadius: 6 },
//   btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';
import AnimatedButton from '../../components/AnimatedButton';

export default function Step3() {
  const { data, setData } = useRegister();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    full_name: data.full_name || '',
    age: data.age || '',
    gender: data.gender || '',
    state: data.state || '',
    address: data.address || '',
    guardian_name: data.guardian_name || '',
    relation: data.relation || '',
  });

  const handleConfirm = async () => {
    try {
      setLoading(true);

      const payload = new FormData();
      payload.append('user_phone', data.user_phone || '');
      payload.append('parent_phone', data.parent_phone || '');
      payload.append('full_name', form.full_name || '');
      payload.append('age', form.age?.toString() || '');
      payload.append('gender', form.gender || '');
      payload.append('state', form.state || '');
      payload.append('address', form.address || '');
      payload.append('guardian_name', form.guardian_name || '');
      payload.append('relation', form.relation || '');

      if (data.photo) {
        const blob = await fetch(data.photo).then(r => r.blob());
        payload.append('photo', blob, 'photo.jpg');
      }

      const res = await fetch('http://127.0.0.1:8000/api/users/register/', {
        method: 'POST',
        body: payload,
      });

      const json = await res.json();

      if (!res.ok) {
        Alert.alert('Error', json?.message || 'Registration failed');
        return;
      }

      setData(prev => ({ ...prev, ...form, user_id: json.user_id }));
      router.push('/register/Step4');
    } catch {
      Alert.alert('Error', 'Unexpected error occurred');
    } finally {
      setLoading(false);
      setEditing(false); // exit editing after confirmation
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.heading}>Confirm Your Details</Text>

      {data.photo && (
        <View style={styles.photoWrap}>
          <Image source={{ uri: data.photo }} style={styles.photo} />
        </View>
      )}

      {/* Form fields */}
      {[
        ['Full Name', 'full_name'],
        ['Age', 'age'],
        ['Gender', 'gender'],
        ['State', 'state'],
        ['Address', 'address'],
        ['Guardian', 'guardian_name'],
        ['Relation', 'relation'],
        ['User Phone', 'user_phone'],
        ['Parent Phone', 'parent_phone'],
      ].map(([label, key]) => {
        const value = key in form ? form[key as keyof typeof form] : data[key as keyof typeof data];
        const isEditable = key in form; // only form keys editable
        return (
          <View key={label} style={styles.fieldRow}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.colon}>:</Text>
            {editing && isEditable ? (
              <TextInput
                style={[styles.value, styles.input]}
                value={value?.toString() || ''}
                onChangeText={v => setForm({ ...form, [key]: v })}
                keyboardType={key === 'age' ? 'numeric' : 'default'}
                multiline={key === 'address'}
              />
            ) : (
              <Text style={styles.value}>{value || '-'}</Text>
            )}
          </View>
        );
      })}

      {/* Edit / Confirm Buttons */}
      <View style={styles.footer}>
        {!editing && (
          <TouchableOpacity
            style={styles.btnSecondary}
            onPress={() => setEditing(true)}
          >
            <Text style={styles.btnSecondaryText}>Edit</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.btnPrimary, loading && styles.disabledBtn]}
          onPress={handleConfirm}
          disabled={loading}
        >
          <Text style={styles.btnPrimaryText}>
            {loading ? 'Processing...' : 'Confirm'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    padding: 24,
  },

  heading: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#111827',
  },

  photoWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },

  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  fieldRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  label: {
    width: 130,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },

  colon: {
    marginHorizontal: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },

  value: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    lineHeight: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 6,
    borderRadius: 6,
    fontSize: 14,
    color: '#111827',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },

  btnPrimary: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 999,
  },

  btnPrimaryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  btnSecondary: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 999,
  },

  btnSecondaryText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },

  disabledBtn: {
    opacity: 0.6,
  },
});
