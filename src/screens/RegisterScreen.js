import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    ScrollView
} from 'react-native';
import { theme } from '../theme';
import { register } from '../services/api';
import { useAuth } from '../context/AuthContext';

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { signIn } = useAuth();

    const handleRegister = async () => {
        if (!name || !email || !password || !confirmPassword) {
            setError('Semua field wajib diisi');
            return;
        }

        if (password !== confirmPassword) {
            setError('Konfirmasi password tidak cocok');
            return;
        }

        try {
            setLoading(true);
            setError('');
            const data = await register(name, email, password);
            signIn(data.token, data);
        } catch (err) {
            setError(err.response?.data?.message || 'Registrasi gagal. Email mungkin sudah terdaftar.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&q=80' }}
            style={styles.background}
        >
            <View style={styles.overlay}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
                        <View style={styles.card}>
                            <Text style={styles.title}>Daftar Akun</Text>
                            <Text style={styles.subtitle}>Gabung Komunitas KatarDIY</Text>

                            {error ? <Text style={styles.errorText}>{error}</Text> : null}

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Nama Lengkap</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Muhammad Rizky"
                                    placeholderTextColor={theme.colors.gray}
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Email</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="nama@email.com"
                                    placeholderTextColor={theme.colors.gray}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Kata Sandi</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="••••••••"
                                    placeholderTextColor={theme.colors.gray}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Konfirmasi Kata Sandi</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="••••••••"
                                    placeholderTextColor={theme.colors.gray}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={handleRegister}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color={theme.colors.white} />
                                ) : (
                                    <Text style={styles.buttonText}>Daftar Sekarang</Text>
                                )}
                            </TouchableOpacity>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>Sudah punya akun? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                    <Text style={styles.linkText}>Masuk</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: theme.spacing.lg,
    },
    container: {
        flex: 1,
        paddingVertical: 40,
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.xl,
        ...theme.shadow,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        textAlign: 'center',
        color: theme.colors.dark,
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        fontSize: 14,
        color: theme.colors.gray,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
    },
    errorText: {
        color: theme.colors.error,
        textAlign: 'center',
        marginBottom: theme.spacing.md,
        fontSize: 14,
    },
    inputGroup: {
        marginBottom: theme.spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.dark,
        marginBottom: theme.spacing.xs,
    },
    input: {
        backgroundColor: theme.colors.white,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: theme.borderRadius.sm,
        padding: theme.spacing.md,
        fontSize: 16,
        color: theme.colors.dark,
    },
    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.sm,
        padding: theme.spacing.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    buttonText: {
        color: theme.colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: theme.spacing.xl,
    },
    footerText: {
        color: theme.colors.gray,
        fontSize: 14,
    },
    linkText: {
        color: theme.colors.primary,
        fontSize: 14,
        fontWeight: '700',
    },
});

export default RegisterScreen;
