import { createORPCClient } from "@orpc/client";
import type { ContractRouterClient } from "@orpc/contract";
import type { JsonifiedClient } from "@orpc/openapi-client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import contract from "./contract";

const link = new OpenAPILink(contract, {
  url: "http://localhost:3000",
});

const client: JsonifiedClient<ContractRouterClient<typeof contract>> =
  createORPCClient(link);

client.test("Hello World");
