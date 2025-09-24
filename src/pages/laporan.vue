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
            : 'text-black/60 hover:text-green-700'
        ]"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Action Buttons -->
    <div class="flex items-center justify-between p-4 space-x-3">
      <input
        type="text"
        placeholder="Cari"
        class="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
      />
      <button class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg hover:bg-gray-300">
        <img src="/filter.png" alt="filter" class="w-5 h-5 inline-block" />
        Filter
      </button>
    </div>
    <div class="flex gap-2 mt-2 sm:mt-0">
      <button class="flex items-center gap-2 border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg hover:bg-[#D9D9D9] hover:text-white">
        <img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
        Export
      </button>
    </div>
  </div>

  <!-- Tab Content -->
  <div class="bg-white shadow rounded-xl overflow-hidden">
    <!-- Tab 1: Muzakki -->
    <div v-if="currentTab === 'Laporan Data Muzakki'">
      <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Kepala Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
             <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Lina</td>
              <td class="py-3 px-4">BANDUNG</td>
              <td class="py-3 px-4">M10</td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
               <th class="py-3 px-4 space-x-12 inline">
                 <button class="bg-[#223300] p-1 rounded-lg border border-black/50">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50">
                  <RouterLink to="/manajemenZakat/tambahFitrah" >
                    <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </th>
            </tr>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black">
              <td class="py-3 px-4">JUMLAH</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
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
    </div>

    <!-- Tab 2: Zakat Non Fitrah -->
    <div v-else-if="currentTab === 'Laporan Data Zakat Non Fitrah'">
      <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Pertahun</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Tahun</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Beras Infaq</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Keseluruhan</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Beras Keseluruhan</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">2025</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Rp2</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>

      <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Non Fitrah</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Kepala Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
             <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Lina</td>
              <td class="py-3 px-4">BANDUNG</td>
              <td class="py-3 px-4">M10</td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
               <th class="py-3 px-4 space-x-12 inline">
                 <button class="bg-[#223300] p-1 rounded-lg border border-black/50">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50">
                  <RouterLink to="/manajemenZakat/tambahFitrah" >
                    <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </th>
            </tr>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black">
              <td class="py-3 px-4">JUMLAH</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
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
    </div>

    <!-- Tab 3: Asnaf -->
    <div v-else-if="currentTab === 'Laporan Data Asnaf'">
      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Perhitungan Metode 1</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300] border-b border-white ">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Beras</td>
              <td class="py-3 px-4">0 Kg</td>
            </tr>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4">Uang</td>
              <td class="py-3 px-4">Rp0</td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>

      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300] border-b border-white ">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Fakir Miskin</td>
              <td class="py-3 px-4">1 Orang</td>
            </tr>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4">Amilin</td>
              <td class="py-3 px-4">0 Orang</td>
            </tr>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Fisabilillah</td>
              <td class="py-3 px-4">0 Orang</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

      <div class="bg-white rounded-xl shadow-lg p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Perorang</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Fakir Miskin</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
            </tr>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4">Amilin</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
            </tr>
            <tr class="border-b border-white  text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Fisabilillah</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>
    </div>

    <!-- Tab 4: Cluster -->
    <div v-else-if="currentTab === 'Laporan Data Cluster'">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Cluster</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Muzakki</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Penerimaan Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Penerimaan Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Fidyah</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Penerimaan</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
             <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">BANDUNG</td>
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
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black">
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
      </div>

    <!-- Tab 5: Pembayaran -->
    <div v-else-if="currentTab === 'Laporan Data Pembayaran Zakat'">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Pembayaran Zakat</h3>
       <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300] border border-b">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Tahun</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Zakat Fitrah</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Beras Zakat Fitrah</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Beras Infaq</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Keseluruhan</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Beras Keseluruhan</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
              </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">2024</td>
              <td class="py-3 px-4">3</td>
              <td class="py-3 px-4">Rp20.000</td>
              <td class="py-3 px-4">20 Kg</td>
              <td class="py-3 px-4">Rp500.000</td>
              <td class="py-3 px-4">2 Kg</td>
              <td class="py-3 px-4">Rp100.000</td>
              <td class="py-3 px-4">Rp700.000</td>
              <td class="py-3 px-4">30 Kg</td>
               <th class="py-3 px-4 space-x-12 inline">
                 <button class="bg-[#223300] p-1 rounded-lg border border-black/50">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50">
                  <RouterLink to="/manajemenZakat/tambahFitrah" >
                    <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </th>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

let tabs = [
  'Laporan Data Muzakki',
  'Laporan Data Zakat Non Fitrah',
  'Laporan Data Asnaf',
  'Laporan Data Cluster',
  'Laporan Data Pembayaran Zakat',
]
let currentTab = ref('Laporan Data Muzakki')
</script>
