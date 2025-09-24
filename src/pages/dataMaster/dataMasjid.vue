<template>
  <div class="bg-[#F5F6FA] inset-0 z-10">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Data Masjid</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between mb-4">
          <div class="flex items-center justify-between mb-4">
          <input
            type="text"
            placeholder="Cari"
            class="rounded-lg px-5 py-1 focus:ring-2 focus:ring-[#223300] outline-none shadow-lg"
          /> 
          <svg
          xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          ></svg>
          <!-- <img src="/search.png" alt="filter" class="w-5 h-5 mr-2"/> -->
        </div>

         <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
        <button class="ml-auto bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#6CA101]">
          <span><img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Data Masjid</span>
        </button>
        <button class="ml-auto bg-[#F2B635] text-white px-4 py-2 rounded-lg text-sm shadow-lg hover:bg-[#FFC13B]">
          <span><img src="/trash.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Data Masjid Di Tempat Sampah</span>
        </button>
        </div>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Masjid</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Masjid</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat Masjid</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Sub Domain</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Provinsi</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Kota</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Kecamatan</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Desa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">demo masjid</td>
              <td class="py-3 px-4">demo</td>
              <td class="py-3 px-4">demo</td>
              <td class="py-3 px-4">SUMATERA UTARA</td>
              <td class="py-3 px-4">KAB. TAPANULI UTARA</td>
              <td class="py-3 px-4">Purba Tua</td>
              <td class="py-3 px-4">Janji Nauli</td>
              <td class="py-3 px-4">
                <button href="editMasjid" class="bg-white p-1 rounded-lg border border-black/50 hover:bg-[#D9D9D9]">
                  <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/>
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
