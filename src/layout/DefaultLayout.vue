<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar navigation -->
    <Sidebar />

    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top navigation bar -->
      <Navbar />

      <!-- Main content area -->
      <main class="flex-1 p-4 overflow-y-auto">
        <router-view />
      </main>
      <!-- Footer -->
    </div>

    <div class="flex h-screen overflow-hidden">
      <Wizard />
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'
</script>