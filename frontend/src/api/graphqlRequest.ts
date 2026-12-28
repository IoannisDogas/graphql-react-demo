type GraphQLResponse<T> = {
  data?: T;
  errors?: {
    message: string;
  }[];
};

const GRAPHQL_URL = "http://localhost:4000/graphql";

export const graphqlRequest = async <T,>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> => {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const result: GraphQLResponse<T> = await response.json();

  if (result.errors) {
    throw new Error(result.errors.map((error) => error.message).join(", "));
  }

  if (!result.data) {
    throw new Error("GraphQL response did not contain data.");
  }

  return result.data;
};