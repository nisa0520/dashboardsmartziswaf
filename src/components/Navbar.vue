<template>
  <header
    class="h-[60px] flex items-center justify-between flex-wrap"
  >
    <div class="navbar-left">
      <span class="text-lg font-bold text-currentColor whitespace-nowrap">{{
        pageTitle
      }}</span>
    </div>
    <div class="relative left-40" @click="toggleDropdown">
      
      <span>Notification</span>
    </div>
    <div class="navbar-right">
      <div class="relative cursor-pointer" @click="toggleDropdown">
        <span
          class="text-sm text-white flex items-center gap-5 whitespace-nowrap"
        >
          👤 Amilin
          <span class="text-xl ml-1">{{ dropdownOpen ? "▾" : "▸" }}</span>
        </span>
        <div
          v-if="dropdownOpen"
          class="absolute right-6 top-[120%] bg-white rounded-md shadow-lg py-2 min-w-[200px] z-10"
        >
          <a
            href="profile"
            class="flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
          >    
            <span class="text-base"><img src="profil.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span> My Profile
          </a>
          <a
            href="#"
            class="flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
          >
            <span class="text-base"><img src="bell.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>
           Notification
          </a>
          <a
            href="#"
            class="border-b border-[#223300]/50 flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
          >
            <span class="text-base"><img src="question.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>
           Help & Center
          </a>
          <a
            href="#"
            class="flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
          >
            <span class="text-base"><img src="logout.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>
           Logout
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const pageTitle = computed(() => {
  return route.meta.title || "";
});

const dropdownOpen = ref(false);

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};

window.addEventListener("click", (e) => {
  const dropdown = document.querySelector(".user-dropdown");
  if (dropdown && !dropdown.contains(e.target)) {
    dropdownOpen.value = false;
  }
});
</script>

<style scoped>
/* Responsive tweaks */
@media (max-width: 600px) {
  header {
    @apply flex-col items-start h-auto p-2;
  }
  .navbar-left,
  .navbar-right {
    @apply w-full mb-2;
  }
  .navbar-left > span {
    @apply text-base;
  }
  .navbar-right span {
    @apply text-sm;
  }
  .navbar-right .absolute {
    @apply top-full;
  }
}
</style>