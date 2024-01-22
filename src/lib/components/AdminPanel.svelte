<script lang="ts"></script>

<div class="ml-0 h-auto min-h-screen p-4 pt-1 dark:bg-[#2c2c2c] lg:ml-64">
	<div
		class="relative mt-3 overflow-y-hidden p-2 shadow-md dark:bg-[#131313] sm:rounded-lg lg:rounded-b-xl"
	>
		<div class="inline-flex rounded-lg shadow-sm" role="group">
			<a
				href="/adminpanel/users"
				type="button"
				class="inline-flex items-center duration-300 rounded-l-lg border border-gray-900 bg-transparent px-4 py-2 text-sm font-medium text-gray-900 hover:border-cyan-400 hover:bg-gray-900 hover:text-white dark:border-white dark:text-white dark:hover:border-cyan-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:bg-gray-700"
			>
				<i class="fa-duotone fa-users mr-2"></i>
				Users
			</a>
			<a
				href="/adminpanel/announcements"
				type="button"
				class="inline-flex duration-300 items-center rounded-r-lg border border-gray-900 bg-transparent px-4 py-2 text-sm font-medium text-gray-900 hover:border-cyan-400 hover:bg-gray-900 hover:text-white dark:border-white dark:text-white dark:hover:border-cyan-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:bg-gray-700"
			>
				<i class="fa-duotone fa-megaphone mr-2"></i>
				Announcements
			</a>
		</div>

		<div>
			<slot />
		</div>
	</div>
</div>

<style scoped>
</style>
