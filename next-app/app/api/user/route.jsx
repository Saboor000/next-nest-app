import axios from "axios";

export const GetUserDetails = async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await axios.get("http://localhost:3001/user/findall", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (error) {
    // If backend returned a custom error message (e.g. "You are not authorized...")
    if (error.response) {
      const backendMessage =
        error.response.data?.message ||
        "An error occurred while fetching user details.";

      console.error("Backend Error:", backendMessage);
      throw new Error(backendMessage);
    } else if (error.request) {
      // Request made but no response received
      console.error("No response from backend:", error.request);
      throw new Error("No response from backend. Please check server.");
    } else {
      // Something else went wrong in setting up the request
      console.error("Request setup error:", error.message);
      throw new Error("Something went wrong in the request setup.");
    }
  }
};

export const GetUserById = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const res = await axios.get(`http://localhost:3001/user/findbyId/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error(
      "Error fetching user by ID:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Failed to fetch user");
  }
};

export const DeleteUserById = async (id) => {
  const token = localStorage.getItem("token");
  try {
    const res = await axios.delete(
      `http://localhost:3001/user/deletebyid/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error(
      "Error deleting user:",
      error.response?.data || error.message
    );
    throw new Error(error.response?.data?.message || "Failed to delete user");
  }
};
