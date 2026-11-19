import API from "./Api";

export const loginUser = async (email, password) => {
    const response = await API.post('/auth/login', {
         email, 
         password 
        });
        
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await API.post('/auth/register', userData
        
    );
    return response.data;
};

// Google authentication
export const googleLogin = async (credential) => {
  const response = await API.post('/auth/google', {
    credential: credential
  })

  return response.data
}