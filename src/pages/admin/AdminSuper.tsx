import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  BookOpen,
  Users,
  Upload,
  RotateCcw,
  Save,
  ShieldCheck,
  ImageOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useSuperAdmin } from "@/hooks/useSuperAdmin";
import { useSiteSettings, saveSiteSettings } from "@/lib/siteSettings";
import { brandingDefaults, type Branding } from "@/lib/branding";
import { imageryDefaults, uploadBrandImage, normalizeImageUrl, type Imagery } from "@/lib/imagery";
import {
  applyTheme,
  resetAppliedTheme,
  themeFallbacks as themeDefaults,
  SERIF_FONTS,
  SANS_FONTS,
  type ThemeSettings,
} from "@/lib/theme";
import heroImage from "@/assets/hero-image.jpg";

const COLOR_FIELDS: { key: keyof ThemeSettings; label: string; hint: string }[] = [
  { key: "accent", label: "Accent colour", hint: "Buttons, links and highlights" },
  { key: "dark", label: "Dark sections", hint: "Background of the dark bands" },
  { key: "warm", label: "Warm sections", hint: "Background of the light bands" },
];

const AdminSuper = () => {
  const { isSuperAdmin, loading, user } = useSuperAdmin();
  const { toast } = useToast();

  // --- Branding ---
  const savedBranding = useSiteSettings<Branding>("branding", brandingDefaults);
  const [branding, setBranding] = useState<Branding>(savedBranding);
  const [brandingDirty, setBrandingDirty] = useState(false);
  const [savingBranding, setSavingBranding] = useState(false);

  // --- Imagery ---
  const savedImagery = useSiteSettings<Imagery>("imagery", imageryDefaults);
  const [imagery, setImagery] = useState<Imagery>(savedImagery);
  const [imageryDirty, setImageryDirty] = useState(false);
  const [savingImagery, setSavingImagery] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // --- Theming ---
  const savedTheme = useSiteSettings<ThemeSettings>("theme", themeDefaults);
  const [theme, setTheme] = useState<ThemeSettings>(savedTheme);
  const [themeDirty, setThemeDirty] = useState(false);
  const [savingTheme, setSavingTheme] = useState(false);

  useEffect(() => {
    if (!brandingDirty) setBranding(savedBranding);
  }, [savedBranding, brandingDirty]);

  useEffect(() => {
    if (!imageryDirty) setImagery(savedImagery);
  }, [savedImagery, imageryDirty]);

  useEffect(() => {
    if (!themeDirty) setTheme(savedTheme);
  }, [savedTheme, themeDirty]);

  if (loading) {
    return <p className="text-muted-foreground">Checking access…</p>;
  }

  if (!isSuperAdmin) {
    return (
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-accent" />
            This area is limited to the owner
          </CardTitle>
          <CardDescription>
            Your account does not have access to branding, imagery and theming settings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" asChild>
            <Link to="/admin">Back to the admin dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const heroPreview = imagery.hero_image_url?.trim() ? imagery.hero_image_url.trim() : heroImage;

  const saveBranding = async () => {
    setSavingBranding(true);
    try {
      await saveSiteSettings("branding", branding);
      setBrandingDirty(false);
      toast({ title: "Branding saved", description: "The site now shows these details." });
    } catch (e: any) {
      toast({
        title: "Could not save branding",
        description: e?.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSavingBranding(false);
    }
  };

  const saveImagery = async () => {
    setSavingImagery(true);
    try {
      await saveSiteSettings("imagery", {
        hero_image_url: imagery.hero_image_url?.trim() || "",
        hero_alt: imagery.hero_alt?.trim() || imageryDefaults.hero_alt,
      });
      setImageryDirty(false);
      toast({ title: "Picture saved", description: "The homepage now uses it." });
    } catch (e: any) {
      toast({
        title: "Could not save the picture",
        description: e?.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSavingImagery(false);
    }
  };

  const saveTheme = async () => {
    setSavingTheme(true);
    try {
      await saveSiteSettings("theme", theme);
      applyTheme(theme);
      setThemeDirty(false);
      toast({ title: "Colours and fonts saved" });
    } catch (e: any) {
      toast({
        title: "Could not save the theme",
        description: e?.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSavingTheme(false);
    }
  };

  const onPickFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadBrandImage(file);
      setImagery((prev) => ({ ...prev, hero_image_url: url }));
      setImageryDirty(true);
      toast({ title: "Picture uploaded", description: "Press Save to put it on the site." });
    } catch (e: any) {
      toast({
        title: "Upload failed",
        description: e?.message || "Please try a different picture.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const onUseUrl = () => {
    try {
      const url = normalizeImageUrl(imagery.hero_image_url || "");
      setImagery((prev) => ({ ...prev, hero_image_url: url }));
      setImageryDirty(true);
      toast({ title: "Address accepted", description: "Press Save to put it on the site." });
    } catch (e: any) {
      toast({ title: "That address does not look right", description: e.message, variant: "destructive" });
    }
  };

  const changeTheme = (patch: Partial<ThemeSettings>) => {
    const next = { ...theme, ...patch };
    setTheme(next);
    setThemeDirty(true);
    applyTheme(next);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold font-serif text-foreground">Owner area</h1>
        <p className="text-sm text-muted-foreground">
          Only your account can change branding, pictures, colours and fonts. Changes apply to the
          live site as soon as you save them.
        </p>
      </div>

      <Card>
        <CardContent className="py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Signed in as <span className="font-medium text-foreground">{user?.email}</span> — the
            only account with access here.
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            <ShieldCheck className="h-3.5 w-3.5" /> Super admin
          </span>
        </CardContent>
      </Card>

      <Tabs defaultValue="branding">
        <TabsList>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="imagery">Imagery</TabsTrigger>
          <TabsTrigger value="theming">Theming</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
        </TabsList>

        {/* ---------------- Branding ---------------- */}
        <TabsContent value="branding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Name and contact details</CardTitle>
              <CardDescription>
                Used in the header, footer and the email and call buttons across the site.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="site-name">Site name</Label>
                  <Input
                    id="site-name"
                    value={branding.site_name}
                    onChange={(e) => {
                      setBranding({ ...branding, site_name: e.target.value });
                      setBrandingDirty(true);
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accent-word">Word shown in your accent colour</Label>
                  <Input
                    id="accent-word"
                    value={branding.accent_word}
                    onChange={(e) => {
                      setBranding({ ...branding, accent_word: e.target.value });
                      setBrandingDirty(true);
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={branding.tagline}
                  onChange={(e) => {
                    setBranding({ ...branding, tagline: e.target.value });
                    setBrandingDirty(true);
                  }}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Contact email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={branding.email}
                    onChange={(e) => {
                      setBranding({ ...branding, email: e.target.value });
                      setBrandingDirty(true);
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input
                    id="phone"
                    value={branding.phone}
                    onChange={(e) => {
                      setBranding({ ...branding, phone: e.target.value });
                      setBrandingDirty(true);
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="accent" onClick={saveBranding} disabled={savingBranding}>
                  <Save className="h-4 w-4 mr-2" />
                  {savingBranding ? "Saving…" : "Save branding"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setBranding(brandingDefaults);
                    setBrandingDirty(true);
                  }}
                >
                  <RotateCcw className="h-4 w-4 mr-2" /> Restore defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Imagery ---------------- */}
        <TabsContent value="imagery" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Homepage picture</CardTitle>
              <CardDescription>
                Upload a new picture, or point to one already hosted elsewhere.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="overflow-hidden rounded-lg border border-border">
                <img
                  src={heroPreview}
                  alt={imagery.hero_alt || imageryDefaults.hero_alt}
                  className="h-56 w-full object-cover"
                />
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onPickFile(e.target.files?.[0])}
              />

              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => fileRef.current?.click()} disabled={uploading}>
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? "Uploading…" : "Upload a picture"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setImagery({ ...imagery, hero_image_url: "" });
                    setImageryDirty(true);
                  }}
                >
                  <ImageOff className="h-4 w-4 mr-2" /> Use the original picture
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hero-url">Or paste a picture address</Label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    id="hero-url"
                    placeholder="https://…"
                    value={imagery.hero_image_url}
                    onChange={(e) => {
                      setImagery({ ...imagery, hero_image_url: e.target.value });
                      setImageryDirty(true);
                    }}
                  />
                  <Button variant="outline" onClick={onUseUrl} className="shrink-0">
                    Use this address
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hero-alt">Describe the picture (for screen readers)</Label>
                <Input
                  id="hero-alt"
                  value={imagery.hero_alt}
                  onChange={(e) => {
                    setImagery({ ...imagery, hero_alt: e.target.value });
                    setImageryDirty(true);
                  }}
                />
              </div>

              <Button variant="accent" onClick={saveImagery} disabled={savingImagery}>
                <Save className="h-4 w-4 mr-2" />
                {savingImagery ? "Saving…" : "Save picture"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Theming ---------------- */}
        <TabsContent value="theming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Colours and fonts</CardTitle>
              <CardDescription>
                Changes show up straight away so you can judge them before saving.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid sm:grid-cols-3 gap-4">
                {COLOR_FIELDS.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <Label htmlFor={field.key}>{field.label}</Label>
                    <div className="flex items-center gap-2">
                      <input
                        id={field.key}
                        type="color"
                        value={(theme as any)[field.key]}
                        onChange={(e) => changeTheme({ [field.key]: e.target.value })}
                        className="h-10 w-14 cursor-pointer rounded border border-border bg-card p-1"
                      />
                      <Input
                        value={(theme as any)[field.key]}
                        onChange={(e) => changeTheme({ [field.key]: e.target.value })}
                        className="font-mono text-sm"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">{field.hint}</p>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Headline font</Label>
                  <Select
                    value={theme.serif_font}
                    onValueChange={(v) => changeTheme({ serif_font: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a font" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERIF_FONTS.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Body font</Label>
                  <Select value={theme.sans_font} onValueChange={(v) => changeTheme({ sans_font: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a font" />
                    </SelectTrigger>
                    <SelectContent>
                      {SANS_FONTS.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-warm p-5">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  A sample headline
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  This is how body text looks with your choices applied.
                </p>
                <Button variant="accent" size="sm" className="mt-3">
                  Sample button
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="accent" onClick={saveTheme} disabled={savingTheme}>
                  <Save className="h-4 w-4 mr-2" />
                  {savingTheme ? "Saving…" : "Save colours and fonts"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setTheme(themeDefaults);
                    setThemeDirty(true);
                    resetAppliedTheme();
                    applyTheme(themeDefaults);
                  }}
                >
                  <RotateCcw className="h-4 w-4 mr-2" /> Restore site defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Content ---------------- */}
        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Where the words live</CardTitle>
              <CardDescription>
                Page text, questions and answers, and workshop material are managed in the admin
                tools below.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Link
                to="/admin/content"
                className="flex items-start gap-3 rounded-lg border border-border p-4 transition-colors hover:border-accent"
              >
                <FileText className="h-4 w-4 mt-0.5 text-accent" />
                <span>
                  <span className="block text-sm font-semibold text-foreground">Site content</span>
                  <span className="block text-xs text-muted-foreground">
                    Headlines, sections, questions and answers, footer text.
                  </span>
                </span>
              </Link>
              <Link
                to="/admin/workshops"
                className="flex items-start gap-3 rounded-lg border border-border p-4 transition-colors hover:border-accent"
              >
                <BookOpen className="h-4 w-4 mt-0.5 text-accent" />
                <span>
                  <span className="block text-sm font-semibold text-foreground">
                    Workshops and materials
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    Courses, prices, checklists, study guides and quizzes.
                  </span>
                </span>
              </Link>
              <Link
                to="/admin/students"
                className="flex items-start gap-3 rounded-lg border border-border p-4 transition-colors hover:border-accent"
              >
                <Users className="h-4 w-4 mt-0.5 text-accent" />
                <span>
                  <span className="block text-sm font-semibold text-foreground">
                    Students and leads
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    Registered accounts, enrolments and Starter Kit sign-ups.
                  </span>
                </span>
              </Link>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSuper;
