"use client";

import { useGetUserTours } from "@/core/services/queries";

function MyToursPage() {
  const { data, isPending } = useGetUserTours();

  if (isPending) return <p>Loading ...</p>;

  console.log(data);
  return (
    <div>
      {data?.data?.map((tour) => (
        <p className="w-full p-2 border border-slate-200 rounded-md" key={tour?.id}>
          {tour?.title}
        </p>
      ))}
    </div>
  );
}

export default MyToursPage;
