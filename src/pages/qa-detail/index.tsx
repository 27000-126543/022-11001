import React from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import { mockQaQuestions } from '@/data/qa';
import classnames from 'classnames';
import styles from './index.module.scss';

const QaDetailPage: React.FC = () => {
  const question = mockQaQuestions[0];

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.questionCard}>
          <View className={styles.tagRow}>
            <View className={classnames(styles.statusTag, question.isResolved ? styles.resolved : styles.pending)}>
              <Text className={question.isResolved ? styles.resolvedText : styles.pendingText}>
                {question.isResolved ? '已解决' : '待回答'}
              </Text>
            </View>
            <View className={styles.categoryTag}>
              <Text className={styles.categoryText}>{question.tag}</Text>
            </View>
          </View>
          <Text className={styles.questionContent}>{question.content}</Text>
          <View className={styles.questionMeta}>
            <Text className={styles.anonymous}>{question.anonymousName}</Text>
            <Text className={styles.time}>{question.createdAt}</Text>
          </View>
        </View>

        <View className={styles.answersSection}>
          <Text className={styles.sectionTitle}>回答 ({question.answers.length})</Text>
          {question.answers.map((answer) => (
            <View key={answer.id} className={classnames(styles.answerCard, answer.isRecommended && styles.recommended)}>
              {answer.isRecommended && (
                <View className={styles.recommendBanner}>
                  <Text className={styles.recommendText}>主管推荐</Text>
                </View>
              )}
              <View className={styles.answerHeader}>
                <Text className={styles.answerName}>{answer.consultantName}</Text>
                <Text className={styles.answerTime}>{answer.createdAt}</Text>
              </View>
              <Text className={styles.answerContent}>{answer.content}</Text>
              <View className={styles.answerFooter}>
                <View className={styles.likeBtn}>
                  <Text className={styles.likeIcon}>♡</Text>
                  <Text className={styles.likeCount}>{answer.likeCount}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default QaDetailPage;
