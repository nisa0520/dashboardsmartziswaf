<template>
<!-- <div class="absolute bg-[#F5F6FA]"> -->
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Mustahik (Asnaf) / Arsip Data Asnaf</p>
        </div>
      </div>

         <div class="flex flex-wrap items-center justify-between mb-4">
        <div class="flex items-center justify-between mb-4 space-x-3">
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
        <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-bold">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
         </div>
      </div>

    <!-- Modal Tambah Data -->
      <div v-if="tambahData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-6 py-6 max-w-lg w-full">
        <img @click="tambahData = false" src="/close.png" class="flex justify-end h-6 w-6">
      <!-- <h2 class="text-lg font-semibold text-[#223300] mb-2 text-left">Tambah Zakat</h2> -->
    <div class="flex-1 col-span-2">
      <div class="bg-[#4B5D16]/10 border border-dashed p-6 rounded-lg">
        <img src="/rice10.png" class="w-20 h-20">
      </div>
      <div class="bg-[#4B5D16]/10 border border-dashed p-6 rounded-lg"></div>
      </div>
      </div>
    </div>


 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
    <div class="flex flex-wrap items-center justify-between mb-2">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-2">Daftar Tahun Arsip Asnaf</h3>
      <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
      </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Nama Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Umur</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jenis Asnaf</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Reza</td>
              <td class="py-3 px-4 border border-gray-300">banjaran rt04/01</td>
              <td class="py-3 px-4 border border-gray-300">30</td>
              <td class="py-3 px-4 border border-gray-300">Fakir Miskin</td>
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
    </div>
         <div class="text-black text-left mt-4">Tampilkan
        <select class="border border-black text-[#223300] p-1 text-sm text-left">
         <option>5</option>
         <option>10</option>
         <option>15</option>
         </select>
         item dari total 10
      </div>
</template>

<script>
export default {
  name: 'BerandaDashboard',
  data() {
    return {
      tambahData: false
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
