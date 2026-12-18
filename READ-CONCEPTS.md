
## New Concepts Learned

### Dark / Light Mode

- Defined theme variables in `index.css` using:
  - `:root`
  - `:root[data-theme="light"]`
- Set default theme in `index.html`:

```html
<html lang="en" data-theme="dark">
```

- Default theme loads as Dark Mode.
- Theme is switched by changing the `data-theme` attribute.

---

### ES7+ React Snippets

#### `rfce`

Creates a React Functional Component with export at the bottom.

#### `rfc`

Creates a React Functional Component using default export.

---

### React State Update

- `setState` (`setCurrentTheme`) is asynchronous.
- State does not change immediately after calling `setState`.
- Code after `setState` still sees the old state value.
- If some logic depends on the updated state, use `useEffect`.
- Flow:

### Learnt In HTML Favicon --> Favicon generator generates multiple for different browser compatibility
- we have to import all sizes in public folder for react and link it to index.html

### Website Content SEO
  <meta name="description"
    content="I'm Retam Mondal, a Frontend Developer passionate about building responsive, user-friendly web applications using React, JavaScript, and modern web technologies." />
  <meta name="author" content="Retam Mondal" />
  <meta name="keywords"
    content="Retam Mondal, Frontend Developer, React Developer, JavaScript Developer, Web Developer, Portfolio" />

### Social Media Preview for websites -- Open Graph
  <!-- Open Graph: Social Media Preview -->
  <meta property="og:title" content="Retam Mondal | Frontend Developer" />
  <meta property="og:description"
    content="Explore my projects, skills, and experience in frontend and web development." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="YOUR_WEBSITE_URL" />
  <meta property="og:image" content="YOUR_PREVIEW_IMAGE_URL" />