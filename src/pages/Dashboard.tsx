import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, CheckCircle, LogOut, GraduationCap, Sparkles } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { PageLoading } from "@/components/PageLoading";

interface Workshop {
  id: string;
  title: string;
  slug: string;
  description: string | null;
}

interface Enrollment {
  id: string;
  status: string;
  workshop_id: string;
  workshops: Workshop;
}

const Dashboard = () => {
  const { user, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [enrollRes, workshopRes] = await Promise.all([
        supabase.from("enrollments").select("*, workshops(*)").eq("user_id", user.id),
        supabase.from("workshops").select("*").eq("is_active", true),
      ]);
      if (enrollRes.data) setEnrollments(enrollRes.data as Enrollment[]);
      if (workshopRes.data) setWorkshops(workshopRes.data as Workshop[]);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  if (authLoading || loading) {
    return <PageLoading label="Loading your learning portal…" />;
  }

  const enrolledIds = new Set(enrollments.map((e) => e.workshop_id));
  const availableWorkshops = workshops.filter((w) => !enrolledIds.has(w.id));

  const contactAboutWorkshop = (title: string) => {
    try {
      sessionStorage.setItem("sg:select-service", title);
    } catch {
      // ignore storage failures
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <Link to="/" className="text-foreground">
            <Wordmark
              showMark
              className="font-serif text-xl font-bold tracking-tight"
              accentClassName="text-orange"
            />
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={() => { signOut(); navigate("/"); }}>
              <LogOut className="h-4 w-4 mr-2" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-5xl px-6 py-12 space-y-12">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">Your Learning Portal</h1>
          <p className="text-muted-foreground mt-2">Access your workshops, materials, and track your progress.</p>
        </div>

        <Card className="bg-slate-dark border-transparent">
          <CardContent className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-lg font-bold text-primary-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" /> Ask Your Coach
              </h2>
              <p className="text-primary-foreground/70 mt-1">
                Stuck on something? Ask our AI study assistant for a plain-English answer grounded in your course materials.
              </p>
            </div>
            <Button variant="accent" asChild>
              <Link to="/ask-coach">Ask a Question</Link>
            </Button>
          </CardContent>
        </Card>

        {enrollments.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold font-serif text-foreground flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent" /> My Workshops
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{enrollment.workshops.title}</CardTitle>
                    <CardDescription>{enrollment.workshops.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-accent font-medium flex items-center gap-1">
                        <CheckCircle className="h-4 w-4" /> {enrollment.status}
                      </span>
                      <Button variant="accent" size="sm" asChild>
                        <Link to={`/workshop/${enrollment.workshops.slug}`}>
                          <BookOpen className="h-4 w-4 mr-2" /> Open Materials
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {availableWorkshops.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold font-serif text-foreground">Available Workshops</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {availableWorkshops.map((workshop) => (
                <Card key={workshop.id} className="border-dashed">
                  <CardHeader>
                    <CardTitle className="text-lg">{workshop.title}</CardTitle>
                    <CardDescription>{workshop.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" asChild>
                      <Link
                        to="/#contact"
                        onClick={() => contactAboutWorkshop(workshop.title)}
                      >
                        Contact to Enroll
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {enrollments.length === 0 && availableWorkshops.length === 0 && (
          <div className="text-center py-12 border border-border rounded-lg space-y-4 px-6">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground" aria-hidden="true" />
            <h3 className="text-lg font-semibold font-serif">No workshops yet</h3>
            <p className="text-muted-foreground max-w-[40ch] mx-auto">
              Contact us to get started with your AI training journey.
            </p>
            <Button variant="accent" asChild>
              <Link to="/#contact">Get Started</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
