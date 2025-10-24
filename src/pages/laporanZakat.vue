<template>
  <div>
    <h3 class="text-lg font-semibold text-[#223300] text-left mb-4">Data Pembayaran Zakat</h3>
    <div class="overflow-x-auto">
      <table class="w-full text-sm border-collapse border border-gray-300">
        <thead class="bg-[#223300]">
          <tr>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">No</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Tahun</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Jumlah Keluarga</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Zakat Fitrah</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Zakat Fitrah</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Infaq/Shadaqoh/Wakaf</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Infaq</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Zakat Mal</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Uang Keseluruhan</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Total Beras Keseluruhan</th>
            <th class="text-left py-3 px-4 font-semibold text-white border border-gray-300">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr class="text-left text-black bg-[#223300]/50">
            <td class="py-3 px-4 border border-gray-300">1</td>
            <td class="py-3 px-4 border border-gray-300">2024</td>
            <td class="py-3 px-4 border border-gray-300">3</td>
            <td class="py-3 px-4 border border-gray-300">Rp20.000</td>
            <td class="py-3 px-4 border border-gray-300">20 Kg</td>
            <td class="py-3 px-4 border border-gray-300">Rp500.000</td>
            <td class="py-3 px-4 border border-gray-300">2 Kg</td>
            <td class="py-3 px-4 border border-gray-300">Rp100.000</td>
            <td class="py-3 px-4 border border-gray-300">Rp700.000</td>
            <td class="py-3 px-4 border border-gray-300">30 Kg</td>
            <th class="py-3 px-4 space-x-12 inline">
              <div class="flex items-center justify-center space-x-3">
                <RouterLink to="/manajemenZakat/arsipMuzakki">
                  <button class="flex items-center justify-center px-4 py-2 bg-[#F2B635] rounded-lg border border-[#223300]/50">
                    <p class="text-white">Muzakki</p>
                  </button>
                </RouterLink>
                <RouterLink to="/laporanCluster">
                  <button class="flex items-center justify-center px-4 py-2 bg-[#E45C10] rounded-lg border border-[#223300]/50">
                    <p class="text-white">Cluster</p>
                  </button>
                </RouterLink>
              </div>
            </th>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Pagination -->
    <div class="flex justify-between items-center mt-4">
      <span class="text-sm text-black">Halaman 1 dari 10</span>
      <div class="flex space-x-1">
        <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">«</button>
        <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">‹</button>
        <button class="px-3 py-1 rounded-xl bg-black text-white">1</button>
        <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">›</button>
        <button class="px-3 py-1 rounded-xl border border-black text-black hover:bg-gray-100">»</button>
      </div>
    </div>
    <div class="text-black text-left mt-4">
      Tampilkan
      <select class="border border-black text-[#223300] p-1 text-sm text-left">
        <option>5</option>
        <option>10</option>
        <option>15</option>
      </select>
      item dari total 10
    </div>
    <!-- Chart Section -->
    <div class="grid grid-cols-2 gap-2 mt-4">
      <!-- Chart 1: Total Uang Zakat Fitrah -->
      <div class="w-40 h-40 bg-white rounded-lg shadow-sm p-1">
        <h5 class="text-sm font-semibold text-[#223300] mb-1">Zakat Fitrah Uang</h5>
        <canvas id="chart-zakat-uang" style="height: 100%; width: 100%;"></canvas>
      </div>
      <!-- Chart 2: Total Beras Zakat Fitrah -->
      <div class="w-40 h-40 bg-white rounded-lg shadow-sm p-1">
        <h5 class="text-sm font-semibold text-[#223300] mb-1">Zakat Fitrah Beras</h5>
        <canvas id="chart-zakat-beras" style="height: 100%; width: 100%;"></canvas>
      </div>
      <!-- Chart 3: Total Uang Infaq/Shadaqoh/Wakaf -->
      <div class="w-40 h-40 bg-white rounded-lg shadow-sm p-1">
        <h5 class="text-sm font-semibold text-[#223300] mb-1">Infaq Uang</h5>
        <canvas id="chart-infaq-uang" style="height: 100%; width: 100%;"></canvas>
      </div>
      <!-- Chart 4: Total Beras Infaq -->
      <div class="w-40 h-40 bg-white rounded-lg shadow-sm p-1">
        <h5 class="text-sm font-semibold text-[#223300] mb-1">Infaq Beras</h5>
        <canvas id="chart-infaq-beras" style="height: 100%; width: 100%;"></canvas>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import Chart from 'chart.js/auto'

const chartData = {
  labels: ['2024'],
  zakatUang: [20000],
  zakatBeras: [20],
  infaqUang: [500000],
  infaqBeras: [2]
}

let zakatUangChart = null
let zakatBerasChart = null
let infaqUangChart = null
let infaqBerasChart = null

const initializeCharts = () => {
  // Chart 1: Zakat Fitrah Uang
  const ctx1 = document.getElementById('chart-zakat-uang').getContext('2d')
  zakatUangChart = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [{
        label: 'Uang (Rp)',
        data: chartData.zakatUang,
        backgroundColor: '#223300',
        borderColor: '#223300',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  })

  // Chart 2: Zakat Fitrah Beras
  const ctx2 = document.getElementById('chart-zakat-beras').getContext('2d')
  zakatBerasChart = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [{
        label: 'Beras (Kg)',
        data: chartData.zakatBeras,
        backgroundColor: '#F2B635',
        borderColor: '#F2B635',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  })

  // Chart 3: Infaq Uang
  const ctx3 = document.getElementById('chart-infaq-uang').getContext('2d')
  infaqUangChart = new Chart(ctx3, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [{
        label: 'Uang (Rp)',
        data: chartData.infaqUang,
        backgroundColor: '#E45C10',
        borderColor: '#E45C10',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  })

  // Chart 4: Infaq Beras
  const ctx4 = document.getElementById('chart-infaq-beras').getContext('2d')
  infaqBerasChart = new Chart(ctx4, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [{
        label: 'Beras (Kg)',
        data: chartData.infaqBeras,
        backgroundColor: '#D9D9D9',
        borderColor: '#D9D9D9',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  })
}

const updateCharts = () => {
  if (zakatUangChart) zakatUangChart.update()
  if (zakatBerasChart) zakatBerasChart.update()
  if (infaqUangChart) infaqUangChart.update()
  if (infaqBerasChart) infaqBerasChart.update()
}

onMounted(() => {
  initializeCharts()
  updateCharts()
})

onUnmounted(() => {
  if (zakatUangChart) zakatUangChart.destroy()
  if (zakatBerasChart) zakatBerasChart.destroy()
  if (infaqUangChart) infaqUangChart.destroy()
  if (infaqBerasChart) infaqBerasChart.destroy()
})
</script>