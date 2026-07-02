/**
 * API de pases por invitado (detalle de grupo)
 *
 * SQL — Ejecutar en Supabase Dashboard antes de usar:
 * ─────────────────────────────────────────────────────────────
 * -- 1. Columna de vehículos en la tabla principal
 * ALTER TABLE invitados_cumple
 *   ADD COLUMN IF NOT EXISTS vehiculos INTEGER DEFAULT 0;
 *
 * -- 2. Tabla de personas por invitación
 * CREATE TABLE IF NOT EXISTS pases_detalle (
 *   id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   invitado_id  UUID NOT NULL REFERENCES invitados_cumple(id) ON DELETE CASCADE,
 *   nombre       TEXT NOT NULL,
 *   tipo         TEXT NOT NULL
 *                CHECK (tipo IN ('adulto_hombre','adulto_mujer','nino','nina')),
 *   created_at   TIMESTAMPTZ DEFAULT now()
 * );
 *
 * -- 3. RLS
 * ALTER TABLE pases_detalle ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "read pases"   ON pases_detalle FOR SELECT USING (true);
 * CREATE POLICY "insert pases" ON pases_detalle FOR INSERT WITH CHECK (true);
 * CREATE POLICY "delete pases" ON pases_detalle FOR DELETE USING (true);
 * ─────────────────────────────────────────────────────────────
 */

import { supabase } from "../lib/supabase";

// Mock: { [invitadoId]: [{ nombre, tipo }] }
const MOCK_PASES = {};

export async function getAllPases() {
  if (supabase) {
    const { data, error } = await supabase
      .from("pases_detalle")
      .select("*")
      .order("created_at");
    if (error) throw new Error(error.message);
    return data ?? [];
  }
  await new Promise((r) => setTimeout(r, 200));
  return Object.entries(MOCK_PASES).flatMap(([invitado_id, pases]) =>
    pases.map((p) => ({ ...p, invitado_id }))
  );
}

export async function guardarGrupo(invitadoId, { vehiculos, personas }) {
  if (supabase) {
    const { error: updError } = await supabase
      .from("invitados_cumple")
      .update({ vehiculos: Number(vehiculos) })
      .eq("id", invitadoId);
    if (updError) throw new Error(updError.message);

    const { error: delError } = await supabase
      .from("pases_detalle")
      .delete()
      .eq("invitado_id", invitadoId);
    if (delError) throw new Error(delError.message);

    if (personas.length > 0) {
      const { error: insError } = await supabase
        .from("pases_detalle")
        .insert(
          personas.map(({ nombre, tipo }) => ({ invitado_id: invitadoId, nombre, tipo }))
        );
      if (insError) throw new Error(insError.message);
    }
    return { ok: true };
  }

  await new Promise((r) => setTimeout(r, 300));
  MOCK_PASES[invitadoId] = personas.map(({ nombre, tipo }) => ({ nombre, tipo }));
  return { ok: true };
}
