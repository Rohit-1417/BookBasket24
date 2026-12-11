import axion from 'axios';

const API = axion.create({
    baseURL : "https://bookbasket24.onrender.com/api/v1",
    // baseURL : "http://localhost:8000/api/v1",
    withCredentials: true,
    headers : {
        'Content-Type' : 'application/json',
    },
});

export default API;
    