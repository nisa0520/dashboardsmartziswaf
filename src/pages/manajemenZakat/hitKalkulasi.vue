<template>
  <div class="absolute inset-x-0 top-0 -z-10 bg-[#F5F6FA]">
   </div>
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Perhitungan Kalkulasi</p>
        </div>
      </div>
      <div class="flex mb-8 space-x-3">
         <option class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm">
          Tahun
         </option>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Perhitungan Metode 1</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Clsuter</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Umur</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jenis Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Amir</td>
              <td class="py-3 px-4">BANDUNG</td>
              <td class="py-3 px-4">M10</td>
              <td class="py-3 px-4">Jln ABC</td>
              <td class="py-3 px-4">32</td>
              <td class="py-3 px-4">Fakir Miskin</td> 
               <th class="cursor-pointer p-4 transition-colors hover:bg-blue-gray-50">
          <p class="antialiased font-sans text-sm text-blue-gray-900 flex items-center justify-between gap-2 font-normal leading-none opacity-70">Actions</p>
        </th>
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
              <th class="text-left py-3 px-4 font-semibold text-white">Clsuter</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Perorang</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">Fakir Miskin</td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
            </tr>
          </tbody>
        </table>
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
