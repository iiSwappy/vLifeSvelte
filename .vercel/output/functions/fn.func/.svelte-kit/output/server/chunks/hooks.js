async function handle({ event, resolve }) {
  const { request } = event;
  const cookies = request.headers.cookie ? request.headers.cookie : {};
  const authCookie = cookies.authCookie;
  if (event.path === "/" && !authCookie) {
    return {
      status: 302,
      headers: {
        "Location": "/login"
      }
    };
  }
  if ((event.request.url.pathname === "/login" || event.request.url.pathname === "/register") && authCookie) {
    return {
      status: 302,
      headers: {
        "Location": "/"
      }
    };
  }
  const response = await resolve(event);
  return response;
}
export {
  handle
};
