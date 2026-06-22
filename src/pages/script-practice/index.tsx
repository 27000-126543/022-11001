import React, { useState } from 'react';
import { View, Text, Input, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { ANSWER_CATEGORIES } from '@/types';
import styles from './index.module.scss';

const ScriptPracticePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text');

  const currentCategory = ANSWER_CATEGORIES[activeCategory];

  const handleInputChange = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentCategory.key]: value }));
  };

  const handleSubmit = () => {
    const filledCount = Object.keys(answers).length;
    if (filledCount < 6) {
      Taro.showToast({ title: '请完成所有维度', icon: 'none' });
      return;
    }
    Taro.showToast({ title: '提交成功', icon: 'success' });
  };

  const handleVoiceRecord = () => {
    Taro.showToast({ title: '语音录入功能开发中', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <ScrollView scrollY className={styles.scrollView}>
        <View className={styles.progress}>
          {ANSWER_CATEGORIES.map((cat, idx) => (
            <View
              key={cat.key}
              className={styles.progressDot}
              style={{
                backgroundColor: idx <= activeCategory ? cat.color : '#E5E6EB',
              }}
            />
          ))}
        </View>

        <View className={styles.categoryList}>
          {ANSWER_CATEGORIES.map((cat, idx) => (
            <View
              key={cat.key}
              className={idx === activeCategory ? styles.categoryActive : styles.categoryItem}
              style={idx === activeCategory ? { backgroundColor: cat.color } : {}}
              onClick={() => setActiveCategory(idx)}
            >
              <Text className={idx === activeCategory ? styles.categoryActiveText : styles.categoryText}>
                {cat.label}
              </Text>
            </View>
          ))}
        </View>

        <View className={styles.inputSection}>
          <View className={styles.sectionHeader}>
            <View className={styles.sectionDot} style={{ backgroundColor: currentCategory.color }} />
            <Text className={styles.sectionTitle}>{currentCategory.label}</Text>
          </View>

          <View className={styles.modeToggle}>
            <View
              className={inputMode === 'text' ? styles.modeActive : styles.modeBtn}
              onClick={() => setInputMode('text')}
            >
              <Text className={inputMode === 'text' ? styles.modeActiveText : styles.modeText}>文字输入</Text>
            </View>
            <View
              className={inputMode === 'voice' ? styles.modeActive : styles.modeBtn}
              onClick={() => setInputMode('voice')}
            >
              <Text className={inputMode === 'voice' ? styles.modeActiveText : styles.modeText}>语音录入</Text>
            </View>
          </View>

          {inputMode === 'text' ? (
            <View className={styles.inputWrap}>
              <Input
                className={styles.textInput}
                placeholder={`请输入${currentCategory.label}的话术...`}
                value={answers[currentCategory.key] || ''}
                onInput={(e) => handleInputChange(e.detail.value)}
              />
            </View>
          ) : (
            <View className={styles.voiceBtn} onClick={handleVoiceRecord}>
              <Text className={styles.voiceIcon}>🎙️</Text>
              <Text className={styles.voiceText}>点击开始录音</Text>
            </View>
          )}
        </View>

        <View className={styles.submitBtn} onClick={handleSubmit}>
          <Text className={styles.submitText}>提交回答</Text>
        </View>

        <View className={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default ScriptPracticePage;
