---
weight: 55
params:
  bookFigureNumbers: true
---

# Figures

Markdown images can have a visible caption, and optionally a number.

## Setup

By default Hugo wraps an image into a paragraph, where HTML does not allow a figure. Turn this off in your site config

```toml {filename=hugo.toml}
[markup.goldmark.parser]
  wrapStandAloneImageWithinParagraph = false
```

This Hugo setting affects all images that stand alone. Images without a caption are then rendered without the paragraph around them.

> [!NOTE]
> Hugo also treats an image as standing alone if it is the only content of a link or a table cell.

## Captions

```md
![Placeholder image](/placeholder.svg "Caption with **inline** markdown")
{style="width: 50%"}
```

- The title of an image that stands alone becomes its caption. An image without a title has no caption.
- The title of an image inside a line of text stays a tooltip.
- The [attributes](https://gohugo.io/content-management/markdown-attributes/) in the second line are optional. They are added to the figure.

## Numbers and References

Set `BookFigureNumbers` in your site config, or `bookFigureNumbers` in the frontmatter of a page, to number the figures

```toml {filename=hugo.toml}
[params]
  BookFigureNumbers = true
```

Use the `figref` shortcode to refer to a figure on the same page by the file name of its image, without the extension

```tpl
{{</* figref "placeholder" */>}} shows a placeholder.
```

- The numbers start at 1 on every page.
- A reference can stand before its figure. The build fails if the page has no such figure.
- Images with the same file name need different ids. Set one in the attributes, like `{#my-figure}`, and refer to it with `{{</* figref "my-figure" */>}}`.

> [!NOTE]
> Hugo renders shortcodes separately from the page. Use `figref` only outside of other shortcodes.
> Figures inside of nested shortcodes, like tabs, are not numbered in reading order, and references to them have to stand after the shortcode.

## Example

The numbers are turned on for this page. {{< figref "placeholder" >}} shows a placeholder.

![Placeholder image](/placeholder.svg "Caption with **inline** markdown")
{style="width: 50%"}
