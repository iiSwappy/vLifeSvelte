<script lang="ts">
	import { goto } from '$app/navigation';
	import {
		getBankHistoryUser,
		setUser,
		platformUsers,
		setSelectedUser,
		staffMembers,
		useCookie,
		user,
		users,
		setPlatformUsers,
		setStaffMembers,
		setUsers,
		setBankData
	} from '../../../lib/stores';
	import { writable, type Writable } from 'svelte/store';
	import type { PageData } from './$types';
	import { onMount } from 'svelte';
	import tippy from 'tippy.js';
	export let data: PageData | any;
	const cookie = useCookie('authCookie');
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
	$: {
		if (data) {
			setUser(data.userData!);
			setUsers(data.usersData!);
			setPlatformUsers(data.platformUsersData!);
			setStaffMembers(data.staffData!);
			setBankData(data.bankData!);
		}
	}
	$: {
		const start = ($currentPage - 1) * $limit;
		const end = $currentPage * $limit;
		let data = $staffMembers as App.FivemUser[];
		if ($searchBar === '') {
			data = isAdmin()
				? data
				: data.filter((user: App.FivemUser) => 'bucket' in $user && user.bucket === $user.bucket);
		} else {
			const searchLower = $searchBar.toLowerCase();
			data = $staffMembers.filter((user: App.FivemUser) =>
				user.name.toLowerCase().includes(searchLower)
			);
			if (!isAdmin()) {
				data = $staffMembers.filter(
					(user: App.FivemUser) => 'bucket' in $user && user.bucket === $user.bucket
				);
			}
		}
		paginatedData.set(data.slice(start, end));
	}
	const rankstyle = (rank: string): string => {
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
	const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
	const currentPage: Writable<number> = writable(1);
	const limit: Writable<number> = writable(10);
	let searchBar: Writable<string> = writable('');
	$: totalPages = Math.ceil($staffMembers.length / $limit);
	$: pagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);
	let paginatedData: Writable<App.FivemUser[]> = writable([]);
	const viewPlayer = async (user: App.FivemUser) => {
		for (let i = 0; i < $platformUsers.length; i++) {
			const element = $platformUsers[i];
			if (element.userid === user.id) {
				user.email = element.email;
				user.settings = element.settings;
			}
		}
		user.bankhistory = await getBankHistoryUser(user.id, cookie);
		setSelectedUser(user);
		return goto('/viewplayer', { replaceState: true });
	};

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
	const nextPage = () => {
		if ($currentPage < totalPages) {
			$currentPage++;
		}
	};
	const prevPage = () => {
		if ($currentPage > 1) {
			$currentPage--;
		}
	};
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
	const firstLetteruppercase = (string: string) => {
		return string.charAt(0).toUpperCase() + string.slice(1);
	};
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
					<th scope="col" class="px-6 py-3"> Rank </th>
					<th scope="col" class="px-6 py-3"> Badges </th>
					<th scope="col" class="px-6 py-3"> Hours </th>
					<th scope="col" class="px-6 py-3"> Last login </th>
				</tr>
			</thead>
			<tbody>
				{#if $paginatedData.length > 0}
					{#each $paginatedData as user (user.name)}
						<tr
							on:click={() => viewPlayer(user)}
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
								<div class="group hover:scale-110 transition-all duration-300">
									<span
										class={rankstyle(user.rank) +
											'transform transition-transform duration-300 shadow-lg cursor-pointer group-hover:scale-110 text-sm font-medium lg:px-2.5 px-1 lg:text-sm py-0.5 rounded font-inter'}
									>
										{#if user.rank == 'visualist'}
											<i class="fa-regular fa-triangle mr-2"></i>
										{/if}{firstLetteruppercase(user.rank)}
									</span>
								</div>
							</td>
							<td class="px-6 py-4 text-center flex justify-center items-center">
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
							<td class="px-6 py-4 text-center justify-center items-center">
								<span class="font-inter text-cyan-400">{user.lastLogin}</span>
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
		<nav
			class="flex items-center justify-between h-full pt-4 mb-3 px-3"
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
					class="bg-gray-50 border w-18 cursor-pointer border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-13 p-1 ml-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
				>
					{#each $limitOptions as i (i)}
						<option value={i} class="rounded-none">{i}</option>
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
				{#each pagesArray as page (page)}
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
