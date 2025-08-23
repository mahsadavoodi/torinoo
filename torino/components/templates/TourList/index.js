import Link from "next/link";

function TourList({ data }) {
  if (!data?.length) return <div>No data</div>;

  return (
    <main className="flex justify-between gap-10 mt-10 *:border *:p-4 *:rounded-md px-10">
      {data.map((tour) => (
        <section key={tour?.id}>
          <h2>{tour?.title}</h2>
          <Link className="text-blue-500" href={`/tours/${tour?.id}`}>
            رزرو
          </Link>
        </section>
      ))}
    </main>
  );
}

export default TourList;
