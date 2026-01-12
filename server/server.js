import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@appolo/server/standalone";
const users = [
  {
    name: "Alice",
    age: 28,
    isMarried: false,
  },
  {
    name: "Bob",
    age: 35,
    isMarried: true,
  },
  {
    name: "Charlie",
    age: 22,
    isMarried: false,
  },
  {
    name: "Diana",
    age: 30,
    isMarried: true,
  },
];
const typeDefs = `type Query{
    getUsers:[User],
    getUserById(id:ID!):User
    }
    type Mutation{
    createUser(name:String!,age:Int!,isMarried:Boolean!):User
    }
    type User{
    id:ID,
    name:String,
    age:Int,
    isMarried:Boolean
    }
    `;

const server = new AppoloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
