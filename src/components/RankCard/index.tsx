import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import { StoreRank, PersonalRank } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

interface StoreRankCardProps {
  rank: StoreRank;
  isTop3?: boolean;
}

export const StoreRankCard: React.FC<StoreRankCardProps> = ({ rank, isTop3 }) => {
  const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  return (
    <View className={classnames(styles.card, isTop3 && styles.cardTop3)}>
      <View className={styles.rankBadge} style={isTop3 ? { backgroundColor: rankColors[rank.rank - 1] } : {}}>
        <Text className={classnames(styles.rankNum, isTop3 && styles.rankNumTop3)}>{rank.rank}</Text>
      </View>
      <View className={styles.info}>
        <Text className={styles.storeName}>{rank.storeName}</Text>
        <Text className={styles.memberCount}>{rank.memberCount}人</Text>
      </View>
      <View className={styles.scores}>
        <View className={styles.scoreItem}>
          <Text className={styles.scoreValue}>{rank.checkinRate}%</Text>
          <Text className={styles.scoreLabel}>打卡率</Text>
        </View>
        <View className={styles.scoreItem}>
          <Text className={styles.scoreValue}>{rank.excellentCount}</Text>
          <Text className={styles.scoreLabel}>优秀数</Text>
        </View>
        <View className={styles.scoreItem}>
          <Text className={styles.scoreValue}>{rank.complianceRate}%</Text>
          <Text className={styles.scoreLabel}>合规率</Text>
        </View>
      </View>
      <View className={styles.totalScore}>
        <Text className={styles.totalNum}>{rank.totalScore}</Text>
        <Text className={styles.totalLabel}>综合</Text>
      </View>
    </View>
  );
};

interface PersonalRankCardProps {
  rank: PersonalRank;
  isTop3?: boolean;
}

export const PersonalRankCard: React.FC<PersonalRankCardProps> = ({ rank, isTop3 }) => {
  const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  return (
    <View className={classnames(styles.personalCard, isTop3 && styles.personalCardTop3)}>
      <View className={styles.rankBadge} style={isTop3 ? { backgroundColor: rankColors[rank.rank - 1] } : {}}>
        <Text className={classnames(styles.rankNum, isTop3 && styles.rankNumTop3)}>{rank.rank}</Text>
      </View>
      <Image className={styles.avatar} src={rank.consultantAvatar} mode="aspectFill" />
      <View className={styles.info}>
        <Text className={styles.consultantName}>{rank.consultantName}</Text>
        <Text className={styles.storeNameSmall}>{rank.storeName}</Text>
      </View>
      <View className={styles.stats}>
        <Text className={styles.streak}>{rank.checkinStreak}天连续</Text>
        <Text className={styles.excellent}>{rank.excellentCount}优秀</Text>
      </View>
    </View>
  );
};

export default StoreRankCard;
