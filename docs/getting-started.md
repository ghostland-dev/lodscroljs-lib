# Getting started

## Install

```bash
npm install lodscroljs
```

## First list

```html
<ul id="list"></ul>

<script type="module">
  import LodScrolJS from 'lodscroljs';

  const list = document.getElementById('list');
  let page = 1;

  async function loadPage() {
    const response = await fetch(`/api/items?page=${page++}`);
    for (const item of await response.json()) {
      const li = document.createElement('li');
      li.textContent = item.name;
      list.append(li);
    }
  }

  await loadPage(); // fill the page once
  new LodScrolJS({ loadMore: async (done) => { await loadPage(); done(); } });
</script>
```

!!! tip "Load the first page yourself"
    The library reacts to scroll events. If the first page does not fill the screen, there is nothing to scroll and no event is sent.

## Stop at the end

When there is nothing left to load, call `destroy()`:

```js
const scroller = new LodScrolJS({
  loadMore: async (done) => {
    const items = await loadPage();
    if (items.length === 0) scroller.destroy();
    done();
  },
});
```
