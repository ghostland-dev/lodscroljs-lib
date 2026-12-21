# LodScrolJS

Load more content as the user scrolls. A small TypeScript library with no dependencies, for plain JavaScript and any framework.

[Open the live demo](https://ghostland-dev.github.io/lodscroljs-lib/demo/){ .md-button .md-button--primary }
[View on GitHub](https://github.com/ghostland-dev/lodscroljs-lib){ .md-button }

<div class="grid cards" markdown>

- **One job**

    Calls your function when the user gets close to the end. You keep control of the data and the display.

- **No duplicate loads**

    A new load only starts after the previous one has called `done()`.

- **Any container**

    The page itself, or any element that scrolls.

- **Typed and tested**

    Written in TypeScript, published as ES module and CommonJS.

</div>

```js
import LodScrolJS from 'lodscroljs';

let page = 1;

const scroller = new LodScrolJS({
  threshold: 200,
  loadMore: async (done) => {
    const response = await fetch(`/api/items?page=${page++}`);
    render(await response.json());
    done();
  },
});

// Later, when the list is removed:
scroller.destroy();
```

[Get started](getting-started.md){ .md-button }
