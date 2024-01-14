import { r as redirect } from "../../../chunks/index.js";
import dotenv from "dotenv";
const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const username = data.get("username");
    const password = data.get("password");
    const email = data.get("email");
    const code = data.get("code");
    dotenv.config();
    await fetch(`http://178.33.106.202:8080/register`, { method: "POST", body: JSON.stringify({ username, password, email, code }), headers: {
      "Content-Type": "application/json"
    } }).then((response) => {
      return response.text();
    }).then((token) => {
      cookies.set("authToken", token, { path: "/", maxAge: 604800, secure: true, sameSite: "none" });
      redirect(303, "/");
    });
  }
};
export {
  actions
};
