<template>
<div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Data Umat / Data Muzakki</p>
        </div>
      </div>

 <!-- Data Table Section -->
<div class="bg-white rounded-xl shadow-lg p-6">
  <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Muzakki</h3>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border-collapse border border-gray-300">
      <thead class="bg-[#223300]">
        <tr>
          <th class="py-3 px-4 font-semibold text-white border-r border-gray-300">No</th>
          <th class="py-3 px-4 font-semibold text-white border-r border-gray-300">Nama Kepala Keluarga</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-gray-300">Alamat</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border-r border-l border-gray-300">Jumlah Jiwa</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-gray-300">Zakat</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-r border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border-b border-gray-300">Infaq/Shadaqoh/Wakaf</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border-b border-l border-gray-300">Total</th>
          <th class="py-3 px-4 font-semibold text-white border-b border-r border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border-r border-gray-300">Tahun</th>
        </tr>
        <tr>
          <th class="py-3 px-4 font-semibold text-white"></th>
          <th class="py-3 px-4 font-semibold text-white border-r border-l border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border-r border-gray-300">Cluster</th>
          <th class="py-3 px-4 font-semibold text-white">Blok</th>
          <th class="py-3 px-4 font-semibold text-white border-l border-gray-300"></th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Uang</th>
          <th class="py-3 px-4 font-semibold text-white border border-gray-300">Beras</th>
          <th class="py-3 px-4 font-semibold text-white"></th>
        </tr>
      </thead>
      <tbody>
        <tr class="text-left text-black bg-[#223300]/50">
          <td class="py-3 px-4 border border-gray-300">1</td>
          <td class="py-3 px-4 border border-gray-300">Lani</td>
          <td class="py-3 px-4 border border-gray-300">BANDUNG</td>
          <td class="py-3 px-4 border border-gray-300">M10</td>
          <td class="py-3 px-4 border border-gray-300">2</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300">2025</td>
        </tr>
        <tr class="hover:bg-gray-50 text-left text-black">
          <td class="py-3 px-4 border border-gray-300">JUMLAH</td>
          <td class="py-3 px-4 border border-gray-300">1</td>
          <td class="py-3 px-4 border border-gray-300"></td>
          <td class="py-3 px-4 border border-gray-300"></td>
          <td class="py-3 px-4 border border-gray-300">2</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300">Rp0</td>
          <td class="py-3 px-4 border border-gray-300">0 Kg</td>
          <td class="py-3 px-4 border border-gray-300"></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


      <!-- Modal Edit Data -->
      <div v-if="editData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-6 py-6 max-w-lg w-full">
        <!-- Form -->
    <div class="flex-1">
      <div
        class="bg-white shadow-lg p-6 rounded-lg"
      >
        <h2 class="text-lg font-semibold text-[#223300] mb-2 text-left">Edit Jenis Kurban</h2>
        <form action="#" method="POST" class="grid grid-cols-1 gap-6">
          <div>
            <label for="nama" class="block text-sm font-medium text-left text-gray-700">Nama</label>
            <input
              id="nama"
              type="text"
              name="nama"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-left text-gray-700">Deskripsi</label>
            <input
              id="email"
              type="email"
              name="email"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm"
              placeholder="Enter your email"
            />
          </div>

        <div class="flex justify-end gap-4 mt-4">
        <button @click="editData = false" class="px-4 py-2 border border-[#4B5D16] text-[#223300] hover:bg-gray-100 block rounded-md mt-10">Batal</button>
        <button class="px-4 py-2 bg-[#4B5D16] text-white text-sm block rounded-md mt-10">Simpan</button>
        </div>
      </form>
      </div>
      </div>
      </div>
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
    </div>
</template>

<script>
export default {
  name: 'BerandaDashboard',
  data() {
    return {
      tambahData: false,
      editData: false,
      deleteData: false
    }
  }
}
</script>

<style>
/* Custom styles jika diperlukan */
</style>
