"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sairAction } from "../../sessao/acoes";
import { souDevAction } from "../../dev/acoes";
import { criarClienteNavegador } from "../../supabase/navegador";
import { aquecerMensagens, lerContaContatos, lerInicio } from "../../dados/leituras";
import { gravarCache, limparCache } from "../../cache/cache-local";
import { CHAVE_ENDPOINT } from "../../push/cliente";
import { useContatosAoVivo } from "../../contatos/use-contatos-ao-vivo";
import estilos from "@design/componentes/barra-topo.module.css";
import { Icone } from "../icones/icone";

const itens = [
  { href: "/conversas", rotulo: "Conversas" },
  { href: "/contatos", rotulo: "Contatos" },
  { href: "/comunidades", rotulo: "Comunidades" },
];

const rotasPublicas = ["/login", "/cadastro"];

/** Barra superior do TeamTalk: marca na primeira linha e navegação na segunda (somente logado). */
export function BarraTopo() {
  const caminho = usePathname();
  const publica = rotasPublicas.includes(caminho);
  const menu = useRef<HTMLDetailsElement>(null);
  const [dev, setDev] = useState(false);
  const [email, setEmail] = useState("");
  const [meuId, setMeuId] = useState<string | null>(null);
  const [pendentes, setPendentes] = useState(0);

  // Só contas dev veem o Admin (a permissão de verdade fica no banco).
  useEffect(() => {
    if (publica) { setDev(false); setEmail(""); setMeuId(null); setPendentes(0); return; }
    souDevAction().then(setDev);
    criarClienteNavegador().auth.getSession().then(({ data }) => { setEmail(data.session?.user.email ?? ""); setMeuId(data.session?.user.id ?? null); }); // só exibição: lê da sessão local
    // Já deixa Conversas e Meus contatos prontos: ao abrir essas telas aparecem na hora.
    lerContaContatos().then((d) => { gravarCache("conta-contatos", d); setPendentes(d.solicitacoes.recebidas.length); });
    lerInicio().then((d) => { gravarCache("inicio", d); void aquecerMensagens(d.conversas.map((c) => c.contato_id)); });
  }, [publica]);

  // Número de solicitações de contato novas no menu Conta (atualiza em tempo real).
  useContatosAoVivo(meuId, () => {
    lerContaContatos().then((d) => { gravarCache("conta-contatos", d); setPendentes(d.solicitacoes.recebidas.length); });
    lerInicio().then((d) => gravarCache("inicio", d)); // remover contato também some a conversa
  });

  // Fecha o menu Conta ao clicar fora, apertar Esc ou trocar de página.
  useEffect(() => {
    const fechar = (restaurarFoco = false) => {
      if (!menu.current?.open) return;
      menu.current.removeAttribute("open");
      if (restaurarFoco) menu.current?.querySelector("summary")?.focus();
    };
    const aoClicar = (e: MouseEvent) => {
      if (menu.current && !menu.current.contains(e.target as Node)) fechar();
    };
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === "Escape") fechar(true); };
    document.addEventListener("mousedown", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  useEffect(() => { menu.current?.removeAttribute("open"); }, [caminho]);

  return (
    <header className={estilos.topo}>
      <div className={estilos.linha}>
        <Link href="/" className={estilos.marca} aria-label="TeamTalk, página inicial">
          <Icone nome="simbolo" className={estilos.simbolo} />
          <span className={estilos.nome}>Team<span className={estilos.destaque}>Talk</span></span>
        </Link>
      {!publica && (
          <details className={`${estilos.menu} ${estilos.conta}`} ref={menu}>
            <summary className={estilos.item}>
              Conta{pendentes > 0 && <span className={estilos.contagem} aria-label={`${pendentes} solicitações novas`}>{pendentes}</span>}
              <span className={estilos.seta} aria-hidden="true" />
            </summary>
            <div className={estilos.suspenso}>
            {email && <div className={estilos.email}>{email}</div>}
              <Link href="/perfil" className={estilos.opcao}>Perfil</Link>
              <Link href="/conta/contatos" className={estilos.opcao}>
                Contatos{pendentes > 0 && <span className={estilos.contagem} aria-label={`${pendentes} solicitações novas`}>{pendentes}</span>}
              </Link>
              <Link href="/configuracoes" className={estilos.opcao}>Configurações</Link>
              {dev && <Link href="/dev" className={estilos.opcao}>Admin</Link>}
              <form action={sairAction} onSubmit={(e) => {
                limparCache();
                try { (e.currentTarget.elements.namedItem("endpoint") as HTMLInputElement).value = localStorage.getItem(CHAVE_ENDPOINT) ?? ""; } catch { /* sem armazenamento */ }
              }}>
                <input type="hidden" name="endpoint" defaultValue="" />
                <button type="submit" className={estilos.opcao}>Sair</button>
              </form>
            </div>
          </details>
      )}
      </div>
      {!publica && (
        <div className={estilos.linha}>
          <nav className={estilos.nav} aria-label="Principal">
            {itens.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={estilos.item}
                aria-current={caminho.startsWith(item.href) ? "page" : undefined}
              >
                {item.rotulo}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function RodapeTopo() {
  return <footer className={estilos.rodape}>© 2026 TeamTalk. Chat corporativo interno.</footer>;
}
