"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Botao, Campo } from "@design/componentes";
import { Icone } from "@design/icones/icone";
import { Avatar } from "../contatos/avatar";
import grupos from "../grupos/grupos.module.css";
import estilos from "../app/conversas/conversas.module.css";

export type PessoaEscolhivel = { id: string; nome: string; arroba: string; fotoUrl?: string | null };

function useEsc(aoFechar: () => void) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === "Escape") aoFechar(); };
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, [aoFechar]);
}

/** Escolher um contato para compartilhar na conversa. */
export function DialogoContato({ carregar, aoEscolher, aoFechar }: {
  carregar: () => Promise<PessoaEscolhivel[]>;
  aoEscolher: (id: string) => Promise<string | null>;
  aoFechar: () => void;
}) {
  const [lista, setLista] = useState<PessoaEscolhivel[] | null>(null);
  const [filtro, setFiltro] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  useEsc(aoFechar);
  useEffect(() => { carregar().then(setLista).catch(() => { setLista([]); setErro("Não foi possível carregar seus contatos."); }); }, [carregar]);
  const visiveis = useMemo(() => {
    const t = filtro.trim().toLowerCase().replace(/^@/, "");
    return (lista ?? []).filter((p) => !t || p.nome.toLowerCase().includes(t) || p.arroba.toLowerCase().includes(t));
  }, [lista, filtro]);

  async function escolher(id: string) {
    setEnviando(true); setErro("");
    const falha = await aoEscolher(id);
    setEnviando(false);
    if (falha) setErro(falha); else aoFechar();
  }

  return (
    <div className={estilos.fundoDialogo} onMouseDown={aoFechar}>
      <div className={`${estilos.dialogo} ${estilos.dialogoGrande}`} role="dialog" aria-modal="true" aria-label="Enviar contato" onMouseDown={(e) => e.stopPropagation()}>
        <header className={estilos.dialogoTopo}>
          <h2>Enviar contato</h2>
          <button type="button" className={estilos.icone} onClick={aoFechar} aria-label="Fechar"><Icone nome="fechar" width={18} height={18} /></button>
        </header>
        <Campo id="buscar-contato-enviar" rotulo="Buscar contato" value={filtro} onChange={(e) => setFiltro(e.target.value)} autoComplete="off" />
        <ul className={grupos.seletorLista} aria-label="Contatos">
          {visiveis.map((p) => (
            <li key={p.id}>
              <button type="button" className={estilos.linhaContato} disabled={enviando} onClick={() => void escolher(p.id)}>
                <Avatar nome={p.nome} fotoUrl={p.fotoUrl} />
                <span><strong>{p.nome}</strong><span>@{p.arroba}</span></span>
              </button>
            </li>
          ))}
          {lista && visiveis.length === 0 && <li className={grupos.vazio}>Nenhum contato encontrado.</li>}
          {!lista && <li className={grupos.vazio}>Carregando…</li>}
        </ul>
        {erro && <p className={grupos.erro} role="alert">{erro}</p>}
      </div>
    </div>
  );
}

/** Encerramento da enquete: fechar agora, ou definir/trocar/tirar o prazo para fechar sozinha. */
export function DialogoEncerramento({ encerraEm, aoAgendar, aoEncerrar, aoFechar }: {
  encerraEm: string | null;
  aoAgendar: (quando: string | null) => Promise<boolean>;
  aoEncerrar: () => Promise<boolean>;
  aoFechar: () => void;
}) {
  const [quando, setQuando] = useState("");
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);
  useEsc(aoFechar);

  async function rodar(fazer: () => Promise<boolean>, falha: string) {
    setOcupado(true); setErro("");
    const ok = await fazer();
    setOcupado(false);
    if (ok) aoFechar(); else setErro(falha);
  }

  return (
    <div className={estilos.fundoDialogo} onMouseDown={aoFechar}>
      <div className={`${estilos.dialogo} ${estilos.dialogoGrande}`} role="dialog" aria-modal="true" aria-label="Encerramento" onMouseDown={(e) => e.stopPropagation()}>
        <header className={estilos.dialogoTopo}>
          <h2>Encerramento</h2>
          <button type="button" className={estilos.icone} onClick={aoFechar} aria-label="Fechar"><Icone nome="fechar" width={18} height={18} /></button>
        </header>
        <p className={grupos.contagem}>{encerraEm ? `Encerra sozinha em ${new Date(encerraEm).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}.` : "Sem prazo: fica aberta até você encerrar."}</p>
        <Campo id="encerramento-quando" rotulo="Encerrar automaticamente em" type="datetime-local" value={quando} onChange={(e) => setQuando(e.target.value)} />
        <div className={grupos.acoes}>
          <Botao ocupado={ocupado} disabled={!quando || Number.isNaN(Date.parse(quando)) || Date.parse(quando) <= Date.now()} onClick={() => void rodar(() => aoAgendar(new Date(quando).toISOString()), "Não foi possível definir o prazo. Escolha um horário futuro.")}>Definir prazo</Botao>
          {encerraEm && <Botao variante="secundaria" disabled={ocupado} onClick={() => void rodar(() => aoAgendar(null), "Não foi possível tirar o prazo.")}>Tirar prazo</Botao>}
        </div>
        <div className={grupos.acoes}>
          <Botao variante="perigo" disabled={ocupado} onClick={() => { if (window.confirm("Encerrar a enquete agora? Ninguém poderá votar depois.")) void rodar(aoEncerrar, "Não foi possível encerrar."); }}>Encerrar agora</Botao>
        </div>
        {erro && <p className={grupos.erro} role="alert">{erro}</p>}
      </div>
    </div>
  );
}

