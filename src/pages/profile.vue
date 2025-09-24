<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Profil / Informasi Pribadi</p>
    </div>
  </div>

  <!-- Wrapper Sidebar + Form -->
  <div class="flex gap-6">
    <!-- Sidebar -->
<aside
    :class="[
      'h-screen/50 p-4 flex flex-col transition-all duration-300 shadow-lg rounded-lg',
      collapsed ? 'w-20' : 'w-60',
      'bg-white text-black overflow-y-auto'
    ]"
  >
  <!-- Sidebar header toggles collapse -->
    <nav class="flex flex-col gap-2">
      <!-- Dashboard Link -->
       <div class="items-center mb-4 mt-10">
       <img src="profil.png" class="h-40 w-40">
       </div>
       <h2 class="font-bold text-[#223300]">Amilin</h2>
       <h4 class="text-[#363434] font-light mb-4">Admin</h4>
      <RouterLink
        to="/profile"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
        <span class="text-base"><img src="user.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>Informasi Pribadi
      </RouterLink>

      <!-- Settings Link -->
      <RouterLink
        to="/sandi"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
        <span class="text-base"><img src="pw.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>
        Kata Sandi
      </RouterLink>

       <RouterLink
        to="/pin"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
        <span class="text-base"><img src="dashboards.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>PIN
      </RouterLink>
    </nav>
  </aside>

    <!-- Form -->
    <div class="flex-1">
      <div class="bg-white shadow-lg p-6 rounded-lg">
        <h2 class="text-lg font-semibold text-[#223300] text-left mb-2">Informasi Pribadi</h2>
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
  </div>
</template>
