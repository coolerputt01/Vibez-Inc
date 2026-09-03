<template>
  <nav class="fixed top-4 inset-x-0 z-50 px-4">
    <div
      class="relative max-w-6xl mx-auto h-16 px-5 flex items-center justify-between
      rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl
      shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
    >
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 z-10">
        <span class="text-white font-bold tracking-tight text-2xl">
          NSNV
        </span>
      </NuxtLink>

      <!-- Center Desktop Links -->
      <div
        class="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center
        rounded-full bg-white/5 border border-white/10 p-1"
      >
        <NuxtLink to="/aboutus" class="px-5 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-full transition">
          About Us
        </NuxtLink>

        <NuxtLink to="/music" class="px-5 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-full transition">
          Music
        </NuxtLink>

        <NuxtLink to="/tours" class="px-5 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-full transition">
          Tours
        </NuxtLink>
      </div>

      <!-- Contact -->
      <NuxtLink
        to="/contactus"
        class="hidden md:inline-flex z-10 px-5 py-2.5 text-sm font-medium text-black bg-white
        rounded-full hover:bg-white/90 transition"
      >
        Contact
      </NuxtLink>

      <!-- Mobile Hamburger -->
      <button
        @click="open = !open"
        class="md:hidden p-2 rounded-xl text-white hover:bg-white/10 transition"
      >
        ☰
      </button>
    </div>

    <!-- Mobile Menu -->
    <div
      v-if="open"
      class="md:hidden max-w-6xl mx-auto mt-3 p-2 rounded-2xl border border-white/10
      bg-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] flex flex-col"
    >
      <NuxtLink to="/aboutus" @click="open = false" class="px-4 py-3 text-sm text-white/75 hover:text-white hover:bg-white/10 rounded-xl">
        About Us
      </NuxtLink>

      <NuxtLink to="/music" @click="open = false" class="px-4 py-3 text-sm text-white/75 hover:text-white hover:bg-white/10 rounded-xl">
        Music
      </NuxtLink>

      <NuxtLink to="/tours" @click="open = false" class="px-4 py-3 text-sm text-white/75 hover:text-white hover:bg-white/10 rounded-xl">
        Tour
      </NuxtLink>

      <NuxtLink to="/contactus" @click="open = false" class="mt-1 px-4 py-3 text-sm font-medium text-black bg-white rounded-xl text-center">
        Contact
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>