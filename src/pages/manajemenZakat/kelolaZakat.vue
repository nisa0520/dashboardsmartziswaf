<template>
  <!-- <div class="absolute inset-x-0 top-0 -z-10">
   <img src="bg6.png" alt="background" class="w-full">
   </div> -->
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Zakat Fitrah</p>
        </div>
      </div>

         <div class="flex flex-wrap items-center justify-between mb-4">
        <div class="flex items-center justify-between mb-4 space-x-3">
          <input
            type="text"
            placeholder="Cari"
            class="rounded-lg px-5 py-1 focus:ring-2 focus:ring-[#223300] outline-none shadow-lg"
          /> 
          <img src="/search.png" alt="filter" class="w-5 h-5 mr-2"/>
         <option class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm">
          Filter
         </option>
         </div>

<div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
         <button class="bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left">
          <span><img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Data Muzakki</span>
        </button>
        <button class="bg-[#F2B635] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left">
          <span><img src="/archive.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Arsip Data Muzakki</span>
        </button>  
      </div>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
               <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
      <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
          <button class="border border-[#14AE5C] text-[#14AE5C] px-4 py-2 rounded-lg text-sm text-left">
            <span><img src="/download.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
            Import</span>
          </button>
          <button class="border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg text-sm text-left">
            <span><img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
            Export</span>
          </button>
      </div>
      </div>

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
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black bg-[#223300]/50">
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
                 <button class="bg-white p-1 rounded-lg border border-black/50">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button class="bg-[#FF2B2B] p-1 rounded-lg border border-black/50">
                  <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/>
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
</template>

<script>
export default {
  name: 'BerandaDashboard',
  data() {
    return {
      // Data bisa ditambahkan di sini untuk membuat komponen lebih dinamis
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
