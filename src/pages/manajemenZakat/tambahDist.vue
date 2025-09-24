<template>
<!-- <div class="absolute inset-x-0 top-0 -z-10 bg-[#F5F6FA]"> -->
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Distribusi Zakat / Tambah Data Distribusi</p>
    </div>
  </div>

  <!-- Form -->
    <div class="overflow-x-auto text-left grid-cols-2">
      <div class="bg-white p-6 rounded-lg shadow-lg">
        <h2 class="text-lg font-semibold text-[#223300] text-left mb-2">Tambah Data Distribusi</h2>
        <form action="#" method="POST" class="grid grid-cols-1 gap-6">
          <div>
            <label for="username" class="block text-sm font-medium text-left text-gray-700">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm"
              placeholder="Enter your username"
            />
          </div>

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
            <label for="email" class="block text-sm font-medium text-left text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label for="phone" class="block text-sm font-medium text-left text-gray-700">Phone</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm"
              placeholder="Enter your phone number"
            />
          </div>

          <div class="flex justify-end gap-4 mt-4">
            <button
              type="button"
              class="px-8 py-2 rounded-lg border border-[#4B5D16] text-[#223300] hover:bg-gray-100 text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-8 py-2 rounded-lg bg-gradient-to-r from-[#4B5D16] to-[#223300] text-white text-sm"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
</template>

<script>
</script>