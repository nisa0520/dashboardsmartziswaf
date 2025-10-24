<template>
 <div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Data Umat</p>
        </div>
      </div>
      <div class="flex mb-6 space-x-3">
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
        <select class="bg-white text-[#223300] font-semibold px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#D9D9D9]">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Lani</td>
              <td class="py-3 px-4 border border-gray-300">Muzakki</td>
              <td class="py-3 px-4 border border-gray-300">
                <button class="bg-[#223300] p-1 rounded-lg border border-black/50 hover:bg-[#4B5D16]">
                  <RouterLink to="/dataMaster/lihatUmat">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </td>
            </tr>
            <tr class="text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4 border border-gray-300">2</td>
              <td class="py-3 px-4 border border-gray-300">Amir</td>
              <td class="py-3 px-4 border border-gray-300">Mustahik</td>
              <td class="py-3 px-4 border border-gray-300">
                <button class="bg-[#223300] p-1 rounded-lg border border-black/50 hover:bg-[#4B5D16]">
                  <RouterLink to="/dataMaster/lihatAsnaf">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </td>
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
    </div>
</template>

<script>
// import { RouterLink } from 'vue-router';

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
