import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";
export default defineTool({
  name: "read_workshop_materials", title: "Read workshop materials", description: "Read lesson materials for a workshop allowed by the caller's enrollment or admin permissions.",
  inputSchema: { workshop_id: z.string().uuid().describe("Workshop ID from list_workshops or list_my_enrollments.") }, annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ workshop_id }, ctx) => {
    const db = await supabaseForUser(ctx);
    const { data, error } = await db.from("training_materials").select("id,title,type,content").eq("workshop_id", workshop_id).order("sort_order").limit(30);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data ?? []) }] };
  },
});
