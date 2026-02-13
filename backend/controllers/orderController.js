import Order from '../models/orderModel.js';
import asyncHandler from '../middleware/asyncHandler.js';



//@desc Create new order
//@route POST /api/orders
//@access Private
const addOrderItems = asyncHandler(async (req, res) => {
    const { //! Get order details from request body, which is sent by client on checkout form...
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
    } = req.body;

    if(orderItems && orderItems.length === 0) { //! If no order items are found...
        res.status(400);
        throw new Error('No order items');
    } else { //! If order items are found...
        const order = new Order({ //! Create new order
            orderItems: orderItems.map((x) => ({ //** Map order items to new order to add product ID to each order item
                ...x,
                product: x._id,
            })),
            user: req.user._id,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }

});

//@desc Get logged in user Orders
//@route GET /api/orders/myorders
//@access Private
const getMyOrders = asyncHandler(async (req, res) => {
        const orders = await Order.find({ user: req.user._id });
        res.status(200).json(orders);
});


//@desc Get order by ID
//@route GET /api/orders/:id
//@access Private
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email'); //! This populates the user field in the order with the user's name and email
    if(order) {
        res.json(order);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

//@desc Update order to paid
//@route PUT /api/orders/:id/pay
//@access Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
    // res.send("Update order to paid route");
    const order = await Order.findById(req.params.id);
    if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
            id: req.body.id,
            status: req.body.status,
            update_time: req.body.update_time,
            email_address: req.body.payer.email_address,
        };
        const updatedOrder = await order.save();
        res.status(200).json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});


//@desc Update order to delivered
//@route PUT /api/orders/:id/deliver
//@access Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
    // res.send("Update order to delivered route");
    const order = await Order.findById(req.params.id);
    if (order) {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
        const updatedOrder = await order.save();
        res.status(200).json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});


//@desc Get all orders
//@route GET /api/orders
//@access Private/Admin
const getOrders = asyncHandler(async (req, res) => {

    const pageSize = 3; //! Number of orders to display per page
    const orderPage = Number(req.query.pageNumber) || 1; //! Get page number from query string, default to 1 if not provided


    const keyword = req.query.keyword //! Get keyword from query string
        ? {
            _id: {
                $regex: req.query.keyword,
                $options: 'i',
            }
        } : {};

        //! Get count of all orders.
    const count = await Order.countDocuments(keyword);

    const orders = await Order.find(keyword)
        .populate('user', 'id name') //! This populates the user field in the order with the user's name and email
        .limit(pageSize) //! Limit the number of orders
        .skip(pageSize * (orderPage - 1)); //! Skip orders based on the page number

    res.status(200).json({ orders, orderPage, orderPages: Math.ceil(count / pageSize) }); //! Send the orders, page number, and number of pages.

    //! Get all orders without pagination
    // const orders = await Order.find({}).populate('user', 'id name'); //! This populates the user field in the order with the user's name and email
    // res.status(200).json(orders);

    // const orders = await Order.find({}).populate('user', 'id name'); //! This populates the user field in the order with the user's name and email
    // res.status(200).json(orders);
});


export {
    addOrderItems,
    getMyOrders,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    getOrders
}