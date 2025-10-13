<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Distribusi Zakat / Tambah Data Distribusi</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-6">
        Tambah Data Distribusi
      </h3>

      <form action="#" method="POST">
        
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Tanggal Distribusi -->
          <div>
            <label for="tanggal" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Tanggal Distribusi
            </label>
            <input
              id="tanggal"
              type="date"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
            />
          </div>

          <!-- Tujuan Distribusi -->
          <div>
            <label for="tujuan" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Tujuan Distribusi
            </label>
            <input
              id="tujuan"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Nama Penerima -->
          <div>
            <label for="nama-penerima" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nama Penerima
            </label>
            <input
              id="nama-penerima"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Telp. Penerima -->
          <div>
            <label for="telp-penerima" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Telp. Penerima
            </label>
            <input
              id="telp-penerima"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Penyalur Distribusi -->
          <div>
            <label for="penyalur" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Penyalur Distribusi
            </label>
            <input
              id="penyalur"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Tipe Zakat -->
          <div>
            <label for="tipe-zakat" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Tipe Zakat
            </label>
            <input
              id="tipe-zakat"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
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
          <RouterLink to="/manajemenZakat/distZakat">
          <button
            type="button"
            class="px-8 py-2 rounded-lg border border-black/50 text-black hover:bg-gray-100 text-sm font-bold"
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
export default {
  name: 'TambahDataDistribusi'
}
</script>