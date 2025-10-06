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
              class="absolute top-12 right-0 bg-white shadow-xl border border-gray-200 rounded-xl p-4 w-86 z-50"
            >
              <div class="flex justify-between items-center mb-2">
                <h3 class="font-semibold text-[#223300]">Filter</h3>
              </div>

              <div class="space-y-4">
                <!-- Date Range -->
                <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Tanggal</p>
                  <div class="flex items-center space-x-2">
                    <input type="date" class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.from" />
                    <span class="text-gray-500 text-xs">to</span>
                    <input type="date" class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.to" />
                  </div>
                </div>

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

                <!-- Tipe Zakat -->
                  <div>
                  <p class="text-xs font-medium text-gray-600 mb-1">Semua</p>
                  <select class="border rounded-md px-2 py-1 text-sm w-full" v-model="filter.status">
                    <option value="">Fitrah</option>
                    <option value="aktif">Non Fitrah</option>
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
<div
  v-if="tambahData"
  style="background: rgba(128, 128, 128, 0.37);"
  class="fixed inset-0 flex items-center justify-center z-50"
>
  <div class="relative bg-white shadow-xl rounded-xl p-6 max-w-md w-full">
    <!-- Tombol Close -->
    <img
      @click="tambahData = false"
      src="/close.png"
      alt="Tutup"
      class="absolute top-4 right-4 h-5 w-5 cursor-pointer hover:opacity-80 transition"
    />

    <!-- Isi Modal -->
    <div class="flex justify-between space-x-4 mt-6">
      <!-- Zakat Fitrah -->
      <RouterLink to="/manajemenZakat/tambahFitrah" class="flex-1">
        <div
          class="bg-[#4B5D16]/10 border-2 border-dashed border-[#223300] p-3 rounded-lg hover:bg-[#4B5D16]/20 transition text-center"
        >
          <img
            src="/rice10.png"
            class="w-20 h-20 mx-auto mb-2"
            alt="Zakat Fitrah"
          />
          <h3 class="font-semibold text-[#223300] text-lg">Zakat Fitrah</h3>
        </div>
      </RouterLink>

      <!-- Zakat Mal -->
      <RouterLink to="/manajemenZakat/tambahMal" class="flex-1">
        <div
          class="bg-[#4B5D16]/10 border-2 border-dashed border-[#223300] p-3 rounded-lg hover:bg-[#4B5D16]/20 transition text-center"
        >
          <img
            src="/coin.png"
            class="w-20 h-20 mx-auto mb-2"
            alt="Zakat Mal"
          />
          <h3 class="font-semibold text-[#223300] text-lg">Zakat Mal</h3>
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
          <button @click="importFile = true" class="border border-[#14AE5C] text-[#14AE5C] px-4 py-2 rounded-lg text-sm text-left font-bold hover:bg-[#5FDB26] hover:text-white">
            <span><img src="/download.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
            Import</span>
          </button>
          <button class="border border-[#FF2B2B] text-[#FF2B2B] px-4 py-2 rounded-lg text-sm text-left font-bold hover:bg-[#FF4747] hover:text-white">
            <span><img src="/export.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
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
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Nama Kepala Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Alamat</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Jumlah Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Zakat</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Zakat Mal</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Infaq/Shadaqoh/Wakaf</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white">Total</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-gray-300">Aksi</th>
            </tr>
             <tr >
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Blok</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
              <th class="text-left py-3 px-4 font-semibold text-white border-r border-b border-gray-300"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Lina</td>
              <td class="py-3 px-4 border border-gray-300">BANDUNG</td>
              <td class="py-3 px-4 border border-gray-300">M10</td>
              <td class="py-3 px-4 border border-gray-300">2</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
              <td class="py-3 px-4 border border-gray-300">Rp0</td>
              <td class="py-3 px-4 border border-gray-300">0 Kg</td>
               <th class="py-3 px-4 text-center">
  <div class="flex items-center justify-center space-x-3">
    <!-- Tombol Lihat -->
    <button 
      @click="print = true"
      class="flex items-center justify-center w-8 h-8 bg-[#223300] rounded-lg border border-black/50"
    >
      <img src="/eye.png" alt="lihat" class="w-4 h-4"/>
    </button>

    <!-- Tombol Edit -->
    <RouterLink to="/manajemenZakat/tambahFitrah">
      <button 
        @click="editData = true"
        class="flex items-center justify-center w-8 h-8 bg-white rounded-lg border border-black/50"
      >
        <img src="/edit.png" alt="edit" class="w-4 h-4"/>
      </button>
    </RouterLink>
  </div>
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
      <h2 class="font-semibold text-base text-black">Detail Data Muzakki</h2>
      <p class="font-semibold text-lg mt-2 text-black">Emil</p>
    </div>

    <!-- Isi Data -->
    <div class="text-sm text-black space-y-6">
      <div class="flex justify-between"><span>No</span><span>9</span></div>
      <div class="flex justify-between">
        <span>Nama Kepala Keluarga</span><span>Emil</span>
      </div>
      <div class="flex justify-between">
        <span>ALAMAT</span><span class="text-right w-1/2">BANDUNG, m4</span>
      </div>
      <div class="flex justify-between"><span>Jumlah Jiwa</span><span>2</span></div>

      <p class="font-semibold mt-4 border-t pt-3 text-center">ZAKAT FITRAH</p>

      <div class="flex justify-between"><span>Uang</span><span>Rp200.000,00</span></div>
      <div class="flex justify-between"><span>Fidyah</span><span>Rp10.000</span></div>
      <div class="flex justify-between"><span>Uang Infaq</span><span>Rp5.000</span></div>
      <div class="flex justify-between"><span>Beras Infaq</span><span>10 Kg</span></div>

      <p class="font-semibold mt-4 border-t pt-3 text-center">JUMLAH ZISWAF</p>
      <div class="flex justify-between"><span>Total</span><span>Rp215.000</span></div>

      <div class="flex justify-between"><span>Kg</span><span>10 Kg</span></div>
      <div class="flex justify-between"><span>Jenis Pembayaran</span><span>Cash</span></div>

      <p class="font-semibold mt-4 border-t pt-3 text-center">DATA TAMBAHAN</p>
      <div class="flex justify-between"><span>No. Telp</span><span>089867967</span></div>

      <p class="font-semibold mt-4 border-t pt-3 text-center">PESERTA ZAKAT</p>
      <div class="flex justify-between"><span>Nama</span><span>Emil</span></div>
    </div>

    <!-- Tombol Print -->
    <div class="mt-6">
      <button
        class="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2.5 rounded-md font-medium text-sm hover:opacity-90"
      >
        Print Struk
      </button>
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
      tambahData: false,
      importFile: false,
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
