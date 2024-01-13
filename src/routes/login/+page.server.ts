import { redirect, type Actions } from '@sveltejs/kit';
import dotenv from 'dotenv';

export const actions: Actions = {
    login: async ({ request, cookies }) => {
        dotenv.config();
        const data = await request.formData();
        const username = data.get('username');
        const password = data.get('password');

        try {
            const response = await fetch(`http://178.33.106.202:8080/login`, {
                method: 'POST',
                body: JSON.stringify({ username, password }),
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`Network response was not ok, status: ${response.status}`);
            }

            const token = await response.text();
            const realToken = JSON.parse(token);
            cookies.set('authToken', realToken.token, { path: '/', maxAge: 604800, secure: true, sameSite: 'none' });

            // Redirect after successfully setting the cookie
            return redirect(302, '/');
            
        } catch (error) {
            console.error('Login error:', error);
            // Redirect on error
            return redirect(302, '/');
        }
    }
};
