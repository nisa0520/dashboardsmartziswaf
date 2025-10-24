<template>
  <aside
    :class="[collapsed ? 'w-20' : 'w-72', 'h-screen flex flex-col bg-white text-black transition-all duration-300 relative overflow-visible']"
  >
    <!-- HEADER -->
    <div class="flex items-center gap-3 px-4 py-3 border-b border-[#223300]/50 flex-shrink-0 relative">
      <div
        class="flex items-center w-full"
        :class="collapsed ? 'justify-center' : 'justify-start pl-3'"
      >
        <img src="/logo.png" alt="Logo" class="h-8 w-10" />
        <div v-if="!collapsed" class="ml-2 text-black text-sm leading-tight">
          <div>SMART</div>
          <p class="font-semibold text-sm -mt-1">ZISWAF</p>
        </div>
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

    <!-- NAVIGATION -->
    <nav class="flex-1 overflow-y-auto px-2 py-3">
      <!-- Dashboard -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 p-2 rounded-md cursor-pointer justify-start"
        :class="route.path === '/' ? activeParentClass : inactiveParentClass"
      >
        <div
          class="flex justify-center items-center w-10 h-10"
          :class="route.path === '/' ? 'icon-active' : 'icon-normal'"
        >
          <img src="/beranda.png" alt="home" class="h-6 w-6" />
        </div>
        <span v-if="!collapsed" class="text-sm">Beranda</span>
      </RouterLink>

      <!-- Dynamic Sections -->
      <div v-for="(section, index) in menuSections" :key="section.label" class="mt-1">
        <!-- Parent -->
        <div
          role="button"
          tabindex="0"
          @click="toggleSubmenu(index)"
          @keyup.enter="toggleSubmenu(index)"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer select-none justify-start"
          :class="isParentActive(section) ? activeParentClass : inactiveParentClass"
        >
          <div
            class="flex justify-center items-center w-10 h-10"
            :class="isParentActive(section) ? 'icon-active' : 'icon-normal'"
          >
            <img :src="section.icon" class="h-6 w-6" />
          </div>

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
          v-show="openSubmenus[index]"
          class="ml-6 pl-3 border-l-2 border-[#223300]/30 mt-1 flex flex-col gap-1 transition-all"
          :class="collapsed ? 'ml-3 pl-2' : 'ml-6 pl-3'"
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

            <div
              class="flex justify-center items-center w-8"
              :class="route.path.startsWith(item.to) ? 'icon-active' : 'icon-normal'"
            >
              <img :src="item.icon || '/dot.png'" class="h-4 w-4" />
            </div>

            <span v-if="!collapsed">{{ item.label }}</span>
          </RouterLink>
        </div>
      </div>

      <!-- Static Links -->
      <div class="mt-1">
        <RouterLink
          to="/laporan"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer justify-start"
          :class="route.path === '/laporan' ? activeParentClass : inactiveParentClass"
        >
          <div
            class="flex justify-center items-center w-10 h-10"
            :class="route.path === '/laporan' ? 'icon-active' : 'icon-normal'"
          >
            <img src="/laporan.png" class="h-6 w-6" alt="laporan" />
          </div>
          <span v-if="!collapsed" class="text-sm">Laporan</span>
        </RouterLink>

        <RouterLink
          to="/Wizard"
          class="flex items-center gap-3 p-2 rounded-md cursor-pointer justify-start"
          :class="route.path === '/Wizard' ? activeParentClass : inactiveParentClass"
        >
          <div
            class="flex justify-center items-center w-10 h-10"
            :class="route.path === '/Wizard' ? 'icon-active' : 'icon-normal'"
          >
            <img src="/burger.png" class="h-6 w-6" alt="Wizard" />
          </div>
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

// CLASS STYLE
const activeParentClass = "bg-[#223300] text-white font-semibold";
const inactiveParentClass = "text-[#223300]/70 hover:bg-[#223300]/50 hover:text-white";
const activeChildClass = "bg-[#223300]/50 text-black";
const inactiveChildClass = "text-[#223300]/70 hover:bg-[#223300]/50 hover:text-white";

// MENU DATA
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
      { label: "Bahasa Aplikasi", to: "/pengaturan/bahasa" },
      { label: "Pencatatan", to: "/pengaturan/pengCatatan" },
    ],
  },
];

// TOGGLE SIDEBAR
const toggleSidebar = () => {
  collapsed.value = !collapsed.value;
  if (collapsed.value) {
    for (const k in openSubmenus) openSubmenus[k] = false;
  }
};

// TOGGLE SUBMENU
const toggleSubmenu = (index) => {
  if (collapsed.value) collapsed.value = false;
  openSubmenus[index] = !openSubmenus[index];
};

// ACTIVE CHECK
const isParentActive = (section) => {
  return section.children.some((child) => route.path.startsWith(child.to));
};

// AUTO OPEN ACTIVE
onMounted(() => {
  menuSections.forEach((section, index) => {
    if (isParentActive(section)) {
      openSubmenus[index] = true;
      collapsed.value = false;
    }
  });
});

// WATCH ROUTE CHANGES
watch(
  () => route.path,
  (newPath) => {
    menuSections.forEach((section, index) => {
      if (section.children.some((c) => newPath.startsWith(c.to))) {
        openSubmenus[index] = true;
      }
    });
  }
);
</script>

<style scoped>
.icon-active img {
  filter: brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg);
}

.icon-normal img {
  filter: none;
}
</style>