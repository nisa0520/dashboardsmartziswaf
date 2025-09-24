<template>
<div class="bg-[#F5F6FA] inset-0 z-10">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Mustahik (Asnaf)</p>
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
         <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm">
         <option>Tahun</option>
         <option>2025</option>
         <option>2024</option>
         </select>
         </div>

        <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
         <button class="bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#4B5D16]">
          <RouterLink to="/manajemenZakat/tambahAsnaf">
            <img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Data Asnaf</RouterLink>
        </button>
        <button class="bg-[#F2B635] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#FFC13B]">
          <RouterLink to="/manajemenZakat/arsipAsnaf">
            <img src="/archive.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Arsip Data Asnaf</RouterLink>
        </button>
      </div>
    </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Asnaf</h3>
      <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
          <button @click="importFile = true" class="border border-[#14AE5C] text-[#14AE5C] px-4 py-2 rounded-lg text-sm text-left hover:bg-[#5FDB26] hover:text-white">
            <span><img src="/download.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
            Import</span>
          </button>
          <button class="border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg text-sm text-left hover:bg-[#FF4747] hover:text-white">
            <span><img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
            Export</span>
          </button>
      </div>
      </div>

      <!-- Modal Import File -->
      <div v-if="importFile" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-12 py-9 max-w-2xl w-full">

      <img @click="importFile = false" src="/close.png" class="flex justify justify-end h-6 w-6 mb-4">
        <div class="flex-1">
        <h2 class="text-lg font-semibold text-[#223300] mb-2 text-left">Import</h2>
         <button class="flex justify-start bg-[#223300] rounded-md text-white text-left text-sm p-3 mb-4">
          <img src="/unduh.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
            Download Format
          </button>
          <div class="bg-[#4B5D16]/10 border border-dashed border-[#223300] p-3 rounded-lg">
            <img src="/fileup.png" class="flex items-center justify-center h-8 w-8"/>
            <h3 class="text-[#223300]">Drag & Drop file Anda di sini</h3>
            <h3 class="text-[#223300]">atau</h3>
            <h3 class="font-semibold text-[#223300]">File Browser</h3>
          </div>
        <div class="flex justify-end gap-4 mt-4">
        </div>
      </div>
      </div>
    </div>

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
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Amir</td>
              <td class="py-3 px-4">BANDUNG</td>
              <td class="py-3 px-4">M10</td>
              <td class="py-3 px-4">Jln ABC</td>
              <td class="py-3 px-4">32</td>
              <td class="py-3 px-4">Fakir Miskin</td> 
               <th class="py-3 px-4">
                <button @click = editData class="bg-white p-1 rounded-lg border border-black/50 hover:bg-[#D9D9D9]">
                 <RouterLink to="/manajemenZakat/tambahAsnaf">
                  <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
                </th>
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

// import { RouterLink } from 'vue-router';

export default {
  name: 'BerandaDashboard',
  data() {
    return {
      importFile: false,
      editData: false
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
