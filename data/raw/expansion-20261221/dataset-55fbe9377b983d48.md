---
language:
  - es
  - ca
license: apache-2.0
task_categories:
  - text-classification
  - summarization
  - feature-extraction
tags:
  - news
  - spain
  - gdelt
  - clustering
  - media-analysis
  - journalism
  - spanish
  - daily-updated
pretty_name: Nunc News Dataset (Prensa Española)
configs:
  - config_name: events
    default: true
    data_files:
      - split: train
        path: "events/events_batch_*.parquet"
  - config_name: news
    data_files:
      - split: train
        path: "news/news_batch_*.parquet"
---

# Nunc News Dataset

Dataset actualizado **cada 24 horas** que recopila noticias de los principales medios de comunicación digitales en España (en español y catalán), las agrupa semánticamente en eventos y genera titulares, resúmenes y categorizaciones mediante IA generativa.

El pipeline ETL que alimenta este dataset extrae diariamente los registros de **GDELT (Global Knowledge Graph v2)** en BigQuery, realiza clustering semántico con embeddings en GPU y sintetiza cada acontecimiento relevante.

---

## Estructura del dataset

El repositorio se divide en dos subconjuntos (*configs*) almacenados en formato **Parquet**, con un archivo diario por cada lote (`DD_MM_YYYY`):

* **`events`** (`events/events_batch_DD_MM_YYYY.parquet`): Acontecimientos o clústeres de noticias relevantes (filtrados para incluir únicamente eventos con **más de 3 noticias** y cubiertos por **más de 1 medio distinto**).
* **`news`** (`news/news_batch_DD_MM_YYYY.parquet`): Artículos individuales extraídos de GDELT, vinculados a su evento correspondiente mediante `cluster_id`.

### Esquema de `events`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `_id` | `string` | Identificador único del clúster/evento (equivale a `cluster_id` en `news`). |
| `titulo_cluster` | `string` | Titular periodístico sintético generado por LLM que resume el evento. |
| `category` | `string` | Categoría principal asignada al evento (una de las 8 categorías predefinidas). |
| `resumen` | `string` | Resumen objetivo y directo del acontecimiento (3–4 frases). |
| `n_noticias` | `int` | Número total de artículos agrupados en el clúster (`> 3`). |
| `n_medios` | `int` | Número de medios únicos que cubren el evento (`> 1`). |
| `medios` | `list[string]` | Lista de nombres de los medios únicos presentes en el clúster. |
| `tono` | `float64` | Media de `AvgTone` (escala 0–100) de las noticias del clúster. |
| `polaridad` | `float64` | Media de `Polarity` (escala 0–100) de las noticias del clúster. |
| `batch_day` | `datetime` | Fecha del lote diario de procesamiento (`Europe/Madrid`). |

### Esquema de `news`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `url` | `string` | URL limpia del artículo (sin protocolo `http/https`, `www.` ni parámetros de consulta). |
| `titulo` | `string` | Titular original del artículo con entidades HTML decodificadas. |
| `AvgTone` | `float64` | Tono emocional normalizado a escala `0–100` (valores más altos indican tono más positivo). |
| `Polarity` | `float64` | Polaridad emocional normalizada a escala `0–100`. |
| `medio` | `string` | Nombre común del medio de comunicación. |
| `medio_url` | `string` | Dominio fuente registrado en GDELT. |
| `timestamp` | `datetime` | Fecha y hora de publicación en zona horaria `Europe/Madrid`. |
| `cluster_id` | `string` | Identificador del clúster asignado (clave foránea hacia `events._id`). |

---

## Cómo cargar el dataset

### Con `datasets` (Hugging Face)

```python
from datasets import load_dataset

# Cargar los eventos agregados (configuración por defecto)
events = load_dataset("eriksarriegui/nunc-news-dataset", "events", split="train")

# Cargar los artículos individuales
news = load_dataset("eriksarriegui/nunc-news-dataset", "news", split="train")
```

### Con `polars`
```python
import polars as pl

# Leer todos los lotes de eventos
df_events = pl.read_parquet("hf://datasets/eriksarriegui/nunc-news-dataset/events/*.parquet")

# Leer todos los lotes de noticias
df_news = pl.read_parquet("hf://datasets/eriksarriegui/nunc-news-dataset/news/*.parquet")
```

## Metodología y Pipeline ETL

1. **Extracción (GDELT / BigQuery):** Cada 24 horas se consultan las últimas publicaciones en GDELT (`gdelt-bq.gdeltv2.gkg_partitioned`) filtradas por una lista curada de **44 medios de comunicación españoles** (prensa generalista, económica, deportiva, agencias y medios autonómicos).
2. **Normalización de métricas de tono:** Los campos `AvgTone` y `Polarity` originales de GDELT (`V2Tone`) se reescalan al rango `[0, 100]` mediante transformaciones no lineales:
   * `AvgTone_norm = 100 / (1 + exp(-0.3 * AvgTone))`
   * `Polarity_norm = 100 * (1 - exp(-0.18 * Polarity))`
