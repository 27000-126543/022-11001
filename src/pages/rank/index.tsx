import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { StoreRankCard, PersonalRankCard } from '@/components/RankCard';
import { mockStoreRanks, mockPersonalRanks } from '@/data/rank';
import classnames from 'classnames';
import styles from './index.module.scss';

const RankPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'store' | 'personal'>('store');

  const top3Stores = mockStoreRanks.slice(0, 3);

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.topSection}>
          <Text className={styles.pageTitle}>门店PK</Text>
          <Text className={styles.pageDesc}>坚持打卡·优秀回答·合规表达</Text>
        </View>

        <View className={styles.podium}>
          {top3Stores[1] && (
            <View className={classnames(styles.podiumItem, styles.podiumSecond)}>
              <View className={styles.podiumBadge2}>
                <Text className={styles.podiumBadgeText}>2</Text>
              </View>
              <Text className={styles.podiumName}>{top3Stores[1].storeName}</Text>
              <Text className={styles.podiumScore}>{top3Stores[1].totalScore}分</Text>
            </View>
          )}
          {top3Stores[0] && (
            <View className={classnames(styles.podiumItem, styles.podiumFirst)}>
              <View className={styles.podiumBadge1}>
                <Text className={styles.podiumBadgeText}>1</Text>
              </View>
              <View className={styles.crown}>
                <Text className={styles.crownIcon}>👑</Text>
              </View>
              <Text className={styles.podiumName}>{top3Stores[0].storeName}</Text>
              <Text className={styles.podiumScore}>{top3Stores[0].totalScore}分</Text>
            </View>
          )}
          {top3Stores[2] && (
            <View className={classnames(styles.podiumItem, styles.podiumThird)}>
              <View className={styles.podiumBadge3}>
                <Text className={styles.podiumBadgeText}>3</Text>
              </View>
              <Text className={styles.podiumName}>{top3Stores[2].storeName}</Text>
              <Text className={styles.podiumScore}>{top3Stores[2].totalScore}分</Text>
            </View>
          )}
        </View>

        <View className={styles.tabBar}>
          <View
            className={classnames(styles.tab, activeTab === 'store' && styles.tabActive)}
            onClick={() => setActiveTab('store')}
          >
            <Text className={classnames(styles.tabText, activeTab === 'store' && styles.tabTextActive)}>门店排名</Text>
          </View>
          <View
            className={classnames(styles.tab, activeTab === 'personal' && styles.tabActive)}
            onClick={() => setActiveTab('personal')}
          >
            <Text className={classnames(styles.tabText, activeTab === 'personal' && styles.tabTextActive)}>个人排名</Text>
          </View>
        </View>

        <View className={styles.rankList}>
          {activeTab === 'store' ? (
            mockStoreRanks.map((rank) => (
              <StoreRankCard key={rank.storeId} rank={rank} isTop3={rank.rank <= 3} />
            ))
          ) : (
            mockPersonalRanks.map((rank) => (
              <PersonalRankCard key={rank.consultantId} rank={rank} isTop3={rank.rank <= 3} />
            ))
          )}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default RankPage;
