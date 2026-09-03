<template>
<section class="relative overflow-hidden bg-black text-white px-6 py-32">


<!-- Ambient Lights -->

<div
class="
absolute
top-[-300px]
left-1/2
-translate-x-1/2
w-[700px]
h-[700px]
rounded-full
bg-white/[0.04]
blur-[160px]
pointer-events-none
"
/>


<div
class="
absolute
bottom-0
right-[-200px]
w-[500px]
h-[500px]
rounded-full
bg-white/[0.03]
blur-[140px]
"
/>




<div class="relative max-w-7xl mx-auto">



<!-- HERO -->

<div class="max-w-5xl mb-24">


<p
class="
text-xs
uppercase
tracking-[0.35em]
text-white/30
mb-6
"
>
Seyi Vibez Music
</p>



<h1
class="
text-[clamp(50px,8vw,105px)]
font-bold
leading-[0.92]
tracking-[-0.06em]
"
>

The sound.
<br>

<span class="text-white/40 italic">
The culture.
</span>

<br>

The movement.

</h1>




<p
class="
mt-8
max-w-3xl
text-lg
md:text-xl
leading-relaxed
text-white/55
"
>

A creative platform built around music,
storytelling, and the evolution of African
street sound.

</p>


</div>








<!-- STATS -->


<div
class="
grid
grid-cols-2
md:grid-cols-4
gap-5
mb-24
"
>


<div
v-for="item in [
{
number:'01',
title:'Artist First',
text:'Protecting creativity and identity'
},
{
number:'02',
title:'Global Reach',
text:'Taking African sound worldwide'
},
{
number:'03',
title:'Community',
text:'Connecting fans and culture'
},
{
number:'04',
title:'Innovation',
text:'Building the future of music'
}
]"
:key="item.number"


class="
group
rounded-[28px]
border
border-white/10
bg-white/[0.03]
p-7
backdrop-blur-xl
hover:bg-white/[0.08]
hover:-translate-y-2
transition
duration-500
cursor-default
"

>


<div
class="
text-xs
text-white/30
tracking-widest
"
>
{{item.number}}
</div>


<h3
class="
mt-6
text-xl
font-semibold
group-hover:translate-x-1
transition
"
>
{{item.title}}
</h3>


<p
class="
mt-3
text-sm
leading-7
text-white/45
"
>
{{item.text}}
</p>


</div>


</div>








<!-- MISSION -->


<div
class="
grid
lg:grid-cols-[0.7fr_1.3fr]
gap-12
border-t
border-white/10
pt-20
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
Our Story
</p>


<h2
class="
mt-6
text-4xl
md:text-5xl
font-semibold
tracking-tight
"
>
Built around
authentic sound.
</h2>


</div>





<div
class="
space-y-8
text-lg
leading-[1.9]
text-white/55
"
>


<p>

Seyi Vibez represents a generation of artists
who transform real experiences into timeless
music. The platform exists to preserve that
energy and share it with the world.

</p>



<p>

From the streets to global stages,
the mission is simple:
create meaningful music,
build lasting connections,
and inspire the next generation.

</p>


</div>


</div>









<!-- FEATURE PANEL -->


<div
class="
mt-24
rounded-[40px]
border
border-white/10
bg-gradient-to-br
from-white/[0.08]
to-white/[0.02]
p-10
md:p-16
overflow-hidden
relative
group
"
>


<div
class="
absolute
right-[-100px]
top-[-100px]
w-[300px]
h-[300px]
rounded-full
bg-white/10
blur-[100px]
group-hover:bg-white/20
transition
duration-700
"
/>



<p
class="
relative
text-sm
uppercase
tracking-[0.3em]
text-white/40
"
>
The Vision
</p>



<h3
class="
relative
mt-6
text-3xl
md:text-5xl
font-bold
max-w-3xl
leading-tight
"
>

Creating a bridge between
African stories and the world.

</h3>



</div>





</div>

</section>
</template>