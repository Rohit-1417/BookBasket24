
import React, { useState } from "react";
import { addBook } from "../../services/bookService";
import Navbar from "../../components/Navbar/Navbar";

const emptyForm = {
  title: "",
  author: "",
  publisher:"",
  description: "",
  mrp: "",
  discount_price: "",
  category: "",
  stock: 0,
  language: "",

};

function AddBook() {
  const [form, setForm] = useState(emptyForm);

  // Discount % = how much lower the discount price is than MRP
  const mrp = Number(form.mrp);
  const discountPrice = Number(form.discount_price);
  const discountPercent =
    mrp > 0 && discountPrice > 0 && discountPrice < mrp
      ? Math.round(((mrp - discountPrice) / mrp) * 100)
      : 0;

  const [cover, setCover] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Check the image and show a preview
  const selectImage = (file) => {
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 1 * 1024 * 1024) {
      setError("Image must be smaller than 1 MB.");
      return;
    }

    setCover(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleImageChange = (e) => {
    selectImage(e.target.files?.[0]);
    // Clear the input so the same file can be picked again
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    selectImage(e.dataTransfer.files?.[0]);
  };

  const removeImage = () => {
    setCover(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cover) {
      setError("Please select a book cover image.");
      return;
    }

    // Discount price can't be more than MRP
    if (Number(form.discount_price) > Number(form.mrp)) {
      setError("Discount price cannot be more than MRP.");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const bookData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        bookData.append(key, value);
      });

      // The backend still requires "price", so send the selling price as price
      bookData.append("price", form.discount_price);

      bookData.append("cover", cover);

      const response = await addBook(bookData);

      setMessage(response.message);

      // Reset form
      setForm(emptyForm);
      setCover(null);
      setPreview(null);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to add book.");
    } finally {
      setLoading(false);
    }
  };

  const labelStyle = "mb-1.5 block text-sm font-medium text-slate-700";
  const inputStyle =
    "w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 outline-none transition focus:border-[#a0391d] focus:bg-white focus:ring-2 focus:ring-[#a0391d]/20";

  return (
    <div className="min-h-screen bg-[#f7f7ff] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Add New Book</h1>
          <p className="mt-1 text-slate-500">
            Fill in the book details and upload a cover image.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl md:p-8"
        >
          {/* Messages */}
          {message && (
            <p className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p role="alert" className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Left: cover image */}
            <div>
              <p className={labelStyle}>Book Cover *</p>

              {preview ? (
                <div className="space-y-3">
                  <img
                    src={preview}
                    alt="Book cover preview"
                    className="aspect-[3/4] w-full rounded-xl border border-slate-200 object-cover shadow-md"
                  />
                  <div className="flex gap-2">
                    <label className="flex-1 cursor-pointer rounded-lg border border-[#a0391d] py-2 text-center text-sm font-semibold text-[#a0391d] transition-colors hover:bg-[#a0391d]/10">
                      Change
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="flex-1 cursor-pointer rounded-lg border border-slate-300 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  className={`flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                    dragging
                      ? "border-[#a0391d] bg-[#a0391d]/5"
                      : "border-slate-300 bg-slate-50 hover:border-[#a0391d] hover:bg-[#a0391d]/5"
                  }`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-12 w-12 text-[#a0391d]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4" />
                    <path d="m7 9 5-5 5 5" />
                    <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                  </svg>

                  <span className="text-sm text-slate-600">
                    Drag and drop the cover here
                  </span>
                  <span className="text-xs text-slate-400">or</span>

                  {/* Visible upload button */}
                  <span className="rounded-lg bg-[#a0391d] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17]">
                    Choose image
                  </span>

                  <span className="text-xs text-slate-400">
                    JPG, PNG or WEBP. Max 1 MB.
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Right: book details */}
            <div className="space-y-5">
              <div>
                <label htmlFor="title" className={labelStyle}>Book Title *</label>
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="book name"
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label htmlFor="author" className={labelStyle}>Author *</label>
                <input
                  id="author"
                  name="author"
                  value={form.author}
                  onChange={handleChange}
                  placeholder="book author name"
                  className={inputStyle}
                  required
                />
              </div>
              <div>
                <label htmlFor="publisher" className={labelStyle}>Book Publisher *</label>
                <input
                  id="publisher"
                  name="publisher"
                  value={form.publisher}
                  onChange={handleChange}
                  placeholder="book publisher name"
                  className={inputStyle}
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="category" className={labelStyle}>Category *</label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Bengali literature">Bengali literature</option>
                    <option value="Novel">Novel</option>
                    <option value="Poem Book">Poem Book</option>
                    <option value="Story Book">Story Book</option>
                    <option value="Mythological Book">Mythological Book</option>
                    <option value="Competitive Exam Book">Competitive Exam Book</option>
                    <option value="School Book">School Book</option>
                    <option value="College Book">College Book</option>
                    <option value="Self Help">Self Help</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="language" className={labelStyle}>Language *</label>
                  <select
                    id="language"
                    name="language"
                    value={form.language}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                  >
                    <option value="">Select language</option>
                    <option value="Bengali">Bengali</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mrp" className={labelStyle}>MRP (₹) *</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                    <input
                      id="mrp"
                      type="number"
                      name="mrp"
                      min="0.01"
                      step="0.01"
                      value={form.mrp}
                      onChange={handleChange}
                      placeholder="399"
                      className={`${inputStyle} pl-8`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="discount_price" className={labelStyle}>Discount Price (₹) *</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                    <input
                      id="discount_price"
                      type="number"
                      name="discount_price"
                      min="0.01"
                      step="0.01"
                      value={form.discount_price}
                      onChange={handleChange}
                      placeholder="299"
                      className={`${inputStyle} pl-8`}
                      required
                    />
                  </div>
                  {/* Show how much the customer saves */}
                  {discountPercent > 0 && (
                    <p className="mt-1 text-xs font-medium text-green-600">
                      {discountPercent}% off MRP
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="stock" className={labelStyle}>Available Stock *</label>
                  <input
                    id="stock"
                    type="number"
                    name="stock"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className={labelStyle}>Book Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write a short description of the book..."
                  className={`${inputStyle} resize-y`}
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-lg bg-[#a0391d] py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Uploading book..." : "Add Book"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
