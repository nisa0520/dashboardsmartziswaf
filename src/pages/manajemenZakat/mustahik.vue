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
         <select class="bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-semibold hover:bg-[#D9D9D9]">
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
          <button @click="importFile = true" class="border border-[#14AE5C] text-[#14AE5C] px-4 py-2 rounded-lg text-sm text-left font-bold hover:bg-[#5FDB26] hover:text-white">
            <span><img src="/download.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
            Import</span>
          </button>
          <button class="border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg text-sm text-left font-bold hover:bg-[#FF4747] hover:text-white">
            <span><img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
            Export</span>
          </button>
      </div>
      </div>

      <!-- Modal Import File -->
<div
  v-if="importFile"
  class="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
>
  <div
    class="bg-white shadow-lg rounded-xl px-12 py-10 w-[900px] max-w-[95vw] max-h-[90vh] overflow-y-auto relative"
  >
    <!-- Tombol Close -->
    <img
      @click="importFile = false"
      src="/close.png"
      class="absolute top-6 right-6 h-6 w-6 cursor-pointer"
    />

    <!-- Header -->
    <h2 class="text-xl font-semibold text-[#223300] mb-4 text-left">Import</h2>

    <!-- Tombol Download Format -->
    <button
      class="flex items-center justify-start bg-[#223300] rounded-md text-white text-left text-sm p-3 mb-6"
    >
      <img src="/unduh.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
      Download Format
    </button>

    <!-- Area Upload -->
    <div
      class="bg-[#4B5D16]/10 border border-dashed border-[#223300] p-6 rounded-lg text-center mb-6"
    >
      <div class="flex justify-center mb-3">
        <img src="/fileup.png" class="h-10 w-10" />
      </div>
      <h3 class="text-[#223300]">Drag & Drop file Anda di sini</h3>
      <p class="text-[#223300]">atau</p>
      <p class="font-semibold text-[#223300] cursor-pointer">File Browser</p>
    </div>

    <!-- File Card: Ongoing -->
<div class="border border-[#223300] p-4 rounded-lg mb-4">
  <div class="flex gap-3 items-center">
    <img src="/file.png" class="h-8 w-8 flex-shrink-0 mt-1" />
    <div class="flex-1 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="text-[#223300] font-semibold">NamaFile</h3>
        <img src="/trashh.png" class="h-5 w-5 cursor-pointer" />
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div class="bg-[#4B5D16] h-2.5 rounded-full" style="width: 45%;"></div>
      </div>
      <div class="flex justify-between items-center text-sm text-[#223300]">
        <span>255 Kb</span>
        <span>45%</span>
      </div>
    </div>
  </div>
</div>

<!-- File Card: Failed -->
<div class="border border-[#223300] p-4 rounded-lg mb-4">
  <div class="flex gap-3 items-center">
    <img src="/hapus2.png" class="h-8 w-8 flex-shrink-0 mt-1" />
    <div class="flex-1 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="text-[#223300] font-semibold">NamaFile</h3>
        <img src="/trashm.png" class="h-5 w-5 cursor-pointer" />
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div class="bg-[#FF2B2B] h-2.5 rounded-full" style="width: 30%;"></div>
      </div>
      <div class="flex justify-between items-center text-sm text-[#223300]">
        <span>255 Kb</span>
        <div class="flex items-center gap-1 text-[#4B5D16] cursor-pointer">
          <span>Coba lagi</span>
          <img src="/rotate.png" class="h-4 w-4" />
        </div>
      </div>
    </div>
  </div>
</div>

<!-- File Card: Done -->
<div class="border border-[#223300] p-4 rounded-lg mb-4">
  <div class="flex gap-3 items-center">
    <img src="/sukses.png" class="h-8 w-8 flex-shrink-0 mt-1" />
    <div class="flex-1 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="text-[#223300] font-semibold">NamaFile</h3>
        <img src="/benar.png" class="h-5 w-5 cursor-pointer" />
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div class="bg-[#5FDB26] h-2.5 rounded-full" style="width: 100%;"></div>
      </div>
      <div class="flex justify-between items-center text-sm text-[#223300]">
        <span>255 Kb</span>
        <span>100%</span>
      </div>
    </div>
  </div>
</div>

  </div>
</div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Nama Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Clsuter</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Umur</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jenis Asnaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Amir</td>
              <td class="py-3 px-4 border border-gray-300">BANDUNG</td>
              <td class="py-3 px-4 border border-gray-300">M10</td>
              <td class="py-3 px-4 border border-gray-300">Jln ABC</td>
              <td class="py-3 px-4 border border-gray-300">32</td>
              <td class="py-3 px-4 border border-gray-300">Fakir Miskin</td> 
               <th class="py-3 px-4 border border-gray-300">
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
