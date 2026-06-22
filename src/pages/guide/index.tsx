import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import GuideCard from '@/components/GuideCard';
import QaCard from '@/components/QaCard';
import { mockActivityGuides } from '@/data/guide';
import { mockQaQuestions } from '@/data/qa';
import { QaQuestion } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

const GuidePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guide' | 'qa'>('guide');

  const handleQaClick = (question: QaQuestion) => {
    Taro.navigateTo({ url: `/pages/qa-detail/index?id=${question.id}` });
  };

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.header}>
          <Text className={styles.pageTitle}>知识中心</Text>
        </View>

        <View className={styles.tabBar}>
          <View
            className={classnames(styles.tab, activeTab === 'guide' && styles.tabActive)}
            onClick={() => setActiveTab('guide')}
          >
            <Text className={classnames(styles.tabText, activeTab === 'guide' && styles.tabTextActive)}>活动口径</Text>
          </View>
          <View
            className={classnames(styles.tab, activeTab === 'qa' && styles.tabActive)}
            onClick={() => setActiveTab('qa')}
          >
            <Text className={classnames(styles.tabText, activeTab === 'qa' && styles.tabTextActive)}>顾客问答</Text>
          </View>
        </View>

        <View className={styles.content}>
          {activeTab === 'guide' ? (
            <View className={styles.guideSection}>
              <View className={styles.tipBanner}>
                <Text className={styles.tipIcon}>💡</Text>
                <Text className={styles.tipText}>统一口径，避免说法不一致</Text>
              </View>
              {mockActivityGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </View>
          ) : (
            <View className={styles.qaSection}>
              <View className={styles.tipBanner}>
                <Text className={styles.tipIcon}>🤝</Text>
                <Text className={styles.tipText}>匿名提问，同行互助</Text>
              </View>
              {mockQaQuestions.map((question) => (
                <QaCard key={question.id} question={question} onClick={handleQaClick} />
              ))}
            </View>
          )}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default GuidePage;
