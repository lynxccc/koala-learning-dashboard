<script setup>
import { computed } from 'vue';
import VideoCard from './VideoCard.vue';

const props = defineProps({
  videos: Array,
  surveyEntries: Array,
  learnedBvidSet: Set,
});

const emit = defineEmits(['toggle-watched']);

const handleToggleWatched = (bvid) => {
  emit('toggle-watched', bvid);
};

// 计算属性，筛选出已看过的视频 (Requirement 4.1)
const watchedVideos = computed(() => {
  return props.videos.filter(v => props.learnedBvidSet.has(v.bvid));
});

</script>

<template>
  <div class="collection-body">
    <!-- 左栏：课程导览 -->
    <div class="column survey-column">
      <div v-for="(entry, index) in surveyEntries" :key="index" class="survey-entry">
        <h3>{{ entry.title }}</h3>
        <!-- Requirement 5.4: Lazy Loading -->
        <img :src="entry.image_url" alt="Survey Image" loading="lazy" />
        <!-- Requirement 2.2: Render HTML -->
        <div v-html="entry.description" class="description"></div>
      </div>
    </div>
    
    <!-- 中栏：所有视频 -->
    <div class="column video-grid all-videos">
      <h4>所有视频 ({{ videos.length }})</h4>
       <!-- Requirement 6.3: Empty State -->
      <div v-if="videos.length === 0" class="empty-state">该合集暂无视频</div>
      <VideoCard
        v-for="video in videos"
        :key="video.bvid"
        :video="video"
        :is-watched="learnedBvidSet.has(video.bvid)"
        @toggle-watched="handleToggleWatched"
      />
    </div>

    <!-- 右栏：已看视频 -->
    <div class="column video-grid watched-videos">
      <h4>已看视频 ({{ watchedVideos.length }})</h4>
      <!-- Requirement 6.3: Empty State -->
      <div v-if="watchedVideos.length === 0" class="empty-state">
        完成的视频会出现在这里哦！
      </div>
      <VideoCard
        v-for="video in watchedVideos"
        :key="video.bvid"
        :video="video"
        :is-watched="true"
        @toggle-watched="handleToggleWatched"
      />
    </div>
  </div>
</template>

<style scoped>
.collection-body {
  display: grid;
  grid-template-columns: 1.5fr 2.5fr 1fr;
  gap: 1.5rem;
  padding: 1.5rem;
  background-color: transparent; /* 透明背景 */
}
.column h4 {
  margin-top: 0;
  border-bottom: 2px solid #fbeedb;
  padding-bottom: 0.5rem;
  font-weight: 600;
  color: #5b4d2a;
}
.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 1rem;
  align-content: start;
}
.survey-entry img {
  max-width: 100%;
  border-radius: 8px;
  margin: 0.5rem 0;
  border: 1px solid #fbeedb;
}
.survey-entry .description {
  font-size: 0.9rem;
  color: #8c7b5a;
  line-height: 1.6;
}
.empty-state {
  color: #a18f6d;
  padding: 2rem;
  text-align: center;
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 8px;
}
/* Responsive adjustments */
@media (max-width: 992px) {
  .collection-body {
    grid-template-columns: 1fr 1fr;
  }
  .survey-column {
      grid-column: 1 / -1;
    }
}
@media (max-width: 768px) {
  .collection-body {
    grid-template-columns: 1fr;
  }
}
</style>