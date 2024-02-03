<script lang="ts">
	import {
		getData,
		useCookie,
		users,
		ranks,
		sendnotify,
		usersOnline,roles,
		platformUsers
	} from 'stores';
	import { writable, type Writable } from 'svelte/store';
	import * as DropdownMenu from 'components/ui/dropdown-menu';
	import {Button } from 'components/ui/button';
	import { setRankUser, setRoleUser } from '../stores';
	let cookie = useCookie('authCookie');
	getData(cookie);
	const paginatedData: Writable<App.UserType[]> = writable([]);

	$: {
		let start = ($currentPage - 1) * $limit;
		let end = start + $limit;

		if ($searchBar === '') {
			paginatedData.set($users.slice(start, end));
		} else {
			let filteredData = $users.filter((u: App.UserType) =>
				u.name.toLowerCase().includes($searchBar.toLowerCase())
			);
			paginatedData.set(filteredData.slice(start, end));
		}
	}
	const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
	const searchBar: Writable<string> = writable('');
	const currentPage: Writable<number> = writable(1);
	const limit: Writable<number> = writable(10);
	const totalPages: Writable<number> = writable(Math.ceil($users.length / $limit));
	$: pages = Array.from({ length: $totalPages - 1 }, (_, i) => i + 1);
	const rankstyle = (rank: string): string => {
		switch (rank) {
			case 'administrator':
				return ' text-red-500 dark:text-red-500 dark:bg-red-900/50 bg-red-800 dark:shadow-red-800/80 shadow-red-700/100 ';
			case 'moderator':
				return ' text-green-200 dark:text-green-400 dark:bg-green-700/50 bg-green-700 shadow-green-600/100 ';
			case 'vip':
				return ' text-yellow-200 dark:text-white bg-yellow-500/100 dark:bg-yellow-300/80 shadow-yellow-500/90 dark:shadow-yellow-200/90 ';
			case 'user':
				return ' text-gray-600 dark:text-gray-400 dark:bg-gray-700/50 shadow-gray-600/80 ';
			case 'visualist':
				return ' text-purple-800 dark:text-purple-500 dark:bg-purple-900/50 bg-purple-400 dark:shadow-purple-800/80 shadow-purple-700/100 ';
			default:
				return ' text-gray-600 dark:text-gray-400 dark:bg-gray-700/50 shadow-gray-600/80 ';
		}
	};
    const setUserRank = (role: any, user: any) => {
        if (role !== firstLetteruppercase(user.role)) {
            const cookie = useCookie('authCookie');
            setRankUser(role, user.userid, cookie.value).then(() => {
                sendnotify({
                    id: 0,
                    title: 'Role System',
                    message: `${firstLetteruppercase(role)} successfuly changed for ${user.username}.`,
                    type: 'success'
                });
            });
        }
    }
	const rankuri = () => {
		const rankuri: any = [];
		$ranks.forEach((i: any) => {
			rankuri.push([
				{ label: i.name, icon: 'i-heroicons-pencil-square-20-solid', slot: 'rank', color: i.color }
			]);
		});
		return rankuri;
	};
    const getPlatformUser = (id:number): App.PlatformUserType | any => {
        const user: App.PlatformUserType = $platformUsers.find((u:App.PlatformUserType) => u.userId === id);
        if (user) {
            return user;
        } else return 'user';
    }
	const setUserRole = (rank: any, user: any) => {
		if (rank !== firstLetteruppercase(user.rank)) {
			const cookie = useCookie('authCookie');
			setRoleUser(rank, user.userid, cookie.value).then(() => {
				sendnotify({
					id: 0,
					title: 'Rank System',
					message: `${firstLetteruppercase(rank)} successfuly changed for ${user.username}.`,
					type: 'success'
				});
			});
		}
	};
	const firstLetteruppercase = (text: string) => {
		if (text) {
			return text.charAt(0).toUpperCase() + text.slice(1);
		}
	};
	const nextPage = () => {
		if ($currentPage < $totalPages) {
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
	const findUserImage = (user: App.UserType): string => {
		const find: any = $platformUsers.find((u: App.PlatformUserType) => u.id === user.id);
		if (find) {
			if (find.settings !== '' && find.settings !== null && find.settings !== undefined) {
				return find.settings.profile;
			}
			return 'https://i.imgur.com/sggpTpc.png';
		} else return 'https://i.imgur.com/sggpTpc.png';
	};
</script>

<div class="ml-0 h-auto min-h-screen p-4 dark:bg-[#25252c] lg:ml-64">
	<div class="relative overflow-y-hidden shadow-md dark:bg-[#131313] sm:rounded-lg lg:rounded-b-xl">
		<div class="rounded-t-xl bg-white pb-6 dark:bg-[#131313]">
			<label for="table-search" class="sr-only">Search</label>
			<div class="relative mx-auto ml-5 items-center justify-center pt-5 text-center">
				<div
					class="pointer-events-none absolute inset-y-0 left-0 top-2/3 flex -translate-y-1/2 items-center pl-3"
				>
					<svg
						class="h-4 w-4 text-gray-500 dark:text-gray-400"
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
					class="block w-80 rounded-lg border border-gray-300 bg-gray-50 p-2 pl-10 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
					placeholder="Search for staff members"
				/>
			</div>
		</div>
		<table class="w-full text-left text-sm text-gray-500 dark:text-gray-400">
			<thead class="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-700 dark:text-gray-400">
				<tr class="justify-center text-center">
					<th scope="col" class="w-2 whitespace-nowrap px-6 py-3 pl-12">
						<i class="fas fa-user"></i>
					</th>
					<th scope="col" class="max-w-lg whitespace-nowrap px-6 py-3"> Username </th>
					<th scope="col" class="px-6 py-3"> Status </th>
					<th scope="col" class="px-6 py-3"> Rank </th>
					<th scope="col" class="px-6 py-3"> Role </th>
					<th scope="col" class="px-6 py-3"> Hours </th>
				</tr>
			</thead>
			{#if $paginatedData}
				<tbody>
					{#each $paginatedData as user (user.id)}
						<tr
							class="border-b bg-white hover:bg-gray-50/50 dark:border-gray-700 dark:bg-[#1b1b1b] dark:hover:bg-gray-600"
						>
							<th
								scope="row"
								class="items-center justify-center px-2 py-3 text-center font-medium text-gray-900 dark:text-white"
							>
								<img src={findUserImage(user) || 'https://i.imgur.com/sggpTpc.png'} class="ml-6 h-10 w-10" alt="" />
							</th>
							<td class="items-center justify-center px-6 py-4 text-center">
								<span class="font-inter text-cyan-400">{user.name}</span>
							</td>
							<td class="items-center justify-center px-6 py-4 text-center">
								{#if isOnline(user.id)}
									<span
										class="neon1 animate-status mx-auto flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-green-500 text-center dark:border-gray-900"
									></span>
								{:else}
									<span
										class="neon2 border-1 mx-auto flex h-4 w-4 items-center justify-center rounded-full border-gray-200 bg-red-700 text-center dark:border-gray-900"
									></span>
								{/if}
							</td>
							<td class="w-56 items-center justify-center px-6 py-4 text-center">
								<div class="flex items-center justify-center text-center">
									<div class=" transition-all duration-300 hover:scale-110">
										<span
											class={rankstyle(user.rank) +
												'font-inter transform cursor-pointer rounded px-1 py-0.5 text-sm font-medium shadow-lg transition-transform duration-300 group-hover:scale-110 lg:px-2.5 lg:text-sm'}
										>
											{#if user.rank == 'visualist'}
												<i class="fa-regular fa-triangle mr-2"></i>
											{/if}{firstLetteruppercase(user.rank)}
										</span>
									</div>
									<div class="w-10 ">
										<DropdownMenu.Root>
											<!-- <UDropdown ui={'width:'+'w-auto px-2 mx-auto justify-center text-center'} items={rankuri()} :popper="{ 'placement:'+ 'bottom-start' }" class="w-20"> -->
											<DropdownMenu.Trigger asChild let:builder>
												<Button
													builders={[builder]}
													type="button"
													class=" inline-flex h-6 w-6 items-center justify-center rounded-2xl bg-gray-700 text-center text-sm font-medium text-white hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-800"
												>
													<i class="fa-duotone fa-plus"></i>
													<span class="sr-only">Icon description</span>
												</Button>
											</DropdownMenu.Trigger>
											<DropdownMenu.Content class="w-44">
                                                <div
											class="z-10 justify-center items-center divide-y rounded-lg text-center shadow"
										>
											<ul
												class="justify-center text-center text-sm text-gray-700 bg-gray-800 dark:text-gray-200"
											>
												{#each $ranks as rankdata (rankdata.name)}
												{#if rankdata.name}
													<li class="mx-auto group py-2 justify-center text-center transition-all duration-300 rounded-lg hover:bg-gray-700/90">
														<button
															on:click={() => setUserRank(rankdata.name, user)}
															type="button"
															class={(rankdata.name === 'administrator'
																? 'dark:hover:text-red-700'
																: '' +
															rankdata.name === user.role ? ' cursor-not-allowed' : ''+
															rankdata.name === 'user' ? 'dark:hover:text-gray-400' : ''+
															rankdata.name === 'admin' ? 'dark:hover:text-red-600' : ''+ rankdata.name === 'visualist' ? 'dark:hover:text-purple-700' : '' +
																	'mx-2 block w-40 cursor-pointer justify-center rounded-lg px-4  text-left')}
														>
															<span>{firstLetteruppercase(rankdata.name)}</span>
														</button>
													</li>
												{/if}
												{/each}
											</ul>
										</div>
											</DropdownMenu.Content>
										</DropdownMenu.Root>
									</div>
								</div>
							</td>
                            <td class="w-56 items-center justify-center px-6 py-4 text-center">
								<div class="flex items-center justify-center text-center">
									<div class=" transition-all duration-300 hover:scale-110">
										{#if getPlatformUser(user.id).role}
										<span
											class={rankstyle(getPlatformUser(user.id).role) +
												'font-inter transform cursor-pointer rounded px-1 py-0.5 text-sm font-medium shadow-lg transition-transform duration-300 group-hover:scale-110 lg:px-2.5 lg:text-sm'}
										>
											{#if user.role == 'visualist'}
												<i class="fa-regular fa-triangle mr-2"></i>
											{/if}{firstLetteruppercase(getPlatformUser(user.id).role)}
										</span>
										{/if}
									</div>
									<div class="w-10 ">
										{#if getPlatformUser(user.id).role}
										<DropdownMenu.Root>
											<!-- <UDropdown ui={'width:'+'w-auto px-2 mx-auto justify-center text-center'} items={rankuri()} :popper="{ 'placement:'+ 'bottom-start' }" class="w-20"> -->
											<DropdownMenu.Trigger asChild let:builder>
												<Button
													builders={[builder]}
													type="button"
													class=" inline-flex h-6 w-6 items-center justify-center rounded-2xl bg-gray-700 text-center text-sm font-medium text-white hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-800"
												>
													<i class="fa-duotone fa-plus"></i>
													<span class="sr-only">Icon description</span>
												</Button>
											</DropdownMenu.Trigger>
											<DropdownMenu.Content class="w-44">
                                                <div
											class="z-10 justify-center items-center divide-y rounded-lg text-center shadow"
										>
											<ul
												class="justify-center text-center text-sm text-gray-700 bg-gray-800 dark:text-gray-200"
											>
												{#each $roles as role (role.name)}
												{role.name}
												{#if role.name}
													<li class="mx-auto group py-2 justify-center text-center transition-all duration-300 rounded-lg hover:bg-gray-700/90">
														<button
															on:click={() => setUserRole(role.name, user)}
															type="button"
															class={(role.name === 'administrator'
																? 'dark:hover:text-red-700'
																: '' +
															role.name === user.role ? ' cursor-not-allowed' : ''+
															role.name === 'user' ? 'dark:hover:text-gray-400' : ''+
															role.name === 'moderator' ? 'dark:hover:text-green-400' : ''+
															role.name === 'vip'
																? 'dark:hover:text-yellow-200'
																: '' +
																	'mx-2 block w-40 cursor-pointer justify-center rounded-lg px-4 py-2 text-left ')}
														>
														{#if role.name !== ''}
															<span>{firstLetteruppercase(role.name)}</span>
														{/if}
														</button>
													</li>
												{/if}
												{/each}
											</ul>
										</div>
											</DropdownMenu.Content>
										</DropdownMenu.Root>
										{/if}

										
									</div>
								</div>
							</td>

							<td class="items-center justify-center px-6 py-4 text-center">
								<span class="font-inter text-cyan-400">{Math.floor(user.totalTime / 3600)}</span>
							</td>
						</tr>
					{/each}
				</tbody>
			{:else}
				<div>
					<span class="text-3xl font-medium text-black dark:text-white">No data</span>
				</div>
			{/if}
		</table>
		<nav
			class="mb-3 flex h-full items-center justify-between px-3 pt-4"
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
					class="w-18 w-13 ml-3 block cursor-pointer rounded-lg border border-gray-300 bg-gray-50 p-1 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
				>
					{#each $limitOptions as i (i)}
						<option value={i} class="rounded-none">{i}</option>
					{/each}
				</select>
			</div>
			<ul class="inline-flex h-8 -space-x-px text-sm">
				<li>
					<button
						on:click={prevPage}
						disabled={$currentPage === 1}
						class="flex h-8 items-center justify-center rounded-l-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
						>Previous</button
					>
				</li>
				{#each pages as page (page)}
					<li>
						<button
							aria-current={$currentPage === page ? 'page' : undefined}
							class={$currentPage == page
								? 'h-8 items-center justify-center border border-gray-300 bg-gray-200 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed dark:border-gray-700 dark:bg-gray-700/80 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
								: 'bg-white dark:bg-gray-800 ' +
									' h-8 items-center justify-center border border-gray-300 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'}
							disabled={$currentPage === page}
							on:click={() => ($currentPage = page)}>{page}</button
						>
					</li>
				{/each}

				<li>
					<button
						on:click={nextPage}
						disabled={$currentPage === $totalPages}
						class="flex h-8 items-center justify-center rounded-r-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
						>Next</button
					>
				</li>
			</ul>
		</nav>
	</div>
</div>

<style scoped>
	.neon1 {
		box-shadow: 0 0 10px green;
	}
	.neon2 {
		box-shadow: 0 0 10px red;
	}
</style>
