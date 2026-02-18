import React from "react";
import "./TestProduct.scss";

const shopifyDivTemplate = "shopify-section-";

interface TestProductProps {
  variantId: string;
}
const TestProduct: React.FC<TestProductProps> = ({ variantId }) => {
  const addToCart = () => {
    fetch("/cart/add.js", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [
          {
            id: variantId,
            quantity: 1,
          },
        ],
        sections: "cart-drawer,cart-icon-bubble",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const cartDrawerSection = document.createElement("div");
        cartDrawerSection.innerHTML = data.sections["cart-drawer"];
        const cartIconBubbleSection = document.createElement("div");
        cartIconBubbleSection.innerHTML = data.sections["cart-icon-bubble"];
        const cartDrawer = cartDrawerSection.querySelector(`cart-drawer`);
        const cartIconBubble = cartIconBubbleSection.querySelector(
          `#${shopifyDivTemplate}cart-icon-bubble`
        );
        const cartIconBubbleShopify =
          document.getElementById("cart-icon-bubble");
        const cartDrawerShopify = document.querySelector("cart-drawer");
        if (cartIconBubbleShopify && cartIconBubble) {
          cartIconBubbleShopify.innerHTML = cartIconBubble.innerHTML;
        } else {
          console.log("Error mounting cart bubble");
        }
        if (cartDrawer && cartDrawerShopify) {
          cartDrawerShopify.replaceWith(cartDrawer);
          console.log("cart drawer updated");
          const cartToggle = document.querySelector(
            'a[href="/cart"]'
          ) as HTMLAnchorElement;
          cartToggle && cartToggle.click();
        } else {
          console.log("Error mounting cart drawer");
        }
      })
      .catch((err) => console.log("Error while adding to cart", err));
  };
  return (
    <div className="test-product-container">
      <div className="test-product-image-container">
        <img
          src="https://img.shop.com/Image/210000/214100/214196/products/36657147Single_Bottle__90_Servings___400x400__.jpg"
          alt=""
        />
      </div>
      <p className="test-product-title">Isotonix Activated B Complex</p>
      <button className="test-product-button " onClick={addToCart}>
        Add to cart
      </button>
    </div>
  );
};
export default TestProduct;
