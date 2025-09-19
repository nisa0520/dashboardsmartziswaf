<template>
  <div class="absolute inset-x-0 top-0 -z-10">
   <img src="bg6.png" alt="background" class="w-full">
   </div>
    <!-- Header -->
    <div class="flex justify-between items-center mb-4">
        <div>
          <p class="text-lg text-white">Quick Access</p>
        </div>
    </div>

      <div class="flex flex-wrap items-center justify-between mb-4">
      <div class="flex items-center justify-between mb-4 space-x-3">
        <button class="flex items-center gap-2 bg-white text-[#223300] px-4 py-2 rounded-lg shadow-lg text-sm ">
          <span><img src="filter.png" alt="filter" class="w-5 h-5 inline-block" />
          Filter</span>
        </button>
        <button class="flex items-center gap-2 bg-[#6CA101] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          Buku Panduan
        </button>
      </div>

      <div class="flex gap-2 mr-5 sm:mt-0 space-x-3">
         <button class="flex items-center gap-2 bg-[#6CA101] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          <span><img src="plus.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Tambah Data Muzakki</span>
        </button>
        <button class="flex items-center gap-2 bg-[#FFC13B] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          <span><img src="note.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          Laporan</span>
        </button>
        <button class="flex items-center gap-2 bg-[#FF813B] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          <span><img src="eye.png" alt="filter" class="w-5 h-5 inline-block mr-2" />
          List Data Umat</span>
        </button>
      </div>
      </div>

    <!-- Data Cards Section -->
        <!-- Data Zakat Fitrah -->
      <h3 class="text-lg font-semibold text-left text-white mb-4">Data Zakat Fitrah</h3>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full mb-4">
            <img src="/money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Zakat Fitrah Uang</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full mb-4">
            <img src="/rice.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">90000 Kg</div>
          <div class="text-xs text-[#464255]">Zakat Fitrah Beras</div>
        </div>
        </div>

           <!-- Data Penerimaan -->
         <h3 class="text-lg font-semibold text-left text-[#223300] mb-4">Data Penerimaan</h3>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full  mb-4">
            <img src="money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Jumlah Uang Diterima</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full  mb-4">
            <img src="rice.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">90000 Kg</div>
          <div class="text-xs text-[#464255]">Total Beras Diterima</div>
        </div>
        </div>

    <!-- Data ISWAF Section -->
    <h3 class="text-lg font-semibold text-left text-[#223300]">Data ISWAF</h3>
    <div class="flex justify-start mt-4">
     <select class="rounded-lg shadow-lg py-2 px-4 text-sm mb-4 text-left w-auto font-semibold text-[#223300]">
          <option>Jenis ISWAF</option>
      </select>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
        <div class="bg-white shadow-lg rounded-lg p-4 text-left hover:animate-bounce">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full  mb-4">
            <img src="money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Zakat Fitrah Uang</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full  mb-4">
            <img src="rice.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">90000 Kg</div>
          <div class="text-xs text-[#464255]">Zakat Infaq/Shodaqoh Beras</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full  mb-4">
            <img src="money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Zakat Fitrah Uang</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full  mb-4">
            <img src="money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp90.000.000</div>
          <div class="text-xs text-[#464255]">Jumlah Fidyah</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#223300]/50 rounded-full  mb-4">
            <img src="money.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp90.000.000</div>
          <div class="text-xs text-[#464255]">Zakat Fitrah Uang</div>
        </div>
      </div>

      <h3 class="text-lg font-semibold text-left text-[#223300] mb-4">Data Muzakki</h3>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full  mb-4">
            <img src="home2.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">9.000.000</div>
          <div class="text-xs text-[#464255]">Jumlah Kepala Keluarga</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full  mb-4">
            <img src="group.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">90000</div>
          <div class="text-xs text-[#464255]">Jumlah Jiwa Muzakki</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="flex items-center justify-center w-8 h-8 bg-[#D9D9D9] rounded-full  mb-4">
            <img src="locate.png" alt="filter" class="w-5 h-5 mr-2 object-contain" />
          </div>
          <div class="text-xl font-bold text-[#464255] mb-4">9.000.000</div>
          <div class="text-xs text-[#464255]">Jumlah Cluster</div>
        </div>
      </div>

    <!-- Data Muzakki Section -->
    <!-- <h3 class="text-lg font-semibold text-left text-[#223300] mb-4">Data Muzakki</h3>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="w-8 h-8 bg-[#223300]/50 rounded-full  mb-4"></div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Jumlah Infak/Sedekah/Wakaf</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="w-8 h-8 bg-[#D9D9D9] rounded-full mx-auto mb-4"></div>
          <div class="text-xl font-bold text-[#464255] mb-4">90000 Kg</div>
          <div class="text-xs text-[#464255]">Jumlah Infak/Sedekah/Wakaf</div>
        </div>
        <div class="bg-white shadow-lg rounded-lg p-4 text-left">
          <div class="w-8 h-8 bg-[#223300]/50 rounded-full mx-auto mb-4"></div>
          <div class="text-xl font-bold text-[#464255] mb-4">Rp9.000.000</div>
          <div class="text-xs text-[#464255]">Sedekah Uang</div>
        </div> -->

    <!-- <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h3 class="text-lg font-semibold text-green-800 mb-4">Data Muzakki</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-green-600 text-white rounded-lg p-6 text-center">
          <div class="text-3xl font-bold mb-4">100.000</div>
          <div class="text-sm opacity-90">Jumlah Muzakki Terdaftar</div>
        </div>
        <div class="bg-gray-100 rounded-lg p-6 text-center">
          <div class="text-3xl font-bold text-gray-600 mb-4">3.000.000</div>
          <div class="text-sm text-gray-600">Jumlah Yang Muzakki</div>
        </div>
        <div class="bg-gray-100 rounded-lg p-6 text-center">
          <div class="text-3xl font-bold text-gray-600 mb-4">3.000.000</div>
          <div class="text-sm text-gray-600">Jumlah Cluster</div>
        </div>
      </div>
    </div> -->

    <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Jumlah Muzakki per Cluster</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama Cluster</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Keluarga</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Jiwa</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Uang</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Jumlah Beras</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white hover:bg-gray-50 text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">GAHARDJA</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">3</td>
              <td class="py-3 px-4">Rp40.000.000</td>
              <td class="py-3 px-4">40 kg</td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50 text-left text-black bg-[#223300]/25">
              <td class="py-3 px-4">2</td>
              <td class="py-3 px-4">UNCOM</td>
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">3</td>
              <td class="py-3 px-4">Rp40.000.000</td>
              <td class="py-3 px-4">40 kg</td>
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