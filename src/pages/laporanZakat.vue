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
    </div>

    <!-- Tab 5: Pembayaran -->
    <div v-else-if="currentTab === 'Laporan Data Pembayaran Zakat'">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Pembayaran Zakat</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Tahun</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Zakat Fitrah</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Zakat Fitrah</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Infaq</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Keseluruhan</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Keseluruhan</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
              </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">2024</td>
              <td class="py-3 px-4 border border-gray-300">3</td>
              <td class="py-3 px-4 border border-gray-300">Rp20.000</td>
              <td class="py-3 px-4 border border-gray-300">20 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp500.000</td>
              <td class="py-3 px-4 border border-gray-300">2 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp100.000</td>
              <td class="py-3 px-4 border border-gray-300">Rp700.000</td>
              <td class="py-3 px-4 border border-gray-300">30 Kg</td>
               <th class="py-3 px-4 space-x-12 inline">
                  <div class="flex items-center justify-center space-x-3">
    <!-- Tombol Lihat -->
     <RouterLink to="/manajemenZakat/arsipMuzakki">
    <button 
      class="flex items-center justify-center px-4 py-2 bg-[#F2B635] rounded-lg border border-[#223300]/50"
    >
      <p class="text-white">Muzakki</p>
    </button></RouterLink>

    <!-- Tombol Edit -->
    <RouterLink to="/laporan">
      <button 
        class="flex items-center justify-center px-4 py-2 bg-[#E45C10] rounded-lg border border-[#223300]/50"
      >
        <p class="text-white">Cluster</p>
      </button>
    </RouterLink>
  </div>
              </th>
            </tr>
          </tbody>
        </table>
    
      </div>
            <!-- Pagination -->
      <div class="flex justify-between items-center mt-4">
        <span class="text-sm text-black">Halaman 1 dari 10</span>
        <div class="flex space-x-1">
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">«</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">‹</button>
          <button class="px-3 py-1 rounded-xl bg-black text-white">1</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">›</button>
          <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">»</button>
        </div>
      </div>

      
     <div class="text-black text-left mt-4">Tampilkan
        <select class="border border-black text-[#223300] p-1 text-sm text-left">
         <option>5</option>
         <option>10</option>
         <option>15</option>
         </select>
         item dari total 10
      </div>


<div class="max-w-sm w-full bg-white rounded-lg shadow-sm p-4 mt-6 md:p-6">
  <div class="flex justify-between">
    <div>
      <h5 class="leading-none text-3xl font-bold text-gray-900 pb-2">32.4k</h5>
      <p class="text-base font-normal text-gray-500 dark:text-gray-400">Users this week</p>
    </div>
    <div
      class="flex items-center px-2.5 py-0.5 text-base font-semibold text-green-500 dark:text-green-500 text-center">
      12%
      <svg class="w-3 h-3 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 14">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13V1m0 0L1 5m4-4 4 4"/>
      </svg>
    </div>
  </div>
  <div id="area-chart"></div>
  <div class="grid grid-cols-1 items-center border-gray-200 border-t dark:border-gray-700 justify-between">
    <div class="flex justify-between items-center pt-5">
      <!-- Button -->
      <button
        id="dropdownDefaultButton"
        data-dropdown-toggle="lastDaysdropdown"
        data-dropdown-placement="bottom"
        class="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 text-center inline-flex items-center dark:hover:text-white"
        type="button">
        Last 7 days
        <svg class="w-2.5 m-2.5 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
        </svg>
      </button>
      <!-- Dropdown menu -->
      <div id="lastDaysdropdown" class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
          <ul class="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
            <li>
              <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Yesterday</a>
            </li>
            <li>
              <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Today</a>
            </li>
            <li>
              <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Last 7 days</a>
            </li>
            <li>
              <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Last 30 days</a>
            </li>
            <li>
              <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Last 90 days</a>
            </li>
          </ul>
      </div>
      <a
        href="#"
        class="uppercase text-sm font-semibold inline-flex items-center rounded-lg text-blue-600 hover:text-blue-700 dark:hover:text-blue-500  hover:bg-gray-100 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700 px-3 py-2">
        Users Report
        <svg class="w-2.5 h-2.5 ms-1.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
        </svg>
      </a>
    </div>
  </div>
</div>

    </div>
  </div>
</template>

<script>
</script>
