const API = 'https://api.practicesoftwaretesting.com';

const createCart = async (request) => {
  const res = await request.post(`${API}/carts`);
  return (await res.json()).id;
};
const addItem = (request, cartId, productId, quantity = 1) =>
  request.post(`${API}/carts/${cartId}`, {
    data: { product_id: productId, quantity },
  });
const getCart = async (request, cartId) =>
  (await request.get(`${API}/carts/${cartId}`)).json();
const updateQuantity = (request, cartId, productId, quantity) =>
  request.put(`${API}/carts/${cartId}/product/quantity`, {
    data: { product_id: productId, quantity },
  });
const removeItem = (request, cartId, productId) =>
  request.delete(`${API}/carts/${cartId}/product/${productId}`);

// Picks a product that can actually be bought
const getAvailableProduct = async (request) => {
  const res = await request.get(`${API}/products`);
  const { data } = await res.json();
  return data.find((p) => p.in_stock && !p.is_rental);
};

module.exports = {
  createCart, addItem, getCart, updateQuantity, removeItem, getAvailableProduct,
};