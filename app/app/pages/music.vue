<script setup>
const { data: tracks, pending } = await useFetch('/api/music')

const search = ref('')
const hoveredIndex = ref(null)

function formatDuration(ms) {
  const minutes = Math.floor(ms / 60000)
  const seconds = Math.floor((ms % 60000) / 1000)
    .toString()
    .padStart(2, '0')

  return `${minutes}:${seconds}`
}

const filteredTracks = computed(() => {
  if (!tracks.value) return []

  return tracks.value.filter(track =>
    track.name.toLowerCase().includes(search.value.toLowerCase()) ||
    track.album?.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

const featuredTrack = computed(() => tracks.value?.[0])
</script>


<template>

<main class="min-h-screen bg-[#050505] text-white overflow-hidden">


<!-- Background glow -->
<div class="fixed inset-0 pointer-events-none">
  <div class="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-700/20 blur-[160px] rounded-full"/>
</div>



<!-- Hero -->

<section class="relative max-w-7xl mx-auto px-6 pt-32 pb-16">

<div class="flex flex-col md:flex-row items-center gap-12">


<div class="flex-1">

<p class="text-xs uppercase tracking-[0.3em] text-white/40 mb-5">
Discography
</p>


<h1 class="text-6xl md:text-8xl font-black tracking-tight">
Seyi
<span class="text-white/40">
Vibez
</span>
</h1>


<p class="mt-5 text-white/50 text-lg max-w-md">
Explore the latest sounds, albums and releases from Seyi Vibez.
</p>


<div class="mt-8 flex gap-4">

<div class="px-5 py-3 rounded-full bg-white/10 backdrop-blur border border-white/10">
{{ tracks?.length || 0 }} Tracks
</div>


<div class="px-5 py-3 rounded-full bg-white/10 backdrop-blur border border-white/10">
Spotify
</div>

</div>

</div>




<!-- Featured -->

<div
v-if="featuredTrack"
class="relative group"
>

<div
class="
w-64 h-64 md:w-80 md:h-80
rounded-3xl overflow-hidden
shadow-2xl
transition duration-700
group-hover:scale-105
"
>

<img
:src="featuredTrack.album.images[0]?.url"
class="w-full h-full object-cover"
/>

</div>


<div
class="
absolute -bottom-6 -left-6
bg-black/80 backdrop-blur-xl
border border-white/10
rounded-2xl p-5
"
>

<p class="text-xs text-white/40 uppercase">
Latest
</p>

<h3 class="font-bold mt-1">
{{featuredTrack.name}}
</h3>

</div>

</div>


</div>


</section>





<!-- Search -->

<section class="max-w-7xl mx-auto px-6 mb-10">


<div
class="
relative
max-w-xl
"
>

<input
v-model="search"
placeholder="Search songs or albums..."
class="
w-full
bg-white/[0.06]
border border-white/10
rounded-2xl
px-6 py-4
outline-none
placeholder:text-white/30
focus:border-white/30
transition
"
/>


</div>


</section>





<!-- Loading -->

<section
v-if="pending"
class="max-w-7xl mx-auto px-6 space-y-4"
>

<div
v-for="i in 8"
:key="i"
class="
h-20
rounded-2xl
bg-white/5
animate-pulse
"
/>

</section>





<!-- Tracks -->

<section
v-else
class="max-w-7xl mx-auto px-6 pb-32"
>


<div
class="
hidden md:grid
grid-cols-[50px_1fr_250px_80px]
text-xs uppercase tracking-widest
text-white/30
px-6 pb-5
"
>

<span>#</span>
<span>Song</span>
<span>Album</span>
<span>Time</span>

</div>



<div class="space-y-2">


<a
v-for="(track,index) in filteredTracks"
:key="track.id"
:href="track.external_urls.spotify"
target="_blank"

class="
group
relative
flex md:grid
md:grid-cols-[50px_1fr_250px_80px]
items-center
gap-5
p-4
rounded-3xl
transition-all
duration-300
hover:bg-white/[0.08]
hover:scale-[1.01]
"

@mouseenter="hoveredIndex=index"
@mouseleave="hoveredIndex=null"
>


<!-- Number -->

<div
class="
hidden md:flex
text-white/30
"
>

<span v-if="hoveredIndex!==index">
{{index+1}}
</span>


<svg
v-else
class="w-5 h-5 text-white"
viewBox="0 0 24 24"
fill="currentColor"
>

<path d="M8 5v14l11-7z"/>

</svg>


</div>





<!-- Song -->

<div class="flex items-center gap-5 flex-1">


<div
class="
w-16 h-16
rounded-xl
overflow-hidden
bg-white/10
flex-shrink-0
"
>

<img
:src="track.album?.images?.[0]?.url"
class="w-full h-full object-cover transition duration-500 group-hover:scale-110"
/>

</div>




<div class="min-w-0">

<h3
class="
font-semibold
truncate
group-hover:text-white
"
>
{{track.name}}
</h3>


<p class="text-sm text-white/40 truncate">
{{track.artists.map(a=>a.name).join(', ')}}
</p>

</div>


</div>





<!-- Album -->

<p
class="
hidden md:block
text-sm
text-white/40
truncate
"
>
{{track.album?.name}}
</p>





<!-- Duration -->

<p
class="
text-sm
text-white/40
"
>
{{formatDuration(track.duration_ms)}}
</p>


</a>



</div>



</section>



</main>

</template>