<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import GlobalHeader from './components/GlobalHeader.vue';
import CollectionAccordion from './components/CollectionAccordion.vue';
import SkeletonLoader from './components/SkeletonLoader.vue';

// 响应式状态定义
const videos = ref([]);
const surveyData = ref({ surveys: [] });
const updateTime = ref(''); // <--- 新增：用于存储更新时间
const isLoading = ref(true);
const error = ref(null);

// 性能核心：使用Set实现O(1)查询
const learnedBvidSet = ref(new Set());

// --- 数据处理与生命周期钩子 ---

const parseDuration = (durationStr) => {
  const parts = durationStr.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
};

onMounted(async () => {
  try {
    const [videosRes, surveyRes] = await Promise.all([
      fetch('/videos.json'),
      fetch('/survey.json')
    ]);

    if (!videosRes.ok || !surveyRes.ok) {
      throw new Error('Network response was not ok.');
    }

    const videosJson = await videosRes.json();
    const surveyJson = await surveyRes.json();

    // 1. 处理视频数据
    videos.value = videosJson.videos.map(video => ({
      ...video,
      duration_seconds: parseDuration(video.duration)
    }));
    
    // 2. 处理导览和排序数据
    surveyData.value = surveyJson;

    // 3. 提取更新时间
    updateTime.value = videosJson.update_time; // <--- 新增：从JSON赋值

    // 4. 从localStorage加载学习进度
    const storedLearnedList = localStorage.getItem('koala_learned_bvid_list');
    if (storedLearnedList) {
      const bvidArray = JSON.parse(storedLearnedList);
      learnedBvidSet.value = new Set(bvidArray);
    }
  } catch (err) {
    console.error("Failed to fetch data:", err);
    error.value = "数据加载失败，请检查网络连接并刷新重试。";
  } finally {
    isLoading.value = false;
  }
});

// --- 计算属性 (Computed Properties) ---

// 1. 将视频按合集分组 (Requirement 3.0)
const groupedVideos = computed(() => {
  const groups = {};
  videos.value.forEach(video => {
    const collections = video.collections && video.collections.length > 0 ? video.collections : ['未分类'];
    collections.forEach(collectionName => {
      const cleanName = collectionName.replace(/[\n·\s]+$/, '').trim();
      if (!groups[cleanName]) {
        groups[cleanName] = [];
      }
      groups[cleanName].push(video);
    });
  });
  return groups;
});
// 2. 计算全局总进度
const globalProgress = computed(() => {
  if (videos.value.length === 0) {
    return { watchedCount: 0, totalCount: 0, watchedDuration: 0, totalDuration: 0 };
  }
  let watchedDuration = 0;
  const totalDuration = videos.value.reduce((sum, v) => sum + v.duration_seconds, 0);
  learnedBvidSet.value.forEach(bvid => {
    const video = videos.value.find(v => v.bvid === bvid);
    if (video) {
      watchedDuration += video.duration_seconds;
    }
  });
  return {
    watchedCount: learnedBvidSet.value.size,
    totalCount: videos.value.length,
    watchedDuration,
    totalDuration,
  };
});
// 3. 根据 survey.json 中的顺序，生成排序后的合集名称数组
const orderedCollectionNames = computed(() => {
  if (!surveyData.value.collection_order || videos.value.length === 0) {
    return [];
  }
  const order = surveyData.value.collection_order;
  const allCollectionNames = Object.keys(groupedVideos.value);
  return allCollectionNames.sort((a, b) => {
    const indexA = order.indexOf(a);
    const indexB = order.indexOf(b);
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    if (indexA !== -1) {
      return -1;
    }
    if (indexB !== -1) {
      return 1;
    }
    return a.localeCompare(b);
  });
});


// --- 事件处理器与状态持久化 ---

const handleToggleWatched = (bvid) => {
  const set = learnedBvidSet.value;
  if (set.has(bvid)) {
    set.delete(bvid);
  } else {
    set.add(bvid);
  }
  learnedBvidSet.value = new Set(set);
};

watch(learnedBvidSet, (newSet) => {
  const bvidArray = Array.from(newSet);
  localStorage.setItem('koala_learned_bvid_list', JSON.stringify(bvidArray));
}, { deep: true });
</script>

<template>
  <div class="app-container">
    <!-- 6.1 加载状态 -->
    <SkeletonLoader v-if="isLoading" />
    
    <!-- 6.2 错误状态 -->
    <div v-else-if="error" class="error-message-box">
      <p>{{ error }}</p>
    </div>

    <!-- 主内容 -->
    <main v-else>
      <GlobalHeader :progress="globalProgress" 
      :update-time="updateTime" 
      />
      <CollectionAccordion
        :ordered-collection-names="orderedCollectionNames" 
        :grouped-videos="groupedVideos"
        :survey-data="surveyData.surveys"
        :learned-bvid-set="learnedBvidSet"
        @toggle-watched="handleToggleWatched"
      />
    </main>
  </div>
</template>

<style scoped>
/* Scoped styles for App.vue */
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

.error-message-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
  background-color: #fff3f3;
  border: 1px solid #f2b6b6;
  color: #d9534f;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  font-size: 1.2rem;
}
</style>