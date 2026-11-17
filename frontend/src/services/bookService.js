
import API from "./Api";

export const addBook = async (bookData) => {
  const response = await API.post("/admin/create-book/", bookData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Get all active books: returns { total, books }
export const getBooks = async () => {
  const response = await API.get("/admin/get-books");
  return response.data;
};
