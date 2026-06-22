import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { ANSWER_CATEGORIES } from '@/types';
import classnames from 'classnames';
import styles from './index.module.scss';

interface AnswerBreakdownProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const AnswerBreakdown: React.FC<AnswerBreakdownProps> = ({ selectedCategory, onSelect }) => {
  return (
    <View className={styles.wrap}>
      <ScrollView scrollX className={styles.scroll}>
        {ANSWER_CATEGORIES.map((cat) => (
          <View
            key={cat.key}
            className={classnames(styles.chip, selectedCategory === cat.key && styles.chipActive)}
            style={selectedCategory === cat.key ? { backgroundColor: cat.color } : {}}
            onClick={() => onSelect(cat.key)}
          >
            <Text
              className={classnames(styles.chipText, selectedCategory === cat.key && styles.chipTextActive)}
            >
              {cat.label}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default AnswerBreakdown;
