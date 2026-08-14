<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import OnboardingDonut from './OnboardingDonut.vue';

const props = defineProps<{
	completed : number;
	total : number;
	panel_html : string;
}>();

const details = ref<HTMLDetailsElement | null>( null );
const summary = ref<HTMLElement | null>( null );
const card = ref<HTMLElement | null>( null );

const toggle_label = computed(
	() => `${ props.completed }/${ props.total } onboarding progress`
);

function dismiss(): void {
	const element = details.value;

	if ( element?.open ) {
		element.open = false;
	}
}

function dismiss_if_external_target( event : Event ): void {
	const target = event.target;

	if ( !( target instanceof Node ) ) {
		return;
	}

	if ( summary.value?.contains( target ) || card.value?.contains( target ) ) {
		return;
	}

	dismiss();
}

function dismiss_on_escape( event: KeyboardEvent ): void {
	if ( event.key === 'Escape' ) {
		dismiss();
	}
}

// imitating the citizen-dropdown-details component
onMounted( () => {
	window.addEventListener( 'mousedown', dismiss_if_external_target );
	window.addEventListener( 'touchstart', dismiss_if_external_target, { passive: true } );
	window.addEventListener( 'focusin', dismiss_if_external_target );
	window.addEventListener( 'keyup', dismiss_on_escape );
	window.addEventListener( 'beforeunload', dismiss );
} );

onUnmounted( () => {
	window.removeEventListener( 'mousedown', dismiss_if_external_target );
	window.removeEventListener( 'touchstart', dismiss_if_external_target );
	window.removeEventListener( 'focusin', dismiss_if_external_target );
	window.removeEventListener( 'keyup', dismiss_on_escape );
	window.removeEventListener( 'beforeunload', dismiss );
} );
</script>

<template>
	<details ref="details" class="citizen-dropdown-details">
		<summary
			ref="summary"
			class="citizen-dropdown-summary citizen-cdx-button--size-large cdx-button cdx-button--fake-button cdx-button--fake-button--enabled cdx-button--weight-quiet cdx-button--icon-only"
			:title="toggle_label"
			aria-details="onboarding-panel"
		>
			<OnboardingDonut :completed="completed" :total="total" />
			<span>{{ toggle_label }}</span>
		</summary>
	</details>
	<div id="onboarding-panel" ref="card" class="citizen-menu__card">
		<div
			class="citizen-menu__card-content onboarding-panel"
			v-html="panel_html"
		/>
	</div>
</template>
