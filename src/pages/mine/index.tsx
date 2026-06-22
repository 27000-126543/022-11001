import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import styles from './index.module.scss';

const MinePage: React.FC = () => {
  const userInfo = {
    name: '林小美',
    store: '朝阳旗舰店',
    avatar: 'https://picsum.photos/id/64/200/200',
    role: '高级咨询师',
    checkinStreak: 15,
    totalCheckins: 42,
    excellentCount: 12,
    complianceRate: 98,
  };

  const menuItems = [
    { label: '我的打卡', value: '42次', action: '' },
    { label: '优秀回答', value: '12篇', action: '' },
    { label: '合规率', value: '98%', action: '' },
    { label: '学习时长', value: '26h', action: '' },
  ];

  const achievements = [
    { name: '连续打卡7天', unlocked: true },
    { name: '优秀回答5篇', unlocked: true },
    { name: '合规率100%', unlocked: false },
    { name: '连续打卡30天', unlocked: false },
  ];

  return (
    <View className={styles.container}>
      <View className={styles.profileHeader}>
        <Image className={styles.avatar} src={userInfo.avatar} mode="aspectFill" />
        <View className={styles.userInfo}>
          <Text className={styles.userName}>{userInfo.name}</Text>
          <View className={styles.roleTag}>
            <Text className={styles.roleText}>{userInfo.role}</Text>
          </View>
          <Text className={styles.storeName}>{userInfo.store}</Text>
        </View>
      </View>

      <View className={styles.streakBanner}>
        <View className={styles.streakLeft}>
          <Text className={styles.streakNum}>{userInfo.checkinStreak}</Text>
          <Text className={styles.streakLabel}>天连续打卡</Text>
        </View>
        <View className={styles.streakRight}>
          <View className={styles.streakProgress}>
            <View className={styles.streakBar} style={{ width: '50%' }} />
          </View>
          <Text className={styles.streakHint}>距30天成就还差15天</Text>
        </View>
      </View>

      <View className={styles.statsGrid}>
        {menuItems.map((item) => (
          <View key={item.label} className={styles.statItem}>
            <Text className={styles.statValue}>{item.value}</Text>
            <Text className={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>成就徽章</Text>
        <View className={styles.achievementGrid}>
          {achievements.map((ach) => (
            <View key={ach.name} className={styles.achievementItem}>
              <View className={ach.unlocked ? styles.badgeUnlocked : styles.badgeLocked}>
                <Text className={styles.badgeIcon}>{ach.unlocked ? '🏆' : '🔒'}</Text>
              </View>
              <Text className={ach.unlocked ? styles.achName : styles.achNameLocked}>{ach.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>快捷入口</Text>
        <View className={styles.menuList}>
          {[
            { label: '打卡日历', icon: '📅' },
            { label: '我的回答', icon: '💬' },
            { label: '学习记录', icon: '📖' },
            { label: '意见反馈', icon: '✏️' },
          ].map((item) => (
            <View key={item.label} className={styles.menuItem}>
              <Text className={styles.menuIcon}>{item.icon}</Text>
              <Text className={styles.menuLabel}>{item.label}</Text>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default MinePage;
