import { GraphQLError } from "graphql";

export default function withNotFound<T>(
  value: T | null | undefined,
  entityName: string,
): T {
  if (!value) {
    throw new GraphQLError(`${entityName} not found`, {
      extensions: {
        code: "NOT_FOUND",
        http: {
          status: 404,
        },
      },
    });
  }
  return value;
}
