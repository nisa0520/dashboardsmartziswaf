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

    <!-- Action Buttons -->
    <div class="flex items-center justify-between p-4 space-x-3">
      <div class="relative w-64">
      <input
      type="text"
      placeholder="Cari"
      class="w-full rounded-lg px-4 pr-10 py-2 focus:ring-2 focus:ring-[#223300] outline-none shadow-lg"
    />
    <!-- Ikon Search -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
    </div>

      <!-- Tombol Filter -->
        <div class="relative">
          <button
            @click="showFilter = !showFilter"
            class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-bold hover:bg-[#D9D9D9]"
          >
            <img src="/filter.png" alt="filter" class="w-5 h-5" />
            <span>Filter</span>
          </button>

          <!-- Popup Filter -->
          <transition name="fade">
            <div
              v-if="showFilter"
              class="absolute top-12 right-0 bg-white shadow-xl border border-gray-200 rounded-xl p-4 w-72 z-50"
            >
              <div class="flex justify-between items-center mb-2">
                <h3 class="font-semibold text-[#223300]">Filter</h3>
              </div>

              <div class="space-y-4">
                <!-- Date Range -->
                <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Tanggal</p>
                  <div class="flex items-center space-x-2">
                    <input type="date" class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.from" />
                    <span class="text-gray-500 text-xs">to</span>
                    <input type="date" class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.to" />
                  </div>
                </div>

                <!-- Status -->
                <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Cluster</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">Bandung</option>
                    <option value="aktif">Banjaran</option>
                    <option value="nonaktif">Baleendah</option>
                  </select>
                </div>

                <!-- Tahun -->
                 <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Tahun</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">2025</option>
                    <option value="aktif">2024</option>
                    <option value="nonaktif">2023</option>
                  </select>
                </div>

                <!-- Tipe Zakat -->
                  <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Semua</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">Fitrah</option>
                    <option value="aktif">Non Fitrah</option>
                  </select>
                </div>

                <!-- Tombol Apply -->
                <div class="flex justify-between mt-4">
                  <button
                    @click="resetFilter"
                    class="px-4 py-2 bg-gray-100 rounded-md text-sm text-gray-700 hover:bg-gray-200"
                  >
                    Reset
                  </button>
                  <button
                    @click="applyFilter"
                    class="px-4 py-2 bg-[#223300] text-white rounded-md text-sm hover:bg-[#4B5D16]"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </transition>
        </div>
    </div>
    <div class="flex gap-2 mt-2 sm:mt-0">
      <button
            class="flex items-center border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 font-bold rounded-lg text-sm hover:bg-[#FF4747] hover:text-white mr-5"
          >
            <img src="/export.png" alt="export" class="w-5 h-5 mr-2" />
            Export
          </button>
    </div>
  </div>

  <!-- Tab Content -->
  <div class="bg-white shadow rounded-xl overflow-hidden p-6">
    <!-- Tab 1: Muzakki -->
    <div v-if="currentTab === 'Laporan Data Muzakki'">
    </div>

    <!-- Tab 2: Zakat Non Fitrah -->
<div v-else-if="currentTab === 'Laporan Data Zakat Non Fitrah'">
</div>


    <!-- Tab 3: Asnaf -->
    <div v-else-if="currentTab === 'Laporan Data Asnaf'">
    </div>

    <!-- Tab 4: Cluster -->
    <div v-else-if="currentTab === 'Laporan Data Cluster'">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Cluster</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Muzakki</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white ">Penerimaan Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Penerimaan Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Fidyah</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Penerimaan</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
            </tr>
             <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">BANDUNG</td>
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">2</td>
              <td class="py-3 px-4 border border-gray-300">Rp20.000</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
            </tr>
            <tr class="text-left text-black">
              <td class="py-3 px-4">JUMLAH</td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp20.000</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              </tr>
          </tbody>
        </table>

          </div>
         <!-- Pagination -->
      <div class="flex justify-between items-center mt-4">
        <span class="text-sm text-black">Halaman 1 dari 1</span>
        <div class="flex space-x-1">
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">«</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">‹</button>
          <button class="px-3 py-1 rounded-xl bg-black text-white">1</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">›</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">»</button>
        </div>
      </div>
    </div>

    <!-- Tab 5: Pembayaran -->
    <div v-else-if="currentTab === 'Laporan Data Pembayaran Zakat'">
    </div>
  </div>
</template>

<script>
</script>
