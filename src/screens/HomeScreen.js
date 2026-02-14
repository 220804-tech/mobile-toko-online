import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    ActivityIndicator,
    SafeAreaView
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme } from '../theme';
import { getAllTutorials, logout } from '../services/api';
import { useAuth } from '../context/AuthContext';

const HomeScreen = ({ navigation }) => {
    const [tutorials, setTutorials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const { signOut, userData } = useAuth();

    const fetchTutorials = async () => {
        try {
            setLoading(true);
            const data = await getAllTutorials();
            setTutorials(data.data);
        } catch (err) {
            console.log('Error fetching tutorials', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchTutorials();
    }, []);

    const handleLogout = async () => {
        await logout();
        signOut();
    };

    const renderTutorialItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { id: item._id })}
        >
            <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.difficulty}</Text>
            </View>
            <View style={styles.cardContent}>
                <Text style={styles.categoryText}>{item.category.toUpperCase()}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>{item.shortDescription}</Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.duration}>⏱️ {item.duration}</Text>
                    <Text style={styles.linkText}>Lihat Detail →</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />
            <View style={styles.header}>
                <View>
                    <Text style={styles.welcomeText}>Halo, {userData?.name || 'User'}!</Text>
                    <Text style={styles.headerTitle}>Katalog <Text style={{ color: theme.colors.primary }}>Tutorial</Text></Text>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                    <Text style={styles.logoutBtnText}>Keluar</Text>
                </TouchableOpacity>
            </View>

            {loading && !refreshing ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={styles.loadingText}>Mempersiapkan materi...</Text>
                </View>
            ) : (
                <FlatList
                    data={tutorials}
                    keyExtractor={(item) => item._id}
                    renderItem={renderTutorialItem}
                    contentContainerStyle={styles.listContent}
                    onRefresh={() => {
                        setRefreshing(true);
                        fetchTutorials();
                    }}
                    refreshing={refreshing}
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text style={styles.emptyText}>Belum ada tutorial tersedia.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.light,
    },
    header: {
        padding: theme.spacing.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.white,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    welcomeText: {
        fontSize: 14,
        color: theme.colors.gray,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: theme.colors.dark,
    },
    logoutBtn: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: theme.borderRadius.sm,
        backgroundColor: '#FEE2E2',
    },
    logoutBtnText: {
        color: theme.colors.error,
        fontWeight: '600',
        fontSize: 12,
    },
    listContent: {
        padding: theme.spacing.md,
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.borderRadius.lg,
        marginBottom: theme.spacing.lg,
        overflow: 'hidden',
        ...theme.shadow,
    },
    cardImage: {
        width: '100%',
        height: 200,
    },
    badge: {
        position: 'absolute',
        top: 15,
        right: 15,
        backgroundColor: theme.colors.primary,
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    badgeText: {
        color: theme.colors.white,
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    cardContent: {
        padding: theme.spacing.md,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: '700',
        color: theme.colors.primary,
        marginBottom: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.dark,
        marginBottom: 8,
    },
    cardDesc: {
        fontSize: 14,
        color: theme.colors.gray,
        marginBottom: 16,
        lineHeight: 20,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    duration: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.dark,
    },
    linkText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.primary,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 100,
    },
    loadingText: {
        marginTop: 16,
        color: theme.colors.gray,
    },
    emptyText: {
        color: theme.colors.gray,
    },
});

export default HomeScreen;
