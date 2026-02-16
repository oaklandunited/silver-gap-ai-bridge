import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, GraduationCap, FileText } from "lucide-react";

const AdminOverview = () => {
  const [stats, setStats] = useState({ workshops: 0, students: 0, enrollments: 0, materials: 0 });

  useEffect(() => {
    const fetch = async () => {
      const [ws, profiles, enroll, mats] = await Promise.all([
        supabase.from("workshops").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("enrollments").select("id", { count: "exact", head: true }),
        supabase.from("training_materials").select("id", { count: "exact", head: true }),
      ]);
      setStats({
        workshops: ws.count ?? 0,
        students: profiles.count ?? 0,
        enrollments: enroll.count ?? 0,
        materials: mats.count ?? 0,
      });
    };
    fetch();
  }, []);

  const cards = [
    { label: "Workshops", value: stats.workshops, icon: BookOpen },
    { label: "Students", value: stats.students, icon: Users },
    { label: "Enrollments", value: stats.enrollments, icon: GraduationCap },
    { label: "Materials", value: stats.materials, icon: FileText },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold font-serif text-foreground">Dashboard Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
              <c.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold font-serif text-foreground">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminOverview;
