<script lang="ts">
	import { onMount } from "svelte";
	import tippy from "tippy.js";

    onMount(() => {
		const sites = document.querySelectorAll('#mediasite');
		sites.forEach((site) => {
			// <div class="bg-black text-white text-sm rounded py-1 px-4 right-0">
			// 												{firstLetteruppercase(badge.name)}
			// 											</div>
			tippy(site, {
				content: `<div class="bg-[#2c2c2c] dark:bg-[#2c2c2c] text-white text-md rounded-md py-1 px-4 right-0"><span class="text-white">${
					site.getAttribute('data-site-name')!
				}</span></div>`,
				placement: 'top',
				arrow: true,
				zIndex: 9999,
				allowHTML: true,
				animation: 'fade',
				delay: [0, 0],
				duration: [0, 0]
			});
		});
	});
</script>

<footer class="bg-white lg:ml-64 shadow sm:flex sm:items-center sm:justify-between p-4 sm:p-6 xl:p-8 dark:bg-[#131313] antialiased">
<p class="mb-4 text-sm text-center text-gray-500 dark:text-gray-400 sm:mb-0">
    &copy; 2023 <a href="https://vlife.gg/" class="underline hover:text-cyan-400" target="_blank">vLife.gg</a> All rights reserved.
</p>
<div class="flex justify-center items-center">
  <a href='https://www.youtube.com/@vlifegg' id="mediasite" data-tooltip-target="tooltip-youtube" data-site-name="Youtube" class="group hover:animate-wiggle inline-flex justify-center p-2 text-gray-500 rounded-lg cursor-pointer dark:text-gray-400 dark:hover:text-white hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-600">
      <img src="/images/youtube.png" class="w-6 " alt="">
      <span class="sr-only">Youtube</span>
  </a>
  <div id="tooltip-youtube" role="tooltip" class="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm opacity-0 transition-opacity duration-300 tooltip dark:bg-gray-700">
      Like us on Youtube
      <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
  <a href="https://www.instagram.com/vlife.gg/" id="mediasite" data-tooltip-target="tooltip-instagram" data-site-name="Instagram" class="group hover:animate-wiggle inline-flex justify-center p-2 text-gray-500 rounded-lg cursor-pointer dark:text-gray-400 dark:hover:text-white hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-600">
      <img src="/images/instagram.png" class="w-6 " alt="">
      <span class="sr-only">Instagram</span>
  </a>
  <div id="tooltip-instagram" role="tooltip" class="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm opacity-0 transition-opacity duration-300 tooltip dark:bg-gray-700">
      Follow us on Instagram
      <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
  <a href="https://www.tiktok.com/@vlife.gg" id="mediasite" data-tooltip-target="tooltip-tiktok" data-site-name="Tiktok" class="group hover:animate-wiggle inline-flex justify-center p-2 text-gray-500 rounded-lg cursor-pointer dark:text-gray-400 dark:hover:text-white hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-600">
      <img src="/images/tiktok.png" class="w-6 " alt="">
      <span class="sr-only">Tiktok</span>
  </a>
  <div id="tooltip-tiktok" role="tooltip" class="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm opacity-0 transition-opacity duration-300 tooltip dark:bg-gray-700">
      Like us on Tiktok
      <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
  <a href="https://discord.gg/kSAyauPtXe" id="mediasite" data-tooltip-target="tooltip-discord" data-site-name="Discord" class="group hover:animate-wiggle inline-flex justify-center p-2 text-gray-500 rounded-lg cursor-pointer dark:text-gray-400 dark:hover:text-white hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-600">
      <img src="/images/discord.png" class="w-6 " alt="">
      <span class="sr-only">Discord</span>
  </a>
  <div id="tooltip-discord" role="tooltip" class="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-sm opacity-0 transition-opacity duration-300 tooltip dark:bg-gray-700">
      Join us on Discord
      <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
</div>
</footer>