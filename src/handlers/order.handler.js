const orderService = require("../services/order.service");

const createOrder = async (req, res) => {
  const result = await orderService.createOrder(req.body);
  res.status(201).json(result);
};

const getAllOrders = async (req, res) => {
  const orders = await orderService.getAllOrders();
  res.json(orders);
};

const getOrderById = async (req, res) => {
  const order = await orderService.getOrderById(req.params.id);
  res.json(order);
};

const deleteOrder = async (req, res) => {
  const result = await orderService.deleteOrder(req.params.id);
  res.json(result);
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  deleteOrder,
};
