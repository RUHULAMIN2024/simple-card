import { __ } from "@wordpress/i18n";
import {
	BlockControls,
	InspectorControls,
	MediaPlaceholder,
	MediaUpload,
	RichText,
	useBlockProps,
} from "@wordpress/block-editor";
import {
	ColorPalette,
	PanelBody,
	ToolbarButton,
	ToolbarGroup,
	__experimentalHeading as Heading,
} from "@wordpress/components";
import { useEffect } from "@wordpress/element";

import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const {
		heading,
		description,
		image,
		headingColor,
		descriptionColor,
		containerBg,
		blockStyle,
	} = attributes;
	const cxustomCss = `
	.heading {
		color: ${headingColor};
	}
	.description {
		color: ${descriptionColor};
	}
	.wp-block-create-block-simple-card {
		background-color: ${containerBg};
	}
	`;

	useEffect(() => {
		setAttributes({ blockStyle: cxustomCss });
	}, [headingColor, descriptionColor, containerBg]);

	const COLORS = [
		{ name: "Black", color: "#000000" },
		{ name: "White", color: "#ffffff" },
		{ name: "Gray", color: "#808080" },
		{ name: "Red", color: "#ff0000" },
		{ name: "Green", color: "#00ff00" },
		{ name: "Blue", color: "#0000ff" },
	];
	return (
		<>
			{image && image.url && (
				<BlockControls>
					<ToolbarGroup>
						<MediaUpload
							onSelect={(value) =>
								setAttributes({
									image: {
										url: value.url,
										alt: value.alt || __("Image", "simple-card"),
										id: value.id,
									},
								})
							}
							allowedTypes={["image"]}
							value={image ? image.id : null}
							render={({ open }) => (
								<ToolbarButton title="Edit Image" icon="edit" onClick={open} />
							)}
						/>
					</ToolbarGroup>
				</BlockControls>
			)}

			<InspectorControls>
				<PanelBody title="Card Style" initialOpen={true}>
					<Heading>Heading Color</Heading>
					<ColorPalette
						colors={COLORS}
						value={headingColor}
						onChange={(value) => setAttributes({ headingColor: value })}
					/>
					<Heading>Description Color</Heading>
					<ColorPalette
						colors={COLORS}
						value={descriptionColor}
						onChange={(value) => setAttributes({ descriptionColor: value })}
					/>
					<Heading>Container Background</Heading>
					<ColorPalette
						colors={COLORS}
						value={containerBg}
						onChange={(value) => setAttributes({ containerBg: value })}
					/>
				</PanelBody>
			</InspectorControls>

			<style>{blockStyle}</style>
			<div {...useBlockProps()}>
				{image && image.url ? (
					<img
						src={image.url}
						alt={image.alt || __("Image", "simple-card")}
						className="image"
					/>
				) : (
					<MediaPlaceholder
						onSelect={(value) =>
							setAttributes({
								image: {
									url: value.url,
									alt: value.alt || __("Image", "simple-card"),
									id: value.id,
								},
							})
						}
						allowedTypes={["image"]}
						multiple={false}
						labels={{
							title: __("Image", "simple-card"),
						}}
					/>
				)}
				<RichText
					tagName="h2"
					className="heading"
					value={heading}
					onChange={(value) => setAttributes({ heading: value })}
					placeholder={__("Heading", "simple-card")}
				/>
				<RichText
					tagName="p"
					className="description"
					value={description}
					onChange={(value) => setAttributes({ description: value })}
					placeholder={__("Description", "simple-card")}
				/>
			</div>
		</>
	);
}
