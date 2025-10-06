<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Pengaturan / Konfigurasi Pencatatan</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <form action="#" method="POST">
        <!-- Grid 2 kolom -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Zakat Fitrah -->
          <div>
            <label for="fitrah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Zakat Fitrah
            </label>
            <input
              id="fitrah"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nominal zakat fitrah"
            />
          </div>

          <!-- Zakat Mal -->
          <div>
            <label for="mal" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Zakat Mal
            </label>
            <input
              id="mal"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nominal zakat mal"
            />
          </div>

          <!-- Infaq -->
          <div>
            <label for="infaq" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Infaq
            </label>
            <input
              id="infaq"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nominal infaq"
            />
          </div>

          <!-- Fidyah -->
          <div>
            <label for="fidyah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Fidyah
            </label>
            <input
              id="fidyah"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nominal fidyah"
            />
          </div>

          <!-- Wakaf -->
          <div>
            <label for="wakaf" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Wakaf
            </label>
            <input
              id="wakaf"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nominal wakaf"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <button
            type="button"
            class="px-8 py-2 rounded-lg border border-black/50 text-black hover:bg-gray-100 text-sm font-bold"
          >
            Batal
          </button>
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
  name: 'KonfigurasiPencatatan'
}
</script>
