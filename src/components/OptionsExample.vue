<template>
  <div class="card mt-3 fade-in">
    <div class="card-body">
      <h5 class="card-title">Options API Example</h5>
      <p class="card-text">This small counter is written with the Options API (contrast with Composition API used elsewhere).</p>
      <div class="d-flex gap-2 align-items-center">
        <button class="btn btn-sm btn-outline-primary" @click="decrement">-</button>
        <h4 class="mb-0 px-3">{{ count }}</h4>
        <button class="btn btn-sm btn-outline-primary" @click="increment">+</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OptionsExample',
  data() {
    return { count: 0 }
  },
  methods: {
    increment() { this.count++ },
    decrement() { this.count-- }
  }
}
</script>

<style scoped>
.card { border-radius: 10px; }
</style>
