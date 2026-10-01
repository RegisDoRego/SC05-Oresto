import "dotenv/config";
import debug from "debug";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./app/schemas";
import resolvers from "./app/resolvers";
import RestoDB from "./app/datasources/restoDB";
import WeatherAPI from "./app/datasources/weatherAPI";
import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { KeyvAdapter } from "@apollo/utils.keyvadapter";

const logger = debug("app:server");

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

const server = new ApolloServer({
  typeDefs,
  resolvers,
  cache: new KeyvAdapter(new Keyv(new KeyvRedis("redis://oresto-redis:6379"))),
});

startStandaloneServer(server, {
  listen: {
    port: PORT,
  },
  context: async () => {
    const { cache } = server;
    return {
      dataSources: {
        restoDB: new RestoDB({ cache }),
        weatherAPI: new WeatherAPI(),
      },
    };
  },
}).then(({ url }) => logger(`🚀 Server ready at ${url}`));
