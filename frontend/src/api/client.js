import axios from 'axios';

const client = axios.create({
    withCredentials: true,
});

client.interceptors.response.use(
    (res) => res,
    async (err) => {
        const req = err.config;

        if (err.response?.status === 401 && req && !req._retry) {
            req._retry = true;
            await client.post('/api/users/renew-access-token');
            return client(req);
        }

        return Promise.reject(err);
    }
);

export default client;
