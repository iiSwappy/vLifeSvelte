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
    <table class="w-full text-sm  text-left text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase  bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr class="justify-center text-center">
                <th scope="col" class="whitespace-nowrap px-6 pl-12 py-3 w-2">
                    <i class="fas fa-user"></i>
                </th>
                <th scope="col" class="px-6 py-3 whitespace-nowrap max-w-lg">
                    Username
                </th>
                <th scope="col" class="px-6 py-3">
                    Status
                </th>
                <th scope="col" class="px-6 py-3">
                    Rank
                </th>
                <th scope="col" class="px-6 py-3">
                    Hours
                </th>
            </tr>
        </thead>
        {#if $paginatedData}
        <tbody>
            {#each $paginatedData as user (user.id)}
            <tr
                class="bg-white border-b dark:bg-gray-900/50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-600">
                <th scope="row"
                    class="px-2 py-3 font-medium text-gray-900 text-center justify-center items-center dark:text-white">
                    <img src={findUserImage(user)} class="h-10 w-10 ml-6" alt="">
                </th>
                <td class="px-6 py-4 text-center justify-center items-center">
                    <span class="font-inter text-cyan-400">{ user.name }</span>
                </td>
                <td class="px-6 py-4 text-center justify-center items-center">
                    {#if isOnline(user.id)}
                    <span 
                        class="flex mx-auto animate-status text-center border-2 border-white dark:border-gray-900  justify-center items-center w-4 h-4 bg-green-500 rounded-full"></span>
                        {:else}
                        <span
                            class="flex mx-auto text-center border-1 border-gray-200 dark:border-gray-900  justify-center items-center w-4 h-4 bg-red-500 rounded-full"></span>
                    {/if}
                </td>
                <td class="px-6 py-4 w-56 text-center justify-center items-center">
                    <div class=" items-center justify-center text-center">
                        <div class="flex-shrink-0 group hover:scale-110 transition-all duration-300">
                            <span
                                
                                class={rankstyle(user.rank) + 'transform transition-transform duration-300 shadow-lg cursor-pointer group-hover:scale-110 text-sm font-medium lg:px-2.5 px-1 lg:text-sm py-0.5 rounded font-inter'}>
                                {#if user.rank == 'visualist'}
											<i class="fa-regular fa-triangle mr-2"></i>
										{/if}{firstLetteruppercase(user.rank)}
                            </span>
                        </div>
                        <div class="flex-shrink-0 w-10">
                            
                                <!-- <UDropdown ui={'width:'+'w-auto px-2 mx-auto justify-center text-center'} items={rankuri()} :popper="{ 'placement:'+ 'bottom-start' }" class="w-20">
                                    
                                        <div on:click={()=>setUserRank(item.label, user)} type="button"
                                                class={'text-'+item.color,'dark:text-'+item.color,item.label === 'administrator' ? 'dark:hover:text-red-600' : '', item.label === user.role ? ' cursor-not-allowed' : '', item.label === 'user' ? 'dark:hover:text-gray-400' : '', item.label === 'moderator' ? 'dark:hover:text-green-400' : '', item.label === 'vip' ? 'dark:hover:text-yellow-200' : '' + 'block p-0 justify-center text-center cursor-pointer mx-auto rounded-lg'}
                                                 style="max-width: 100px !important;">
                                                <span>{ firstLetteruppercase(item.label) }</span>
                                            </div>
                                       <div :class="'text-'+item.color,'dark:text-'+item.color">
                                            { item.label }
                                        </div>
                                    <div class="text-white bg-gray-700 hover:bg-gray-800 font-medium rounded-xl hover:rounded-md text-sm justify-center text-center mx-2 w-5 h-5 inline-flex transition-all duration-300 items-center mr-2 dark:bg-gray-700 dark:hover:bg-gray-800">
                                    <i class="fa-duotone fa-plus"></i>
                                    <span class="sr-only">Icon description</span></div></UDropdown> -->
                            
                            <!-- <button type="button" id="dropdownBottomButton"
                                    data-dropdown-toggle="dropdownBottom" data-dropdown-placement="bottom"
                                    class="text-white bg-gray-700 hover:bg-gray-800 font-medium rounded-xl hover:rounded-md text-sm justify-center text-center mx-2 w-5 h-5 inline-flex transition-all duration-300 items-center mr-2 dark:bg-gray-700 dark:hover:bg-gray-800">
                                    <i class="fa-duotone fa-plus"></i>
                                    <span class="sr-only">Icon description</span>
                                </button>  -->
                                <!-- <div id="dropdownBottom"
                                    class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg justify-center text-center shadow w-44 dark:bg-gray-700">
                                    <ul class="py-2 justify-center text-center text-sm text-gray-700 dark:text-gray-200"
                                        aria-labelledby="dropdownBottomButton">
                                        {#each $ranks as rankdata (rankdata.name)}
                                        <li
                                            class="justify-center text-center mx-auto">
                                            <button on:click={() => setUserRank(rankdata.name, user)} type="button"
                                                class={rankdata.name === 'administrator' ? 'dark:hover:text-red-700' : '', rankdata.name === user.role ? ' cursor-not-allowed' : '', rankdata.name === 'user' ? 'dark:hover:text-gray-400' : '', rankdata.name === 'moderator' ? 'dark:hover:text-green-400' : '', rankdata.name === 'vip' ? 'dark:hover:text-yellow-200' : '' + 'block px-4 mx-2 justify-center text-left cursor-pointer rounded-lg w-40 py-2 hover:bg-gray-100 dark:hover:bg-gray-600'}
                                                >
                                                <span>{ firstLetteruppercase(rankdata.name) }</span>
                                            </button>
                                        </li>
                                        {/each}
                                    </ul>
                                </div> -->
                        </div>
                    </div>
                </td>

                <td class="px-6 py-4 text-center justify-center items-center">
                    <span class="font-inter text-cyan-400">{ Math.floor(getUser() / 3600) }</span>
                </td>
            </tr>
            {/each}


        </tbody>
        {:else}
        <div>
            <span class="font-medium text-black dark:text-white text-3xl">No data</span>
        </div>
        {/if}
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
<script lang="ts">
	import { getData, useCookie, users,user, ranks, setRankPlatformUser, sendnotify, usersOnline, platformUsers } from "$lib/stores";
	import { get,writable, type Writable } from "svelte/store";

    let cookie = useCookie('authCookie');
    getData(cookie);
    const paginatedData: any = writable([]);

    $:{
        let start = ($currentPage - 1) * $limit;
        let end = $currentPage + $limit;
        if ($searchBar === '') paginatedData.set($users.slice(start, end));
        else {
            $users.filter((u:App.FivemUser) => u.name.toLowerCase().includes($searchBar.toLowerCase()))
        }
    }
    const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
    const searchBar: Writable<string> = writable('');
    const currentPage: Writable<number> = writable(1);
    const limit: Writable<number> = writable(10);
        let totalPages: number = Math.ceil($users.length/get(limit));
        $: pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const getUser = ():number => {
        return $users.find((u) => u.id === $user.id)?.totalTime || 0;
    }
    const rankstyle = (rank: string) => {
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
    }
    const rankuri = () => {
    const rankuri:any = [];
    $ranks.forEach((i:any)=> {
        rankuri.push([{ label: i.name,icon: 'i-heroicons-pencil-square-20-solid',slot:'rank',color: i.color}])
    })
    return rankuri;
}
const setUserRank = (rank: any, user: any) => {
    if (rank !== firstLetteruppercase(user.rank)) {
        const cookie = useCookie('authCookie');
        setRankPlatformUser(rank, user.userid, cookie.value).then(() => {
            sendnotify({ id: 0, title: 'Rank System', message: `${firstLetteruppercase(rank)} successfuly changed for ${user.username}.`, type: 'success' })
        })
    }
}
const firstLetteruppercase = (text: string) => {
    if (text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }
}
    const nextPage = () => {
    if ($currentPage < totalPages) {
        currentPage.update(n => n + 1);
    }
}
const prevPage = () => {
    if ($currentPage > 1) {
        currentPage.update(n => n - 1);
    }
}
const isOnline = (userid: number): boolean => {
    if (Array.isArray($usersOnline)) {
        return $usersOnline.some((elem: App.UsersOnlineType) => elem.id === userid);
    }
    return false;
}
const findUserImage = (user: App.FivemUser): string => {
    const find: any = $platformUsers.find((u: App.PlatformUserType) => u.id === user.id);
    if (find) {
        if (find.settings !== "" && find.settings !== null && find.settings !== undefined) {
            return find.settings.profile;
        }
        return 'https://i.imgur.com/sggpTpc.png'; 
    } else return 'https://i.imgur.com/sggpTpc.png';
}
</script>
