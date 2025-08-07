<?php
// This file is generated. Do not modify it manually.
return array(
	'simple-card' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/simple-card',
		'version' => '0.1.0',
		'title' => 'Simple Card',
		'category' => 'text',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'blockStyle' => array(
				'type' => 'string'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Card Heading'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'This is a simple card description.'
			),
			'image' => array(
				'type' => 'object',
				'default' => array(
					'url' => '',
					'alt' => 'Placeholder Image',
					'id' => ''
				)
			),
			'headingColor' => array(
				'type' => 'string',
				'default' => '#000000'
			),
			'descriptionColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'containerBg' => array(
				'type' => 'string',
				'default' => '#ffffff'
			)
		),
		'textdomain' => 'simple-card',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
