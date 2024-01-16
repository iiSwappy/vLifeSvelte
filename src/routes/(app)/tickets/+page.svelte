<script lang="ts">
  import type { PageData } from './$types';
  import { writable, type Writable } from 'svelte/store';
  export let data: PageData;
</script>
<div class="ml-0 lg:ml-64 pt-1 p-4 dark:bg-[#25252c] items-center h-auto min-h-screen">
  <div
    class="relative overflow-y-hidden shadow-md mt-3 items-center p-2 sm:rounded-lg lg:rounded-b-xl dark:bg-[#131313]">
    <div class="grid grid-cols-12 items-center justify-center text-center">
      <div class="col-start-1 col-end-3">
        <div class="inline-flex items-center mt-4 shadow-sm ml-3" role="group">
          <a href="/tickets/open" type="button"
            class="inline-flex dark:bg-white/10 bg-black/10 items-center px-4 py-2 text-sm font-medium text-gray-900 hover:border-b-2 border-cyan-400 hover:bg-gray-100 hover:rounded-t-md dark:border-cyan-400 dark:text-white dark:hover:text-white dark:hover:bg-gray-600">
            <i class="fa-duotone mr-2 fa-lock-open"></i>
            Open
          </a>
          <a href="/tickets/closed" type="button"
            class="inline-flex dark:bg-white/10 bg-black/10 items-center px-4 py-2 text-sm font-medium text-gray-900 hover:border-b-2 border-cyan-400 hover:bg-gray-100 hover:rounded-t-md dark:border-cyan-400 dark:text-white dark:hover:text-white dark:hover:bg-gray-600">
            <i class="fa-duotone mr-2 fa-lock"></i>
            Closed
          </a>
          <a href="/tickets/pending" type="button"
            class="inline-flex dark:bg-white/10 bg-black/10 items-center px-4 py-2 text-sm font-medium text-gray-900 hover:border-b-2 border-cyan-400 hover:bg-gray-100 hover:rounded-t-md dark:border-cyan-400 dark:text-white dark:hover:text-white dark:hover:bg-gray-600">
            <i class="fa-duotone mr-2 fa-hourglass-half"></i>
            Pending
          </a>
        </div>
      </div>
      <div class="col-start-9 col-end-13 lg:col-start-11 lg:col-end-13 md:col-start-10 md:col-end-13 m-0 lg:justify-end lg:text-right items-center md:mr-3 justify-center text-center">
        <a href="/tickets/create" type="button"
          class="px-3 py-2 text-sm hover:animate-pulse my-4 transition-all duration-300 text-green-700 hover:text-white border dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-green-600 dark:focus:ring-green-800 border-green-700 hover:bg-green-800 font-medium text-center inline-flex items-center rounded-lg">
          <i class="fa-duotone fa-pen mr-2"></i>
          <span>Create ticket</span>
        </a>
      </div>
    </div>
    <div>
      <slot />
    </div>
  </div>
</div>