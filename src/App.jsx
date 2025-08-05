import { useEffect, useState } from "react";
import axios from "axios";
const ACCESS_KEY = "86rfBq9VVm6xcGBR2Kis6TFpHpjpYGX0cdvjhJ0_hEs";

function App() {
  const [searchParams, setSearchParams] = useState("");
  const [url, setUrl] = useState("");
  const [images, setImages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!searchParams.trim()) {
      return alert("Iltimos, qidiruv so'zini kiriting!");
    }

    setUrl(
      `https://api.unsplash.com/search/photos?query=${searchParams}&per_page=30&client_id=${ACCESS_KEY}`
    );
  };

  useEffect(() => {
    if (url) {
      axios(url)
        .then((response) => setImages(response.data.results))
        .catch((error) => console.log(error));
    }
  }, [url]);

  return (
    <div className="min-h-screen bg-base-200 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        Unsplash Image Search
      </h1>

      <form onSubmit={handleSubmit} className="flex justify-center gap-3 mb-10">
        <input
          type="text"
          placeholder="Type here..."
          onChange={(e) => setSearchParams(e.target.value)}
          className="input input-bordered w-full max-w-xs"
        />
        <button className="btn btn-primary">Qidirish</button>
      </form>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <div
            key={image.id}
            className="card bg-base-100 shadow-xl overflow-hidden"
          >
            <figure className="w-full h-48">
              <img
                src={image.urls.regular}
                alt={image.alt_description}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </figure>
            <div className="card-body p-4">
              <h2 className="card-title text-sm">
                {image.alt_description || "Rasm"}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
