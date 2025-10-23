<script setup>
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-custom shadow-sm">
    <div class="container">
      <a class="navbar-brand" href="#">Unique App #2</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav mx-auto align-items-center nav-actions justify-content-center">
          <li class="nav-item">
            <router-link class="btn btn-accent btn-sm" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="btn btn-outline-secondary btn-sm" to="/students">Students</router-link>
          </li>
          <li class="nav-item">
            <router-link class="btn btn-outline-primary btn-sm" to="/api">API Demo</router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <main class="container">
    <section class="app-hero mt-4">
      <div class="row align-items-center">
        <div class="col-md-8">
          <h1 class="h3">Students CRUD — UNIQUE Application NO 2</h1>
          <p class="text-muted">A small demo showing class bindings, forms, emits, parent-child communication, fetch, routing, Options vs Composition APIs, and localStorage CRUD.</p>
        </div>
        <div class="col-md-4 text-md-end">
          <small class="text-muted">October 2025</small>
        </div>
      </div>
    </section>

    <section class="mt-4">
      <router-view />
    </section>

    <footer class="footer">
      <div class="container">
        <small>Built with Bootstrap · LocalStorage demo</small>
      </div>
    </footer>
  </main>
</template>

<style scoped>
.app-hero h1{ color: var(--brand); }
.app-hero p{ margin-bottom: 0; }
</style>
