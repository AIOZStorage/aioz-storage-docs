---
title: Components
description: UI component API reference — Button, Card, Modal, Input, and more
order: 8
---

# Components

My Project includes a set of pre-built, accessible UI components. All components are unstyled by default and can be customized with CSS.

## Button

A versatile button component with multiple variants.

```javascript
import { Button } from 'my-project/components';

// Primary button
Button({
  label: 'Get Started',
  variant: 'primary',
  onClick: () => console.log('clicked'),
});

// With icon
Button({
  label: 'Download',
  variant: 'secondary',
  icon: 'download',
  iconPosition: 'left',
});
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | **Required.** Button text |
| `variant` | `string` | `"default"` | `"primary"` \| `"secondary"` \| `"ghost"` \| `"danger"` |
| `size` | `string` | `"md"` | `"sm"` \| `"md"` \| `"lg"` |
| `disabled` | `boolean` | `false` | Disable the button |
| `loading` | `boolean` | `false` | Show loading spinner |
| `icon` | `string` | — | Icon name |
| `iconPosition` | `string` | `"left"` | `"left"` \| `"right"` |
| `onClick` | `function` | — | Click handler |
| `type` | `string` | `"button"` | HTML button type |
| `className` | `string` | — | Additional CSS class |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `MouseEvent` | Fired on click (not when disabled) |
| `focus` | `FocusEvent` | Fired on focus |
| `blur` | `FocusEvent` | Fired on blur |

---

## Card

A container component for grouping related content.

```javascript
import { Card } from 'my-project/components';

Card({
  title: 'Getting Started',
  description: 'Learn the basics of My Project.',
  image: '/images/getting-started.png',
  href: '/getting-started',
  tags: ['Tutorial', 'Beginner'],
});
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | — | Card heading |
| `description` | `string` | — | Card body text |
| `image` | `string` | — | Image URL |
| `href` | `string` | — | Link destination |
| `tags` | `string[]` | `[]` | Tag labels |
| `variant` | `string` | `"default"` | `"default"` \| `"outlined"` \| `"elevated"` |
| `onClick` | `function` | — | Click handler |

---

## Modal

An accessible dialog component with focus trapping.

```javascript
import { Modal } from 'my-project/components';

const modal = Modal({
  title: 'Confirm Action',
  content: 'Are you sure you want to proceed?',
  size: 'sm',
  onClose: () => console.log('Modal closed'),
  actions: [
    { label: 'Cancel', variant: 'ghost', onClick: () => modal.close() },
    { label: 'Confirm', variant: 'primary', onClick: () => handleConfirm() },
  ],
});

// Open the modal
modal.open();
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | — | Modal heading |
| `content` | `string` | — | Modal body (HTML or text) |
| `size` | `string` | `"md"` | `"sm"` \| `"md"` \| `"lg"` \| `"full"` |
| `closable` | `boolean` | `true` | Show close button |
| `closeOnOverlay` | `boolean` | `true` | Close when clicking overlay |
| `closeOnEscape` | `boolean` | `true` | Close on Escape key |
| `onClose` | `function` | — | Close callback |
| `actions` | `array` | `[]` | Footer action buttons |

### Methods

| Method | Description |
|--------|-------------|
| `modal.open()` | Open the modal |
| `modal.close()` | Close the modal |
| `modal.destroy()` | Remove from DOM |

> [!NOTE]
> The Modal component automatically traps focus within the dialog and restores focus to the trigger element when closed.

---

## Input

A form input component with validation support.

```javascript
import { Input } from 'my-project/components';

Input({
  label: 'Email Address',
  type: 'email',
  placeholder: 'you@example.com',
  required: true,
  validate: (value) => {
    if (!value.includes('@')) return 'Please enter a valid email';
    return null;
  },
  onChange: (value) => console.log('Value:', value),
});
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Input label |
| `type` | `string` | `"text"` | HTML input type |
| `placeholder` | `string` | — | Placeholder text |
| `value` | `string` | `""` | Initial value |
| `required` | `boolean` | `false` | Mark as required |
| `disabled` | `boolean` | `false` | Disable input |
| `validate` | `function` | — | Validation function |
| `onChange` | `function` | — | Change handler |
| `onBlur` | `function` | — | Blur handler |
| `helperText` | `string` | — | Helper text below input |
| `errorText` | `string` | — | Error message |

---

## Tabs

A tabbed interface component.

```javascript
import { Tabs } from 'my-project/components';

Tabs({
  items: [
    { label: 'Overview', content: '<p>Overview content</p>' },
    { label: 'Usage', content: '<p>Usage examples</p>' },
    { label: 'API', content: '<p>API details</p>' },
  ],
  defaultIndex: 0,
  onChange: (index) => console.log('Active tab:', index),
});
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `array` | — | **Required.** Tab items `{ label, content }` |
| `defaultIndex` | `number` | `0` | Initially active tab |
| `variant` | `string` | `"default"` | `"default"` \| `"pills"` \| `"underline"` |
| `onChange` | `function` | — | Tab change handler |

> [!TIP]
> Tabs support keyboard navigation. Use arrow keys to switch between tabs, and `Home`/`End` to jump to the first/last tab.

---

## Toast

A notification toast component.

```javascript
import { toast } from 'my-project/components';

// Success notification
toast.success('Changes saved successfully');

// Error notification
toast.error('Something went wrong');

// Custom toast
toast({
  title: 'New Message',
  description: 'You have a new message from Alex.',
  duration: 5000,
  action: { label: 'View', onClick: () => openMessage() },
});
```

### Methods

| Method | Arguments | Description |
|--------|-----------|-------------|
| `toast(options)` | `ToastOptions` | Show custom toast |
| `toast.success(msg)` | `string` | Success toast |
| `toast.error(msg)` | `string` | Error toast |
| `toast.warning(msg)` | `string` | Warning toast |
| `toast.info(msg)` | `string` | Info toast |

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | `string` | — | Toast title |
| `description` | `string` | — | Toast body |
| `duration` | `number` | `3000` | Auto-dismiss time (ms) |
| `action` | `object` | — | `{ label, onClick }` |
| `dismissible` | `boolean` | `true` | Show dismiss button |

## Next Steps

- [Functions](/api/functions) — Utility function reference
- [API Overview](/api/overview) — Core concepts and patterns
