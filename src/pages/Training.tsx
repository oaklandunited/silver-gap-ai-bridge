import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, PlayCircle, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCourse, trainingCourses, type Lesson } from "@/data/trainingCourses";

const SlideViewer = ({ lesson }: { lesson: Lesson }) => {
  const [i, setI] = useState(0);
  const s = lesson.slides[Math.min(i, lesson.slides.length - 1)];
  return (
    <div className="space-y-4">
      <div className="aspect-video rounded-lg bg-slate-dark text-primary-foreground p-8 md:p-12 flex flex-col justify-center" aria-live="polite">
        <p className="text-sm text-accent font-semibold mb-3">Slide {i + 1} of {lesson.slides.length}</p>
        <h3 className="text-2xl md:text-3xl font-bold mb-6">{s.title}</h3>
        <ul className="space-y-2 text-lg list-disc pl-6">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}><ChevronLeft className="h-4 w-4 mr-1" />Previous slide</Button>
        <Button variant="outline" onClick={() => setI((n) => Math.min(lesson.slides.length - 1, n + 1))} disabled={i === lesson.slides.length - 1}>Next slide<ChevronRight className="h-4 w-4 ml-1" /></Button>
      </div>
    </div>
  );
};

const Training = () => {
  const { slug } = useParams();
  const course = getCourse(slug);
  const [params, setParams] = useSearchParams();

  if (!course) {
    return (
      <>
        <Header />
        <main className="section-padding pt-32 text-center space-y-4">
          <h1 className="text-3xl font-bold">Course not found</h1>
          <Link to="/#curriculum" className="text-accent underline">Back to the curriculum</Link>
        </main>
      </>
    );
  }

  const idx = Math.min(Math.max(parseInt(params.get("lesson") || "1", 10) || 1, 1), course.lessons.length) - 1;
  const lesson = course.lessons[idx];
  const tab = params.get("view") || "video";
  const setP = (k: string, v: string) => setParams((p) => { const n = new URLSearchParams(p); n.set(k, v); return n; });

  return (
    <>
      <Header />
      <main>
        <section className="bg-slate-dark text-primary-foreground px-6 pt-32 pb-14 md:px-12 lg:px-20">
          <div className="container mx-auto max-w-5xl space-y-4">
            <Link to="/#curriculum" className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground"><ArrowLeft className="h-4 w-4 mr-1" />All courses</Link>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{course.provider}</p>
            <h1 className="text-4xl md:text-5xl font-bold">{course.name}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-[60ch]">{course.summary}</p>
            <p className="text-base text-primary-foreground/65">{course.audience}</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container mx-auto max-w-5xl grid lg:grid-cols-[260px_1fr] gap-10">
            <nav aria-label="Lessons">
              <ol className="space-y-2">
                {course.lessons.map((l, n) => (
                  <li key={l.title}>
                    <button onClick={() => setP("lesson", String(n + 1))} aria-current={n === idx ? "true" : undefined}
                      className={`w-full text-left rounded-md p-3 border transition-colors ${n === idx ? "border-accent bg-accent/10" : "border-border hover:bg-muted"}`}>
                      <span className="block text-sm text-muted-foreground">Lesson {n + 1} · {l.duration}</span>
                      <span className="font-semibold">{l.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-6 min-w-0">
              <div>
                <p className="text-sm text-accent font-semibold">Lesson {idx + 1}</p>
                <h2 className="text-3xl font-bold">{lesson.title}</h2>
                <p className="flex items-center gap-1 text-muted-foreground mt-1"><Clock className="h-4 w-4" />{lesson.duration}</p>
              </div>

              <Tabs value={tab} onValueChange={(v) => setP("view", v)}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="video">Video</TabsTrigger>
                  <TabsTrigger value="slides">Slides</TabsTrigger>
                  <TabsTrigger value="plan">Lesson plan</TabsTrigger>
                </TabsList>

                <TabsContent value="video" className="space-y-5 pt-4">
                  {lesson.videoUrl ? (
                    <div className="aspect-video rounded-lg overflow-hidden">
                      <iframe src={lesson.videoUrl} title={lesson.title} className="w-full h-full" allowFullScreen />
                    </div>
                  ) : (
                    <div className="aspect-video rounded-lg bg-muted flex flex-col items-center justify-center text-center p-6 gap-3">
                      <PlayCircle className="h-14 w-14 text-accent" />
                      <p className="font-semibold">Video recording coming soon</p>
                      <p className="text-muted-foreground max-w-[45ch]">Use the slides and lesson plan below in the meantime.</p>
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold mb-3">Chapters</h3>
                    <ul className="divide-y divide-border border-y border-border">
                      {lesson.videoChapters.map((c) => (
                        <li key={c.time} className="flex gap-4 py-3"><span className="text-accent font-semibold w-14">{c.time}</span>{c.label}</li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="slides" className="pt-4"><SlideViewer key={`${course.slug}-${idx}`} lesson={lesson} /></TabsContent>

                <TabsContent value="plan" className="space-y-6 pt-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">By the end you will</h3>
                    <ul className="list-disc pl-6 space-y-1">{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Steps</h3>
                    <ol className="list-decimal pl-6 space-y-1">{lesson.plan.map((s) => <li key={s}>{s}</li>)}</ol>
                  </div>
                  <div className="rounded-lg border-l-4 border-orange bg-warm p-5">
                    <h3 className="text-xl font-bold mb-1">Practice exercise</h3>
                    <p>{lesson.exercise}</p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-between pt-4 border-t border-border">
                <Button variant="ghost" disabled={idx === 0} onClick={() => setP("lesson", String(idx))}><ChevronLeft className="h-4 w-4 mr-1" />Previous lesson</Button>
                <Button variant="accent" disabled={idx === course.lessons.length - 1} onClick={() => setP("lesson", String(idx + 2))}>Next lesson<ChevronRight className="h-4 w-4 ml-1" /></Button>
              </div>
              <p className="text-muted-foreground">Enrolled? Your checklists and quizzes are in the <Link to={`/workshop/${course.slug}`} className="text-accent underline">workshop portal</Link>.</p>
              <div className="pt-4 border-t border-border space-y-2">
                <p className="text-sm font-semibold text-foreground">Other platform courses</p>
                <div className="flex flex-wrap gap-2">
                  {trainingCourses.filter((c) => c.slug !== course.slug).map((c) => (
                    <Button key={c.slug} variant="outline" size="sm" asChild>
                      <Link to={`/training/${c.slug}`}>{c.name}</Link>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <ContactCTA title="Questions about this course?" body="Reach out for team pricing or help choosing the right platform." />
      </main>
      <Footer />
    </>
  );
};


export default Training;
