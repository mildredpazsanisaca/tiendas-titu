"""Arma el sitio en web-nueva/ a partir de fuentes/.

Uso:  python construir.py
Antes de publicar, edita fuentes/config.json (dominio y "publicar": true) y vuelve a ejecutar.
"""
import base64
import html
import io
import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parent
FUENTES = RAIZ / "fuentes"
SALIDA = RAIZ / "web-nueva"


def leer(ruta):
    return Path(ruta).read_text(encoding="utf-8")


def guardar(nombre, texto):
    with io.open(SALIDA / nombre, "w", encoding="utf-8", newline="\n") as f:
        f.write(texto)


CONFIG = json.loads(leer(FUENTES / "config.json"))
DOMINIO = CONFIG["dominio"].rstrip("/")
PUBLICAR = CONFIG["publicar"] is True
SITIO = CONFIG["sitio"].rstrip("/")
NUMERO = "593990000000"
NOMBRE = "Tiendas TiTu"

# Orden de las páginas en el mapa del sitio
PAGINAS = [
    "index", "productos", "tiendas", "marca-titu", "negocios", "nosotros",
    "preguntas-frecuentes", "contacto", "opinion", "empleo", "privacidad", "terminos", "404",
]
MENU = [
    ("opinion", "Tu opinión"), ("productos", "Productos"), ("tiendas", "Tiendas"),
    ("marca-titu", "Marca TiTu"), ("negocios", "Negocios"), ("empleo", "Empleo"), ("contacto", "Contacto"),
]
PIE = [
    ("Comprar", [("productos.html", "Productos y precios"), ("marca-titu.html", "Marca TiTu"),
                 ("tiendas.html", "Encuentra tu tienda"), ("negocios.html", "Negocios")]),
    ("Empresa", [("nosotros.html", "Nosotros"), ("empleo.html", "Trabaja con nosotros"), ("contacto.html", "Contacto")]),
    ("Ayuda", [("preguntas-frecuentes.html", "Preguntas frecuentes"), ("opinion.html", "Danos tu opinión"),
               ("opinion.html#sugerir", "Sugiere un producto")]),
    ("Legal", [("privacidad.html", "Privacidad"), ("terminos.html", "Términos y condiciones")]),
]
# Páginas que necesitan scripts de datos
CON_TIENDAS = {"tiendas", "opinion"}


def enlace_wa(mensaje):
    return "https://wa.me/%s?text=%s" % (NUMERO, quote(mensaje, safe=""))


GENERAL = enlace_wa("Hola Tiendas TiTu, quiero más información")
NEGOCIO = enlace_wa("Hola Tiendas TiTu, tengo un negocio y quiero precios por volumen")


def boton(texto, url=GENERAL, clases="boton boton--wa boton--grande"):
    return ('<a class="%s" href="%s" target="_blank" rel="noopener">'
            '<svg aria-hidden="true"><use href="#wa"/></svg> %s</a>' % (clases, url, texto))


def productos():
    inicio = leer(FUENTES / "paginas" / "index.html")
    filtros = re.search(r'<div class="filtros".*?</div>', inicio, re.S).group(0)
    lista = re.search(r'<ul class="productos">.*?</ul>', inicio, re.S).group(0)
    return filtros + "\n        " + lista + '\n        <p class="solo-lector" id="aviso-filtro" aria-live="polite"></p>'


