"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DatePicker } from "zaman";
import QueryString from "qs";

import { useGetTours } from "@/core/services/queries";
import useQuery from "@/core/hooks/query";

function SearchForm() {
  const [query, setQuery] = useState({
    originId: "",
    destinationId: "",
    startDate: "",
    endDate: "",
  });

  const router = useRouter();
  const { data, isPending, refetch } = useGetTours(query);
  const { getQuery } = useQuery();

  useEffect(() => {
    const originId = getQuery("originId");
    const destinationId = getQuery("destinationId");
    const startDate = getQuery("startDate");
    const endDate = getQuery("endDate");

    setQuery({ originId, destinationId, startDate, endDate });
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();

    const stringifyQuery = QueryString.stringify(query);
    router.push(`/?${stringifyQuery}`);
    // refetch();
  };

  const selectHandler = (e) => {
    const { name, value } = e.target;

    setQuery((prevQuery) => ({ ...prevQuery, [name]: value }));
  };

  const dateHandler = (e) => {
    const { from: startDate, to: endDate } = e;

    setQuery((prevQuery) => ({ ...prevQuery, startDate, endDate }));
  };

  const clearHandler = () => {
    setQuery({
      originId: "",
      destinationId: "",
      startDate: "",
      endDate: "",
    });
    router.push("/");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="flex gap-5 m-auto w-fit bg-green-100 p-4"
    >
      <select
        value={query.originId || ""}
        name="originId"
        onChange={selectHandler}
      >
        <option value="">انتخاب</option>
        <option value="1">تهران</option>
        <option value="2">سنندج</option>
      </select>
      <select
        value={query.destinationId || ""}
        name="destinationId"
        onChange={selectHandler}
      >
        <option value="">انتخاب</option>
        <option value="1">تهران</option>
        <option value="2">سنندج</option>
      </select>
      <DatePicker
        round="x2"
        accentColor="#28A745"
        onChange={dateHandler}
        range
      />
      <input type="submit" />
      <button onClick={clearHandler}>clear</button>
    </form>
  );
}

export default SearchForm;
