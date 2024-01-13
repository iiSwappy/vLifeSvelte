<script lang="ts">
	import { user } from "@/lib/stores";

 let stateopen: boolean = false;
 const toggleDropdown = (): void => {
    stateopen = !stateopen;
 }
 const isAdmin = ():boolean => {
   if ($user) {
      if ($user.role == 'administrator') {
       return true;
    } else {
       return false;
    }
   }
   return false
 }
</script>
<aside id="logo-sidebar"
     class="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-white lg:translate-x-0 dark:bg-[#131313]"
     aria-label="Sidebar">
     <div class="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-[#131313]">
        <ul class="space-y-2 font-medium">
           <li>
              <a href="/"
                 class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                 <i class="fa-duotone fa-chart-pie-simple"></i>
                 <span class="ml-3">Dashboard</span>
              </a>
           </li>
           {#if isAdmin()}
           <li>
            <a href="/adminpanel/" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
               <i class="fa-duotone fa-user-tie"></i>
                 <span class="flex-1 ml-3 whitespace-nowrap">Admin Panel</span>
            </a>
           </li>
           {/if}
           <li>
            <a href="/inventory"
               class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
               <i class="fa-duotone fa-user"></i>
               <span class="ml-3">Inventory Sniti</span>
            </a>
         </li>
           <li>
              <a href="/announcement"
                 class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                 <i class="fa-duotone fa-megaphone"></i>
                 <span class="ml-3">Announcements</span>
              </a>
           </li>
           <li>

              <a href="/staff"
                 class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                 <i class="fa-duotone fa-shield-halved"></i>
                 <span class="flex-1 ml-3 whitespace-nowrap">Staff List</span>
              </a>
           </li>
           <li>
              <a href="/users"
                 class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                 <i class="fa-duotone fa-user-group"></i>
                 <span class="flex-1 ml-3 whitespace-nowrap">Users</span>
              </a>
           </li>
           <li>
            <button type="button" on:click={() => toggleDropdown()} class="flex items-center w-full p-2 text-base text-gray-900 transition duration-300 rounded-lg group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700" aria-controls="dropdown-example" data-collapse-toggle="dropdown-example">
                  <i class="fa-duotone fa-ticket"></i>
                  <span class="flex-1 ml-3 text-left whitespace-nowrap">Tickets</span>
                  {#if stateopen}
                  <i class="fa-duotone fa-chevron-down"></i>
                  {:else}
                  <i class="fa-duotone fa-chevron-up"></i>
                  {/if}
            </button>
            <ul id="dropdown-example" class="hidden py-2 space-y-2">
               <li>
                     <a href="/tickets/private" class="flex items-center w-full p-2 text-gray-900 transition duration-300 rounded-lg pl-6 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                        <i class="fa-duotone fa-ticket mr-4"></i>
                     <span class="">My tickets</span>
                  </a>
                  </li>
                  {#if isAdmin()}
                  <li>
                     <a href="/tickets/open" class="flex items-center w-full p-2 text-gray-900 transition duration-300 rounded-lg pl-6 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                        <i class="fa-duotone fa-lock-open mr-4"></i>
                     <span class="">Open tickets</span>
                  </a>
                  
                  </li>
                  {/if}
                  {#if isAdmin()}
                  <li>
                     <a href="/tickets/closed" class="flex items-center w-full p-2 text-gray-900 transition duration-300 rounded-lg pl-6 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                        <i class="fa-duotone fa-lock mr-4"></i>
                     <span class="">Closed tickets</span>
                  </a>
                  </li>
                    {/if}
                  {#if isAdmin()}
                  <li>
                    <a href="/tickets/pending" class="flex items-center w-full p-2 text-gray-900 transition duration-300 rounded-lg pl-6 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                       <i class="fa-duotone fa-hourglass-half mr-4"></i>
                    <span class="">Pending tickets</span>
                    </a>
                 </li>
                  {/if}

            </ul>
            </li>
         <li>
              <a href="https://shop.vlife.gg"
                 class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                 <i class="fa-duotone fa-shop"></i>
                 <span class="flex-1 ml-3 whitespace-nowrap">Shop</span>
              </a>
           </li>
        </ul>
     </div>
  </aside>