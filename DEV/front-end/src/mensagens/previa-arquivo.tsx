"use client";

import { useEffect, useRef, useState } from "react";
import { Botao } from "@design/componentes";
import { Carregando } from "@design/componentes/carregando";
import { Icone } from "@design/icones/icone";
import { formatarTamanho } from "./anexos";
import estilos from "../app/conversas/conversas.module.css";

/** Tipos que abrem dentro do app, sem baixar. */
export const ehPrevisualizavel = (tipo: string | null | undefined, nome?: string | null) => {
  const t = (tipo ?? "").toLowerCase();
  const n = (nome ?? "").toLowerCase();
  return t === "application/pdf" || t === "text/plain" || t === "text/csv" || n.endsWith(".pdf") || n.endsWith(".txt") || n.endsWith(".csv");
};

const LIMITE_TEXTO = 2 * 1024 * 1024;
const MAX_LINHAS = 500;

/** CSV simples (aspas e vírgula/ponto e vírgula). */
function lerCsv(texto: string): string[][] {
  const sep = (texto.split("\n", 1)[0].match(/;/g)?.length ?? 0) > (texto.split("\n", 1)[0].match(/,/g)?.length ?? 0) ? ";" : ",";
  const linhas: string[][] = [];
  let atual: string[] = [], campo = "", aspas = false;
  for (let i = 0; i < texto.length && linhas.length < MAX_LINHAS; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { atual.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      atual.push(campo); campo = "";
      if (atual.some((x) => x !== "")) linhas.push(atual);
      atual = [];
    } else campo += c;
  }
  if ((campo || atual.length) && linhas.length < MAX_LINHAS) { atual.push(campo); linhas.push(atual); }
  return linhas;
}

/** Desenha as páginas do PDF uma embaixo da outra (funciona no celular, onde o navegador não mostra PDF embutido). */
function PaginasPdf({ url, aoErro }: { url: string; aoErro: () => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [carregando, setCarregando] = useState(true);
  const [paginas, setPaginas] = useState(0);

  useEffect(() => {
    let cancelado = false;
    let doc: { destroy: () => Promise<void> } | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
        const pdf = await pdfjs.getDocument({ url }).promise;
        doc = pdf;
        if (cancelado) return;
        setPaginas(pdf.numPages);
        const alvo = caixa.current;
        if (!alvo) return;
        const largura = alvo.clientWidth || 320;
        const escalaTela = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= pdf.numPages; n++) {
          if (cancelado) return;
          const pagina = await pdf.getPage(n);
          const base = pagina.getViewport({ scale: 1 });
          const vp = pagina.getViewport({ scale: (largura / base.width) * escalaTela });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.setAttribute("aria-label", `Página ${n} de ${pdf.numPages}`);
          alvo.appendChild(canvas);
          await pagina.render({ canvasContext: canvas.getContext("2d")!, viewport: vp }).promise;
          if (n === 1) setCarregando(false);
        }
        setCarregando(false);
      } catch {
        if (!cancelado) aoErro();
      }
    })();
    return () => { cancelado = true; void doc?.destroy(); };
  }, [url, aoErro]);

  return (
    <>
      {carregando && <div className={estilos.centro}><Carregando tamanho="2rem" texto="Carregando PDF" /></div>}
      <div ref={caixa} className={estilos.paginasPdf} data-paginas={paginas} />
    </>
  );
}

/** Janela de pré-visualização: PDF, TXT e CSV. */
export function PreviaArquivo({ nome, tipo, tamanho, carregarUrl, aoBaixar, aoFechar }: {
  nome: string;
  tipo: string;
  tamanho: number;
  carregarUrl: () => Promise<string | null>;
  aoBaixar: () => Promise<boolean>;
  aoFechar: () => void;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [texto, setTexto] = useState<string | null>(null);
  const [erro, setErro] = useState("");
  const ehPdf = tipo === "application/pdf" || nome.toLowerCase().endsWith(".pdf");
  const ehCsv = tipo === "text/csv" || nome.toLowerCase().endsWith(".csv");

  useEffect(() => {
    const fechar = (e: KeyboardEvent) => { if (e.key === "Escape") aoFechar(); };
    document.addEventListener("keydown", fechar);
    return () => document.removeEventListener("keydown", fechar);
  }, [aoFechar]);

  useEffect(() => {
    let cancelado = false;
    (async () => {
      const u = await carregarUrl();
      if (cancelado) return;
      if (!u) { setErro("Não foi possível abrir o arquivo."); return; }
      if (ehPdf) { setUrl(u); return; }
      if (tamanho > LIMITE_TEXTO) { setErro("Arquivo grande demais para visualizar. Use Baixar."); return; }
      try {
        const r = await fetch(u);
        const t = await r.text();
        if (!cancelado) setTexto(t);
      } catch { if (!cancelado) setErro("Não foi possível abrir o arquivo."); }
    })();
    return () => { cancelado = true; };
  }, [carregarUrl, ehPdf, tamanho]);

  const linhas = ehCsv && texto !== null ? lerCsv(texto) : [];

  return (
    <div className={estilos.fundoDialogo} onMouseDown={aoFechar}>
      <div className={`${estilos.dialogo} ${estilos.dialogoPrevia}`} role="dialog" aria-modal="true" aria-label={`Visualizar ${nome}`} onMouseDown={(e) => e.stopPropagation()}>
        <header className={estilos.dialogoTopo}>
          <span className={estilos.previaNome}><strong>{nome}</strong><em>{formatarTamanho(tamanho)}</em></span>
          <span className={estilos.previaAcoes}>
            <Botao variante="secundaria" onClick={() => void aoBaixar()}>Baixar</Botao>
            <button type="button" className={estilos.icone} onClick={aoFechar} aria-label="Fechar"><Icone nome="fechar" width={18} height={18} /></button>
          </span>
        </header>
        <div className={estilos.previaCorpo}>
          {erro ? <p className={estilos.erro} role="alert">{erro}</p>
            : ehPdf ? (url ? <PaginasPdf url={url} aoErro={() => setErro("Não foi possível mostrar este PDF. Use Baixar.")} /> : <div className={estilos.centro}><Carregando tamanho="2rem" texto="Carregando" /></div>)
            : texto === null ? <div className={estilos.centro}><Carregando tamanho="2rem" texto="Carregando" /></div>
            : ehCsv ? (
              <div className={estilos.tabelaCsv}>
                <table><tbody>{linhas.map((l, i) => <tr key={i}>{l.map((c, j) => (i === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody></table>
                {linhas.length >= MAX_LINHAS && <p className={estilos.previaAviso}>Mostrando as primeiras {MAX_LINHAS} linhas. Use Baixar para ver tudo.</p>}
              </div>
            ) : <pre className={estilos.textoPrevia}>{texto}</pre>}
        </div>
      </div>
    </div>
  );
}
