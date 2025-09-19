<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Profil / Informasi Pribadi</p>
    </div>
  </div>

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
       <div class="items-center mb-8 mt-12">
       <img src="profil.png">
       </div>
       <h2 class="font-bold text-[#223300]">Amilin</h2>
       <h4 class="text-[#363434] font-light mb-4">Admin</h4>
      <RouterLink
        to="/profile"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 hover:bg-[#4B5D16]/20 hover:text-[#223300]"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
        <span class="text-base"><img src="user.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>Informasi Pribadi
      </RouterLink>

      <!-- Settings Link -->
      <RouterLink
        to="/sandi"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 hover:bg-[#4B5D16]/20 hover:text-[#223300]"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
                    <span class="text-base"><img src="pw.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>
        Kata Sandi
      </RouterLink>

       <RouterLink
        to="/pin"
        class="flex items-center gap-3 p-2 rounded-md text-[#223300]/50 hover:bg-[#4B5D16]/20 hover:text-[#223300] mb-8"
        exact-active-class="bg-[#4B5D16]/20 text-[#223300] font-semibold"
      >
        <span class="text-base"><img src="dashboards.png" alt="filter" class="w-5 h-5 inline-block mr-2" /></span>PIN
      </RouterLink>
    </nav>
  </aside>

<aside>
  <!-- Data Table Section -->
  <div class="overflow-x-auto text-left">
    <div
      class="mt-10 sm:mx-auto sm:w-full sm:max-w-4xl bg-white shadow-lg p-6 rounded-lg"
    >
      <form action="#" method="POST" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Added Select Element -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 text-left"
            >Asnaf (Penerima Zakat)</label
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
            >Cluster (Alamat)</label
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
            >Muzakki (Pemberi Zakat)</label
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
            >Blok (Nomor Alamat)</label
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
  </aside>
</template>

<script>
</script>