/**
 * API de invitados — Supabase
 * Sin .env: usa mock. Con .env configurado: usa Supabase real.
 *
 * SUPABASE RLS — Ejecutar en SQL Editor:
 * ─────────────────────────────────────────────────────────────
 * ALTER TABLE invitados_cumple ENABLE ROW LEVEL SECURITY;
 *
 * -- Leer registro por ID
 * CREATE POLICY "leer por id" ON invitados_cumple
 *   FOR SELECT USING (true);
 *
 * -- Actualizar solo campos de confirmación
 * CREATE POLICY "confirmar propio" ON invitados_cumple
 *   FOR UPDATE USING (true) WITH CHECK (true);
 *
 * -- INSERT/DELETE (requieren service_role — ejecutar en Supabase Dashboard):
 * CREATE POLICY "admin insert" ON invitados_cumple
 *   FOR INSERT WITH CHECK (auth.role() = 'service_role');
 *
 * CREATE POLICY "admin delete" ON invitados_cumple
 *   FOR DELETE USING (auth.role() = 'service_role');
 * ─────────────────────────────────────────────────────────────
 */

import { supabase } from "../lib/supabase";

// Mock data — realistic UUIDs, same structure as production
const MOCK_GUESTS = {
  "aaa11111-0000-0000-0000-000000000001": {
    id: "aaa11111-0000-0000-0000-000000000001",
    nombre: "Ana García",
    celular: "+521234567890",
    num_invitados: 2,
    num_confirmados: 0,
    confirmado: false,
    no_asiste: false,
    auto_confirmado: false,
    recordatorios_enviados: 0,
    ultimo_recordatorio: null,
    invitacion_enviada: false,
    invitacion_leida: false,
  },
  "bbb22222-0000-0000-0000-000000000002": {
    id: "bbb22222-0000-0000-0000-000000000002",
    nombre: "Carlos López",
    celular: "+529876543210",
    num_invitados: 4,
    num_confirmados: 0,
    confirmado: false,
    no_asiste: false,
    auto_confirmado: false,
    recordatorios_enviados: 0,
    ultimo_recordatorio: null,
    invitacion_enviada: false,
    invitacion_leida: false,
  },
};

export async function getGuest(id) {
  if (supabase) {
    const { data, error } = await supabase
      .from("invitados_cumple")
      .select("*")
      .eq("id", id)
      .single();
    if (error) return null;
    return data;
  }
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_GUESTS[id] || null;
}

export async function getAllGuests() {
  if (supabase) {
    const { data, error } = await supabase
      .from("invitados_cumple")
      .select("*")
      .order("nombre");
    if (error) throw new Error(error.message);
    return data;
  }
  await new Promise((r) => setTimeout(r, 300));
  return Object.values(MOCK_GUESTS);
}

export async function confirmarAsistencia(id, numConfirmados) {
  if (supabase) {
    const { error } = await supabase
      .from("invitados_cumple")
      .update({ confirmado: true, num_confirmados: numConfirmados })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  await new Promise((r) => setTimeout(r, 500));
  if (MOCK_GUESTS[id]) {
    MOCK_GUESTS[id].confirmado = true;
    MOCK_GUESTS[id].num_confirmados = numConfirmados;
  }
  return { ok: true };
}

export async function marcarNoAsiste(id) {
  if (supabase) {
    const { error } = await supabase
      .from("invitados_cumple")
      .update({ no_asiste: true })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  await new Promise((r) => setTimeout(r, 400));
  if (MOCK_GUESTS[id]) MOCK_GUESTS[id].no_asiste = true;
  return { ok: true };
}

export async function marcarInvitacionLeida(id) {
  if (supabase) {
    const { error } = await supabase
      .from("invitados_cumple")
      .update({ invitacion_leida: true })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  if (MOCK_GUESTS[id]) MOCK_GUESTS[id].invitacion_leida = true;
  return { ok: true };
}

export async function marcarInvitacionEnviada(id) {
  if (supabase) {
    const { error } = await supabase
      .from("invitados_cumple")
      .update({ invitacion_enviada: true })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  await new Promise((r) => setTimeout(r, 300));
  if (MOCK_GUESTS[id]) MOCK_GUESTS[id].invitacion_enviada = true;
  return { ok: true };
}

export async function autoConfirmar(id) {
  if (supabase) {
    const { data: current, error: fetchError } = await supabase
      .from("invitados_cumple")
      .select("num_invitados")
      .eq("id", id)
      .single();
    if (fetchError) throw new Error(fetchError.message);
    const { error } = await supabase
      .from("invitados_cumple")
      .update({
        confirmado: true,
        auto_confirmado: true,
        num_confirmados: current.num_invitados,
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  await new Promise((r) => setTimeout(r, 400));
  if (MOCK_GUESTS[id]) {
    MOCK_GUESTS[id].confirmado = true;
    MOCK_GUESTS[id].auto_confirmado = true;
    MOCK_GUESTS[id].num_confirmados = MOCK_GUESTS[id].num_invitados;
  }
  return { ok: true };
}

export async function marcarRecordatorio(id) {
  if (supabase) {
    const { data: current, error: fetchError } = await supabase
      .from("invitados_cumple")
      .select("recordatorios_enviados")
      .eq("id", id)
      .single();
    if (fetchError) throw new Error(fetchError.message);
    const { error } = await supabase
      .from("invitados_cumple")
      .update({
        recordatorios_enviados: (current.recordatorios_enviados ?? 0) + 1,
        ultimo_recordatorio: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  if (MOCK_GUESTS[id]) {
    MOCK_GUESTS[id].recordatorios_enviados += 1;
    MOCK_GUESTS[id].ultimo_recordatorio = new Date().toISOString();
  }
  return { ok: true };
}

export async function crearInvitado({ nombre, celular, num_invitados }) {
  if (supabase) {
    const { data, error } = await supabase
      .from("invitados_cumple")
      .insert({ nombre, celular: celular || null, num_invitados: Number(num_invitados) })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }
  await new Promise((r) => setTimeout(r, 300));
  const id = crypto.randomUUID();
  const nuevo = {
    id,
    nombre,
    celular: celular || null,
    num_invitados: Number(num_invitados),
    num_confirmados: 0,
    confirmado: false,
    no_asiste: false,
    auto_confirmado: false,
    recordatorios_enviados: 0,
    ultimo_recordatorio: null,
    invitacion_enviada: false,
    invitacion_leida: false,
  };
  MOCK_GUESTS[id] = nuevo;
  return nuevo;
}

export async function editarInvitado(id, { nombre, celular, num_invitados }) {
  if (supabase) {
    const { data, error } = await supabase
      .from("invitados_cumple")
      .update({ nombre, celular: celular || null, num_invitados: Number(num_invitados) })
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }
  await new Promise((r) => setTimeout(r, 300));
  if (MOCK_GUESTS[id]) {
    Object.assign(MOCK_GUESTS[id], {
      nombre,
      celular: celular || null,
      num_invitados: Number(num_invitados),
    });
  }
  return MOCK_GUESTS[id];
}

export async function eliminarInvitado(id) {
  if (supabase) {
    const { error } = await supabase
      .from("invitados_cumple")
      .delete()
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  await new Promise((r) => setTimeout(r, 300));
  delete MOCK_GUESTS[id];
  return { ok: true };
}
