<script setup lang="ts">
import Table from '@/components/TableBlock.vue'
import InputBlock from '@/components/InputBlock.vue'
import { ref, computed, onMounted } from 'vue'

const data = ref<PlaceholderData[]>([])
const searchTerm = ref('')
const sortKey = ref<keyof PlaceholderData | ''>('')
const sortOrder = ref<'asc' | 'desc'>('asc')

const getData = async () => {
  const url = 'https://jsonplaceholder.typicode.com/users'
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`)
    }

    const result = await response.json()
    data.value = result.map((item: PlaceholderData) => ({
      name: item.name,
      email: item.email,
    }))
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  getData()
})

const filteredData = computed(() => {
  const filtered = data.value.filter(
    (user) =>
      !searchTerm.value ||
      user.name.includes(searchTerm.value) ||
      user.email.includes(searchTerm.value),
  )
  if (!sortKey.value) return filtered
  const key = sortKey.value
  const dir = sortOrder.value === 'asc' ? 1 : -1
  return [...filtered].sort((a, b) => a[key].localeCompare(b[key]) * dir)
})

const sortData = (value: string) => {
  const key = value as keyof PlaceholderData
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
}
/*

1. I want to see user data fetched from the external API - user name and user email
https://jsonplaceholder.typicode.com/users'

2. I want to filter the table content using a search box
Filtering is NOT case-insensitive
Filtering happens in real-time as the user types

3. I want to sort the table by clicking on column headers
Chevron up or down reflects the sort

*/
</script>

<template>
  <InputBlock>
    <template #label>
      <label for="user-search">Search users:</label>
    </template>
    <template #input>
      <input id="user-search" v-model="searchTerm" placeholder="Filter by name or email" />
    </template>
  </InputBlock>

  <Table
    :data="filteredData"
    :sort-key="sortKey"
    :sort-order="sortOrder"
    @handle-click="sortData"
  ></Table>
</template>
