import React, { useState, useRef } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Animated,
    SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = 20;
const VISIBLE_TICKS = Math.floor(width / ITEM_WIDTH);

const WeightScreen = () => {
    const [unit, setUnit] = useState("kg");
    const [selectedWeight, setSelectedWeight] = useState(62);
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef(null);
    const router = useRouter();

    const data = Array.from({ length: 241 }, (_, i) => i); // 0 - 240kg

    const handleScroll = (e) => {
        const index = Math.round(e.nativeEvent.contentOffset.x / ITEM_WIDTH);
        setSelectedWeight(index);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Title */}
            <Text style={styles.title}>What’s your current{"\n"}weight right now?</Text>

            {/* Unit Toggle */}
            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[styles.unitButton, unit === "kg" && styles.activeUnit]}
                    onPress={() => setUnit("kg")}
                >
                    <Text style={[styles.unitText, unit === "kg" && styles.unitTextActive]}>Kg</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.unitButton, unit === "lbs" && styles.activeUnit]}
                    onPress={() => setUnit("lbs")}
                >
                    <Text style={[styles.unitText, unit === "lbs" && styles.unitTextActive]}>Lbs</Text>
                </TouchableOpacity>
            </View>

            {/* Selected Weight */}
            <Text style={styles.selectedWeight}>{selectedWeight} {unit}</Text>

            {/* Scrollable Scale */}
            <View style={styles.rulerWrapper}>
                <Animated.FlatList
                    ref={flatListRef}
                    data={data}
                    keyExtractor={(item) => item.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={ITEM_WIDTH}
                    decelerationRate="fast"
                    bounces={false}
                    contentContainerStyle={{
                        paddingHorizontal: width / 2 - ITEM_WIDTH / 2,
                    }}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: true, listener: handleScroll }
                    )}
                    getItemLayout={(data, index) => ({
                        length: ITEM_WIDTH,
                        offset: ITEM_WIDTH * index,
                        index,
                    })}
                    renderItem={({ item, index }) => (
                        <View style={styles.tickContainer}>
                            <View
                                style={[
                                    styles.tick,
                                    item % 10 === 0 && styles.bigTick,
                                    item === selectedWeight && styles.highlightTick,
                                ]}
                            />
                            {item % 10 === 0 && (
                                <Text style={styles.tickLabel}>{item}</Text>
                            )}
                        </View>
                    )}
                />
                {/* Center Indicator */}
                <View style={styles.indicator} />
            </View>

            {/* Bottom Buttons */}
            <View style={styles.bottom}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push("/onboarding/goal")}
                >
                    <View style={styles.dot} />
                    <Text style={styles.buttonText}>Continue</Text>
                    <Ionicons name="arrow-forward" size={20} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity>
                    <Text style={styles.skip}>Skip</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default WeightScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#d4e786",
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
        textAlign: "center",
        color: "#000",
        marginBottom: 10,
    },
    toggleContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 10,
        gap: 20,
    },
    unitButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: "#e6f4c4",
    },
    activeUnit: {
        backgroundColor: "#fff",
    },
    unitText: {
        fontSize: 16,
        color: "#888",
    },
    unitTextActive: {
        color: "#000",
        fontWeight: "bold",
    },
    selectedWeight: {
        textAlign: "center",
        fontSize: 36,
        fontWeight: "bold",
        color: "#fff",
        marginVertical: 20,
    },
    rulerWrapper: {
        height: 100,
        marginTop: 10,
        position: "relative",
    },
    tickContainer: {
        width: ITEM_WIDTH,
        alignItems: "center",
    },
    tick: {
        height: 20,
        width: 2,
        backgroundColor: "#bbb",
        marginBottom: 4,
    },
    bigTick: {
        height: 30,
        backgroundColor: "#888",
    },
    highlightTick: {
        backgroundColor: "#000",
        width: 3,
    },
    tickLabel: {
        fontSize: 12,
        color: "#000",
    },
    indicator: {
        position: "absolute",
        top: 0,
        bottom: 30,
        width: 2,
        backgroundColor: "#000",
        left: width / 2 - 1,
    },
    bottom: {
        marginTop: "auto",
        alignItems: "center",
        paddingBottom: 30,
        gap: 14,
    },
    button: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 30,
        paddingVertical: 12,
        paddingHorizontal: 30,
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        elevation: 3,
    },
    buttonText: {
        color: "#a3d600",
        fontWeight: "600",
        fontSize: 16,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#a3d600",
    },
    skip: {
        color: "#333",
        fontSize: 14,
        textAlign: "center",
    },
});
