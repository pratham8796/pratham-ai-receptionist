import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";
import { paymentSchema } from "./payment";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { deliverContact } = await import("./contact.server");
    return deliverContact(data);
  });

export const submitPayment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => paymentSchema.parse(input))
  .handler(async ({ data }) => {
    const { deliverPayment } = await import("./contact.server");
    return deliverPayment(data);
  });
