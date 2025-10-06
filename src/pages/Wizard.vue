<template>
  <div class="p-8 bg-[#F6F6F6] min-h-screen">
    <!-- STEP INDICATOR -->
    <div class="px-8 py-4 mb-8">
      <div class="flex justify-center items-center gap-6">
        <template v-for="(step, index) in steps" :key="index">
          <!-- Step item -->
          <div class="flex items-center gap-2">
            <div
              class="flex items-center justify-center w-8 h-8 rounded-full font-semibold"
              :class="{
                'bg-[#4B5D16] text-white': index + 1 === activeStep,
                'bg-[#4B5D16] text-white': index + 1 < activeStep,
                'bg-gray-200 text-[#223300]': index + 1 > activeStep
              }"
            >
              <template v-if="index + 1 < activeStep">✔</template>
              <template v-else>{{ String(index + 1).padStart(2, '0') }}</template>
            </div>
            <div class="flex flex-col items-start">
              <h3
                class="text-sm font-semibold"
                :class="index + 1 <= activeStep ? 'text-[#223300]' : 'text-gray-400'"
              >
                {{ step.title }}
              </h3>
              <p class="text-xs text-gray-400">{{ step.subtitle }}</p>
            </div>
          </div>

          <!-- Line -->
          <div
            v-if="index + 1 !== steps.length"
            class="w-20 h-[2px]"
            :class="index + 1 < activeStep ? 'bg-[#4B5D16]' : 'bg-gray-200'"
          ></div>
        </template>
      </div>
    </div>

    <!-- CONTENT CARD -->
    <div class="bg-white rounded-xl shadow-lg p-10 flex justify-center items-center text-center relative">
      <div v-if="activeStep === 1" class="flex flex-col items-center">
        <img src="/pana.png" alt="Welcome" class="w-1/3 mb-6" />
        <h2 class="text-2xl font-bold text-[#223300] mb-3">Selamat Datang!</h2>
        <p class="text-[#223300] mb-6">
          Mari kita siapkan akun Anda untuk pengalaman terbaik menggunakan SmartZiswaf
        </p>
      </div>

      <div v-if="activeStep === 2" class="flex flex-col items-center w-full">
        <img src="/pwku.png" alt="Password" class="w-1/4 mb-6" />
        <h2 class="text-2xl font-bold text-[#223300] mb-4">Ganti Kata Sandi</h2>
        <div class="w-full md:w-1/2 space-y-4 text-left">
          <div>
            <label class="text-[#223300] text-sm font-semibold">Kata Sandi</label>
            <input
              type="password"
              placeholder="Enter your Password"
              class="w-full border rounded-md p-2 mt-1"
            />
          </div>
          <div>
            <label class="text-[#223300] text-sm font-semibold">Konfirmasi Kata Sandi</label>
            <input
              type="password"
              placeholder="Enter your Password"
              class="w-full border rounded-md p-2 mt-1"
            />
          </div>
        </div>
      </div>

      <div v-if="activeStep === 3" class="flex flex-col items-center w-full">
        <h2 class="text-2xl font-bold text-[#223300] mb-4 text-left">Isi Biodata</h2>
        <div class="flex gap-6 justify-center w-full">
          <div
            class="w-1/2 border-2 border-dashed border-[#4B5D16] p-6 rounded-lg text-center"
          >
            <img src="/cloud.png" class="w-10 mx-auto mb-2" />
            <p class="text-[#223300]">Drag & Drop avatar Anda di sini</p>
            <p class="text-[#223300]">atau</p>
            <p class="font-semibold text-[#223300]">File Browser</p>
          </div>

          <div class="w-1/2 space-y-3 text-left">
            <input
              type="text"
              placeholder="User Name"
              class="w-full border rounded-md p-2"
            />
            <input type="text" placeholder="Nama" class="w-full border rounded-md p-2" />
            <input type="email" placeholder="Email" class="w-full border rounded-md p-2" />
            <input type="tel" placeholder="Phone" class="w-full border rounded-md p-2" />
          </div>
        </div>
      </div>

      <div v-if="activeStep === 4" class="flex flex-col items-center w-full">
        <h2 class="text-2xl font-bold text-[#223300] mb-4 text-left">Syarat dan Ketentuan</h2>
        <div class="border p-4 rounded-md w-full md:w-2/3 h-48 overflow-y-auto text-left">
          <p class="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. 
            Quis aute iure reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
            Excepteur sint obcaecat cupiditat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        <div class="mt-4 flex items-center gap-2">
          <input type="checkbox" class="accent-[#4B5D16]" />
          <label class="text-[#223300] text-sm">
            Saya Setuju dengan <b>Term & Condition</b>
          </label>
        </div>
      </div>

      <div v-if="activeStep === 5" class="flex flex-col items-center">
        <img src="/finish.png" alt="Finish" class="w-1/3 mb-6" />
        <h2 class="text-2xl font-bold text-[#223300] mb-3">Selesai!</h2>
        <p class="text-[#223300] mb-6">
          Akun Anda sudah siap digunakan. Klik tombol “Mulai” di bawah untuk memakai SmartZiswaf.
        </p>
      </div>

      <!-- BUTTONS -->
      <div class="absolute bottom-6 right-10 flex gap-3">
        <button
          v-if="activeStep > 1 && activeStep < 5"
          @click="prevStep"
          class="px-6 py-2 border border-[#223300] text-[#223300] rounded-md"
        >
          Kembali
        </button>
        <button
          v-if="activeStep < 5"
          @click="nextStep"
          class="px-6 py-2 bg-[#4B5D16] text-white rounded-md hover:bg-[#223300]"
        >
          Selanjutnya
        </button>
        <button
          v-if="activeStep === 5"
          class="px-6 py-2 bg-[#4B5D16] text-white rounded-md hover:bg-[#223300]"
        >
          Mulai
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SmartZiswafWizard",
  data() {
    return {
      activeStep: 1,
      steps: [
        { title: "Selamat Datang!", subtitle: "Lorem Ipsum is simply" },
        { title: "Ganti Kata Sandi", subtitle: "Lorem Ipsum is simply" },
        { title: "Isi Biodata", subtitle: "Lorem Ipsum is simply" },
        { title: "Syarat & Ketentuan", subtitle: "Lorem Ipsum is simply" },
        { title: "Selesai", subtitle: "" },
      ],
    };
  },
  methods: {
    nextStep() {
      if (this.activeStep < this.steps.length) this.activeStep++;
    },
    prevStep() {
      if (this.activeStep > 1) this.activeStep--;
    },
  },
};
</script>
