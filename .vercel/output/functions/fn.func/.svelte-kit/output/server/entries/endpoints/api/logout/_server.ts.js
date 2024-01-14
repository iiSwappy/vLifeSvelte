async function POST({ request, cookies }) {
  cookies.delete("authToken", { path: "/login" });
  const headers = new Headers({
    "set-cookie": "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
  });
  return new Response(JSON.stringify({ message: "Logged out" }), { status: 200, headers });
}
export {
  POST
};
