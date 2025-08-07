<?php
/**
 * Plugin Name:       Simple Card
 * Description:       Example block scaffolded with Create Block tool.
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       simple-card
 *
 * @package CreateBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

function create_block_simple_card_block_init() {
	
	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
		return;
	}

	
	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
	}
	
	$manifest_data = require __DIR__ . '/build/blocks-manifest.php';
	foreach ( array_keys( $manifest_data ) as $block_type ) {
		register_block_type( __DIR__ . "/build/{$block_type}" );
	}
};
add_action( 'init', 'create_block_simple_card_block_init' );

function simple_card_dynamic_styles($block_content, $block) {
	$attributes = $block['attrs']?? [];
	$style= $attributes['blogStyle'] ?? [];
	if(!empty($style)) {
		wp_register_style("simple-card-styles", false);
		wp_enqueue_style("simple-card-styles");
		wp_add_inline_style("simple-card-styles", $style );
			
	}

};

add_filter( 'render_block_create-block/simple-card', 'simple_card_dynamic_styles',10, 2 );
