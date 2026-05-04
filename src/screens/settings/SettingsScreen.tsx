import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Header } from '../../components/Header';
import { TreatmentPreference } from '../../types/user';

const treatments: TreatmentPreference[] = ['Sr.', 'Sra.', 'Srta.'];

export function SettingsScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const { user, treatment, setTreatment } = useAuth();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <Header title="Configurações" />
      <View style={styles.container}>

        {/* Theme */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APARÊNCIA</Text>
          <View style={styles.row}>
            <Text style={[styles.label, { color: colors.text }]}>
              {theme === 'dark' ? '🌙 Tema escuro' : '☀️ Tema claro'}
            </Text>
            <Switch
              value={theme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Profile */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>PERFIL</Text>
          <Text style={[styles.label, { color: colors.text }]}>Nome: {user?.name}</Text>
          <Text style={[styles.label, { color: colors.text }]}>Usuário: {user?.username}</Text>
          <Text style={[styles.label, { color: colors.text }]}>
            Perfil:{' '}
            <Text style={{ color: colors.primary, fontWeight: '700' }}>{user?.role}</Text>
          </Text>
        </View>

        {/* Treatment preference */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>PREFERÊNCIA DE TRATAMENTO</Text>
          <View style={styles.chipRow}>
            {treatments.map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.chip,
                  { borderColor: colors.primary },
                  treatment === t && { backgroundColor: colors.primary },
                ]}
                onPress={() => setTreatment(t)}
              >
                <Text style={{ color: treatment === t ? '#FFF' : colors.primary, fontWeight: '600' }}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 16 },
  section: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 15, marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 10 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
});
