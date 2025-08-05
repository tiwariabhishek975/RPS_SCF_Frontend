import axios from 'axios';

const API_BASE_URL = '/RupenetWeb';

//login page
export const loginUser = async (loginData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/Rupenet_Get_SecureUserLogin`, loginData, {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 10000, // Optional: Add a timeout
    });
    
    return response.data; // Return API response
  } catch (error) {
    if (error.response) {
      console.error('Server error:', error.response.data);
    } else if (error.request) {
      console.error('Network error:', error.request);
    } else {
      console.error('Unknown error:', error.message);
    }
    throw error;
  }
};

export const registerBuyer = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/RegisterBuyer`, data, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};



//logout page
export const logoutUser = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/Rupenet_Logout`, {}, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });
    return response.data;
  } catch (error) {
    console.error('Error during logout:', error);
    throw error;
  }
};