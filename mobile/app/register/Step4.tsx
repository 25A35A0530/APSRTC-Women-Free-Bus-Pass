// import React, { useEffect, useState } from 'react';
// import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
// import { useRegister } from '../../context/RegisterContext';
// import { useRouter } from 'expo-router';

// // Define the UserDetails type
// interface UserDetails {
//   user_id: string;
//   full_name: string;
//   age: number | null;
//   gender: string | null;
//   state: string | null;
//   address: string;
//   guardian_name: string;
//   relation: string;
//   user_phone: string;
//   parent_phone: string;
//   photo: string | null; // URL of the photo or null if no photo is provided
// }

// export default function Step4() {
//   const { data } = useRegister(); // This contains registered user data
//   const router = useRouter();
  
//   const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (data.user_id) {
//       fetch(`http://127.0.0.1:8000/api/users/pass/${data.user_id}/`)
//         .then(res => res.json())
//         .then(json => {
//           setUserDetails(json);  // Now TypeScript knows json is of type UserDetails
//           setLoading(false);
//         })
//         .catch(err => {
//           console.log(err);
//           Alert.alert('Error', 'Failed to fetch user data');
//           setLoading(false);
//         });
//     } else {
//       Alert.alert('Error', 'User ID not found. Go back and register.');
//       setLoading(false);
//     }
//   }, [data.user_id]);

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#007bff" />
//       </View>
//     );
//   }

//   if (!userDetails) {
//     return (
//       <View style={styles.loadingContainer}>
//         <Text>No user data found.</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.card}>
//         {userDetails.photo ? (
//           <Image source={{ uri: userDetails.photo }} style={styles.photo} />
//         ) : (
//           <View style={[styles.photo, { justifyContent: 'center', alignItems: 'center' }]}>
//             <Text>No Photo</Text>
//           </View>
//         )}

//         <Text style={styles.name}>{userDetails.full_name}</Text>
//         <Text style={styles.info}>User ID: {userDetails.user_id}</Text>
//         <Text style={styles.info}>Parent Phone: {userDetails.parent_phone}</Text>
//       </View>

//       <Text style={styles.footer}>This pass is valid for APSRTC bus travel.</Text>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   card: {
//     width: '100%',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 4, // for Android shadow
//     shadowColor: '#000', // for iOS shadow
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//   },
//   photo: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     marginBottom: 15,
//   },
//   name: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   info: {
//     fontSize: 16,
//     color: '#555',
//     marginBottom: 3,
//   },
//   footer: {
//     marginTop: 20,
//     fontSize: 14,
//     color: '#777',
//     textAlign: 'center',
//   },
// });
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRegister } from '../../context/RegisterContext';
import { useRouter } from 'expo-router';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

/* ================= TYPES ================= */
interface UserDetails {
  user_id: string;
  full_name: string;
  age: number | null;
  gender: string | null;
  state: string | null;
  address: string;
  guardian_name: string;
  relation: string;
  user_phone: string;
  parent_phone: string;
  photo: string | null;
}

