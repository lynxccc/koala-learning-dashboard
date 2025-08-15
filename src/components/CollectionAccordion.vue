<script setup>
import CollectionItem from './CollectionItem.vue';

// 接收从 App.vue 传来的 props
// 新增了 orderedCollectionNames
const props = defineProps({
  orderedCollectionNames: Array, // 合集的有序名称列表
  groupedVideos: Object,         // 所有视频的分组数据
  surveyData: Array,             // 所有的导览数据
  learnedBvidSet: Set,           // 已学习视频的 Set 对象
});

// 定义组件可以发出的事件
const emit = defineEmits(['toggle-watched']);

// 当子组件触发事件时，继续向上传递给 App.vue
const handleToggleWatched = (bvid) => {
  emit('toggle-watched', bvid);
};

// 将数组形式的 surveyData 转换为 Map 对象，方便通过合集名称快速查找
// new Map([['key1', 'value1'], ['key2', 'value2']])
// 这能提高查找效率，从 O(n) 变为 O(1)
const surveyMap = new Map(props.surveyData.map(s => [s.collection_name, s.entries]));

</script>

<template>
  <div class="collection-accordion">
    <!-- 
      关键改动：
      v-for 不再直接遍历 groupedVideos 对象（顺序不确定），
      而是遍历我们从 App.vue 传来的、已经排好序的 orderedCollectionNames 数组。
      对于数组中的每一个 collectionName，我们再到 groupedVideos 对象中找到对应的视频数据。
    -->
    <CollectionItem
      v-for="collectionName in orderedCollectionNames"
      :key="collectionName"
      :collection-name="collectionName"
      :videos="groupedVideos[collectionName] || []"
      :survey-entries="surveyMap.get(collectionName) || []"
      :learned-bvid-set="learnedBvidSet"
      @toggle-watched="handleToggleWatched"
    />
  </div>
</template>

<style scoped>
.collection-accordion {
  display: flex;
  flex-direction: column;
  gap: 1rem; /* 合集与合集之间的垂直间距 */
}
</style>