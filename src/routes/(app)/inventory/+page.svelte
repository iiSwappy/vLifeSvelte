<script lang="ts">
	import { writable, type Writable } from 'svelte/store';
	import type { PageData } from './$types';
    import { Button } from "components/ui/button";
    let id: Writable<string> = writable('');
    let name: Writable<string> = writable('');
    let weight: Writable<string> = writable('');
    let type: Writable<string> = writable('');
    let description: Writable<string> = writable('');
    let image: Writable<string> = writable('');
    let prop: Writable<string> = writable('');
    let event: Writable<string> = writable('');
    let usable: Writable<boolean> = writable(false);
    let misc: Writable<object> = writable({});
	let key: Writable<string> = writable('');
	let value: Writable<string | number | null> = writable(null);
	let valuetype: Writable<string> = writable('');
	const clear = () => {
		id.set('');
		name.set('');
		weight.set('');
		type.set('');
		description.set('');
		image.set('');
		prop.set('');
		event.set('');
		usable.set(false);
		misc.set({});
	};
	const addMisc = () => {
		misc.update((caca) => {
			if ($valuetype === 'number') {
				$value = Number($value);
			} else {
				$value = String($value);
			}
			valuetype.set('')
			return {
				...caca,
				[$key]: $value,
			};
		});
	};
	const submit = () => {
		fetch('https://178.33.106.202:3000/createItem', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				id: 1000,
				name: $name,
				weight: $weight,
				type: $type,
				description: $description,
				image: $image,
				prop: $prop,
				event: $event,
				usable: $usable,
				misc: $misc,
			}),
		})
	}
	const deleteItem = () => {
		fetch('https://178.33.106.202:3000/deleteItem', {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				id: $id,
			}),
		})
	}
</script>

<div class="ml-0 h-auto min-h-screen p-4 dark:bg-[#25252c] lg:ml-64">
	<div class="relative overflow-y-hidden shadow-md dark:bg-[#131313] sm:rounded-lg lg:rounded-b-xl">
		<div class="rounded-t-xl bg-white pb-6 dark:bg-[#131313]">
			<div class="justify-center text-center items-center">
                <h1 class="text-2xl font-bold mb-1 text-cyan-400 dark:text-cyan-400 pt-10">Inventory Sniti</h1>
            </div>
            <div class=" grid grid-cols-3 justify-center text-center items-center ">
                <div class="justify-center text-center items-center mx-auto">
                    <span>Identificator pentru item sa fie spawnat</span>
                    <input
					type="text"
					bind:value={$id}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border  border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Id"
				/>
                </div>
                <div class="mx-auto">
                    <span>Numele itemului care apare in inventar</span>
                    <input
					type="text"
					bind:value={$name}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Name"
				/>
                </div>
                <div class="mx-auto">
                    <span>Greutatea itemului scris in 0.0 de ex 5.4, 5.3 , 5.0</span>
                    <input
					type="text"
					bind:value={$weight}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Weight"
				/>
                </div>
            </div>
            <div class=" grid grid-cols-3 mt-10">
                <div class="mx-auto">
                    <span>Imaginea itemului care apare in inventar</span>
                    <input
					type="text"
					bind:value={$image}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Image"
				/>
                </div>
                <div class="mx-auto">
                    <span>Prop-ul itemului ex: prop_ld_rail_backpack</span>
                    <input
					type="text"
					bind:value={$prop}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Prop"
				/>
                </div>
                <div class="mx-auto">
                    <span>Misc-ul itemului "weapon": "WEAPON_PISTOL", "ammo": 100 </span>
					<div class="grid grid-cols-2 justify-center  text-center mx-auto">
						<input
						type="text"
						bind:value={$key}
						id="table-search"
						class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-40 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
						placeholder="Key"
					/><input
					type="text"
					bind:value={$value}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-40 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Value"
				/>
					</div>
					<div class="mx-auto grid grid-cols-1 mt-2">
						<div>
							<select
						bind:value={$valuetype}
						id="table-search"
						class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-96 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
						placeholder="Value type (string or number)"
					>
					<option value={'number'}>Number</option>
					<option value={'string'}>String</option>
				</select>
						</div>
					</div>
					<div class="mx-auto grid grid-cols-1 mt-2">
			<Button class="mx-auto justify-center text-center" on:click={() => addMisc()}>Add misc</Button>

					</div>

                </div>
            </div>
			<div class=" grid grid-cols-2 mt-10">
                <div class="mx-auto">
                    <span>Item sau key sau backpack</span>
                    <select
					bind:value={$type}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Type"
				>
				<option value={'item'}>Item</option>
				<option value={'key'}>Key</option>
				<option value={'backpack'}>Backpack</option>
			</select>
                </div>
                <div class="mx-auto">
                    <span>Descrierea itemului</span>
                    <input
					type="text"
					bind:value={$description}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Description"
				/>
                </div>
            </div>
            <div class="justify-center text-center items-center grid grid-cols-2 mt-10">
                <div class="mx-auto col-span-1 justify-center text-center">
                    <span>Event-ul itemului pune cv legat de item</span>
                    <input
					type="text"
					bind:value={$event}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Event"
				/>
                </div>
                <div class="col-span-1 mx-auto justify-center text-center">
                    <span>Usable-ul itemului daca e true se poate folosi daca e false nu se poate folosi</span>
                    <select
					bind:value={$usable}
					id="table-search"
					class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
					placeholder="Usable"
				>
				<option value={true}>true</option>
				<option value={false}>false</option>

			</select>
                </div>
            </div>
            <div class="justify-center text-center items-center grid grid-cols-3 mt-10">
                <div><Button on:click={() => clear()} variant="destructive">Clear</Button></div>
                <div><Button on:click={() => deleteItem()} variant="destructive">Delete</Button></div>
                <div><Button on:click={() => submit()}>Create</Button></div>
            </div>
		</div>
	</div>
</div>
