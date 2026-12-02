import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const ler = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const parse = (css: string) => Object.fromEntries(Array.from(css.matchAll(/(--[\w-]+):\s*([^;]+);/g), ([, k, v]) => [k, v.trim()]));
const tokens = parse(ler("../tokens/teamtalk.css"));
const json = JSON.parse(ler("../tokens/teamtalk.tokens.json"));
function lum(hex: string) { const rgb = hex.slice(1).match(/../g)!.map(x => parseInt(x,16)/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4); return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]; }
function contraste(a: string,b: string) { const x=lum(tokens[a]), y=lum(tokens[b]); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
describe("tokens compartilhados", () => {
 it("sincroniza CSS, JSON e front-end", () => { expect(tokens).toEqual(Object.assign({}, ...Object.values(json.globais))); expect(tokens).toEqual(parse(ler("../../DEV/front-end/src/design/estilos/tokens.css"))); });
 it("mantém referência legada", () => expect(ler("../estilos/tokens.css")).toContain('../tokens/teamtalk.css'));
 it.each([["--cor-texto","--cor-superficie"],["--cor-secundaria","--cor-superficie"],["--cor-secundaria","--cor-fundo"],["--cor-sobre-primaria","--cor-primaria"],["--cor-sobre-primaria","--cor-primaria-hover"],["--cor-link","--cor-superficie"],["--cor-erro","--cor-superficie"],["--cor-erro","--cor-erro-fundo"],["--cor-sucesso","--cor-sucesso-fundo"],["--cor-atencao","--cor-atencao-fundo"],["--cor-informacao","--cor-informacao-fundo"],["--cor-link","--cor-selecionada"]])("contraste de texto %s sobre %s",(a,b)=>expect(contraste(a,b)).toBeGreaterThanOrEqual(4.5));
 it.each(["--cor-borda-controle","--cor-foco"])("contraste de controle %s",a=>expect(contraste(a,"--cor-superficie")).toBeGreaterThanOrEqual(3));
 it("diretriz de toque",()=>{expect(parseFloat(tokens["--toque-minimo"])).toBeGreaterThanOrEqual(44);expect(parseFloat(tokens["--toque-confortavel"])).toBeGreaterThanOrEqual(48);});
 it("safe areas e zoom",()=>{const layout=ler("../../DEV/front-end/src/app/layout.tsx");expect(layout).toContain('viewportFit: "cover"');expect(layout).not.toMatch(/userScalable:\s*false|maximumScale:\s*1/);});
});
