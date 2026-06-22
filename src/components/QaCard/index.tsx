import React from 'react';
import { View, Text } from '@tarojs/components';
import { QaQuestion } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

interface QaCardProps {
  question: QaQuestion;
  onClick?: (question: QaQuestion) => void;
}

const QaCard: React.FC<QaCardProps> = ({ question, onClick }) => {
  return (
    <View className={styles.card} onClick={() => onClick?.(question)}>
      <View className={styles.header}>
        <View className={classnames(styles.statusTag, question.isResolved ? styles.resolved : styles.pending)}>
          <Text className={classnames(styles.statusText, question.isResolved ? styles.resolvedText : styles.pendingText)}>
            {question.isResolved ? '已解决' : '待回答'}
          </Text>
        </View>
        <View className={styles.tagWrap}>
          <Text className={styles.tag}>{question.tag}</Text>
        </View>
      </View>
      <Text className={styles.content}>{question.content}</Text>
      <View className={styles.footer}>
        <Text className={styles.anonymous}>{question.anonymousName}</Text>
        <Text className={styles.answerCount}>{question.answerCount}个回答</Text>
        <Text className={styles.time}>{question.createdAt}</Text>
      </View>
    </View>
  );
};

export default QaCard;