export default function Step4() {
  const { data } = useRegister();
  const router = useRouter();
  const passRef = useRef<View>(null);

  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */
  useEffect(() => {
    if (!data.user_id) {
      Alert.alert('Error', 'User ID not found. Go back and register.');
      setLoading(false);
      return;
    }

    fetch(`http://127.0.0.1:8000/api/users/pass/${data.user_id}/`)
      .then(res => res.json())
      .then(json => {
        setUserDetails(json);
        setLoading(false);
      })
      .catch(() => {
        Alert.alert('Error', 'Failed to fetch user data');
        setLoading(false);
      });
  }, [data.user_id]);

  /* ================= DOWNLOAD ================= */
  const downloadPass = async () => {
    if (!userDetails) return;

    // 🌐 WEB
    if (Platform.OS === 'web') {
      const html = `
<!DOCTYPE html>
<html>
<body style="margin:0;display:flex;justify-content:center;align-items:center;height:100vh;background:#f3f4f6;">
  <div style="width:360px;border-radius:14px;overflow:hidden;border:1px solid #CBD5E1;font-family:Arial;">
    <div style="background:#0B3C8A;color:white;padding:12px;">
      <b>APSRTC</b> – Women Free Bus Pass<br/>
      Pass ID: ${userDetails.user_id}
    </div>
    <div style="display:flex;gap:12px;padding:14px;">
      <img src="${userDetails.photo || 'https://i.pravatar.cc/300'}"
           style="width:70px;height:90px;border-radius:8px;object-fit:cover;" />
      <div style="font-size:13px;">
        <b>${userDetails.full_name}</b><br/>
        📞 ${userDetails.user_phone}<br/>
        📍 ${userDetails.address}
      </div>
    </div>
  </div>
<script>window.print()</script>
</body>
</html>`;
      const win = window.open('', '_blank');
      win?.document.write(html);
      win?.document.close();
      return;
    }

    // 📱 MOBILE
    try {
      if (!passRef.current) return;

      const uri = await captureRef(passRef, { format: 'png', quality: 1 });
      const permission = await MediaLibrary.requestPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required');
        return;
      }

      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync('APSRTC Passes', asset, false);
      Alert.alert('Success', 'Pass downloaded');
    } catch {
      Alert.alert('Error', 'Download failed');
    }
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!userDetails) {
    return (
      <View style={styles.loadingContainer}>
        <Text>No user data found.</Text>
      </View>
    );
  }

  /* ================= UI ================= */
  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* ===== FULL DETAILS CARD ===== */}
      <View style={styles.card}>
        <Image
          source={{ uri: userDetails.photo || 'https://i.pravatar.cc/300' }}
          style={styles.photo}
        />

        <Detail label="Full Name" value={userDetails.full_name} />
        <Detail label="Gender" value={userDetails.gender || '-'} />
        <Detail label="Phone" value={userDetails.user_phone} />
        <Detail label="Parent Phone" value={userDetails.parent_phone} />
        <Detail label="Address" value={userDetails.address} />
        <Detail label="State" value={userDetails.state || '-'} />
      </View>

      {/* ===== PASS CARD ===== */}
      <View ref={passRef} style={styles.passCard}>
        <View style={styles.passHeader}>
          <Text style={styles.passHeaderText}>APSRTC – Women Free Bus Pass</Text>
          <Text style={styles.passId}>Pass ID: {userDetails.user_id}</Text>
        </View>

        <View style={styles.passBody}>
          <Image
            source={{ uri: userDetails.photo || 'https://i.pravatar.cc/300' }}
            style={styles.passPhoto}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.passName}>{userDetails.full_name}</Text>
            <Text style={styles.passText}>📞 {userDetails.user_phone}</Text>
            <Text style={styles.passText} numberOfLines={2}>
              📍 {userDetails.address}
            </Text>
          </View>
        </View>
      </View>

      {/* ===== BUTTONS ===== */}
      <TouchableOpacity style={styles.downloadBtn} onPress={downloadPass}>
        <Text style={styles.downloadText}>⬇ Download Pass</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.homeText}>🏠 Go to Home</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

/* ================= SMALL ROW ================= */
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },

  row: { flexDirection: 'row', marginBottom: 8 },
  label: { width: 120, fontWeight: '500', color: '#374151' },
  colon: { marginHorizontal: 4 },
  value: { flex: 1, fontWeight: '500' },

  /* PASS */
  passCard: {
    width: 360,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  passHeader: {
    backgroundColor: '#0B3C8A',
    padding: 12,
  },
  passHeaderText: { color: '#FFF', fontWeight: '700' },
  passId: { color: '#E5E7EB', fontSize: 12, marginTop: 4 },
  passBody: { flexDirection: 'row', gap: 12, padding: 12 },
  passPhoto: { width: 70, height: 90, borderRadius: 8 },
  passName: { fontWeight: '700', marginBottom: 4 },
  passText: { fontSize: 13, lineHeight: 18 },

  downloadBtn: {
    marginTop: 24,
    backgroundColor: '#F97316',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },
  downloadText: { color: '#FFF', fontWeight: '600' },

  homeBtn: {
    marginTop: 12,
    backgroundColor: '#1D4ED8',
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 999,
  },
  homeText: { color: '#FFF', fontWeight: '600' },
});
