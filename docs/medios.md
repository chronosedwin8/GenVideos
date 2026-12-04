# Íconos e imágenes de bibliotecas abiertas

Desde el 27 nov 2026 todos los videos nuevos (Edwin O, Los Atemporales, Fundales y cualquier canal futuro) se enriquecen
con íconos e imágenes de bibliotecas públicas y de código abierto. Los videos ya programados no se modifican.

## Fuentes y licencias permitidas

| Tipo | Biblioteca | Licencias que se aceptan | Crédito |
|---|---|---|---|
| Íconos | [Iconify](https://iconify.design) (reúne más de 200 colecciones abiertas) | MIT, Apache-2.0, ISC, CC0, CC BY 4.0 | Solo CC BY (va solo a la descripción) |
| Fotos e ilustraciones | [Openverse](https://openverse.org) (WordPress; indexa Wikimedia Commons, Flickr, museos, NASA…) | CC0, dominio público, CC BY | Siempre: en pantalla y en la descripción |

Se **rechazan** CC BY-SA, NC, ND y GPL (no sirven para un canal monetizado o obligarían a licenciar el video igual).
El script revisa la licencia antes de descargar; si no está permitida, no descarga.

Colecciones de íconos recomendadas:
- **Color / 3D** (niños, tarjetas grandes, miniaturas): `fluent-emoji` (3D de Microsoft, MIT), `fluent-emoji-flat`, `noto`, `flat-color-icons`.
- **Línea** (toman el color del tema; ideales para Edwin O y Fundales): `lucide`, `tabler`, `ph`, `material-symbols`, `mdi`.
- **Marcas** (para nombrar un programa, nunca como logo propio): `logos`, `simple-icons`.

## Comandos (`scripts/medios.py`)

```
python scripts/medios.py buscar-icono "robot" [--estilo color|linea|marcas]
python scripts/medios.py buscar-imagen "ENIAC" [--fuente wikimedia] [--pagina 2]
python scripts/medios.py imagen <id-openverse> <nombre-corto>
python scripts/medios.py sincronizar
python scripts/medios.py creditos <canal> <slug>
python scripts/medios.py lista
```

- Las búsquedas funcionan mejor en inglés (los nombres de los íconos y de muchas fotos están en inglés).
- `fluent-emoji-flat:x` existe también en 3D como `fluent-emoji:x`, aunque la búsqueda de Iconify no lo muestre.
- `imagen` reduce la foto a 1920 px como máximo y la guarda en `video/public/medios/imagenes/`.
- Las referencias de una foto se escriben `img:<nombre-corto>` (minúsculas y guiones).
- Todo queda en `video/src/comun/medios/catalogo.json`, con el SVG de cada ícono y el autor y la licencia de cada medio.
  Por eso el render no necesita internet.

## Cómo se usan en los datos de un episodio

- **Ícono:** en cualquier campo `icono`, `icono2` o `figura.icono`, se pone `'fluent-emoji:robot'` en vez de `'🤖'`.
  Un emoji sigue funcionando igual que antes.
- **Foto:** se usa el bloque `foto` (en el motor común y en el de Los Atemporales):
  ```ts
  {en: 'ENIAC', tipo: 'foto', src: 'img:eniac-1946', titulo: 'ENIAC, 1946', texto: 'Pesaba 27 toneladas.'}
  ```
  También sirve dentro de `imagenes` (`src: 'img:…'`) y como `figura` de la miniatura.
- **Fundales:** `<Icono n="fluent-emoji:man-teacher" />`. Sin prefijo, sigue usando Material Symbols, como la app.

## Reglas de contenido

1. **Meta por video largo:**
   - al menos 3 fotos reales;
   - íconos de biblioteca en listas, tarjetas, piezas y cuadrículas.

   El emoji queda solo como respaldo.
2. **Revisión antes de usar:** mira cada foto. Debe mostrar exactamente lo que dice la voz, con buena resolución y sin marcas
   de agua ni texto que distraiga.
3. **Contenido no permitido:**
   - fotos de niños o personas identificables en situaciones privadas (sobre todo en videos infantiles);
   - imágenes violentas;
   - logos usados como si fueran del canal.
4. **Créditos:** el crédito en pantalla no se quita. `render_episodio.py` genera `creditos_medios.json` y
   `generar_publicacion.py` los agrega a la descripción del video y de los Shorts.
5. **Fotos históricas:** si una foto histórica es una reconstrucción o una réplica, la voz o el pie lo dicen.
