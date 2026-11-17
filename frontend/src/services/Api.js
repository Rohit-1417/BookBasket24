import axion from 'axios';

const API = axion.create({
    baseURL : "https://bookbasket24.onrender.com/api/v1",
    headers : {
        'Content-Type' : 'application/json',
    },
});

export default API;
