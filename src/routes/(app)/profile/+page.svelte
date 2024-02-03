<script lang="ts">
	import { writable, type Writable } from 'svelte/store';
    import type { PageData } from './$types';
	import axios from 'axios';
    import ChartPage from 'components/ChartPage.svelte';
	import { bankHistory, character, platformUsers, setPlatformUsers, setUser, setUsers, setVehiclesData, user,users } from 'libs/stores.js';
    
    export let data: PageData;

    $: {
        setUser(data.userData!)
        setUsers(data.usersData!)
        setPlatformUsers(data.platformData!)
        // platformUsers.set(data.platformUsersData)
        setVehiclesData(data.vehiclesData!)
    }
    $: findRole = (() => {
    const find = $platformUsers.find(u => u.userid === $user.id);
    if (find && find.role !== "") {
      return firstLetteruppercase(find.role);
    }
    return 'User';
  })();
  $: totalPages = Math.ceil($bankHistory.length / $limit);
            $: pagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);
$: {
    const start = ($currentPage - 1) * $limit;
    const end = $currentPage * $limit;
    if ($filterOption === null && $orderOption === "None") {
        $paginatedData = $bankHistory.slice(start, end)
    }
    if ($orderOption === "Ascending") {
        if ($filterOption === "Received") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from !==$character.iban).sort((a: App.BankData, b: App.BankData) => a.amount - b.amount).slice(start, end)
        } else if ($filterOption === "Sent") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from ===$character.iban).sort((a: App.BankData, b: App.BankData) => a.amount - b.amount).slice(start, end)
        } else if ($filterOption === "Amount") {
            $paginatedData = $bankHistory.sort((a: App.BankData, b: App.BankData) => a.amount - b.amount).slice(start, end);
        }
        $paginatedData = $bankHistory.sort((a: App.BankData, b: App.BankData) => a.amount - b.amount).slice(start, end);
    } else if ($orderOption === "Descending") {
        if ($filterOption === "Received") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from !==$character.iban).sort((a: App.BankData, b: App.BankData) => b.amount - a.amount).slice(start, end)
        } else if ($filterOption === "Sent") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from ===$character.iban).sort((a: App.BankData, b: App.BankData) => b.amount - a.amount).slice(start, end)
        } else if ($filterOption === "Amount") {
            $paginatedData = $bankHistory.sort((a: App.BankData, b: App.BankData) => b.amount - a.amount).slice(start, end);
        }
        // eslint-disable-next-line vue/no-side-effects-in-computed-properties
        $paginatedData = $bankHistory.sort((a: App.BankData, b: App.BankData) => b.amount - a.amount).slice(start, end);
    } else if ($orderOption === "None" || !$orderOption) {
        if ($filterOption === "Received") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from !==$character.iban).slice(start, end)
        } else if ($filterOption === "Sent") {
            $paginatedData = $bankHistory.filter((post: App.BankData) => post.from ===$character.iban).slice(start, end)
        } else if ($filterOption === "Amount") {
            $paginatedData = $bankHistory.slice(start, end);
        }
        $paginatedData = $bankHistory.slice(start, end);
    }
    $paginatedData = $bankHistory.filter((post: any) => {
        if ($filter.length == 0 && $order.length == 0) {
            $paginatedData = post
        }
        if ($orderOption === "None" && $filter.length == 0) $paginatedData = post;
        if ($filterOption === "Received" && ($orderOption === "None" || $orderOption == "")) {
            if ($searchBar === "" || ($searchBar === null && post.to ===$character.iban)) {
                $paginatedData = post.to.toLowerCase().includes($character.iban.toLowerCase());
            } else if ($searchBar !== "") {
                $paginatedData = post.to.toLowerCase().includes($searchBar.toLowerCase())
            }
        } else if ($filterOption === "Sent" && ($orderOption === "None" || $orderOption === "")) {
            if ($searchBar === "" || ($searchBar === null && post.from ===$character.iban)) {
                $paginatedData = post.from.toLowerCase().includes($character.iban.toLowerCase());
            } else if ($searchBar !== "") {
                $paginatedData = post.from.toLowerCase().includes($searchBar.toLowerCase())
            }
        } else if ($filterOption === "Type") {
            $paginatedData = post.type.toLowerCase().includes($searchBar.toLowerCase());
        } else if ($filterOption === "Amount") {
            $paginatedData = post.amount.toString().includes($searchBar);
        }
    });
    }
    const changeImage = () => {
        console.log('test')
    }
    const findRoleClass = ((role:string)=> {
    switch (role) {
      case 'administrator':
        return 'text-red-500 dark:text-red-500 dark:bg-red-900/50 bg-red-800 dark:shadow-red-800/80 shadow-red-700/100';
      case 'vip':
        return 'text-yellow-200 dark:text-white bg-yellow-500/100 dark:bg-yellow-300/80 shadow-yellow-500/90 dark:shadow-yellow-200/90';
      case 'user':
        return 'text-gray-600 dark:text-gray-400 dark:bg-gray-700/50 shadow-gray-600/80';
      case 'moderator':
        return 'text-green-200 dark:text-green-400 dark:bg-green-700/50 bg-green-700 shadow-green-600/100';
    }
  })
    const photo: Writable<App.PhotoType | null> = writable(null)
    const fileName: Writable<string | null> = writable(null)
    const uploadFile = (event: any) => {
        photo.set(event.target.files[0])
        submitFile()
    }

    const submitFile = async () => {
        const data = new FormData();
        let photoValue;
        photo.subscribe(value => {photoValue = value})()

        if (photoValue) {
            data.append('image',photoValue)
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: 'https://api.imgur.com/3/upload',
                headers: {
                    'Authorization': 'Client-ID  f4267693c406c4'
                },
                data:data
            }
            try {
                axios(config).then(function (response) {

                }).catch(function (error) {
                    console.log(error,'test');
                });
            } catch (error2) {
                console.error(error2);
            }
        }
    }

    const currentPage: Writable<number> = writable(1);
    const limit: Writable<number> = writable(10);
    const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
    const filter = writable(["Type", "Received", "Sent", "Amount"]);
    const order = writable(["None", "Ascending", "Descending"]);
    const filterOption: Writable<string> = writable("Type");
    const orderOption: Writable<string> = writable("None");
        const paginatedData: Writable<App.BankData[]> = writable([]);
            

    const nextPage = () => {
        if ($currentPage < Number(totalPages)) {
            currentPage.update(n => n + 1);
        }
    }
    const prevPage = () => {
        if ($currentPage > 1) {
            currentPage.update(n => n - 1);
        }
    }
    const searchBar: Writable<string> = writable("");
        const firstLetteruppercase = (text: string) => {
    if (text === null || text === "" || !text) return "";
    else {

        return text.charAt(0).toUpperCase() + text.slice(1);
    }
}

