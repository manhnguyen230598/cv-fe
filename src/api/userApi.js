import axiosClient from './axiosClient';

const HOST = '/auth';

export const userApi = {
    
    login: (data) => {
        return axiosClient.post(`${HOST}/login`, data);
    },

    register: (data) => {
        return axiosClient.post(`${HOST}/register`, data);
    }
}