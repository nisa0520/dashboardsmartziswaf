<template>
<div class="bg-[#F5F6FA] inset-0 z-10">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Perhitungan Kalkulasi</p>
        </div>
      </div>
      <div class="flex mb-8 space-x-3">
         <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
      </div>

 <!-- Data Table Section -->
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
