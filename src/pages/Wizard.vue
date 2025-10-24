<template>
  <div class="p-8 bg-[#F6F6F6] min-h-screen flex flex-col items-center">
    <!-- STEP INDICATOR - Lebih bulat dan lebar -->
    <div class="w-full max-w-5xl px-8 py-6 mb-8 bg-white rounded-2xl shadow-md">
      <div class="flex justify-between items-center">
        <template v-for="(step, index) in steps" :key="index">
          <div class="flex items-center flex-1">
            <div class="flex items-center gap-4 flex-1">
              <div
                class="flex items-center justify-center w-16 h-16 rounded-full font-bold text-lg transition-all duration-300"
                :class="{
                  'bg-[#4B5D16] text-white': index + 1 <= activeStep,
                  'bg-gray-200 text-[#223300]': index + 1 > activeStep
                }"
              >
                <template v-if="index + 1 < activeStep">✔</template>
                <template v-else>{{ index + 1 }}</template>
              </div>
              <div class="flex flex-col items-start">
                <h3
                  class="text-base font-semibold"
                  :class="index + 1 <= activeStep ? 'text-[#223300]' : 'text-gray-400'"
                >
                  {{ step.title }}
                </h3>
                <p class="text-sm text-gray-400">{{ step.subtitle }}</p>
              </div>
            </div>
            <div
              v-if="index + 1 !== steps.length"
              class="flex-1 h-1 mx-4 rounded-full"
              :class="index + 1 < activeStep ? 'bg-[#4B5D16]' : 'bg-gray-200'"
            ></div>
          </div>
        </template>
      </div>
    </div>

    <!-- CONTENT CARD -->
    <div class="bg-white rounded-2xl shadow-xl p-8 w-full max-w-5xl">
      <!-- TAB 1 - 2 Kolom: Gambar kiri, Teks kanan -->
      <div v-if="activeStep === 1" class="flex gap-8 items-center">
        <div class="w-1/2 flex justify-center">
          <img src="/pana.png" alt="Welcome" class="w-3/4" />
        </div>
        <div class="w-1/2 text-left">
          <h2 class="text-3xl font-bold text-[#223300] mb-4">Selamat Datang!</h2>
          <p class="text-[#223300] text-lg leading-relaxed">
            Mari kita siapkan akun Anda untuk pengalaman terbaik menggunakan SmartZiswaf
          </p>
        </div>
      </div>

      <!-- TAB 2 - 2 Kolom: Gambar kiri, Form kanan -->
      <div v-if="activeStep === 2" class="flex gap-8 items-center">
        <div class="w-1/2 flex justify-center">
          <img src="/pwku.png" alt="Password" class="w-2/3" />
        </div>
        <div class="w-1/2 space-y-6">
          <h2 class="text-3xl font-bold text-[#223300] mb-4">Ganti Kata Sandi</h2>
          <div>
            <label class="text-[#223300] text-sm font-medium block mb-2">Kata Sandi</label>
            <input
              type="password"
              placeholder="Masukkan Kata Sandi"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
          </div>
          <div>
            <label class="text-[#223300] text-sm font-medium block mb-2">Konfirmasi Kata Sandi</label>
            <input
              type="password"
              placeholder="Konfirmasi Kata Sandi"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
          </div>
        </div>
      </div>

      <!-- TAB 3 - 2 Kolom: Upload kiri, Form kanan -->
      <div v-if="activeStep === 3">
        <h2 class="text-3xl font-bold text-[#223300] mb-6 text-left">Isi Biodata</h2>
        <div class="flex gap-8">
          <div class="w-1/2 border-2 border-dashed border-[#4B5D16] p-8 rounded-lg text-center flex flex-col justify-center">
            <img src="/cloud.png" alt="Upload" class="w-16 mx-auto mb-3" />
            <p class="text-[#223300] text-sm mb-1">Drag & Drop avatar Anda di sini</p>
            <p class="text-[#223300] text-sm mb-1">atau</p>
            <p class="font-medium text-[#223300] text-sm">File Browser</p>
          </div>
          <div class="w-1/2 space-y-4">
            <input
              type="text"
              placeholder="User Name"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
            <input
              type="text"
              placeholder="Nama"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
            <input
              type="email"
              placeholder="Email"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
            <input
              type="tel"
              placeholder="Phone"
              class="w-full border border-gray-300 rounded-md p-3 text-sm"
            />
          </div>
        </div>
      </div>

      <!-- TAB 4 -->
      <div v-if="activeStep === 4">
        <h2 class="text-3xl font-bold text-[#223300] mb-6 text-left">Syarat dan Ketentuan</h2>
        <div class="border border-gray-300 p-6 rounded-lg h-48 overflow-y-auto text-left bg-gray-50">
          <p class="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
        <div class="mt-6 flex items-center gap-3">
          <input type="checkbox" class="accent-[#4B5D16] w-5 h-5" />
          <label class="text-[#223300] text-sm">
            Saya Setuju dengan <b>Term & Condition</b>
          </label>
        </div>
      </div>

      <!-- TAB 5 - 2 Kolom: Gambar kiri, Teks kanan -->
      <div v-if="activeStep === 5" class="flex gap-8 items-center">
        <div class="w-1/2 flex justify-center">
          <img src="/finish.png" alt="Finish" class="w-3/4" />
        </div>
        <div class="w-1/2 text-left">
          <h2 class="text-3xl font-bold text-[#223300] mb-4">Selesai!</h2>
          <p class="text-[#223300] text-lg leading-relaxed">
            Akun Anda sudah siap digunakan. Klik tombol "Mulai" di bawah untuk memakai SmartZiswaf.
          </p>
        </div>
      </div>

      <!-- BUTTONS -->
      <div class="mt-10 flex justify-end gap-4">
        <button
          v-if="activeStep > 1 && activeStep < 5"
          @click="prevStep"
          class="px-6 py-3 border-2 border-[#223300] text-[#223300] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Kembali
        </button>
        <button
          v-if="activeStep < 5"
          @click="nextStep"
          class="px-8 py-3 bg-[#4B5D16] text-white rounded-lg text-sm font-medium hover:bg-[#223300] transition-colors"
        >
          Selanjutnya
        </button>
        <button
          v-if="activeStep === 5"
          class="px-8 py-3 bg-[#4B5D16] text-white rounded-lg text-sm font-medium hover:bg-[#223300] transition-colors"
        >
          Mulai
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeStep = ref(1)
const steps = [
  { title: "Selamat Datang!", subtitle: "Persiapan Awal" },
  { title: "Ganti Kata Sandi", subtitle: "Keamanan Akun" },
  { title: "Isi Biodata", subtitle: "Lengkapi Profil Anda" },
  { title: "Syarat & Ketentuan", subtitle: "Kebijakan Platform" },
  { title: "Selesai", subtitle: "" },
]

const nextStep = () => {
  if (activeStep.value < steps.length) activeStep.value++
}
const prevStep = () => {
  if (activeStep.value > 1) activeStep.value--
}
</script>