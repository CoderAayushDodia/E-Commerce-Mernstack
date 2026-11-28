import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import React from "react";

function ShoppingAddressCard({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId,
}) {
  const isSelected = selectedId?._id === addressInfo?._id

  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`cursor-pointer border-red-700 ${isSelected ? "border-red-900 border-[3px]" : "border-black"}`}
    >
      <CardContent
        className={`${selectedId === addressInfo?._id ? "border-black" : ""} grid p-4 gap-4`}
      >
        <Label>Address : {addressInfo?.address}</Label>
        <Label>City : {addressInfo?.city}</Label>
        <Label>Pincode : {addressInfo?.pincode}</Label>
        <Label>Phone : {addressInfo?.phone}</Label>
        <Label>Notes : {addressInfo?.notes}</Label>
      </CardContent>
      <CardFooter className=" p-3 flex justify-between">
        <Button onClick={(e) => {
            e.stopPropagation();
            handleEditAddress(addressInfo);
          }}>Edit</Button>
        <Button onClick={(e) => {
            e.stopPropagation();
            handleDeleteAddress(addressInfo);
          }}>Delete</Button>
      </CardFooter>
    </Card>
  );
}

export default ShoppingAddressCard;
