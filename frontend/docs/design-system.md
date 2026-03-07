# Design System Guide

Welcome to the MERNStore Design System. This document outlines our core tokens and UI components to ensure visual consistency and accessibility across the application.

## Design Tokens (`src/styles/design-tokens.js`)

Our design adheres to a minimal, high-end aesthetic inspired by leading tech brands.

### Typography

- **Display Typeface:** Outfit (used for large headers and bold statements)
- **Body Typeface:** Inter (used for all body copy and UI elements requiring high readability)

### Color Palette

- **Primary:** Deep true black (`#000000`)
- **Neutrals:** Slate progression (`#F9FAFB` to `#111827`)
- **Action/Destructive:** Tailored Red (`#EF4444`)
- **Success:** Emerald Green (`#10B981`)

## Core UI Components (`src/components/ui`)

All UI components use React PropTypes for runtime validation and include standard ARIA attributes for accessibility.

### Button

Use `Button` for all primary and secondary actions.

```jsx
import { Button } from '@/components/ui/Button';

<Button variant="primary" size="md" onClick={handleClick}>Submit</Button>
<Button variant="outline" isLoading>Processing...</Button>
```

### Input

Use `Input` for all text field entries. It handles error states and accessible descriptions automatically.

```jsx
import { Input } from "@/components/ui/Input";

<Input
  label="Email Address"
  id="email"
  required
  error={formError}
  helperText="We will never share your email."
/>;
```

### Card

Use the `Card` compound components to build structured container layouts.

```jsx
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

<Card hoverable className="max-w-md">
  <CardHeader>
    <h3 className="font-bold">Summary</h3>
  </CardHeader>
  <CardContent>
    <p>Order total: $120.00</p>
  </CardContent>
  <CardFooter>
    <Button>Checkout</Button>
  </CardFooter>
</Card>;
```

### LoadingSpinner & SkeletonCard

Provide immediate visual feedback for async operations.

```jsx
import { LoadingSpinner, SkeletonCard } from '@/components/ui';

// During full page load
<LoadingSpinner size="lg" />

// During list loads
<SkeletonCard />
```

### Badge & EmptyState

Used for status visibility and fallback states.

```jsx
import { Badge, EmptyState } from '@/components/ui';

<Badge variant="warning">Low Stock</Badge>

<EmptyState
  title="Your cart is empty"
  description="Looks like you haven't added anything yet."
/>
```
