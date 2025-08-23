"use client";

import { useState } from "react";

import { useSendOtp } from "@/core/services/mutations";
import { isValidate } from "@/core/utils/validation";
import toast from "react-hot-toast";

function SendOTPForm({ mobile, setMobile, setStep }) {
  const [error, setError] = useState("");

  const { isPending, mutate } = useSendOtp();

  const sendOTPHandler = (e) => {
    e.preventDefault();

    if (isPending) return;

    if (!isValidate(mobile)) return setError("شماره موبایل معتبر نیست");
    setError("");

    mutate(
      { mobile },
      {
        onSuccess: (data) => {
          toast.success(data?.data?.message);
          toast(data?.data?.code);
          setStep(2);
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );
  };

  return (
    <div className="flex flex-col justify-between w-[560px] h-[362px] bg-white rounded-[20px] p-6">
      <h4 className="text-xl font-bold text-center mt-10">ورود به تورینو</h4>
      <form onSubmit={sendOTPHandler} className="flex flex-col gap-10">
        <label>شماره موبایل خود را وارد کنید</label>
        <input
          type="number"
          placeholder="۰۹۱۲*******"
          className="h-11 border border-black/25 rounded-md"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
        {!!error && <p className="text-red-500">{error}</p>}
        <button type="submit" className="bg-[#28A745] text-white">
          ارسال کد تایید
        </button>
      </form>
    </div>
  );
}

export default SendOTPForm;
