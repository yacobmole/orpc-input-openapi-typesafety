import { oc, type } from "@orpc/contract";
import { z } from "zod";

// Using z.ZodType fails
const MyInput: z.ZodType<{ id: string; name: string }> = z.object({
  id: z.uuid(),
  name: z.string().min(2).max(100),
});

const testProcedure = oc
  .route({
    method: "GET",
    summary: "My Route",
  })
  .input(MyInput)
  .output(
    type<{
      greeting: string;
    }>(),
  );

export default {
  test: testProcedure,
};
