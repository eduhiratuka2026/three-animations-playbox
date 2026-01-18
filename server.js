import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from "path";

const app = Fastify();

app.register(fastifyStatic, {
  root: path.join(process.cwd(), "public"),
  prefix: "/",
});

app.listen({ port: 3001 });
