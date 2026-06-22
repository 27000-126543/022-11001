import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import { ScriptAnswer, ANSWER_CATEGORIES } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

interface ScriptCardProps {
  answer: ScriptAnswer;
  expanded?: boolean;
  onToggle?: () => void;
  onLike?: () => void;
}

const ScriptCard: React.FC<ScriptCardProps> = ({ answer, expanded, onToggle, onLike }) => {
  return (
    <View className={styles.card}>
      <View className={styles.topRow}>
        <Image className={styles.avatar} src={answer.consultantAvatar} mode="aspectFill" />
        <View className={styles.userInfo}>
          <Text className={styles.name}>{answer.consultantName}</Text>
          <Text className={styles.time}>{answer.submittedAt}</Text>
        </View>
        {answer.isRecommended && (
          <View className={styles.recommendTag}>
            <Text className={styles.recommendText}>主管推荐</Text>
          </View>
        )}
        <View className={styles.typeTag}>
          <Text className={styles.typeText}>{answer.type === 'voice' ? '语音' : '文字'}</Text>
        </View>
      </View>

      {expanded && (
        <View className={styles.sections}>
          {answer.sections.map((section) => {
            const catInfo = ANSWER_CATEGORIES.find((c) => c.key === section.category);
            return (
              <View key={section.category} className={styles.section}>
                <View className={styles.sectionHeader}>
                  <View
                    className={styles.sectionDot}
                    style={{ backgroundColor: catInfo?.color || '#7C5CFC' }}
                  />
                  <Text className={styles.sectionLabel}>{section.label}</Text>
                </View>
                <Text className={styles.sectionContent}>{section.content}</Text>
              </View>
            );
          })}
        </View>
      )}

      {!expanded && (
        <View className={styles.preview}>
          <Text className={styles.previewText}>
            {answer.sections[0]?.content || ''}
          </Text>
        </View>
      )}

      <View className={styles.bottomRow}>
        <View className={styles.likeBtn} onClick={onLike}>
          <Text className={styles.likeIcon}>♡</Text>
          <Text className={styles.likeCount}>{answer.likeCount}</Text>
        </View>
        <View className={styles.expandBtn} onClick={onToggle}>
          <Text className={styles.expandText}>{expanded ? '收起' : '展开详情'}</Text>
        </View>
      </View>
    </View>
  );
};

export default ScriptCard;
