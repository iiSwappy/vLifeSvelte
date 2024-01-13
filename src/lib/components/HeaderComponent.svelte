<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { darkmode, languages, selectedLanguage, selectLanguage, setIsLoggedIn, useApi, useCookie, user } from '@/lib/stores';
	import { onDestroy, onMount } from 'svelte';
//   import {initFlowbite} from 'flowbite';
  let languageData: App.LanguagesType[] = [];
  const unsubscribe = languages.subscribe((value) => {
    languageData = value;
  })
  onDestroy(unsubscribe)
	const toggleDropdown2 = () => {
		const dropdown = document.getElementById('dropdownUser');
		dropdown!.classList.toggle('show-dropdown');
	};
	const toggleDropdown = () => {
		const dropdown = document.getElementById('dropdownHoverButton');
		dropdown!.classList.toggle('show-dropdown');
	};
	const checkIfProfileExists = () => {
    return $user?.settings?.profile || 'https://i.imgur.com/sggpTpc.png';
};
  const signOut = async () => {
	const response = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include' // necessary to include cookies in the request
      });
	if (response.ok) {
		goto('/login')
	} else {
		console.error('Error logging out')
	}
  }
  const getClass = (index:number,lang:any) => {
    let classes = 'text-gray-900 hover:text-white hover:bg-gray-900 focus:ring-1 focus:outline-none focus:ring-cyan-400 font-medium rounded-lg w-11/12 text-sm px-2.5 mx-2 pr-10 py-1.5 text-center dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-cyan-400'
    if (index === 0) {
      classes += ' mt-2';
    }
    if ($selectedLanguage.code === lang.code) {
      classes += ' border-1 border-cyan-400'
    }
    return classes;
  }
	const toggledarkmode = () => {
		if (localStorage.getItem('color-theme')) {
			if (localStorage.getItem('color-theme') === 'light') {
				document.documentElement.classList.add('dark');
				$darkmode = true;
				localStorage.setItem('color-theme', 'dark');
			} else {
				document.documentElement.classList.remove('dark');
				$darkmode = false;
				localStorage.setItem('color-theme', 'light');
			}
		} else {
			if (document.documentElement.classList.contains('dark')) {
				document.documentElement.classList.remove('dark');
				$darkmode = false;
				localStorage.setItem('color-theme', 'light');
			} else {
				document.documentElement.classList.add('dark');
				$darkmode = true;
				localStorage.setItem('color-theme', 'dark');
			}
		}
	};
  onMount(() => {
    // initFlowbite();
    if (
    localStorage.getItem('color-theme') === 'dark' ||
    (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    document.documentElement.classList.add('dark')
    $darkmode = true
  } else {
    document.documentElement.classList.remove('dark')
    $darkmode = false
  }
  })
</script>

<nav class="fixed top-0 z-50 w-full bg-white dark:bg-[#131313]">
	<div class="px-3 pl-0 py-2 md:px-4 lg:px-5 lg:pl-3">
		<div class="flex items-center justify-between">
			<div class="flex items-center justify-start">
				<button
					data-drawer-target="logo-sidebar"
					data-drawer-toggle="logo-sidebar"
					data-drawer-backdrop={false}
					aria-controls="logo-sidebar"
					type="button"
					class="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
				>
					<span class="sr-only">Open sidebar</span>
					<svg
						class="w-6 h-6"
						aria-hidden="true"
						fill="currentColor"
						viewBox="0 0 20 20"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							clip-rule="evenodd"
							fill-rule="evenodd"
							d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
						></path>
					</svg>
				</button>
				<a href="/" class="flex ml-2 md:mr-24">
					<img src="../../src/assets/images/favicon.png" class="h-10 mr-3" alt="FlowBite Logo" />
					<span
						class="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white"
						>vLife.gg</span
					>
				</a>
			</div>
			<div class="items-center">
				<div class="flex items-center">
					<div class="items-center">
						<button
							id="dropdownHoverButton"
							data-dropdown-toggle="dropdownHover"
							aria-expanded="false"
							class="text-white bg-blue-700 hover:bg-blue-800 rounded-full text-sm mr-2 mt-1.5 text-center items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
							type="button"
						>
							<img src={$selectedLanguage.flag} class="h-9 w-9 my-auto" alt="" />
						</button>

						<!-- Dropdown menu -->
						<div class="dropdown-container">
							<div
								on:click={() => toggleDropdown()}
								on:keydown={() => {}}
								role="button"
								tabindex="0"
								id="dropdownHover"
								class="z-50 dropdown-content p-2 animate__animated animate__flipInX bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 absolute mx-auto top-4"
							>
								<ul
									class="text-sm justify-center text-gray-700 dark:text-gray-200"
									aria-labelledby="dropdownHoverButton"
								>
									{#each languageData as lang,index (lang.code)}
										<li class="mt-2">
											<button
												type="button"
												on:click={() => selectLanguage(lang)}
												class={getClass(index,lang)}
											>
												<div class="grid grid-cols-3 items-center">
													<div class="col-span-1">
														<img src={lang.flag} class="h-6 w-6" alt="" />
													</div>
													<div class="col-span-2">
														<span>{lang.name}</span>
													</div>
												</div>
											</button>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					</div>
					<div class="mr-2">
						<button
							on:click={() => toggledarkmode()}
							id="theme-toggle"
							type="button"
							class="text-gray-500 dark:text-gray-400 animate__animated hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-xl text-sm p-2.5"
						>
							{#if !$darkmode}
								<svg
									id="theme-toggle-dark-icon"
									class="w-5 h-5 fill-gray-500"
									fill="currentColor"
									viewBox="0 0 20 20"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
									></path>
								</svg>
							{:else}
								<svg
									id="theme-toggle-light-icon"
									class="w-5 h-5 fill-yellow-300"
									fill="currentColor"
									viewBox="0 0 20 20"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
										fill-rule="evenodd"
										clip-rule="evenodd"
									></path>
								</svg>
							{/if}
						</button>
					</div>
					<div class="items-center mt-1">
						<button
							on:click={() => toggleDropdown2()}
							type="button"
							class=" text-sm rounded-full bg-gray-800 items-center"
							aria-expanded="false"
							data-dropdown-toggle="dropdownUser"
						>
							<span class="sr-only">Open user menu</span>
							<img
								class="w-10 h-10 items-center"
								src={checkIfProfileExists()}
								alt=""
							/>
						</button>
					</div>
					<div class="dropdown-container">
						<div
							id="dropdownUser"
							class="dropdown-content2 animate__animated animate__flipInX z-50 my-2 text-base list-none items-center bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
						>
							<div class="px-4 py-3 rounded-t-lg bg-white dark:bg-gray-700" role="none">
								<p
									class="text-sm font-medium text-gray-900 truncate dark:text-gray-300"
									role="none"
								>
									{$user.email ? $user.email : 'Loading...'}
								</p>
							</div>
							<ul class="py-1 items-center rounded-b-lg bg-white dark:bg-gray-700" role="none">
								<li>
									<button
										on:click={() => goto('/profile')}
										class={$page.url.pathname === '/profile'
											? 'text-cyan-500'
											: '' +
											  'text-black dark:text-white group focus:ring-1 focus:outline-none focus:ring-cyan-400 rounded-lg w-11/12 transition-all duration-300 text-sm px-5 py-2.5 text-center inline-flex items-center hover:bg-gray-300 mr-2 ml-2 dark:hover:bg-gray-600'}
										role="menuitem"
									>
										<i
											class={$page.url.pathname === '/profile'
												? 'text-cyan-500'
												: '' + 'fa-solid fa-user fa-md mr-2 group-hover:text-cyan-500'}
										/><span
											class={$page.url.pathname === '/profile'
												? 'text-cyan-500'
												: '' + 'group-hover:text-cyan-500'}>Profile</span
										>
									</button>
								</li>
								<li>
									<button
										class={$page.url.pathname === '/shop'
											? 'text-cyan-500'
											: '' +
											  'text-black dark:text-white group focus:ring-1 focus:outline-none focus:ring-cyan-400 rounded-lg w-11/12 transition-all duration-300 text-sm px-5 py-2.5 text-center inline-flex items-center hover:bg-gray-300 mr-2 ml-2 dark:hover:bg-gray-600'}
										role="menuitem"
									>
										<i
											class={$page.url.pathname === '/shop'
												? 'text-cyan-500'
												: '' + 'fa-regular fa-shop fa-md mr-2 group-hover:text-cyan-500'}
										/><span
											class={$page.url.pathname === '/shop'
												? 'text-cyan-500'
												: '' + 'group-hover:text-cyan-500'}>Shop</span
										>
									</button>
								</li>
								<li>
									<button
										class={$page.url.pathname === '/settings'
											? 'text-cyan-500'
											: '' +
											  'text-black dark:text-white group focus:ring-1 focus:outline-none focus:ring-cyan-400 rounded-lg w-11/12 transition-all duration-300 text-sm px-5 py-2.5 text-center inline-flex items-center hover:bg-gray-300 mr-2 ml-2 dark:hover:bg-gray-600'}
										role="menuitem"
									>
										<i
											class={$page.url.pathname === '/settings'
												? 'text-cyan-500'
												: '' + 'fa-regular fa-gear fa-md mr-2 group-hover:text-cyan-500'}
										/><span
											class={$page.url.pathname === '/settings'
												? 'text-cyan-500'
												: '' + 'group-hover:text-cyan-500'}>Settings</span
										>
									</button>
								</li>
								<li class="justify-start items-center text-left">
									<button
										on:click={() => signOut()}
										class="text-black dark:text-white group focus:ring-1 focus:outline-none focus:ring-cyan-400 rounded-lg w-11/12 transition-all duration-300 text-sm px-5 py-2.5 text-center inline-flex items-center hover:bg-gray-300 mr-2 ml-2 dark:hover:bg-gray-600"
										role="menuitem"
									>
										<i
											class="fa-regular fa-right-to-bracket fa-md mr-2 group-hover:text-red-700"
										/><span class="group-hover:text-red-700">Sign out</span>
									</button>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</nav>

<style scoped>
	.flipInX {
		backface-visibility: visible !important;
		animation-name: flipInX;
		animation-delay: 0.5s;
		animation-duration: 1s;
	}

	@keyframes flipOutX {
		from {
			transform: perspective(400px);
		}

		30% {
			transform: perspective(400px) rotateX(-10deg);
			opacity: 1;
		}

		100% {
			transform: perspective(400px) rotateX(90deg);
			opacity: 0;
		}
	}

	.flipOutX {
		animation: flipOutX 0.75s;
	}

	.hidden-dropdown {
		display: none;
		animation: flipOutX 0.75s;
	}

	@keyframes flipInX {
		from {
			transform: perspective(400px) rotateX(90deg);
			opacity: 0;
		}

		40% {
			transform: perspective(400px) rotateX(-20deg);
		}

		60% {
			transform: perspective(400px) rotateX(10deg);
			opacity: 1;
		}

		80% {
			transform: perspective(400px) rotateX(-5deg);
		}

		to {
			transform: perspective(400px);
		}
	}

	.dropdown-container {
		position: relative;
		display: inline-block;
	}

	.dropdown-content2 {
		display: none;
		position: absolute;
		left: 100% !important;
		top: 1em !important;
		translate: -100%;
		box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
		z-index: 1;
		transform-origin: center;
	}
  .dropdown-content {
    display: none;
		position: absolute;
		left: 0% !important;
		top: 1em !important;
		translate: 0%;
		box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
		z-index: 1;
		transform-origin: center;
  }
	/* New class for showing dropdown */
	.show-dropdown {
		display: block;
	}
</style>