3. **Clustering semántico:** Los titulares se vectorizan usando el modelo [`microsoft/harrier-oss-v1-0.6b`](https://huggingface.co/microsoft/harrier-oss-v1-0.6b) y se aplica **Clustering Jerárquico Aglomerativo** (`AgglomerativeClustering`) con distancia del coseno.
4. **Síntesis y categorización (GenAI):** Los clústeres que superan el filtro de relevancia (`n_noticias > 3` y `n_medios > 1`) se procesan con **`gpt-5.4-mini`** (salida estructurada) para generar un titular unificado, un resumen fáctico sin metanarrativa y su clasificación en una única categoría.

---

## Categorías disponibles

* `Política (Nacional e Internacional)`
* `Deporte (Fútbol, polideportivo y fichajes)`
* `Economía y Bolsa (Finanzas, empresas y mercados)`
* `Sociedad y Sucesos (Eventos locales, crímenes y cotilleos de actualidad)`
* `Cultura y Espectáculos (Cine, música, series y crítica literaria)`
* `Horóscopo y Pasatiempos (Crucigramas, sudokus y predicciones astrales idénticas para un millón de personas)`
* `Loterías y Sorteos (Resultados del Euromillones, Primitiva y cupones varios)`
* `Promociones y Publirreportajes (Anuncios disfrazados de noticias, cupones de descuento y la mítica cubertería que consigues con 20 cupones y 5 euros)`

---

## Medios monitorizados (44 fuentes)

<details>
<summary>Ver listado completo de medios incluidos</summary>

- 20Minutos (`20minutos.es`)
- ABC (`abc.es`)
- Antena3 (`antena3.com`)
- Ara (`ara.cat`)
- AS (`as.com`)
- Cadena SER (`cadenaser.com`)
- Cinco Días (`cincodias.elpais.com`)
- Cope (`cope.es`)
- Cuatro (`cuatro.com`)
- Diario De Mallorca (`diariodemallorca.es`)
- Diario Vasco (`diariovasco.com`)
- EFE (`efe.com`)
- El Confidencial (`elconfidencial.com`)
- El Correo (`elcorreo.com`)
- El Debate (`eldebate.com`)
- El Diario (`eldiario.es`)
- El Economista (`eleconomista.es`)
- El Mundo (`elmundo.es`)
- El País (`elpais.com`)
- El Periódico (`elperiodico.com`)
- El Español (`elespanol.com`)
- El Independiente (`elindependiente.com`)
- Europa Press (`europapress.es`)
- Expansión (`expansion.com`)
- Heraldo (`heraldo.es`)
- Huffington Post (`huffingtonpost.es`)
- La Opinión De Murcia (`laopiniondemurcia.es`)
- La Razón (`larazon.es`)
- La Vanguardia (`lavanguardia.com`)
- La Voz De Galicia (`lavozdegalicia.es`)
- Las Provincias (`lasprovincias.es`)
- laSexta (`lasexta.com`)
- Levante Emv (`levante-emv.com`)
- Marca (`marca.com`)
- Mundo Deportivo (`mundodeportivo.com`)
- Nació Digital (`naciodigital.cat`)
- Odiario (`okdiario.com`)
- Onda Cero (`ondacero.es`)
- Público (`publico.es`)
- RTVE (`rtve.es`)
- Sport (`sport.es`)
- Telecinco (`telecinco.es`)
- Vilaweb (`vilaweb.cat`)
- Vozpópuli (`vozpopuli.com`)

</details>

---

## Limitaciones y consideraciones

* **Dependencia de titulares:** Tanto el clustering semántico como la generación de resúmenes se basan exclusivamente en los titulares extraídos de GDELT (`<PAGE_TITLE>`), no en el cuerpo completo de la noticia.
* **Cobertura temporal:** Los datos se actualizan en lotes diarios; posibles incidencias en la ingesta de GDELT o cambios en las URLs de los medios pueden afectar puntualmente al volumen de un lote.

## Licencia y Condiciones de Uso
Este dataset se distribuye bajo la licencia Apache License 2.0, lo que permite su uso libre, modificación, redistribución y explotación tanto para fines académicos como comerciales, sin garantías de ningún tipo ("AS IS") y requiriendo mantener el aviso de licencia y atribución al proyecto.

Cualquier uso, derivación o integración de estos datos debe cumplir de forma independiente y vinculante con:

1. Los Términos de Servicio y Políticas de Uso de OpenAI, derivados de la generación sintética de los campos titulo y resumen.
2. La legislación europea y española aplicable, en particular las normativas de propiedad intelectual relativas a minería de textos y datos (TDM) y regulaciones en materia de inteligencia artificial y protección de datos.