<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ completed : number; total : number; }>();

// for subtle tweaking
const view_size = 32;
const stroke_width = 3;
const center = view_size / 2;
const radius = center - stroke_width / 2 - 1;

const progress_fraction = computed( () => {
	if ( props.total <= 0 ) {
		return 0;
	}

	return Math.min( 1, Math.max( 0, props.completed / props.total ) );
} );

const dash_array = computed( () => `${ progress_fraction.value } 1` );

const label = computed( () => `${ props.completed }/${ props.total }` );
</script>

<template>
	<div class="onboarding-donut" aria-hidden="true">
		<svg
			class="onboarding-donut__ring"
			:viewBox="`0 0 ${ view_size } ${ view_size }`"
			fill="none"
			focusable="false"
			aria-hidden="true"
			shape-rendering="geometricPrecision"
		>
			<circle
				class="onboarding-donut__track"
				:cx="center"
				:cy="center"
				:r="radius"
				:stroke-width="stroke_width"
			/>
			<circle
				class="onboarding-donut__arc"
				:cx="center"
				:cy="center"
				:r="radius"
				:stroke-width="stroke_width"
				stroke-linecap="round"
				pathLength="1"
				:stroke-dasharray="dash_array"
				:transform="`rotate(-90 ${ center } ${ center })`"
			/>
		</svg>
		<span class="onboarding-donut__label">{{ label }}</span>
	</div>
</template>
