---
title: Functions
description: Utility functions reference — formatters, validators, helpers, and more
order: 9
---

# Functions

My Project provides a collection of utility functions for common tasks. All functions are tree-shakeable — only the ones you import are included in your bundle.

## Formatting

### `formatDate(date, format?)`

Format a date object or timestamp into a human-readable string.

```javascript
import { formatDate } from 'my-project/utils';

formatDate(new Date());
// "January 15, 2026"

formatDate(new Date(), 'short');
// "Jan 15, 2026"

formatDate(new Date(), 'relative');
// "2 hours ago"

formatDate('2026-01-15T10:30:00Z', 'iso');
// "2026-01-15"
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `date` | `Date \| string \| number` | — | **Required.** Date to format |
| `format` | `string` | `"long"` | `"long"` \| `"short"` \| `"relative"` \| `"iso"` \| `"time"` |

**Returns:** `string`

---

### `formatNumber(value, options?)`

Format numbers with locale-aware separators and units.

```javascript
import { formatNumber } from 'my-project/utils';

formatNumber(1234567);
// "1,234,567"

formatNumber(0.156, { style: 'percent' });
// "15.6%"

formatNumber(1999.99, { style: 'currency', currency: 'USD' });
// "$1,999.99"

formatNumber(1500000, { notation: 'compact' });
// "1.5M"
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `value` | `number` | — | **Required.** Number to format |
| `options` | `object` | `{}` | Intl.NumberFormat options |

**Returns:** `string`

---

### `formatBytes(bytes, decimals?)`

Convert bytes to a human-readable file size string.

```javascript
import { formatBytes } from 'my-project/utils';

formatBytes(0);          // "0 Bytes"
formatBytes(1024);       // "1 KB"
formatBytes(1234567);    // "1.18 MB"
formatBytes(1234567, 0); // "1 MB"
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `bytes` | `number` | — | **Required.** Byte count |
| `decimals` | `number` | `2` | Decimal places |

**Returns:** `string`

---

## Validation

### `isEmail(value)`

Validate an email address format.

```javascript
import { isEmail } from 'my-project/utils';

isEmail('user@example.com');  // true
isEmail('invalid-email');      // false
isEmail('user@.com');          // false
```

**Returns:** `boolean`

---

### `isURL(value, options?)`

Validate a URL string.

```javascript
import { isURL } from 'my-project/utils';

isURL('https://example.com');       // true
isURL('http://localhost:3000');      // true
isURL('not-a-url');                  // false
isURL('ftp://files.example.com', {
  protocols: ['http', 'https', 'ftp']
});                                  // true
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `value` | `string` | — | **Required.** URL to validate |
| `options.protocols` | `string[]` | `["http","https"]` | Allowed protocols |
| `options.requireProtocol` | `boolean` | `true` | Require protocol prefix |

**Returns:** `boolean`

---

### `isEmpty(value)`

Check if a value is empty (null, undefined, empty string, empty array, or empty object).

```javascript
import { isEmpty } from 'my-project/utils';

isEmpty(null);      // true
isEmpty('');        // true
isEmpty([]);        // true
isEmpty({});        // true
isEmpty(0);         // false
isEmpty('hello');   // false
isEmpty([1, 2]);    // false
```

**Returns:** `boolean`

---

## Helpers

### `debounce(fn, delay)`

Create a debounced version of a function.

```javascript
import { debounce } from 'my-project/utils';

const debouncedSearch = debounce((query) => {
  fetch(`/api/search?q=${query}`);
}, 300);

input.addEventListener('input', (e) => {
  debouncedSearch(e.target.value);
});
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `fn` | `function` | — | **Required.** Function to debounce |
| `delay` | `number` | `250` | Delay in milliseconds |

**Returns:** `function` — Debounced function with `.cancel()` method

---

### `throttle(fn, limit)`

Create a throttled version of a function.

```javascript
import { throttle } from 'my-project/utils';

const throttledScroll = throttle(() => {
  updateScrollProgress();
}, 100);

window.addEventListener('scroll', throttledScroll);
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `fn` | `function` | — | **Required.** Function to throttle |
| `limit` | `number` | `250` | Minimum interval in ms |

**Returns:** `function` — Throttled function with `.cancel()` method

---

### `deepClone(obj)`

Create a deep clone of an object or array.

```javascript
import { deepClone } from 'my-project/utils';

const original = { a: 1, b: { c: [1, 2, 3] } };
const clone = deepClone(original);

clone.b.c.push(4);
console.log(original.b.c); // [1, 2, 3] — not modified
console.log(clone.b.c);    // [1, 2, 3, 4]
```

> [!NOTE]
> `deepClone` uses `structuredClone` when available, with a fallback for older browsers.

---

### `slugify(text)`

Convert a string to a URL-friendly slug.

```javascript
import { slugify } from 'my-project/utils';

slugify('Hello World');           // "hello-world"
slugify('  Multiple   Spaces '); // "multiple-spaces"
slugify('Special Ch@r$!');       // "special-chr"
slugify('Über Cool Stuff');      // "uber-cool-stuff"
```

**Parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `text` | `string` | **Required.** Text to slugify |

**Returns:** `string`

---

### `generateId(length?)`

Generate a random unique ID.

```javascript
import { generateId } from 'my-project/utils';

generateId();    // "a1b2c3d4e5"
generateId(6);   // "f6g7h8"
generateId(16);  // "i9j0k1l2m3n4o5p6"
```

**Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `length` | `number` | `10` | ID length |

**Returns:** `string`

---

## DOM Utilities

### `$(selector, context?)`

A shorthand for `querySelector`.

```javascript
import { $ } from 'my-project/utils';

const el = $('button.primary');
const nested = $('span', parentEl);
```

---

### `$$(selector, context?)`

A shorthand for `querySelectorAll` that returns an array.

```javascript
import { $$ } from 'my-project/utils';

const buttons = $$('button');
buttons.forEach(btn => btn.disabled = true);
```

---

### `onReady(callback)`

Execute a function when the DOM is ready.

```javascript
import { onReady } from 'my-project/utils';

onReady(() => {
  console.log('DOM is ready');
  initializeApp();
});
```

> [!TIP]
> If the DOM is already loaded when `onReady` is called, the callback executes immediately.

## Complete Import Example

```javascript
import {
  // Formatting
  formatDate,
  formatNumber,
  formatBytes,

  // Validation
  isEmail,
  isURL,
  isEmpty,

  // Helpers
  debounce,
  throttle,
  deepClone,
  slugify,
  generateId,

  // DOM
  $,
  $$,
  onReady,
} from 'my-project/utils';
```

## Next Steps

- [Components](/api/components) — UI component reference
- [API Overview](/api/overview) — Core concepts
- [Configuration](/configuration) — Configure utilities
