<script setup lang="ts">
const visibility = useDocumentVisibility()

// Deterministic values keep SSR and hydration identical. Only transforms animate.
const flakes = Array.from({ length: 40 }, (_, index) => ({
	'--x': `${(index * 37 + 11) % 100}%`,
	'--size': `${2 + index % 4}px`,
	'--duration': `${22 + index % 19}s`,
	'--delay': `${-(index * 7.3) % 41}s`,
	'--drift': `${(index % 2 ? 1 : -1) * (18 + index % 37)}px`,
	'--alpha': 0.25 + (index % 5) * 0.12,
}))
</script>

<template>
<div class="moonlit-scene" aria-hidden="true" :class="{ 'is-paused': visibility === 'hidden' }">
	<div class="moonlit-snow">
		<span v-for="(flake, index) in flakes" :key="index" class="snowflake" :style="flake" />
	</div>
</div>
</template>

<style scoped>
.moonlit-scene {
	position: fixed;
	overflow: hidden;
	inset: 0;
	background: linear-gradient(var(--scene-veil), var(--scene-veil)), url("/assets/backgrounds/moonlit-snow.webp") 62% center / cover no-repeat;
	pointer-events: none;
	user-select: none;
	z-index: -1;
}

.moonlit-snow {
	position: absolute;
	opacity: var(--snow-opacity);
	inset: 0;
}

.snowflake {
	position: absolute;
	opacity: var(--alpha);
	top: -12px;
	left: var(--x);
	width: var(--size);
	height: var(--size);
	border-radius: 50%;
	background: #EEF5FF;
	animation: moonlit-fall var(--duration) var(--delay) linear infinite;
}

.is-paused .snowflake {
	animation-play-state: paused;
}

@keyframes moonlit-fall {
	0% { transform: translate3d(0, -12px, 0); }
	25% { transform: translate3d(var(--drift), 26vh, 0); }
	50% { transform: translate3d(0, 52vh, 0); }
	75% { transform: translate3d(calc(var(--drift) * -0.6), 78vh, 0); }
	100% { transform: translate3d(0, calc(100vh + 24px), 0); }
}

@media (max-width: 768px) {
	.snowflake:nth-child(n + 19) { display: none; }
}

@media (prefers-reduced-motion: reduce), print {
	.moonlit-snow { display: none; }
	.snowflake { animation: none; }
}
</style>
