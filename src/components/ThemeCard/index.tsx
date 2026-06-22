import React from 'react';
import { View, Text } from '@tarojs/components';
import { Theme } from '@/types';
import styles from './index.module.scss';

interface ThemeCardProps {
  theme: Theme;
  onClick?: (theme: Theme) => void;
}

const ThemeCard: React.FC<ThemeCardProps> = ({ theme, onClick }) => {
  return (
    <View className={styles.card} onClick={() => onClick?.(theme)}>
      <View className={styles.header}>
        <View className={styles.tag}>{theme.category}</View>
        <Text className={styles.date}>{theme.date}</Text>
      </View>
      <Text className={styles.title}>{theme.title}</Text>
      <Text className={styles.subtitle}>{theme.subtitle}</Text>
      <View className={styles.footer}>
        <View className={styles.stat}>
          <Text className={styles.statValue}>{theme.checkinCount}</Text>
          <Text className={styles.statLabel}>已打卡</Text>
        </View>
        <View className={styles.stat}>
          <Text className={styles.statValue}>{theme.totalConsultants}</Text>
          <Text className={styles.statLabel}>应打卡</Text>
        </View>
        <View className={styles.stat}>
          <Text className={styles.statValue}>{theme.readCount}</Text>
          <Text className={styles.statLabel}>已阅读</Text>
        </View>
        <View className={styles.checkinBtn}>
          <Text className={styles.checkinBtnText}>去打卡</Text>
        </View>
      </View>
    </View>
  );
};

export default ThemeCard;
