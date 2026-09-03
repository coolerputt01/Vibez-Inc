<template>
<section class="min-h-screen bg-black text-white px-6 py-40 overflow-hidden relative">


    <!-- Background glow -->
    <div
        class="
        absolute
        top-40
        right-20
        w-[400px]
        h-[400px]
        bg-white/10
        blur-[140px]
        rounded-full
        pointer-events-none
        "
    />

    <div class="max-w-7xl mx-auto relative">


        <!-- Header -->

        <div class="max-w-4xl mb-24">


            <p
            class="
            text-xs
            uppercase
            tracking-[0.35em]
            text-white/30
            mb-8
            "
            >
                Seyi Vibez Management
            </p>



            <h1
            class="
            text-[clamp(55px,9vw,120px)]
            leading-[0.9]
            tracking-[-0.06em]
            font-bold
            "
            >

                Let's Connect.

            </h1>



            <p
            class="
            mt-8
            text-xl
            md:text-2xl
            text-white/50
            max-w-3xl
            leading-relaxed
            "
            >

            For bookings, collaborations, media requests,
            partnerships and official inquiries.

            </p>


        </div>





        <!-- Main Grid -->

        <div
        class="
        grid
        lg:grid-cols-[1fr_380px]
        gap-10
        items-start
        ">



        <!-- Form -->

        <div
        class="
        rounded-[40px]
        border border-white/10
        bg-white/[0.03]
        backdrop-blur-2xl
        p-8
        md:p-14
        hover:border-white/20
        transition
        duration-500
        ">


        <form class="space-y-8">



            <!-- Inquiry Type -->

            <div>

            <label
            class="
            text-sm
            text-white/40
            mb-4
            block
            "
            >
            What can we help with?
            </label>


            <div
            class="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-3
            "
            >

                <button
                v-for="item in [
                'Booking',
                'Media',
                'Partnership',
                'Other'
                ]"
                :key="item"
                type="button"
                class="
                rounded-full
                border
                border-white/10
                bg-white/[0.03]
                px-4
                py-3
                text-sm
                text-white/60
                hover:bg-white
                hover:text-black
                transition
                "
                >
                {{item}}
                </button>

            </div>

            </div>




            <!-- Inputs -->

            <div
            v-for="field in [
            {
            label:'Full Name',
            placeholder:'Your name'
            },
            {
            label:'Email Address',
            placeholder:'email@example.com'
            },
            {
            label:'Subject',
            placeholder:'Booking request'
            }
            ]"
            :key="field.label"
            >


            <label
            class="
            block
            text-sm
            text-white/40
            mb-3
            "
            >
            {{field.label}}
            </label>


            <input
            :placeholder="field.placeholder"
            class="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-white/[0.04]
            px-6
            py-5
            text-white
            placeholder:text-white/20
            outline-none
            focus:border-white/40
            focus:bg-white/[0.07]
            transition
            duration-300
            "
            />


            </div>






            <!-- Message -->

            <div>

            <label
            class="
            block
            text-sm
            text-white/40
            mb-3
            "
            >
            Message
            </label>


            <textarea

            rows="6"

            placeholder="
            Tell us about your request...
            "

            class="
            w-full
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            px-6
            py-5
            text-white
            placeholder:text-white/20
            outline-none
            focus:border-white/40
            focus:bg-white/[0.07]
            resize-none
            transition
            "

            />


            </div>







            <!-- Submit -->

            <button

            class="
            group
            relative
            overflow-hidden
            rounded-full
            bg-white
            text-black
            px-10
            py-5
            font-medium
            transition
            hover:scale-[1.03]
            "

            >

            <span
            class="
            relative
            z-10
            "
            >
            Send Inquiry
            </span>


            <div
            class="
            absolute
            inset-0
            bg-neutral-300
            translate-y-full
            group-hover:translate-y-0
            transition
            duration-300
            "
            />


            </button>



        </form>


        </div>







        <!-- Side Panel -->


        <div class="space-y-6">



            <div
            class="
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
            p-8
            "
            >

            <p class="text-white/40 text-sm">
            Management Office
            </p>


            <h3
            class="
            mt-4
            text-2xl
            font-semibold
            "
            >
            Seyi Vibez
            </h3>


            <p
            class="
            mt-4
            text-white/50
            leading-7
            "
            >
            Official communication channel for
            bookings, brands and media.
            </p>


            </div>






            <div
            class="
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.03]
            p-8
            "
            >

            <p class="text-sm text-white/40">
            Response Time
            </p>


            <div
            class="
            mt-4
            text-4xl
            font-bold
            "
            >
            24-48h
            </div>


            <p
            class="
            mt-2
            text-white/40
            "
            >
            Average reply window
            </p>


            </div>






            <div
            class="
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.03]
            p-8
            "
            >

            <p class="text-sm text-white/40 mb-5">
            Direct Email
            </p>


            <a
            href="mailto:seyivibezmanagement@yahoo.com"
            class="
            text-white
            hover:text-white/70
            transition
            break-all
            "
            >
            seyivibezmanagement@yahoo.com
            </a>


            </div>



        </div>



        </div>



    </div>

</section>
</template>