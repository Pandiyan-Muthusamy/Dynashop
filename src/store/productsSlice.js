import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import { lsGet, lsSet } from "../utils/localStorage";

export const LS_KEY = "ecom_products_v1";

const seed = [
  {
    id: uuidv4(),
    name: "T-Shirt",
    price: 499,
    category: "Clothing",
    description: "Comfortable cotton t-shirt",
    images: [
      "https://dcassetcdn.com/design_img/3924637/971845/26077417/khrttcnedqpr4k3x176e1qkj9c_image.png",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Running Shoes",
    price: 1499,
    category: "Footwear",
    description: "Lightweight running shoes",
    images: [
      "https://i0.wp.com/post.healthline.com/wp-content/uploads/2022/04/2065446-Clone-The-12-Best-Running-Shoes-for-Wide-Feet-in-2022-1296x728-Header-c0dcdf.jpg?w=1155&h=1528",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Jeans",
    price: 999,
    category: "Clothing",
    description: "Slim-fit denim jeans",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrcHmKXuer3rMAJofWEyFNtFKNhdQQwoTWhw&s",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Smartphone",
    price: 12999,
    category: "Electronics",
    description: "Latest Android smartphone",
    images: ["https://itechstore.co.in/uploads/products/16-pro-hero.webp"],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Headphones",
    price: 1999,
    category: "Electronics",
    description: "Noise-cancelling headphones",
    images: [
      "https://cdn.mos.cms.futurecdn.net/HMCWShKerkfeNQmYYhE3p7-1920-80.jpg",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Backpack",
    price: 799,
    category: "Accessories",
    description: "Durable travel backpack",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYq6rhC8CoDyK0wViMQIV0H2mRehWScIRYAA&s",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Wristwatch",
    price: 2599,
    category: "Accessories",
    description: "Classic analog wristwatch",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYifxcWuHYlM5GGxvEKIna3vlaxI__jdvKrA&s",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Sunglasses",
    price: 899,
    category: "Accessories",
    description: "UV protection sunglasses",
    images: [
      "https://www.mvmt.com/dw/image/v2/BDKZ_PRD/on/demandware.static/-/Sites-mgi-master/default/dw7b2a3529/images/products/28100249_an.jpg?sw=532&sh=300&q=85",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Laptop",
    price: 45999,
    category: "Electronics",
    description: "High performance laptop",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZqQJRLgY5_ld2Uzk6zH7yQ-9wJiQpMTSQbA&s",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Jacket",
    price: 1999,
    category: "Clothing",
    description: "Warm winter jacket",
    images: [
      "https://viaterragear.com/cdn/shop/collections/Apparel_-_Jackets.jpg?v=1707641152",
    ],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "Smartphone",
    price: 15999,
    category: "Electronics",
    description: "Latest Android smartphone",
    images: ["https://itechstore.co.in/uploads/products/16-pro-hero.webp"],
    createdAt: Date.now(),
  },
  {
    id: uuidv4(),
    name: "T-Shirt",
    price: 599,
    category: "Clothing",
    description: "Comfortable cotton t-shirt",
    images: [
      "https://dcassetcdn.com/design_img/3924637/971845/26077417/khrttcnedqpr4k3x176e1qkj9c_image.png",
    ],
    createdAt: Date.now(),
  },
];

const initialState = (() => {
  const stored = lsGet(LS_KEY);
  if (!stored || !stored.items || stored.items.length === 0) {
    lsSet(LS_KEY, { items: seed });
    return { items: seed };
  }
  return stored;
})();

const save = (state) => lsSet(LS_KEY, state);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct(state, action) {
      const p = { ...action.payload, id: uuidv4(), createdAt: Date.now() };
      state.items.push(p);
      save(state);
    },
    updateProduct(state, action) {
      const { id, data } = action.payload;
      const idx = state.items.findIndex((x) => x.id === id);
      if (idx >= 0) {
        state.items[idx] = { ...state.items[idx], ...data };
        save(state);
      }
    },
    deleteProduct(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
      save(state);
    },
    setProducts(state, action) {
      state.items = action.payload;
      save(state);
    },
  },
});

export const { addProduct, updateProduct, deleteProduct, setProducts } =
  productsSlice.actions;
export default productsSlice.reducer;
