import { useState, useEffect, useCallback } from "react";
import GitlabLintHttpClient from "../GitlabLintHttpClient";

function useFetch({ method, entity, id = null, params = {} }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(
    (overrideParams = {}) => {
      setLoading(true);
      setError(null);

      const payload = {
        entity,
        ...(id && { id }),
        ...params,
        ...overrideParams,
      };

      GitlabLintHttpClient(method, payload)
        .then((res) => setData(res.data))
        .catch((err) => {
          setError(
            err.response?.data?.errors?._all || err.message || "Unknown error"
          );
        })
        .finally(() => setLoading(false));
    },
    [method, entity, id, JSON.stringify(params)]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export default useFetch;
