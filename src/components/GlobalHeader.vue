<script setup>
import { computed } from 'vue';

const props = defineProps({
  progress: {
    type: Object,
    required: true,
  },
  updateTime: { // <--- 新增：接收更新时间
    type: String,
    default: '',
  }
});

const formatDuration = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return `${(hours + minutes / 60).toFixed(1)}`;
};

const watchedPercentage = computed(() => {
  return props.progress.totalCount > 0
    ? (props.progress.watchedCount / props.progress.totalCount * 100).toFixed(1)
    : 0;
});

const durationPercentage = computed(() => {
  return props.progress.totalDuration > 0
    ? (props.progress.watchedDuration / props.progress.totalDuration * 100).toFixed(1)
    : 0;
});

const watchedDurationFormatted = computed(() => formatDuration(props.progress.watchedDuration));
const totalDurationFormatted = computed(() => formatDuration(props.progress.totalDuration));

// <--- 新增：格式化更新时间
const formattedUpdateTime = computed(() => {
  if (!props.updateTime) return '';
  // 将 "2025-08-10T16:40:13.073922" 格式化为 "2025-08-10 16:40"
  return `视频数据更新于: ${props.updateTime.replace('T', ' ').substring(0, 16)}`;
});
</script>

<template>
  <header class="global-header">
    <h1>Koala喵星考拉视频学习进度看板</h1>
    <div class="progress-stats">
      <div class="stat-item">
        <span>已完成视频数量：{{ watchedPercentage }}% ({{ progress.watchedCount }}/{{ progress.totalCount }})</span>
        <progress :value="progress.watchedCount" :max="progress.totalCount"></progress>
      </div>
      <div class="stat-item">
        <span>已完成视频时长：{{ durationPercentage }}% ({{ watchedDurationFormatted }}/{{ totalDurationFormatted }}h)</span>
        <progress :value="progress.watchedDuration" :max="progress.totalDuration"></progress>
      </div>
    </div>
    <!-- 新增的页脚元素 -->
    <div class="header-footer">
      <span>{{ formattedUpdateTime }}</span>
    </div>
  </header>
</template>

<style scoped>
.global-header {
  background-color: #23517f; /* 深灰色 */
  color: white;
  padding: 1.5rem 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
h1 {
  margin: 0 0 1rem 0;
  font-weight: 600;
  font-size: 1.75rem;
}
.progress-stats {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.stat-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.95rem;
  color: #ced4da;
}
progress {
  width: 200px;
}
/* 新增的页脚样式 */
.header-footer {
  margin-top: 0.25rem 0.25rem;
  padding-top: 0.25rem 0.25rem;
  border-top: 1px solid #495057; /* 分隔线 */
  text-align: right;
  font-size: 0.8rem;
  color: #adb5bd;
  opacity: 0.9;
}
</style>