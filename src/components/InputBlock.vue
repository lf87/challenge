<template>
  <div class="input-block">
    <slot name="label"></slot>
    <slot name="input"></slot>
  </div>
</template>

<style scoped>
.input-block {
  font-family: sans-serif;
  display: flex;
  position: relative;
  margin-bottom: 1rem;
}

:slotted(label) {
  margin-right: 0.5rem;
  display: flex;
  align-items: center;
}

:slotted(input) {
  font-family: sans-serif;
  font-size: 16px;
  padding-top: 0.25em;
  padding-right: 0.5em;
  padding-bottom: 0.25em;
  padding-left: 0.5em;
}
</style>
