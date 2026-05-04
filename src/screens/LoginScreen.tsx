import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { colors } = useTheme();

  const handleLogin = async () => {
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Preencha usuário e senha.');
      return;
    }
    setIsLoading(true);
    const role = await login(username.trim(), password);
    setIsLoading(false);
    if (!role) {
      setError('Credenciais inválidas. Tente novamente.');
    }
    // Navigation is handled by AppRoutes watching user state
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>✅</Text>
          <Text style={[styles.appName, { color: colors.primary }]}>TaskFlow</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Gerencie suas tarefas com eficiência
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.title, { color: colors.text }]}>Entrar</Text>

          <CustomInput
            label="Usuário"
            value={username}
            onChangeText={setUsername}
            placeholder="Digite seu usuário"
          />
          <CustomInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            placeholder="Digite sua senha"
            secureTextEntry
          />

          {error ? (
            <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
          ) : null}

          <CustomButton title="Entrar" onPress={handleLogin} isLoading={isLoading} />

          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            admin / 123 — user / 123
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 32 },
  logo: { fontSize: 56 },
  appName: { fontSize: 32, fontWeight: '800', marginTop: 8 },
  subtitle: { fontSize: 14, marginTop: 4 },
  card: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  error: { fontSize: 13, marginBottom: 12 },
  hint: { fontSize: 12, textAlign: 'center', marginTop: 16 },
});
