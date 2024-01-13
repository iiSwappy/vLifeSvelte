export async function handle({event,resolve }) {
    // Check if the headers object exists on the request object
    const { request } = event;
    const cookies = request.headers.cookie ? request.headers.cookie : {};
    const authCookie = cookies.authCookie;

    // If accessing the root and the authCookie is not present, redirect to login.
    if (event.path === '/' && !authCookie) {
        return {
            status: 302,
            headers: {
                'Location': '/login'
            }
        };
    }

    // If trying to access login/register while already having an authCookie, redirect to home.
    if ((event.request.url.pathname === '/login' || event.request.url.pathname === '/register') && authCookie) {
        return {
            status: 302,
            headers: {
                'Location': '/'
            }
        };
    }

    // Continue with the normal resolution of the request if none of the above conditions are met
    const response = await resolve(event);
    return response;
}
