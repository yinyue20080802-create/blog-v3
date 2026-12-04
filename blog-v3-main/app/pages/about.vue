<script setup lang="ts">
const appConfig = useAppConfig()

useSeoMeta({
	title: '关于我',
	description: appConfig.description,
})
</script>

<template>
<section class="about-page card">
	<h1>
		<Icon name="tabler:user" />
		关于我
	</h1>

	<h2>銀月浣情瀾.</h2>

	<p>我是漯河食品工程职业大学计算机应用工程专业的学生。</p>

	<p>我加入了学校的网络空间安全技术协会。</p>

	<p>目前已经学习了 C 语言、Linux 基础，初步了解 C++，现在正在学习网络安全。</p>

	<p>这个博客将用来记录 CTF、技术分享与交流、日常实践以及学习过程。</p>

	<NuxtLink to="/" class="about-posts">
		<Icon name="tabler:files" />
		阅读我的文章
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

h2 {
	font-size: 1.2rem;
}

p {
	margin-block: 1rem;
}

.about-posts {
	color: var(--c-primary);
}
</style>