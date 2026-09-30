import "dotenv/config";
import debug from "debug";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./app/schemas";
import resolvers from "./app/resolvers";
import RestoDB from "./app/datasources/restoDB";
import WeatherAPI from "./app/datasources/weatherAPI";

const logger = debug("app:server");

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

startStandaloneServer(server, {
  listen: {
    port: PORT,
  },
  context: async () => {
    return {
      dataSources: {
        restoDB: new RestoDB({}),
        weatherAPI: new WeatherAPI(),
      },
    };
  },
}).then(({ url }) => logger(`🚀 Server ready at ${url}`));
