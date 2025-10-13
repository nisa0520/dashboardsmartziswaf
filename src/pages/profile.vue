<template>
  <!-- Full Background Abu -->
  <div class="min-h-screen w-full bg-gray-200">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <p class="text-lg text-[#223300]">Profil / Informasi Pribadi</p>
      </div>
    </div>

    <!-- Wrapper Sidebar + Form -->
    <div class="flex gap-6 p-6">
      <!-- Sidebar -->
      <aside
        :class="[
          'p-4 flex flex-col transition-all duration-300 shadow-lg rounded-lg',
          // collapsed ? 'w-20' : 'w-60',
          'bg-white text-black overflow-y-auto'
        ]"
      >
        <!-- Sidebar header toggles collapse -->
        <nav class="flex flex-col gap-2">
          <!-- Foto Profil -->
          <div class="relative flex justify-center items-center mb-4 mt-6">
            <img
              src="profil.png"
              class="h-36 w-36 rounded-full object-cover border-4 border-white shadow-md"
            />

            <!-- Tombol Edit -->
            <button
              type="button"
              class="absolute bottom-2 right-11 translate-x-1 translate-y-1 bg-[#223300] hover:bg-[#4B5D16] text-white p-2 rounded-full shadow-md"
            >
              <img src="patlot.png" alt="edit" class="w-6 h-6" />
            </button>
          </div>
          <h2 class="font-bold text-[#223300]">Amilin</h2>
          <h4 class="text-[#363434] font-light mb-4">Admin</h4>

          <RouterLink
            to="/profile"
            class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
            exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
          >
            <img src="user.png" alt="filter" class="w-5 h-5" /> Informasi Pribadi
          </RouterLink>

          <RouterLink
            to="/sandi"
            class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
            exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
          >
            <img src="pw.png" alt="filter" class="w-5 h-5" /> Kata Sandi
          </RouterLink>

          <RouterLink
            to="/pin"
            class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
            exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
          >
            <img src="dashboards.png" alt="filter" class="w-5 h-5" /> PIN
          </RouterLink>
        </nav>
      </aside>

      <!-- Form -->
      <div class="flex-1">
        <div class="bg-white shadow-lg p-8 rounded-lg text-left">
          <h2 class="text-lg font-semibold text-[#223300] mb-6">Informasi Pribadi</h2>
          <form
            action="#"
            method="POST"
            class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
          >
            <!-- Username -->
            <div>
              <label for="username" class="block text-sm font-medium text-gray-700 mb-1"
                >Username</label
              >
              <input
                id="username"
                type="text"
                name="username"
                class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#4B5D16]"
                placeholder="Enter your username"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1"
                >Email</label
              >
              <input
                id="email"
                type="email"
                name="email"
                class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#4B5D16]"
                placeholder="Enter your email"
              />
            </div>

            <!-- Nama -->
            <div>
              <label for="nama" class="block text-sm font-medium text-gray-700 mb-1"
                >Nama</label
              >
              <input
                id="nama"
                type="text"
                name="nama"
                class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#4B5D16]"
                placeholder="Enter your name"
              />
            </div>

            <!-- Phone -->
            <div>
              <label for="phone" class="block text-sm font-medium text-gray-700 mb-1"
                >Phone</label
              >
              <input
                id="phone"
                type="tel"
                name="phone"
                class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#4B5D16]"
                placeholder="Enter your phone number"
              />
            </div>

            <!-- Tombol -->
            <div class="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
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
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
