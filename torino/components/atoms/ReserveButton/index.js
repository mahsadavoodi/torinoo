"use client";

import { useAddToBasket } from "@/core/services/mutations";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function ReserveButton({ id }) {
  const router = useRouter();
  const { mutate, isPending } = useAddToBasket();

  const cartHandler = () => {
    if (isPending) return;

    mutate(id, {
      onSuccess: (data) => {
        toast.success(data?.data?.message);
        router.push("/checkout");
      },
      onError: (error) => {
        console.log(error);
      },
    });
  };

  return (
    <button
      onClick={cartHandler}
      className="bg-green-500 rounded-lg m-10 p-4 text-white"
    >
      خرید و ثبت نام تور
    </button>
  );
}

export default ReserveButton;