def enlaces_del_inicio(cuerpo):
    """Conecta la portada con las páginas completas, sin duplicar si ya existen."""
    marca = '<p><a class="enlace" href="opinion.html#sugerir">'
    if "Ver todos los productos y categorías" not in cuerpo:
        enlace = '<p><a class="enlace" href="productos.html">Ver todos los productos y categorías</a></p>\n          '
        cuerpo = cuerpo.replace(marca, enlace + marca, 1)
    if "Conoce la marca TiTu y su garantía" not in cuerpo:
        cuerpo = re.sub(
            r'(<ul class="razones">.*?</ul>)',
            r'\1\n        <p class="centrado"><a class="boton boton--linea" href="marca-titu.html">Conoce la marca TiTu y su garantía</a></p>',
            cuerpo, count=1, flags=re.S)
    if "Ver todas las preguntas frecuentes" not in cuerpo:
        cuerpo = re.sub(
            r'(<section class="bloque bloque--gris" id="preguntas">.*?</details>)(\s*</div>)',
            r'\1\n        <p class="centrado"><a class="enlace" href="preguntas-frecuentes.html">Ver todas las preguntas frecuentes</a></p>\2',
            cuerpo, count=1, flags=re.S)
    if "Cómo comprar para tu negocio" not in cuerpo:
        cuerpo = re.sub(
            r'(id="negocios">.*?Quiero precios por volumen\s*</a>)',
            r'\1\n            <p><a class="enlace enlace--tinta" href="negocios.html">Cómo comprar para tu negocio</a></p>',
            cuerpo, count=1, flags=re.S)
    return cuerpo


def url_de(slug):
    return DOMINIO + "/" + ("" if slug == "index" else slug + ".html")


def datos_estructurados(slug, meta):
    if slug == "404":
        return ""
    if slug == "index":
        grafo = [
            {"@type": "Organization", "@id": DOMINIO + "/#organizacion", "name": NOMBRE, "url": DOMINIO + "/",
             "slogan": "Calidad que rinde, precios que alcanzan"},
            {"@type": "WebSite", "@id": DOMINIO + "/#sitio", "name": NOMBRE, "url": DOMINIO + "/",
             "inLanguage": "es-EC", "publisher": {"@id": DOMINIO + "/#organizacion"}},
        ]
    else:
        grafo = [{"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": DOMINIO + "/"},
            {"@type": "ListItem", "position": 2, "name": meta["nombre"], "item": url_de(slug)},
        ]}]
    texto = json.dumps({"@context": "https://schema.org", "@graph": grafo}, ensure_ascii=False, indent=2)
    return '  <script type="application/ld+json">\n%s\n  </script>\n' % texto.replace("</", "<\\/")


def autonomo(texto):
    """Deja index.html en un solo archivo: estilos, código y fotos van dentro.

    Así se ve igual aunque se abra solo. Los enlaces a las demás páginas apuntan al sitio publicado.
    """
    def foto(m):
        datos = base64.b64encode((SALIDA / m.group(1)).read_bytes()).decode("ascii")
        return 'src="data:image/jpeg;base64,%s"' % datos

    def enlace(m):
        ruta = "" if m.group(1) == "index" else m.group(1) + ".html"
        return 'href="%s/%s%s"' % (SITIO, ruta, m.group(2) or "")

    texto = re.sub(r'href="(%s)\.html(#[^"]*)?"' % "|".join(PAGINAS), enlace, texto)
    texto = texto.replace('  <link rel="manifest" href="manifest.webmanifest">\n', "")
    texto = texto.replace('<link rel="stylesheet" href="estilos.css">',
                          "<style>\n%s\n  </style>" % leer(SALIDA / "estilos.css").strip())
    texto = texto.replace('<script src="app.js"></script>',
                          "<script>\n%s\n  </script>" % leer(SALIDA / "app.js").strip())
    return re.sub(r'src="(img/[^"]+\.jpg)"', foto, texto)


