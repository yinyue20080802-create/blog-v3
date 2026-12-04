<script setup lang="ts">
const technologies = [
	{ name: 'Vercel', label: '部署平台', icon: 'simple-icons:vercel', color: 'currentColor' },
	{ name: 'Vue', label: '前端框架', icon: 'simple-icons:vuedotjs', color: '#42B883' },
	{ name: 'Nuxt', label: '博客框架', icon: 'simple-icons:nuxt', color: '#00DC82' },
	{ name: 'TypeScript', label: '开发语言', icon: 'simple-icons:typescript', color: '#3178C6' },
	{ name: 'Node.js', label: '运行环境', icon: 'simple-icons:nodedotjs', color: '#85B947' },
	{ name: 'pnpm', label: '包管理器', icon: 'simple-icons:pnpm', color: '#F9AD00' },
]
</script>

<template>
<BlogWidget class="moonlit-widget">
	<template #title>
		<Icon name="tabler:stack-2" />技术信息
	</template>
	<div class="moonlit-grid">
		<div v-for="tech in technologies" :key="tech.name" class="moonlit-tile">
			<Icon :name="tech.icon" :style="{ color: tech.color }" />
			<div><strong>{{ tech.name }}</strong><span>{{ tech.label }}</span></div>
		</div>
		<a class="moonlit-tile repo-tile" href="https://github.com/yinyue20080802-create/blog-v3" target="_blank" rel="noopener noreferrer">
			<Icon name="simple-icons:github" />
			<div><strong>GitHub</strong><span>代码仓库</span></div>
			<Icon class="external-icon" name="tabler:external-link" />
		</a>
	</div>
</BlogWidget>
</template>
