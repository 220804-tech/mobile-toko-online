import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    SafeAreaView,
    Linking
} from 'react-native';
import { theme } from '../theme';
import { getTutorialById } from '../services/api';

const DetailScreen = ({ route, navigation }) => {
    const { id } = route.params;
    const [tutorial, setTutorial] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                const data = await getTutorialById(id);
                setTutorial(data.data);
            } catch (err) {
                console.log('Error fetching detail', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
    }, [id]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (!tutorial) {
        return (
            <View style={styles.center}>
                <Text>Tutorial tidak ditemukan.</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                <Image source={{ uri: tutorial.imageUrl }} style={styles.image} />

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>← Kembali</Text>
                </TouchableOpacity>

                <View style={styles.content}>
                    <View style={styles.statsContainer}>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>KATEGORI</Text>
                            <Text style={styles.statValue}>{tutorial.category}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>KESULITAN</Text>
                            <Text style={styles.statValue}>{tutorial.difficulty}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>WAKTU</Text>
                            <Text style={styles.statValue}>{tutorial.duration}</Text>
                        </View>
                    </View>

                    <Text style={styles.title}>{tutorial.title}</Text>
                    <Text style={styles.shortDesc}>{tutorial.shortDescription}</Text>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Langkah Pengerjaan</Text>
                        {tutorial.content.split('\n').filter(line => line.trim()).map((step, index) => (
                            <View key={index} style={styles.stepItem}>
                                <View style={styles.stepNumberContainer}>
                                    <Text style={styles.stepNumber}>{index + 1}</Text>
                                </View>
                                <Text style={styles.stepText}>{step.replace(/^\s*\d+[\.\)]\s*/, '')}</Text>
                            </View>
                        ))}
                    </View>

                    {tutorial.videoUrl ? (
                        <TouchableOpacity
                            style={styles.videoButton}
                            onPress={() => Linking.openURL(tutorial.videoUrl)}
                        >
                            <Text style={styles.videoButtonText}>📺 Tonton Video Tutorial</Text>
                        </TouchableOpacity>
                    ) : null}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    image: {
        width: '100%',
        height: 250,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: theme.borderRadius.sm,
    },
    backButtonText: {
        color: theme.colors.white,
        fontWeight: '700',
    },
    content: {
        padding: theme.spacing.lg,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: -30,
        backgroundColor: theme.colors.white,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: theme.colors.light,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.lg,
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
    },
    statLabel: {
        fontSize: 10,
        color: theme.colors.gray,
        fontWeight: '700',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 14,
        color: theme.colors.primary,
        fontWeight: '700',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: theme.colors.dark,
        marginBottom: theme.spacing.sm,
    },
    shortDesc: {
        fontSize: 16,
        color: theme.colors.gray,
        lineHeight: 24,
        marginBottom: theme.spacing.xl,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: theme.colors.dark,
        marginBottom: theme.spacing.lg,
    },
    stepItem: {
        flexDirection: 'row',
        marginBottom: theme.spacing.md,
        alignItems: 'flex-start',
    },
    stepNumberContainer: {
        backgroundColor: theme.colors.primary,
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
        marginTop: 2,
    },
    stepNumber: {
        color: theme.colors.white,
        fontSize: 14,
        fontWeight: '700',
    },
    stepText: {
        flex: 1,
        fontSize: 15,
        color: theme.colors.dark,
        lineHeight: 22,
    },
    videoButton: {
        backgroundColor: theme.colors.dark,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginBottom: 40,
    },
    videoButtonText: {
        color: theme.colors.white,
        fontWeight: '700',
        fontSize: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default DetailScreen;
