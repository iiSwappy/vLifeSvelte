import{ redirect, type Actions } from "@sveltejs/kit";
import dotenv from 'dotenv';
export const actions : Actions = {
    default: async ({request,cookies}) => {
        const data = await request.formData()
        const username: string = data.get('username') as string
        const password: string = data.get('password') as string
        const email: string = data.get('email') as string
        const code: string = data.get('code') as string
        dotenv.config()
        await fetch(`http://178.33.106.202:8080/register`, {method: 'POST', body: JSON.stringify({username: username,password: password,email: email,code:code}),headers: {
            'Content-Type': 'application/json',
        }}).then(response => {
            return response.text()
        }).then((token) => {
            cookies.set('authToken',token,{path: '/',maxAge: 604800,secure: true,sameSite: 'none'})
            redirect(303,'/');
        })
    }
}