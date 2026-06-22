import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import { ActivityGuide } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

interface GuideCardProps {
  guide: ActivityGuide;
}

const GuideCard: React.FC<GuideCardProps> = ({ guide }) => {
  const [expanded, setExpanded] = useState(false);

  const tagColorMap: Record<string, string> = {
    '热门': styles.tagHot,
    '限时': styles.tagLimit,
    '新客': styles.tagNew,
    '手术': styles.tagSurgery,
    '学生': styles.tagStudent,
  };

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <View className={classnames(styles.tag, tagColorMap[guide.tag])}>
          <Text className={styles.tagText}>{guide.tag}</Text>
        </View>
        <Text className={styles.validPeriod}>{guide.validPeriod}</Text>
      </View>
      <Text className={styles.title}>{guide.title}</Text>

      {expanded && (
        <View className={styles.detail}>
          <View className={styles.section}>
            <Text className={styles.sectionTitle}>套餐内容</Text>
            <Text className={styles.sectionContent}>{guide.packageInfo}</Text>
          </View>
          <View className={styles.section}>
            <Text className={styles.sectionTitle}>赠品规则</Text>
            <Text className={styles.sectionContent}>{guide.giftRules}</Text>
          </View>
          <View className={styles.section}>
            <Text className={styles.sectionTitle}>不可叠加</Text>
            {guide.nonStackable.map((item, idx) => (
              <Text key={idx} className={styles.listItem}>· {item}</Text>
            ))}
          </View>
          <View className={styles.section}>
            <Text className={styles.sectionTitle}>退改限制</Text>
            <Text className={styles.sectionContent}>{guide.refundPolicy}</Text>
          </View>
        </View>
      )}

      <View className={styles.footer}>
        <Text className={styles.updateTime}>更新于 {guide.updatedAt}</Text>
        <View className={styles.expandBtn} onClick={() => setExpanded(!expanded)}>
          <Text className={styles.expandText}>{expanded ? '收起' : '查看详情'}</Text>
        </View>
      </View>
    </View>
  );
};

export default GuideCard;
