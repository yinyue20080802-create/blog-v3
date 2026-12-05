<script setup lang="ts">
const visibility = useDocumentVisibility()

// Deterministic values keep SSR and hydration identical. Only transforms animate.
const flakes = Array.from({ length: 48 }, (_, index) => ({
	'--x': `${(index * 37 + 11) % 100}%`,
	'--size': `${2 + index % 5}px`,
	'--duration': `${16 + index % 15}s`,
	'--delay': `${-(index * 7.3) % 31}s`,
	'--turn': `${index % 2 ? 160 : -140}deg`,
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
	background: radial-gradient(ellipse at 40% 35%, #FFF 0 20%, #EEF5FFB3 48%, #EEF5FF00 75%);
	animation: moonlit-fall var(--duration) var(--delay) linear infinite;
}

/* A few larger ice crystals among the soft, distant flakes. No animated filters. */
.snowflake:nth-child(6n) {
	border-radius: 35% 60% 40% 55%;
	background: #EEF5FFCC;
	clip-path: polygon(50% 0%, 60% 34%, 85% 15%, 66% 42%, 100% 50%, 66% 60%, 85% 85%, 58% 67%, 50% 100%, 42% 66%, 15% 85%, 34% 58%, 0% 50%, 34% 42%, 15% 15%, 42% 34%);
}

.is-paused .snowflake {
	animation-play-state: paused;
}

@keyframes moonlit-fall {
	0% { transform: translate3d(0, -12px, 0); }
	25% { transform: translate3d(var(--drift), 26vh, 0) rotate(calc(var(--turn) * 0.25)); }
	50% { transform: translate3d(0, 52vh, 0) rotate(calc(var(--turn) * 0.5)); }
	75% { transform: translate3d(calc(var(--drift) * -0.6), 78vh, 0) rotate(calc(var(--turn) * 0.75)); }
	100% { transform: translate3d(0, calc(100vh + 24px), 0) rotate(var(--turn)); }
}

@media (max-width: 768px) {
	.snowflake:nth-child(n + 25) { display: none; }
}

@media (prefers-reduced-motion: reduce), print {
	.moonlit-snow { display: none; }
	.snowflake { animation: none; }
}
</style>
