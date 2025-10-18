// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

import React from "react";
import useFetch from "../hooks/useFetch";
import Loading from "../Loading";
import Numbers from "./Numbers";
import Stats from "./Stats";

const Dashboard = () => {
  const { data: rows, loading } = useFetch({
    method: "GET_ALL",
    entity: "stats",
  });

  if (loading) return <Loading />;

  return (
    <React.Fragment>
      <Numbers rows={rows} />
      <Stats rows={rows} />
    </React.Fragment>
  );
};

export default Dashboard;
