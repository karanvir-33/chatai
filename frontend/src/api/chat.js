import client from './client';
import { toast } from 'sonner'

export const chatTitles = () => {
    return client
        .get("/api/thread")
        .then((res) => {
            return res.data?.response ?? [];
        })
        .catch((err) => {
            toast.error(err.response?.data?.customMsg || "Something went wrong");
            return null;
        })
};

export const createChat = (message) => {
    return client
        .post("/api/chat", {
            message: message.message,
            threadId: message.currThreadId
        })
        .then((res) => {
            return res.data?.response ?? null;
        })
        .catch((err) => {
            toast.error(err.response?.data?.customMsg || "Something went wrong");
            return null;
        })
};

export const threadHistory = (threadId) => {
    return client
        .get(`/api/thread/${threadId}`)
        .then((res) => {
            return res.data?.response ?? [];
        })
        .catch((err) => {
            toast.error(err.response?.data?.customMsg || "Something went wrong");
            return [];
        });
};

export const deleteThread = (threadId) => {
    return client
        .delete(`/api/thread/${threadId}`)
        .then((res) => {
            toast.success(res.data?.response ?? "")
            return true;
        })
        .catch((err) => {
            toast.error(err.response?.data?.customMsg || "Something went wrong");
            return false;
        });
};
