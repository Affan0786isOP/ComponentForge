# Navigation and carousels

Choose by behavior. A header and a gallery need different keyboard models.

- [Glass navbar](../components/glass-navbar.md) supplies the surface for an existing header. Its CSS works without React. The host owns routes, links, dimensions and menu state.
- [Embla carousel](../components/embla/carousel.md) supplies a React hook for sliding content. Provide visible controls, slide labels and a usable reading order.

Avoid adding a slider to an ordinary list of links. Use a native nav and anchors for routing, and CSS scroll snap for a simple gallery. No complete mobile menu or router is included.
