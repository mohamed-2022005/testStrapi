import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:1337/api";
const DOMAIN = "http://localhost:1337";

export default function NavHome() {

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  // ================= Get Categories =================
  const getCategories = async () => {
    const res = await axios.get(`${API}/catogries`);
    setCategories(res.data.data);
  };

  // ================= Get Products =================
  const getProducts = async (catId = "all") => {
    let url = `${API}/phones?populate=*`;

    if (catId !== "all") {
      url += `&filters[catogry][id][$eq]=${catId}`;
    }

    const res = await axios.get(url);
    setProducts(res.data.data);
  };

  // ================= First Load =================
  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  return (
    <div className="p-6 text-white">

      {/* ================= Categories (CENTER) ================= */}
      <div className="flex justify-center gap-8 mb-10 font-semibold text-lg">

        <span
          onClick={() => getProducts("all")}
          className="cursor-pointer hover:text-gray-300"
        >
          All
        </span>

        {categories.map((cat) => (
          <span
            key={cat.id}
            onClick={() => getProducts(cat.id)}
            className="cursor-pointer hover:text-gray-300"
          >
            {cat.Name}
          </span>
        ))}
      </div>

      {/* ================= Products ================= */}
      <div className="grid grid-cols-4 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="card bg-base-100 shadow-md text-white"
          >
            <figure>
              <img
                src={DOMAIN + item.img?.url}
                alt={item.name}
                className="h-48 w-full object-cover"
              />
            </figure>

            <div className="card-body">
              <h2 className="card-title">{item.name}</h2>
              <p>Price: {item.price}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
