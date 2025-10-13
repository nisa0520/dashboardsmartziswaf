<template>
  <!-- Header -->
  <div class="flex justify-between items-center mb-6">
    <div>
      <p class="text-lg text-[#223300]">Manajemen Zakat / Daftar Kurban / Tambah Data Kurban</p>
    </div>
  </div>

  <!-- Card -->
  <div>
    <div class="bg-white shadow-lg p-6 rounded-lg w-full">
      <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">
        Tambah Data Kurban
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
              Ambil data kurban sebelumnya
            </label>
          </div>

          <!-- Dropdown muncul di sebelah kanan ketika checkbox dicentang -->
          <div v-if="usePreviousData" class="flex-1">
            <select
              id="select-kurban"
              v-model="selectedKurban"
              @change="loadKurbanData"
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300]"
            >
              <option value="">-- Pilih Data Kurban --</option>
              <option v-for="kurban in kurbanList" :key="kurban.id" :value="kurban.id">
                {{ kurban.nama }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <form action="#" method="POST">
        
        <!-- Grid 2 kolom untuk input -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          
          <!-- Nama -->
          <div>
            <label for="nama" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Nama
            </label>
            <input
              id="nama"
              type="text"
              v-model="formData.nama"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Jenis Kurban -->
          <div>
            <label for="jenis-kurban" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jenis Kurban
            </label>
            <input
              id="jenis-kurban"
              type="text"
              v-model="formData.jenisKurban"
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

          <!-- Jumlah -->
          <div>
            <label for="jumlah" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Jumlah
            </label>
            <input
              id="jumlah"
              type="text"
              v-model="formData.jumlah"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Harga -->
          <div>
            <label for="harga" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Harga
            </label>
            <input
              id="harga"
              type="text"
              v-model="formData.harga"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Total Harga -->
          <div>
            <label for="total-harga" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Total Harga
            </label>
            <input
              id="total-harga"
              type="text"
              v-model="formData.totalHarga"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>

          <!-- Deskripsi -->
          <div>
            <label for="deskripsi" class="block text-sm font-medium text-[#223300] text-left mb-1">
              Deskripsi
            </label>
            <input
              id="deskripsi"
              type="text"
              v-model="formData.deskripsi"
              required
              class="block w-full rounded-md border border-[#ABABAB] px-3 py-2 text-sm focus:border-[#223300] focus:ring-[#223300] placeholder-gray-400"
              placeholder="Enter your user name"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex justify-end gap-4 mt-6">
          <RouterLink to="/manajemenKurban/kurban">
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
  name: 'TambahDataKurban',
  data() {
    return {
      usePreviousData: false,
      selectedKurban: '',
      // Data dummy untuk simulasi API
      kurbanList: [
        {
          id: 1,
          nama: 'Ahmad Sulaiman',
          jenisKurban: 'Kambing',
          cluster: 'Cluster A',
          blok: 'B12',
          jumlah: '1',
          harga: '3000000',
          totalHarga: '3000000',
          deskripsi: 'Kambing jantan umur 2 tahun'
        },
        {
          id: 2,
          nama: 'Budi Santoso',
          jenisKurban: 'Sapi',
          cluster: 'Cluster B',
          blok: 'A5',
          jumlah: '1',
          harga: '25000000',
          totalHarga: '25000000',
          deskripsi: 'Sapi betina umur 3 tahun'
        },
        {
          id: 3,
          nama: 'Siti Nurhaliza',
          jenisKurban: 'Kambing',
          cluster: 'Cluster C',
          blok: 'C8',
          jumlah: '2',
          harga: '3000000',
          totalHarga: '6000000',
          deskripsi: 'Kambing jantan umur 1.5 tahun'
        }
      ],
      formData: {
        nama: '',
        jenisKurban: '',
        cluster: '',
        blok: '',
        jumlah: '',
        harga: '',
        totalHarga: '',
        deskripsi: ''
      }
    }
  },
  methods: {
    loadKurbanData() {
      if (this.selectedKurban) {
        const kurban = this.kurbanList.find(k => k.id === this.selectedKurban);
        if (kurban) {
          this.formData = {
            nama: kurban.nama,
            jenisKurban: kurban.jenisKurban,
            cluster: kurban.cluster,
            blok: kurban.blok,
            jumlah: kurban.jumlah,
            harga: kurban.harga,
            totalHarga: kurban.totalHarga,
            deskripsi: kurban.deskripsi
          };
        }
      }
    }
  }
}
</script>