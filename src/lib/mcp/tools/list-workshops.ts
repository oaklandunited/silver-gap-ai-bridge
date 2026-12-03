import { defineTool } from "@lovable.dev/mcp-js";
import { supabaseForUser } from "../supabase";
export default defineTool({
  name: "list_workshops", title: "List workshops", description: "List available workshops with descriptions and prices.",
  inputSchema: {}, annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async (_, ctx) => {
    const db = await supabaseForUser(ctx);
    const { data, error } = await db.from("workshops").select("id,title,slug,description,price_cents").eq("is_active", true).order("title").limit(30);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data ?? []) }] };
  },
});
