<div class="ml-0 lg:ml-64 pt-1 p-4 dark:bg-[#25252c] h-auto min-h-screen">

    <div class="relative overflow-y-hidden shadow-md mt-3 p-2 sm:rounded-lg lg:rounded-b-xl dark:bg-[#131313]">
    
        
    <div class="inline-flex rounded-lg shadow-sm" role="group">
      <a href="/adminpanel/users" type="button" class="inline-flex items-center hover:border-cyan-400 dark:hover:border-cyan-400 px-4 py-2 text-sm font-medium text-gray-900 bg-transparent border border-gray-900 rounded-l-lg hover:bg-gray-900 hover:text-white  dark:border-white dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700">
        <i class="fa-duotone fa-users mr-2"></i>
        Users
      </a>
      <a href="/adminpanel/announcements" type="button" class="rounded-r-lg inline-flex items-center hover:border-cyan-400 dark:hover:border-cyan-400 px-4 py-2 text-sm font-medium text-gray-900 bg-transparent border border-gray-900 hover:bg-gray-900 hover:text-white  dark:border-white dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700">
        <i class="fa-duotone fa-megaphone mr-2"></i>
        Announcements
      </a>
    </div>
    
        <div>
            <slot></slot>
        </div>
    </div>
    </div>
    <script lang="ts"></script>
    <style scoped>
        .waves-effect {
            position: relative;
            cursor:pointer;
            display:inline-block;
            overflow:hidden;
            user-select:none;
            -webkit-tap-highlight-color: transparent;
            vertical-align: middle;
            z-index: 1;
            transition: .3s ease-out;
        }
    </style>