/** Criar uma enquete: pergunta, de 2 a 6 opções e se aceita várias respostas. */
export function DialogoEnquete({ aoCriar, aoFechar }: {
  aoCriar: (pergunta: string, opcoes: string[], multipla: boolean, anonima: boolean) => Promise<string | null>;
  aoFechar: () => void;
}) {
  const [pergunta, setPergunta] = useState("");
  const [opcoes, setOpcoes] = useState(["", ""]);
  const [multipla, setMultipla] = useState(false);
  const [anonima, setAnonima] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  useEsc(aoFechar);
  const preenchidas = opcoes.filter((o) => o.trim()).length;

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setEnviando(true); setErro("");
    const falha = await aoCriar(pergunta, opcoes, multipla, anonima);
    setEnviando(false);
    if (falha) setErro(falha); else aoFechar();
  }

  return (
    <div className={estilos.fundoDialogo} onMouseDown={aoFechar}>
      <form className={`${estilos.dialogo} ${estilos.dialogoGrande}`} role="dialog" aria-modal="true" aria-label="Criar enquete" onMouseDown={(e) => e.stopPropagation()} onSubmit={enviar}>
        <header className={estilos.dialogoTopo}>
          <h2>Criar enquete</h2>
          <button type="button" className={estilos.icone} onClick={aoFechar} aria-label="Fechar"><Icone nome="fechar" width={18} height={18} /></button>
        </header>
        <Campo id="pergunta-enquete" rotulo="Pergunta" value={pergunta} onChange={(e) => setPergunta(e.target.value)} maxLength={300} autoComplete="off" autoFocus />
        {opcoes.map((o, i) => (
          <div key={i} className={estilos.linhaOpcao}>
            <div>
              <Campo id={`opcao-enquete-${i}`} rotulo={`Opção ${i + 1}`} value={o} maxLength={100} autoComplete="off" onChange={(e) => setOpcoes((a) => a.map((x, j) => (j === i ? e.target.value : x)))} />
            </div>
            {opcoes.length > 2 && <Botao variante="discreta" onClick={() => setOpcoes((a) => a.filter((_, j) => j !== i))} aria-label={`Remover opção ${i + 1}`}>Remover</Botao>}
          </div>
        ))}
        {opcoes.length < 6 && <Botao variante="secundaria" onClick={() => setOpcoes((a) => [...a, ""])}>Adicionar opção</Botao>}
        <label className={grupos.interruptor}>
          <input type="checkbox" checked={multipla} onChange={(e) => setMultipla(e.target.checked)} />
          <span>Permitir várias respostas</span>
        </label>
        <label className={grupos.interruptor}>
          <input type="checkbox" checked={anonima} onChange={(e) => setAnonima(e.target.checked)} />
          <span>Enquete anônima (ninguém vê quem votou)</span>
        </label>
        {erro && <p className={grupos.erro} role="alert">{erro}</p>}
        <div className={grupos.acoes}>
          <Botao variante="secundaria" onClick={aoFechar} disabled={enviando}>Cancelar</Botao>
          <Botao type="submit" ocupado={enviando} disabled={!pergunta.trim() || preenchidas < 2}>Enviar</Botao>
        </div>
      </form>
    </div>
  );
}
