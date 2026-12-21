# API

## `new LodScrolJS(options)`

Starts listening to the scroll events of the container.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `loadMore` | `(done: () => void) => Promise<void>` | required | Loads the next items |
| `container` | `HTMLElement \| Window` | `window` | Element that scrolls |
| `threshold` | `number` | `100` | Distance from the bottom that triggers a load, in pixels |

It throws an `Error` when `loadMore` is not a function, `container` is not an element or `window`, or `threshold` is not a number.

### The `done` callback

A load is considered in progress until `done()` is called. No other load starts in the meantime.

If `loadMore` throws or its promise is rejected, the error is logged to the console and the next scroll tries again. Without an error, forgetting `done()` stops all further loads.

## `destroy()`

Removes the scroll listener. Call it when the list leaves the page.

## Types

```ts
import LodScrolJS, { type LodScrolJSOptions } from 'lodscroljs';
```
