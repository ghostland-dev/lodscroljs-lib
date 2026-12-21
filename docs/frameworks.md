# Framework guides

The pattern is the same everywhere: create the instance when the component is mounted, destroy it when it is removed.

=== "React"

    ```tsx
    import { useEffect, useRef, useState } from 'react';
    import LodScrolJS from 'lodscroljs';

    export function ItemList({ fetchPage }: { fetchPage: (page: number) => Promise<string[]> }) {
      const [items, setItems] = useState<string[]>([]);
      const page = useRef(1);

      useEffect(() => {
        const scroller = new LodScrolJS({
          loadMore: async (done) => {
            const next = await fetchPage(page.current++);
            setItems((previous) => [...previous, ...next]);
            done();
          },
        });
        return () => scroller.destroy();
      }, [fetchPage]);

      return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
    }
    ```

=== "Vue"

    ```vue
    <script setup lang="ts">
    import { onBeforeUnmount, onMounted, ref } from 'vue';
    import LodScrolJS from 'lodscroljs';

    const props = defineProps<{ fetchPage: (page: number) => Promise<string[]> }>();
    const items = ref<string[]>([]);
    let page = 1;
    let scroller: LodScrolJS;

    onMounted(() => {
      scroller = new LodScrolJS({
        loadMore: async (done) => {
          items.value.push(...(await props.fetchPage(page++)));
          done();
        },
      });
    });
    onBeforeUnmount(() => scroller.destroy());
    </script>

    <template>
      <ul><li v-for="item in items" :key="item">{{ item }}</li></ul>
    </template>
    ```

=== "Angular"

    ```ts
    import { Component, OnDestroy, OnInit } from '@angular/core';
    import LodScrolJS from 'lodscroljs';

    @Component({
      selector: 'app-item-list',
      standalone: true,
      template: `<ul>@for (item of items; track item) { <li>{{ item }}</li> }</ul>`,
    })
    export class ItemListComponent implements OnInit, OnDestroy {
      items: string[] = [];
      private page = 1;
      private scroller!: LodScrolJS;

      ngOnInit() {
        this.scroller = new LodScrolJS({
          loadMore: async (done) => {
            const response = await fetch(`/api/items?page=${this.page++}`);
            this.items = [...this.items, ...(await response.json())];
            done();
          },
        });
      }

      ngOnDestroy() {
        this.scroller.destroy();
      }
    }
    ```
