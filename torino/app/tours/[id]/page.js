import ReserveButton from "@/components/atoms/ReserveButton";
import { serverFetch } from "@/core/services/http";

async function TourDetailsPage({ params }) {
  const tourData = await serverFetch(`tour/${params?.id}`, null, {
    cache: "no-store",
  });

  // if (!tourData) return <ErrorComponent />

  return (
    <div>
      {tourData?.title}
      <ReserveButton id={params?.id} />
    </div>
  );
}

export default TourDetailsPage;
