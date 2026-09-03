<script setup>
const route = useRoute()
const path = computed(() => route.fullPath)

const links = [
  { name: 'Music', url: '/music', icon: '♪' },
  { name: 'Tours', url: '/tours', icon: '◉' },
  { name: 'About Us', url: '/aboutus', icon: '✦' },
  { name: 'Contact', url: '/contactus', icon: '↗' }
]

const bars = Array.from({ length: 22 })
</script>


<template>

<section
class="
min-h-screen
bg-black
text-white
relative
overflow-hidden
flex
items-center
px-6
py-24
selection:bg-white
selection:text-black
">


<!-- Background -->
<div
class="
absolute
inset-0
pointer-events-none
"
>

<div
class="
absolute
top-[-200px]
left-1/2
-translate-x-1/2
w-[900px]
h-[900px]
rounded-full
bg-white/[0.04]
blur-[180px]
animate-pulse
"
/>


<div
class="
absolute
bottom-0
right-0
w-[500px]
h-[500px]
rounded-full
bg-zinc-700/[0.08]
blur-[150px]
"
/>

</div>



<div
class="
relative
z-10
max-w-7xl
mx-auto
w-full
"
>


<div
class="
grid
lg:grid-cols-2
gap-20
items-center
"
>



<!-- LEFT -->

<div>


<div
class="
inline-flex
items-center
gap-3
px-4
py-2
rounded-full
border
border-white/10
bg-white/[0.04]
backdrop-blur-xl
mb-8
"
>

<span
class="
w-2
h-2
rounded-full
bg-white
animate-pulse
"
/>

<p
class="
text-xs
tracking-[0.25em]
uppercase
text-white/50
"
>
404 · Lost Track
</p>


</div>



<h1
class="
text-[clamp(80px,12vw,170px)]
font-black
leading-[0.8]
tracking-[-0.08em]
mb-8
"
>

404

</h1>



<h2
class="
text-4xl
md:text-6xl
font-bold
tracking-tight
mb-8
"
>

Page
<span class="text-white/40 italic">
Missing.
</span>

</h2>



<p
class="
max-w-xl
text-lg
leading-8
text-white/50
mb-10
"
>

This page doesn't exist anymore, or it is currently being created.
While you're here, explore the latest music, tours and stories from
Zindodict.

</p>




<div
class="
flex
items-center
gap-3
rounded-2xl
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
px-5
py-4
max-w-xl
mb-10
group
hover:border-white/30
transition
"
>

<span
class="
text-white/30
text-sm
font-mono
"
>
URL
</span>


<span
class="
font-mono
text-sm
truncate
text-white/60
group-hover:text-white
transition
"
>
{{ path }}
</span>


</div>




<div
class="
flex
flex-wrap
gap-4
"
>


<NuxtLink
to="/"
class="
px-8
py-4
rounded-full
bg-white
text-black
font-semibold
hover:scale-105
transition
shadow-xl
"
>
Back Home
</NuxtLink>



<NuxtLink
to="/music"
class="
px-8
py-4
rounded-full
border
border-white/10
bg-white/[0.04]
backdrop-blur-xl
hover:bg-white/10
transition
"
>
Explore Music
</NuxtLink>


</div>


</div>






<!-- RIGHT -->

<div
class="
relative
group
"
>


<div
class="
absolute
-inset-1
rounded-[40px]
bg-gradient-to-br
from-white/20
to-transparent
blur-xl
opacity-40
group-hover:opacity-70
transition
"
/>



<div
class="
relative
rounded-[40px]
border
border-white/10
bg-white/[0.04]
backdrop-blur-2xl
p-8
md:p-10
shadow-2xl
"
>



<div
class="
flex
justify-between
items-center
mb-12
"
>

<div>

<p
class="
text-xs
uppercase
tracking-[0.3em]
text-white/30
"
>
Zindodict
</p>


<h3
class="
text-2xl
font-semibold
mt-2
"
>
Find Your Way
</h3>

</div>



<div
class="
w-12
h-12
rounded-2xl
border
border-white/10
flex
items-center
justify-center
text-xl
group-hover:rotate-12
transition
"
>
✦
</div>


</div>





<!-- Wave -->

<div
class="
h-36
rounded-3xl
border
border-white/10
bg-black/40
flex
items-center
justify-center
gap-2
mb-10
overflow-hidden
"
>


<div
v-for="(_,i) in bars"
:key="i"
class="
w-1
rounded-full
bg-white/30
animate-wave
"
:style="{
height:`${20 + Math.random()*60}px`,
animationDelay:`${i*0.05}s`
}"
/>


</div>






<p
class="
text-sm
uppercase
tracking-widest
text-white/30
mb-5
"
>
Quick Navigation
</p>



<div
class="
grid
grid-cols-2
gap-4
"
>


<NuxtLink
v-for="item in links"
:key="item.name"
:to="item.url"

class="
group/card
rounded-2xl
border
border-white/10
bg-white/[0.03]
p-5
hover:bg-white/[0.08]
hover:-translate-y-1
transition-all
duration-300
"
>


<div
class="
flex
justify-between
items-center
"
>

<span
class="
text-white/40
group-hover/card:text-white
transition
"
>
{{item.icon}}
</span>


<span
class="
text-white/30
group-hover/card:translate-x-1
transition
"
>
→
</span>


</div>


<p
class="
mt-5
font-medium
"
>
{{item.name}}
</p>


</NuxtLink>


</div>



</div>


</div>



</div>


</div>


</section>


</template>



<style scoped>

@keyframes wave {

0%,100%{
transform:scaleY(.4);
opacity:.4;
}

50%{
transform:scaleY(1);
opacity:1;
}

}


.animate-wave{
animation:wave 1.2s ease-in-out infinite;
}


</style>