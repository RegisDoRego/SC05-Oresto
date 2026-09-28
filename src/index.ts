import "dotenv/config";
import debug from "debug";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./app/schemas";
import resolvers from "./app/resolvers";
import RestoDB from "./app/datasources/restoDB";

const logger = debug("app:server");

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

const server = new ApolloServer({ typeDefs, resolvers });

export const restoDB = new RestoDB({});

startStandaloneServer(server, {
  listen: {
    port: PORT,
  },
}).then(({ url }) => logger(`🚀 Server ready at ${url}`));
