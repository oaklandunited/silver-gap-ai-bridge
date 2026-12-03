import { defineTool } from "@lovable.dev/mcp-js";
import { supabaseForUser } from "../supabase";
export default defineTool({
  name: "list_my_enrollments", title: "My workshop enrollments", description: "Read the signed-in student's workshop enrollments and status.",
  inputSchema: {}, annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async (_, ctx) => {
    const userId = ctx.getUserId();
    if (!userId) return { content: [{ type: "text", text: "Sign in required" }], isError: true };
    const db = await supabaseForUser(ctx);
    const { data, error } = await db.from("enrollments").select("id,workshop_id,status,enrolled_at,expires_at,workshops(title,slug)").eq("user_id", userId).order("enrolled_at", { ascending: false }).limit(50);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data ?? []) }] };
  },
});
