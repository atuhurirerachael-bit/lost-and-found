import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LogOut, Mail, Lock, User as UserIcon, Phone, Hash } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile" }, { name: "description", content: "Your account." }] }),
  component: Profile,
});

type Profile = { id: string; name: string | null; email: string | null; phone: string | null; registration_number: string | null };

function Profile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reg, setReg] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const init = (u: any) => {
      setUser(u ?? null);
      if (u?.id) {
        supabase.from("profiles").select("*").eq("id", u.id).maybeSingle().then(({ data }) => {
          setProfile(data as Profile);
          if (data) {
            setName(data.name ?? "");
            setPhone(data.phone ?? "");
            setReg(data.registration_number ?? "");
          }
        });
      } else {
        setProfile(null);
      }
    };
    supabase.auth.getUser().then(({ data }) => init(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => init(s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup") {
      if (!name || !phone || !reg) return toast.error("Fill all fields");
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: { name, phone, registration_number: reg },
        },
      });
      if (error) return toast.error(error.message);
      // Ensure profile row exists even if trigger didn't run
      if (data.user?.id) {
        await supabase.from("profiles").upsert({
          id: data.user.id, name, email, phone, registration_number: reg,
        });
      }
      toast.success("Account created");
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return toast.error(error.message);
      // Backfill any missing details after login
      if (data.user?.id && (name || phone || reg)) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          email: data.user.email,
          ...(name ? { name } : {}),
          ...(phone ? { phone } : {}),
          ...(reg ? { registration_number: reg } : {}),
        });
      }
      toast.success("Welcome back");
    }
  };

  const saveDetails = async () => {
    if (!user) return;
    const { error } = await supabase.from("profiles").upsert({
      id: user.id, email: user.email, name, phone, registration_number: reg,
    });
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setProfile({ id: user.id, email: user.email ?? null, name, phone, registration_number: reg });
  };

  if (user) {
    return (
      <div className="p-6 pt-10 space-y-5">
        <div className="flex flex-col items-center gap-2">
          <div className="h-20 w-20 rounded-full bg-primary text-primary-foreground grid place-items-center text-2xl font-bold">
            {(profile?.name ?? user.email ?? "?")[0]?.toUpperCase()}
          </div>
          <p className="font-semibold">{profile?.name || user.email}</p>
          <p className="text-xs text-muted-foreground">{user.email}</p>
        </div>

        <div className="space-y-2">
          <InputRow icon={<UserIcon size={18} />} value={name} onChange={setName} placeholder="Full name" />
          <InputRow icon={<Phone size={18} />} value={phone} onChange={setPhone} placeholder="Phone number" type="tel" />
          <InputRow icon={<Hash size={18} />} value={reg} onChange={setReg} placeholder="Registration number" />
        </div>

        <motion.button whileTap={{ scale: 0.98 }} onClick={saveDetails} className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold">
          Update Profile
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => supabase.auth.signOut()}
          className="w-full h-12 rounded-2xl bg-secondary text-foreground font-semibold flex items-center justify-center gap-2"
        >
          <LogOut size={18} /> Sign out
        </motion.button>
      </div>
    );
  }

  return (
    <div className="p-6 pt-10">
      <div className="flex flex-col items-center mb-6">
        <div className="h-16 w-16 rounded-full bg-secondary grid place-items-center mb-3">
          <UserIcon size={26} />
        </div>
        <h1 className="text-xl font-bold">{mode === "signin" ? "Sign in" : "Sign up"}</h1>
      </div>
      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" && (
          <>
            <InputRow icon={<UserIcon size={18} />} value={name} onChange={setName} placeholder="Full name" required />
            <InputRow icon={<Phone size={18} />} value={phone} onChange={setPhone} placeholder="Phone number" type="tel" required />
            <InputRow icon={<Hash size={18} />} value={reg} onChange={setReg} placeholder="Registration number" required />
          </>
        )}
        <InputRow icon={<Mail size={18} />} value={email} onChange={setEmail} placeholder="Email" type="email" required />
        <InputRow icon={<Lock size={18} />} value={password} onChange={setPassword} placeholder="Password" type="password" required minLength={6} />
        <motion.button whileTap={{ scale: 0.98 }} className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold">
          {mode === "signin" ? "Sign in" : "Create account"}
        </motion.button>
        <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="w-full text-xs text-muted-foreground py-2">
          {mode === "signin" ? "New here? Sign up" : "Have an account? Sign in"}
        </button>
      </form>
    </div>
  );
}

function InputRow({ icon, value, onChange, placeholder, type = "text", required, minLength }: {
  icon: React.ReactNode; value: string; onChange: (v: string) => void; placeholder: string;
  type?: string; required?: boolean; minLength?: number;
}) {
  return (
    <div className="flex items-center gap-2 bg-card border border-border rounded-2xl px-3 h-12">
      <span className="text-muted-foreground">{icon}</span>
      <input
        type={type} required={required} minLength={minLength}
        value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-sm"
      />
    </div>
  );
}
