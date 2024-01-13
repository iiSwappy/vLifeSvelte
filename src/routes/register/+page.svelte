<script lang="ts">
	import { goto } from "$app/navigation";
	import { writable, type Writable } from "svelte/store";
	import { bankHistory, getBankHistory, getChartData, setCachedData, setCookie, setIsLoggedIn, setUser, setUsers, useApi } from "../../lib/stores";
	import { jwtDecode } from "jwt-decode";
  import "../../app.css";
	import { enhance } from "$app/forms";
    const userForm: Writable<App.RegisterForm> = writable({
        username: "",
        password: "",
        email: "",
        code: ""
    });
    const routeToPath = () => {
        goto("/login");
    };
    const registerUser = async () => {
        await fetch(`${import.meta.env.VITE_BASE_URL}/register`, {method: 'post', body: JSON.stringify({username: $userForm.username, password: $userForm.password,email: $userForm.email,code:$userForm.code})}).then(async(token: any) => {
            if (token) {
                await setCookie('authCookie',token,7)
                try {
                    const data = jwtDecode(token) as App.CookieType;
                    useApi(token).api({
                        method: 'get',
                        url: `/GetUserById/${data.userid}`
                    }).then((user: any) => {
                        if (user.data) {
                            try {
                                user.data.badges = JSON.parse(user.data.badges)
                                for (let i = 0; i < user.data.badges.length; i++) {
                                    const element = user.data.badges[i];
                                    if ((element.totalTime/3600)<30) {
                                        user.data.badges.push({name: 'New',img: 'https://i.imgur.com/nr4A6Mb.png'});
                                    }
                                    
                                }
                            } catch (error) {
                                console.log(error,'test')
                            }
                            const details: App.UserType = {
                                email: data.email,
                                role: data.role,
                                settings: data.settings,
                                lastlogin: user.data.lastlogin,
                                badges: user.data.badges,
                                stats:data.stats,
                                ...user.data
                            }
                            setUser(details)
                            setIsLoggedIn(true)
                            goto("/")
                        }
                    }).then(() => {
                        useApi(token).api({
                            method: 'get',
                            url: '/GetAllUsers',
                        }).then((users:any) => {
                            if (users.data) {
                                const array = [];
                                try {
                                    for (let i = 0; i < users.data.length; i++) {
                                        const element = users.data[i];
                                        element.badges = JSON.parse(element.badges)
                                        if (element.totalTime / 3600 < 30) {
                                            element.badges.push({name: 'New',img: 'https://i.imgur.com/nr4A6Mb.png'});
                                        }
                                        array.push(element)
                                    }
                                } catch (error) {
                                    console.log(error,'test')
                                }
                                setUsers(array)
                            }
                        })
                    }).then(() => {
                        useApi(token).api({
                            method: 'get',
                            url: '/GetCacheData'
                        }).then((cacheData: any) => {
                            if (cacheData.data) {
                                setCachedData(cacheData.data);
                            }
                        })
                    }).then(() => {
                        bankHistory.set([]);
                        getBankHistory(token)
                        getChartData()
                    })
                } catch (error) {
                    console.log(error,'test')
                }
            }
        })
    }
    const errorBag: Writable<App.ErrorBagType> = writable({
        username: '',
        password: '',
        message: ''
    })
