import Link from "next/link";

function PaymentPage({ searchParams }) {
  if (searchParams?.status === "success")
    return (
      <div>
        <p>پرداخت موفقیت آمیز بود.</p>
        <Link href="/profile/my-tours">تور ها من</Link>
      </div>
    );

  return (
    <div>
      <p>مشکلی پیش امد.</p>
    </div>
  );
}

export default PaymentPage;