def pagina(slug, meta, cuerpo, sprite, favicon):
    archivo = slug + ".html"
    indexable = PUBLICAR and not meta.get("borrador") and slug != "404"
    titulo = html.escape(meta["titulo"], quote=True)
    descripcion = html.escape(meta["descripcion"], quote=True)
    imagen = "%s/%s" % (DOMINIO, meta.get("imagen") or "img/portada.jpg")

    menu = []
    for destino, nombre in MENU:
        opinion = destino == "opinion"
        menu.append('        <a%s href="%s.html"%s>%s%s</a>' % (
            ' class="menu__opinion"' if opinion else "", destino,
            ' aria-current="page"' if destino == slug else "",
            '<svg aria-hidden="true"><use href="#opinion"/></svg>' if opinion else "", nombre))
    columnas = "\n".join(
        '      <nav aria-label="%s"><strong>%s</strong>%s</nav>' % (
            grupo, grupo, "".join('<a href="%s"%s>%s</a>' % (
                u, ' aria-current="page"' if u == archivo else "", t) for u, t in enlaces))
        for grupo, enlaces in PIE)
    migas = ""
    if slug not in ("index", "404"):
        migas = ('    <nav class="migas" aria-label="Ruta"><ol class="ancho"><li><a href="index.html">Inicio</a></li>'
                 '<li aria-current="page">%s</li></ol></nav>\n' % html.escape(meta["nombre"]))
    aviso = ""
    if meta.get("borrador"):
        aviso = '    <p class="aviso-borrador">Borrador pendiente de datos de la empresa y revisión legal.</p>\n'
    # La página 404 puede mostrarse en cualquier ruta: al publicar usa la raíz del dominio
    base = '  <base href="%s/">\n' % DOMINIO if slug == "404" and PUBLICAR else ""
    scripts = '  <script src="datos-tiendas.js"></script>\n' if slug in CON_TIENDAS else ""
    canonica = "" if slug == "404" else '  <link rel="canonical" href="%s">\n' % url_de(slug)

    cabeza = (
        '<!doctype html>\n<html lang="es-EC">\n<head>\n'
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        + base
        + "  <title>%s</title>\n" % titulo
        + '  <meta name="description" content="%s">\n' % descripcion
        + '  <meta name="robots" content="%s">\n' % ("index, follow, max-image-preview:large" if indexable else "noindex, follow")
        + canonica
        + '  <meta name="theme-color" content="#143A96">\n'
        + '  <meta property="og:type" content="website">\n'
        + '  <meta property="og:site_name" content="%s">\n' % NOMBRE
        + '  <meta property="og:locale" content="es_EC">\n'
        + '  <meta property="og:url" content="%s">\n' % url_de(slug)
        + '  <meta property="og:title" content="%s">\n' % titulo
        + '  <meta property="og:description" content="%s">\n' % descripcion
        + '  <meta property="og:image" content="%s">\n' % imagen
        + '  <meta name="twitter:card" content="summary_large_image">\n'
        + '  <link rel="icon" href="%s">\n' % favicon
        + '  <link rel="manifest" href="manifest.webmanifest">\n'
        + '  <link rel="preconnect" href="https://fonts.googleapis.com">\n'
        + '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        + '  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,600..900&amp;family=Figtree:wght@400;600;700&amp;display=swap" rel="stylesheet">\n'
        + '  <link rel="stylesheet" href="estilos.css">\n'
        + datos_estructurados(slug, meta)
        + "</head>\n"
    )
    documento = cabeza + """<body>
  %(sprite)s

  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <p class="franja">48 tiendas en Guayaquil · Lunes a domingo, de 08:00 a 21:00</p>

  <header class="cabecera">
    <div class="ancho cabecera__fila">
      <a class="marca" href="index.html" aria-label="Tiendas TiTu, inicio"><span class="marca__etiqueta">TiTu</span><span class="marca__sub">tiendas</span></a>
      <nav class="menu" aria-label="Principal">
%(menu)s
      </nav>
      %(boton)s
    </div>
  </header>

  <main id="contenido">
%(aviso)s%(migas)s%(cuerpo)s
  </main>

  <footer class="pie">
    <div class="ancho pie__rejilla">
      <div>
        <span class="marca__etiqueta">TiTu</span>
        <p>Calidad que rinde, precios que alcanzan.</p>
        <p>Calle 1234 Ave 99, Guayaquil<br>Lunes a domingo, de 08:00 a 21:00<br><a href="%(wa)s" target="_blank" rel="noopener">WhatsApp: 099 000 0000 (número de ejemplo)</a></p>
      </div>
%(columnas)s
    </div>
    <p class="ancho pie__legal">© %(anio)s Tiendas TiTu. Todos los derechos reservados.</p>
  </footer>

  %(flotante)s

%(scripts)s  <script src="app.js"></script>
</body>
</html>
""" % dict(
        sprite=sprite, menu="\n".join(menu), boton=boton("Escríbenos", clases="boton boton--wa cabecera__wa"),
        aviso=aviso, migas=migas, cuerpo=cuerpo.rstrip(), wa=GENERAL, columnas=columnas, anio=date.today().year,
        flotante=boton("¿Te ayudamos?", clases="boton boton--wa flotante flotante--oculto"), scripts=scripts)
    guardar(archivo, autonomo(documento) if slug == "index" else documento)
    return indexable


