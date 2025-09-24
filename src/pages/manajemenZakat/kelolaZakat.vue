<template>
<div class="bg-[#F5F6FA] inset-0 z-10">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Zakat Fitrah</p>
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
        <button class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#D9D9D9]">
          <span><img src="/filter.png" alt="filter" class="w-5 h-5 inline-block" />
          Filter</span>
        </button>
         </div>

        <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
         <button  @click="tambahData = true" class="bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#4B5D16]">
          <span><img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2"/>
          Tambah Data Muzakki</span>
        </button>
        <button class="bg-[#F2B635] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#FFC13B]">
          <RouterLink to="/manajemenZakat/arsipMuzakki">
          <img src="/archive.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Arsip Data Muzakki</RouterLink>
        </button>
      </div>
    </div>

       <!-- Modal Tambah Data -->
      <div v-if="tambahData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md p-6 max-w-lg w-full">
        <img @click="tambahData = false" src="/close.png" class="flex justify justify-end h-6 w-6 mb-4">
      <!-- <h2 class="text-lg font-semibold text-[#223300] mb-2 text-left">Tambah Zakat</h2> -->
    <div class="flex justify-between space-x-6">
    <RouterLink to="/manajemenZakat/tambahFitrah">
      <div class="bg-[#4B5D16]/10 border-2 border-dashed border-[#223300] p-3 rounded-lg">
        <img src="/rice10.png" class="w-full relative h-auto p-1">
        <h3 class="font-semibold text-[#223300] text-xl">Zakat Fitrah</h3>
      </div>
    </RouterLink>

    <RouterLink to="/manajemenZakat/tambahMal">
      <div class="bg-[#4B5D16]/10 border-2 border-dashed border-[#223300] p-3 rounded-lg">
        <img src="/coin.png" class="w-full relative h-auto p-1">
        <h3 class="font-semibold text-[#223300] text-xl">Zakat Mal</h3>
      </div>
    </RouterLink>
      </div>
      </div>
    </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
    <div class="flex flex-wrap items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
      <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
          <button @click="importFile = true" class="border border-[#14AE5C] text-[#14AE5C] px-4 py-2 rounded-lg text-sm text-left hover:bg-[#5FDB26] hover:text-white">
            <span><img src="/download.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
            Import</span>
          </button>
          <button class="border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg text-sm text-left hover:bg-[#FF4747] hover:text-white">
            <span><img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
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
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Kepala Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
             <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Lina</td>
              <td class="py-3 px-4">BANDUNG</td>
              <td class="py-3 px-4">M10</td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
               <th class="py-3 px-4 space-x-12 inline">
                 <button class="bg-[#223300] p-1 rounded-lg border border-black/50">
                  <img src="/eye.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50">
                  <RouterLink to="/manajemenZakat/tambahFitrah" >
                    <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
              </th>
            </tr>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black">
              <td class="py-3 px-4">JUMLAH</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4"></td>
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
              <td class="py-3 px-4">Rp0</td>
              <td class="py-3 px-4">0 Kg</td>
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
      tambahData: false,
      importFile: false,
      editData: false
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
