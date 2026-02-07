import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Modal, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import socketService from '../socket/socketService';
import axios from 'axios'; // Assuming axios is available

const TrackingScreen = ({ route }) => {
    const { rideId, pickup, drop, otp, token } = route.params;
    const [captainLocation, setCaptainLocation] = useState(null);
    const [rideStatus, setRideStatus] = useState('ACCEPTED');
    const [ratingModalVisible, setRatingModalVisible] = useState(false);
    const [userRating, setUserRating] = useState(5);

    useEffect(() => {
        socketService.emit('join_ride', rideId);

        socketService.on('captain_location_update', (location) => {
            setCaptainLocation(location);
        });

        socketService.on('ride_status_update', (data) => {
            setRideStatus(data.status);
            if (data.status === 'COMPLETED') {
                setRatingModalVisible(true);
            }
        });

        return () => {
            socketService.off('captain_location_update');
            socketService.off('ride_status_update');
        };
    }, [rideId]);

    const triggerSOS = async () => {
        Alert.alert("SOS Triggered", "Emergency services notified!");
        await axios.patch(`http://localhost:5000/api/rides/status/${rideId}`,
            { status: rideStatus, sos: true },
            { headers: { Authorization: `Bearer ${token}` } }
        );
    };

    const submitRating = async () => {
        await axios.patch(`http://localhost:5000/api/rides/status/${rideId}`,
            { status: 'COMPLETED', rating: userRating },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setRatingModalVisible(false);
        Alert.alert("Thank you!", "Your rating has been submitted.");
    };

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: pickup.lat,
                    longitude: pickup.lng,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                }}
            >
                <Marker coordinate={{ latitude: pickup.lat, longitude: pickup.lng }} title="Pickup" pinColor="blue" />
                <Marker coordinate={{ latitude: drop.lat, longitude: drop.lng }} title="Drop" pinColor="red" />
                {captainLocation && (
                    <Marker coordinate={{ latitude: captainLocation.lat, longitude: captainLocation.lng }} title="Captain" />
                )}
            </MapView>

            <View style={styles.statusCard}>
                <Text style={styles.statusText}>Status: {rideStatus}</Text>
                {rideStatus === 'ACCEPTED' || rideStatus === 'ARRIVED' ? (
                    <View style={styles.otpBox}>
                        <Text style={styles.otpLabel}>Share OTP with Captain:</Text>
                        <Text style={styles.otpValue}>{otp}</Text>
                    </View>
                ) : null}

                <TouchableOpacity style={styles.sosButton} onPress={triggerSOS}>
                    <Text style={styles.sosText}>🆘 SOS ALERT</Text>
                </TouchableOpacity>
            </View>

            {/* Rating Modal */}
            <Modal visible={ratingModalVisible} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Rate your ride</Text>
                        <View style={styles.starsRow}>
                            {[1, 2, 3, 4, 5].map(s => (
                                <Text key={s} onPress={() => setUserRating(s)} style={{ fontSize: 30, color: userRating >= s ? '#FBB004' : '#ccc' }}>★</Text>
                            ))}
                        </View>
                        <TouchableOpacity style={styles.ratingBtn} onPress={submitRating}>
                            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Submit Rating</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1 },
    statusCard: {
        position: 'absolute', bottom: 20, left: 20, right: 20,
        backgroundColor: '#fff', padding: 20, borderRadius: 15, elevation: 5
    },
    statusText: { fontSize: 18, fontWeight: 'bold' },
    otpBox: { backgroundColor: '#F8F9FA', padding: 10, borderRadius: 8, marginVertical: 10, alignItems: 'center' },
    otpLabel: { fontSize: 12, color: '#666' },
    otpValue: { fontSize: 24, fontWeight: 'bold', letterSpacing: 5, color: '#1A73E8' },
    sosButton: { backgroundColor: '#D93025', padding: 12, borderRadius: 8, marginTop: 10, alignItems: 'center' },
    sosText: { color: '#fff', fontWeight: 'bold' },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalContent: { backgroundColor: '#fff', padding: 30, borderRadius: 20, alignItems: 'center' },
    modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
    starsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    ratingBtn: { backgroundColor: '#1A73E8', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' }
});

export default TrackingScreen;
