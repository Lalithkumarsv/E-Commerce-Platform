import React, { useState, useEffect } from "react";
import axios from "axios";
import jwtDecode from "jwt-decode"; // ✅ Correct import
import { Row, Col, Card, CardBody, Button } from "reactstrap";
import "../Card/css/pro.css";

const AddressSide = (props) => {
  const [orders, setOrders] = useState([]);
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [cartIds, setCartIds] = useState([]);

  let decoded;
  try {
    const token = localStorage.getItem("usertoken");
    decoded = token ? jwtDecode(token) : null; // ✅ Safe decoding
  } catch (error) {
    console.error("Error decoding token:", error);
    decoded = null;
  }

  useEffect(() => {
    if (decoded) {
      axios
        .post("http://localhost:8080/cart/userCart", { id: decoded._id })
        .then((res) => {
          setOrders(res.data);
        })
        .catch((err) => console.error(err));
    }
  }, [decoded]);

  useEffect(() => {
    let totalPrice = 0;
    let totalDiscount = 0;
    let ids = [];

    orders.forEach((order) => {
      const itemPrice = Math.floor(order.Product.Rate - (order.Product.Rate / 100) * order.Product.offer) * order.quantity;
      const itemDiscount = Math.floor(order.Product.Rate - itemPrice * order.quantity);

      totalPrice += itemPrice;
      totalDiscount += itemDiscount;
      ids.push(order._id);
    });

    setPrice(totalPrice);
    setDiscount(totalDiscount);
    setCartIds(ids);
  }, [orders]);

  const numberFormat = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(value);

  const createOrder = () => {
    axios
      .post("http://localhost:8080/order/createOrder", {
        id: decoded._id,
        address: props.location,
        cart: cartIds,
        total: price,
      })
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  return (
    <Card>
      <CardBody>
        <h6 className="productTotalPrice">Coupon</h6>
        <Row className="cartSidePriceRow">
          <Col md={9}>Apply Coupon</Col>
          <Col className="cartSideCoupon">Apply</Col>
        </Row>
        <hr />
        <h6 className="productTotalPrice">Price Details</h6>
        <Row className="cartSidePriceRow">
          <Col md={8}>Bag Total</Col>
          <Col className="cartSidePrice">{numberFormat(price)}</Col>
        </Row>
        <Row className="cartSidePriceRow">
          <Col md={8}>Bag Discount</Col>
          <Col className="cartSidediscount">{numberFormat(discount)}</Col>
        </Row>
        <Row className="cartSidePriceRow">
          <Col md={8}>Coupon Discount</Col>
          <Col className="cartSideCoupon2">Apply</Col>
        </Row>
        <Row className="cartSidePriceRow">
          <Col md={8}>Order Total</Col>
          <Col className="cartSidePrice">{numberFormat(price)}</Col>
        </Row>
        <Row className="cartSidePriceRow">
          <Col md={8}>Delivery Charge</Col>
          <Col className="cartSidediscount">Free</Col>
        </Row>
        <hr />
        <Row className="cartSidePriceRow">
          <Col md={8}>
            <p className="productTotalPrice">Total</p>
          </Col>
          <Col className="cartSidePrice">
            <p className="productTotalPrice">{numberFormat(price)}</p>
          </Col>
        </Row>
        <Row className="cartSidePriceRow">
          <Col md={12}>
            <Button className="placeOrderBtn" href="/orders" onClick={createOrder}>
              CONTINUE
            </Button>
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default AddressSide;
