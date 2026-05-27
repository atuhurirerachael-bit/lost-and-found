import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/ImageUploader";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/add")({
  head: () => ({ meta: [{ title: "Report Item" }, { name: "description", content: "Report a lost or found item." }] }),
  component: AddItem,
});

const CATEGORIES = ["Electronics", "Documents", "Bags", "Keys", "Accessories", "Stationery", "Misc"];

function AddItem() {
  const nav = useNavigate();
  const [type, setType] = useState<"lost" | "found">("lost");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return toast.error("Add a title");
    setSaving(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData.user?.id;
      if (!uid) {
        toast.error("Sign in to post");
        nav({ to: "/profile" });
        return;
      }
      let image_url: string | null = null;
      if (file) {
        const fileId = createUploadId();
        const path = `${uid}/${fileId}-${file.name}`;
        const up = await supabase.storage.from("item-images").upload(path, file, { upsert: false });
        if (up.error) throw up.error;
        image_url = supabase.storage.from("item-images").getPublicUrl(path).data.publicUrl;
      }
      const { error } = await supabase.from("items").insert({
        user_id: uid, type, title, category, location, description, image_url,
      });
      if (error) throw error;
      toast.success("Posted");
      nav({ to: "/" });
    } catch (err: any) {
      toast.error(err.message ?? "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => nav({ to: "/" })} className="h-9 w-9 grid place-items-center rounded-full bg-secondary">
          <ChevronLeft size={20} />
        </button>
        <h1 className="font-semibold">Report</h1>
      </header>

      <form onSubmit={submit} className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-2 p-1 bg-secondary rounded-2xl">
          {(["lost", "found"] as const).map((t) => (
            <motion.button
              key={t}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setType(t)}
              className={`h-10 rounded-xl text-sm font-semibold capitalize ${
                type === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {t}
            </motion.button>
          ))}
        </div>

        <ImageUploader value={file} onChange={setFile} />

        <Field label="Title">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="e.g. Black HP Laptop" />
        </Field>

        <Field label="Category">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Location">
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="input" placeholder="e.g. Library" />
        </Field>

        <Field label="Description">
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="input resize-none" />
        </Field>

        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={saving}
          className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold disabled:opacity-60"
        >
          {saving ? "Posting…" : "Post"}
        </motion.button>
      </form>

      <style>{`.input{width:100%;height:44px;padding:0 14px;border-radius:14px;background:var(--card);border:1px solid var(--border);font-size:14px;outline:none}textarea.input{padding:10px 14px;height:auto}.input:focus{border-color:var(--primary)}`}</style>
    </div>
  );
}

function createUploadId() {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground ml-1">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
