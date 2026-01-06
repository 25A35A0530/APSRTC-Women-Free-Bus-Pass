// import React from 'react';
// import { View, Text, TextInput, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import * as ImagePicker from 'expo-image-picker';
// import { useRegister } from '../../context/RegisterContext';
// import { useRouter } from 'expo-router';

// export default function Step1() {
//   const { data, setData } = useRegister();
//   const router = useRouter();

//   const pickImage = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 0.7,
//     });

//     if (!result.canceled) {
//       setData({ ...data, photo: result.assets[0].uri });
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>User Details</Text>

//       <Text style={styles.label}>Profile Photo</Text>
//       <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
//         {data.photo ? (
//           <Image source={{ uri: data.photo }} style={styles.image} />
//         ) : (
//           <Text>Select Photo</Text>
//         )}
//       </TouchableOpacity>

//       <Text style={styles.label}>Full Name</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter full name"
//         value={data.full_name || ''}
//         onChangeText={v => setData({ ...data, full_name: v })}
//       />

//       <Text style={styles.label}>Age</Text>
//       <Picker
//         selectedValue={data.age}
//         onValueChange={v => setData({ ...data, age: v })}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Age" value={undefined} />
//         {Array.from({ length: 60 }, (_, i) => i + 1).map(age => (
//           <Picker.Item key={age} label={`${age}`} value={age} />
//         ))}
//       </Picker>

//       <Text style={styles.label}>Gender</Text>
//       <Picker
//         selectedValue={data.gender}
//         onValueChange={v => setData({ ...data, gender: v })}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Gender" value={undefined} />
//         <Picker.Item label="Female" value="Female" />
//         <Picker.Item label="Male" value="Male" />
//         <Picker.Item label="Other" value="Other" />
//       </Picker>

//       <Text style={styles.label}>State</Text>
//       <Picker
//         selectedValue={data.state}
//         onValueChange={v => setData({ ...data, state: v })}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select State" value={undefined} />
//         <Picker.Item label="Andhra Pradesh" value="AP" />
//         <Picker.Item label="Telangana" value="TS" />
//       </Picker>

//       <Text style={styles.label}>Address</Text>
//       <TextInput
//         style={[styles.input, { height: 90 }]}
//         multiline
//         placeholder="Enter address"
//         value={data.address || ''}
//         onChangeText={v => setData({ ...data, address: v })}
//       />

//       <Text style={styles.label}>Parent / Guardian Name</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter parent/guardian name"
//         value={data.guardian_name || ''}
//         onChangeText={v => setData({ ...data, guardian_name: v })}
//       />

//       <Text style={styles.label}>Relation</Text>
//       <Picker
//         selectedValue={data.relation}
//         onValueChange={v => setData({ ...data, relation: v })}
//         style={styles.picker}
//       >
//         <Picker.Item label="Select Relation" value={undefined} />
//         <Picker.Item label="Father" value="Father" />
//         <Picker.Item label="Mother" value="Mother" />
//         <Picker.Item label="Guardian" value="Guardian" />
//       </Picker>

//       <TouchableOpacity style={styles.btn} onPress={() => router.push('/register/Step2')}>
//         <Text style={styles.btnText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
//   label: { fontWeight: 'bold', marginBottom: 5, marginTop: 10 },
//   input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 10 },
//   picker: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 10 },
//   imageBox: {
//     height: 140,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 15,
//     borderRadius: 6,
//   },
//   image: { width: 120, height: 120, borderRadius: 60 },
//   btn: { backgroundColor: '#007bff', padding: 12, marginTop: 20, borderRadius: 6 },
//   btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
// });
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';

