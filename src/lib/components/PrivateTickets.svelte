<div class="ml-0 lg:ml-64 pt-1 p-4 dark:bg-[#25252c] items-center h-auto min-h-screen">
    <div class="relative overflow-y-hidden shadow-md mt-1 sm:rounded-lg lg:rounded-b-xl">
        <div class="pb-6 bg-white dark:bg-[#131313] rounded-t-xl ">
            <label for="table-search" class="sr-only">Search</label>
            <div class="relative pt-5 ml-5 mx-auto mt-2 items-center text-center justify-center">
                <div
                    class="absolute inset-y-0 left-0 top-2/3 -translate-y-1/2 flex items-center pl-3 pointer-events-none">
                    <i class="fa-solid fa-magnifying-glass text-gray-400"></i>
                </div>
                <input type="text" bind:value={$searchBar} id="table-search"
                    class="block p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-cyan-400 focus:border-cyan-400 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400"
                    placeholder="Search for tickets">
            </div>
        </div>
        <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr class="justify-center text-center">
                    <th scope="col" class="px-6 py-3 whitespace-nowrap max-w-lg">
                        Author
                    </th>
                    <th scope="col" class="px-6 py-3 whitespace-nowrap max-w-lg">
                        Title
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Description
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Status
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Created At
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Priority
                    </th>
                    <th scope="col" class="px-6 py-3">Bucket</th>
                </tr>
            </thead>
            <tbody>
                {#each $paginatedData as ticket (ticket.id)}
                    
                
                <tr on:click={() => selectTicket(ticket)}
                    class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td class="px-6 py-4 text-center justify-center items-center">
                        <span class="font-inter text-cyan-400">{ ticket.author }</span>
                    </td>
                    <td class="px-6 py-4 text-center justify-center items-center">
                        <span class="font-inter text-cyan-400">{ ticket.title }</span>
                    </td>
                    <td class="px-6 py-4 text-center justify-center items-center">
                        <span class="font-inter text-cyan-400">{ ticket.description.length < 30 ? ticket.description :
                            ticket.description.slice(0, 27) + '...' }</span>
                    </td>
                    <td class="px-6 py-4 mx-auto text-center  justify-center items-center">
                        {#if ticket.status === '0'}
                        <div class="flex mx-auto items-center justify-center">
                            <span class="mr-2">Open</span>
                            <div
                                class="w-4 h-4 rounded-full animate__animated animate__pulse animate__infinite bg-green-700">
                            </div>
                        </div>
                        {:else if ticket.status === '1'}
                        <div class="flex mx-auto items-center justify-center">
                            <span class="mr-2">Closed</span>
                            <div class="w-4 h-4 rounded-full bg-red-700"></div>
                        </div>
                        {:else if ticket.status === '2'}
                        <div class="flex mx-auto items-center  justify-center">
                            <span class="mr-2">Pending...</span>
                            <div
                                class="w-4 h-4 rounded-full animate__animated animate__pulse animate__infinite bg-yellow-500">
                            </div>
                        </div>
                        {/if}
                    </td>
                    <td class="px-6 py-4 text-center justify-center flex items-center">
                        <span class="font-inter text-cyan-400">{ formatDate(ticket.created) }</span>
                    </td>
                    <td class="px-6 py-4 text-center justify-center items-center">
                        {#if ticket.priority === '0'}
                        <div class="flex mx-auto items-center justify-center">
                            <span class="mr-2 text-green-400">Low</span>
                            <div
                                class="w-4 h-4 rounded-full animate__animated animate__pulse animate__infinite neonText1 bg-green-400">
                            </div>
                        </div>
                        {:else if ticket.priority === '1'}
                        <div class="flex mx-auto items-center justify-center">
                            <span class="mr-2 text-yellow-300">Medium</span>
                            <div class="w-4 h-4 rounded-full neonText2 animate__animated animate__pulse animate__infinite bg-yellow-300"></div>
                        </div>
                        {:else if ticket.priority === '2'}
                        <div class="flex mx-auto items-center  justify-center">
                            <span class="mr-2 text-red-500">High</span>
                            <div
                                class="w-4 h-4 rounded-full neonText3 animate__animated animate__pulse animate__infinite bg-red-500">
                            </div>
                        </div>
                        {:else if ticket.priority === '3'}
                        <div class="flex mx-auto items-center  justify-center">
                            <span class="mr-2 text-red-700">Critical</span>
                            <div
                                class="w-4 h-4 rounded-full  neonText4 animate__animated animate__pulse animate__infinite bg-red-700">
                            </div>
                        </div>
                        {/if}
                    </td>
                    <td class="px-6 py-4 text-center justify-center flex items-center">
            <span class="font-inter text-cyan-400 uppercase">{ ticket.bucket }</span>
          </td>
                </tr>
                {/each}
            </tbody>
        </table>
        <nav
        class="flex items-center justify-between h-full py-4 px-3 dark:bg-[#131313]"
        aria-label="Table navigation"
    >
        <div class="flex items-center ">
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
    import 'animate.css';
    import moment from 'moment';
    import { writable, type Writable } from 'svelte/store';
    import {setTicket, tickets, users} from '$lib/stores';
    const paginatedData = writable([]);
    const formatDate = (date: Date) => {return moment(date).startOf('hour').fromNow();};



$: {
  let start = ($currentPage - 1) * $limit;
  let end = start + $limit;

  if ($searchBar === '') {
    paginatedData.set($tickets.slice(start, end));
  } else {
    // Use filter to create a new array based on the search condition
    const filteredTickets = $tickets.filter(
      (u) => u.name.toLowerCase().includes($searchBar.toLowerCase())
    );

    // Update paginatedData with the filtered array
    paginatedData.set(filteredTickets.slice(start, end));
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
const selectTicket = (ticket: App.TicketsType) => {
    setTicket(ticket);
}
    const limitOptions: Writable<number[]> = writable([10, 25, 50, 100]);
    const searchBar: Writable<string> = writable('');
        const currentPage: Writable<number> = writable(1);
    const limit: Writable<number> = writable(10);
        const totalPages: number = Math.ceil($tickets.length/$limit);
        $: pages = Array.from({ length: totalPages }, (_, i) => i + 1);
</script>
<style>
    .neonText1 {
      box-shadow: 0px 0px 12px 0px rgb(89, 255, 67);
    }
    
    .neonText2 {
      box-shadow: 0px 0px 12px 0px rgb(255, 251, 0);
    }
    
    .neonText3 {
      box-shadow: 0px 0px 12px 0px rgb(255, 94, 0);
    }
    
    .neonText4 {
      box-shadow: 0px 0px 12px 0px rgb(255, 0, 0);
    }</style>
    