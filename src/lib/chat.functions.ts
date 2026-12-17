import { createServerFn } from "@tanstack/react-start";
import { chatInputSchema } from "./chat";

export const completeChat = createServerFn({ method: "POST" })
  .inputValidator(chatInputSchema)
  .handler(async ({ data }) => {
    const { requestCompletion } = await import("./chat.server");
    return requestCompletion(data.messages);
  });
