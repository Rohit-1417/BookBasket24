
import API from "./Api";

export const addBook = async (bookData) => {
  const response = await API.post("/admin/create-book/", bookData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
