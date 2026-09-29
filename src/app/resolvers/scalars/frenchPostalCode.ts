import { GraphQLScalarType, Kind } from "graphql";

const isValidFrenchPostalCode = (value: string): boolean => {
  return /^[0-9]{5}$/.test(value) && value !== "00000";
};

const FrenchPostalCodeScalar = new GraphQLScalarType({
  name: "FrenchPostalCode",
  description: "French postal code scalar type",
  serialize(value: unknown): string {
    if (typeof value !== "string" || !isValidFrenchPostalCode(value)) {
      throw new TypeError(`Value is not a valid French postal code: ${value}`);
    }
    return value;
  },

  parseValue(value: unknown): string {
    if (typeof value !== "string" || !isValidFrenchPostalCode(value)) {
      throw new TypeError(`Value is not a valid French postal code: ${value}`);
    }
    return value;
  },

  parseLiteral(ast): string {
    if (ast.kind === Kind.STRING && isValidFrenchPostalCode(ast.value)) {
      return ast.value;
    }
    throw new TypeError(
      `Value is not a valid French postal code: ${
        ast.kind === Kind.STRING ? ast.value : ast
      }`
    );
  },
});

export default FrenchPostalCodeScalar;
