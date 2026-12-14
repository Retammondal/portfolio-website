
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


