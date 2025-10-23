<template>
  <div class="container py-4">
    <div class="decorative-card mb-3">
      <h2 class="mb-0">Students</h2>
      <p class="text-muted mb-0">Demonstrates: Class/Object binding, Form handling, Emitting events, Parent-Child communication, LocalStorage CRUD.</p>
    </div>

    <div class="row">
      <div class="col-md-5">
        <student-form :edit-student="editingStudent" @save="onSave" @cancel="onCancel" />
        <options-example />
      </div>
      <div class="col-md-7">
        <student-list :students="students" @edit="onEdit" @delete="onDelete" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import StudentForm from '../components/StudentForm.vue'
import StudentList from '../components/StudentList.vue'
import OptionsExample from '../components/OptionsExample.vue'

const STORAGE_KEY = 'unique_app_students_v2'

const students = ref([])
const editingStudent = ref(null)

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    students.value = raw ? JSON.parse(raw) : []
  } catch (e) {
    students.value = []
  }
}

function saveAll() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students.value))
}

onMounted(load)
watch(students, saveAll, { deep: true })

function onSave(student) {
  if (student.id) {
    const idx = students.value.findIndex(s => s.id === student.id)
    if (idx !== -1) students.value.splice(idx, 1, student)
  } else {
    // simple id
    student.id = Date.now().toString()
    students.value.push(student)
  }
  editingStudent.value = null
}

function onEdit(id) {
  const s = students.value.find(x => x.id === id)
  editingStudent.value = s ? JSON.parse(JSON.stringify(s)) : null
}

function onDelete(id) {
  const idx = students.value.findIndex(s => s.id === id)
  if (idx !== -1) students.value.splice(idx, 1)
}

function onCancel() {
  editingStudent.value = null
}

const __return = { students, editingStudent, onSave, onEdit, onDelete, onCancel }
for (const k in __return) window['__students_page_' + k] = __return[k]

const components = { StudentForm, StudentList, OptionsExample }
</script>

<style scoped></style>
