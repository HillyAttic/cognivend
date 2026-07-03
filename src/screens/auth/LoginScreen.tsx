import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { loginSuccess, setLoading as setAuthLoading } from '../../store/slices/authSlice';
import authService from '../../services/authService';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PREMIUM_NAVY = '#0F2167';
const PREMIUM_SURFACE = '#FFFFFF';
const PREMIUM_BG = '#F8FAFC';
const PREMIUM_TEXT = '#1E293B';
const PREMIUM_MUTED = '#64748B';

export default function LoginScreen({ navigation, route }: any) {
  const dispatch = useDispatch();
  const { role } = route.params || { role: 'retailer' };

  const [email, setEmail] = useState('demo@retailer.com');
  const [password, setPassword] = useState('demo123456');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    dispatch(setAuthLoading(true));

    try {
      const user = await authService.login(email, password);
      const mockToken = `token_${Date.now()}`;
      dispatch(loginSuccess({ user, token: mockToken }));
    } catch (error: any) {
      // Demo fallback: create mock user on login
      try {
        const mockUser = {
          uid: `user_${Date.now()}`,
          email,
          name: email.split('@')[0],
          role: role as any,
          companyName: role === 'retailer' ? 'My Store' : 'My Distribution',
          phone: '+1234567890',
          createdAt: new Date().toISOString(),
        };

        const mockToken = `token_${Date.now()}`;
        dispatch(loginSuccess({ user: mockUser, token: mockToken }));
      } catch (innerError) {
        Alert.alert('Login Failed', 'Please check your credentials and try again');
      }
    } finally {
      setLoading(false);
      dispatch(setAuthLoading(false));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <View style={styles.backButtonInner}>
              <MaterialCommunityIcons name="arrow-left" size={22} color={PREMIUM_NAVY} />
            </View>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your account</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="email-outline" size={20} color={PREMIUM_MUTED} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={PREMIUM_MUTED}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  editable={!loading}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="lock-outline" size={20} color={PREMIUM_MUTED} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor={PREMIUM_MUTED}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  editable={!loading}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialCommunityIcons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={PREMIUM_MUTED}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotLink}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginButton, loading && styles.disabledButton]}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don&apos;t have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register', { role })}>
              <Text style={styles.signupLink}>Create one</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PREMIUM_BG,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  backButton: {
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  backButtonInner: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: PREMIUM_TEXT,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: PREMIUM_MUTED,
  },
  form: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: PREMIUM_TEXT,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PREMIUM_SURFACE,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
    height: 52,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 15,
    color: PREMIUM_TEXT,
  },
  forgotLink: {
    alignItems: 'flex-end',
    marginTop: 6,
    marginBottom: 24,
  },
  forgotText: {
    fontSize: 13,
    color: PREMIUM_NAVY,
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: PREMIUM_NAVY,
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F2167',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: PREMIUM_MUTED,
    marginBottom: 8,
  },
  signupLink: {
    fontSize: 14,
    color: PREMIUM_NAVY,
    fontWeight: '700',
  },
});
