"use client";

import { useCheckOtp } from "@/core/services/mutations";
import { useState } from "react";
import OtpInput from "react18-input-otp";

function CheckOTPForm({ mobile, setIsOpen, setStep }) {
  const [code, setCode] = useState("");

  const { isPending, mutate } = useCheckOtp();

  const handleChange = (otp) => {
    setCode(otp);
  };

  const checkOtpHandler = (e) => {
    e.preventDefault();

    if (isPending) return;

    mutate(
      { code, mobile },
      {
        onSuccess: (data) => {
          setIsOpen(false);
          setStep(1);
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );
  };

  return (
    <div className="flex flex-col justify-between w-[560px] h-[362px] bg-white rounded-[20px] p-6">
      <h4>کد تایید را وارد کنید</h4>
      <form onSubmit={checkOtpHandler}>
        <label>شماره موبایل:‌{mobile}</label>
        <div style={{ direction: "ltr" }}>
          <OtpInput
            value={code}
            onChange={handleChange}
            numInputs={6}
            inputStyle={{
              border: "1px solid silver",
              borderRadius: "5px",
              width: "50px",
              height: "50px",
              margin: "5px",
            }}
          />
        </div>
        <button type="submit" className="bg-[#28A745] text-white">
          ورود به تورینو
        </button>
      </form>
    </div>
  );
}

export default CheckOTPForm;
