export interface onboarding_config {
	completed : number;
	total : number;
}

declare namespace mw {
	// eslint-disable-next-line no-var
	var Onboarding: {
		mount_header_widget : () => boolean;
		get_mount_element : () => HTMLElement | null;
	};
}

export {};
