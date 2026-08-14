( function () {
	'use strict';

	function log_bootstrap_error( error ) {
		if ( mw.log && typeof mw.log.error === 'function' ) {
			mw.log.error( 'Onboarding bootstrap failed', error );
		}
	}

	function try_mount() {
		if ( mw.Onboarding && typeof mw.Onboarding.mount_header_widget === 'function' ) {
			mw.Onboarding.mount_header_widget();
		}
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', try_mount );
	} else {
		try_mount();
	}

	mw.hook( 'wikipage.content' ).add( () => {
		try {
			try_mount();
		} catch ( error ) {
			log_bootstrap_error( error );
		}
	} );
}() );
