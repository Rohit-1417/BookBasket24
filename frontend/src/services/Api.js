import axion from 'axios';

const API = axion.create({
    baseURL : "http://localhost:8000/api/v1",
    headers : {
        'Content-Type' : 'application/json',
    },
});

export default API;
