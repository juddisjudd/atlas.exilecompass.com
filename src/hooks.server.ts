import { redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = () => redirect(302, 'https://pobredux.com/');
