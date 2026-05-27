import { supabase } from "@/integrations/supabase/client";

export type Item = {
  id: string;
  type: "lost" | "found";
  title: string;
  category: string;
  location: string | null;
  description: string | null;
  image_url: string | null;
  status: string;
  created_at: string;
  user_id?: string | null;
  owner_name?: string | null;
  owner_phone?: string | null;
  owner_reg?: string | null;
};

export async function fetchItems(type?: "lost" | "found"): Promise<Item[]> {
  let q = supabase.from("items").select("*").order("created_at", { ascending: false });
  if (type) q = q.eq("type", type);
  const { data, error } = await q;
  if (error) throw error;
  if (!data || data.length === 0) return [];

  const userIds = [...new Set(data.map((d) => d.user_id).filter(Boolean) as string[])];
  let profileMap: Record<string, { name: string | null; phone: string | null; registration_number: string | null }> = {};
  if (userIds.length) {
    const { data: profs } = await supabase
      .from("profiles")
      .select("id, name, phone, registration_number")
      .in("id", userIds);
    for (const p of profs ?? []) {
      profileMap[p.id] = { name: p.name, phone: p.phone, registration_number: p.registration_number };
    }
  }

  return data.map((d) => ({
    ...d,
    owner_name: d.user_id ? profileMap[d.user_id]?.name ?? null : null,
    owner_phone: d.user_id ? profileMap[d.user_id]?.phone ?? null : null,
    owner_reg: d.user_id ? profileMap[d.user_id]?.registration_number ?? null : null,
  })) as Item[];
}
