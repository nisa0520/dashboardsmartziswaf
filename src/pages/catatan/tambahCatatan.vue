<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Catatan / Catatan Pengeluaran / Tambah Catatan Pengeluaran</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-6">
        Tambah Catatan Pengeluaran
      </h3>

      <form action="#" method="POST">
        
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Tanggal Pengeluaran -->
          <div>
            <label for="tanggal" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Tanggal Pengeluaran
            </label>
            <input
              id="tanggal"
              type="date"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
            />
          </div>

          <!-- Kategori Pengeluaran -->
          <div>
            <label for="kategori" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Kategori Pengeluaran
            </label>
            <input
              id="kategori"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jumlah -->
          <div>
            <label for="jumlah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah
            </label>
            <input
              id="jumlah"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- File -->
          <div>
            <label for="file" class="block text-sm font-medium text-[#223300] text-left mb-1">
              File
            </label>
            <input
              id="file"
              type="file"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:bg-[#4B5D16] file:text-white hover:file:bg-[#3a4a11] file:cursor-pointer"
            />
          </div>

          <!-- Keterangan -->
          <div>
            <label for="keterangan" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Keterangan
            </label>
            <input
              id="keterangan"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <RouterLink to="/catatan/pengeluaran">
          <button
            type="button"
            class="px-8 py-2 rounded-lg border border-black/50 text-black font-bold hover:bg-gray-100 text-sm"
          >
            Batal
          </button>
          </RouterLink>
          <button
            type="submit"
            class="px-8 py-2 rounded-lg bg-[#4B5D16] text-white text-sm font-bold hover:bg-[#3a4a11]"
          >
            Simpan
          </button>
        </div>

      </form>
    </div>
  </div>
</template>

<script>
// import { RouterLink } from 'vue-router';

export default {
  name: 'TambahCatatanPengeluaran'
}
</script>