<template>
 <div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Data Umat</p>
        </div>
      </div>
      <div class="flex mb-8 space-x-3">
        <input
            type="text"
            placeholder="Cari"
            class="rounded-lg px-5 py-1 focus:ring-2 focus:ring-[#223300] outline-none shadow-lg"
          /> 
          <img src="/search.png" alt="filter" class="w-5 h-5 mr-2"/>
          <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Lani</td>
              <td class="py-3 px-4">
                <button class="bg-[#223300] p-1 rounded-lg border border-black/50 hover:bg-[#4B5D16]">
                  <RouterLink to="/dataMaster/lihatUmat">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </td>
            </tr>
            <tr class="border-b border-white text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Amir</td>
              <td class="py-3 px-4">
                <button class="bg-[#223300] p-1 rounded-lg border border-black/50 hover:bg-[#4B5D16]">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
              </td>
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
