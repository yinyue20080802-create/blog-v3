<script setup lang="ts">
// Client-only and lazy: navigation/SSR never waits for the location request.
// Nuxt keeps the result across route changes; a page reload picks a new blessing.
const { data } = useFetch('/api/visitor', {
	key: 'visitor-greeting',
	server: false,
	lazy: true,
	timeout: 4000,
	retry: 0,
	getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key],
})
</script>

<template>
<BlogWidget class="moonlit-widget visitor-widget">
	<template #title>
		<Icon name="tabler:map-pin-heart" />访客信息
	</template>
	<div class="visitor-body" aria-live="polite">
		<p class="visitor-welcome">
			<template v-if="data?.located">
				欢迎来自 <strong>{{ data.location }}</strong> 的朋友 👋
			</template>
			<template v-else>
				欢迎远道而来的朋友 👋
			</template>
		</p>
		<p class="visitor-blessing">
			{{ data?.message || '无论来自何方，愿这一片月色伴你，心有暖意，所行皆安。' }}
		</p>
		<p class="visitor-note">
			{{ data?.located ? 'IP 属地仅供参考 · 月色为你捎来祝福' : '山海相隔，也共享这一轮月色' }}
		</p>
	</div>
</BlogWidget>
</template>

<style scoped>
.visitor-body {
	overflow-wrap: anywhere;
	min-height: 9.5rem;
	padding: 0.85rem 0.75rem;
	border: 1px solid rgb(191 212 241 / 10%);
	border-radius: 0.65rem;
	background: linear-gradient(135deg, rgb(17 28 44 / 50%), rgb(91 104 143 / 14%));
}

.visitor-welcome {
	font-size: 0.88rem;
	line-height: 1.8;
	color: var(--c-text);
}

.visitor-welcome strong {
	font-weight: 600;
	color: #B8D8FF;
}

.visitor-blessing {
	margin-top: 0.65rem;
	font-size: 0.82rem;
	line-height: 1.9;
	color: #D4CDEE;
}

.visitor-note {
	margin-top: 0.8rem;
	font-size: 0.65rem;
	line-height: 1.6;
	color: var(--c-text-3);
}
</style>
