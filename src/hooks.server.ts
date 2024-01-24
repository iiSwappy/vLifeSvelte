import type { Handle } from "@sveltejs/kit";

export const handle = (async ({event,resolve}) => {
    const cookie = event.request.headers.get('cookie');
    const authCookie = cookie && cookie.split(';').find((c) => c.trim().startsWith('authToken='));
    if (!authCookie && (event.url.pathname !== '/login' && event.url.pathname !== '/register')) {
        return {
            status: 302,
            headers: {
                location: '/login'  
            }
        }
    }
    const response = await resolve(event);
    return response;
}) satisfies Handle;