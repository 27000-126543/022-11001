import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import ScriptCard from '@/components/ScriptCard';
import AnswerBreakdown from '@/components/AnswerBreakdown';
import { mockScriptAnswers } from '@/data/script';
import { todayTheme } from '@/data/theme';
import styles from './index.module.scss';

const ScriptPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('开场共情');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const themeAnswers = mockScriptAnswers.filter((a) => a.themeId === todayTheme.id);

  const handleToggle = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handlePractice = () => {
    Taro.navigateTo({ url: '/pages/script-practice/index' });
  };

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.themeBanner}>
          <View className={styles.themeTag}>
            <Text className={styles.themeTagText}>今日主题</Text>
          </View>
          <Text className={styles.themeTitle}>{todayTheme.title}</Text>
          <Text className={styles.themeSubtitle}>{todayTheme.subtitle}</Text>
          <View className={styles.practiceBtn} onClick={handlePractice}>
            <Text className={styles.practiceBtnText}>去练习</Text>
          </View>
        </View>

        <View className={styles.filterSection}>
          <AnswerBreakdown selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
        </View>

        <View className={styles.answerSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>同行回答 ({themeAnswers.length})</Text>
          </View>
          {themeAnswers.map((answer) => (
            <ScriptCard
              key={answer.id}
              answer={{
                ...answer,
                likeCount: likedIds.has(answer.id) ? answer.likeCount + 1 : answer.likeCount,
              }}
              expanded={expandedIds.has(answer.id)}
              onToggle={() => handleToggle(answer.id)}
              onLike={() => handleLike(answer.id)}
            />
          ))}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default ScriptPage;
