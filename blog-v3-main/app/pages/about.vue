<script setup lang="ts">
const appConfig = useAppConfig()
useSeoMeta({ title: '关于我', description: appConfig.description })
</script>

<template>
<section class="about-page card">
	<h1><Icon name="tabler:user" /> 关于我</h1>
	<h2>{{ appConfig.author.name }}</h2>
	<p>{{ appConfig.subtitle }}</p>
	<p>{{ appConfig.description }}</p>
	<NuxtLink to="/" class="about-posts">
		<Icon name="tabler:files" /> 阅读我的文章
	</NuxtLink>
</section>
</template>

<style scoped>
.about-page {
	margin: 1rem;
	padding: clamp(1.25rem, 4vw, 2rem);
	line-height: 1.8;
}

h1 {
	margin-bottom: 1.5rem;
	font-size: 1.5rem;
	color: var(--c-text);
}

h2 { font-size: 1.2rem; }
p { margin-block: 1rem; }
.about-posts { color: var(--c-primary); }
</style>
