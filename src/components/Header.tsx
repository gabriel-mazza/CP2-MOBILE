import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { colors } = useTheme();
  const { user, logout, treatment } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {user && (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {treatment} {user.name}{' '}
            <Text style={[styles.badge, { color: colors.primary }]}>
              [{user.role}]
            </Text>
          </Text>
        )}
      </View>
      <TouchableOpacity
        style={[styles.logoutBtn, { backgroundColor: colors.primaryLight }]}
        onPress={logout}
      >
        <Text style={[styles.logoutText, { color: colors.primary }]}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 12, marginTop: 2 },
  badge: { fontWeight: '600' },
  logoutBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutText: { fontWeight: '600', fontSize: 13 },
});
