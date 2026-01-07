<template>
  <div>
    <h1>Products</h1>
    <ul>
      <li v-for="item in items" :key="item.product_id">
        {{ '{{' }} item | json {{ '}}' }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { productQueries } from '../data/queries';

const listQuery = productQueries.useList();
const items = computed(() => listQuery.data?.value ?? []);
</script>
