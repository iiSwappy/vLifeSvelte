<script lang="ts">
	import 'animate.css';
	import {
		getData,
		platformUsers,
		setSelectedUser,
		useCookie,
		user,
		users,
		usersOnline
	} from '../lib/stores';
	import { writable, type Writable } from 'svelte/store';
	import tippy from 'tippy.js';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	$: {
		let start = ($currentPage - 1) * $limit;
		let end = $currentPage * $limit;
		if ($searchBar === '') {
			if (isAdmin()) {
				paginatedData.set($users.slice(start, end));
			} else {
				paginatedData.set($users.filter((user) => user.bucket === $user.bucket).slice(start, end));
			}
		} else {
			if (isAdmin()) {
				$users
					.filter((user: any) => user.name.toLowerCase().includes($searchBar.toLowerCase()))
					.slice(start, end);
			} else {
				$users
					.filter(
						(user: any) =>
							user.name.toLowerCase().includes($searchBar.toLowerCase()) &&
							user.bucket === $user.bucket
					)
					.slice(start, end);
			}
		}
	}
	let cookie = useCookie('authCookie');
	getData(cookie);
	const currentPage = writable(1);
	const limit: Writable<number> = writable(10);
	let totalPages: number = Math.ceil($users.length / $limit);
	let pages = Array.from({ length: totalPages }, (_, i) => i + 1);
	const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
	const isAdmin = (): boolean => {
		if ($user) {
			if ($user.role == 'administrator') {
				return true;
			} else {
				return false;
			}
		}
		return false;
	};
	onMount(() => {
		const badges = document.querySelectorAll('.badge-container img');
		badges.forEach((badge) => {
			// <div class="bg-black text-white text-sm rounded py-1 px-4 right-0">
			// 												{firstLetteruppercase(badge.name)}
			// 											</div>
			tippy(badge, {
				content: `<div class="bg-black text-white text-md rounded-md py-1 px-4 right-0"><span class="text-white">${firstLetteruppercase(
					badge.getAttribute('data-badge-name')!
				)}</span></div>`,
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
	const rankstyle = (rank: string) => {
		switch (rank) {
			case 'administrator':
				return 'text-red-500 dark:text-red-500 dark:bg-red-900/50 bg-red-800 dark:shadow-red-800/80 shadow-red-700/100';
			case 'moderator':
				return 'text-green-200 dark:text-green-400 dark:bg-green-700/50 bg-green-700 shadow-green-600/100';
			case 'vip':
				return 'text-yellow-200 dark:text-white bg-yellow-500/100 dark:bg-yellow-300/80 shadow-yellow-500/90 dark:shadow-yellow-200/90';
			case 'user':
				return 'text-gray-600 dark:text-gray-400 dark:bg-gray-700/50 shadow-gray-600/80';
			case 'visualist':
				return 'text-purple-800 dark:text-purple-500 dark:bg-purple-900/50 bg-purple-400 dark:shadow-purple-800/80 shadow-purple-700/100';
			default:
				return 'text-gray-600 dark:text-gray-400 dark:bg-gray-700/50 shadow-gray-600/80';
		}
	};
	const viewUser = (user: App.FivemUser) => {
		setSelectedUser(user);
		return goto(`/users/${user.name}`);
	};
	const nextPage = () => {
		if ($currentPage < totalPages) {
			currentPage.update((n) => n + 1);
		}
	};
	const prevPage = () => {
		if ($currentPage > 1) {
			currentPage.update((n) => n - 1);
		}
	};
	const isOnline = (userid: number): boolean => {
		if (Array.isArray($usersOnline)) {
			return $usersOnline.some((elem: App.UsersOnlineType) => elem.id === userid);
		}
		return false;
	};
	const searchBar: Writable<string> = writable('');
	const paginatedData: any = writable([]);
	const findUserImage = (user: any) => {
		const find: any = $platformUsers.find((u: App.PlatformUserType) => u.userid === user.id);
		if (find) {
			if (find.settings !== '') {
				return find.settings.profile;
			}
			return 'https://i.imgur.com/sggpTpc.png';
		} else {
			return 'https://i.imgur.com/sggpTpc.png';
		}
	};
	const firstLetteruppercase = (text: string) => {
		return text.charAt(0).toUpperCase() + text.slice(1);
	};
	onMount(() => {
		getData(cookie);
	});
</script>

<div class="ml-0 lg:ml-64 p-4 dark:bg-[#25252c] h-auto min-h-screen">
	<div class="relative overflow-y-hidden shadow-md sm:rounded-lg lg:rounded-b-xl dark:bg-[#131313]">
		<div class="pb-6 bg-white dark:bg-[#131313] rounded-t-xl">
			<label for="table-search" class="sr-only">Search</label>
			<div class="relative pt-5 ml-5 mx-auto items-center text-center justify-center">
				<div
					class="absolute inset-y-0 left-0 top-2/3 -translate-y-1/2 flex items-center pl-3 pointer-events-none"
				>
					<svg
						class="w-4 h-4 text-gray-500 dark:text-gray-400"
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 20 20"
					>
						<path
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
						/>
					</svg>
				</div>
				<input
					type="text"
					bind:value={$searchBar}
					id="table-search"
					class="block p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Search for staff members"
				/>
			</div>
		</div>
		<table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
			<thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
				<tr class="justify-center text-center">
					<th scope="col" class="whitespace-nowrap px-6 pl-12 py-3 w-2">
						<i class="fas fa-user"></i>
					</th>
					<th scope="col" class="px-6 py-3 whitespace-nowrap max-w-lg"> Username </th>
					<th scope="col" class="px-6 py-3"> Status </th>
					<th scope="col" class="px-6 py-3"> Rank </th>
					<th scope="col" class="px-6 py-3"> Badges </th>
					<th scope="col" class="px-6 py-3"> Hours </th>
				</tr>
			</thead>
			<tbody>
				{#each $paginatedData as user (user.id)}
					<tr
						on:click={() => viewUser(user)}
						class="bg-white border-b dark:bg-gray-900/50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-600"
					>
						<th
							scope="row"
							class="px-2 py-3 font-medium text-gray-900 text-center justify-center items-center dark:text-white"
						>
							<img src={findUserImage(user)} class="h-10 w-10 ml-6" alt="" />
						</th>
						<td class="px-6 py-4 text-center justify-center items-center">
							<span class="font-inter text-cyan-400">{user.name}</span>
						</td>
						<td class="px-6 py-4 text-center justify-center items-center">
							{#if isOnline(user.id)}
								<span
									class="flex mx-auto animate-status text-center border-2 border-white dark:border-gray-900 justify-center items-center w-4 h-4 bg-green-500 rounded-full"
								></span>
							{:else}
								<span
									class="flex mx-auto text-center border-1 border-gray-200 dark:border-gray-900 justify-center items-center w-4 h-4 bg-red-500 rounded-full"
								></span>
							{/if}
						</td>
						<td class="px-6 py-4 text-center justify-center items-center">
							<div class="group hover:scale-110 transition-all duration-300">
								<span
									class={rankstyle(user.rank) +
										' transform transition-transform duration-300 bg-purple-300 shadow-lg cursor-pointer group-hover:scale-110 text-purple-800 text-sm font-medium lg:px-2.5 px-1 lg:text-sm py-0.5 rounded  dark:text-purple-300 font-inter'}
								>
									{#if user.rank == 'visualist'}
										<i class="fa-regular fa-triangle mr-2"></i>{firstLetteruppercase(user.rank)}
									{/if}
								</span>
							</div>
						</td>
						<td class="px-6 py-4 text-center justify-center flex items-center">
							{#if user.badges}
								{#each user.badges as badge, index (badge.name)}
									<div class="badge-container mx-1">
										<img
											id={'badge' + badge.name + index}
											src={badge.img}
											width="30"
											alt={badge.name}
											data-badge-name={badge.name}
										/>
									</div>
								{/each}
							{/if}
						</td>
						<td class="px-6 py-4 text-center justify-center items-center">
							<span class="font-inter text-cyan-400">{Math.floor(user.totalTime / 3600)}</span>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<nav
			class="flex items-center justify-between pt-4 pb-3 px-3 dark:bg-[#131313]"
			aria-label="Table navigation"
		>
			<div class="flex items-center">
				<!-- Wrap the text and button in a flex container -->
				<span class="text-sm font-normal text-gray-500 dark:text-gray-400">
					Showing
					<span class="font-semibold text-gray-900 dark:text-white">{$limit}</span>
					of
					<span class="font-semibold text-gray-900 dark:text-white">{$users.length}</span>
				</span>
				<select
					id="small"
					bind:value={$limit}
					class="bg-gray-50 w-14 cursor-pointer border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-13 p-1 ml-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
				>
					{#each $limitOptions as lim (lim)}
						<option value={lim} class=" rounded-none">{lim}</option>
					{/each}
				</select>
			</div>
			<ul class="inline-flex -space-x-px text-sm h-8">
				<li>
					<button
						on:click={prevPage}
						disabled={$currentPage === 1}
						class="flex disabled:cursor-not-allowed disabled:opacity-50 items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
						>Previous</button
					>
				</li>
				{#each pages as page (page)}
					<li>
						<button
							aria-current={$currentPage === page ? 'page' : undefined}
							class={$currentPage == page
								? 'bg-gray-200 dark:bg-gray-700/80 items-center justify-center px-3 h-8 leading-tight disabled:cursor-not-allowed text-gray-500 border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
								: 'bg-white dark:bg-gray-800 ' +
								  ' items-center justify-center px-3 h-8 leading-tight disabled:cursor-not-allowed text-gray-500 border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'}
							disabled={$currentPage === page}
							on:click={() => ($currentPage = page)}>{page}</button
						>
					</li>
				{/each}

				<li>
					<button
						on:click={nextPage}
						disabled={$currentPage === totalPages}
						class="flex disabled:cursor-not-allowed disabled:opacity-50 items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
						>Next</button
					>
				</li>
			</ul>
		</nav>
	</div>
</div>
