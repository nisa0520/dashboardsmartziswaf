<template>
<div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Kurban / Distribusi Kurban</p>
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
         <button class="bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#4B5D16]">
          <RouterLink to="/manajemenZakat/tambahDistKurban">
            <img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Data Distribusi</RouterLink>
        </button>
      </div>
    </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Kurban</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300] border-b">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Tanggal Distribusi</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Data Penerima</th>
              <th class="text-left py-3 px-4 font-semibold text-white"> </th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Daging</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
             <tr>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white">RT/RW</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Desa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">No. Telp</th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
              <th class="text-left py-3 px-4 font-semibold text-white"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">08 September 2025</td>
              <td class="py-3 px-4">Amir</td>
              <td class="py-3 px-4">Jl ABC no XX RT XX RW XX</td>
              <td class="py-3 px-4">18/24</td>
              <td class="py-3 px-4">Cicalengka</td>
              <td class="py-3 px-4">0897686768</td> 
              <td class="py-3 px-4">2 Kg</td> 
               <th class="py-3 px-4 space-x-4 inline">
            <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50 hover:bg-[#D9D9D9]">
                  <RouterLink to="/manajemenZakat/tambahDistKurban">
                    <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/></RouterLink>
                </button>
                <button @click="deleteData = true" class="bg-[#FF2B2B] p-1 rounded-lg border border-black/50 hover:bg-[#FF4747]">
                  <img src="/trash.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
        </th>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal Hapus Data -->
      <div v-if="deleteData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-6 py-6">
        <img src="/mark.png" class="items-center justify-center h-20 w-20">
        <h3 class="text-black font-semibold text-lg">Konfirmasi Penghapusan</h3>
          Apakah Anda yakin?
        <div class="flex justify-center gap-4 mt-4">
        <button @click="deleteData = false" class="px-4 py-2 border border-[#4B5D16] text-[#223300] hover:bg-gray-100 block rounded-md">Batal</button>
        <button class="px-4 py-2 bg-[#FF2B2B] text-white text-sm block rounded-md">Hapus</button>
        </div>
      </div>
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
      deleteData: false,
      editData: false
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
