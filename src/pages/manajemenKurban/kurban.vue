<template>
  <div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Manajemen Kurban / Daftar Kurban</p>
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
         <!-- Tombol Filter -->
        <div class="relative">
          <button
            @click="showFilter = !showFilter"
            class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm font-bold hover:bg-[#D9D9D9]"
          >
            <img src="/filter.png" alt="filter" class="w-5 h-5" />
            <span>Filter</span>
          </button>

          <!-- Popup Filter -->
          <transition name="fade">
            <div
              v-if="showFilter"
              class="absolute top-12 right-0 bg-white shadow-xl border border-gray-200 rounded-xl p-4 w-72 z-50"
            >
              <div class="flex justify-between items-center mb-2">
                <h3 class="font-semibold text-[#223300]">Filter</h3>
              </div>

              <div class="space-y-4">
                <!-- Status -->
                <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Cluster</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">Bandung</option>
                    <option value="aktif">Banjaran</option>
                    <option value="nonaktif">Baleendah</option>
                  </select>
                </div>

                <!-- Tahun -->
                <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Tahun</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">2025</option>
                    <option value="aktif">2024</option>
                    <option value="nonaktif">2023</option>
                  </select>
                </div>

                <!-- Tombol Apply -->
                <div class="flex justify-between mt-4">
                  <button
                    @click="resetFilter"
                    class="px-4 py-2 bg-gray-100 rounded-md text-sm text-gray-700 hover:bg-gray-200"
                  >
                    Reset
                  </button>
                  <button
                    @click="applyFilter"
                    class="px-4 py-2 bg-[#223300] text-white rounded-md text-sm hover:bg-[#4B5D16]"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>

          <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
         <button class="bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm text-left hover:bg-[#4B5D16]">
          <RouterLink to="/manajemenKurban/tambahKurban">
          <img src="/plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Kurban Baru</RouterLink>
        </button>
      </div>
      </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Kurban</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Clsuter</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jenis Kurban</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Harga</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Tahun</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Amir</td>
              <td class="py-3 px-4 border border-gray-300">BANDUNG</td>
              <td class="py-3 px-4 border border-gray-300">M10</td>
              <td class="py-3 px-4 border border-gray-300">sapi</td>
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Rp100.000</td> 
              <td class="py-3 px-4 border border-gray-300">2015</td> 
              <th class="py-3 px-4 border border-gray-300 text-center">
  <div class="flex items-center justify-center space-x-3">
    <!-- Tombol Lihat -->
      <button 
      @click="print = true"
        class="flex items-center justify-center w-8 h-8 bg-[#223300] p-1 rounded-lg border border-black/50 hover:bg-[#4B5D16]"
      >
        <img src="/eye.png" alt="edit" class="w-4 h-4"/>
      </button>

    <!-- Tombol Tambah -->
     <RouterLink to="/manajemenKurban/tambahKurban">
    <button 
      @click="editData = true"
      class="flex items-center justify-center w-8 h-8 bg-white p-1 rounded-lg border border-black/50 hover:bg-[#D9D9D9]"
    >
      <img src="/edit.png" alt="lihat" class="w-4 h-4"/>
    </button></RouterLink>

    <!-- Tombol Edit -->
      <button 
        @click="deleteData = true"
        class="flex items-center justify-center w-8 h-8 bg-[#FF2B2B] p-1 rounded-lg border border-black/50 hover:bg-[#FF4747]"
      >
        <img src="/trash.png" alt="edit" class="w-4 h-4"/>
      </button>
  </div>
</th>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal Print -->
<div
  v-if="print"
  class="fixed inset-0 flex items-center justify-center bg-[rgba(128,128,128,0.37)] z-50"
>
  <div
    class="bg-white shadow-md rounded-md p-6 w-80 relative overflow-y-auto max-h-[90vh]"
  >
    <!-- Tombol Close -->
    <img
      @click="print = false"
      src="/close.png"
      class="absolute right-3 top-3 h-5 w-5 cursor-pointer"
    />

    <!-- Header -->
    <div class="text-center mb-4">
      <h2 class="font-semibold text-base text-black">Detail Data Kurban</h2>
    </div>

    <!-- Isi Data -->
    <div class="text-sm text-black space-y-6">
      <div class="flex justify-between"><span>Nama</span><span class="font-bold">Amir</span></div>
      <div class="flex justify-between">
        <span>Jenis Kurban</span><span class="font-bold">sapi</span>
      </div>
      <div class="flex justify-between">
        <span>Total Kurban</span><span class="text-right w-1/2 font-bold">1</span>
      </div>
      <div class="flex justify-between"><span>Harga Kurban</span><span class="font-bold">Rp0</span></div>
      <div class="flex justify-between"><span>Total Harga</span><span class="font-bold">Rp0</span></div>
      <div class="flex justify-between"><span>Deskripsi</span><span>-</span></div>
      <div class="flex justify-between"><span>Nama Cluster</span><span class="font-bold">Bandung</span></div>
      <div class="flex justify-between"><span>Blok Cluster</span><span class="font-bold">Mf2</span></div>
    </div>

    <!-- Tombol Print -->
    <div class="mt-6">
      <button
        class="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2.5  font-bold rounded-md text-sm hover:opacity-90"
      >
        Print Struk
      </button>
    </div>
  </div>
</div>

       <!-- Modal Hapus Data -->
      <div v-if="deleteData" style="background: rgba(128, 128, 128, 0.37);" 
     class="bg-gray-200 fixed inset-0 flex items-center justify-center z-50">
      <div class="bg-white shadow rounded-md px-6 py-6 text-center">
        <div class="flex items-center justify-center mb-4">
        <img src="/mark.png" class="h-20 w-20">
        </div>
        <h3 class="text-black font-semibold text-lg">Konfirmasi Penghapusan</h3>
          Apakah Anda yakin?
        <div class="flex justify-center gap-4 mt-4">
        <button @click="deleteData = false" class="px-6 py-2 border border-black/50 text-black text-sm font-bold hover:bg-gray-100 block rounded-md">Batal</button>
        <button class="px-6 py-2 bg-[#FF2B2B] text-white text-sm font-bold block rounded-md">Hapus</button>
        </div>
      </div>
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

export default {
  name: 'BerandaDashboard',
  data() {
    return {
      deleteData: false,
      editData: false,
      print: false,
       showFilter: false,
      filter: {
        from: '',
        to: '',
        status: '',
        keyword: ''
      }
    }
  },
  methods: {
    resetFilter() {
      this.filter = { from: '', to: '', status: '', keyword: '' };
    },
    applyFilter() {
      this.showFilter = false;
      console.log('Filter diterapkan:', this.filter);
    }
  }
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
