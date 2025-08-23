import AuthForm from "@/components/templates/authForm";
import SearchForm from "@/components/templates/SearchForm";
import TourList from "@/components/templates/TourList";
import { serverFetch } from "@/core/services/http";

export default async function Home({ searchParams }) {
  const data = await serverFetch("tour", searchParams, { cache: "no-store" });

  // is (!data) return ...

  return (
    <div>
      <h1>Torino Project</h1>
      <AuthForm />
      <SearchForm />
      <TourList data={data} />
    </div>
  );
}
