<template>
  <header
    :class="[
      'h-[60px] flex items-center justify-between px-4 z-10 relative',
      isHome ? '' : 'bg-white'
    ]"
  >
    <!-- Left: Page title -->
    <div class="navbar-left">
      <span :class="[isHome ? 'text-white' : 'text-[#223300]', 'text-lg font-bold whitespace-nowrap']">
        {{ pageTitle }}
      </span>
    </div>

    <!-- Right: Notification + Profile -->
    <div class="navbar-right flex items-center gap-4">
      <!-- Notification -->
      <div
        ref="notifBtnRef"
        class="relative"
        @click.stop="toggleNotif"
        tabindex="0"
        role="button"
      >
        <img
          src="/bell.png"
          alt="notif"
          class="h-6 w-6 cursor-pointer"
          :class="[isHome ? 'filter invert brightness-0' : '']"
        />
        <!-- Notification dropdown -->
        <div
          v-if="notifOpen"
          ref="notifRef"
          class="absolute right-0 mt-2 bg-white rounded-md shadow-lg py-2 min-w-[250px] z-50"
        >
          <p class="px-4 py-2 text-sm text-black text-center border-b">Notifikasi</p>
          <div class="max-h-60 overflow-y-auto">
            <p v-for="(notif, index) in notifications" :key="index"
              class="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 cursor-default">
              {{ notif }}
            </p>
            <p v-if="notifications.length === 0" class="px-4 py-2 text-sm text-gray-500 italic">
              Tidak ada notifikasi baru
            </p>
          </div>
        </div>
      </div>

      <div class="h-6 w-px bg-white"></div>

      <!-- Profile -->
      <div
        ref="profileBtnRef"
        class="relative"
        @click.stop="toggleDropdown"
        tabindex="0"
        role="button"
        :aria-expanded="dropdownOpen"
      >
        <span :class="[isHome ? 'text-white' : 'text-[#223300]', 'text-sm flex items-center gap-2 cursor-pointer']">
          <img src="/profil.png" alt="avatar" class="h-6 w-6 rounded-full" />
          <span v-if="showName">Amilin</span>
          <span class="text-xl ml-1">{{ dropdownOpen ? "▾" : "▸" }}</span>
        </span>

        <!-- Profile dropdown -->
        <div
          v-if="dropdownOpen"
          ref="dropdownRef"
          class="absolute right-0 mt-2 bg-white rounded-md shadow-lg py-2 min-w-[200px] z-50 user-dropdown"
        >
          <RouterLink
            to="/profile"
            class="flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
            @click="closeDropdown"
          >
            <img src="/profil.png" alt="profile" class="w-5 h-5 inline-block mr-2" /> My Profile
          </RouterLink>

          <RouterLink
            to="/help"
            class="flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
            @click="closeDropdown"
          >
            <img src="/bell.png" alt="help" class="w-5 h-5 inline-block mr-2" /> Notification
          </RouterLink>

          <RouterLink
            to="/help"
            class="border-b border-[#223300]/50 flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
            @click="closeDropdown"
          >
            <img src="/question.png" alt="help" class="w-5 h-5 inline-block mr-2" /> Help & Center
          </RouterLink>

          <button
            @click="handleLogout"
            class="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-black hover:bg-gray-100"
          >
            <img src="/logout.png" alt="logout" class="w-5 h-5 inline-block mr-2" /> Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";

const route = useRoute();
const router = useRouter();

const pageTitle = computed(() => route.meta.title || "");
const isHome = computed(() => route.path === "/");

const showName = ref(true);

// === PROFILE DROPDOWN ===
const dropdownOpen = ref(false);
const dropdownRef = ref(null);
const profileBtnRef = ref(null);

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};
const closeDropdown = () => {
  dropdownOpen.value = false;
};

// === NOTIF DROPDOWN ===
const notifOpen = ref(false);
const notifRef = ref(null);
const notifBtnRef = ref(null);
const notifications = ref([
  "Pengajuan dana zakat Anda telah diterima.",
  "Ada laporan baru yang perlu dicek.",
  "Sistem akan maintenance malam ini."
]);

const toggleNotif = () => {
  notifOpen.value = !notifOpen.value;
};

// === HANDLE OUTSIDE CLICK ===
const handleClickOutside = (e) => {
  const dr = dropdownRef.value;
  const btn = profileBtnRef.value;
  const nr = notifRef.value;
  const nb = notifBtnRef.value;

  // Tutup dropdown profile
  if (dropdownOpen.value && dr && !dr.contains(e.target) && !btn.contains(e.target)) {
    dropdownOpen.value = false;
  }

  // Tutup dropdown notifikasi
  if (notifOpen.value && nr && !nr.contains(e.target) && !nb.contains(e.target)) {
    notifOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

// === LOGOUT ===
const handleLogout = () => {
  closeDropdown();
  localStorage.removeItem("authUser");
  router.push("/login");
};
</script>

<style scoped>
@media (max-width: 640px) {
  header {
    padding-left: 12px;
    padding-right: 12px;
  }
  .navbar-left > span {
    font-size: 0.95rem;
  }
  .navbar-right img {
    width: 1.25rem;
    height: 1.25rem;
  }
}
</style>