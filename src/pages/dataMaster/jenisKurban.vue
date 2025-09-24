<template>
<div class="bg-[#F5F6FA] min-h-screen w-full">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
          <p class="text-lg text-[#223300]">Data Master / Jenis Kurban</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between mb-4">
      <div class="flex items-center mb-4">
          <input
            type="text"
            placeholder="Cari"
            class="rounded-lg px-5 py-1 focus:ring-2 focus:ring-[#223300] outline-none shadow-lg"
          /> 
          <img src="/search.png" alt="filter" class="w-5 h-5 mr-2"/>
        </div>

        <div class="flex gap-2 mr-5 sm:mt-0">
        <button @click="tambahData = true" class="ml-auto bg-[#223300] text-white px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#4B5D16]">
          <span><img src="/plus.png" alt="filter" class="w-5 h-5 inline-block" />
          Tambah Jenis Kurban Baru</span>
        </button>
      </div>
      </div>

      <!-- Modal Tambah Data -->
      <div v-if="tambahData" style="background: rgba(128, 128, 128, 0.37);" class="bg-gray-200 fixed inset-0 flex items-center justify-center">
      <div class="bg-white shadow rounded-md px-6 py-6 max-w-lg w-full">
        <!-- Form -->
    <div class="flex-1">
        <h2 class="text-lg font-semibold text-[#223300] mb-2 text-left">Tambah Jenis Kurban</h2>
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
        <button @click="tambahData = false" class="px-4 py-2 border border-[#4B5D16] text-[#223300] hover:bg-gray-100 block rounded-md mt-10">Batal</button>
        <button class="px-4 py-2 bg-[#4B5D16] text-white text-sm block rounded-md mt-10">Simpan</button>
        </div>
      </form>
      </div>
      </div>
    </div>

 <!-- Data Table Section -->
    <div class="bg-white rounded-xl shadow-lg p-6">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Umat</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-[#223300]">
            <tr class="border-b border-white">
              <th class="text-left py-3 px-4 font-semibold text-white">No</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Deskripsi</th>
              <th class="text-left py-3 px-4 font-semibold text-white">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white text-left text-black bg-[#223300]/50">
              <td class="py-3 px-4">1</td>
              <td class="py-3 px-4">Lani</td>
              <td class="py-3 px-4">1 ekor</td>
              <td class="py-3 px-4 space-x-4">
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
