<script setup lang="ts">
const appConfig = useAppConfig()
const { data: stats, refresh } = useFetch('/api/stats')
const now = useState('blog-stats-clock', () => Date.now())
const visibility = useDocumentVisibility()
onMounted(() => {
	now.value = Date.now()
})
useIntervalFn(() => {
	if (visibility.value === 'visible')
		now.value = Date.now()
}, 60_000)
useIntervalFn(() => {
	if (visibility.value === 'visible')
		refresh()
}, 300_000)
watch(visibility, (value) => {
	if (value === 'visible') {
		now.value = Date.now()
		refresh()
	}
})
const uptime = computed(() => {
	if (!appConfig.timeEstablished)
		return '—'
	const start = toZonedTemporal(`${appConfig.timeEstablished}T00:00:00`).epochMilliseconds
	const hours = Math.max(0, Math.floor((now.value - start) / 3_600_000))
	return `${Math.floor(hours / 24)}天${hours % 24}小时`
})
const lastUpdated = computed(() => {
	if (!stats.value?.lastUpdated)
		return '暂无'
	const hours = Math.max(0, Math.floor((now.value - Date.parse(stats.value.lastUpdated)) / 3_600_000))
	return hours < 1 ? '刚刚' : hours < 24 ? `${hours}小时前` : `${Math.floor(hours / 24)}天前`
})
const items = computed(() => [
	{ icon: 'tabler:hourglass', label: '运营时长', value: uptime.value },
	{ icon: 'tabler:file-text', label: '文章数量', value: stats.value?.total.posts ?? '—' },
	{ icon: 'tabler:code', label: '文章字数', value: stats.value?.total.words ?? '—' },
	{ icon: 'tabler:history', label: '最后更新', value: lastUpdated.value },
])
</script>

<template>
<BlogWidget class="moonlit-widget">
	<template #title>
		<Icon name="tabler:chart-bar" />博客统计
	</template>
	<dl class="moonlit-grid stats-grid">
		<div v-for="item in items" :key="item.label" class="moonlit-tile">
			<Icon :name="item.icon" />
			<div><dt>{{ item.label }}</dt><dd>{{ item.value }}</dd></div>
		</div>
	</dl>
</BlogWidget>
</template>
