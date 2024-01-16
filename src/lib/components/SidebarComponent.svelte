<script lang="ts">
	import { user } from 'stores';

	let stateopen: boolean = false;
	const toggleDropdown = (): void => {
		stateopen = !stateopen;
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
</script>

<aside
	id="logo-sidebar"
	class="fixed left-0 top-0 z-40 h-screen w-64 -translate-x-full bg-white pt-20 transition-transform dark:bg-[#131313] lg:translate-x-0"
	aria-label="Sidebar"
>
	<div class="h-full overflow-y-auto bg-white px-3 pb-4 dark:bg-[#131313]">
		<ul class="space-y-2 font-medium">
			<li>
				<a
					href="/"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-chart-pie-simple"></i>
					<span class="ml-3">Dashboard</span>
				</a>
			</li>
			{#if isAdmin()}
				<li>
					<a
						href="/adminpanel/"
						class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
					>
						<i class="fa-duotone fa-user-tie"></i>
						<span class="ml-3 flex-1 whitespace-nowrap">Admin Panel</span>
					</a>
				</li>
			{/if}
			<li>
				<a
					href="/inventory"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-user"></i>
					<span class="ml-3">Inventory Sniti</span>
				</a>
			</li>
			<li>
				<a
					href="/announcement"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-megaphone"></i>
					<span class="ml-3">Announcements</span>
				</a>
			</li>
			<li>
				<a
					href="/staff"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-shield-halved"></i>
					<span class="ml-3 flex-1 whitespace-nowrap">Staff List</span>
				</a>
			</li>
			<li>
				<a
					href="/users"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-user-group"></i>
					<span class="ml-3 flex-1 whitespace-nowrap">Users</span>
				</a>
			</li>
			<li>
				<button
					type="button"
					on:click={() => toggleDropdown()}
					class="group flex w-full items-center rounded-lg p-2 text-base text-gray-900 transition duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
					aria-controls="dropdown-example"
					data-collapse-toggle="dropdown-example"
				>
					<i class="fa-duotone fa-ticket"></i>
					<span class="ml-3 flex-1 whitespace-nowrap text-left">Tickets</span>
					{#if stateopen}
						<i class="fa-duotone fa-chevron-down"></i>
					{:else}
						<i class="fa-duotone fa-chevron-up"></i>
					{/if}
				</button>
				<ul id="dropdown-example" class={!stateopen ? 'hidden' : '' + "space-y-2 py-2"}>
					<li>
						<a
							href="/tickets/private"
							class="group flex w-full items-center rounded-lg p-2 pl-6 text-gray-900 transition duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
						>
							<i class="fa-duotone fa-ticket mr-4"></i>
							<span class="">My tickets</span>
						</a>
					</li>
						<li>
							<a
								href="/tickets/open"
								class="group flex w-full items-center rounded-lg p-2 pl-6 text-gray-900 transition duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
							>
								<i class="fa-duotone fa-lock-open mr-4"></i>
								<span class="">Open tickets</span>
							</a>
						</li>
					{#if isAdmin()}
						<li>
							<a
								href="/tickets/closed"
								class="group flex w-full items-center rounded-lg p-2 pl-6 text-gray-900 transition duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
							>
								<i class="fa-duotone fa-lock mr-4"></i>
								<span class="">Closed tickets</span>
							</a>
						</li>
					{/if}
					{#if isAdmin()}
						<li>
							<a
								href="/tickets/pending"
								class="group flex w-full items-center rounded-lg p-2 pl-6 text-gray-900 transition duration-300 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
							>
								<i class="fa-duotone fa-hourglass-half mr-4"></i>
								<span class="">Pending tickets</span>
							</a>
						</li>
					{/if}
				</ul>
			</li>
			<li>
				<a
					href="https://shop.vlife.gg"
					class="group flex items-center rounded-lg p-2 text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
				>
					<i class="fa-duotone fa-shop"></i>
					<span class="ml-3 flex-1 whitespace-nowrap">Shop</span>
				</a>
			</li>
		</ul>
	</div>
</aside>
