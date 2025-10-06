<template>
  <aside
    :class="[
      collapsed ? 'w-20' : 'w-72',
      'h-screen flex flex-col bg-white text-black transition-all duration-300 relative overflow-visible'
    ]"
  >
    <!-- HEADER -->
    <div
      class="flex items-center gap-3 px-4 py-3 border-b border-[#223300]/50 flex-shrink-0 relative"
    >
      <img src="/logo.png" alt="Logo" class="h-8 w-10" />
      <div v-if="!collapsed" class="text-black text-sm leading-tight">
        <div>SMART</div>
        <p class="font-semibold text-sm -mt-1">ZISWAF</p>
      </div>

      <!-- Toggle button -->
      <button
        @click="toggleSidebar"
        aria-label="Toggle sidebar"
        class="absolute -right-3 top-1/2 transform -translate-y-1/2 bg-[#223300] text-white w-6 h-6 border border-white rounded-full flex items-center justify-center shadow-md hover:bg-[#4B5D16] transition"
      >
        <span v-if="collapsed">›</span>
        <span v-else>‹</span>
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto px-2 py-3">
      <!-- Dashboard -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 p-2 rounded-md cursor-pointer"
        :class="route.path === '/' ? activeParentClass : inactiveParentClass"
      >
        <img src="/beranda.png" alt="home" class="h-6 w-6" />
        <span v-if="!collapsed" class="text-sm">Beranda</span>
      </RouterLink>

      <!-- Dynamic sections -->
      <div v-for="(section, index) in menuSections" :key="section.label" class="mt-1">
        <!-- Parent -->
        <div
          role="button"
          tabindex="0"
          @click="toggleSubmenu(index)"
          @keyup.enter="toggleSubmenu(index)"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer select-none"
          :class="isParentActive(section) ? activeParentClass : inactiveParentClass"
        >
          <template v-if="section.icon && section.icon.match(/\.(png|svg)$/)">
            <img :src="section.icon" class="h-6 w-6" />
          </template>
          <template v-else>
            <span class="text-xl min-w-6">{{ section.icon }}</span>
          </template>

          <span v-if="!collapsed" class="text-sm">{{ section.label }}</span>

          <img
            v-if="!collapsed"
            :src="openSubmenus[index] ? '/arrow-up.png' : '/arrow-down.png'"
            class="h-4 w-4 ml-auto"
            alt="toggle"
          />
        </div>

        <!-- Children list -->
        <div
          v-show="openSubmenus[index] && !collapsed"
          class="ml-6 pl-3 border-l-2 border-[#223300]/30 mt-1 flex flex-col gap-1 transition-all"
        >
          <RouterLink
            v-for="item in section.children"
            :key="item.label"
            :to="item.to"
            class="relative flex items-center gap-2 pl-3 py-2 rounded-md text-sm"
            :class="route.path.startsWith(item.to) ? activeChildClass : inactiveChildClass"
          >
            <span
              v-if="route.path.startsWith(item.to)"
              class="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#223300]"
              aria-hidden="true"
            ></span>

            <template v-if="item.icon && item.icon.match(/\.(png|svg)$/)">
              <img :src="item.icon" class="h-5 w-5" />
            </template>
            <span>{{ item.label }}</span>
          </RouterLink>
        </div>
      </div>

      <!-- Static links -->
      <div class="mt-1">
        <RouterLink
          to="/laporan"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer"
          :class="route.path === '/laporan' ? activeParentClass : inactiveParentClass"
        >
          <img src="/laporan.png" class="h-6 w-6" alt="laporan" />
          <span v-if="!collapsed" class="text-sm">Laporan</span>
        </RouterLink>

        <RouterLink
          to="/Wizard"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer"
          :class="route.path === '/Wizard' ? activeParentClass : inactiveParentClass"
        >
          <img src="/burger.png" class="h-6 w-6" alt="Wizard" />
          <span v-if="!collapsed" class="text-sm">Wizard</span>
        </RouterLink>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const collapsed = ref(true);
const openSubmenus = reactive({});

// Classes
const activeParentClass = "bg-[#223300] text-white font-semibold";
const inactiveParentClass = "text-[#223300]/70 hover:bg-[#223300]/50 hover:text-white";
const activeChildClass = "bg-[#223300]/50 text-black";
const inactiveChildClass = "text-[#223300]/70 hover:bg-[#223300]/50 hover:text-white";

// Data menu
const menuSections = [
  {
    icon: "/data.png",
    label: "Data Master",
    children: [
      { label: "Data Masjid", to: "/dataMaster/dataMasjid" },
      { label: "Data Umat", to: "/dataMaster/dataUmat" },
      { label: "Jenis Kurban", to: "/dataMaster/jenisKurban" },
      { label: "Cluster/Wilayah", to: "/dataMaster/cluster" },
    ],
  },
  {
    icon: "/zakat.png",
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
    icon: "/kurban.png",
    label: "Manajemen Kurban",
    children: [
      { label: "Daftar Kurban", to: "/manajemenKurban/kurban" },
      { label: "Distribusi Kurban", to: "/manajemenKurban/distKurban" },
      { label: "Laporan Kegiatan", to: "/manajemenKurban/laporanKurban" },
    ],
  },
  {
    icon: "/catatan.png",
    label: "Catatan",
    children: [
      { label: "Catatan Pengeluaran", to: "/catatan/pengeluaran" },
      { label: "Kategori Pengeluaran", to: "/catatan/kategori" },
    ],
  },
  {
    icon: "/setting.png",
    label: "Pengaturan",
    children: [
      { label: "Pengaturan Bahasa Aplikasi", to: "/pengaturan/bahasa" },
      { label: "Pengaturan Pencatatan", to: "/pengaturan/pengCatatan" },
    ],
  },
];

// Toggle sidebar collapse/expand
const toggleSidebar = () => {
  collapsed.value = !collapsed.value;

  if (collapsed.value) {
    for (const k in openSubmenus) openSubmenus[k] = false;
  }
};

// Toggle submenu
const toggleSubmenu = (index) => {
  if (collapsed.value) collapsed.value = false; // buka sidebar kalau sedang collapse
  openSubmenus[index] = !openSubmenus[index];
};

// Parent aktif kalau salah satu child aktif
const isParentActive = (section) => {
  return section.children.some((child) => route.path.startsWith(child.to));
};

onMounted(() => {
  menuSections.forEach((section, index) => {
    if (isParentActive(section)) {
      openSubmenus[index] = true;
      collapsed.value = false; 
    }
  });
});

watch(
  () => route.path,
  (newPath) => {
    menuSections.forEach((section, index) => {
      if (section.children.some((c) => newPath.startsWith(c.to))) {
        openSubmenus[index] = true;
        collapsed.value = false;
      } else {
        openSubmenus[index] = false;
      }
    });
  }
);
</script>
