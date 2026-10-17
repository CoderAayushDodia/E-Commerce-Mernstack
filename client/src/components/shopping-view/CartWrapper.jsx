import React from "react";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import CartItemsContent from "./CartItemsContent";
import { useNavigate } from "react-router-dom";

function UserCartItemsContent({ cartItems, setOpenCartSheet }) {
  const navigate = useNavigate();

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0,
        )
      : 0;

  return (
    <SheetContent className="sm:max-w-md">
      <SheetHeader>
        <SheetTitle>Your Cart</SheetTitle>
      </SheetHeader>
      <div className="mt-8 space-y-4 px-4">
        {cartItems && cartItems.length > 0
          ? cartItems.map((item) => (
              <CartItemsContent key={item.productId || item._id} cartItems={item} />
            ))
          : null}
      </div>
      <div className="mt-8 space-y-4">
        <div className="flex justify-between px-4">
          <span className="font-bold">Total</span>
          <span className="font-bold">${totalCartAmount}</span>
        </div>
      </div>
      <Button
        onClick={() => {
          (navigate("/shop/checkout"), setOpenCartSheet(false));
        }}
        className="w-full mt-5"
      >
        Checkout
      </Button>
    </SheetContent>
  );
}

export default UserCartItemsContent;
