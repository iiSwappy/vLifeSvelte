import { w as writable } from "./index2.js";
import axios from "axios";
import "./client.js";
import "jwt-decode";
import "moment";
import { g as get_store_value } from "./utils.js";
const useApi = (cookie) => {
  const baseURL = `http://178.33.106.202:8080`;
  const api = axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${cookie}`
    }
  });
  return { api };
};
function createUserStore() {
  const users2 = writable([{ name: "Cacat" }]);
  const setUsers2 = (newUser) => {
    users2.update((currentUsers) => {
      return [...currentUsers, newUser];
    });
  };
  return {
    subscribe: users2.subscribe,
    setUsers: setUsers2
  };
}
createUserStore();
const news = writable("Cacat pula");
const notifications = writable([]);
const onlinelast7days = writable(0);
const uptime = writable(0);
const languages = writable([
  { name: "English", code: "en", flag: "../../gb.svg" },
  { name: "Romanian", code: "ro", flag: "../../ro.svg" },
  { name: "German", code: "de", flag: "../../de.svg" },
  { name: "French", code: "fr", flag: "../../fr.svg" },
  { name: "Spanish", code: "es", flag: "../../es.svg" },
  { name: "Italian", code: "it", flag: "../../it.svg" },
  { name: "Poland", code: "pl", flag: "../../pl.svg" }
]);
const selectedLanguage = writable({ name: "English", code: "en", flag: "../../gb.svg" });
const usersOnline = writable([]);
const uptimeFormat = writable("");
const users = writable([]);
const averagePlaytime = writable(0);
const darkmode = writable(false);
const staffMembers = writable([]);
const authenticated = writable(false);
const user = writable();
const timeline = writable([
  {
    title: "All Hands Meeting",
    subtitle: "Hangouts",
    content: "Test."
  }
]);
const setCachedData = (data) => {
  uptimeFormat.set(data.uptime);
  usersOnline.set(data.usersOnline);
  uptime.set(data.uptimePercentage);
  const avgTime = get_store_value(users).reduce((a, b) => a + b.totalTime, 0) / get_store_value(users).length / 3600;
  averagePlaytime.set(avgTime);
};
const setUsers = (newUsers) => {
  users.set(newUsers);
  if (get_store_value(users)) {
    const staff = get_store_value(users).filter((user2) => user2.rank === "visualist" || user2.rank === "admin");
    staffMembers.set(staff);
  }
};
const setIsLoggedIn = (isLoggedIn) => {
  authenticated.set(isLoggedIn);
};
const setUser = (newUser) => {
  user.set(newUser);
};
export {
  setUser as a,
  setUsers as b,
  setCachedData as c,
  darkmode as d,
  setIsLoggedIn as e,
  useApi as f,
  news as g,
  uptime as h,
  averagePlaytime as i,
  usersOnline as j,
  users as k,
  languages as l,
  notifications as n,
  onlinelast7days as o,
  selectedLanguage as s,
  timeline as t,
  user as u
};
