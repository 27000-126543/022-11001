import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface CheckinCardProps {
  streak: number;
  todayChecked: boolean;
  totalCount: number;
  onCheckin?: () => void;
}

const CheckinCard: React.FC<CheckinCardProps> = ({ streak, todayChecked, totalCount, onCheckin }) => {
  return (
    <View className={styles.card}>
      <View className={styles.left}>
        <View className={styles.streakWrap}>
          <Text className={styles.streakNum}>{streak}</Text>
          <Text className={styles.streakLabel}>天连续</Text>
        </View>
        <Text className={styles.total}>累计打卡 {totalCount} 次</Text>
      </View>
      <View
        className={todayChecked ? styles.btnDone : styles.btnPending}
        onClick={!todayChecked ? onCheckin : undefined}
      >
        <Text className={todayChecked ? styles.btnDoneText : styles.btnPendingText}>
          {todayChecked ? '已打卡' : '今日打卡'}
        </Text>
      </View>
    </View>
  );
};

export default CheckinCard;
