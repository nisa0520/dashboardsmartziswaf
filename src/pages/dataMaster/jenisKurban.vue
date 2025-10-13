<template>
<div class="bg-[#F5F6FA] inset-0 z-10">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Jenis Kurban</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between mb-4">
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

        <div class="flex gap-2 mr-5 sm:mt-0">
        <button @click="tambahData = true" class="ml-auto bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#4B5D16]">
          <span><img src="/plus.png" alt="filter" class="w-5 h-5 inline-block" />
          Tambah Jenis Kurban Baru</span>
        </button>
      </div>
      </div>

      <!-- Modal Tambah Data -->
<div v-if="tambahData" style="background: rgba(128, 128, 128, 0.37);" class="fixed inset-0 flex items-center justify-center z-50">
      <div class="bg-white shadow rounded-md px-6 py-6 max-w-lg w-full">
    <!-- Form -->
    <div class="flex-1">
      <h2 class="text-xl font-semibold text-[#223300] mb-4 text-left">
        Tambah Jenis Kurban
      </h2>
      <form action="#" method="POST" class="grid grid-cols-1 gap-6">
        <!-- Nama -->
        <div>
          <label
            for="nama"
            class="block text-sm font-medium text-left text-gray-700 mb-1"
            >Nama</label
          >
          <input
            id="nama"
            type="text"
            name="nama"
            class="block w-full rounded-md border border-[#ABABAB] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B5D16]"
            placeholder="Masukkan nama jenis kurban"
          />
        </div>

        <!-- Deskripsi -->
        <div>
          <label
            for="deskripsi"
            class="block text-sm font-medium text-left text-gray-700 mb-1"
            >Deskripsi</label
          >
          <textarea
            id="deskripsi"
            name="deskripsi"
            rows="4"
            class="block w-full rounded-md border border-[#ABABAB] px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4B5D16]"
            placeholder="Masukkan deskripsi jenis kurban"
          ></textarea>
        </div>

        <!-- Tombol Aksi -->
        <div class="flex justify-end gap-4 mt-4">
          <button
            @click="tambahData = false"
            type="button"
            class="px-8 py-1 border border-black/50 text-black text-sm font-bold hover:bg-gray-100 rounded-md transition"
          >
            Batal
          </button>
          <button
            type="submit"
            class="px-8 py-1 bg-[#4B5D16] text-white text-sm font-bold rounded-md hover:bg-[#3b4a11] transition"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  </div>
</div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Jenis Kurban</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse border border-gray-300">
          <thead class="bg-[#223300]">
            <tr>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Deskripsi</th>
              <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4 border border-gray-300">1</td>
              <td class="py-3 px-4 border border-gray-300">Sapi</td>
              <td class="py-3 px-4 border border-gray-300">1 ekor</td>
              <td class="py-3 px-4 space-x-4 border border-gray-300">
                <button @click="editData = true" class="bg-white p-1 rounded-lg border border-black/50 hover:bg-[#D9D9D9]">
                  <img src="/edit.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
                <button @click="deleteData = true" class="bg-[#FF2B2B] p-1 rounded-lg border border-black/50 hover:bg-[#FF4747]">
                  <img src="/trash.png" alt="edit" class="w-5 h-5 inline-block"/>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal Edit Data -->
      <div v-if="editData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-6 py-6 max-w-lg w-full">
        <!-- Form -->
    <div class="flex-1">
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
          <label
            for="deskripsi"
            class="block text-sm font-medium text-left text-gray-700 mb-1"
            >Deskripsi</label
          >
          <textarea
            id="deskripsi"
            name="deskripsi"
            rows="4"
            class="block w-full rounded-md border border-[#ABABAB] px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4B5D16]"
            placeholder="Masukkan deskripsi jenis kurban"
          ></textarea>
        </div>

       <!-- Tombol Aksi -->
        <div class="flex justify-end gap-4 mt-4">
          <button
            @click="editData = false"
            type="button"
            class="px-8 py-1 border border-black/50 text-black text-sm font-bold hover:bg-gray-100 rounded-md transition"
          >
            Batal
          </button>
          <button
            type="submit"
            class="px-8 py-1 bg-[#4B5D16] text-white text-sm font-bold rounded-md hover:bg-[#3b4a11] transition"
          >
            Simpan
          </button>
        </div>
      </form>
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
