"use client";

import { useCheckout } from "@/core/services/mutations";
import { useGetBasket } from "@/core/services/queries";
import { useRouter } from "next/navigation";

function CheckoutPage() {
  const router = useRouter();
  const { data, isPending } = useGetBasket();
  const { mutate } = useCheckout();

  const checkoutHandler = () => {
    const data = {
      nationalCode: "3720878654",
      fullName: "John Doe",
      gender: "male",
      birthDate: "2022-10-10",
    };

    mutate(data, {
      onSuccess: (data) => {
        router.push("/payment?status=success");
      },
      onError: (error) => {
        router.push("/payment?status=fail");
      },
    });
  };

  if (isPending) return <p>Loading ...</p>;

  if (!data)
    return (
      <div>
        <p>سبد خرید شما خالی است</p>
      </div>
    );

  return (
    <div>
      <p>
        {data?.data?.title}
        <button
          className="bg-green-500 rounded-lg m-10 p-4 text-white"
          onClick={checkoutHandler}
        >
          پرداخت
        </button>
      </p>
    </div>
  );
}

export default CheckoutPage;
