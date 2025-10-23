<template>
  <div class="container py-4">
    <h2>API Demo</h2>
    <p class="text-muted">Fetches a list of posts from JSONPlaceholder and shows a small Options API component below.</p>

    <div>
      <button class="btn btn-primary mb-3" @click="fetchPosts">Fetch Posts</button>
      <div v-if="loading">Loading...</div>
      <ul class="list-group">
        <li v-for="post in posts" :key="post.id" class="list-group-item">
          <strong>{{ post.title }}</strong>
          <p>{{ post.body }}</p>
        </li>
      </ul>
    </div>

    <hr />

    <options-example />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OptionsExample from '../components/OptionsExample.vue'

const posts = ref([])
const loading = ref(false)

async function fetchPosts() {
  loading.value = true
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    posts.value = await res.json()
  } finally {
    loading.value = false
  }
}
</script>

<style scoped></style>
