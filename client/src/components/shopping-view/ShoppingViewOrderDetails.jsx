import React from "react";
import CommonForm from "../comman/Form";
import { SelectSeparator } from "../ui/select";
import { Label } from "../ui/label";
import { DialogContent } from "../ui/dialog";
import { Badge } from "../ui/badge";

function ShoppingViewOrderDetails({ orderDetails }) {
  return (
    <DialogContent className="sm:max-w-150">
      <div className="grid gap-6">
        <div className="grid gap-2">
          <div className="flex items-center justify-between mt-4">
            <p className="font-medium">Order ID</p>
            <Label>{orderDetails?._id}</Label>
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="font-medium">Order Date</p>
            <Label>{orderDetails?.orderDate.split("T")[0]}</Label>
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="font-medium">Order Price</p>
            <Label>${orderDetails?.totalAmount?.toFixed(2)}</Label>
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="font-medium">Order Status</p>
            <Label>
              <Badge
                className={`px-3 py-1 ${orderDetails?.orderStatus === "confirmed" ? "bg-green-500" : "bg-black"}`}
              >
                {orderDetails?.orderStatus}
              </Badge>
            </Label>
          </div>
          <SelectSeparator />
          <div className="grid gap-4">
            <div className="grid gap-2">
              <div className="font-medium">Order Details</div>
              <ul className="grid gap-3">
                <li className="flex items-center justify-between">
                  <span>Product One</span>
                  <span>$100</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <div className="font-medium">
                <div className="grid gap-0.5 text-muted-foreground">
                  <span>John Doe</span>
                  <span>Address</span>
                  <span>City</span>
                  <span>Pincode</span>
                  <span>Phone</span>
                  <span>Notes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

export default ShoppingViewOrderDetails;
