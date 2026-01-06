// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Modal } from 'react-native';
// import { useRegister } from '../../context/RegisterContext';
// import { useRouter } from 'expo-router';


// export default function Step2() {
//   const { data, setData } = useRegister();
//   const router = useRouter();

//   const [otpCode, setOtpCode] = useState('');
//   const [showOTPModal, setShowOTPModal] = useState(false);
//   const [currentPhoneField, setCurrentPhoneField] = useState(''); // 'user' or 'parent'
//   const [verified, setVerified] = useState({ user: false, parent: false });

//   // Enable Verify button only if input has value and not verified
//   const canVerify = (field) => {
//     if (field === 'user') return data.user_phone && !verified.user;
//     if (field === 'parent') return data.parent_phone && !verified.parent;
//   };

//   const sendOTP = async (field) => {
//     const phone = field === 'user' ? data.user_phone : data.parent_phone;
//     setCurrentPhoneField(field);
//     try {
//       const res = await fetch('http://127.0.0.1:8000/api/users/send-otp/', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ phone }),
//       });
//       const json = await res.json();
//       console.log('OTP Response:', json);
//       if (json.success) {
//         setShowOTPModal(true);
//       } else {
//         Alert.alert("Error", "Failed to send OTP");
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const verifyOTP = async () => {
//     const phone = currentPhoneField === 'user' ? data.user_phone : data.parent_phone;
//     try {
//       const res = await fetch('http://127.0.0.1:8000/api/users/verify-otp/', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ phone, code: otpCode }),
//       });
//       const json = await res.json();
//       console.log('Verify OTP Response:', json);
//       if (json.success) {
//         Alert.alert("Success", `${currentPhoneField === 'user' ? 'User' : 'Parent'} OTP Verified`);
//         setVerified(prev => ({ ...prev, [currentPhoneField]: true }));
//         setShowOTPModal(false);
//         setOtpCode('');
//       } else {
//         Alert.alert("Error", json.error || "OTP verification failed");
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const canRegister = verified.user && verified.parent;

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Verify Phone Numbers</Text>

//       {/* User Phone */}
//       <Text style={styles.label}>User Phone Number</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter user phone number"
//         keyboardType="phone-pad"
//         value={data.user_phone || ''}
//         onChangeText={(v) => setData({ ...data, user_phone: v })}
//       />
//       <TouchableOpacity
//         style={[styles.btn, verified.user && styles.verifiedBtn, !canVerify('user') && { backgroundColor: '#ccc' }]}
//         onPress={() => sendOTP('user')}
//         disabled={!canVerify('user')}
//       >
//         <Text style={styles.btnText}>{verified.user ? 'Verified' : 'Verify'}</Text>
//       </TouchableOpacity>

//       {/* Parent Phone */}
//       <Text style={styles.label}>Parent / Guardian Phone Number</Text>
//       <TextInput
//         style={styles.input}
//         placeholder="Enter parent/guardian phone number"
//         keyboardType="phone-pad"
//         value={data.parent_phone || ''}
//         onChangeText={(v) => setData({ ...data, parent_phone: v })}
//       />
//       <TouchableOpacity
//         style={[styles.btn, verified.parent && styles.verifiedBtn, !canVerify('parent') && { backgroundColor: '#ccc' }]}
//         onPress={() => sendOTP('parent')}
//         disabled={!canVerify('parent')}
//       >
//         <Text style={styles.btnText}>{verified.parent ? 'Verified' : 'Verify'}</Text>
//       </TouchableOpacity>

//       {/* OTP Modal */}
//       <Modal
//         visible={showOTPModal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setShowOTPModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalHeading}>Enter OTP</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="OTP"
//               keyboardType="numeric"
//               value={otpCode}
//               onChangeText={setOtpCode}
//             />
//             <TouchableOpacity style={styles.btn} onPress={verifyOTP}>
//               <Text style={styles.btnText}>Verify OTP</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.btn, { backgroundColor: '#ccc' }]} onPress={() => setShowOTPModal(false)}>
//               <Text style={[styles.btnText, { color: '#000' }]}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       {/* Register Button */}
//       <TouchableOpacity
//         style={[styles.btn, !canRegister && { backgroundColor: '#ccc' }]}
//         disabled={!canRegister}
//         onPress={() => router.push('/register/Step3')}
//       >
//         <Text style={styles.btnText}>Register</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
//   label: { fontWeight: 'bold', marginBottom: 5, marginTop: 10 },
//   input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 10 },
//   btn: { backgroundColor: '#007bff', padding: 12, marginBottom: 15, borderRadius: 6 },
//   verifiedBtn: { backgroundColor: 'green' },
//   btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   modalContent: {
//     backgroundColor: '#fff',
//     borderRadius: 6,
//     padding: 20,
//   },
//   modalHeading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
// });

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';

export default function Step2() {
  const { data, setData } = useRegister();
  const router = useRouter();

  const [otpCode, setOtpCode] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [currentPhoneField, setCurrentPhoneField] = useState<'user' | 'parent' | ''>('');
  const [verified, setVerified] = useState({ user: false, parent: false });
  const [otpError, setOtpError] = useState('');

  const isValidPhone = (phone?: string) =>
    phone && phone.length === 10;

  const canVerify = (field: 'user' | 'parent') => {
    if (field === 'user') return isValidPhone(data.user_phone) && !verified.user;
    if (field === 'parent') return isValidPhone(data.parent_phone) && !verified.parent;
    return false;
  };

  const sendOTP = async (field: 'user' | 'parent') => {
    const phone = field === 'user' ? data.user_phone : data.parent_phone;
    if (!phone) return;

    setCurrentPhoneField(field);

    try {
      const res = await fetch('http://127.0.0.1:8000/api/users/send-otp/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });

      const json = await res.json();

      if (json.success) {
        setShowOTPModal(true);
      } else {
        Alert.alert('Error', 'Failed to send OTP');
      }
    } catch {
      Alert.alert('Error', 'Network error');
    }
  };

  const verifyOTP = async () => {
    const phone =
      currentPhoneField === 'user'
        ? data.user_phone
        : data.parent_phone;

    try {
      const res = await fetch('http://127.0.0.1:8000/api/users/verify-otp/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code: otpCode }),
      });

      const json = await res.json();

      if (json.success) {
        setVerified(prev => ({
          ...prev,
          [currentPhoneField]: true,
        }));
        setShowOTPModal(false);
        setOtpCode('');
        setOtpError('');
      } else {
        setOtpError(json.error || 'Invalid OTP');
      }
    } catch {
      Alert.alert('Error', 'Network error');
    }
  };

  const canRegister = verified.user && verified.parent;

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Verify Phone Numbers</Text>
        <Text style={styles.subtitle}>
          Both mobile numbers must be verified
        </Text>

        {/* USER PHONE */}
        <Text style={styles.label}>User Phone Number</Text>
        <TextInput
          style={[
            styles.input,
            data.user_phone &&
              data.user_phone.length < 10 &&
              styles.inputError,
          ]}
          keyboardType="phone-pad"
          maxLength={10}
          value={data.user_phone || ''}
          onChangeText={v =>
            setData({
              ...data,
              user_phone: v.replace(/[^0-9]/g, ''),
            })
          }
        />
        {data.user_phone && data.user_phone.length < 10 && (
          <Text style={styles.errorText}>
            Enter a valid 10-digit phone number
          </Text>
        )}

        <TouchableOpacity
          style={[
            styles.btn,
            verified.user && styles.verifiedBtn,
            !canVerify('user') && styles.disabled,
          ]}
          disabled={!canVerify('user')}
          onPress={() => sendOTP('user')}
        >
          <Text style={styles.btnText}>
            {verified.user ? 'Verified' : 'Verify'}
          </Text>
        </TouchableOpacity>

        {/* PARENT PHONE */}
        <Text style={styles.label}>Parent / Guardian Phone Number</Text>
        <TextInput
          style={[
            styles.input,
            data.parent_phone &&
              data.parent_phone.length < 10 &&
              styles.inputError,
          ]}
          keyboardType="phone-pad"
          maxLength={10}
          value={data.parent_phone || ''}
          onChangeText={v =>
            setData({
              ...data,
              parent_phone: v.replace(/[^0-9]/g, ''),
            })
          }
        />
        {data.parent_phone && data.parent_phone.length < 10 && (
          <Text style={styles.errorText}>
            Enter a valid 10-digit phone number
          </Text>
        )}

        <TouchableOpacity
          style={[
            styles.btn,
            verified.parent && styles.verifiedBtn,
            !canVerify('parent') && styles.disabled,
          ]}
          disabled={!canVerify('parent')}
          onPress={() => sendOTP('parent')}
        >
          <Text style={styles.btnText}>
            {verified.parent ? 'Verified' : 'Verify'}
          </Text>
        </TouchableOpacity>

        {/* REGISTER */}
        <TouchableOpacity
          style={[
            styles.nextBtn,
            !canRegister && styles.disabled,
          ]}
          disabled={!canRegister}
          onPress={() => router.push('/register/Step3')}
        >
          <Text style={styles.nextText}>Register</Text>
        </TouchableOpacity>
      </View>

      {/* OTP MODAL */}
      <Modal visible={showOTPModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>OTP Verification</Text>
            <Text style={styles.modalSub}>
              Enter the 6-digit OTP
            </Text>

            <TextInput
              style={[
                styles.otpInput,
                otpError && styles.inputError,
              ]}
              keyboardType="number-pad"
              maxLength={6}
              value={otpCode}
              onChangeText={v => {
                setOtpCode(v);
                setOtpError('');
              }}
            />

            {otpError ? (
              <Text style={styles.errorText}>{otpError}</Text>
            ) : null}

            <TouchableOpacity
              style={[
                styles.btn,
                otpCode.length !== 6 && styles.disabled,
              ]}
              disabled={otpCode.length !== 6}
              onPress={verifyOTP}
            >
              <Text style={styles.btnText}>Verify OTP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setShowOTPModal(false);
                setOtpCode('');
              }}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    color: '#111827',
  },

  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
    marginTop: 12,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFF',
  },

  inputError: {
    borderColor: '#DC2626',
  },

  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 4,
  },

  btn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#4F46E5',
  },

  verifiedBtn: {
    backgroundColor: '#16A34A',
  },

  disabled: {
    backgroundColor: '#D1D5DB',
  },

  btnText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: '600',
  },

  nextBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 24,
  },

  nextText: {
    color: '#FFF',
    fontWeight: '600',
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  modalSub: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginVertical: 12,
  },

  otpInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 12,
    fontSize: 20,
    letterSpacing: 12,
    textAlign: 'center',
    backgroundColor: '#F9FAFB',
    marginBottom: 12,
  },

  cancelText: {
    marginTop: 10,
    fontSize: 13,
    color: '#6B7280',
  },
});
