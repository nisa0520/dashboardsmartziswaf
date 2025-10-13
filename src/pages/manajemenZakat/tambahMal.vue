<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Zakat Fitrah / Tambah Data Muzakki Zakat Mal</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">
        Tambah Data Muzakki
      </h3>
      
      <!-- Checkbox dan Dropdown dalam satu baris -->
      <div class="mb-6 pb-6 border-b border-[#ACACAC]">
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-2">
            <input 
              id="default-checkbox" 
              type="checkbox"
              v-model="usePreviousData"
              class="w-4 h-4 accent-[#4B5D16] border-gray-300 rounded"
            >
            <label for="default-checkbox" class="text-sm text-[#223300] whitespace-nowrap">
              Ambil data muzakki sebelumnya
            </label>
          </div>

          <!-- Dropdown muncul di sebelah kanan ketika checkbox dicentang -->
          <div v-if="usePreviousData" class="flex-1">
            <select
              id="select-muzakki"
              v-model="selectedMuzakki"
              @change="loadMuzakkiData"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300]"
            >
              <option value="">-- Pilih Muzakki --</option>
              <option v-for="muzakki in muzakkiList" :key="muzakki.id" :value="muzakki.id">
                {{ muzakki.nama }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <form action="#" method="POST">
        
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Nama Kepala Keluarga -->
          <div>
            <label for="nama-kk" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nama Kepala Keluarga
            </label>
            <input
              id="nama-kk"
              type="text"
              v-model="formData.namaKK"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Zakat Mal -->
          <div>
            <label for="zakat-mal" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Zakat Mal
            </label>
            <input
              id="zakat-mal"
              type="text"
              v-model="formData.zakatMal"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jenis Pembayaran -->
          <div>
            <label for="jenis-pembayaran" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jenis Pembayaran
            </label>
            <input
              id="jenis-pembayaran"
              type="text"
              v-model="formData.jenisPembayaran"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Section Data Tambahan -->
        <h4 class="text-base font-semibold text-[#223300] text-left mb-4 mt-8">
          Data Tambahan
        </h4>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Cluster -->
          <div>
            <label for="cluster" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Cluster
            </label>
            <input
              id="cluster"
              type="text"
              v-model="formData.cluster"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Nomor -->
          <div>
            <label for="nomor" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nomor Telepon
            </label>
            <input
              id="nomor"
              type="text"
              v-model="formData.nomor"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Blok -->
          <div>
            <label for="blok" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Blok
            </label>
            <input
              id="blok"
              type="text"
              v-model="formData.blok"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <RouterLink to="/manajemenZakat/kelolaZakat">
          <button
            type="button"
            class="px-8 py-2 rounded-lg border border-black/50 text-black font-bold hover:bg-gray-100 text-sm"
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
// import { RouterLink } from 'vue-router';

export default {
  name: 'TambahDataMuzakki',
  data() {
    return {
      usePreviousData: false,
      selectedMuzakki: '',
      // Data dummy untuk simulasi API
      muzakkiList: [
        {
          id: 1,
          nama: 'Ahmad Sulaiman',
          namaKK: 'Ahmad Sulaiman',
          zakatMal: '5000000',
          jenisPembayaran: 'Tunai',
          cluster: 'Cluster A',
          nomor: '001',
          blok: 'B12'
        },
        {
          id: 2,
          nama: 'Budi Santoso',
          namaKK: 'Budi Santoso',
          zakatMal: '7500000',
          jenisPembayaran: 'Transfer',
          cluster: 'Cluster B',
          nomor: '002',
          blok: 'A5'
        },
        {
          id: 3,
          nama: 'Siti Nurhaliza',
          namaKK: 'Siti Nurhaliza',
          zakatMal: '3000000',
          jenisPembayaran: 'Tunai',
          cluster: 'Cluster C',
          nomor: '003',
          blok: 'C8'
        }
      ],
      formData: {
        namaKK: '',
        zakatMal: '',
        jenisPembayaran: '',
        cluster: '',
        nomor: '',
        blok: ''
      }
    }
  },
  methods: {
    loadMuzakkiData() {
      if (this.selectedMuzakki) {
        const muzakki = this.muzakkiList.find(m => m.id === this.selectedMuzakki);
        if (muzakki) {
          this.formData = {
            namaKK: muzakki.namaKK,
            zakatMal: muzakki.zakatMal,
            jenisPembayaran: muzakki.jenisPembayaran,
            cluster: muzakki.cluster,
            nomor: muzakki.nomor,
            blok: muzakki.blok
          };
        }
      }
    }
  }
}
</script>