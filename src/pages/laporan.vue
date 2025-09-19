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
      <div class="flex bg-gray-100 rounded-lg p-1">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="currentTab = tab"
          :class="[
            'px-4 py-2 rounded-md font-medium transition',
            currentTab === tab
              ? 'bg-white shadow text-green-700'
              : 'text-gray-600 hover:text-green-700'
          ]"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Action Buttons -->
       <div class="flex items-center justify-between p-4 border-b">
          <input
            type="text"
            placeholder="Cari"
            class="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg hover:bg-gray-300">
          <span class="material-icons text-base">filter_alt</span>
          Filter
        </button>
        </div>
      <div class="flex gap-2 mt-2 sm:mt-0">
        <button class="flex items-center gap-2 bg-[#F2B635] text-white px-4 py-2 rounded-lg shadow-lg hover:bg-yellow-600">
          Arsip Data Asnaf
        </button>
        <button class="flex items-center gap-2 border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg shadow-lg hover:border-grey">
          Export
        </button>
      </div>
    </div>

    <!-- Tab Content -->
    <div class="bg-white shadow rounded-xl overflow-hidden">
      <!-- Tab 1: Muzakki -->
      <div v-if="currentTab === 'Laporan Data Muzakki'">
        <TableComponent :title="'Data Muzakki'" />
      </div>

      <!-- Tab 2: Zakat Non Fitrah -->
      <div v-else-if="currentTab === 'Laporan Data Zakat Non Fitrah'">
        <!-- Data Pertahun -->
        <h3 class="px-4 pt-4 font-semibold text-gray-700">Data Pertahun</h3>
        <TablePertahun />

        <!-- Data Non Fitrah -->
        <TableComponent :title="'Data Non Fitrah'" />
      </div>

      <!-- Tab 3: Asnaf -->
      <div v-else-if="currentTab === 'Laporan Data Asnaf'">
        <div class="p-6 text-gray-500">📑 Data Asnaf akan tampil di sini</div>
      </div>

      <!-- Tab 4: Cluster -->
      <div v-else-if="currentTab === 'Laporan Data Cluster'">
        <div class="p-6 text-gray-500">🏘️ Data Cluster akan tampil di sini</div>
      </div>

      <!-- Tab 5: Pembayaran -->
      <div v-else-if="currentTab === 'Laporan Data Pembayaran Zakat'">
        <div class="p-6 text-gray-500">💰 Data Pembayaran Zakat akan tampil di sini</div>
      </div>
    </div>
</template>

<script setup>
import { ref, defineComponent } from 'vue'

// tabs
const tabs = [
  'Laporan Data Muzakki',
  'Laporan Data Zakat Non Fitrah',
  'Laporan Data Asnaf',
  'Laporan Data Cluster',
  'Laporan Data Pembayaran Zakat',
]
const currentTab = ref('Laporan Data Muzakki')

// Komponen TableComponent
const TableComponent = defineComponent({
  props: ['title'],
  template: `
    <div>
      <h3 class="px-4 pt-4 font-semibold text-gray-700">{{ title }}</h3>
      <div class="overflow-x-auto mt-2">
        <table class="w-full border-collapse text-sm">
          <thead>
            <tr class="bg-green-800 text-white">
              <th class="px-4 py-2 text-left">No</th>
              <th class="px-4 py-2 text-left">Nama Kepala Keluarga</th>
              <th class="px-4 py-2 text-left">Alamat</th>
              <th class="px-4 py-2 text-left">Cluster</th>
              <th class="px-4 py-2 text-left">Blok</th>
              <th class="px-4 py-2 text-left">Jumlah Jiwa</th>
              <th class="px-4 py-2 text-left">Zakat Uang</th>
              <th class="px-4 py-2 text-left">Zakat Beras</th>
              <th class="px-4 py-2 text-left">Zakat Mal</th>
              <th class="px-4 py-2 text-left">Infaq/Shoadaqoh/Wakaf Uang</th>
              <th class="px-4 py-2 text-left">Infaq/Shoadaqoh/Wakaf Beras</th>
              <th class="px-4 py-2 text-left">Total Uang</th>
              <th class="px-4 py-2 text-left">Total Beras</th>
              <th class="px-4 py-2 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="odd:bg-white even:bg-gray-50">
              <td class="px-4 py-2">1</td>
              <td class="px-4 py-2">Lina</td>
              <td class="px-4 py-2">Bandung</td>
              <td class="px-4 py-2">M10</td>
              <td class="px-4 py-2">2</td>
              <td class="px-4 py-2">2</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td class="px-4 py-2 flex justify-center gap-2">
                <button class="p-2 bg-green-100 rounded-full hover:bg-green-200">
                  <span class="material-icons text-green-700 text-sm">visibility</span>
                </button>
                <button class="p-2 bg-red-100 rounded-full hover:bg-red-200">
                  <span class="material-icons text-red-700 text-sm">delete</span>
                </button>
              </td>
            </tr>
          </tbody>
          <tfoot class="bg-gray-100 font-semibold">
            <tr>
              <td class="px-4 py-2 text-center" colspan="5">JUMLAH</td>
              <td class="px-4 py-2">2</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td class="px-4 py-2">Rp0</td>
              <td class="px-4 py-2">0 Kg</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div class="flex items-center justify-between px-4 py-3 border-t text-sm">
        <p>Halaman 1 dari 10</p>
        <div class="flex items-center gap-2">
          <button class="px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300">&laquo;</button>
          <button class="px-3 py-1 rounded-full bg-green-700 text-white">1</button>
          <button class="px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300">2</button>
          <button class="px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300">&raquo;</button>
        </div>
      </div>
    </div>
  `
})

// Komponen TablePertahun
const TablePertahun = defineComponent({
  template: `
    <div class="overflow-x-auto mt-2">
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-green-800 text-white">
            <th class="px-4 py-2 text-left">No</th>
            <th class="px-4 py-2 text-left">Tahun</th>
            <th class="px-4 py-2 text-left">Jumlah Keluarga</th>
            <th class="px-4 py-2 text-left">Total Uang Infaq/Shoadaqoh/Wakaf</th>
            <th class="px-4 py-2 text-left">Total Beras Infaq</th>
            <th class="px-4 py-2 text-left">Total Uang Keseluruhan</th>
            <th class="px-4 py-2 text-left">Total Beras Keseluruhan</th>
          </tr>
        </thead>
        <tbody>
          <tr class="odd:bg-white even:bg-gray-50">
            <td class="px-4 py-2">1</td>
            <td class="px-4 py-2">2025</td>
            <td class="px-4 py-2">1</td>
            <td class="px-4 py-2">Rp2</td>
            <td class="px-4 py-2">0 Kg</td>
            <td class="px-4 py-2">Rp0</td>
            <td class="px-4 py-2">0 Kg</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
</script>
