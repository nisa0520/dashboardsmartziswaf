<template>
  <!-- <div class="absolute inset-x-0 top-0 -z-10">
    <img src="bg6.png" alt="background" class="w-full" />
  </div> -->
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Pengaturan / Konfigurasi Pencatatan</p>
    </div>
  </div>

  <!-- Data Table Section -->
  <div class="overflow-x-auto text-left">
    <div
      class="mt-10 sm:mx-auto sm:w-full sm:max-w-4xl bg-white shadow-lg p-6 rounded-lg"
    >
      <form action="#" method="POST" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Added Select Element -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 text-left"
            >Zakat Fitrah</label
          >
          <div class="mt-1">
            <input
              id="email"
              type="email"
              name="email"
              autocomplete="email"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="name@email.xyz"
            />
          </div>
        </div>

        <div>
          <label for="namaDKM" class="block text-sm font-medium text-gray-700 text-left"
            >Fidyah</label
          >
          <div class="mt-1">
            <input
              id="namaDKM"
              type="text"
              name="namaDKM"
              autocomplete="name"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="Rahmat Adi"
            />
          </div>
        </div>

        <div>
          <label for="noTelp" class="block text-sm font-medium text-gray-700 text-left"
            >Zakat Mal</label
          >
          <div class="mt-1">
            <input
              id="noTelp"
              type="tel"
              name="noTelp"
              autocomplete="tel"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="089xxxxxxx"
            />
          </div>
        </div>

        <div>
          <label for="alamat" class="block text-sm font-medium text-gray-700 text-left"
            >Wakaf</label
          >
          <div class="mt-1">
            <input
              id="alamat"
              type="text"
              name="alamat"
              autocomplete="address"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="Jln. ABC No.xx"
            />
          </div>
        </div>

        <div>
          <label for="alamat" class="block text-sm font-medium text-gray-700 text-left"
            >Infaq</label
          >
          <div class="mt-1">
            <input
              id="alamat"
              type="text"
              name="alamat"
              autocomplete="address"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="Jln. ABC No.xx"
            />
          </div>
        </div>
         <div class="flex justify-between items-center mt-4">
      <div class="flex space-x-12">
        <button
          class="px-8 py-2 rounded-lg border border-[#4B5D16] text-[#223300] hover:bg-gray-100 text-sm"
        >
          Batal
        </button>
        <button
          class="px-8 py-2 rounded-lg bg-gradient-to-r from-[#4B5D16] to-[#223300] text-white hover:bg-gray-100 text-sm"
        >
          Simpan
        </button>
      </div>
    </div>
    </form>
    </div>
  </div>
</template>

<script>
</script>