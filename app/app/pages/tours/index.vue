<script setup>
const search = ref("")

const tours = ref([
  {
    id: 1,
    title: "Gen Z Global Tour",
    location: "Africa",
    city: "Lagos, Nigeria",
    date: "2026-12-20",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTG50tnvcJd8DqSVH_tVajV5Cjvcj35eU7eAIzxWSsHpZmQUnMWDABc8E&s=10",
    description:
      "Seyi Vibez brings the Gen Z sound across Africa with unforgettable performances, exclusive fan moments and live energy.",
    status: "Coming Soon"
  },
  {
    id: 2,
    title: "Vibez Experience",
    location: "Europe",
    city: "London, UK",
    date: "2027-02-10",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTG50tnvcJd8DqSVH_tVajV5Cjvcj35eU7eAIzxWSsHpZmQUnMWDABc8E&s=10",
    description:
      "A global celebration of Afrobeats culture featuring Seyi Vibez live on stage.",
    status: "Upcoming"
  },
  {
    id: 3,
    title: "African Sound Festival",
    location: "Ghana",
    city: "Accra",
    date: "2027-03-05",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTG50tnvcJd8DqSVH_tVajV5Cjvcj35eU7eAIzxWSsHpZmQUnMWDABc8E&s=10",
    description:
      "Experience the sound, culture and atmosphere of one of Africa's biggest music movements.",
    status: "Upcoming"
  }
])


const activeTour = ref(null)


const filteredTours = computed(() => {
  return tours.value.filter(t =>
    t.title.toLowerCase().includes(search.value.toLowerCase()) ||
    t.city.toLowerCase().includes(search.value.toLowerCase())
  )
})


function countdown(date){

 const target = new Date(date).getTime()
 const now = new Date().getTime()

 const diff = target-now

 if(diff < 0) return "Live Now"

 const days = Math.floor(diff/(1000*60*60*24))
 const hours = Math.floor((diff/(1000*60*60))%24)

 return `${days}d ${hours}h`

}

</script>



<template>

<section class="min-h-screen bg-black text-white px-6 py-32 overflow-hidden">


<!-- Background -->

<div
class="
fixed inset-0 pointer-events-none
bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]
"
/>



<div class="max-w-7xl mx-auto relative">



<!-- HERO -->


<div class="max-w-4xl mb-20">


<p
class="
text-xs uppercase tracking-[0.35em]
text-white/40 mb-6
"
>
Seyi Vibez Tours
</p>



<h1
class="
text-[clamp(50px,8vw,110px)]
font-black
leading-[0.9]
tracking-[-0.06em]
"
>
Live
<br>

<span class="text-white/40">
Experiences
</span>

</h1>



<p
class="
mt-8
max-w-xl
text-lg
leading-8
text-white/50
"
>
Join Seyi Vibez on a journey through sound, culture and unforgettable
live performances around the world.
</p>



<div
class="
mt-10
flex flex-wrap gap-4
"
>


<div
class="
px-6 py-4 rounded-full
bg-white/10
border border-white/10
backdrop-blur-xl
"
>
🌍 Worldwide Shows
</div>


<div
class="
px-6 py-4 rounded-full
bg-white text-black
font-medium
"
>
{{tours.length}} Upcoming Events
</div>


</div>



</div>





<!-- Search -->


<div class="mb-12">


<input

v-model="search"

placeholder="Search tours, cities..."

class="
w-full md:w-[450px]
bg-white/[0.06]
border border-white/10
rounded-2xl
px-6 py-4
outline-none
placeholder:text-white/30
focus:border-white/40
transition
"

/>


</div>





<!-- TOUR GRID -->


<div
class="
grid md:grid-cols-2 lg:grid-cols-3 gap-8
"
>


<div
v-for="tour in filteredTours"

:key="tour.id"

class="
group
relative
rounded-[36px]
overflow-hidden
border border-white/10
bg-white/[0.04]
backdrop-blur-xl
transition-all
duration-500
hover:-translate-y-3
hover:border-white/30
cursor-pointer
"

@click="activeTour = activeTour===tour.id ? null : tour.id"

>



<!-- IMAGE -->


<div class="relative h-80 overflow-hidden">


<img

:src="tour.image"

class="
w-full h-full object-cover
transition duration-700
group-hover:scale-110
"

/>


<div
class="
absolute inset-0
bg-gradient-to-t
from-black
via-black/30
to-transparent
"
/>



<div
class="
absolute top-6 left-6
px-4 py-2
rounded-full
bg-black/40
backdrop-blur-xl
border border-white/10
text-xs
"
>

{{tour.location}}

</div>



<div
class="
absolute bottom-6 left-6
"
>

<p class="text-white/50 text-sm">
Next Event
</p>

<p class="text-xl font-bold">
{{countdown(tour.date)}}
</p>

</div>



</div>





<!-- CONTENT -->


<div class="p-8">


<h2
class="
text-2xl
font-bold
tracking-tight
"
>
{{tour.title}}
</h2>



<p class="mt-2 text-white/40">
{{tour.city}}
</p>



<p
class="
mt-5
text-white/50
leading-7
"
>
{{tour.description}}
</p>





<!-- EXPAND -->


<div
v-if="activeTour===tour.id"

class="
mt-8
pt-6
border-t border-white/10
animate-in
"
>


<div
class="
flex justify-between
text-sm
"
>

<span class="text-white/40">
Date
</span>

<span>
{{tour.date}}
</span>


</div>



<button

class="
mt-6
w-full
py-4
rounded-2xl
bg-white
text-black
font-semibold
hover:scale-[1.03]
transition
"

>

Get Ticket

</button>


</div>


<div
v-else
class="
mt-8
flex justify-between items-center
"
>


<span
class="
text-sm
text-white/40
"
>
{{tour.status}}
</span>


<span
class="
w-10 h-10
rounded-full
bg-white/10
flex items-center justify-center
group-hover:bg-white group-hover:text-black transition
"
>
→
</span>


</div>



</div>


</div>


</div>



</div>

</section>


</template>