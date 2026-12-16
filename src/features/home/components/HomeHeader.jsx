import { View, Text, StyleSheet, Switch } from 'react-native';
import React, { useState } from 'react';
import { CairoMedium } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeHeader() {
  const { colors, setMode } = useAppTheme();
  const [enabled, setEnabled] = useState(false);
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Switch
          value={enabled}
          onChange={() => {
            setMode(enabled ? 'light' : 'dark');
            setEnabled(!enabled);
          }}
          trackColor={{ true: colors.primary, false: '#e4e4e4' }}
          thumbColor={colors.label}
        />
        <Icon
          size={24}
          name={'person'}
          color={colors.title}
          style={[styles.icon, { borderColor: colors.label }]}
        />
      </View>
      <Text style={[styles.title, { color: colors.label }]}>
        Welcome back, Bunny!
      </Text>
      <Text style={[styles.subtitle, { color: colors.title }]}>
        {'What do you want to\nread today?'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 30, paddingBottom: 34 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    borderRadius: 100,
    borderWidth: 1,
    padding: 4,
  },
  title: { fontSize: 16, fontFamily: CairoMedium },
  subtitle: {
    fontSize: 26,
    fontFamily: CairoMedium,
    lineHeight: 36,
  },
});
