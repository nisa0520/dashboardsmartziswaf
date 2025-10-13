<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Kurban / Distribusi Kurban / Tambah Data Distribusi</p>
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

          <!-- RT dan RW dalam satu card -->
          <div>
            <div class="grid grid-cols-2 gap-3">
              <!-- RT -->
              <div>
                <label for="rt" class="block text-sm font-medium text-[#223300] text-left mb-1">
                  RT
                </label>
                <input
                  id="rt"
                  type="text"
                  required
                  class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
                  placeholder="Enter your user name"
                />
              </div>

              <!-- RW -->
              <div>
                <label for="rw" class="block text-sm font-medium text-[#223300] text-left mb-1">
                  RW
                </label>
                <input
                  id="rw"
                  type="text"
                  required
                  class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
                  placeholder="Enter your user name"
                />
              </div>
            </div>
          </div>

          <!-- Desa -->
          <div>
            <label for="desa" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Desa
            </label>
            <input
              id="desa"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jumlah dengan satuan kg -->
          <div>
            <label for="jumlah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah
            </label>
            <div class="relative">
              <input
                id="jumlah"
                type="text"
                required
                class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 pr-12 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
                placeholder="Enter your user name"
              />
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">kg</span>
            </div>
          </div>

          <!-- No. Telp -->
          <div>
            <label for="no-telp" class="block text-sm font-medium text-[#223300] text-left mb-1">
              No. Telp
            </label>
            <input
              id="no-telp"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <RouterLink to="/manajemenKurban/distKurban">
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
  name: 'TambahDataDistribusiKurban'
}
</script>