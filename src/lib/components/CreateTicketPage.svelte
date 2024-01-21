<script lang="ts">
	import { createTicket, useCookie, user } from 'stores';
	import { writable, type Writable } from 'svelte/store';
	const formTarget: Writable<App.TicketType> = writable({
		title: '',
		description: '',
		target: '',
		priority: 0
	});
	const SubmitTicket = () => {
		if (!$formTarget.description) return;
		let cookie = useCookie('authCookie');
		createTicket(
			cookie,
			$formTarget.title,
			$formTarget.description,
			$user.name,
			'',
			$formTarget.priority,
			$user.id,
			$user.bucket
		).then(() => {
			clearForm();
		});
	};
	const clearForm = () => {
		$formTarget.title = '';
		$formTarget.description = '';
		$formTarget.priority = 0;
		$formTarget.target = '';
	};
</script>

<div class="ml-0 pt-1 p-4 items-center">
	<div
		class="relative overflow-y-hidden shadow-md mt-3 items-center p-2 sm:rounded-lg lg:rounded-b-xl dark:bg-gray-900/90"
	>
		<div class=" grid grid-rows-2 items-center justify-center text-evenly">
			<div
				class=" grid xl:grid-cols-2 lg:grid-cols-1 lg:gap-10 gap-0 md:gap-20 text-center items-center"
			>
				<div class=" backgroundcolor pb-40 p-8 h-full rounded-lg max-w-2xl mt-10">
					<h1 class="text-2xl text-black dark:text-white font-bold mb-4">
						Encountered a Bug on Our FiveM Server?
					</h1>
					<p class="mb-4 text-black dark:text-white">
						If you come across any bugs, glitches, or problems while enjoying our FiveM server,
						please let us know so we can address them promptly. Here's a quick guide on how to
						create a ticket:
					</p>

					<ol class="list-decimal list-inside mb-4">
						<li class="mb-2 text-black text-left dark:text-white">
							<strong>Identify the Issue:</strong> Before anything else, make sure you can clearly describe
							the bug or problem you're facing.
						</li>
						<li class="mb-2 text-black text-left dark:text-white">
							<strong>Capture Evidence:</strong> Screenshots and videos can be invaluable. If possible,
							capture the issue in action. This will help our team better understand and resolve the
							issue.
						</li>
						<li class="mb-2 text-black text-left dark:text-white">
							<strong>Access the Ticket System:</strong> Head over to our designated platform (e.g.,
							Discord, Trello, our official website) where we handle bug reports.
						</li>
						<li class="mb-2 text-black text-left dark:text-white">
							<strong>Submit a Ticket:</strong> Create a new ticket, providing a brief title and detailing
							the problem in the description. Attach any evidence you've gathered.
						</li>
						<li class="mb-2 text-black text-left dark:text-white">
							<strong>Wait for a Response:</strong> Our team will review your ticket and get back to
							you as soon as possible. We appreciate your patience and cooperation.
						</li>
					</ol>

					<p class="italic text-black dark:text-white">
						Remember, by reporting issues, you're helping improve the server for everyone. Your
						feedback is invaluable to us. Thank you for being a proactive member of our community!
					</p>
				</div>
				<div
					class="  w-full mt-40 lg:mt-10 p-10 pb-10 md:pb-10 lg:pb-40 min-h-full rounded-lg backgroundcolor max-w-2xl"
				>
					<div class=" h-80">
						<div class="h-24">
							<label
								for="base-input"
								class="block mb-2 text-sm font-semibold text-left antialiased text-gray-900 dark:text-white"
								>Title</label
							>
							<input
								type="text"
								id="base-input"
								bind:value={$formTarget.title}
								class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-white dark:focus:border-white"
								placeholder="Title..."
							/>
						</div>
						<div class="h-24">
							<label
								for="base-input"
								class="block mb-2 text-sm font-semibold text-left antialiased text-gray-900 dark:text-white"
								>Target (optional)</label
							>
							<input
								type="text"
								id="base-input"
								bind:value={$formTarget.target}
								class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-white dark:focus:border-white"
								placeholder="Id, name..."
							/>
						</div>
						<div class="h-24">
							<label
								for="default"
								class="block mb-2 text-sm font-medium text-left text-gray-900 dark:text-white"
								>Priority</label
							>
							<select
								id="default"
								bind:value={$formTarget.priority}
								class="bg-gray-50 border border-gray-300 text-gray-900 mb-6 text-sm rounded-lg focus:ring-cyan-400 focus:border-cyan-400 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-cyan-400 dark:focus:border-cyan-400"
							>
								<option value="0" selected>Low</option>
								<option value="1">Medium</option>
								<option value="2">High</option>
								<option value="3">Critical</option>
							</select>
						</div>
						<div class="">
							<label
								for="message"
								class="block mb-2 text-sm font-semibold antialiased text-gray-900 text-left dark:text-white"
								>Describe your problem/bug</label
							>
							<textarea
								id="message"
								bind:value={$formTarget.description}
								required
								minlength="3"
								rows="4"
								style="min-height: 300px;resize: none;"
								class="block p-2.5 w-full antialiased text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-black focus:border-black dark:bg-gray-700 dark:focus:ring-white dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-white"
								placeholder="Description..."
							></textarea>
						</div>
						<div class="justify-end text-right py-6">
							<button
								on:click={SubmitTicket}
								disabled={$formTarget.description.length == 0 ||
								$formTarget.target.length == 0 ||
								$formTarget.title.length == 0
									? true
									: false}
								type="button"
								class="text-green-700 disabled:shadow-green-700/20 disabled:dark:bg-black/10 disabled:bg-white/10 disabled:border-green-700/30 transition-all duration-300 shadow-xl disabled:cursor-not-allowed shadow-green-700 hover:text-white group border border-green-700 hover:bg-green-700 font-medium rounded-lg text-sm px-3 py-2.5 text-center mr-2 mb-2 bg-white/20 dark:bg-black/20 disabled:dark:text-green-700 dark:border-green-400 dark:text-green-700 dark:hover:text-white dark:hover:bg-green-700"
							>
								<i class="fa-duotone fa-xl fa-circle-check mr-2 group-hover:animate-pulse"></i>
								<span>Submit</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