def main():
    sprite = leer(FUENTES / "sprite.svg").strip()
    favicon = leer(FUENTES / "favicon.txt").strip()
    problemas, mapa, titulos, descripciones = [], [], {}, {}

    for slug in PAGINAS:
        origen = FUENTES / "paginas" / (slug + ".html")
        ficha = FUENTES / "paginas" / (slug + ".json")
        if not origen.exists() or not ficha.exists():
            problemas.append("Falta %s (.html o .json)" % slug)
            continue
        meta = json.loads(leer(ficha))
        cuerpo = leer(origen)
        if slug == "index":
            cuerpo = enlaces_del_inicio(cuerpo)
        cuerpo = cuerpo.replace("{{PRODUCTOS}}", productos())
        cuerpo = re.sub(r"\{\{WA:(.*?)\}\}", lambda m: boton(m.group(1)), cuerpo)
        cuerpo = re.sub(r"\{\{WA_NEGOCIO:(.*?)\}\}", lambda m: boton(m.group(1), NEGOCIO), cuerpo)

        if "{{" in cuerpo:
            problemas.append("%s: quedó un comodín sin reemplazar" % slug)
        if len(re.findall(r"<h1[\s>]", cuerpo)) != 1:
            problemas.append("%s: debe tener exactamente un h1" % slug)
        if not 30 <= len(meta["titulo"]) <= 65:
            problemas.append("%s: título de %d caracteres" % (slug, len(meta["titulo"])))
        if not 110 <= len(meta["descripcion"]) <= 160:
            problemas.append("%s: descripción de %d caracteres" % (slug, len(meta["descripcion"])))
        titulos.setdefault(meta["titulo"], []).append(slug)
        descripciones.setdefault(meta["descripcion"], []).append(slug)

        pagina(slug, meta, cuerpo, sprite, favicon)
        if slug != "404" and not meta.get("borrador"):
            mapa.append(slug)

    for grupo, nombre in ((titulos, "título"), (descripciones, "descripción")):
        problemas += ["%s repetido en %s" % (nombre, ", ".join(s)) for s in grupo.values() if len(s) > 1]

    hoy = date.today().isoformat()
    guardar("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "".join("  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n" % (url_de(s), hoy) for s in mapa)
            + "</urlset>\n")
    # Se permite rastrear: así los buscadores leen el "noindex" mientras no se publique
    guardar("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % DOMINIO)
    guardar("manifest.webmanifest", json.dumps({
        "name": NOMBRE, "short_name": "TiTu", "lang": "es-EC", "start_url": "./index.html", "display": "browser",
        "background_color": "#FFFFFF", "theme_color": "#143A96",
        "icons": [{"src": favicon, "sizes": "any", "type": "image/svg+xml"}],
    }, ensure_ascii=False, indent=2) + "\n")

    # Enlaces y archivos internos
    for archivo in SALIDA.glob("*.html"):
        texto = leer(archivo)
        for ref in set(re.findall(r'(?:href|src)="([^":]*?)"', texto)):
            destino, _, ancla = ref.partition("#")
            objetivo = SALIDA / destino if destino else archivo
            if not objetivo.exists():
                problemas.append("%s: enlace roto %s" % (archivo.name, ref))
            elif ancla and 'id="%s"' % ancla not in leer(objetivo):
                problemas.append("%s: ancla inexistente %s" % (archivo.name, ref))

    print("Publicar:", "SÍ" if PUBLICAR else "NO (todas las páginas con noindex)")
    print("Páginas en el sitemap:", len(mapa))
    print("Problemas:", len(problemas))
    for p in problemas:
        print(" -", p)
    return 1 if problemas else 0


if __name__ == "__main__":
    sys.exit(main())
