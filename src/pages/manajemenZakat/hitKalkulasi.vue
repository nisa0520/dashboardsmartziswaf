<template>
  <div class="bg-[#F5F6FA] inset-0 z-10 min-h-screen p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <p class="text-lg text-[#223300]">Manajemen Zakat / Perhitungan Kalkulasi</p>
      </div>
    </div>

    <!-- Filter -->
    <div class="flex mb-8 space-x-3">
      <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-bold hover:bg-[#D9D9D9]">
        <option>Tahun</option>
        <option>2025</option>
        <option>2024</option>
      </select>
    </div>

    <!-- Grid untuk 2 tabel sejajar -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Perhitungan Metode 1 -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Perhitungan Metode 1</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-collapse border border-gray-300">
            <thead class="bg-[#223300]">
              <tr>
                <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Zakat</th>
                <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              <tr class="text-black bg-[#223300]/50">
                <td class="py-3 px-4 border border-gray-300">Beras</td>
                <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              </tr>
              <tr class="text-black bg-[#223300]/25">
                <td class="py-3 px-4 border border-gray-300">Uang</td>
                <td class="py-3 px-4 border border-gray-300">Rp0</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Asnaf Jumlah -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-collapse border border-gray-300">
            <thead class="bg-[#223300]">
              <tr>
                <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Asnaf</th>
                <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              <tr class="text-black bg-[#223300]/50">
                <td class="py-3 px-4 border border-gray-300">Fakir Miskin</td>
                <td class="py-3 px-4 border border-gray-300">1 Orang</td>
              </tr>
              <tr class="text-black bg-[#223300]/25">
                <td class="py-3 px-4 border border-gray-300">Amilin</td>
                <td class="py-3 px-4 border border-gray-300">0 Orang</td>
              </tr>
              <tr class="text-black bg-[#223300]/50">
                <td class="py-3 px-4 border border-gray-300">Fisabilillah</td>
                <td class="py-3 px-4 border border-gray-300">0 Orang</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tabel Detail Asnaf -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Nama Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-b border-gray-300">Jumlah</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-b border-gray-300">Perorang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
            </tr>
            <tr>
              <th></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">Fakir Miskin</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
            </tr>
            <tr class="text-black bg-[#223300]/25">
              <td class="py-3 px-4 border border-gray-300">Amilin</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
            </tr>
            <tr class="border-b border-white text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">Fisabilillah</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