</script>
<div class="p-0 m-0 border-0 h-full overflow-hidden w-full" style="background-color: rgb(23 23 23/1);">
    <div class="flex items-center justify-center w-[100vw] h-[100vh] relative bg-black">
      <div class="centeredcontent">
        <img src="../../src/assets/images/favicon.png" loading="lazy" decoding="async" class="cursor-pointer h-10"
          style="color:transparent" alt="">
      </div>
      <div class="flex flex-col items-center justify-center">
        <div class="flex absolute min-w-[50rem] min-h-[50rem]">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000"
              width="1000" height="1000" preserveAspectRatio="xMidYMid meet"
              style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;">
              <defs>
                <clipPath id="__lottie_element_150">
                  <rect width="1000" height="1000" x="0" y="0"></rect>
                </clipPath>
              </defs>
              <g clip-path="url(#__lottie_element_150)">
                <g transform="matrix(1.096709966659546,0,0,0.8949699997901917,572,502)" opacity="1"
                  style="display: block;">
                  <g opacity="1" transform="matrix(1,0,0,1,0,0)">
                    <path id="myPath" stroke-linecap="butt" stroke-linejoin="miter" fill-opacity="0" stroke-miterlimit="4"
                      stroke="#15DBE1" stroke-opacity="1" stroke-width="0.5"
                      d=" M-98.33979034423828,-330.11175537109375 C-280.33978271484375,-308.11175537109375 -283.05755615234375,-283.89886474609375 -328.321533203125,-232.86886596679688 C-395.65252685546875,-156.9608612060547 -380,-110 -414,38 C-448,186 -322,212 -156,338 C10,464 275.54693603515625,239.36756896972656 279.5279541015625,167.9794921875 C287.90423583984375,92.73433685302734 341.6419677734375,-48.114013671875 283.6419677734375,-202.114013671875 C225.64195251464844,-356.114013671875 83.66020965576172,-352.11175537109375 -98.33979034423828,-330.11175537109375z">
                    </path>
                  </g>
                </g>
              </g>
            </svg>

          </div>
        </div>
        <div class="text-center z-50 bg-[#0a0a0a] pt-10 pb-10 rounded-2xl relative"
          style="padding-inline: 2rem !important;margin-inline: 1.5rem !important;box-shadow: #15DBE1 0px -30px 100px -30px !important">

          <form use:enhance method="post">
            <h1 class="welcome text-white dark:text-white mb-6">Welcome , player!</h1>
            <div class="mb-6 px-20 ">
                <label for="email"
                class="block mb-2 text-sm justify-start text-left font-medium text-white dark:text-white">Your
                Email</label>
              <input type="text" name="email" id="email" bind:value={$userForm.email}
                class="rounded-md outline-transparent outline placeholder:text-[#9e9e9e] dark:placeholder:text-[#9e9e9e] outline-2 outline-none focus:outline-[#34d3c6] focus:ring-0 focus:outline-none block w-full  outline-offset-2 p-2.5 appearance-none duration-200 border-none text-[#d4d4d4]"
                style="line-height: 1.5rem;font-size: 1.25rem;background-color: rgba(255, 255, 255, 0.06);transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;"
                placeholder="name@example.com" required />
                </div>
                <div class="mb-6 px-20 ">
              <label for="username"
                class="block mb-2 text-sm justify-start text-left font-medium text-white dark:text-white">Your
                username</label>
              <input type="text" name="username" id="username" bind:value={$userForm.username}
                class="rounded-md outline-transparent outline placeholder:text-[#9e9e9e] dark:placeholder:text-[#9e9e9e] outline-2 outline-none focus:outline-[#34d3c6] focus:ring-0 focus:outline-none block w-full  outline-offset-2 p-2.5 appearance-none duration-200 border-none text-[#d4d4d4]"
                style="line-height: 1.5rem;font-size: 1.25rem;background-color: rgba(255, 255, 255, 0.06);transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;"
                placeholder="john doe" required />
            </div>
            <div class="mb-6 px-20">
              <label for="password"
                class="block mb-2 text-sm justify-start text-left font-medium text-white dark:text-white">Your
                password</label>
              <input type="password" name="password" bind:value={$userForm.password} id="password" placeholder="••••••••"
                class="rounded-md outline-transparent outline placeholder:text-[#9e9e9e] dark:placeholder:text-[#9e9e9e] outline-2 outline-none focus:outline-[#34d3c6] focus:ring-0 focus:outline-none block w-full  outline-offset-2 p-2.5 appearance-none duration-200 border-none text-[#d4d4d4]"
                required
                style="line-height: 1.5rem;font-size: 1.25rem;background-color: rgba(255, 255, 255, 0.06);transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;" />
            </div>
            <div class="mb-6 px-20">
                <label for="code"
                  class="block mb-2 text-sm justify-start text-left font-medium text-white dark:text-white">Your
                  code</label>
                <input type="password" name="code" bind:value={$userForm.code} id="code" placeholder="••••••••"
                  class="rounded-md outline-transparent outline placeholder:text-[#9e9e9e] dark:placeholder:text-[#9e9e9e] outline-2 outline-none focus:outline-[#34d3c6] focus:ring-0 focus:outline-none block w-full  outline-offset-2 p-2.5 appearance-none duration-200 border-none text-[#d4d4d4]"
                  required
                  style="line-height: 1.5rem;font-size: 1.25rem;background-color: rgba(255, 255, 255, 0.06);transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;" />
              </div>
            <div class="flex items-start mb-6 px-20">
              <div class="flex items-center h-5">
                <label class="checkbox-btn">
                  <label for="checkbox"></label>
                  <input id="terms" required type="checkbox">
                  <span class="checkmark"></span>
                </label>
              </div>
              <label for="terms" class="ml-2 text-sm font-medium text-white dark:text-white">I agree with
                the
                <a href="/terms" class="text-[#15DBE1] hover:underline dark:text-[#15DBE1]">terms and
                  conditions</a>
              </label>
            </div>
            <div class="w-full grid grid-cols-2 justify-center text-center items-center">
              <div>
                <button type="button" on:click={()=> routeToPath()}
                  class="text-white w-1/2 bg-[#4ab1b4] col-start-1 hover:bg-[#2fa9b9] focus:ring-0 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-[#4ab1b4] dark:hover:bg-[#4cb6ad] transition-all duration-200">
                  Sign In
                </button>
              </div>
              <div>
                <button type="submit"
                  class="text-white w-1/2 justify-center bg-[#4ab1b4] col-start-2 hover:bg-[#2fa9b9] focus:ring-0 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-[#4ab1b4] dark:hover:bg-[#4cb6ad] transition-all duration-200 ">
                  Register
                </button>
              </div>
            </div>
          </form>
        </div>
        <div class="flex absolute min-w-[50rem] min-h-[50rem] rotate-45">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000"
              width="1000" height="1000" preserveAspectRatio="xMidYMid meet"
              style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;">
              <defs>
                <clipPath id="__lottie_element_155">
                  <rect width="1000" height="1000" x="0" y="0"></rect>
                </clipPath>
              </defs>
              <g clip-path="url(#__lottie_element_155)">
                <g transform="matrix(1.096709966659546,0,0,0.8949699997901917,572,502)" opacity="1"
                  style="display: block;">
                  <g opacity="1" transform="matrix(1,0,0,1,0,0)">
                    <path stroke-linecap="butt" stroke-linejoin="miter" fill-opacity="0" stroke-miterlimit="4"
                      stroke="#15DBE1 " stroke-opacity="1" stroke-width="0.5"
                      d=" M-97.95562744140625,-333.377197265625 C-279.95562744140625,-311.377197265625 -281.28076171875,-281.78594970703125 -326.5447692871094,-230.7559356689453 C-393.8757629394531,-154.8479461669922 -380,-110 -414,38 C-448,186 -322,212 -156,338 C10,464 274.97930908203125,242.46078491210938 280.34429931640625,171.67710876464844 C291.12164306640625,96.1438217163086 340.6335144042969,-46.289222717285156 282.6335144042969,-200.28921508789062 C224.63351440429688,-354.2892150878906 84.04437255859375,-355.377197265625 -97.95562744140625,-333.377197265625z">
                    </path>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div class="flex items-center flex-row gap-1 mt-16">
          <p class="textlogin">Already have an account?</p>
          <a href="/login" class="textlogin2 hover:text-cyan-400">Login</a>
        </div>
      </div>
    </div>
  </div>
  <style>

