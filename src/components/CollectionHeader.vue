<script setup>
// 完全复用 GlobalHeader 的逻辑
import { computed } from 'vue';

const props = defineProps({
  collectionName: String,
  progress: Object,
  isExpanded: Boolean,
});
defineEmits(['toggle']);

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
</script>

<template>
  <div class="collection-header" @click="$emit('toggle')">
    <h2>{{ collectionName }}</h2>
    <div class="progress-details">
      <div class="stat-item">
        <span>数量: {{ progress.watchedCount }}/{{ progress.totalCount }}</span>
        <progress :value="progress.watchedCount" :max="progress.totalCount"></progress>
      </div>
      <div class="stat-item">
        <span>时长: {{ watchedDurationFormatted }}/{{ totalDurationFormatted }}h</span>
        <progress :value="progress.watchedDuration" :max="progress.totalDuration"></progress>
      </div>
    </div>
    <button class="toggle-button">{{ isExpanded ? '收起' : '展开' }}</button>
  </div>
</template>

<style scoped>
.collection-header {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: #f9f9f9;
  cursor: pointer;
  border-bottom: 1px solid #e0e0e0;
}
h2 {
  margin: 0;
  font-size: 1.25rem;
  flex-grow: 1;
}
.progress-details {
  display: flex;
  gap: 1.5rem;
  font-size: 0.9rem;
  color: #555;
}
.stat-item {
 display: flex;
 align-items: center;
 gap: 0.5rem;
}
.toggle-button {
  margin-left: 2rem;
  border: none;
  background: none;
  font-size: 1rem;
  cursor: pointer;
  color: #555; /* <-- 添加这一行 */
}
</style>