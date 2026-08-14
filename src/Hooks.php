<?php

namespace MediaWiki\Extension\Onboarding;

use MediaWiki\Config\Config;
use MediaWiki\Output\Hook\BeforePageDisplayHook;
use MediaWiki\Output\OutputPage;
use MediaWiki\ResourceLoader\Hook\ResourceLoaderGetConfigVarsHook;
use MediaWiki\Skin\Skin;

class Hooks implements BeforePageDisplayHook, ResourceLoaderGetConfigVarsHook {

	public function __construct(
		private readonly Config $config,
	) {
	}

	/** @inheritDoc */
	public function onBeforePageDisplay( $out, $skin ): void {
		if ( !$this->should_show_onboarding( $out, $skin ) ) {
			return;
		}

		$out->addModuleStyles( [ 'ext.Onboarding.styles' ] );
		$out->addModules( [ 'ext.Onboarding.app' ] );
		$out->addBodyClasses( [ 'onboarding-enabled' ] );
	}

	/**
	 * @param array<string,mixed> &$vars
	 * @param string $skin
	 * @param Config $config
	 */
	public function onResourceLoaderGetConfigVars( array &$vars, $skin, $config ): void {
		if ( !$config->get( 'OnboardingEnabled' ) ) {
			return;
		}

		$vars['wgOnboarding'] = [
			'completed' => 2,
			'total' => 5,
		];
	}

	private function should_show_onboarding( OutputPage $out, Skin $skin ): bool {
		if ( !$this->config->get( 'OnboardingEnabled' ) ) {
			return false;
		}

		if ( $skin->getSkinName() !== 'citizen' ) {
			return false;
		}

		return $out->getUser()->isRegistered();
	}

}
