```vue
<script setup>
import { Music, ExternalLink, ChevronLeft, ChevronRight, MapPin, CalendarDays, ArrowRight } from '@lucide/vue'

const currentSlide = ref(0)

const { data: tracks } = await useFetch('/api/new-music')

// Show the latest 5 releases in the hero
const featuredTracks = computed(() => {
  if (!tracks.value?.length) return []

  return [...tracks.value]
    .sort((a, b) => {
      const dateA = new Date(a?.release_date || 0)
      const dateB = new Date(b?.release_date || 0)
      return dateB - dateA
    })
    .slice(0, 5)
})

// Auto advance carousel
let carouselInterval

onMounted(() => {
  carouselInterval = setInterval(() => {
    if (featuredTracks.value.length > 1) {
      currentSlide.value =
        (currentSlide.value + 1) % featuredTracks.value.length
    }
  }, 6000)
})

onUnmounted(() => {
  clearInterval(carouselInterval)
})

function nextSlide() {
  if (!featuredTracks.value.length) return

  currentSlide.value =
    (currentSlide.value + 1) % featuredTracks.value.length
}

function previousSlide() {
  if (!featuredTracks.value.length) return

  currentSlide.value =
    (currentSlide.value - 1 + featuredTracks.value.length) %
    featuredTracks.value.length
}

function goToSlide(index) {
  currentSlide.value = index
}

function formatDate(date) {
  if (!date) return ''

  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })
}

// Temporary tour data.
// Replace this with your /api/tours endpoint when you have it.
const tours = ref([
  {
    id: 1,
    date: '2026-09-12',
    city: 'Lagos',
    country: 'Nigeria',
    venue: 'TBA',
    status: 'Upcoming'
  },
  {
    id: 2,
    date: '2026-09-26',
    city: 'London',
    country: 'United Kingdom',
    venue: 'TBA',
    status: 'Upcoming'
  },
  {
    id: 3,
    date: '2026-10-10',
    city: 'Accra',
    country: 'Ghana',
    venue: 'TBA',
    status: 'Upcoming'
  }
])

const upcomingTours = computed(() => {
  return tours.value.slice(0, 3)
})
</script>

<template>
  <main class="bg-black text-white">

    <!-- ========================================= -->
    <!-- HERO / FEATURED RELEASES -->
    <!-- ========================================= -->

    <section
      class="relative min-h-[85vh] overflow-hidden bg-black"
    >

      <!-- Background artwork -->
      <div
        v-for="(track, index) in featuredTracks"
        :key="track.id"
        class="absolute inset-0 transition-opacity duration-1000"
        :class="currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      >
        <img
          :src="track.images?.[0]?.url"
          :alt="track.name"
        />

        <!-- Dark gradients -->
        <div class="absolute inset-0 bg-black/55"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/20"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
      </div>

      <!-- Hero content -->
      <div
        v-if="featuredTracks.length"
        class="relative z-10 min-h-[85vh] max-w-7xl mx-auto px-6 lg:px-10 flex items-center"
      >

        <div class="grid lg:grid-cols-2 gap-12 items-center w-full">

          <!-- Text -->
          <div>

            <p
              class="text-sm uppercase tracking-[0.3em] text-white/60 mb-5"
            >
              Latest Release
            </p>

            <h1
              class="text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight leading-[0.9]"
            >
              {{ featuredTracks[currentSlide]?.name }}
            </h1>

            <p class="mt-6 text-lg text-white/70">
              {{ featuredTracks[currentSlide]?.artists
                ?.map(artist => artist.name)
                .join(', ') }}
            </p>

            <p class="mt-2 text-sm text-white/45">
              {{ formatDate(featuredTracks[currentSlide]?.release_date) }}
            </p>

            <div class="flex items-center gap-4 mt-8">

              <a
                :href="featuredTracks[currentSlide]?.external_urls?.spotify"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-3 px-7 py-4 rounded-full
                       bg-white text-black font-medium
                       hover:bg-white/90 transition"
              >
                Listen on Spotify
                <ExternalLink class="w-4 h-4" />
              </a>

              <NuxtLink
                to="/music"
                class="inline-flex items-center gap-2 px-6 py-4
                       rounded-full border border-white/20
                       text-white hover:bg-white/10 transition"
              >
                All Music
                <ArrowRight class="w-4 h-4" />
              </NuxtLink>

            </div>

          </div>

          <!-- Artwork -->
          <div class="hidden lg:flex justify-center">

            <div
              class="relative w-[420px] aspect-square rounded-2xl overflow-hidden
                     shadow-2xl shadow-black/50"
            >

              <img
                :src="featuredTracks[currentSlide]?.images?.[0]?.url"
                :alt="featuredTracks[currentSlide]?.name"
                class="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>

      <!-- Carousel controls -->
      <div
        v-if="featuredTracks.length > 1"
        class="absolute z-20 bottom-10 left-0 right-0"
      >

        <div
          class="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between"
        >

          <!-- Indicators -->
          <div class="flex items-center gap-2">

            <button
              v-for="(_, index) in featuredTracks"
              :key="index"
              @click="goToSlide(index)"
              class="h-1.5 rounded-full transition-all duration-300"
              :class="
                currentSlide === index
                  ? 'w-10 bg-white'
                  : 'w-5 bg-white/30 hover:bg-white/50'
              "
              :aria-label="`Go to slide ${index + 1}`"
            />

          </div>

          <!-- Arrows -->
          <div class="flex items-center gap-2">

            <button
              @click="previousSlide"
              class="w-11 h-11 rounded-full border border-white/20
                     flex items-center justify-center
                     hover:bg-white hover:text-black transition"
              aria-label="Previous release"
            >
              <ChevronLeft class="w-5 h-5" />
            </button>

            <button
              @click="nextSlide"
              class="w-11 h-11 rounded-full border border-white/20
                     flex items-center justify-center
                     hover:bg-white hover:text-black transition"
              aria-label="Next release"
            >
              <ChevronRight class="w-5 h-5" />
            </button>

          </div>

        </div>

      </div>

      <!-- Loading -->
      <div
        v-if="!featuredTracks.length"
        class="relative z-10 min-h-[85vh] flex items-center justify-center"
      >
        <p class="text-white/50">
          Loading latest releases...
        </p>
      </div>

    </section>


    <!-- ========================================= -->
    <!-- LATEST MUSIC -->
    <!-- ========================================= -->

    <section class="bg-black py-24 px-6">

      <div class="max-w-7xl mx-auto">

        <!-- Section heading -->
        <div class="flex items-end justify-between mb-10">

          <div>
            <p class="text-sm uppercase tracking-[0.25em] text-white/40 mb-3">
              Discography
            </p>

            <h2 class="text-4xl md:text-5xl font-semibold">
              Latest Music
            </h2>
          </div>

          <NuxtLink
            to="/music"
            class="hidden sm:flex items-center gap-2
                   text-sm text-white/60 hover:text-white transition"
          >
            View all music
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>

        </div>


        <!-- Music grid -->
        <div
          v-if="tracks?.length"
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
        >

          <a
            v-for="track in tracks.slice(0, 5)"
            :key="track.id"
            :href="track.external_urls?.spotify"
            target="_blank"
            rel="noopener noreferrer"
            class="group"
          >

            <!-- Artwork -->
            <div
              class="relative overflow-hidden rounded-xl mb-4
                     bg-white/[0.05] aspect-square"
            >

              <img
                :src="track.images?.[0]?.url"
                :alt="track.name"
                class="w-full h-full object-cover
                       transition duration-500
                       group-hover:scale-105"
              />

              <div
                class="absolute inset-0 bg-black/20
                       group-hover:bg-black/5 transition"
              />

              <div
                class="absolute bottom-3 right-3
                       w-11 h-11 rounded-full
                       bg-white text-black
                       flex items-center justify-center
                       opacity-0 translate-y-3
                       group-hover:opacity-100
                       group-hover:translate-y-0
                       transition-all"
              >
                <ExternalLink class="w-5 h-5" />
              </div>

            </div>

            <!-- Info -->
            <h3
              class="font-medium truncate group-hover:text-white/70 transition"
            >
              {{ track.name }}
            </h3>

            <p class="text-sm text-white/40 truncate mt-1">
              {{ track.artists?.map(artist => artist.name).join(', ') }}
            </p>

          </a>

        </div>

        <!-- Mobile view all -->
        <NuxtLink
          to="/music"
          class="mt-10 flex sm:hidden items-center justify-center gap-2
                 w-full py-4 rounded-full
                 border border-white/10
                 text-sm text-white/70"
        >
          View all music
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>

      </div>

    </section>


    <!-- ========================================= -->
    <!-- TOURS -->
    <!-- ========================================= -->

    <section class="bg-[#080808] py-24 px-6">

      <div class="max-w-7xl mx-auto">

        <!-- Heading -->
        <div class="flex items-end justify-between mb-12">

          <div>
            <p class="text-sm uppercase tracking-[0.25em] text-white/40 mb-3">
              Live
            </p>

            <h2 class="text-4xl md:text-5xl font-semibold">
              Tour Dates
            </h2>
          </div>

          <NuxtLink
            to="/tours"
            class="hidden sm:flex items-center gap-2
                   text-sm text-white/60 hover:text-white transition"
          >
            View all tours
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>

        </div>


        <!-- Tour list -->
        <div class="border-t border-white/10">

          <NuxtLink
            v-for="tour in upcomingTours"
            :key="tour.id"
            to="/tours"
            class="group grid grid-cols-[90px_1fr_auto]
                   md:grid-cols-[130px_1fr_1fr_auto]
                   gap-5 md:gap-10
                   items-center
                   py-7
                   border-b border-white/10
                   hover:bg-white/[0.03]
                   transition"
          >

            <!-- Date -->
            <div>

              <p class="text-2xl font-semibold">
                {{ new Date(tour.date).getDate() }}
              </p>

              <p class="text-xs uppercase tracking-wider text-white/40">
                {{
                  new Date(tour.date).toLocaleDateString('en-US', {
                    month: 'short'
                  })
                }}
              </p>

            </div>


            <!-- Location -->
            <div>

              <div class="flex items-center gap-2">

                <MapPin class="w-4 h-4 text-white/40" />

                <h3 class="font-medium">
                  {{ tour.city }}
                </h3>

              </div>

              <p class="text-sm text-white/40 mt-1">
                {{ tour.country }}
              </p>

            </div>


            <!-- Venue -->
            <div class="hidden md:block">

              <p class="text-sm text-white/50">
                {{ tour.venue }}
              </p>

            </div>


            <!-- Arrow -->
            <div
              class="w-10 h-10 rounded-full border border-white/10
                     flex items-center justify-center
                     group-hover:bg-white
                     group-hover:text-black
                     transition"
            >
              <ArrowRight class="w-4 h-4" />
            </div>

          </NuxtLink>

        </div>


        <!-- Empty state -->
        <div
          v-if="!upcomingTours.length"
          class="py-16 text-center"
        >
          <CalendarDays
            class="w-8 h-8 mx-auto text-white/30 mb-4"
          />

          <p class="text-white/50">
            No upcoming tour dates at the moment.
          </p>
        </div>


        <!-- Mobile view all -->
        <NuxtLink
          to="/tours"
          class="mt-8 flex sm:hidden items-center justify-center gap-2
                 w-full py-4 rounded-full
                 border border-white/10
                 text-sm text-white/70"
        >
          View all tour dates
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>

      </div>

    </section>

  </main>
</template>
```
