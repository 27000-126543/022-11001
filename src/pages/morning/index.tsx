import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import ThemeCard from '@/components/ThemeCard';
import CheckinCard from '@/components/CheckinCard';
import { todayTheme, mockThemes } from '@/data/theme';
import { mockScriptAnswers, mockSupervisorComments } from '@/data/script';
import { Theme } from '@/types';
import styles from './index.module.scss';

const MorningPage: React.FC = () => {
  const [todayChecked, setTodayChecked] = useState(false);
  const [streak] = useState(15);
  const [totalCount] = useState(42);

  const recentThemes = mockThemes.slice(0, 3);

  const handleThemeClick = (theme: Theme) => {
    Taro.navigateTo({ url: `/pages/theme-detail/index?id=${theme.id}` });
  };

  const handleCheckin = () => {
    setTodayChecked(true);
    Taro.showToast({ title: '打卡成功', icon: 'success' });
  };

  const handleGoScript = () => {
    Taro.switchTab({ url: '/pages/script/index' });
  };

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.header}>
          <Text className={styles.greeting}>早安，咨询师</Text>
          <Text className={styles.date}>2026年6月22日 周一</Text>
        </View>

        <View className={styles.section}>
          <Text className={styles.sectionTitle}>今日主题</Text>
          <ThemeCard theme={todayTheme} onClick={handleThemeClick} />
        </View>

        <View className={styles.section}>
          <Text className={styles.sectionTitle}>打卡状态</Text>
          <CheckinCard
            streak={streak}
            todayChecked={todayChecked}
            totalCount={totalCount}
            onCheckin={handleCheckin}
          />
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>主管推荐</Text>
            <View className={styles.moreBtn} onClick={handleGoScript}>
              <Text className={styles.moreText}>查看全部</Text>
            </View>
          </View>
          {mockSupervisorComments.map((comment) => (
            <View key={comment.id} className={styles.commentCard}>
              <View className={styles.commentHeader}>
                <View className={styles.supervisorTag}>
                  <Text className={styles.supervisorText}>{comment.supervisorName}</Text>
                </View>
                <Text className={styles.commentTime}>{comment.createdAt}</Text>
              </View>
              <Text className={styles.commentTheme}>关于「{comment.themeTitle}」</Text>
              <Text className={styles.commentContent}>{comment.content}</Text>
            </View>
          ))}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>近期主题</Text>
          </View>
          {recentThemes.map((theme) => (
            <View key={theme.id} className={styles.themeItem} onClick={() => handleThemeClick(theme)}>
              <View className={styles.themeItemLeft}>
                <View className={styles.themeTag}>
                  <Text className={styles.themeTagText}>{theme.category}</Text>
                </View>
                <Text className={styles.themeTitle}>{theme.title}</Text>
              </View>
              <View className={styles.themeItemRight}>
                <Text className={styles.themeCheckin}>{theme.checkinCount}人打卡</Text>
              </View>
            </View>
          ))}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default MorningPage;
