<script setup>
const props = defineProps({
  video: Object,
  isWatched: Boolean,
});

const emit = defineEmits(['toggle-watched']);

const handleCheckboxChange = (event) => {
  emit('toggle-watched', props.video.bvid);
};
</script>

<template>
  <!-- 点击卡片区域（除了标题链接）也能触发勾选 -->
  <div class="video-card" :class="{ watched: isWatched }" @click.self="handleCheckboxChange">
    <div class="thumbnail-container">
      <!-- 5.4 图片懒加载 -->
      <img :src="`/CoverImages/${video.bvid}.webp`" :alt="video.title" class="thumbnail" loading="lazy" />
      <div class="duration-badge">{{ video.duration }}</div>
      <input
        type="checkbox"
        :checked="isWatched"
        class="watched-checkbox"
        @change="handleCheckboxChange"
      />
    </div>
    <div class="info">
      <!-- 标题允许换行，并做多行溢出截断 -->
      <a :href="video.url" target="_blank" rel="noopener noreferrer" class="title" :title="video.title">
        {{ video.title }}
      </a>
      <div class="meta">
        <span>{{ video.publish_date }}</span>
        <span>{{ video.play_count.toLocaleString() }}播放</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.video-card {
  display: flex;
  flex-direction: column; /* 垂直布局 */
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e5e5;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
}

.video-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.video-card.watched {
  /* 已看状态的视觉反馈 */
  border-color: #4CAF50;
  background-color: #f1f8e9;
}

.thumbnail-container {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 aspect ratio */
}

.thumbnail {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.duration-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.75rem;
}

/* 复选框移到右上角，更像B站的“稍后观看” */
.watched-checkbox {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  cursor: pointer;
  /* 增大点击区域 */
  -webkit-appearance: none;
  appearance: none;
  background-color: rgba(0,0,0,0.5);
  border-radius: 50%;
  transition: all 0.2s;
}
.watched-checkbox:hover {
    background-color: rgba(0,0,0,0.8);
}
.watched-checkbox:checked {
  background-color: #4CAF50;
}
.watched-checkbox::after {
  content: '✔';
  display: block;
  color: white;
  text-align: center;
  line-height: 24px;
  font-size: 14px;
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.2s;
}
.watched-checkbox:checked::after {
  opacity: 1;
  transform: scale(1);
}

.info {
  /* 修改了这里的padding，减少了上下间距 */
  padding: 0.3rem 0.5rem; /* 上下0.5rem, 左右0.75rem */
}

.title {
  font-weight: 500;
  color: #333;
  text-decoration: none;
  font-size: 0.6rem;
  line-height: 1.2;
  
  /* 关键：多行文本溢出截断 (此处的-webkit-line-clamp警告可以忽略) */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2; /* 显示两行 */
  overflow: hidden;
  text-overflow: ellipsis;
  height: 2.4em; /* 1.2 * 2 */
}

.title:hover {
  color: #007bff;
}

.meta {
  font-size: 0.4rem;
  color: #777;
  margin-top: 0.25rem; /* <-- 这里被修改了，减小了标题和meta信息的间距 */
  display: flex;
  justify-content: space-between;
}
</style>