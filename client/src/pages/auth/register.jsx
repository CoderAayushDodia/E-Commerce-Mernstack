// import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import CommanForm from "../../components/comman/Form.jsx";
import { registerFormControls } from "@/config/index.js";
import { useDispatch } from "react-redux";
import { registerUser } from "@/store/auth-slice/index.js";
import { toast } from "sonner";

const initialState = {
  userName: "",
  email: "",
  password: "",
};

function AuthRegister() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // function handleSubmit(e) {
  //   e.preventDefault();
  //   console.log(formData);
  // }

  function onSubmit(e) {
    e.preventDefault();
    dispatch(registerUser(formData)).then((data) => {
      console.log("Full response", data);
      if (data?.payload?.success) {
        console.log("Navigating Now...");
        // toast({
        //   title: data?.payload?.message,
        // });
        toast.success(data?.payload?.message);
        navigate("/auth/login");
      } else {
        toast.error(data?.payload?.message);
      }
    });
  }

  console.log(formData);

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create new account
        </h1>
        <p className="mt-2">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="font-medium ml-2 text-primary hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
      <CommanForm
        formControls={registerFormControls}
        buttonText={"Sign Up"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default AuthRegister;
