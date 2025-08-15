<template>
  <div class="skeleton-wrapper">
    <!-- Skeleton for GlobalHeader -->
    <div class="skeleton skeleton-header"></div>
    <!-- Skeleton for a few CollectionItems -->
    <div class="skeleton skeleton-collection-item" v-for="i in 3" :key="i"></div>
  </div>
</template>

<style scoped>
@keyframes pulse {
  0% { background-color: #f0f0f0; }
  50% { background-color: #e0e0e0; }
  100% { background-color: #f0f0f0; }
}

.skeleton {
  animation: pulse 1.5s infinite ease-in-out;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.skeleton-header {
  height: 80px;
  width: 100%;
}

.skeleton-collection-item {
  height: 60px;
  width: 100%;
}
</style>