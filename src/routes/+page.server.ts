import { error, fail, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/db';

export const load: PageServerLoad = async () => {
	try {
		const messages = await prisma.message.findMany({
			orderBy: {
				createdAt: 'desc'
			}
		});
		return { messages };
	} catch (e) {
		error(500, { message: (e as Error).message });
	}
};

export const actions: Actions = {
	default: async ({ request }) => {
		try {
			const formData = await request.formData();
			const message = formData.get('message') as string;
			const name = formData.get('name') as string;

			await prisma.message.create({
				data: {
					name: name ? name : 'Hamba Allah',
					message: message
				}
			});

			return { message: 'Pesan berhasil terkirim' };
		} catch {
			return fail(500, { message: 'Gagal mengirim pesan. Silahkan coba lagi nanti' });
		}
	}
};
