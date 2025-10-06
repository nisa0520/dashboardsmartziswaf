<template>
  <div class="bg-[#F5F6FA] inset-0 z-10 min-h-screen p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <p class="text-lg text-[#223300]">Manajemen Zakat / Kalkulasi Pembagian</p>
      </div>
    </div>

    <!-- Card Utama -->
    <div class="bg-white rounded-xl shadow-lg p-6 text-left">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-6">
        Konfigurasi Persentase Pembagian per Jenis Asnaf
      </h3>

      <!-- Grid Asnaf -->
      <form action="#" method="POST" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <!-- Fakir Miskin -->
        <div class="rounded-lg p-4">
          <h4 class="text-[#223300] font-semibold mb-3">Fakir Miskin</h4>
          <div class="space-y-3">
            <div>
              <label class="block text-sm text-gray-700 mb-1">Uang</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Rp ..."
              />
            </div>
            <div>
              <label class="block text-sm text-gray-700 mb-1">Beras</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Kg ..."
              />
            </div>
          </div>
        </div>

        <!-- Fisabilillah -->
        <div class=" rounded-lg p-4">
          <h4 class="text-[#223300] font-semibold mb-3">Fisabilillah</h4>
          <div class="space-y-3">
            <div>
              <label class="block text-sm text-gray-700 mb-1">Uang</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Rp ..."
              />
            </div>
            <div>
              <label class="block text-sm text-gray-700 mb-1">Beras</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Kg ..."
              />
            </div>
          </div>
        </div>

        <!-- Amilin -->
        <div class="rounded-lg p-4">
          <h4 class="text-[#223300] font-semibold mb-3">Amilin</h4>
          <div class="space-y-3">
            <div>
              <label class="block text-sm text-gray-700 mb-1">Uang</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Rp ..."
              />
            </div>
            <div>
              <label class="block text-sm text-gray-700 mb-1">Beras</label>
              <input
                type="text"
                class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
                placeholder="Kg ..."
              />
            </div>
          </div>
        </div>

        <!-- Harga Beras -->
        <div class="rounded-lg p-4">
          <h4 class="text-[#223300] font-semibold mb-3">Harga Beras</h4>
          <div>
            <label class="block text-sm text-gray-700 mb-1">Rp / kg</label>
            <input
              type="text"
              class="w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:ring-[#4B5D16] focus:border-[#4B5D16]"
              placeholder="Rp ..."
            />
          </div>
        </div>
      </form>

      <!-- Metode -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="p-4 border rounded-lg bg-white shadow-sm cursor-pointer hover:border-black">
          <h5 class="font-semibold text-black mb-2">Metode 1</h5>
          <p class="text-sm text-gray-600">Zakat dibagi merata ke semua Asnaf sesuai presentase. Shodaqoh tidak dihitung.</p>
        </div>
        <div class="p-4 border rounded-lg bg-white shadow-sm cursor-pointer hover:border-black">
          <h5 class="font-semibold text-black mb-2">Metode 2</h5>
          <p class="text-sm text-gray-600">Zakat dibagi merata ke semua Asnaf. Jumlah beras Amil & Fisabilillah diukur dengan jumlah Fakir Miskin.</p>
        </div>
        <div class="p-4 border rounded-lg bg-white shadow-sm cursor-pointer hover:border-black">
          <h5 class="font-semibold text-black mb-2">Metode 3</h5>
          <p class="text-sm text-gray-600">Zakat + Shodaqoh digabung, dibagi merata ke semua Asnaf. Jumlah beras Amil & Fisabilillah diukur dengan Fakir Miskin.</p>
        </div>
      </div>

      <!-- Tombol -->
      <div class="flex justify-end gap-4">
        <button
          type="button"
          class="px-8 py-2 rounded-lg border border-black/50 text-black hover:bg-gray-100 text-sm font-bold"
        >
          Batal
        </button>
        <button
          type="submit"
          class="px-8 py-2 rounded-lg bg-gradient-to-r from-[#4B5D16] to-[#223300] text-white text-sm font-bold"
        >
          Simpan
        </button>
      </div>
    </div>
  </div>
</template>
