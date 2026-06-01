import axios from "axios";

const API =
  "https://your-backend-url.onrender.com/api/products";

export const getProducts = () =>
  axios.get(API);