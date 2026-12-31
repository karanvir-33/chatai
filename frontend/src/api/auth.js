import client from './client';
import { toast } from 'sonner';

export const checksession = async () => {
  try {
    const res = await client.get('/api/users/checksession');
    return res.data?.username || false;
  } catch (err) {
    return false;
  }
};

export const login = (username, password) => {
  return client
    .post('/api/users/login', {
      username,
      password,
    })
    .then((res) => {
      toast.success(res.data?.message);
      return true;
    })
    .catch((err) => {
      const msg = err.response?.data?.customMsg;
      toast.error(msg);
      return false;
    });
};

export const signup = (username, password, confPassword, email) => {
  return client
    .post('/api/users/signup', {
      username,
      password,
      confPassword,
      email,
    })
    .then((res) => {
      toast.success(res.data?.message);
      return true;
    })
    .catch((err) => {
      console.log(err);
      const msg = err.response?.data?.customMsg;
      toast.error(msg);
      return false;
    });
};

export const logout = () => {
  return client
    .post('/api/users/logout')
    .then((res) => {
      toast.success(res.data?.message);
      return true;
    })
    .catch((err) => {
      const msg = err.response?.data?.customMsg;
      toast.error(msg);
      return false;
    });
};
