import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [pickupLocation, setPickupLocation] = useState("Current Location");
  const [dropoffLocation, setDropoffLocation] = useState("Where to?");
  const [selectedRideType, setSelectedRideType] = useState("cab");

  const rideTypes = [
    { id: "cab", label: "CAB", icon: "🚗", color: "#FF6B6B" },
    { id: "bike", label: "BIKE TAXI", icon: "🏍️", color: "#FFB800" },
    { id: "auto", label: "AUTO", icon: "🛺", color: "#00A86B" },
  ];

  const offers = [
    { id: 1, title: "Get 50% Off", desc: "On your first ride", code: "FIRST50" },
    { id: 2, title: "Free Ride", desc: "On rides above ₹500", code: "FREE500" },
    { id: 3, title: "₹100 Cashback", desc: "On every 5 rides", code: "CASH100" },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
    header: {
      backgroundColor: "#FF6B6B",
      paddingTop: 50,
      paddingBottom: 20,
      paddingHorizontal: 16,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 16,
    },
    searchContainer: {
      backgroundColor: "#fff",
      borderRadius: 12,
      marginBottom: 16,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    searchInput: {
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      color: "#333",
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
    },
    locationInputContainer: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    locationIcon: {
      fontSize: 18,
      marginRight: 8,
    },
    locationInput: {
      flex: 1,
      fontSize: 13,
      color: "#666",
    },
    rideTypesSection: {
      paddingHorizontal: 16,
      marginTop: 16,
      marginBottom: 20,
    },
    rideTypesTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 12,
    },
    rideTypesContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
    },
    rideTypeCard: {
      alignItems: "center",
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      backgroundColor: "#fff",
      borderWidth: 2,
      borderColor: "#eee",
      flex: 0.3,
      marginHorizontal: 4,
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    rideTypeCardSelected: {
      borderColor: "#FF6B6B",
      backgroundColor: "#fff5f5",
    },
    rideTypeIcon: {
      fontSize: 28,
      marginBottom: 6,
    },
    rideTypeLabel: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#333",
      textAlign: "center",
    },
    offersSection: {
      paddingHorizontal: 16,
      marginBottom: 16,
    },
    offersTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 12,
    },
    offerCard: {
      backgroundColor: "#fff",
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    offerContent: {
      flex: 1,
    },
    offerTitle: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 4,
    },
    offerDesc: {
      fontSize: 12,
      color: "#999",
      marginBottom: 2,
    },
    offerCode: {
      fontSize: 11,
      fontWeight: "bold",
      color: "#FF6B6B",
    },
    offerBadge: {
      backgroundColor: "#FF6B6B",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      marginLeft: 10,
    },
    offerBadgeText: {
      color: "#fff",
      fontSize: 11,
      fontWeight: "bold",
    },
    bookButton: {
      backgroundColor: "#FF6B6B",
      marginHorizontal: 16,
      marginTop: 16,
      marginBottom: 24,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    bookButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    divider: {
      height: 1,
      backgroundColor: "#eee",
      marginVertical: 8,
    },
  });

  const handleBookRide = () => {
    router.push("/booking");
  };

  return (
    <ScrollView style={styles.container} bounces={false}>
      {/* Header with Search */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CABRADER</Text>

        {/* Search Box */}
        <View style={styles.searchContainer}>
          {/* Pickup */}
          <View style={styles.locationInputContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <TextInput
              style={styles.locationInput}
              placeholder={pickupLocation}
              placeholderTextColor="#999"
              value={pickupLocation}
              onChangeText={setPickupLocation}
            />
          </View>

          <View style={styles.divider} />

          {/* Dropoff */}
          <View style={styles.locationInputContainer}>
            <Text style={styles.locationIcon}>🎯</Text>
            <TextInput
              style={styles.locationInput}
              placeholder={dropoffLocation}
              placeholderTextColor="#999"
              value={dropoffLocation}
              onChangeText={setDropoffLocation}
            />
          </View>
        </View>
      </View>

      {/* Ride Types */}
      <View style={styles.rideTypesSection}>
        <Text style={styles.rideTypesTitle}>Choose Ride Type</Text>
        <View style={styles.rideTypesContainer}>
          {rideTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.rideTypeCard,
                selectedRideType === type.id && styles.rideTypeCardSelected,
              ]}
              onPress={() => setSelectedRideType(type.id)}
            >
              <Text style={styles.rideTypeIcon}>{type.icon}</Text>
              <Text style={styles.rideTypeLabel}>{type.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Special Offers */}
      <View style={styles.offersSection}>
        <Text style={styles.offersTitle}>✨ Special Offers</Text>
        {offers.map((offer) => (
          <View key={offer.id} style={styles.offerCard}>
            <View style={styles.offerContent}>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerDesc}>{offer.desc}</Text>
              <Text style={styles.offerCode}>Code: {offer.code}</Text>
            </View>
            <TouchableOpacity style={styles.offerBadge}>
              <Text style={styles.offerBadgeText}>CLAIM</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Book Ride Button */}
      <TouchableOpacity style={styles.bookButton} onPress={handleBookRide}>
        <Text style={styles.bookButtonText}>BOOK NOW</Text>
      </TouchableOpacity>

      {/* Bottom Spacing */}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}
