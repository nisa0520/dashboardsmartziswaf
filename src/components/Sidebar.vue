<template>
  <aside
    :class="[
      'h-screen p-4 flex flex-col transition-all duration-300 relative',
      collapsed ? 'w-20' : 'w-70',
      'bg-white text-black overflow-y-auto'
    ]"
  >
    <!-- Sidebar header -->
    <div class="flex items-center gap-3 mb-4 relative">
      <img src="/logo.png" alt="Logo" class="h-8 w-16" />
      <span v-if="!collapsed" class="font-semibold text-[#223300]">SMART ZISWAF</span>

      <!-- Toggle Button bulat hijau -->
      <button
        @click="toggleSidebar"
        class="absolute -right-3 top-1/2 transform -translate-y-1/2 
               bg-[#223300] text-white w-6 h-6 rounded-full flex items-center justify-center 
               shadow-md hover:bg-green-600 transition">
        <span v-if="collapsed">›</span>
        <span v-else>‹</span>
      </button>
    </div>

    <!-- Menu -->
    <nav class="flex flex-col gap-2 border-b">
      <!-- Dashboard Link -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 hover:bg-[#4B5D16]"
        exact-active-class="bg-[#223300] text-white font-semibold"
      >
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 20 20"
             fill="white"
             class="h-6 w-6 text-inherit">
          <path fill-rule="evenodd"
                d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                clip-rule="evenodd" />
        </svg>
        <span v-if="!collapsed" class="text-sm">Beranda</span>
      </RouterLink>

      <!-- Dynamic Sections -->
      <template v-for="(section, index) in menuSections" :key="index">
        <div
          class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 hover:bg-[#223300] hover:text-white cursor-pointer"
          @click="toggleSubmenu(index)"
        >
          <span class="text-xl min-w-6">{{ section.icon }}</span>
          <span v-if="!collapsed" class="text-sm">{{ section.label }}</span>
          <span
            v-if="!collapsed"
            class="ml-auto text-sm leading-none"
          >
            {{ openSubmenus[index] ? "▾" : "▸" }}
          </span>
        </div>

        <div
          v-if="openSubmenus[index] && !collapsed"
          class="ml-8 flex flex-col gap-1"
        >
          <RouterLink
            v-for="item in section.children"
            :key="item.label"
            :to="item.to"
            class="flex items-center gap-2 p-1 rounded-md text-sm text-[#223300]/50 hover:bg-[#223300] hover:text-white"
            exact-active-class="bg-[#223300] text-white font-semibold"
          >
            <span class="text-lg min-w-6 text-center">{{ item.icon }}</span>
            {{ item.label }}
          </RouterLink>
        </div>
      </template>

      <!-- Settings Link -->
      <RouterLink
        to="/laporan"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 font-medium hover:bg-[#223300] hover:text-white"
        exact-active-class="bg-[#223300] text-white font-semibold"
      >
        <span class="text-xl min-w-6 text-center">⚙️</span>
        <span v-if="!collapsed" class="text-sm">Laporan</span>
      </RouterLink>

      <RouterLink
        to="/Wizard"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 font-medium hover:bg-[#223300] hover:text-white"
        exact-active-class="bg-[#223300] text-white font-semibold"
      >
        <span class="text-xl min-w-6 text-center">⚙️</span>
        <span v-if="!collapsed" class="text-sm">Laporan</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink, useRoute } from "vue-router";

const route = useRoute();
const collapsed = ref(true);
const openSubmenus = ref({});

// Toggle sidebar collapse/expand
const toggleSidebar = () => {
  collapsed.value = !collapsed.value;
  if (collapsed.value) openSubmenus.value = {};
};

// Toggle submenu manually
const toggleSubmenu = (index) => {
  if (collapsed.value) collapsed.value = false;
  openSubmenus.value[index] = !openSubmenus.value[index];
};

// Menu config
const menuSections = [
  {
    icon: "",
    label: "Data Master",
    children: [
      { label: "Data Masjid", to: "/dataMaster/dataMasjid" },
      { label: "Data Umat", to: "/dataMaster/dataUmat" },
      { label: "Jenis Kurban", to: "/dataMaster/jenisKurban" },
      { label: "Clsuter/Wilayah", to: "/dataMaster/cluster" },
    ],
  },
  {
    icon: "🔐",
    label: "Manajemen Zakat",
    children: [
      { label: "Kelola Zakat Fitrah", to: "/manajemenZakat/kelolaZakat" },
      { label: "Data Mustahik", to: "/manajemenZakat/mustahik" },
      { label: "Perhitungan Kalkulasi", to: "/manajemenZakat/hitKalkulasi" },
      { label: "Kalkulasi Pembagian", to: "/manajemenZakat/kalPembagi" },
      { label: "Distribusi Zakat", to: "/manajemenZakat/distZakat" },
    ],
  },
  {
    icon: "🔐",
    label: "Manajemen Kurban",
    children: [
      { label: "Daftar Kurban", to: "/manajemenKurban/kurban" },
      { label: "Distribusi Kurban", to: "/manajemenKurban/distKurban" },
      { label: "Laporan Kegiatan", to: "/manajemenKurban/laporanKurban" },
    ],
  },
  {
    icon: "🔐",
    label: "Catatan",
    children: [
      { label: "Catatan Pengeluaran", to: "/catatan/pengeluaran" },
      { label: "Kategori Pengeluaran", to: "/catatan/kategori" },
    ],
  },
  {
    icon: "📊",
    label: "Pengaturan",
    children: [
      { label: "Pengaturan Bahasa Aplikasi", to: "/pengaturan/bahasa" },
      { label: "Pengaturan Pencatatan", to: "/pengaturan/pengCatatan" },
    ],
  },
];

// Auto-open submenu if current route matches a submenu item
onMounted(() => {
  menuSections.forEach((section, index) => {
    if (section.children.some((child) => route.path.startsWith(child.to))) {
      openSubmenus.value[index] = true;
      collapsed.value = false;
    }
  });
});
</script>
