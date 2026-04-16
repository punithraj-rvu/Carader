import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import PremiumLogo from "../components/PremiumLogo";

export default function HomeScreen() {
  const router = useRouter();
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [selectedRideType, setSelectedRideType] = useState("cab");

  // Animation refs
  const headerAnimatedValue = useRef(new Animated.Value(0)).current;
  const logoAnimatedValue = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Header entrance animation
    Animated.stagger(300, [
      Animated.timing(headerAnimatedValue, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(logoAnimatedValue, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const rideTypes = [
    { id: "cab", label: "CAB", icon: "car", color: "#FF6B6B" },
    { id: "bike", label: "BIKE TAXI", icon: "motorcycle", color: "#FFB800" },
    { id: "auto", label: "AUTO", icon: "taxi", color: "#00A86B" },
  ];

  const offers = [
    { id: 1, title: "Get 50% Off", desc: "On your first ride", code: "FIRST50", discount: "50%" },
    { id: 2, title: "Free Ride", desc: "On rides above ₹500", code: "FREE500", discount: "FREE" },
    { id: 3, title: "₹100 Cashback", desc: "On every 5 rides", code: "CASH100", discount: "₹100" },
  ];

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
    header: {
      backgroundColor: "linear-gradient(135deg, #FF6B6B 0%, #FF5252 100%)",
      paddingTop: 50,
      paddingBottom: 20,
      paddingHorizontal: 16,
      shadowColor: "#FF6B6B",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: 12,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 16,
    },
    searchContainer: {
      backgroundColor: "#fff",
      borderRadius: 16,
      marginBottom: 16,
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      overflow: "hidden",
    },
    locationInputContainer: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 12,
    },
    locationIcon: {
      fontSize: 20,
      marginRight: 10,
    },
    locationInput: {
      flex: 1,
      fontSize: 14,
      color: "#333",
      fontWeight: "500",
    },
    rideTypesSection: {
      paddingHorizontal: 16,
      marginTop: 24,
      marginBottom: 24,
    },
    rideTypesTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 14,
    },
    rideTypesContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
      gap: 8,
    },
    rideTypeCard: {
      alignItems: "center",
      paddingVertical: 14,
      paddingHorizontal: 12,
      borderRadius: 14,
      backgroundColor: "#fff",
      borderWidth: 2,
      borderColor: "#eee",
      flex: 0.3,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    rideTypeCardSelected: {
      borderColor: "#FF6B6B",
      backgroundColor: "#fff5f5",
      shadowColor: "#FF6B6B",
      shadowOpacity: 0.2,
      elevation: 4,
    },
    rideTypeIcon: {
      fontSize: 32,
      marginBottom: 6,
      justifyContent: "center",
      alignItems: "center",
    },
    rideTypeLabel: {
      fontSize: 11,
      fontWeight: "700",
      color: "#333",
      textAlign: "center",
    },
    offersSection: {
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    offersTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 14,
    },
    offerCard: {
      backgroundColor: "#fff",
      borderRadius: 14,
      padding: 14,
      marginBottom: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
      borderLeftWidth: 4,
      borderLeftColor: "#FF6B6B",
    },
    offerContent: {
      flex: 1,
    },
    offerTitle: {
      fontSize: 14,
      fontWeight: "700",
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
      fontWeight: "700",
      color: "#FF6B6B",
      marginTop: 4,
    },
    offerBadge: {
      backgroundColor: "#FF6B6B",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 12,
      marginLeft: 12,
      minWidth: 50,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
    },
    offerBadgeText: {
      color: "#fff",
      fontSize: 12,
      fontWeight: "700",
    },
    bookButton: {
      backgroundColor: "#FF6B6B",
      marginHorizontal: 16,
      marginTop: 12,
      marginBottom: 28,
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: "center",
      elevation: 4,
      shadowColor: "#FF6B6B",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
    },
    bookButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
      letterSpacing: 0.5,
    },
    divider: {
      height: 1,
      backgroundColor: "#f0f0f0",
      marginVertical: 10,
    },
  });

  const handleBookRide = () => {
    handlePressIn();
    setTimeout(() => {
      router.push("/booking");
    }, 150);
  };

  const headerOpacity = headerAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const headerTranslateY = headerAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-30, 0],
  });

  const logoScale = logoAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <ScrollView style={styles.container} bounces={true}>
      {/* Header with Animations */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerOpacity,
            transform: [{ translateY: headerTranslateY }],
          },
        ]}
      >
        {/* Logo with Scale Animation */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <PremiumLogo />
        </Animated.View>

        {/* Search Box */}
        <View style={styles.searchContainer}>
          {/* Pickup */}
          <View style={styles.locationInputContainer}>
            <FontAwesome name="map-marker" size={20} color="#FF6B6B" />
            <TextInput
              style={styles.locationInput}
              placeholder="Pickup Location"
              placeholderTextColor="#ccc"
              value={pickupLocation}
              onChangeText={setPickupLocation}
            />
          </View>

          <View style={styles.divider} />

          {/* Dropoff */}
          <View style={styles.locationInputContainer}>
            <FontAwesome name="flag-checkered" size={20} color="#00A86B" />
            <TextInput
              style={styles.locationInput}
              placeholder="Dropoff Location"
              placeholderTextColor="#ccc"
              value={dropoffLocation}
              onChangeText={setDropoffLocation}
            />
          </View>
        </View>
      </Animated.View>

      {/* Ride Types */}
      <View style={styles.rideTypesSection}>
        <Text style={styles.rideTypesTitle}>🚙 Choose Ride Type</Text>
        <View style={styles.rideTypesContainer}>
          {rideTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.rideTypeCard,
                selectedRideType === type.id && styles.rideTypeCardSelected,
              ]}
              onPress={() => setSelectedRideType(type.id)}
              activeOpacity={0.7}
            >
              <View style={styles.rideTypeIcon}>
                <FontAwesome name={type.icon} size={24} color="#000" />
              </View>
              <Text style={styles.rideTypeLabel}>{type.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Special Offers */}
      <View style={styles.offersSection}>
        <Text style={styles.offersTitle}>✨ Special Offers</Text>
        {offers.map((offer, index) => (
          <Animated.View
            key={offer.id}
            style={[
              styles.offerCard,
              {
                opacity: logoAnimatedValue,
                transform: [
                  {
                    translateX: logoAnimatedValue.interpolate({
                      inputRange: [0, 1],
                      outputRange: [50 - index * 20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.offerContent}>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerDesc}>{offer.desc}</Text>
              <Text style={styles.offerCode}>Code: {offer.code}</Text>
            </View>
            <TouchableOpacity
              style={styles.offerBadge}
              activeOpacity={0.7}
            >
              <FontAwesome name="tag" size={18} color="#FF5A5F" style={{ marginRight: 6 }} />
              <Text style={styles.offerBadgeText}>{offer.discount}</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* Book Ride Button with Animation */}
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
        }}
      >
        <TouchableOpacity
          style={styles.bookButton}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleBookRide}
          activeOpacity={0.8}
        >
          <Text style={styles.bookButtonText}>🚀 BOOK NOW</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Spacing */}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
