# LodScrolJS

[![CI](https://github.com/ghostland-dev/lodscroljs-lib/actions/workflows/ci.yml/badge.svg)](https://github.com/ghostland-dev/lodscroljs-lib/actions/workflows/ci.yml)
[![Docs](https://github.com/ghostland-dev/lodscroljs-lib/actions/workflows/pages.yml/badge.svg)](https://ghostland-dev.github.io/lodscroljs-lib/)
[![npm](https://img.shields.io/npm/v/lodscroljs?logo=npm)](https://www.npmjs.com/package/lodscroljs)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Load more content as the user scrolls. LodScrolJS is a small TypeScript library with no dependencies: you give it a function that loads the next page, and it calls it at the right moment, once at a time. It works with plain JavaScript, React, Vue and Angular.

**[Live demo](https://ghostland-dev.github.io/lodscroljs-lib/demo/)** · **[Documentation](https://ghostland-dev.github.io/lodscroljs-lib/)**

## Install

```bash
npm install lodscroljs
```

## Usage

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

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `loadMore(done)` | required | Async function that loads the next items. Call `done()` when it has finished. |
| `container` | `window` | Element that scrolls |
| `threshold` | `100` | Distance from the bottom, in pixels, that triggers a load |

## Development

```bash
npm install
npm test        # builds, then runs the tests
```

## License

Released under the [MIT License](LICENSE).

## Author

**Ismail Mouyahada**, Software Engineer and DevSecOps
[GitHub](https://github.com/ghostland-dev) · [LinkedIn](https://www.linkedin.com/in/ismail-mouyahada/) · [Website](https://www.ismail-mouyahada.com)
