import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import Cartcard from "../Card/Cartcard";
import "../Card/css/pro.css";
import { Card, CardBody, CardImg, Button, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import EmptyBag from "./EmptyBag";

toast.configure();

const Cart = () => {
  const token = localStorage.getItem("usertoken");  
  let decoded;

  try {
    decoded = token ? jwtDecode(token) : null;
  } catch (error) {
    console.error("Error decoding token:", error);
    decoded = { error: "Invalid token" };
  }

  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (!decoded || !decoded._id) return;
    
    axios.post("http://localhost:8080/cart/userCart", { id: decoded._id })
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err));
  }, [decoded]);

  useEffect(() => {
    let newTotal = 0, newDiscount = 0;

    cart.forEach((item) => {
      const discountedPrice = Math.floor(
        item.Product.Rate - (item.Product.Rate * item.Product.offer) / 100
      );
      newTotal += discountedPrice * item.quantity;
      newDiscount += item.Product.Rate * item.quantity - discountedPrice * item.quantity;
    });

    setTotalPrice(newTotal);
    setDiscount(newDiscount);
  }, [cart]);

  const quantityChanger = (e, itemId) => {
    const newQuantity = parseInt(e.target.value, 10);
    
    axios.put("http://localhost:8080/cart/quantity", { id: itemId, quantity: newQuantity })
      .then(() => {
        setCart((prevCart) =>
          prevCart.map((item) =>
            item._id === itemId ? { ...item, quantity: newQuantity } : item
          )
        );
      })
      .catch((err) => console.error(err));
  };

  const delPro = (itemId) => {
    axios.post("http://localhost:8080/cart/delProduct", { id: itemId })
      .then(() => setCart((prevCart) => prevCart.filter((item) => item._id !== itemId)))
      .catch((err) => console.error(err));
  };

  const moveToWishlist = (itemId) => {
    axios.post("http://localhost:8080/whislist/createWhislist", { id: decoded._id, cart: itemId })
      .then(() => {
        toast.success("Added to Wishlist");
        delPro(itemId);
      })
      .catch((err) => console.error(err));
  };

  const numberFormat = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0
    }).format(value);

  const cartController = () => {
    return cart.map((data, i) => (
      <Card key={data._id} className="mb-3">
        <CardBody>
          <Row>
            <Col md="3">
              <CardImg src={data.Product.productImage[0]} alt="product" />
            </Col>
            <Col md="9">
              <Row>
                <Col md="9">
                  <h5>
                    {data.Product.name} <span>({data.Product.brand})</span>
                  </h5>
                  <p>{data.Product.description}</p>
                </Col>
                <Col md="3">
                  <p id="hexagon2">
                    {data.Product.offer}% off <strike>{data.Product.Rate}</strike>
                  </p>
                </Col>
              </Row>
              <Row>
                <Col md="9">
                  <Row>
                    <Col xs="6">
                      <div className="productTotalPrice">Size: {data.size}</div>
                    </Col>
                    <Col xs="6">
                      <span className="productTotalPrice">
                        Qty:
                        <select
                          onChange={(e) => quantityChanger(e, data._id)}
                          value={data.quantity}
                        >
                          {[1, 2, 3, 4, 5].map((q) => (
                            <option key={q} value={q}>
                              {q}
                            </option>
                          ))}
                        </select>
                        &nbsp; X{" "}
                        {Math.floor(
                          data.Product.Rate - (data.Product.Rate * data.Product.offer) / 100
                        )}
                      </span>
                    </Col>
                  </Row>
                </Col>
                <Col md="3">
                  <p className="productTotalPrice">
                    {numberFormat(
                      Math.floor(
                        data.Product.Rate - (data.Product.Rate * data.Product.offer) / 100
                      ) * data.quantity
                    )}
                  </p>
                </Col>
              </Row>
            </Col>
          </Row>
          <hr />
          <Row>
            <Col lg="4">
              <Button outline color="danger" onClick={() => delPro(data._id)} className="RemoveBtn">
                Remove
              </Button>
            </Col>
            <Col lg="4">
              <Button outline color="success" onClick={() => moveToWishlist(data._id)} className="RemoveBtn">
                Move to Wishlist
              </Button>
            </Col>
            <Col lg="4">
              <p className="productTotalPrice2">
                Rs :&nbsp;
                {numberFormat(
                  Math.floor(
                    data.Product.Rate - (data.Product.Rate * data.Product.offer) / 100
                  ) * data.quantity
                )}
              </p>
            </Col>
          </Row>
        </CardBody>
      </Card>
    ));
  };

  return (
    <>
      {cart.length !== 0 ? (
        <Cartcard totalPrice={totalPrice} card={cartController()} bag={cart.length} discount={discount} />
      ) : (
        <EmptyBag />
      )}
    </>
  );
};

export default Cart;
