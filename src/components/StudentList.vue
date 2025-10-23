<template>
  <div>
    <div class="mb-2 d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Student List</h5>
      <small class="text-muted">{{ students.length }} total</small>
    </div>
    <div class="list-group">
      <div v-for="s in students" :key="s.id" class="list-group-item mb-2 decorative-card student-card">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <strong>{{ s.name }}</strong>
            <div><small class="text-muted">{{ s.email }}</small></div>
            <div><small class="muted-small">Course: {{ s.course || '—' }}</small></div>
          </div>
          <div class="d-flex flex-column gap-2">
            <button class="btn btn-sm btn-outline-primary" @click="$emit('edit', s.id)">Edit</button>
            <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', s.id)">Delete</button>
          </div>
        </div>
      </div>
      <div v-if="students.length === 0" class="list-group-item text-muted">No students yet.</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StudentList',
  props: { students: { type: Array, default: () => [] } }
}
</script>

<style scoped></style>
