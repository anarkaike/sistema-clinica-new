<template>
  <div>
    <h1>Products</h1>
    <ul>
      <li v-for="item in items" :key="item.id || item.product_id">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { productQueries } from '../data/queries';
import { useAuthStore } from '@stores/auth';
import { pinia } from '@/stores';

const auth = useAuthStore(pinia);
const businessId = ref(auth.business?.business_id || 0);

const listQuery = productQueries.useList(businessId, {});
const items = computed(() => listQuery.data?.value?.rows ?? []);
</script>