export default function Step1() {
  const { data, setData } = useRegister();
  const router = useRouter();

  const steps = ['Personal Info', 'Contact Details', 'Confirm'];

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setData({ ...data, photo: result.assets[0].uri });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {/* STEP INDICATOR (INLINE) */}
      <View style={styles.stepContainer}>
        {steps.map((_, index) => (
          <View key={index} style={styles.stepRow}>
            <View
              style={[
                styles.stepCircle,
                index === 0 && styles.activeStep,
              ]}
            >
              <Text
                style={[
                  styles.stepText,
                  index === 0 && styles.activeStepText,
                ]}
              >
                {index + 1}
              </Text>
            </View>
            {index < steps.length - 1 && <View style={styles.stepLine} />}
          </View>
        ))}
      </View>

      {/* CARD (INLINE) */}
      <View style={styles.card}>
        <Text style={styles.title}>Personal Information</Text>

        {/* PHOTO */}
        <View style={styles.photoWrap}>
          <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
            {data.photo ? (
              <Image source={{ uri: data.photo }} style={styles.photo} />
            ) : (
              <Text style={styles.photoText}>Upload Photo</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* ROW 1 */}
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={data.full_name || ''}
              onChangeText={v => setData({ ...data, full_name: v })}
            />
          </View>

          <View style={styles.col}>
            <Text style={styles.label}>Age *</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={data.age}
                onValueChange={v => setData({ ...data, age: v })}
              >
                <Picker.Item label="Select" value={undefined} />
                {Array.from({ length: 60 }, (_, i) => i + 1).map(age => (
                  <Picker.Item key={age} label={`${age}`} value={age} />
                ))}
              </Picker>
            </View>
          </View>
        </View>

        {/* ROW 2 */}
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Gender *</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={data.gender}
                onValueChange={v => setData({ ...data, gender: v })}
              >
                <Picker.Item label="Select" value={undefined} />
                <Picker.Item label="Female" value="Female" />
                <Picker.Item label="Transgender" value="Other" />
              </Picker>
            </View>
          </View>

          <View style={styles.col}>
            <Text style={styles.label}>State *</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={data.state}
                onValueChange={v => setData({ ...data, state: v })}
              >
                <Picker.Item label="Select" value={undefined} />
                <Picker.Item label="Andhra Pradesh" value="AP" />
              </Picker>
            </View>
          </View>
        </View>

        {/* ADDRESS */}
        <Text style={styles.label}>Address *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          value={data.address || ''}
          onChangeText={v => setData({ ...data, address: v })}
        />

        {/* GUARDIAN */}
        <Text style={styles.label}>Parent / Guardian Name *</Text>
        <TextInput
          style={styles.input}
          value={data.guardian_name || ''}
          onChangeText={v => setData({ ...data, guardian_name: v })}
        />

        {/* RELATION + AADHAAR */}
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Relation *</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={data.relation}
                onValueChange={v => setData({ ...data, relation: v })}
              >
                <Picker.Item label="Select" value={undefined} />
                <Picker.Item label="Father" value="Father" />
                <Picker.Item label="Mother" value="Mother" />
                <Picker.Item label="Husband" value="Husband" />
                <Picker.Item label="Guardian" value="Guardian" />
              </Picker>
            </View>
          </View>

          <View style={styles.col}>
            <Text style={styles.label}>Aadhaar Number *</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              maxLength={12}
              value={data.aadhaar_number || ''}
              onChangeText={v =>
                setData({
                  ...data,
                  aadhaar_number: v.replace(/[^0-9]/g, ''),
                })
              }
            />
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => router.push('/register/Step2')}
          >
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 20,
    backgroundColor: '#F3F4F6',
  },

  /* STEP INDICATOR */
  stepContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 26,
    height: 26,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  activeStep: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  stepText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  activeStepText: {
    color: '#FFF',
  },
  stepLine: {
    width: 28,
    height: 2,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 6,
  },

  /* CARD */
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#111827',
  },

  photoWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },

  photoBox: {
    width: 140,
    height: 140,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  photoText: {
    color: '#6B7280',
  },

  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },

  col: {
    flex: 1,
  },

  label: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
    color: '#374151',
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFF',
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFF',
    height: 48,
    justifyContent: 'center',
  },

  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },

  footer: {
    marginTop: 32,
    alignItems: 'flex-end',
  },

  nextBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },

  nextText: {
    color: '#FFF',
    fontWeight: '600',
  },
});
