import { createApp, type App } from 'vue';
import OnboardingHeaderWidget from '../components/OnboardingHeaderWidget.vue';
import type { onboarding_config } from '../types/mw';

let mounted_app : App | null = null;
let mount_element : HTMLElement | null = null;

function read_config() : onboarding_config | null {
	const config = mw.config.get( 'wgOnboarding' ) as onboarding_config | null;

	if ( !config || config.total <= 0 ) { return null; }

	return config;
}

function render_panel_html( completed : number, total : number ) : string {
	const progress_label = mw.msg( 'onboarding-progress', completed, total );

	const rendered = mw.template.get( 'ext.Onboarding.interface', 'Panel.mustache' ).render( {
		title: mw.msg( 'onboarding-panel-title' ),
		progressLabel: progress_label,
	} );

	if ( typeof rendered === 'string' ) { return rendered; }

	const outer_html = rendered.prop( 'outerHTML' );

	return typeof outer_html === 'string' ? outer_html : '';
}

function teardown_mounted_app(): void {
	if ( mounted_app ) {
		mounted_app.unmount();
		mounted_app = null;
	}

	mount_element?.remove();
	mount_element = null;
}

function mount_header_widget(): boolean {
	const user_menu = document.querySelector( '.citizen-userMenu' );

	if ( !( user_menu instanceof HTMLElement ) ) {
		teardown_mounted_app();
		return false;
	}

	if ( mount_element?.isConnected && mount_element.classList.contains( 'onboarding-dropdown' ) && mount_element.nextElementSibling === user_menu ) {
		return true;
	}

	teardown_mounted_app();

	const config = read_config();

	if ( !config ) {
		return false;
	}

	const parent = user_menu.parentNode;

	if ( !parent ) {
		return false;
	}

	const widget_mount = document.createElement( 'div' );
	widget_mount.className = 'onboarding-dropdown citizen-header__item citizen-dropdown';

	parent.insertBefore( widget_mount, user_menu );
	mount_element = widget_mount;

	const panel_html = render_panel_html( config.completed, config.total );

	const app = createApp( OnboardingHeaderWidget, {
		completed: config.completed,
		total: config.total,
		panel_html,
	} );

	app.mount( widget_mount );
	mounted_app = app;

	return true;
}

const mw_with_onboarding = mw as typeof mw & {
	Onboarding: {
		mount_header_widget: () => boolean;
		get_mount_element: () => HTMLElement | null;
	};
};

mw_with_onboarding.Onboarding = {
	mount_header_widget,
	get_mount_element: () => mount_element,
};

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', () => {
		mount_header_widget();
	} );
} else {
	mount_header_widget();
}