:root {
  --chakra-space-4: 1rem;
  --chakra-space-5: 1.25rem;
  --chakra-space-10: 2.5rem;

}

.welcome {
  margin: 0px 0px 20px;
  font-size: 2rem;
  opacity: 1;
  text-transform: none;
  vertical-align: unset;
  text-decoration: none;
  font-weight: 600;
}

*::before,
*::after {
  border-color: rgba(255, 255, 255, 0.16);
}

*:focus {
  outline: none;
}

/* Customize the label (the checkbox-btn) */
.checkbox-btn {
  display: block;
  position: relative;
  padding-left: 30px;
  margin-bottom: 20px;
  cursor: pointer;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Hide the browser's default checkbox */
.checkbox-btn input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkbox-btn label {
  cursor: pointer;
  font-size: 14px;
}

/* Create a custom checkbox */
.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  border: 2.5px solid #15DBE1;
  border-radius: 10px;
  transition: .2s linear;
}

.checkbox-btn input:checked~.checkmark {
  background-color: transparent;
}

/* Create the checkmark/indicator (hidden when not checked) */
.checkmark:after {
  content: "";
  position: absolute;
  visibility: hidden;
  opacity: 0;
  left: 50%;
  top: 40%;
  width: 10px;
  height: 14px;
  border: 2px solid #15DBE1;
  filter: drop-shadow(0px 0px 10px #34d3c6);
  border-width: 0 2.5px 2.5px 0;
  transition: .2s linear;
  transform: translate(-50%, -50%) rotate(-90deg) scale(0.2);
}

/* Show the checkmark when checked */
.checkbox-btn input:checked~.checkmark:after {
  visibility: visible;
  opacity: 1;
  transform: translate(-50%, -50%) rotate(0deg) scale(1);
}

.checkbox-btn input:checked~.checkmark {
  transform: rotate(45deg);
  border: none;
}


input:focus {
  outline: none;
}

input[type="checkbox"]:focus {
  outline: 0 !important;
}

.textlogin2 {
  display: inline-flex;
  appearance: none;
  align-items: center;
  justify-content: center;
  user-select: none;
  position: relative;
  white-space: nowrap;
  vertical-align: baseline;
  outline: transparent solid 2px;
  outline-offset: 2px;
  line-height: normal;
  border-radius: 0.375rem;
  font-weight: 600;
  transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
  transition-duration: 200ms;
  height: auto;
  min-width: 2rem;
  padding-inline-start: 0.75rem;
  padding-inline-end: 0.75rem;
  padding: 0;
  color: #a3a3a3;
  font-size: 1rem;
}

.textlogin2:hover {
  text-decoration: underline;
}

@media screen and (min-width:30em) {
  .textlogin2 {
    font-size: 0.875rem;
  }
}

.textlogin {
  font-size: 1rem;
  color: #525252;
  line-height: 20px;
}

@media screen and (min-width:30em) {
  .textlogin {
    font-size: 0.875rem;
  }
}

p {
  margin: 0 !important;
}

.centeredcontent {
  position: absolute;
  top: var(--chakra-space-4);
  left: var(--chakra-space-4);
  height: 18px;
}

@media screen and (min-width: 30em) {
  .centeredcontent {
    top: var(--chakra-space-5);
    left: var(--chakra-space-10);
    height: 22px;
  }
}
  </style>