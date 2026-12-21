# Animated state icons

Import `icons.css`. Render a decorative icon beside visible status text.
Update both the text and the state together. Use loading, success or error.

```html
<span role="status"><i aria-hidden="true" class="cf-state-icon" data-state="loading"></i> Saving</span>
```

The icons inherit text color and size. Movement stops under reduced motion.
This is an original CSS implementation, independent of any pending source import.
