import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  created_at: string;
}

interface Enrollment {
  id: string;
  user_id: string;
  workshop_id: string;
  status: string;
  enrolled_at: string;
  workshops: { title: string };
  profiles: { full_name: string | null };
}

const sanitizeCsvCell = (value: unknown): string => {
  const str = String(value ?? "");
  const safe = /^[\s]*[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
};

const downloadCSV = (rows: Record<string, any>[], filename: string) => {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => sanitizeCsvCell(r[h])).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const AdminStudents = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetch = async () => {
      const [{ data: profs }, { data: enrs }] = await Promise.all([
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("enrollments").select("*, workshops(title)").order("enrolled_at", { ascending: false }),
      ]);
      if (profs) setProfiles(profs);
      if (enrs) setEnrollments(enrs as any);
      setLoading(false);
    };
    fetch();
  }, []);

  // Build a map of user_id to profile name
  const profileMap = new Map(profiles.map((p) => [p.user_id, p.full_name]));

  const exportAllUsers = () => {
    const rows = profiles.map((p) => ({
      user_id: p.user_id,
      full_name: p.full_name ?? "",
      signed_up: p.created_at,
    }));
    downloadCSV(rows, "all-users.csv");
    toast({ title: `Exported ${rows.length} users` });
  };

  const exportEnrollments = () => {
    const rows = enrollments.map((e) => ({
      user_id: e.user_id,
      full_name: profileMap.get(e.user_id) ?? "",
      workshop: e.workshops?.title ?? "",
      status: e.status,
      enrolled_at: e.enrolled_at,
    }));
    downloadCSV(rows, "enrollments.csv");
    toast({ title: `Exported ${rows.length} enrollments` });
  };

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-serif text-foreground">Students</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportAllUsers}>
            <Download className="h-4 w-4 mr-2" /> All Users CSV
          </Button>
          <Button variant="outline" size="sm" onClick={exportEnrollments}>
            <Download className="h-4 w-4 mr-2" /> Enrollments CSV
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold font-serif text-foreground flex items-center gap-2">
          <Users className="h-5 w-5 text-accent" /> All Users ({profiles.length})
        </h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr className="text-left">
                    <th className="p-3 font-medium text-muted-foreground">Name</th>
                    <th className="p-3 font-medium text-muted-foreground">User ID</th>
                    <th className="p-3 font-medium text-muted-foreground">Signed Up</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="p-3 text-foreground">{p.full_name || "—"}</td>
                      <td className="p-3 text-muted-foreground font-mono text-xs">{p.user_id.slice(0, 8)}...</td>
                      <td className="p-3 text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold font-serif text-foreground">Enrollments ({enrollments.length})</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr className="text-left">
                    <th className="p-3 font-medium text-muted-foreground">Student</th>
                    <th className="p-3 font-medium text-muted-foreground">Workshop</th>
                    <th className="p-3 font-medium text-muted-foreground">Status</th>
                    <th className="p-3 font-medium text-muted-foreground">Enrolled</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((e) => (
                    <tr key={e.id} className="border-b border-border last:border-0">
                      <td className="p-3 text-foreground">{profileMap.get(e.user_id) || "—"}</td>
                      <td className="p-3 text-foreground">{e.workshops?.title}</td>
                      <td className="p-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${e.status === "active" ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"}`}>
                          {e.status}
                        </span>
                      </td>
                      <td className="p-3 text-muted-foreground">{new Date(e.enrolled_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminStudents;
