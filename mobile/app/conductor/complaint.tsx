// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import { api } from '@/services/api'; // ✅ make sure tsconfig has baseUrl set for '@' path

// export default function BusComplaintForm() {
//   const [busNumber, setBusNumber] = useState('');
//   const [timings, setTimings] = useState('');
//   const [date, setDate] = useState('');
//   const [complaint, setComplaint] = useState('');
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = async () => {
//     if (!busNumber || !timings || !date || !complaint) {
//       Alert.alert('Error', 'Please fill all fields.');
//       return;
//     }

//     // ✅ simple date format validation
//     if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
//       Alert.alert('Error', 'Date must be in YYYY-MM-DD format');
//       return;
//     }

//     try {
//       const response = await api.post('/safety/complaints/', {
//   bus_number: busNumber,
//   timings,
//   date,
//   complaint,
// });


//       if (response.status === 201 || response.status === 200) {
//         setSubmitted(true);
//         setBusNumber('');
//         setTimings('');
//         setDate('');
//         setComplaint('');
//         setTimeout(() => setSubmitted(false), 3000);
//       } else {
//         Alert.alert('Error', 'Failed to submit complaint');
//       }
//     } catch (error: any) {
//       console.log(error.response?.data || error);
//       Alert.alert('Error', 'Something went wrong: ' + (error.response?.data || error.message));
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Bus Complaint Form</Text>

//       <TextInput style={styles.input} placeholder="Bus Number" value={busNumber} onChangeText={setBusNumber} />
//       <TextInput style={styles.input} placeholder="Timings" value={timings} onChangeText={setTimings} />
//       <TextInput style={styles.input} placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
//       <TextInput
//         style={[styles.input, { height: 100 }]}
//         placeholder="Complaint"
//         value={complaint}
//         onChangeText={setComplaint}
//         multiline
//       />

//       <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//         <Text style={styles.submitButtonText}>Submit</Text>
//       </TouchableOpacity>

//       {submitted && <Text style={styles.msgSentText}>Complaint submitted successfully!</Text>}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#F4F6FA', justifyContent: 'center' },
//   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
//   input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15 },
//   submitButton: { backgroundColor: '#1976D2', padding: 15, borderRadius: 8, alignItems: 'center' },
//   submitButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
//   msgSentText: { color: 'green', fontSize: 16, marginTop: 20, textAlign: 'center' },
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { api } from '@/services/api'; // ✅ keep your path

export default function BusComplaintForm() {
  const [busNumber, setBusNumber] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelTime, setTravelTime] = useState('');
  const [boardingPoint, setBoardingPoint] = useState('');
  const [destinationPoint, setDestinationPoint] = useState('');
  const [complaintAbout, setComplaintAbout] = useState('conductor');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({});
    if (!res.canceled) setAttachment(res.assets[0]);
  };

  const handleSubmit = async () => {
    setErrorMsg('');
    setSuccessMsg('');

    // validation
    if (
      !busNumber ||
      !travelDate ||
      !travelTime ||
      !boardingPoint ||
      !destinationPoint ||
      !subject ||
      !complaintAbout ||
      description.length < 20
    ) {
      setErrorMsg('Please fill all required fields (minimum 20 characters)');
      return;
    }

    // date format check
    if (!/^\d{4}-\d{2}-\d{2}$/.test(travelDate)) {
      setErrorMsg('Date must be in YYYY-MM-DD format');
      return;
    }

    const formData = new FormData();
    formData.append('bus_number', busNumber);
    formData.append('travel_date', travelDate);
    formData.append('travel_time', travelTime);
    formData.append('boarding_point', boardingPoint);
    formData.append('destination_point', destinationPoint);
    formData.append('complaint_about', complaintAbout);
    formData.append('subject', subject);
    formData.append('description', description);

    if (attachment) {
      // for web compatibility, use File object
      if (attachment.uri && attachment.name) {
        const file: any =
          typeof File !== 'undefined'
            ? new File([attachment], attachment.name, { type: attachment.mimeType || 'application/octet-stream' })
            : {
                uri: attachment.uri,
                name: attachment.name,
                type: attachment.mimeType || 'application/octet-stream',
              };
        formData.append('attachment', file);
      }
    }

    try {
      setLoading(true);
      const res = await api.post('/safety/complaints/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.status === 201 || res.status === 200) {
        setSuccessMsg('Complaint submitted successfully. APSRTC will contact you.');
        // small delay to prevent touch errors
        setTimeout(() => {
          setBusNumber('');
          setTravelDate('');
          setTravelTime('');
          setBoardingPoint('');
          setDestinationPoint('');
          setComplaintAbout('conductor');
          setSubject('');
          setDescription('');
          setAttachment(null);
        }, 100);
      } else {
        setErrorMsg('Failed to submit complaint. Try again.');
      }
    } catch (err: any) {
      console.log(err.response?.data); // log backend errors for debugging
      setErrorMsg(err?.response?.data?.detail || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <ScrollView style={styles.page}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Bus Complaint Form</Text>

        {/* BUS INFO */}
        <Section title="Bus Information">
          <Input label="Bus Number *" value={busNumber} onChange={setBusNumber} />
        </Section>

        {/* TRAVEL DETAILS */}
        <Section title="Travel Details">
          <Row>
            <Input
              label="Travel Date *"
              placeholder="YYYY-MM-DD"
              value={travelDate}
              onChange={setTravelDate}
            />
            <Input
              label="Travel Time *"
              placeholder="HH:MM"
              value={travelTime}
              onChange={setTravelTime}
            />
          </Row>
        </Section>

        {/* JOURNEY */}
        <Section title="Your Journey">
          <Input
            label="Boarding Point *"
            value={boardingPoint}
            onChange={setBoardingPoint}
          />
          <Input
            label="Destination Point *"
            value={destinationPoint}
            onChange={setDestinationPoint}
          />
        </Section>

        {/* COMPLAINT DETAILS */}
        <Section title="Complaint Details">
          <Label text="Complaint About *" />
          <View style={styles.dropdown}>
            {['conductor', 'driver', 'bus', 'other'].map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setComplaintAbout(item)}
              >
                <Text
                  style={[
                    styles.dropdownItem,
                    complaintAbout === item && styles.selected,
                  ]}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Input label="Subject *" value={subject} onChange={setSubject} />

          <Label text="Detailed Description *" />
          <TextInput
            style={[styles.input, styles.textarea]}
            multiline
            value={description}
            onChangeText={setDescription}
            placeholder="Minimum 20 characters"
          />
        </Section>

        {/* ATTACHMENT */}
        <Section title="Attachments (Optional)">
          <TouchableOpacity style={styles.uploadBox} onPress={pickFile}>
            <Text>{attachment ? attachment.name : 'Click to upload file'}</Text>
          </TouchableOpacity>
        </Section>

        {errorMsg ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        ) : null}

        {successMsg ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>{successMsg}</Text>
          </View>
        ) : null}

        {/* ACTIONS */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

const Section = ({ title, children }: any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Input = ({ label, value, onChange, placeholder }: any) => (
  <>
    <Label text={label} />
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
    />
  </>
);

const Label = ({ text }: { text: string }) => (
  <Text style={styles.label}>{text}</Text>
);

const Row = ({ children }: any) => (
  <View style={{ flexDirection: 'row', gap: 12 }}>{children}</View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  page: { backgroundColor: '#F8FAFC' },
  formContainer: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    padding: 16,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#F9FAFB',
    marginBottom: 12,
    flex: 1,
  },
  textarea: { height: 120, textAlignVertical: 'top' },

  dropdown: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  dropdownItem: {
    padding: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
  selected: { backgroundColor: '#DBEAFE', borderColor: '#2563EB' },

  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    padding: 16,
    alignItems: 'center',
  },

  section: { backgroundColor: '#fff', marginBottom: 16, padding: 16, borderRadius: 12 },
  sectionTitle: { fontWeight: '600', marginBottom: 12 },
  label: { fontSize: 13, marginBottom: 6 },

  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },

  submitBtn: {
    backgroundColor: '#EF4444',
    padding: 12,
    borderRadius: 10,
    minWidth: 180,
    alignItems: 'center',
  },

  errorBox: { backgroundColor: '#FEE2E2', padding: 12, borderRadius: 8, marginVertical: 10 },
  errorText: { color: '#991B1B', fontSize: 13 },
  successBox: { backgroundColor: '#DCFCE7', padding: 12, borderRadius: 8, marginVertical: 10 },
  successText: { color: '#166534', fontSize: 13 },
});
