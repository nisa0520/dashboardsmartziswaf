<template>
<div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Kurban / Laporan Kegiatan</p>
        </div>
      </div>
      <div class="flex mb-8 space-x-3">
        <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-bold hover:bg-[#D9D9D9]">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Laporan Kegiatan</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Jumlah Pengurban</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Data Kurban</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total Uang Terkumpul</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Jumlah Penerima Kurban</th>
            </tr>
             <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah Sapi</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah Kambing</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang Terkumpul</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang Sapi</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang Kambing</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">1</td>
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
