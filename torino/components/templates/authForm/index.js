"use client";

import { useState } from "react";

import ModalContainer from "@/components/partials/container/ModalContainer";
import SendOTPForm from "./SendOTPForm";
import CheckOTPForm from "./CheckOTPForm";
import { useGetUserData } from "@/core/services/queries";
import Link from "next/link";

function AuthForm() {
  const [mobile, setMobile] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);

  const { data } = useGetUserData();

  if (data?.data) return <Link href="/profile">ورود به حساب کاربری</Link>;

  return (
    <div>
      <button
        className="border-2 border-green-600 text-green-600 rounded-lg m-10 px-4"
        onClick={() => setIsOpen(true)}
      >
        ورود
      </button>
      {step === 1 && (
        <ModalContainer isOpen={isOpen} setIsOpen={setIsOpen}>
          <SendOTPForm
            mobile={mobile}
            setMobile={setMobile}
            setStep={setStep}
          />
        </ModalContainer>
      )}
      {step === 2 && (
        <ModalContainer isOpen={isOpen} setIsOpen={setIsOpen}>
          <CheckOTPForm
            mobile={mobile}
            setStep={setStep}
            setIsOpen={setIsOpen}
          />
        </ModalContainer>
      )}
    </div>
  );
}

export default AuthForm;
