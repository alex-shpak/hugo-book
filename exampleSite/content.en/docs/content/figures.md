---
weight: 55
---

# Figures

Markdown images can have a visible caption, without a shortcode.

## Setup

By default Hugo wraps an image into a paragraph, where HTML does not allow a figure. Turn this off in your site config

```toml {filename=hugo.toml}
[markup.goldmark.parser]
  wrapStandAloneImageWithinParagraph = false
```

This Hugo setting affects all images that stand alone. Images without a caption are then rendered without the paragraph around them.

> [!NOTE]
> Hugo also treats an image as standing alone if it is the only content of a link or a table cell.

## Syntax

```md
![Alternate text](/placeholder.svg "Caption with **inline** markdown")
{style="width: 50%"}
```

- The title of an image that stands alone becomes its caption.
- The title of an image inside a line of text stays a tooltip.
- The [attributes](https://gohugo.io/content-management/markdown-attributes/) in the second line are optional. They are added to the figure.

## Example

![Placeholder image](/placeholder.svg "Caption with **inline** markdown")
{style="width: 50%"}