<style lang="less">
    .backgroundcolor {
      background: rgba(0, 0, 0, 0.55);
    border-radius: 16px;
    box-shadow: 10px 20px 20px rgba(0, 255, 255, 0.164);
    backdrop-filter: blur(0.5px);
    -webkit-backdrop-filter: blur(0.5px);
    border: 1px solid rgba(0, 0, 0, 0.22);
    
    }
    .screw4 {
    
    position: absolute;
    top: 10px;
    left: 49%;
    width: 30px;
    height: 30px;
    border-radius: 50px;
    background: #adadad; /* Old browsers */
    background: -moz-linear-gradient(-45deg, #adadad 0%, #e1e1e1 51%, #dddddd 68%, #f6f6f6 100%); /* FF3.6+ */
    background: -webkit-gradient(linear, left top, right bottom, color-stop(0%,#adadad), color-stop(51%,#e1e1e1), color-stop(68%,#dddddd), color-stop(100%,#f6f6f6)); /* Chrome,Safari4+ */
    background: -webkit-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Chrome10+,Safari5.1+ */
    background: -o-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Opera 11.10+ */
    background: -ms-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* IE10+ */
    background: linear-gradient(135deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* W3C */
    // filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#adadad', endColorstr='#f6f6f6',GradientType=1 ); /* IE6-9 fallback on horizontal gradient */
    -moz-box-shadow: 0px 2px 4px #000;
    -webkit-box-shadow: 0px 2px 4px #000;
    box-shadow: 0px 2px 4px #000, -1px -1px 5px rgba(0,0,0,0.2);
    border: 1px solid rgba(255,255,255,0.1);
    
    }
    .indent4 {
    
    height: 7px;
    width: 33px;
    margin-top: 10px;
    background-image: url('img/nail-head.jpg');
    -moz-box-shadow: inset 0px 1px 8px #222;
    -webkit-box-shadow: inset 0px 1px 8px #222;
    box-shadow: inset 0px 1px 8px #222;
    transform:rotate(150deg);
    -ms-transform:rotate(150deg); 
    -webkit-transform:rotate(150deg);
    border-radius: 2px;
    margin-left:-2px;
    border-bottom:1px solid rgba(255,255,255,0.3);
    
    }
    .screw3 {
    
    position: absolute;
    top: 10px;
    left: 49%;
    width: 30px;
    height: 30px;
    border-radius: 50px;
    background: #adadad; /* Old browsers */
    background: -moz-linear-gradient(-45deg, #adadad 0%, #e1e1e1 51%, #dddddd 68%, #f6f6f6 100%); /* FF3.6+ */
    background: -webkit-gradient(linear, left top, right bottom, color-stop(0%,#adadad), color-stop(51%,#e1e1e1), color-stop(68%,#dddddd), color-stop(100%,#f6f6f6)); /* Chrome,Safari4+ */
    background: -webkit-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Chrome10+,Safari5.1+ */
    background: -o-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Opera 11.10+ */
    background: -ms-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* IE10+ */
    background: linear-gradient(135deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* W3C */
    // filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#adadad', endColorstr='#f6f6f6',GradientType=1 ); /* IE6-9 fallback on horizontal gradient */
    -moz-box-shadow: 0px 2px 4px #000;
    -webkit-box-shadow: 0px 2px 4px #000;
    box-shadow: 0px 2px 4px #000, -1px -1px 5px rgba(0,0,0,0.2);
    border: 1px solid rgba(255,255,255,0.1);
    
    }
    .indent3 {
    
    height: 7px;
    width: 33px;
    margin-top: 10px;
    background-image: url('img/nail-head.jpg');
    -moz-box-shadow: inset 0px 1px 8px #222;
    -webkit-box-shadow: inset 0px 1px 8px #222;
    box-shadow: inset 0px 1px 8px #222;
    transform:rotate(150deg);
    -ms-transform:rotate(150deg); 
    -webkit-transform:rotate(150deg);
    border-radius: 2px;
    margin-left:-2px;
    border-bottom:1px solid rgba(255,255,255,0.3);
    
    }
    .screw2 {
    
    position: absolute;
    top: 10px;
    left: 95%;
    width: 30px;
    height: 30px;
    border-radius: 50px;
    background: #adadad; /* Old browsers */
    background: -moz-linear-gradient(-45deg, #adadad 0%, #e1e1e1 51%, #dddddd 68%, #f6f6f6 100%); /* FF3.6+ */
    background: -webkit-gradient(linear, left top, right bottom, color-stop(0%,#adadad), color-stop(51%,#e1e1e1), color-stop(68%,#dddddd), color-stop(100%,#f6f6f6)); /* Chrome,Safari4+ */
    background: -webkit-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Chrome10+,Safari5.1+ */
    background: -o-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Opera 11.10+ */
    background: -ms-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* IE10+ */
    background: linear-gradient(135deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* W3C */
    // filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#adadad', endColorstr='#f6f6f6',GradientType=1 ); /* IE6-9 fallback on horizontal gradient */
    -moz-box-shadow: 0px 2px 4px #000;
    -webkit-box-shadow: 0px 2px 4px #000;
    box-shadow: 0px 2px 4px #000, -1px -1px 5px rgba(0,0,0,0.2);
    border: 1px solid rgba(255,255,255,0.1);
    
    }
    .indent2 {
    
    height: 7px;
    width: 33px;
    margin-top: 10px;
    background-image: url('img/nail-head.jpg');
    -moz-box-shadow: inset 0px 1px 8px #222;
    -webkit-box-shadow: inset 0px 1px 8px #222;
    box-shadow: inset 0px 1px 8px #222;
    transform:rotate(150deg);
    -ms-transform:rotate(150deg); 
    -webkit-transform:rotate(150deg);
    border-radius: 2px;
    margin-left:-2px;
    border-bottom:1px solid rgba(255,255,255,0.3);
    
    }
    .screw {
    
    position: absolute;
    top: 10px;
    left: 2%;
    width: 30px;
    height: 30px;
    border-radius: 50px;
    background: #adadad; /* Old browsers */
    background: -moz-linear-gradient(-45deg, #adadad 0%, #e1e1e1 51%, #dddddd 68%, #f6f6f6 100%); /* FF3.6+ */
    background: -webkit-gradient(linear, left top, right bottom, color-stop(0%,#adadad), color-stop(51%,#e1e1e1), color-stop(68%,#dddddd), color-stop(100%,#f6f6f6)); /* Chrome,Safari4+ */
    background: -webkit-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Chrome10+,Safari5.1+ */
    background: -o-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* Opera 11.10+ */
    background: -ms-linear-gradient(-45deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* IE10+ */
    background: linear-gradient(135deg, #adadad 0%,#e1e1e1 51%,#dddddd 68%,#f6f6f6 100%); /* W3C */
    // filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#adadad', endColorstr='#f6f6f6',GradientType=1 ); /* IE6-9 fallback on horizontal gradient */
    -moz-box-shadow: 0px 2px 4px #000;
    -webkit-box-shadow: 0px 2px 4px #000;
    box-shadow: 0px 2px 4px #000, -1px -1px 5px rgba(0,0,0,0.2);
    border: 1px solid rgba(255,255,255,0.1);
    
    }
    .indent {
    
    height: 7px;
    width: 33px;
    margin-top: 10px;
    background-image: url('img/nail-head.jpg');
    -moz-box-shadow: inset 0px 1px 8px #222;
    -webkit-box-shadow: inset 0px 1px 8px #222;
    box-shadow: inset 0px 1px 8px #222;
    transform:rotate(150deg);
    -ms-transform:rotate(150deg); 
    -webkit-transform:rotate(150deg);
    border-radius: 2px;
    margin-left:-2px;
    border-bottom:1px solid rgba(255,255,255,0.3);
    
    }</style>
    