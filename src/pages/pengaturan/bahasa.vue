<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Pengaturan / Pengaturan Bahasa</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">

      <form action="#" method="POST">
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Asnaf -->
          <div>
            <label for="asnaf" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Asnaf (Penerima Zakat)
            </label>
            <input
              id="asnaf"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nama asnaf"
            />
          </div>

          <!-- Cluster -->
          <div>
            <label for="cluster" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Cluster (Alamat)
            </label>
            <input
              id="cluster"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nama cluster"
            />
          </div>

          <!-- Muzakki -->
          <div>
            <label for="muzakki" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Muzakki (Pemberi Zakat)
            </label>
            <input
              id="muzakki"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nama muzakki"
            />
          </div>

          <!-- Blok -->
          <div>
            <label for="blok" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Blok (Nomor Alamat)
            </label>
            <input
              id="blok"
              type="text"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Masukkan nomor blok/alamat"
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
  name: 'PengaturanBahasa'
}
</script>
