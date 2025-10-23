<template>
  <div class="card fade-in">
    <div class="card-body">
      <h5 class="card-title">{{ isEdit ? 'Edit' : 'Add' }} Student</h5>
      <form @submit.prevent="submit">
        <div class="form-grid mb-3">
          <div>
            <label class="form-label">Name</label>
            <input v-model="local.name" type="text" class="form-control" required />
          </div>
          <div>
            <label class="form-label">Email</label>
            <input v-model="local.email" type="email" class="form-control" required />
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label">Course</label>
          <input v-model="local.course" type="text" class="form-control" />
        </div>

        <div class="d-flex gap-2">
          <button :class="['btn', 'btn-accent']" type="submit">{{ isEdit ? 'Update' : 'Add' }}</button>
          <button class="btn btn-outline-secondary" type="button" @click="$emit('cancel')">Cancel</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StudentForm',
  props: {
    editStudent: { type: Object, default: null }
  },
  data() {
    return {
      local: this.editStudent ? { ...this.editStudent } : { name: '', email: '', course: '' }
    }
  },
  computed: {
    isEdit() {
      return !!(this.local && this.local.id)
    }
  },
  watch: {
    editStudent(newVal) {
      this.local = newVal ? { ...newVal } : { name: '', email: '', course: '' }
    }
  },
  methods: {
    submit() {
      this.$emit('save', { ...this.local })
      this.local = { name: '', email: '', course: '' }
    }
  }
}
</script>

<style scoped>
.card { transition: box-shadow .15s ease-in-out; }
.card:hover { box-shadow: 0 8px 20px rgba(0,0,0,.08); }
</style>
