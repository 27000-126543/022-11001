import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { mockThemes } from '@/data/theme';
import styles from './index.module.scss';

const ThemeDetailPage: React.FC = () => {
  const theme = mockThemes[0];

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.themeCard}>
          <View className={styles.tag}>
            <Text className={styles.tagText}>{theme.category}</Text>
          </View>
          <Text className={styles.title}>{theme.title}</Text>
          <Text className={styles.subtitle}>{theme.subtitle}</Text>
        </View>

        <View className={styles.contentSection}>
          <Text className={styles.sectionTitle}>标准话术卡</Text>
          <View className={styles.contentCard}>
            <Text className={styles.contentText}>{theme.content}</Text>
          </View>
        </View>

        <View className={styles.contentSection}>
          <Text className={styles.sectionTitle}>核心要点</Text>
          {theme.keyPoints.map((point, idx) => (
            <View key={idx} className={styles.pointItem}>
              <View className={styles.pointDot} />
              <Text className={styles.pointText}>{point}</Text>
            </View>
          ))}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default ThemeDetailPage;
