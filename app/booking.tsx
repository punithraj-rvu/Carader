import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function BookingScreen() {
  const router = useRouter();
  const [selectedCab, setSelectedCab] = useState("rx");
  const [fareType, setFareType] = useState("standard");
  const [bookingStatus, setBookingStatus] = useState("searching");

  // Animation refs
  const fadeInAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const mapAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations on mount
    Animated.parallel([
      Animated.timing(fadeInAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Map animation
    setTimeout(() => {
      Animated.timing(mapAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, 300);

    // Pulsing animation for booking status
    const pulsing = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulsing.start();

    // Auto-advance booking status
    const statuses = ["searching", "found", "arrived", "trip_active", "completed"];
    let statusIndex = 0;
    const timer = setInterval(() => {
      statusIndex = (statusIndex + 1) % statuses.length;
      setBookingStatus(statuses[statusIndex]);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const cabOptions = [
    { id: "rx", name: "CABRADER RX", price: "₹50", surcharge: "+₹0", rating: 4.6, icon: "🚗" },
    { id: "rxl", name: "CABRADER RXL", price: "₹100", surcharge: "+₹50", rating: 4.7, icon: "🚙" },
    { id: "comfort", name: "CAB Comfort", price: "₹150", surcharge: "+₹100", rating: 4.9, icon: "🏎️" },
  ];

  const baseFare = 50;
  const distanceFare = 127;
  const timeFare = 30;
  const surchargeMap = { rx: 0, rxl: 50, comfort: 100 };
  const fareMultiplier = fareType === "premium" ? 1.2 : 1;

  const totalFare = Math.round(
    (baseFare + distanceFare + timeFare + surchargeMap[selectedCab]) * fareMultiplier
  );

  const openMap = () => {
    const latitude = 12.9716;
    const longitude = 77.6412;
    const destinationLatitude = 12.9698;
    const destinationLongitude = 77.7499;

    try {
      if (Platform.OS === "ios") {
        const url = `maps://maps.apple.com/?saddr=${latitude},${longitude}&daddr=${destinationLatitude},${destinationLongitude}&dirflg=d`;
        Linking.openURL(url).catch(() => {
          try {
            const webUrl = `https://maps.google.com/?q=${destinationLatitude},${destinationLongitude}`;
            Linking.openURL(webUrl);
          } catch (error) {
            console.log("Cannot open maps");
          }
        });
      } else {
        const url = `geo:${destinationLatitude},${destinationLongitude}`;
        Linking.openURL(url).catch(() => {
          const webUrl = `https://maps.google.com/?q=${destinationLatitude},${destinationLongitude}`;
          Linking.openURL(webUrl);
        });
      }
    } catch (error) {
      console.log("Error opening map:", error);
    }
  };

  const getStatusColor = () => {
    switch (bookingStatus) {
      case "searching":
        return "#FFB800";
      case "found":
        return "#00D084";
      case "arrived":
        return "#0099FF";
      case "trip_active":
        return "#FF6B6B";
      case "completed":
        return "#6C63FF";
      default:
        return "#999";
    }
  };

  const getStatusText = () => {
    switch (bookingStatus) {
      case "searching":
        return "🔍 Searching Driver...";
      case "found":
        return "✓ Driver Found!";
      case "arrived":
        return "📍 Driver Arrived";
      case "trip_active":
        return "🚗 Trip Active";
      case "completed":
        return "🏁 Trip Completed";
      default:
        return "Booking...";
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
    header: {
      backgroundColor: "#FF6B6B",
      paddingTop: 50,
      paddingHorizontal: 16,
      paddingBottom: 16,
      marginBottom: 16,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#fff",
    },
    statusContainer: {
      alignItems: "center",
      marginVertical: 12,
    },
    statusBadge: {
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      marginBottom: 8,
    },
    statusText: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "600",
    },
    mapContainer: {
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 14,
      overflow: "hidden",
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      backgroundColor: "#fff",
    },
    mapImage: {
      width: "100%",
      height: 250,
      backgroundColor: "#e0e0e0",
    },
    driverCard: {
      backgroundColor: "#fff",
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 14,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      elevation: 3,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.12,
      shadowRadius: 3,
    },
    driverAvatar: {
      fontSize: 40,
      marginRight: 12,
    },
    driverInfo: {
      flex: 1,
    },
    driverName: {
      fontSize: 14,
      fontWeight: "700",
      color: "#333",
      marginBottom: 4,
    },
    driverDetails: {
      fontSize: 12,
      color: "#666",
      marginBottom: 2,
    },
    driverRating: {
      fontSize: 13,
      fontWeight: "600",
      color: "#FFB800",
    },
    cabSelectionSection: {
      paddingHorizontal: 16,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 12,
    },
    cabCard: {
      backgroundColor: "#fff",
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderWidth: 2,
      borderColor: "#eee",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    cabCardSelected: {
      borderColor: "#FF6B6B",
      backgroundColor: "#fff5f5",
    },
    cabLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    cabIcon: {
      fontSize: 32,
      marginRight: 12,
    },
    cabInfo: {
      flex: 1,
    },
    cabName: {
      fontSize: 13,
      fontWeight: "700",
      color: "#333",
      marginBottom: 2,
    },
    cabSubtext: {
      fontSize: 11,
      color: "#999",
    },
    cabPrice: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#FF6B6B",
      marginLeft: 8,
      textAlign: "right",
    },
    fareSection: {
      paddingHorizontal: 16,
      marginBottom: 16,
    },
    fareOptionContainer: {
      flexDirection: "row",
      gap: 10,
    },
    fareOption: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "#eee",
      backgroundColor: "#fff",
      alignItems: "center",
    },
    fareOptionSelected: {
      borderColor: "#FF6B6B",
      backgroundColor: "#fff5f5",
    },
    fareLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: "#333",
      marginBottom: 4,
    },
    fareMultiplier: {
      fontSize: 11,
      color: "#666",
    },
    priceBreakdown: {
      backgroundColor: "#fff",
      marginHorizontal: 16,
      borderRadius: 14,
      padding: 14,
      marginBottom: 16,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
    },
    priceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: "#f0f0f0",
    },
    priceLabel: {
      fontSize: 12,
      color: "#666",
    },
    priceValue: {
      fontSize: 12,
      fontWeight: "600",
      color: "#333",
    },
    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingTop: 8,
    },
    totalLabel: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#333",
    },
    totalValue: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#FF6B6B",
    },
    actionButtons: {
      flexDirection: "row",
      gap: 12,
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    mapButton: {
      flex: 1,
      backgroundColor: "#0099FF",
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
    },
    mapButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 14,
    },
    confirmButton: {
      flex: 1,
      backgroundColor: "#00D084",
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
    },
    confirmButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 14,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: "#FF6B6B",
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
    },
    cancelButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 14,
    },
  });

  const mapOpacity = mapAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const mapScale = mapAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });

  return (
    <ScrollView style={styles.container}>
      {/* Header with Status */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeInAnim,
            transform: [{ translateY: slideUpAnim }],
          },
        ]}
      >
        <Text style={styles.headerTitle}>📍 Your Booking</Text>
        <View style={styles.statusContainer}>
          <Animated.View
            style={[
              styles.statusBadge,
              {
                backgroundColor: `${getStatusColor()}33`,
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Map with Fade-in Animation */}
      <Animated.View
        style={[
          styles.mapContainer,
          {
            opacity: mapOpacity,
            transform: [{ scale: mapScale }],
          },
        ]}
      >
        <TouchableOpacity onPress={openMap}>
          <Image
            source={{
              uri: "https://maps.googleapis.com/maps/api/staticmap?center=12.9716,77.5946&zoom=13&size=400x300&markers=color:red%7C12.9716,77.5946&markers=color:green%7C12.9616,77.5846&key=AIzaSyDhA4XBNvV9IG_Zr3yH5w_x85ILxHW6kQ0",
            }}
            style={styles.mapImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Driver Card */}
      <Animated.View
        style={[
          styles.driverCard,
          {
            opacity: fadeInAnim,
            transform: [{ translateY: slideUpAnim }],
          },
        ]}
      >
        <Text style={styles.driverAvatar}>🧑‍💼</Text>
        <View style={styles.driverInfo}>
          <Text style={styles.driverName}>Raj Kumar</Text>
          <Text style={styles.driverDetails}>Honda City • DL 01 AB 1234</Text>
          <Text style={styles.driverRating}>⭐ 4.8 • 2.5K+ Trips</Text>
        </View>
      </Animated.View>

      {/* Cab Selection */}
      <Animated.View
        style={[
          styles.cabSelectionSection,
          {
            opacity: fadeInAnim,
            transform: [{ translateY: slideUpAnim }],
          },
        ]}
      >
        <Text style={styles.sectionTitle}>🚗 Choose Your Cab</Text>
        {cabOptions.map((cab) => (
          <TouchableOpacity
            key={cab.id}
            style={[
              styles.cabCard,
              selectedCab === cab.id && styles.cabCardSelected,
            ]}
            onPress={() => setSelectedCab(cab.id)}
          >
            <View style={styles.cabLeft}>
              <Text style={styles.cabIcon}>{cab.icon}</Text>
              <View style={styles.cabInfo}>
                <Text style={styles.cabName}>{cab.name}</Text>
                <Text style={styles.cabSubtext}>{cab.rating}⭐ • {cab.surcharge}</Text>
              </View>
            </View>
            <Text style={styles.cabPrice}>{cab.price}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Fare Options */}
      <Animated.View
        style={[
          styles.fareSection,
          {
            opacity: fadeInAnim,
            transform: [{ translateY: slideUpAnim }],
          },
        ]}
      >
        <Text style={styles.sectionTitle}>💰 Fare Type</Text>
        <View style={styles.fareOptionContainer}>
          <TouchableOpacity
            style={[
              styles.fareOption,
              fareType === "standard" && styles.fareOptionSelected,
            ]}
            onPress={() => setFareType("standard")}
          >
            <Text style={styles.fareLabel}>Standard</Text>
            <Text style={styles.fareMultiplier}>1.0x</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.fareOption,
              fareType === "premium" && styles.fareOptionSelected,
            ]}
            onPress={() => setFareType("premium")}
          >
            <Text style={styles.fareLabel}>Premium</Text>
            <Text style={styles.fareMultiplier}>1.2x</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Price Breakdown */}
      <Animated.View
        style={[
          styles.priceBreakdown,
          {
            opacity: fadeInAnim,
            transform: [{ translateY: slideUpAnim }],
          },
        ]}
      >
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Base Fare</Text>
          <Text style={styles.priceValue}>₹{baseFare}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Distance (8.5km)</Text>
          <Text style={styles.priceValue}>₹{distanceFare}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Time (12 mins)</Text>
          <Text style={styles.priceValue}>₹{timeFare}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Cab Surcharge</Text>
          <Text style={styles.priceValue}>₹{surchargeMap[selectedCab]}</Text>
        </View>
        {fareType === "premium" && (
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Premium Multiplier</Text>
            <Text style={styles.priceValue}>1.2x</Text>
          </View>
        )}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Fare</Text>
          <Text style={styles.totalValue}>₹{totalFare}</Text>
        </View>
      </Animated.View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={() => router.push("/booking-complete")}
        >
          <Text style={styles.confirmButtonText}>✅ Confirm Ride</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.cancelButtonText}>❌ Cancel Ride</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
