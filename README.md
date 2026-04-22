# a-iframe Custom Element

A lightweight Web Component that wraps a standard `<iframe>` to provide **automatic height resizing** and **inline content injection**.

It uses a ResizeObserver to monitor the inner document's height and automatically adjusts its own height to fit the content. It also securely handles injecting raw HTML directly into the iframe via slots.

## Features

* **Auto-Resizing:** Automatically adjusts height based on same-origin content size.

* **Attribute Proxying:** Passes standard iframe attributes down to the internal `<iframe>`.

* **Inline HTML Injection:** Populate the iframe using inner DOM nodes.

* **Safe HTML Parsing:** Inject HTML via a `<textarea>` to prevent the parent window from executing scripts before they are sandboxed.

## Installation

Import the module into your application:

```html
<script
    type="module"
    src="path/to/a-iframe.min.js">
  </script>
```

## Usage

### Standard URL (src)

Works exactly like a normal iframe, but automatically adjusts its height.

**Note:** Auto-resizing requires the source to be Same-Origin).

```html
<a-iframe src="local-page.html" title="My Local Page">
  </a-iframe>
```

### Inline HTML Injection

You can write HTML directly inside the `<a-iframe>` tags. The component extracts this content and sets it as the internal iframe's srcdoc.

```html
<a-iframe sandbox="allow-same-origin">
    <style>
      body { font-family: sans-serif; background: #f0f0f0; }
    </style>
    <h1>Hello from inside the iframe!</h1>
    <p>This content is automatically wrapped and rendered.</p>
  </a-iframe>
```

### Secure Inline HTML (Using `<textarea>`)

If your inline HTML contains `<script>` tags, the parent browser might attempt to execute them while parsing the DOM, before the component moves them into the iframe.

To prevent this, place your HTML inside a `<textarea>`. The component will extract the value, hide the textarea, and safely inject it into the srcdoc.

```html
<a-iframe>
    <!-- The textarea prevents the parent document from executing this script -->
    <textarea>
      <h1>Sandboxed Script Execution</h1>
      <script>
        console.log("I am running safely inside the iframe context.");
      </script>
    </textarea>
  </a-iframe>
```

## Passing Standard Attributes

All standard security, loading, and feature-policy attributes are supported and proxied automatically.

```html
<a-iframe
    src="widget.html"
    loading="lazy"
    allowfullscreen
    sandbox="allow-scripts allow-modals"
    referrerpolicy="no-referrer"
    name="custom-frame">
  </a-iframe>
```

## Supported Attributes

The following standard iframe attributes are observed and actively proxied to the inner iframe element. Boolean attributes (like allowfullscreen) can be toggled dynamically.

* allow
* allowfullscreen
* credentialless
* csp
* importance
* loading
* name
* referrerpolicy
* sandbox
* src
* title

## Limitations

**Cross-Origin Resizing:** Due to strict browser security policies (CORS), the ResizeObserver cannot read the DOM size of cross-origin iframes. If `src` points to a different domain, the auto-resize feature will fail gracefully (logging a warning) and the iframe will behave normally.

## License

GPL-3.0
