<script setup lang="ts">
import type { Table } from '../../types/component'

const props = defineProps<Table>()

const emit = defineEmits<{
  (e: 'handle-click', value: string): void
}>()

const handleClick = (value: string) => {
  emit('handle-click', value)
}
</script>

<template>
  <table class="table">
    <thead>
      <tr>
        <th :class="{ active: props.sortKey === 'name' }" @click="handleClick('name')">
          Name
          <span :class="['arrow', props.sortKey === 'name' ? props.sortOrder : 'desc']"></span>
        </th>
        <th :class="{ active: props.sortKey === 'email' }" @click="handleClick('email')">
          Email
          <span :class="['arrow', props.sortKey === 'email' ? props.sortOrder : 'desc']"></span>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in props.data" :key="item.email">
        <td>
          {{ item.name }}
        </td>
        <td>
          {{ item.email }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.table {
  font-family: sans-serif;
  border: 2px solid #42b983;
  border-radius: 3px;
  background-color: #fff;
}

th {
  background-color: #42b983;
  color: rgba(255, 255, 255, 0.66);
  cursor: pointer;
  user-select: none;
  text-align: left;
}

td {
  background-color: #f9f9f9;
}

th,
td {
  min-width: 120px;
  padding: 10px 20px;
}

th.active {
  color: #fff;
}

th.active .arrow {
  opacity: 1;
}

.arrow {
  display: inline-block;
  vertical-align: middle;
  width: 0;
  height: 0;
  margin-left: 5px;
  opacity: 0.66;
}

.arrow.asc {
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 4px solid #fff;
}

.arrow.desc {
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4px solid #fff;
}
</style>
