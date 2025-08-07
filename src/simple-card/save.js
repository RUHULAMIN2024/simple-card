import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes }) {
	const { heading, description, image, headingColor, descriptionColor, containerBg } = attributes;

	return (
		<div {...useBlockProps.save()} style={{ backgroundColor: containerBg }}>
			{image && image.url && (
				<img
					src={image.url}
					alt={image.alt || __("Image", "simple-card")}
					className="image"
				/>
			)}

			{heading && (
				<RichText.Content tagName="h2" className="heading" value={heading} style={{color: headingColor}} />
			)}

			{description && (
				<RichText.Content
					tagName="p"
					className="description"
					value={description}
					style={{color: descriptionColor}}
				/>
			)}
		</div>
	);
}
