<script lang="ts">
    import {users,news,uptime,onlinelast7days,averagePlaytime,usersOnline, timeline, setCachedData, setIsLoggedIn, setUsers, setUser } from "../../lib/stores"
	import type { PageData } from "./$types";
    import { onMount } from "svelte";
    import { writable, type Writable } from "svelte/store";
    export let data: PageData;
    let loading: Writable<boolean> = writable(false);
    let darkmode: Writable<boolean> = writable(false);
    $: {
        setUser(data.userData)
        setUsers(data.usersData)
        setCachedData(data.cacheData)
        setIsLoggedIn(data.isLoggedIn)
    }
    onMount(() => {
		setTimeout(() => {
			loading.set(false);
		}, 1000);
		if (
			localStorage.getItem('color-theme') === 'dark' ||
			('color-theme' in localStorage && window.matchMedia('(prefers-color-scheme: dark)').matches)
		) {
			document.documentElement.classList.add('dark');
			$darkmode = true;
		} else {
			document.documentElement.classList.remove('dark');
			$darkmode = false;
		}
	});
</script>
<div class="p-4 lg:ml-64 dark:bg-[#2c2c2c]">
    <div class=" border-gray-200 rounded-lg items-center dark:border-gray-700 mt-0">
        <div
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 mb-4 items-center justify-center text-center">
            <div
                class="transition shadow-md ease-in-out duration-300 hover:-translate-y-1 cardboard grid grid-cols-3 items-center text-center justify-center rounded-2xl h-48 sm:p-4 md:row-span-2 lg:h-50 xl:col-span-1 lg:col-span-2 md:h-52 lg:row-span-2 xl:row-span-2 sm:col-span-2 sm:h-48">
                <div class=" col-span-2 w-full p-4 items-center m-auto ">
                    <span class=" font-inter font-semibold tracking-wider text-white ">{ $news }</span>
                </div>
                <div class="col-span-1 w-full bottom-0 justify-center text-center items-center">
                    <img src="../../src/assets/images/breaking-news.png"
                        class="h-24 lg:h-32  animate-bounce transition ease-in-out mt-0 bottom-0 mx-auto justify-center items-center text-center"
                        alt="News">
                </div>
            </div>
            <div style="rgb(10 10 10 / var(--tw-bg-opacity)) !important"
                class="  shadow-md moveupanimation dark:bg-[#131313] bg-blend-overlay rounded-3xl text-center grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3 items-center grid grid-rows-2 h-24">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class="rounded-full p-4 duration-300 bg-transparent dark:bg-transparent" style="transform: translate3d(0,0,0) !important;"
                       >
                        <img src="../../src/assets/images/database.png" class="h-12 antialiased" alt="">
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $uptime }%</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center">
                    <span class="text-black dark:text-white font-semibold font-inter">Uptime</span>
                </div>
            </div>
            <div
                class="  shadow-md dark:bg-[#131313] bg-blend-overlay rounded-3xl text-center moveupanimation grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3 items-center grid grid-rows-2 h-24">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class="rounded-full p-4 bg-transparent dark:bg-transparent"
                        >
                        <img src="../../src/assets/images/average.png" class="h-12" alt="">
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $averagePlaytime.toPrecision(1) } hours</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center">
                    <span class="text-black dark:text-white font-semibold font-inter">Avg. player time</span>
                </div>
            </div>
            <div
                class=" shadow-md moveupanimation dark:bg-[#131313] bg-blend-overlay rounded-3xl text-center grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3  items-center grid grid-rows-2 h-24">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class=" rounded-full p-4 bg-transparent dark:bg-transparent"
                        >
                        <img src="../../src/assets/images/queue.png" class="h-12" alt="">
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $uptime }%</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center">
                    <span class="text-black dark:text-white font-semibold font-inter">Avg. queue time</span>
                </div>
            </div>
            <div
                class=" shadow-md moveupanimation dark:bg-[#131313] bg-blend-overlay rounded-3xl text-center grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3  items-center grid grid-rows-2 h-24">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class="  rounded-full p-4 bg-transparent dark:bg-transparent"
                        >
                        <img src="../../src/assets/images/group.png" class="h-12" alt="">
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $usersOnline.length > 0 ? $usersOnline.length : 0 }</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center">
                    <span class="text-black dark:text-white font-semibold font-inter">Online players</span>
                </div>
            </div>
            <div
                class=" shadow-md  dark:bg-[#131313] bg-blend-overlay rounded-3xl transition text-center ease-in-out  duration-300 hover:-translate-y-1 grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3  items-center grid grid-rows-2 h-24 lg:col-span-2 xl:col-span-1">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class="  rounded-full p-4 w-[75px] h-[75px]   ease-in-out  duration-300 transition bg-transparent dark:bg-transparent"
                        >
                        <i class="fas fa-people-group mt-5 ml-1 fa-2xl rounded-full text-cyan-400"></i>
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $users.length }</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center">
                    <span class="text-black dark:text-white font-semibold font-inter">Total users</span>
                </div>
            </div>
            <div
                class=" shadow-md moveupanimation dark:bg-[#131313] bg-blend-overlay rounded-3xl text-center grid-flow-col border-gray-300 dark:border-gray-600 grid-cols-3  items-center grid grid-rows-2 h-24 lg:col-span-2 xl:col-span-1">
                <div class=" row-span-2 mx-auto justify-center text-center items-center ">
                    <div class=" rounded-full p-4 bg-transparent dark:bg-transparent"
                        >
                        <img src="../../src/assets/images/team.png" class="h-12" alt="">
                    </div>
                </div>
                <div class="col-span-2 h-full pt-5 justify-start text-left items-center">
                    <span class="text-green-500 dark:text-green-500 font-semibold font-inter text-3xl">{ $onlinelast7days }</span>
                </div>
                <div class="col-span-2 h-full pt-2 justify-start text-left items-center ">
                    <span class="text-black dark:text-white font-semibold font-inter">Users in last 7d</span>
                </div>
            </div>
        </div>
        <div
            class="grid grid-cols-1  lg:grid-cols-1 xl:grid-cols-2 rounded-2xl items-center text-center justify-center mb-4 gap-4 ">
            <div class="col-span-1 px-8 transition shadow-md
