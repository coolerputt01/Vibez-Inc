<script setup>
import { Icon } from '@iconify/vue'

const socials = [
    {
        name: "YouTube",
        icon: "mdi:youtube",
        url: "#"
    },
    {
        name: "Spotify",
        icon: "mdi:spotify",
        url: "#"
    },
    {
        name: "Instagram",
        icon: "mdi:instagram",
        url: "#"
    },
    {
        name: "X",
        icon: "ri:twitter-x-fill",
        url: "#"
    },
    {
        name: "TikTok",
        icon: "ic:baseline-tiktok",
        url: "#"
    }
]


const links = [
    "Music",
    "Tours",
    "About",
    "Contact"
]
</script>


<template>

<footer class="relative mt-40 pb-12 px-6 overflow-hidden">


<!-- Ambient glow -->

<div
class="
absolute
bottom-0
left-1/2
-translate-x-1/2
w-[700px]
h-[300px]
bg-white/[0.04]
blur-[130px]
rounded-full
"
/>



<div class="max-w-7xl mx-auto relative">


<div
class="
rounded-[40px]
border
border-white/10
bg-white/[0.035]
backdrop-blur-2xl
overflow-hidden
"
>


<div class="p-8 md:p-14 lg:p-20">


<div
class="
grid
lg:grid-cols-[1.1fr_.9fr]
gap-16
"
>



<!-- BRAND -->

<div>


<div
class="
flex
items-center
gap-4
"
>


<div
class="
w-14
h-14
rounded-2xl
bg-white
flex
items-center
justify-center
shadow-xl
"
>

<span
class="
text-black
font-black
text-xl
"
>
NSNV
</span>

</div>



<h2
class="
text-3xl
font-bold
tracking-tight
"
>
Seyi Vibez
</h2>


</div>





<p
class="
mt-7
text-white/50
leading-8
max-w-md
"
>

Official home for music, tours,
stories and moments from Seyi Vibez.

</p>







<!-- Socials -->


<div
class="
flex
gap-3
mt-10
flex-wrap
"
>


<a
v-for="social in socials"
:key="social.name"
:href="social.url"
target="_blank"

class="
social
group
"
>


<Icon
:icon="social.icon"
/>


<span
class="
absolute
bottom-[-30px]
opacity-0
group-hover:opacity-100
group-hover:bottom-[-40px]
transition
text-xs
text-white/40
"
>
{{social.name}}
</span>


</a>


</div>


</div>







<!-- RIGHT -->

<div
class="
space-y-10
"
>



<div>

<h3
class="
text-xl
font-semibold
"
>
Stay Connected
</h3>


<p
class="
mt-3
text-white/45
leading-7
"
>

Receive updates about new releases,
events and exclusive moments.

</p>


</div>





<form
class="
flex
flex-col
sm:flex-row
gap-3
"
>


<input

type="email"

placeholder="Your email address"

class="
flex-1
rounded-2xl
px-6
py-4
bg-white/[0.04]
border
border-white/10
outline-none
text-white
placeholder:text-white/25
focus:border-white/30
transition
"

/>



<button

class="
rounded-full
px-8
py-4
bg-white
text-black
font-medium
hover:scale-105
transition
"

>

Join

</button>


</form>







<!-- Quick Links -->

<div>


<p
class="
text-xs
uppercase
tracking-[0.3em]
text-white/30
mb-5
"
>
Explore
</p>



<div
class="
flex
flex-wrap
gap-x-8
gap-y-4
"
>


<NuxtLink
v-for="link in links"
:key="link"

to="/"

class="
text-white/60
hover:text-white
transition
"
>

{{link}}

</NuxtLink>


</div>


</div>



</div>



</div>









<!-- Bottom -->

<div
class="
mt-16
pt-8
border-t
border-white/10
flex
flex-col
md:flex-row
justify-between
items-center
gap-5
"
>


<p
class="
text-sm
text-white/30
"
>

© 2026 Seyi Vibez. All rights reserved.

</p>



<a

href="mailto:seyivibezmanagement@yahoo.com"

class="
text-sm
text-white/50
hover:text-white
transition
"

>

seyivibezmanagement@yahoo.com

</a>



</div>



</div>


</div>


</div>


</footer>

</template>





<style scoped>


.social{

position:relative;

width:52px;
height:52px;

display:flex;
align-items:center;
justify-content:center;

border-radius:18px;

background:
rgba(255,255,255,.04);

border:
1px solid rgba(255,255,255,.1);


color:white;

transition:
all .35s ease;

}


.social svg{

width:23px;
height:23px;

}



.social:hover{

transform:
translateY(-8px)
scale(1.05);

background:
rgba(255,255,255,.12);

border-color:
rgba(255,255,255,.25);

}


</style>