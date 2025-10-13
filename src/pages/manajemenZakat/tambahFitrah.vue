<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Kelola Zakat Fitrah / Tambah Data Muzakki Zakat Fitrah</p>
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

          <!-- Jenis Zakat Fitrah -->
          <div>
            <label for="jenis-zakat" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jenis Zakat Fitrah
            </label>
            <input
              id="jenis-zakat"
              type="text"
              v-model="formData.jenisZakat"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jumlah Jiwa -->
          <div>
            <label for="jumlah-jiwa" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah Jiwa
            </label>
            <input
              id="jumlah-jiwa"
              type="text"
              v-model="formData.jumlahJiwa"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Zakat Fitrah -->
          <div>
            <label for="zakat-fitrah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Zakat Fitrah
            </label>
            <input
              id="zakat-fitrah"
              type="text"
              v-model="formData.zakatFitrah"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Total Zakat Fitrah -->
          <div>
            <label for="total-zakat" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Total Zakat Fitrah
            </label>
            <input
              id="total-zakat"
              type="text"
              v-model="formData.totalZakat"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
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
              v-model="formData.fidyah"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Uang Infaq -->
          <div>
            <label for="uang-infaq" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Uang Infaq
            </label>
            <input
              id="uang-infaq"
              type="text"
              v-model="formData.uangInfaq"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Beras Infaq -->
          <div>
            <label for="beras-infaq" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Beras Infaq
            </label>
            <input
              id="beras-infaq"
              type="text"
              v-model="formData.berasInfaq"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jumlah Ziswaf Uang -->
          <div>
            <label for="ziswaf-uang" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah Ziswaf Uang
            </label>
            <input
              id="ziswaf-uang"
              type="text"
              v-model="formData.ziswafUang"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jumlah Ziswaf Beras -->
          <div>
            <label for="ziswaf-beras" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah Ziswaf Beras
            </label>
            <input
              id="ziswaf-beras"
              type="text"
              v-model="formData.ziswafBeras"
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

          <!-- Nomor Telepon -->
          <div>
            <label for="nomor-telepon" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nomor Telepon
            </label>
            <input
              id="nomor-telepon"
              type="text"
              v-model="formData.nomorTelepon"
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

        <!-- Section Nama Peserta Zakat -->
        <h4 class="text-base font-semibold text-[#223300] text-left mb-4 mt-8">
          Nama Peserta Zakat:
        </h4>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Nama Peserta Ke-1 -->
          <div>
            <label for="peserta-1" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nama Peserta Ke-1
            </label>
            <input
              id="peserta-1"
              type="text"
              v-model="formData.peserta1"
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
  name: 'TambahDataMuzakkiFitrah',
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
          jenisZakat: 'Beras',
          jumlahJiwa: '5',
          zakatFitrah: '15000',
          totalZakat: '75000',
          fidyah: '0',
          uangInfaq: '50000',
          berasInfaq: '2',
          ziswafUang: '125000',
          ziswafBeras: '2',
          jenisPembayaran: 'Tunai',
          cluster: 'Cluster A',
          nomorTelepon: '081234567890',
          blok: 'B12',
          peserta1: 'Ahmad Sulaiman'
        },
        {
          id: 2,
          nama: 'Budi Santoso',
          namaKK: 'Budi Santoso',
          jenisZakat: 'Uang',
          jumlahJiwa: '4',
          zakatFitrah: '50000',
          totalZakat: '200000',
          fidyah: '25000',
          uangInfaq: '100000',
          berasInfaq: '0',
          ziswafUang: '325000',
          ziswafBeras: '0',
          jenisPembayaran: 'Transfer',
          cluster: 'Cluster B',
          nomorTelepon: '081298765432',
          blok: 'A5',
          peserta1: 'Budi Santoso'
        },
        {
          id: 3,
          nama: 'Siti Nurhaliza',
          namaKK: 'Siti Nurhaliza',
          jenisZakat: 'Beras',
          jumlahJiwa: '3',
          zakatFitrah: '15000',
          totalZakat: '45000',
          fidyah: '0',
          uangInfaq: '30000',
          berasInfaq: '1',
          ziswafUang: '75000',
          ziswafBeras: '1',
          jenisPembayaran: 'Tunai',
          cluster: 'Cluster C',
          nomorTelepon: '081355556666',
          blok: 'C8',
          peserta1: 'Siti Nurhaliza'
        }
      ],
      formData: {
        namaKK: '',
        jenisZakat: '',
        jumlahJiwa: '',
        zakatFitrah: '',
        totalZakat: '',
        fidyah: '',
        uangInfaq: '',
        berasInfaq: '',
        ziswafUang: '',
        ziswafBeras: '',
        jenisPembayaran: '',
        cluster: '',
        nomorTelepon: '',
        blok: '',
        peserta1: ''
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
            jenisZakat: muzakki.jenisZakat,
            jumlahJiwa: muzakki.jumlahJiwa,
            zakatFitrah: muzakki.zakatFitrah,
            totalZakat: muzakki.totalZakat,
            fidyah: muzakki.fidyah,
            uangInfaq: muzakki.uangInfaq,
            berasInfaq: muzakki.berasInfaq,
            ziswafUang: muzakki.ziswafUang,
            ziswafBeras: muzakki.ziswafBeras,
            jenisPembayaran: muzakki.jenisPembayaran,
            cluster: muzakki.cluster,
            nomorTelepon: muzakki.nomorTelepon,
            blok: muzakki.blok,
            peserta1: muzakki.peserta1
          };
        }
      }
    }
  }
}
</script>