</script>
<div class="ml-0 lg:ml-64 pt-1 p-4 dark:bg-[#1d1e26]">
    <div class="m-4 lg:m-4 items-center"><i class="fa-duotone ml-4 text-black  dark:text-white fa-user"></i><span
           class="font-inter font-semibold text-black dark:text-white text-2xl ml-4">User
            profile</span></div>
    <div class="mx-6 w-auto">
        <img class="h-96 rounded-t-xl w-full blur-sm" src="images/profile-cover.png" alt="Logo user">
    </div>
    <div class="justify-center text-center relative">
        <button data-popover-target="popover-click" data-popover-placement="top" data-popover-offset="70"
            data-popover-trigger="click" class="group absolute" on:click={() => changeImage()}>
            <img class="w-20 px-10 h-20 absolute left-1/2 z-10 -my-6 transform -translate-x-1/2 -translate-y-1/2 p-0.5 mx-auto rounded-full ring-2 dark:ring-gray-800 ring-white bg-white/40 dark:bg-[#2b2e3973]"
                src={$user.settings && 'profile' in $user.settings && typeof $user.settings.profile === 'object' ? $user.settings.profile : 'https://i.imgur.com/sggpTpc.png'}
                alt="Bordered avatar">
            <div
                class="bg-gray-900/50 z-30 absolute left-1/2 pt-4 w-20 h-20 group-hover:animate-pulse -my-6 transform transition-all duration-500 -translate-x-1/2 -translate-y-1/2 p-0.5 mx-auto rounded-full opacity-0 group-hover:cursor-pointer group-hover:opacity-100">
                <span class="items-center pt-10 font-inter text-xs text-black dark:text-white">Change image</span>
            </div>
        </button>
        <!-- <div data-popover id="popover-click" role="tooltip"
            class="absolute z-50 -my-0 invisible transform inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-gray-200 rounded-lg shadow-sm opacity-0 dark:text-gray-400 dark:border-gray-600 dark:bg-gray-800">

            <div class="px-3 py-2">
                <p>Please select your new profile image</p>
            </div>
            <div>
                <input type="file" on:change={(e) => uploadFile(e)}>
                <button on:click={() => submitFile()}><span>Change</span></button>
            </div>
            <div data-popper-arrow class="pr-2"></div>
        </div> -->
        <div
            class="grid mx-6 h-auto pb-8 rounded-b-xl px-4 grid-cols-3 sm:grid-cols-7 bg-white shadow-lg dark:bg-[#2B2E39]/50 justify-center text-center">
            <div class="mt-4 col-span-1 sm:grid hidden sm:visible grid-rows-2 h-16 items-center">
                <div class="row-span-1 max-h-10 items-center">
                    <i class="fa-duotone fa-envelope mr-2 text-sm dark:text-white text-black fa-lg"></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Email</span>
                </div>
                <div class=" row-span-1 max-h-10 items-center">
                    <span class="text-black font-medium lg:text-sm text-xs break-all dark:text-white">{
                        $user.email ? $user.email: 'Unknown'}</span>
                </div>
            </div>
            <div class="mt-4 col-span-1 col-start-2 sm:grid hidden sm:visible grid-rows-2 h-16 items-center">
                <div class=" row-span-1 max-h-10">
                    <i class="fa-duotone fa-calendar-days mr-2 text-sm dark:text-white fa-lg text-black "></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Joined</span>
                </div>
                <div class=" row-span-1 max-h-10">
                    <span class="text-black font-medium lg:text-sm text-xs break-words dark:text-white font-inter">{
                        new
                                Date($user.created).toLocaleString()}</span>
                </div>
            </div>
            <div class="mt-4 col-span-1 grid grid-rows-2 h-16 items-center">
                <div class=" row-span-1 max-h-10">
                    <i class="fa-duotone fa-calendar-days mr-2 text-sm dark:text-white fa-lg text-black "></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Last
                        login</span>
                </div>
                <div class=" row-span-1 max-h-10">
                    <span class="text-black font-medium font lg:text-sm  text-xs dark:text-white font-inter">{ new
                        Date($user.lastLogin).toLocaleString() }</span>
                </div>
            </div>

            <div class="mt-4 col-span-1 justify-center text-center grid grid-rows-2 h-16 items-center">
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <span class="text-black font-bold dark:text-white lg:text-xl text-sm">{ $user.name }</span>
                </div>
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <span
                    class="{findRoleClass($user.role)+ 'antialiased font-medium text-md transform transition-transform duration-300 shadow-lg cursor-pointer group-hover:scale-110 text-sm lg:px-2.5 px-1 lg:text-sm py-0.5 rounded font-inter'}">{firstLetteruppercase($user.role)}</span>
                </div>
            </div>
            <div class="mt-4 sm:col-span-1  grid-rows-2 h-16 items-center sm:grid hidden sm:visible">
                <div class=" row-span-1 max-h-10">
                    <i class="fa-duotone fa-earth-europe mr-2 text-sm dark:text-white fa-lg text-black "></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Bucket</span>
                </div>
                <div class=" row-span-1 max-h-10">
                    <span class="text-black font-medium dark:text-white lg:text-sm text-xs font-inter">{
                        $user.bucket ? $user.bucket.toUpperCase() : 'N/A'
                    }</span>
                </div>
            </div>
            <div
                class="mt-4 col-span-1 justify-center text-center grid-rows-2 h-16 items-center sm:grid hidden sm:visible">
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <i class="fa-duotone fa-clock mr-2 text-sm dark:text-white text-black fa-lg"></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Total
                        time</span>
                </div>
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <span class="text-black font-medium dark:text-white lg:text-sm text-xs font-inter">{
                        Math.floor($user.totalTime / 3600)
                    } Hours</span>
                </div>
            </div>
            <div class="mt-4 col-span-1 mr-2 justify-center text-center grid grid-rows-2 h-16 items-center">
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <i class="fa-duotone fa-badge-check mr-2 text-sm dark:text-white text-black fa-lg"
                        style="--fa-primary-color:#00ff22;"></i><span
                        class="font-inter lg:text-sm text-xs font-extrabold dark:text-white text-black">Rank</span>
                </div>
                <div class=" row-span-1 max-h-10 justify-center text-center">
                    <span
                        class={$user.rank == 'visualist' ? 'text-purple-600 dark:text-purple-500' : 'text-black dark:text-white' + 'bg-purple-300 shadow-lg cursor-pointer shadow-purple-300/80 dark:shadow-purple-800/80 text-purple-800 text-sm font-medium lg:px-2.5 px-1 lg:text-sm py-0.5 rounded dark:bg-purple-900/50 dark:text-purple-300 font-inter'}>{
                            firstLetteruppercase($user.rank) }</span>
                </div>
            </div>
        </div>
        <div class="grid xl:grid-cols-2 gap-0 mx-auto md:gap-0 lg:gap-3 xl:gap-5 md:grid-cols-1 ">
            <div
                class=" ml-6 md:pt-2 md:mr-6 xl:mr-0 h-auto pb-16 rounded-xl mt-4 px-4 col-span-1 grid grid-flow-row bg-white shadow-lg dark:bg-[#2B2E39] items-center">
                <div class=" row-span-1 justify-start text-left items-center">
                    <i class="fa-duotone fa-clock-rotate-left mr-2 fa-lg text-black dark:text-white"></i>
                    <span
                        class="row-span-1 font-inter text-left justify-start text-black dark:text-white items-center font-semibold text-xl">Bank
                        history</span>
                </div>
                <div class="relative overflow-y-hidden shadow-md mt-1 sm:rounded-lg lg:rounded-b-xl">
                    <div class="pb-6 bg-white dark:bg-gray-900 rounded-t-xl ">
                        <label for="table-search" class="sr-only">Search</label>
                        <div
                            class="grid grid-cols-4 relative pt-5 ml-5 mx-auto mt-2 items-center text-center justify-start">
                            <div class="col-span-2">
                                <div
                                    class="absolute inset-y-0 left-0 top-2/3 -translate-y-1/2 flex items-center pl-3 pointer-events-none">
                                    <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                            stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                                    </svg>
                                </div>
                                <input type="text" bind:value={$searchBar} id="table-search"
                                    class="block p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-cyan-400 focus:border-cyan-400 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400"
                                    placeholder="Search for transactions">
                            </div>
                            <div class="col-span-1 justify-center text-center mx-auto">
                                <select id="small" bind:value={$filterOption}
                                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-cyan-400 focus:border-cyan-400 block w-32 p-2 ml-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400">
                                    {#each $filter as lim (lim)}
                                    <option value={lim} class=" rounded-none">{ lim
                                    }</option>
                                    {/each}

                                </select>
                            </div>
                            <div class="col-span-1 justify-center text-center mx-auto">
                                <select id="small" bind:value={$orderOption}
                                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-cyan-400 focus:border-cyan-400 block w-32 p-2 ml-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400">
                                    {#each $order as lim (lim)}
                                    <option value={lim} class=" rounded-none">{ lim }
                                    </option>
                                    {/each}
                                </select>
                            </div>

                        </div>

                    </div>

                    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr class="justify-center text-center">
                                <th scope="col" class="px-6 py-3 whitespace-nowrap max-w-lg">
                                    Type
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Details
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Time
                                </th>
                                <th scope="col" class="px-6 py-3">
                                    Amount
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each $paginatedData as transaction (transaction.id)}
                            <tr
                                class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <td class="px-6 py-4 text-center justify-center items-center">
                                    {#if transaction.from === $character.iban}
                                    <i
                                    class="fa solid fa-arrow-up-from-bracket dark:text-red-600 text-red-600 w-10"></i>
                                    {:else if transaction.to === $character.iban}
                                    <i
                                    class="fa-solid fa-arrow-down-to-bracket text-green-500 dark:text-green-500"></i>
                                    {/if}
                                </td>
                                <td class="px-3 py-4 text-center justify-center flex items-center">
                                    {#if transaction.from === $character.iban}
                                    <div class="text-center justify-center">
                                    <div class="grid auto-cols-auto grid-rows-2">
                                        <div class=" row-span-1 grid grid-cols-2 w-2/3 gap-2">
                                            <div class=" justify-end text-right col-span-1">
                                                <span class="justify-end text-right font-inter text-md">To</span>
                                            </div>
                                            <div class="col-span-1">
                                                <span class=" text-cyan-400 font-inter font-semibold text-md">{
                                                    transaction.to }</span>
                                            </div>
                                        </div>
                                        <div class=" w-2/2 row-span-1">
                                            <span
                                                class="text-center justify-center font-inter text-red-600 text-md">Sent</span>
                                        </div>
                                    </div>
                                </div>
                                {:else}
                                <div class="text-center justify-center mx-auto">
                                    <div class="grid auto-cols-auto grid-rows-2 ">
                                        <div class=" row-span-1 grid grid-cols-2 gap-2 w-2/3">
                                            <div class=" justify-end text-right col-span-1 ">
                                                <span class="justify-end text-right font-inter text-md">From</span>
                                            </div>
                                            <div class="col-span-1">
                                                <span class=" text-cyan-400 font-inter font-semibold text-md">{
                                                    transaction.from }</span>
                                            </div>
                                        </div>
                                        <div class="row-span-1">
                                            <span
                                                class="text-center justify-center font-inter text-green-500 text-md">Receive</span>
                                        </div>
                                    </div>
                                </div>
                                    {/if}

                                </td>
                                <td class="px-6 py-4 text-center justify-center items-center">
                                    <span class="font-inter text-cyan-400 ">{ transaction.time
                                    }</span>
                                </td>
                                <td class="px-6 py-4 text-center justify-center items-center">
                                    <span
                                        class={transaction.from === $character.iban ? 'text-red-600' : 'text-green-500' + 'font-inter' }>{
                                            transaction.from
                                            === $character.iban ? '-\u00A0' : '+\u00A0' }{
    transaction.amount
}</span>
                                </td>
                            </tr>
                            {/each}
                        </tbody>
                    </table>
                    <nav class="flex items-center justify-between pt-4 mb-3 px-3 " aria-label="Table navigation">
                        <div class="flex items-center"> <!-- Wrap the text and button in a flex container -->
                            <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                                Showing
                                <span class="font-semibold text-gray-900 dark:text-white">{ $limit }</span>
                                of
                                <span class="font-semibold text-gray-900 dark:text-white">{ $users.length
                                }</span>
                            </span>
                            <select id="small" bind:value={$limit}
                                class="bg-gray-50 border w-14 cursor-pointer border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-cyan-400 focus:border-cyan-400 block w-13 p-1 ml-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400">
                                {#each $limitOptions as lim (lim)}
                                <option value={lim} class="rounded-none">{ lim
                                }</option>
                                {/each}
                            </select> <!-- You can adjust the margin as needed -->
                        </div>
                        <ul class="inline-flex -space-x-px text-sm h-8">
                            <li>
                                <button on:click={prevPage} disabled={$currentPage === 1}
                                    class="flex disabled:cursor-not-allowed disabled:opacity-50 items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Previous</button>
                            </li>
                            {#each pagesArray as page (page)}
                            <li>
                                <button aria-current={$currentPage === page ? 'page' : undefined}
                                    class={$currentPage == page ? 'bg-gray-200 dark:bg-gray-700/80' : 'bg-white dark:bg-gray-800' + 'flex items-center justify-center px-3 h-8 leading-tight disabled:cursor-not-allowed text-gray-500 border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'}
                                    disabled={$currentPage === page} on:click={() => $currentPage = page}>{
                                        page }</button>
                            </li>
                            {/each}
                            <li>
                                <button on:click={nextPage} disabled={$currentPage === totalPages}
                                    class="flex disabled:cursor-not-allowed disabled:opacity-50 items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Next</button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
            <div
                class=" mr-6 md:ml-6 xl:ml-0 h-auto pb-8 rounded-xl mt-4 px-4 col-span-1 grid grid-flow-row bg-white shadow-lg dark:bg-[#2B2E39] ">
                <ChartPage></ChartPage>
            </div>
        </div>
    </div>

</div>