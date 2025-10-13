<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Mustahik (Asnaf) / Tambah Data Mustahik</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">
        Tambah Data Mustahik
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
              Ambil data mustahik sebelumnya
            </label>
          </div>

          <!-- Dropdown muncul di sebelah kanan ketika checkbox dicentang -->
          <div v-if="usePreviousData" class="flex-1">
            <select
              id="select-mustahik"
              v-model="selectedMustahik"
              @change="loadMustahikData"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300]"
            >
              <option value="">-- Pilih Mustahik --</option>
              <option v-for="mustahik in mustahikList" :key="mustahik.id" :value="mustahik.id">
                {{ mustahik.nama }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <form action="#" method="POST">
        
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Nama Asnaf -->
          <div>
            <label for="nama-asnaf" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nama Asnaf
            </label>
            <input
              id="nama-asnaf"
              type="text"
              v-model="formData.namaAsnaf"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Cluster -->
          <div>
            <label for="cluster" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Cluster
            </label>
            <input
              id="cluster"
              type="text"
              v-model="formData.cluster"
              required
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
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Alamat -->
          <div>
            <label for="alamat" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Alamat
            </label>
            <input
              id="alamat"
              type="text"
              v-model="formData.alamat"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Umur -->
          <div>
            <label for="umur" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Umur
            </label>
            <input
              id="umur"
              type="text"
              v-model="formData.umur"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- No. Telp -->
          <div>
            <label for="no-telp" class="block text-sm font-medium text-[#223300] text-left mb-1">
              No. Telp
            </label>
            <input
              id="no-telp"
              type="text"
              v-model="formData.noTelp"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Banyaknya Tanggungan -->
          <div>
            <label for="tanggungan" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Banyaknya Tanggungan
            </label>
            <input
              id="tanggungan"
              type="text"
              v-model="formData.tanggungan"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jenis Asnaf -->
          <div>
            <label for="jenis-asnaf" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jenis Asnaf
            </label>
            <input
              id="jenis-asnaf"
              type="text"
              v-model="formData.jenisAsnaf"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <RouterLink to="/manajemenZakat/mustahik">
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
  name: 'TambahDataMustahik',
  data() {
    return {
      usePreviousData: false,
      selectedMustahik: '',
      // Data dummy untuk simulasi API
      mustahikList: [
        {
          id: 1,
          nama: 'Fatimah Zahra',
          namaAsnaf: 'Fatimah Zahra',
          cluster: 'Cluster A',
          blok: 'B12',
          alamat: 'Jl. Mawar No. 15',
          umur: '45',
          noTelp: '081234567890',
          tanggungan: '3',
          jenisAsnaf: 'Fakir'
        },
        {
          id: 2,
          nama: 'Abdullah Rahman',
          namaAsnaf: 'Abdullah Rahman',
          cluster: 'Cluster B',
          blok: 'A5',
          alamat: 'Jl. Melati No. 8',
          umur: '52',
          noTelp: '081298765432',
          tanggungan: '5',
          jenisAsnaf: 'Miskin'
        },
        {
          id: 3,
          nama: 'Khadijah Ibrahim',
          namaAsnaf: 'Khadijah Ibrahim',
          cluster: 'Cluster C',
          blok: 'C8',
          alamat: 'Jl. Anggrek No. 22',
          umur: '38',
          noTelp: '081355556666',
          tanggungan: '2',
          jenisAsnaf: 'Amil'
        }
      ],
      formData: {
        namaAsnaf: '',
        cluster: '',
        blok: '',
        alamat: '',
        umur: '',
        noTelp: '',
        tanggungan: '',
        jenisAsnaf: ''
      }
    }
  },
  methods: {
    loadMustahikData() {
      if (this.selectedMustahik) {
        const mustahik = this.mustahikList.find(m => m.id === this.selectedMustahik);
        if (mustahik) {
          this.formData = {
            namaAsnaf: mustahik.namaAsnaf,
            cluster: mustahik.cluster,
            blok: mustahik.blok,
            alamat: mustahik.alamat,
            umur: mustahik.umur,
            noTelp: mustahik.noTelp,
            tanggungan: mustahik.tanggungan,
            jenisAsnaf: mustahik.jenisAsnaf
          };
        }
      }
    }
  }
}
</script>