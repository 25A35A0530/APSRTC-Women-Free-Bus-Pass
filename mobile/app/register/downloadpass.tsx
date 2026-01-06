// app/download-pass.tsx

import React, { useRef, useState, ReactNode } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Platform,
  ViewStyle,
} from 'react-native';
import { useRouter } from 'expo-router';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

interface PassDetails {
  user_id: string;
  full_name: string;
  gender: string;
  state: string;
  address: string;
  user_phone: string;
  parent_phone: string;
  photo: string | null;
}

/* ====================== CARD COMPONENT ====================== */
interface CardProps {
  children: ReactNode;
  style?: ViewStyle;
}

const Card = ({ children, style }: CardProps) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

/* ====================== MAIN COMPONENT ====================== */
export default function DownloadPass() {
  const router = useRouter();
  const [passId, setPassId] = useState('');
  const [data, setData] = useState<PassDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const passRef = useRef<View>(null);

  /* ================= FETCH PASS ================= */
  const fetchPass = async () => {
    if (!passId.trim()) {
      Alert.alert('Error', 'Enter Pass ID');
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:8000/api/users/pass/${passId}/`);
      if (!res.ok) {
        Alert.alert('Not Found', 'Invalid Pass ID');
        setData(null);
        return;
      }
      const json = await res.json();
      setData(json);
    } catch {
      Alert.alert('Error', 'Failed to fetch pass');
    } finally {
      setLoading(false);
    }
  };

  /* ================= DOWNLOAD PASS ================= */
  /* ================= DOWNLOAD PASS ================= */
const downloadPass = async () => {
  if (!data) return;

  // 🌐 WEB: open printable pass
  if (Platform.OS === 'web') {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>APSRTC Pass</title>
        <style>
          body { margin:0; display:flex; justify-content:center; align-items:center; background:#f3f4f6; font-family:Arial, sans-serif; }
          .card { width:360px; border-radius:14px; overflow:hidden; border:1px solid #CBD5E1; background:#fff; }
          .header { background:#0B3C8A; color:#fff; padding:12px; font-weight:700; }
          .pass-id { font-size:12px; color:#E5E7EB; margin-top:4px; }
          .body { display:flex; gap:12px; padding:12px; }
          .photo { width:70px; height:90px; border-radius:8px; object-fit:cover; }
          .details { flex:1; font-size:13px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            APSRTC – Women Free Bus Pass
            <div class="pass-id">Pass ID: ${data.user_id}</div>
          </div>
          <div class="body">
            <img class="photo" src="${data.photo || 'https://i.pravatar.cc/300'}" />
            <div class="details">
              <b>${data.full_name}</b><br/>
              📞 ${data.user_phone}<br/>
              📍 ${data.address}
            </div>
          </div>
        </div>
        <script>window.print()</script>
      </body>
      </html>
    `;
    const win = window.open('', '_blank');
    win?.document.write(html);
    win?.document.close();
    return;
  }

  // 📱 MOBILE: save pass as image
  try {
    if (!passRef.current) return;
    const uri = await captureRef(passRef, { format: 'png', quality: 1 });

    const permission = await MediaLibrary.requestPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow media library access to save the pass.');
      return;
    }

    const asset = await MediaLibrary.createAssetAsync(uri);
    await MediaLibrary.createAlbumAsync('APSRTC Passes', asset, false);
    Alert.alert('Success', 'Pass downloaded to your gallery!');
  } catch (err) {
    console.error(err);
    Alert.alert('Error', 'Failed to download pass.');
  }
};


  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>APSRTC Women’s Free Bus Pass</Text>
          <Text style={styles.headerSub}>Andhra Pradesh Road Transport Corporation</Text>
        </View>
        <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace('/')}>
          <Text style={styles.homeText}>Home</Text>
        </TouchableOpacity>
      </View>

      {/* ===== INPUT ===== */}
      <View style={{ padding: 16, marginTop: 10, marginBottom: 10 }}>
        <TextInput
          placeholder="Enter Pass ID"
          value={passId}
          onChangeText={setPassId}
          style={styles.input}
        />
        <TouchableOpacity style={styles.fetchBtn} onPress={fetchPass}>
          <Text style={styles.fetchText}>Fetch Pass</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#2563EB" />}

      {/* ===== DETAILS CARD ===== */}
      {data && (
        <>
          <Card style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Passenger Details</Text>
            <Info label="Full Name" value={data.full_name} />
            <Info label="Gender" value={data.gender} />
            <Info label="Phone" value={data.user_phone} />
            <Info label="Parent Phone" value={data.parent_phone} />
            <Info label="Address" value={data.address} />
            <Info label="State" value={data.state} />
          </Card>

          {/* ===== PASS CARD ===== */}
          <View ref={passRef} style={styles.passCard}>
            <View style={styles.passHeader}>
              <Text style={styles.passHeaderText}>APSRTC – Women Free Bus Pass</Text>
              <Text style={styles.passId}>Pass ID: {data.user_id}</Text>
            </View>

            <View style={styles.passBody}>
              <Image source={{ uri: data.photo || 'https://i.pravatar.cc/300' }} style={styles.photo} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{data.full_name}</Text>
                <Text style={styles.text}>📞 {data.user_phone}</Text>
                <Text style={styles.address} numberOfLines={2}>📍 {data.address}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.downloadBtn} onPress={downloadPass}>
            <Text style={styles.downloadText}>⬇ Download Pass</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

/* ================= SMALL COMPONENT ================= */
function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { backgroundColor: '#F3F4F6', paddingBottom: 40 },

  input: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#FFF',
    marginTop: 20,
  },

  /* HEADER */
  header: { backgroundColor: '#0B3C8A', paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  headerSub: { color: '#DCE6F5', fontSize: 12 },
  homeBtn: { backgroundColor: '#FFF', paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999 },
  homeText: { color: '#0B3C8A', fontWeight: '600' },

  fetchBtn: { alignSelf: 'center', backgroundColor: '#2563EB', paddingVertical: 12, paddingHorizontal: 36, borderRadius: 999, marginBottom: 25, marginTop: 20 },
  fetchText: { color: '#FFF', fontWeight: '600' },

  detailsCard: { backgroundColor: '#FFF', margin: 16, borderRadius: 14, padding: 16 },

  sectionTitle: { fontWeight: '700', marginBottom: 12 },
  infoRow: { flexDirection: 'row', marginBottom: 8 },
  infoLabel: { width: 120, color: '#374151', fontWeight: '500' },
  infoValue: { flex: 1, fontWeight: '500' },

  /* PASS CARD */
  passCard: { width: 360, alignSelf: 'center', backgroundColor: '#FFF', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#CBD5E1' },
  passHeader: { backgroundColor: '#0B3C8A', padding: 12 },
  passHeaderText: { color: '#FFF', fontWeight: '700' },
  passId: { color: '#E5E7EB', fontSize: 12, marginTop: 4 },
  passBody: { flexDirection: 'row', padding: 12, gap: 12 },
  photo: { width: 70, height: 90, borderRadius: 8 },
  name: { fontWeight: '700', marginBottom: 4 },
  text: { fontSize: 13 },
  address: { fontSize: 13, lineHeight: 18 },

  downloadBtn: { alignSelf: 'center', backgroundColor: '#F97316', paddingVertical: 12, paddingHorizontal: 36, borderRadius: 999, marginTop: 20 },
  downloadText: { color: '#FFF', fontWeight: '600' },

  /* CARD COMPONENT */
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
