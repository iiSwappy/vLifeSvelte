import { jwtDecode } from "jwt-decode";
import { f as useApi } from "../../../chunks/stores2.js";
import { r as redirect } from "../../../chunks/index.js";
const load = async ({ cookies }) => {
  const authCookie = cookies.get("authToken");
  let userData = null;
  let cacheData = null;
  let usersData = null;
  let loggedIn = false;
  try {
    if (!authCookie) {
      console.log("No auth cookie, redirecting...");
      throw redirect(302, "/login");
      return;
    }
    const data = jwtDecode(authCookie);
    const user = await useApi(authCookie).api({
      method: "get",
      url: `/GetUserById/${data.userid}`
    });
    const dataCached = await useApi(authCookie).api({
      method: "get",
      url: "/GetCacheData"
    });
    const users = await useApi(authCookie).api({
      method: "get",
      url: "/GetAllUsers"
    });
    if (user.data) {
      try {
        user.data.badges = JSON.parse(user.data.badges);
        for (let i = 0; i < user.data.badges.length; i++) {
          const element = user.data.badges[i];
          if (element.totalTime / 3600 < 30) {
            user.data.badges.push({ name: "New", img: "https://i.imgur.com/nr4A6Mb.png" });
          }
        }
      } catch (error) {
      }
      const details = {
        email: data.email,
        role: data.role,
        settings: data.settings,
        lastlogin: user.data.lastlogin,
        badges: user.data.badges,
        stats: data.stats,
        ...user.data
      };
      userData = details;
      loggedIn = true;
    }
    if (users.data) {
      const array = [];
      for (let i = 0; i < users.data.length; i++) {
        const element = users.data[i];
        element.badges = JSON.parse(element.badges);
        if (element.totalTime / 3600 < 30) {
          element.badges.push({ name: "New", img: "https://i.imgur.com/nr4A6Mb.png" });
        }
        if (element) {
          array.push(element);
        }
      }
      usersData = array;
    }
    if (dataCached.data) {
      cacheData = dataCached.data;
    }
    if (!userData || !cacheData || !usersData || !loggedIn) {
      console.log("Condition for redirect met, redirecting...");
      throw redirect(302, "/login");
    } else {
      console.log("Data available, rendering page...");
      return { userData, cacheData, usersData, loggedIn };
    }
  } catch (error) {
    console.error("Error in load function:", error);
    throw redirect(302, "/login");
  }
};
export {
  load
};
