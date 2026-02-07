import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, TextInput, Alert } from 'react-native';
import * as Location from 'expo-location';
import socketService from '../socket/socketService';
import axios from 'axios';

const CaptainRideScreen = ({ route }) => {
    const { rideId, token } = route.params;
    const [rideStatus, setRideStatus] = useState('ACCEPTED');
    const [otp, setOtp] = useState('');

    useEffect(() => {
        let locationInterval;
        const startTracking = async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            locationInterval = setInterval(async () => {
                const location = await Location.getCurrentPositionAsync({});
                const { latitude, longitude } = location.coords;
                socketService.emit('update_location', { lat: latitude, lng: longitude, rideId });
            }, 5000);
        };
        startTracking();
        return () => locationInterval && clearInterval(locationInterval);
    }, [rideId]);

    const handleUpdateStatus = async (status) => {
        try {
            await axios.patch(`http://localhost:5000/api/rides/status/${rideId}`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setRideStatus(status);
            Alert.alert("Success", `Status updated to ${status}`);
        } catch (err) { Alert.alert("Error", err.message); }
    };

    const startTripWithOTP = async () => {
        try {
            await axios.post(`http://localhost:5000/api/rides/start/${rideId}`,
                { otp },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setRideStatus('ON_TRIP');
            Alert.alert("Success", "Trip started!");
        } catch (err) { Alert.alert("Invalid OTP", "Please check the OTP with rider."); }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ride: #{rideId}</Text>
            <View style={styles.card}>
                <Text style={styles.statusLabel}>Current Status: <Text style={styles.statusValue}>{rideStatus}</Text></Text>

                {rideStatus === 'ACCEPTED' && (
                    <TouchableOpacity style={styles.btn} onPress={() => handleUpdateStatus('ARRIVED')}>
                        <Text style={styles.btnText}>ARRIVED AT PICKUP</Text>
                    </TouchableOpacity>
                )}

                {rideStatus === 'ARRIVED' && (
                    <View style={styles.otpSection}>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter 4-digit OTP"
                            keyboardType="numeric"
                            maxLength={4}
                            onChangeText={setOtp}
                        />
                        <TouchableOpacity style={[styles.btn, { backgroundColor: '#1E8E3E' }]} onPress={startTripWithOTP}>
                            <Text style={styles.btnText}>VERIFY & START TRIP</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {rideStatus === 'ON_TRIP' && (
                    <TouchableOpacity style={[styles.btn, { backgroundColor: '#000' }]} onPress={() => handleUpdateStatus('COMPLETED')}>
                        <Text style={styles.btnText}>COMPLETE RIDE</Text>
                    </TouchableOpacity>
                ) || rideStatus === 'COMPLETED' && (
                    <Text style={{ textAlign: 'center', marginTop: 20, fontWeight: 'bold' }}>Ride Finished! 🏁</Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#F0F2F5', justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#1A73E8' },
    card: { backgroundColor: '#fff', padding: 25, borderRadius: 20, elevation: 10 },
    statusLabel: { fontSize: 16, color: '#666', marginBottom: 20, textAlign: 'center' },
    statusValue: { fontWeight: 'bold', color: '#34A853' },
    btn: { backgroundColor: '#1A73E8', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    otpSection: { borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 20, marginTop: 10 },
    input: { borderWidth: 1, borderColor: '#DADCE0', borderRadius: 10, padding: 15, textAlign: 'center', fontSize: 20, letterSpacing: 5, marginBottom: 15 }
});

export default CaptainRideScreen;
