<script setup>
import { ref, computed } from 'vue';
import CollectionHeader from './CollectionHeader.vue';
import CollectionBody from './CollectionBody.vue';

const props = defineProps({
  collectionName: String,
  videos: Array,
  surveyEntries: Array,
  learnedBvidSet: Set,
});

const emit = defineEmits(['toggle-watched']);

// 内部状态：管理展开/折叠
const isExpanded = ref(true); // 默认展开

const collectionProgress = computed(() => {
  if (!props.videos || props.videos.length === 0) {
    return { watchedCount: 0, totalCount: 0, watchedDuration: 0, totalDuration: 0 };
  }
  
  const watchedVideos = props.videos.filter(v => props.learnedBvidSet.has(v.bvid));
  const watchedDuration = watchedVideos.reduce((sum, v) => sum + v.duration_seconds, 0);
  const totalDuration = props.videos.reduce((sum, v) => sum + v.duration_seconds, 0);

  return {
    watchedCount: watchedVideos.length,
    totalCount: props.videos.length,
    watchedDuration,
    totalDuration,
  };
});

const handleToggleWatched = (bvid) => {
  emit('toggle-watched', bvid);
};
</script>

<template>
  <section class="collection-item">
    <CollectionHeader 
      :collection-name="collectionName" 
      :progress="collectionProgress"
      :is-expanded="isExpanded"
      @toggle="isExpanded = !isExpanded"
    />
    <CollectionBody
      v-show="isExpanded"
      :videos="videos"
      :survey-entries="surveyEntries"
      :learned-bvid-set="learnedBvidSet"
      @toggle-watched="handleToggleWatched"
    />
  </section>
</template>

<style scoped>
.collection-item {
  background-color: #fffbeb; /* 设计图中的淡黄色/奶油色 */
  border: 1px solid #ffca7b;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.05);
}

.collection-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
}
</style>