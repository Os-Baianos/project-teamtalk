import json, pathlib, sys
p = pathlib.Path(__file__).resolve().parent
d = json.loads((p / "teamtalk.tokens.json").read_text(encoding="utf-8"))
lines = ["/* Gerado de teamtalk.tokens.json. Não editar manualmente. */", ":root {", "  color-scheme: " + d["color_scheme"] + ";"]
for categoria, tokens in d["globais"].items():
    lines.append("  /* " + categoria + " */")
    lines.extend(f"  {k}: {v};" for k, v in tokens.items())
lines.append("}")
css = "\n".join(lines) + "\n"
f = p / "teamtalk.css"
if "--check" in sys.argv:
    if not f.exists() or f.read_text(encoding="utf-8") != css:
        raise SystemExit("CSS divergente do JSON")
    print("CSS sincronizado")
else:
    f.write_text(css, encoding="utf-8")
