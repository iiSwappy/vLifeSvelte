<script lang="ts">
	import '../../app.css';
	import "../../app.pcss";
	import SidebarComponent from 'components/SidebarComponent.svelte';
	import HeaderComponent from 'components/HeaderComponent.svelte';
	import FooterComponent from 'components/FooterComponent.svelte';
	import {
		clearNotification,
		darkmode,
		notifications,
		setCachedData,
		setIsLoggedIn,
		setUser,setStaffMembers,
		setUsers,setPlatformUsers,
	} from 'libs/stores';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import { writable, type Writable } from 'svelte/store';
	export let data: PageData;
	$: {
		if (data.userData) {
			setUser(data.userData);
			setUsers(data.usersData);
			setPlatformUsers(data.platformData);
			setCachedData(data.cacheData);
			setIsLoggedIn(data.isLoggedIn);
			setStaffMembers(data.staffMembers);
			loading.set(false);
		}
	}
	let loading: Writable<boolean> = writable(false);
	$: notificationData = $notifications;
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

<div class="h-full w-full overflow-x-hidden">
	{#if $loading}
		<div
			class="bg-white w-screen h-screen dark:bg-black glitch-wrapper bg-[url('https://cdn.pixabay.com/photo/2017/02/12/12/42/wall-2059909_640.png')] bg-no-repeat bg-cover"
		>
			<span
				class="font-inter text-5xl text-white dark:text-white flex justify-center items-center my-auto h-full pb-24 glitch neonText"
				data-text="Loading">Loading...</span
			>
			<span class="loader"></span>
		</div>
	{:else}
		<div>
			<SidebarComponent />
			<HeaderComponent />
			<main class="mt-16">
				<slot />
				<div class="fixed z-50 top-20 right-5 space-y-4">
					{#each notificationData as notification (notification.id)}
						<div
							id="toast-success"
							class="flex w-full items-center max-w-xs p-4 mb-4 text-gray-500 bg-white rounded-lg shadow animate__animated animate__bounceInRight dark:text-gray-400 dark:bg-gray-800 notificare{notification.id}"
							role="alert"
						>
							<div
								class={notification.type === 'success'
									? 'text-green-500 bg-green-100 dark:bg-green-800 dark:text-green-200'
									: '' +
									  ' inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg'}
							>
								<i class="fa-duotone fa-circle-check fa-lg"></i>
								<span class="sr-only">Check icon</span>
							</div>
							<div class="ml-3 text-sm font-normal items-center">{notification.message}</div>
							<button
								type="button"
								on:click={() => clearNotification(notification.id)}
								data-dismiss-target="#toast-success"
								aria-label="Close"
								class="ml-2 -mx-1.5 -my-1.5 bg-white group text-gray-400 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8 dark:text-gray-500 dark:bg-gray-800 dark:hover:bg-gray-700"
							>
								<span class="sr-only">Close</span>
								<i
									class="fa-duotone fa-xmark group-hover:text-red-600 dark:group-hover:text-red-600"
								></i></button
							>
						</div>
					{/each}
				</div>
				<FooterComponent />
			</main>
		</div>
	{/if}
</div>

<style>
	@import url(/css/loading.css);
	@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');
	.page-enter-active,
	.page-leave-active {
		transition: all 0.4s;
		background: #000;
	}
	.page-enter-from,
	.page-leave-to {
		opacity: 0;
		filter: blur(1rem);
		background: #000;
	}
	.v-enter-active,
	.v-leave-active {
		transition: opacity 0.5s ease;
	}
	.neonText {
		color: #fff;
		text-shadow:
			0 0 7px #fff,
			0 0 10px #fff,
			0 0 21px #fff,
			0 0 42px #5271ff,
			0 0 82px #5271ff,
			0 0 92px #5271ff,
			0 0 102px #5271ff,
			0 0 151px #5271ff;
	}
	.neonText2 {
		color: #000000;
		text-shadow:
			0 0 7px #000000,
			0 0 10px #000000,
			0 0 21px #000000,
			0 0 42px #5271ff,
			0 0 82px #5271ff,
			0 0 92px #5271ff,
			0 0 102px #5271ff,
			0 0 151px #5271ff;
	}
	.v-enter-from,
	.v-leave-to {
		opacity: 0;
	}
	* {
		font-family: 'Inter';
	}

	.glitch-wrapper {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.glitch {
		position: relative;
		font-size: 50px;
		font-weight: bold;
		color: #ffffff;
		letter-spacing: 3px;
		z-index: 1;
	}

	.glitch:before {
		content: attr(data-text);
		position: absolute;
		left: -2px;
		width: 100%;
		color: 50px;
		overflow: hidden;
		clip: rect(0, 900px, 0, 0);
		animation: noise-before 3s infinite linear alternate-reverse;
	}

	.glitch:after {
		content: attr(data-text);
		position: absolute;
		left: 2px;
		width: 100%;
		color: 50px;
		overflow: hidden;
		clip: rect(0, 900px, 0, 0);
		animation: noise-after 2s infinite linear alternate-reverse;
	}

	@keyframes noise-before {
		0% {
			clip: rect(61px, 9999px, 52px, 0);
		}
		5% {
			clip: rect(33px, 9999px, 144px, 0);
		}
		10% {
			clip: rect(121px, 9999px, 115px, 0);
		}
		15% {
			clip: rect(144px, 9999px, 162px, 0);
		}
		20% {
			clip: rect(62px, 9999px, 180px, 0);
		}
		25% {
			clip: rect(34px, 9999px, 42px, 0);
		}
		30% {
			clip: rect(147px, 9999px, 179px, 0);
		}
		35% {
			clip: rect(99px, 9999px, 63px, 0);
		}
		40% {
			clip: rect(188px, 9999px, 122px, 0);
		}
		45% {
			clip: rect(154px, 9999px, 14px, 0);
		}
		50% {
			clip: rect(63px, 9999px, 37px, 0);
		}
		55% {
			clip: rect(161px, 9999px, 147px, 0);
		}
		60% {
			clip: rect(109px, 9999px, 175px, 0);
		}
		65% {
			clip: rect(157px, 9999px, 88px, 0);
		}
		70% {
			clip: rect(173px, 9999px, 131px, 0);
		}
		75% {
			clip: rect(62px, 9999px, 70px, 0);
		}
		80% {
			clip: rect(24px, 9999px, 153px, 0);
		}
		85% {
			clip: rect(138px, 9999px, 40px, 0);
		}
		90% {
			clip: rect(79px, 9999px, 136px, 0);
		}
		95% {
			clip: rect(25px, 9999px, 34px, 0);
		}
		100% {
			clip: rect(173px, 9999px, 166px, 0);
		}
	}

	@keyframes noise-after {
		0% {
			clip: rect(26px, 9999px, 33px, 0);
		}
		5% {
			clip: rect(140px, 9999px, 198px, 0);
		}
		10% {
			clip: rect(184px, 9999px, 89px, 0);
		}
		15% {
			clip: rect(121px, 9999px, 6px, 0);
		}
		20% {
			clip: rect(181px, 9999px, 99px, 0);
		}
		25% {
			clip: rect(154px, 9999px, 133px, 0);
		}
		30% {
			clip: rect(134px, 9999px, 169px, 0);
		}
		35% {
			clip: rect(26px, 9999px, 187px, 0);
		}
		40% {
			clip: rect(147px, 9999px, 137px, 0);
		}
		45% {
			clip: rect(31px, 9999px, 52px, 0);
		}
		50% {
			clip: rect(191px, 9999px, 109px, 0);
		}
		55% {
			clip: rect(74px, 9999px, 54px, 0);
		}
		60% {
			clip: rect(145px, 9999px, 75px, 0);
		}
		65% {
			clip: rect(153px, 9999px, 198px, 0);
		}
		70% {
			clip: rect(99px, 9999px, 136px, 0);
		}
		75% {
			clip: rect(118px, 9999px, 192px, 0);
		}
		80% {
			clip: rect(1px, 9999px, 83px, 0);
		}
		85% {
			clip: rect(145px, 9999px, 98px, 0);
		}
		90% {
			clip: rect(121px, 9999px, 154px, 0);
		}
		95% {
			clip: rect(156px, 9999px, 44px, 0);
		}
		100% {
			clip: rect(67px, 9999px, 122px, 0);
		}
	}

	::-webkit-scrollbar {
		width: 10px;
		border-radius: 10px;
	}
	::-webkit-scrollbar-track {
		background: rgb(31 41 55 / 1);
	}
	::-webkit-scrollbar-thumb {
		transition: all 0.3s ease;
		background: #0066aa;
		border-radius: 10px;
	}
	::-webkit-scrollbar-thumb:hover {
		transition: all 0.3s ease;
		background: #0099ff;
	}

	.loader {
		width: 0;
		height: 10px;
		border-radius: 10px;

		display: inline-block;
		position: absolute;
		top: 50%;
		left: 25%;
		transform: translate(0, -50%);
		background: #00ffff;
		box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
		box-sizing: border-box;
		animation: animFw 4s linear infinite;
	}
	.loader::after,
	.loader::before {
		content: '';
		width: 10px;
		height: 1px;
		background: #00ffff;
		position: absolute;
		top: 9px;
		right: -2px;
		opacity: 0;
		transform: rotate(-45deg) translateX(0px);
		box-sizing: border-box;
		animation: coli1 0.3s linear infinite;
	}
	.loader::before {
		top: -4px;
		transform: rotate(45deg);
		animation: coli2 0.3s linear infinite;
	}

	@keyframes animFw {
		0% {
			width: 0;
		}
		100% {
			width: 200%;
		}
	}

	@keyframes coli1 {
		0% {
			transform: rotate(-45deg) translateX(0px);
			opacity: 0.7;
		}
		100% {
			transform: rotate(-45deg) translateX(-45px);
			opacity: 0;
		}
	}

	@keyframes coli2 {
		0% {
			transform: rotate(45deg) translateX(0px);
			opacity: 1;
		}
		100% {
			transform: rotate(45deg) translateX(-45px);
			opacity: 0.7;
		}
	}
</style>
