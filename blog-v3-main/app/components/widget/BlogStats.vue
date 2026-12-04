<script setup lang="ts">
const appConfig = useAppConfig()
const { data: stats } = useFetch('/api/stats')
const blogStats = computed(() => [
 { label: '运营时长', value: appConfig.timeEstablished ? timeElapse(appConfig.timeEstablished) : '0 天' },
 { label: '文章数量', value: String(stats.value?.total?.posts ?? 0) },
 { label: '文章字数', value: String(stats.value?.total?.words ?? 0) },
])
</script>

<template>
<BlogWidget card title="博客统计">
 <ZDlGroup :items="blogStats" size="small" />
</BlogWidget>
</template>
