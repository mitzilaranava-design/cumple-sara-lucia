import { supabase } from "../lib/supabase";

// Mock fallback when Supabase is not configured
const mockConfirm = (nombre) =>
  new Promise((resolve) =>
    setTimeout(
      () => resolve({ id: "mock-" + Date.now(), nombre, evento: "cumple-sara-lucia" }),
      600
    )
  );

export async function confirmarAsistencia(nombre) {
  if (!supabase) return mockConfirm(nombre);

  const { data, error } = await supabase
    .from("rsvp")
    .insert([{
      nombre,
      evento: "cumple-sara-lucia",
      confirmo_at: new Date().toISOString(),
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
