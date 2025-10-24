<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Laporan</p>
    </div>
  </div>

  <!-- Tabs -->
  <div class="flex flex-wrap items-center justify-between mb-4">
    <!-- Tab Menu -->
    <div class="flex bg-[#E9E9E9] rounded-lg p-1">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="currentTab = tab"
        :class="[
          'px-4 py-2 rounded-md font-medium transition',
          currentTab === tab
            ? 'bg-white shadow-lg text-[#223300]'
            : 'text-black/60 hover:text-[#223300]'
        ]"
      >
        {{ tab }}
      </button>
    </div>

  </div>

  <!-- Tab Content -->
  <div class="bg-white shadow rounded-xl overflow-hidden p-6">
    <laporanMuzakki v-if="currentTab === 'Laporan Data Muzakki'" />
    <laporanNonFi v-else-if="currentTab === 'Laporan Data Zakat Non Fitrah'" />
    <laporanAsnaf v-else-if="currentTab === 'Laporan Data Asnaf'" />
    <laporanCluster v-else-if="currentTab === 'Laporan Data Cluster'" />
    <laporanZakat v-else-if="currentTab === 'Laporan Data Pembayaran Zakat'" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import laporanMuzakki from './laporanMuzakki.vue'
import laporanNonFi from './laporanNonFi.vue'
import laporanAsnaf from './laporanAsnaf.vue'
import laporanCluster from './laporanCluster.vue'
import laporanZakat from './laporanZakat.vue'

const tabs = [
  'Laporan Data Muzakki',
  'Laporan Data Zakat Non Fitrah',
  'Laporan Data Asnaf',
  'Laporan Data Cluster',
  'Laporan Data Pembayaran Zakat',
]
const currentTab = ref('Laporan Data Muzakki')
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>