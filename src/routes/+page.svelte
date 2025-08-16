<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { fly } from 'svelte/transition';

	let { data } = $props();
	let { messages } = $derived(data);

	let isLoading = $state(false);
	let name = $state('');
	let message = $state('');
	let alertResponse = $state({
		show: false,
		message: '',
		type: 'success'
	});

	const handleSubmit: SubmitFunction = () => {
		return async ({ result, update }) => {
			isLoading = true;
			switch (result.type) {
				case 'success':
					((alertResponse.show = true), (alertResponse.message = result.data?.message));
					break;

				case 'failure':
					((alertResponse.show = true), (alertResponse.message = result.data?.message));
					alertResponse.type = 'error';
					break;

				default:
					break;
			}

			isLoading = false;
			await update();
		};
	};
</script>

<main class="min-h-screen bg-gray-50">
	<div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
		<!-- Header -->
		<header class="mb-12">
			<div
				class="flex items-center space-x-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
			>
				<img
					src="https://rstr.in/fbsrh5fpkf772k/personalweb/vyWO4Rfn_o9"
					alt="Profile"
					class="h-16 w-16 rounded-full object-cover ring-2 ring-gray-100"
				/>
				<div>
					<h1 class="text-2xl font-bold text-gray-900">Muhammad Surya J</h1>
					<p class="font-medium text-gray-600">Frontend Dev</p>
				</div>
			</div>
		</header>

		<!-- Alert Modal -->
		{#if alertResponse.show}
			<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
				<!-- Backdrop -->
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					class="fixed inset-0 bg-black/50 opacity-50 transition-opacity"
					onclick={() => (alertResponse.show = false)}
				></div>

				<!-- Modal Content -->
				<div
					transition:fly={{ y: 300, duration: 600 }}
					class="relative z-10 w-full max-w-md rounded-lg bg-white shadow-xl"
				>
					<!-- Modal Header -->
					<div class="flex items-center justify-between border-b border-gray-200 p-4">
						<div class="flex items-center">
							<div class="mr-3 flex-shrink-0">
								{#if alertResponse.type === 'success'}
									<div class="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
										<svg class="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
											<path
												fill-rule="evenodd"
												d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
												clip-rule="evenodd"
											/>
										</svg>
									</div>
								{:else}
									<div class="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
										<svg class="h-5 w-5 text-red-600" viewBox="0 0 20 20" fill="currentColor">
											<path
												fill-rule="evenodd"
												d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
												clip-rule="evenodd"
											/>
										</svg>
									</div>
								{/if}
							</div>
							<h3 class="text-lg font-semibold text-gray-900">
								{alertResponse.type === 'success' ? 'Berhasil' : 'Error'}
							</h3>
						</div>
						<button
							type="button"
							class="text-gray-400 transition-colors hover:text-gray-600"
							onclick={() => (alertResponse.show = false)}
						>
							<span class="sr-only">Tutup</span>
							<svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
								<path
									fill-rule="evenodd"
									d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
									clip-rule="evenodd"
								/>
							</svg>
						</button>
					</div>

					<!-- Modal Body -->
					<div class="p-4">
						<p class="text-sm leading-relaxed text-gray-700">
							{alertResponse.message}
						</p>
					</div>

					<!-- Modal Footer -->
					<div class="flex justify-end rounded-b-lg border-t border-gray-200 bg-gray-50 p-4">
						<button
							type="button"
							class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
							onclick={() => (alertResponse.show = false)}
						>
							OK
						</button>
					</div>
				</div>
			</div>
		{/if}

		<!-- Form Message -->
		<section class="mb-12">
			<div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
				<h2 class="mb-6 text-xl font-semibold text-gray-900">Kirim Pesan Anonymous</h2>
				<form action="" method="post" class="space-y-6" use:enhance={handleSubmit}>
					<div>
						<label for="name" class="mb-2 block text-sm font-medium text-gray-700"> Nama Mu </label>
						<input
							name="name"
							id="name"
							class="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
							bind:value={name}
							placeholder="Masukkan nama mu (opsional)"
						/>
					</div>
					<div>
						<label for="message" class="mb-2 block text-sm font-medium text-gray-700">
							Pesan Mu
						</label>
						<textarea
							name="message"
							id="message"
							rows="4"
							class="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
							placeholder="Tulis pesan anonymous kamu di sini..."
							bind:value={message}
							required
						></textarea>
					</div>
					<div>
						<button
							type="submit"
							class="w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto {isLoading
								? 'disabled:cursor-not-allowed'
								: 'cursor-pointer'}"
							disabled={isLoading}
						>
							{#if isLoading}
								Loading
							{:else}
								Kirim Pesan
							{/if}
						</button>
					</div>
				</form>
			</div>
		</section>

		<!-- Show Messages -->
		<section>
			<div class="space-y-4">
				<h2 class="mb-6 text-xl font-semibold text-gray-900">Pesan Masuk</h2>
				{#each messages as item}
					<div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
						<h3 class="mb-2 font-semibold text-gray-900">{item.name}</h3>
						<p class="leading-relaxed text-gray-700">{item.message}</p>
					</div>
				{:else}
					<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
						<div class="text-gray-400 mb-2">
							<svg class="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
								></path>
							</svg>
						</div>
						<p class="text-gray-500 font-medium">Belum ada pesan yang dikirimkan</p>
						<p class="text-gray-400 text-sm mt-1">Pesan anonymous akan muncul di sini</p>
					</div>
				{/each}
			</div>
		</section>
	</div>
</main>
