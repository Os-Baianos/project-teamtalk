"use client";

import { criarClienteNavegador } from "../supabase/navegador";

/** Contato e enquete dentro das mensagens (leituras no navegador; a segurança fica no banco). */

export type PessoaCartao = { id: string; nome: string; arroba: string; fotoUrl: string | null };
export type OpcaoEnquete = { id: string; texto: string; votos: number; meuVoto: boolean; /** Quem votou (vazio em enquete anônima). */ votantes: PessoaCartao[] };
export type DadosEnquete = { multipla: boolean; anonima: boolean; encerrada: boolean; /** Prazo para fechar sozinha (ISO) ou null. */ encerraEm: string | null; total: number; opcoes: OpcaoEnquete[] };

const banco = () => criarClienteNavegador();

export async function lerPessoas(ids: string[]): Promise<Record<string, PessoaCartao>> {
  if (ids.length === 0) return {};
  const { data } = await banco().from("perfis").select("id, nome, arroba, foto_path").in("id", ids);
  return Object.fromEntries((data ?? []).map((p) => [p.id as string, {
    id: p.id as string, nome: p.nome as string, arroba: p.arroba as string,
    fotoUrl: p.foto_path ? banco().storage.from("avatares").getPublicUrl(p.foto_path as string).data.publicUrl : null,
  }]));
}

export async function lerEnquetes(msgs: string[], meuId: string): Promise<Record<string, DadosEnquete>> {
  if (msgs.length === 0) return {};
  const supabase = banco();
  const [enq, ops, votos] = await Promise.all([
    supabase.from("enquetes").select("mensagem_id, multipla, anonima, encerrada_em, encerra_em").in("mensagem_id", msgs),
    supabase.from("enquete_opcoes").select("id, mensagem_id, texto, pos").in("mensagem_id", msgs).order("pos"),
    supabase.rpc("enquete_votos_ler", { msgs }),
  ]);
  const saida: Record<string, DadosEnquete> = {};
  for (const e of enq.data ?? []) saida[e.mensagem_id as string] = { multipla: !!e.multipla, anonima: !!e.anonima, encerrada: !!e.encerrada_em || (!!e.encerra_em && Date.parse(e.encerra_em as string) <= Date.now()), encerraEm: (e.encerra_em as string | null) ?? null, total: 0, opcoes: [] };
  const pessoasPorMsg = new Map<string, Set<string>>();
  const msgDaOpcao = new Map<string, string>();
  for (const o of ops.data ?? []) {
    msgDaOpcao.set(o.id as string, o.mensagem_id as string);
    saida[o.mensagem_id as string]?.opcoes.push({ id: o.id as string, texto: o.texto as string, votos: 0, meuVoto: false, votantes: [] });
  }
  const linhas = (votos.data ?? []) as { mensagem_id: string; opcao_id: string; usuario_id: string | null }[];
  const ids = [...new Set(linhas.map((v) => v.usuario_id).filter((x): x is string => !!x))];
  const pessoas = await lerPessoas(ids);
  for (const v of linhas) {
    const m = msgDaOpcao.get(v.opcao_id);
    const op = m ? saida[m]?.opcoes.find((x) => x.id === v.opcao_id) : undefined;
    if (!m || !op) continue;
    op.votos++;
    if (v.usuario_id === meuId) op.meuVoto = true;
    if (v.usuario_id && pessoas[v.usuario_id] && !saida[m].anonima) op.votantes.push(pessoas[v.usuario_id]);
    // Total = pessoas diferentes que votaram; em enquete anônima só dá para contar os votos.
    if (v.usuario_id) { if (!pessoasPorMsg.has(m)) pessoasPorMsg.set(m, new Set()); pessoasPorMsg.get(m)!.add(v.usuario_id); }
  }
  for (const m of Object.keys(saida)) {
    const q = saida[m];
    q.total = q.anonima ? q.opcoes.reduce((t, o) => t + o.votos, 0) : (pessoasPorMsg.get(m)?.size ?? 0);
  }
  return saida;
}

/** Define (ou tira, com null) o prazo para a enquete fechar sozinha. */
export async function agendarEnquete(msg: string, quando: string | null): Promise<boolean> {
  const { data } = await banco().rpc("enquete_agendar", { msg, quando });
  return data === true;
}

export async function votarEnquete(msg: string, opcao: string, marcar: boolean): Promise<boolean> {
  const { data } = await banco().rpc("enquete_votar", { msg, opcao, marcar });
  return data === true;
}