ease-in-out  duration-300 hover:-translate-y-1 py-6 h-full rounded-2xl bg-gray-50 dark:bg-[#131313]">
                <ol class="relative border-l border-gray-200 dark:border-gray-700">
                    {#each $timeline as update,index (update)}
                    <li class="mb-10 ml-6">
                        <span
                            class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
                            <svg class="w-2.5 h-2.5 text-blue-800 dark:text-blue-300" aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z" />
                            </svg>
                        </span>
                        <h3 class="flex items-center mb-1 text-lg font-semibold text-gray-900 ml-2 dark:text-white">{
                            update.title }
                            {#if index == $timeline.length - 1}
                            <span
                            class="bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300 ml-3">Latest</span>
                            {/if}
                        </h3>
                        <time class="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{
                            update.subtitle }</time>
                        <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{ update.content }</p>
                    </li>
                    {/each}
                </ol>
            </div>
            <div class="lg:col-span-1 px-8 py-6 transition shadow-md
ease-in-out  duration-300 hover:-translate-y-1 rounded-2xl h-auto min-h-full bg-gray-50 dark:bg-[#131313]">
                <div class=" h-10">
                    <div class="col-span-1 justify-start text-left">
                        <span class="text-black dark:text-white font-semibold">Paper note</span>
                    </div>
                </div>
                <div>
                  <img src="https://vue.pixelstrap.com/cuba/img/papernote.70d2c945.jpg" class="rounded-3xl w-full" alt="" />
                </div>
                <div class="text-left mt-4">
                    <span class="text-black dark:text-white font-inter font-light text-sm">You should be able to look
                        beautiful and feel good with little effort thanks to design and elegance.</span>
                </div>
                <div class="text-left mt-4 grid grid-cols-3">
                    <div class=" col-span-2 ">
                        <span id="badge-dismiss-default"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-blue-800 bg-blue-100 rounded dark:bg-blue-900 dark:text-blue-300">
                            Default
                        </span>
                        <span id="badge-dismiss-dark"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-gray-800 bg-gray-100 rounded dark:bg-gray-700 dark:text-gray-300">
                            Dark
                        </span>
                        <span id="badge-dismiss-red"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-red-800 bg-red-100 rounded dark:bg-red-900 dark:text-red-300">
                            Red
                        </span>
                        <span id="badge-dismiss-green"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-green-800 bg-green-100 rounded dark:bg-green-900 dark:text-green-300">
                            Green
                        </span>
                        <span id="badge-dismiss-yellow"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-yellow-800 bg-yellow-100 rounded dark:bg-yellow-900 dark:text-yellow-300">
                            Yellow
                        </span>
                        <span id="badge-dismiss-indigo"
                            class="inline-flex items-center px-2 py-1 mx-auto justify-center text-center text-sm font-medium text-indigo-800 bg-indigo-100 rounded dark:bg-indigo-900 dark:text-indigo-300">
                            Indigo
                        </span>
                    </div>
                    <div class="col-span-1 justify-center text-center border-l-2 border-dotted border-gray-700">
                        <span id="badge-dismiss-green"
                            class="inline-flex items-center px-2 py-1 mr-2 text-sm font-medium text-green-800 bg-green-100 rounded dark:bg-green-900 dark:text-green-300">
                            In progress
                        </span>
                    </div>
                </div>
                <div class=" grid grid-rows-1">
                    <!-- <div class=" row-span-1 text-left mt-2">
                        <div v-for="user in projects.users" :key="user">
                            {{ user.image }}
                        </div>
                    </div> -->
                </div>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-4 mb-4">
            <div class="flex items-center justify-center rounded-2xl shadow-md bg-gray-50 h-28 dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

            </div>
            <div class="flex items-center justify-center rounded-2xl shadow-md bg-gray-50 h-28 dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

            </div>
            <div class="flex items-center justify-center rounded-2xl shadow-md bg-gray-50 h-28 dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

            </div>
            <div class="flex items-center justify-center rounded-2xl shadow-md bg-gray-50 h-28 dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

            </div>
        </div>
        <div class="flex items-center justify-center h-48 mb-4 rounded-2xl shadow-md bg-gray-50 dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

        </div>
        <div class="grid grid-cols-2 gap-4 mb-2">
        <div class="flex items-center justify-center rounded-2xl bg-gray-50 h-28 shadow-md dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

        </div>
        <div class="flex items-center justify-center rounded-2xl bg-gray-50 h-28 shadow-md dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

        </div>
        <div class="flex items-center justify-center rounded-2xl bg-gray-50 h-28 shadow-md dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">

        </div>
        <div class="flex items-center justify-center rounded-2xl bg-gray-50 h-28 shadow-md dark:bg-[#131313] transition
ease-in-out  duration-300 hover:-translate-y-1">
        </div>
    </div>
</div>
</div>
<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800&display=swap');

    .moveupanimation {
        transition: transform 0.3s ease-in-out; /* This transition applies when adding or removing the transform */
    }
    
    .moveupanimation:hover {
        transform: translateY(-5px); /* This applies the transform on hover */
    }
    
    .cardboard {
      background: linear-gradient(103.75deg, #33b1ee -13.9%, #7366ff 79.68%);
    }</style>