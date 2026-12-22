---
pretty_name: "RepoJus: Jurisprudência e Legislação Brasileiras de Inteiro Teor"
language:
- pt
language_details: pt-BR
license: cc-by-4.0
multilinguality:
- monolingual
size_categories:
- 1M<n<10M
source_datasets:
- original
annotations_creators:
- no-annotation
language_creators:
- found
task_categories:
- text-retrieval
- text-classification
- question-answering
- summarization
- text-generation
- token-classification
- sentence-similarity
task_ids:
- document-retrieval
- multi-class-classification
- named-entity-recognition
- language-modeling
tags:
- legal
- law
- brazil
- brazilian-law
- portuguese
- jurisprudencia
- jurisprudence
- case-law
- court-decisions
- legislation
- legislacao
- acordaos
- decisoes-monocraticas
- sumulas
- tribunais
- rag
- retrieval
- pretraining
- parquet
- deduplicated
configs:
- config_name: default
  default: true
  data_files:
  - split: train
    path:
    - "data/v3/**/*.parquet"
- config_name: tribunais-superiores
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=STF/**/*.parquet"
    - "data/v3/p_tribunal=STJ/**/*.parquet"
    - "data/v3/p_tribunal=STM/**/*.parquet"
    - "data/v3/p_tribunal=TST/**/*.parquet"
- config_name: justica-estadual
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJAC/**/*.parquet"
    - "data/v3/p_tribunal=TJAL/**/*.parquet"
    - "data/v3/p_tribunal=TJAM/**/*.parquet"
    - "data/v3/p_tribunal=TJAP/**/*.parquet"
    - "data/v3/p_tribunal=TJBA/**/*.parquet"
    - "data/v3/p_tribunal=TJCE/**/*.parquet"
    - "data/v3/p_tribunal=TJDFT/**/*.parquet"
    - "data/v3/p_tribunal=TJES/**/*.parquet"
    - "data/v3/p_tribunal=TJGO/**/*.parquet"
    - "data/v3/p_tribunal=TJMG/**/*.parquet"
    - "data/v3/p_tribunal=TJMS/**/*.parquet"
    - "data/v3/p_tribunal=TJMT/**/*.parquet"
    - "data/v3/p_tribunal=TJPA/**/*.parquet"
    - "data/v3/p_tribunal=TJPE/**/*.parquet"
    - "data/v3/p_tribunal=TJPI/**/*.parquet"
    - "data/v3/p_tribunal=TJPR/**/*.parquet"
    - "data/v3/p_tribunal=TJRN/**/*.parquet"
    - "data/v3/p_tribunal=TJRO/**/*.parquet"
    - "data/v3/p_tribunal=TJRR/**/*.parquet"
    - "data/v3/p_tribunal=TJRS/**/*.parquet"
    - "data/v3/p_tribunal=TJSC/**/*.parquet"
    - "data/v3/p_tribunal=TJSP/**/*.parquet"
- config_name: justica-federal
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRF2/**/*.parquet"
    - "data/v3/p_tribunal=TRF3/**/*.parquet"
    - "data/v3/p_tribunal=TRF4/**/*.parquet"
    - "data/v3/p_tribunal=TRF6/**/*.parquet"
- config_name: justica-do-trabalho
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT1/**/*.parquet"
    - "data/v3/p_tribunal=TRT10/**/*.parquet"
    - "data/v3/p_tribunal=TRT11/**/*.parquet"
    - "data/v3/p_tribunal=TRT14/**/*.parquet"
    - "data/v3/p_tribunal=TRT16/**/*.parquet"
    - "data/v3/p_tribunal=TRT17/**/*.parquet"
    - "data/v3/p_tribunal=TRT18/**/*.parquet"
    - "data/v3/p_tribunal=TRT2/**/*.parquet"
    - "data/v3/p_tribunal=TRT20/**/*.parquet"
    - "data/v3/p_tribunal=TRT21/**/*.parquet"
    - "data/v3/p_tribunal=TRT22/**/*.parquet"
    - "data/v3/p_tribunal=TRT5/**/*.parquet"
    - "data/v3/p_tribunal=TRT7/**/*.parquet"
- config_name: justica-eleitoral
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRE-PR/**/*.parquet"
- config_name: justica-militar-estadual
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMMG/**/*.parquet"
    - "data/v3/p_tribunal=TJMRS/**/*.parquet"
- config_name: tribunais-de-contas
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TCE-MT/**/*.parquet"
    - "data/v3/p_tribunal=TCE-SP/**/*.parquet"
    - "data/v3/p_tribunal=TCU/**/*.parquet"
- config_name: orgaos-administrativos
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=ANEEL/**/*.parquet"
    - "data/v3/p_tribunal=CARF/**/*.parquet"
    - "data/v3/p_tribunal=CVM/**/*.parquet"
- config_name: tribunal-aneel
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=ANEEL/**/*.parquet"
- config_name: tribunal-carf
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=CARF/**/*.parquet"
- config_name: tribunal-cvm
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=CVM/**/*.parquet"
- config_name: tribunal-stf
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=STF/**/*.parquet"
- config_name: tribunal-stj
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=STJ/**/*.parquet"
- config_name: tribunal-stm
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=STM/**/*.parquet"
- config_name: tribunal-tce-mt
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TCE-MT/**/*.parquet"
- config_name: tribunal-tce-sp
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TCE-SP/**/*.parquet"
- config_name: tribunal-tcu
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TCU/**/*.parquet"
- config_name: tribunal-tjac
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJAC/**/*.parquet"
- config_name: tribunal-tjal
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJAL/**/*.parquet"
- config_name: tribunal-tjam
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJAM/**/*.parquet"
- config_name: tribunal-tjap
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJAP/**/*.parquet"
- config_name: tribunal-tjba
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJBA/**/*.parquet"
- config_name: tribunal-tjce
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJCE/**/*.parquet"
- config_name: tribunal-tjdft
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJDFT/**/*.parquet"
- config_name: tribunal-tjes
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJES/**/*.parquet"
- config_name: tribunal-tjgo
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJGO/**/*.parquet"
- config_name: tribunal-tjmg
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMG/**/*.parquet"
- config_name: tribunal-tjmmg
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMMG/**/*.parquet"
- config_name: tribunal-tjmrs
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMRS/**/*.parquet"
- config_name: tribunal-tjms
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMS/**/*.parquet"
- config_name: tribunal-tjmt
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJMT/**/*.parquet"
- config_name: tribunal-tjpa
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJPA/**/*.parquet"
- config_name: tribunal-tjpe
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJPE/**/*.parquet"
- config_name: tribunal-tjpi
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJPI/**/*.parquet"
- config_name: tribunal-tjpr
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJPR/**/*.parquet"
- config_name: tribunal-tjrn
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJRN/**/*.parquet"
- config_name: tribunal-tjro
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJRO/**/*.parquet"
- config_name: tribunal-tjrr
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJRR/**/*.parquet"
- config_name: tribunal-tjrs
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJRS/**/*.parquet"
- config_name: tribunal-tjsc
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJSC/**/*.parquet"
- config_name: tribunal-tjsp
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TJSP/**/*.parquet"
- config_name: tribunal-tre-pr
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRE-PR/**/*.parquet"
- config_name: tribunal-trf2
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRF2/**/*.parquet"
- config_name: tribunal-trf3
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRF3/**/*.parquet"
- config_name: tribunal-trf4
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRF4/**/*.parquet"
- config_name: tribunal-trf6
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRF6/**/*.parquet"
- config_name: tribunal-trt1
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT1/**/*.parquet"
- config_name: tribunal-trt10
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT10/**/*.parquet"
- config_name: tribunal-trt11
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT11/**/*.parquet"
- config_name: tribunal-trt14
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT14/**/*.parquet"
- config_name: tribunal-trt16
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT16/**/*.parquet"
- config_name: tribunal-trt17
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT17/**/*.parquet"
- config_name: tribunal-trt18
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT18/**/*.parquet"
- config_name: tribunal-trt2
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT2/**/*.parquet"
- config_name: tribunal-trt20
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT20/**/*.parquet"
- config_name: tribunal-trt21
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT21/**/*.parquet"
- config_name: tribunal-trt22
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT22/**/*.parquet"
- config_name: tribunal-trt5
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT5/**/*.parquet"
- config_name: tribunal-trt7
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TRT7/**/*.parquet"
- config_name: tribunal-tst
  data_files:
  - split: train
    path:
    - "data/v3/p_tribunal=TST/**/*.parquet"
- config_name: legislacao
  data_files:
  - split: train
    path: "legislacao/normas.parquet"
- config_name: legislacao-alteracoes
  data_files:
  - split: train
    path: "legislacao/alteracoes.parquet"
---

<p align="center">
  <img src="https://huggingface.co/datasets/andrebadini/repojus/resolve/main/assets/banner.png" alt="RepoJus — jurisprudência e legislação brasileiras de inteiro teor" width="100%">
</p>

<div align="center" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px"><img alt="decisões: 13,5 mi" src="https://img.shields.io/badge/decisões-13,5%20mi-0b1729?style=flat-square"> <img alt="tribunais e órgãos: 52" src="https://img.shields.io/badge/tribunais%20e%20órgãos-52-1c5cab?style=flat-square"> <img alt="normas: 469 mil" src="https://img.shields.io/badge/normas-469%20mil-6250d6?style=flat-square"> <img alt="snapshot: v3 · 2026-12-05" src="https://img.shields.io/badge/snapshot-v3%20·%202026--12--05-d9b56c?style=flat-square"> <img alt="formato: Parquet (zstd)" src="https://img.shields.io/badge/formato-Parquet%20(zstd)-52514e?style=flat-square"> <img alt="licença: CC BY 4.0" src="https://img.shields.io/badge/licença-CC%20BY%204.0-008300?style=flat-square"> <img alt="idioma: pt-BR" src="https://img.shields.io/badge/idioma-pt--BR-52514e?style=flat-square"></div>

<p align="center">
  <a href="#📌-em-resumo">Resumo</a> ·
  <a href="#🏛️-cobertura">Cobertura</a> ·
  <a href="#📜-legislação">Legislação</a> ·
  <a href="#🚀-como-usar">Como usar</a> ·
  <a href="#🧬-esquema">Esquema</a> ·
  <a href="#🔬-construção-e-qualidade">Construção</a> ·
  <a href="#📝-citação">Citação</a>
</p>

## 📌 Em resumo

O **RepoJus** é um corpus aberto, em grande escala, de **decisões judiciais e administrativas brasileiras com inteiro teor**, acompanhado de um acervo de **legislação consolidada**. Este snapshot reúne **13.483.427 decisões distintas** de **52 tribunais e órgãos** — STF, STJ, TST, STM, 22 tribunais estaduais, 4 TRFs, 13 TRTs, tribunais de contas e órgãos administrativos — e **469.175 normas** com texto integral vigente.

Os dados são o acervo efetivamente indexado pelo [JusAgora](https://jusagora.com), exportados diretamente da base de busca, deduplicados por identificador e publicados em Parquet particionado por tribunal e ano. O corpus é pensado para **pesquisa jurídica empírica, RAG, recuperação de informação, classificação, sumarização, extração de entidades e treino ou avaliação de modelos de linguagem em português**.

> **In English —** RepoJus is an open corpus of Brazilian court and administrative decisions with full text (13,483,427 unique decisions from 52 courts and bodies) plus 469,175 consolidated statutes and regulations. Parquet, Hive-partitioned by court and year, CC BY 4.0. Load one court with `load_dataset("andrebadini/repojus", "tribunal-stf", streaming=True)`.

| Indicador | Valor |
| :--- | ---: |
| Decisões distintas (`doc_id`) | 13.483.427 |
| Tribunais e órgãos | 52 |
| Caracteres de texto | 173,7 bilhões |
| Com inteiro teor | 12.401.324 (92,0%) |
| Só ementa (sem inteiro teor no registro) | 1.082.040 (8,0%) |
| Com data nos metadados (julgamento ou publicação)² | 13.221.869 (98,1%) |
| Anos cobertos¹ | 1969–2026 |
| Normas com texto integral | 469.175 |
| Relações de alteração entre normas | 94.193 |
| Shards Parquet de decisões | 828 (45,7 GB) |
| Data do snapshot | 2026-12-05 |

<sub>¹ Ano do julgamento ou da publicação; o 1% de datas mais antigas de cada tribunal é desconsiderado (erros de digitação na fonte). ² Datas que a fonte publica em campos estruturados; independentemente disso, a data do julgamento consta do próprio inteiro teor (ver [Datas](#datas)).</sub>

### Nesta atualização (2026-12-05)

- **Decisões**: 13.483.427 (eram 9.846.812 em 2026-10-30; +3.636.615), de 52 tribunais e órgãos (eram 48).
- **Legislação**: 469.175 normas (eram 159.557; +309.618), com normas estaduais de SP, PR, SC, GO, ES, CE e MT.
- Mesmo esquema 3.0.0 e mesma estrutura de pastas: quem lê `data/v3/` e `legislacao/` não precisa mudar nada.

### O que mudou em relação ao snapshot v2

- **13,5 mi decisões** (eram 4,1 mi) e **52 tribunais e órgãos** (eram 15): entram TRFs, TRTs, TST, tribunais estaduais de todas as regiões, tribunais de contas e a ANEEL.
- **Legislação**: nova configuração `legislacao`, com leis, decretos, medidas provisórias, emendas, resoluções do BACEN/CMN, CNJ, CVM, súmulas do STF e normas estaduais de SP, PR, SC, GO, ES, CE e MT, além do grafo de alterações (`legislacao-alteracoes`).
- **Datas mais claras**: separamos a data de julgamento publicada em metadado, a data oficial complementar, a data de publicação e a data provável extraída do texto (ver [Datas](#datas)).
- **Esquema 3.0.0** mais enxuto, com `segmento`, `tipo_decisao` normalizado, `texto_sha256`, `texto_chars` e metadados de proveniência preservados em `metadata_extra_json`.
- O snapshot v2 continua acessível e imutável no commit [`5791ee7`](https://huggingface.co/datasets/andrebadini/repojus/tree/5791ee745a5f63a9280bcf7e94e0242eaae88911).

## 🏛️ Cobertura

<p align="center"><img src="https://huggingface.co/datasets/andrebadini/repojus/resolve/main/assets/decisoes-por-tribunal.png" alt="Decisões por tribunal ou órgão" width="88%"></p>

### Por segmento

| Segmento | Tribunais/órgãos | Decisões | % do total | Configuração |
| :--- | ---: | ---: | ---: | :--- |
| Tribunais Superiores | 4 | 3.496.973 | 25,9% | `tribunais-superiores` |
| Justiça Estadual | 22 | 7.348.791 | 54,5% | `justica-estadual` |
| Justiça Federal | 4 | 518.515 | 3,8% | `justica-federal` |
| Justiça do Trabalho | 13 | 1.671.887 | 12,4% | `justica-do-trabalho` |
| Justiça Eleitoral | 1 | 11.850 | 0,1% | `justica-eleitoral` |
| Justiça Militar Estadual | 2 | 5.640 | 0,0% | `justica-militar-estadual` |
| Tribunais de Contas | 3 | 246.627 | 1,8% | `tribunais-de-contas` |
| Órgãos administrativos | 3 | 183.144 | 1,4% | `orgaos-administrativos` |
| **Total** | **52** | **13.483.427** | **100%** | `default` |

<details>
<summary><b>Tabela completa por tribunal ou órgão</b> (clique para abrir)</summary>

| Sigla | Tribunal ou órgão | Segmento | Decisões | Período¹ | Data de julgamento em metadado² | Acórdãos | Monocráticas | Configuração |
| :--- | :--- | :--- | ---: | :---: | ---: | ---: | ---: | :--- |
| STJ | Superior Tribunal de Justiça | Tribunais Superiores | 1.497.438 | 2008–2026 | 22,8% | 510.288 | 980.884 | `tribunal-stj` |
| TJDFT | TJ do Distrito Federal e Territórios | Justiça Estadual | 1.406.769 | 2020–2026 | 47,5% | 804.017 | 602.752 | `tribunal-tjdft` |
| STF | Supremo Tribunal Federal | Tribunais Superiores | 1.107.133 | 1973–2026 | 99,8% | 468.420 | 626.484 | `tribunal-stf` |
| TJMT | TJ de Mato Grosso | Justiça Estadual | 991.594 | 2020–2026 | 100,0% | 908.245 | 82.865 | `tribunal-tjmt` |
| TST | Tribunal Superior do Trabalho | Tribunais Superiores | 887.042 | 2020–2026 | 100,0% | 887.042 | 0 | `tribunal-tst` |
| TJRS | TJ do Rio Grande do Sul | Justiça Estadual | 541.327 | 2020–2022 | 100,0% | 541.327 | 0 | `tribunal-tjrs` |
| TJCE | TJ do Ceará | Justiça Estadual | 481.760 | 2020–2026 | 100,0% | 481.760 | 0 | `tribunal-tjce` |
| TJES | TJ do Espírito Santo | Justiça Estadual | 461.092 | 2020–2026 | 46,2% | 461.092 | 0 | `tribunal-tjes` |
| TJPE | TJ de Pernambuco | Justiça Estadual | 458.172 | 2020–2026 | 100,0% | 458.172 | 0 | `tribunal-tjpe` |
| TRT5 | TRT da 5ª Região | Justiça do Trabalho | 448.747 | 2020–2026 | 0,1% | 448.747 | 0 | `tribunal-trt5` |
| TJMS | TJ de Mato Grosso do Sul | Justiça Estadual | 431.274 | 2020–2026 | 100,0% | 431.274 | 0 | `tribunal-tjms` |
| TRT2 | TRT da 2ª Região | Justiça do Trabalho | 389.476 | 2020–2022 | 13,8% | 389.476 | 0 | `tribunal-trt2` |
| TJSP | TJ de São Paulo | Justiça Estadual | 355.394 | 2016–2026 | 99,8% | 353.703 | 1.691 | `tribunal-tjsp` |
| TJRO | TJ de Rondônia | Justiça Estadual | 316.879 | 2020–2026 | 97,8% | 316.879 | 0 | `tribunal-tjro` |
| TJMG | TJ de Minas Gerais | Justiça Estadual | 289.042 | 2020–2022 | 100,0% | 289.042 | 0 | `tribunal-tjmg` |
| TJGO | TJ de Goiás | Justiça Estadual | 268.833 | 2025–2026 | 0,0% | 268.833 | 0 | `tribunal-tjgo` |
| TJPR | TJ do Paraná | Justiça Estadual | 260.676 | 2020–2026 | 100,0% | 260.676 | 0 | `tribunal-tjpr` |
| TJRN | TJ do Rio Grande do Norte | Justiça Estadual | 250.914 | 2020–2026 | 99,2% | 250.914 | 0 | `tribunal-tjrn` |
| TJPI | TJ do Piauí | Justiça Estadual | 223.125 | 2020–2026 | 49,9% | 223.125 | 0 | `tribunal-tjpi` |
| TRF3 | TRF da 3ª Região | Justiça Federal | 184.711 | 2020–2026 | 94,1% | 170.327 | 14.384 | `tribunal-trf3` |
| TCU | Tribunal de Contas da União | Tribunais de Contas | 181.281 | 2020–2026 | 100,0% | 181.281 | 0 | `tribunal-tcu` |
| TRT18 | TRT da 18ª Região | Justiça do Trabalho | 180.267 | 2020–2026 | 92,6% | 180.267 | 0 | `tribunal-trt18` |
| TRF4 | TRF da 4ª Região | Justiça Federal | 176.197 | 1995–2026 | 100,0% | 71.366 | 104.831 | `tribunal-trf4` |
| CARF | Conselho Administrativo de Recursos Fiscais | Órgãos administrativos | 172.800 | 2020–2026 | 100,0% | 172.708 | 0 | `tribunal-carf` |
| TJBA | TJ da Bahia | Justiça Estadual | 172.062 | 2021–2026 | 100,0% | 172.062 | 0 | `tribunal-tjba` |
| TRT10 | TRT da 10ª Região | Justiça do Trabalho | 167.714 | 2020–2026 | 40,7% | 167.714 | 0 | `tribunal-trt10` |
| TJPA | TJ do Pará | Justiça Estadual | 167.589 | 2020–2026 | 100,0% | 167.589 | 0 | `tribunal-tjpa` |
| TRT7 | TRT da 7ª Região | Justiça do Trabalho | 162.635 | 2020–2026 | 91,1% | 162.635 | 0 | `tribunal-trt7` |
| TJSC | TJ de Santa Catarina | Justiça Estadual | 147.674 | 2026 | 100,0% | 147.674 | 0 | `tribunal-tjsc` |
| TRF2 | TRF da 2ª Região | Justiça Federal | 98.580 | 2020–2026 | 100,0% | 23.086 | 75.494 | `tribunal-trf2` |
| TRT16 | TRT da 16ª Região | Justiça do Trabalho | 84.400 | 2020–2026 | 0,1% | 84.400 | 0 | `tribunal-trt16` |
| TRT14 | TRT da 14ª Região | Justiça do Trabalho | 75.016 | 2020–2026 | 64,2% | 75.016 | 0 | `tribunal-trt14` |
| TRT22 | TRT da 22ª Região | Justiça do Trabalho | 61.767 | 2020–2026 | 60,4% | 61.767 | 0 | `tribunal-trt22` |
| TRF6 | TRF da 6ª Região | Justiça Federal | 59.027 | 2002–2026 | 100,0% | 31.492 | 27.535 | `tribunal-trf6` |
| TJAM | TJ do Amazonas | Justiça Estadual | 45.021 | 2020–2025 | 100,0% | 45.021 | 0 | `tribunal-tjam` |
| TJAC | TJ do Acre | Justiça Estadual | 41.190 | 2020–2026 | 100,0% | 41.190 | 0 | `tribunal-tjac` |
| TRT17 | TRT da 17ª Região | Justiça do Trabalho | 37.975 | 2020–2023 | 100,0% | 37.975 | 0 | `tribunal-trt17` |
| TCE-SP | TCE de São Paulo | Tribunais de Contas | 36.777 | 2019–2026 | 100,0% | 36.777 | 0 | `tribunal-tce-sp` |
| TJAL | TJ de Alagoas | Justiça Estadual | 28.849 | 2020–2021 | 100,0% | 28.849 | 0 | `tribunal-tjal` |
| TCE-MT | TCE de Mato Grosso | Tribunais de Contas | 28.569 | 2019–2026 | 100,0% | 28.569 | 0 | `tribunal-tce-mt` |
| TRT20 | TRT da 20ª Região | Justiça do Trabalho | 24.378 | 2020–2021 | 100,0% | 24.378 | 0 | `tribunal-trt20` |
| TRT1 | TRT da 1ª Região | Justiça do Trabalho | 22.151 | 2019–2026 | 100,0% | 22.151 | 0 | `tribunal-trt1` |
| TRT21 | TRT da 21ª Região | Justiça do Trabalho | 14.648 | 2020–2021 | 100,0% | 14.648 | 0 | `tribunal-trt21` |
| TRE-PR | TRE do Paraná | Justiça Eleitoral | 11.850 | 2020–2026 | 100,0% | 11.850 | 0 | `tribunal-tre-pr` |
| TJAP | TJ do Amapá | Justiça Estadual | 9.552 | 2025–2026 | 84,5% | 9.552 | 0 | `tribunal-tjap` |
| ANEEL | Agência Nacional de Energia Elétrica | Órgãos administrativos | 8.966 | 2020–2026 | 100,0% | 8.966 | 0 | `tribunal-aneel` |
| STM | Superior Tribunal Militar | Tribunais Superiores | 5.360 | 2020–2026 | 80,4% | 4.725 | 635 | `tribunal-stm` |
| TJMMG | TJ Militar de Minas Gerais | Justiça Militar Estadual | 3.374 | 2020–2026 | 100,0% | 3.374 | 0 | `tribunal-tjmmg` |
| TRT11 | TRT da 11ª Região | Justiça do Trabalho | 2.713 | 2020–2021 | 100,0% | 2.713 | 0 | `tribunal-trt11` |
| TJMRS | TJ Militar do Rio Grande do Sul | Justiça Militar Estadual | 2.266 | 1969–2026 | 100,0% | 2.266 | 0 | `tribunal-tjmrs` |
| CVM | Comissão de Valores Mobiliários | Órgãos administrativos | 1.378 | 2000–2025 | 100,0% | 1.378 | 0 | `tribunal-cvm` |
| TJRR | TJ de Roraima | Justiça Estadual | 3 | 2025 | 0,0% | 3 | 0 | `tribunal-tjrr` |

¹ Anos que concentram 99% das decisões datadas (o 1% mais antigo é descartado para não deixar um erro de digitação na fonte esticar o período). ² Percentual cuja data de julgamento vem em campo estruturado da fonte (da própria linha ou da camada complementar). Nos demais, a data está no inteiro teor e, em regra, a data de publicação está nos metadados.

</details>

<p align="center"><img src="https://huggingface.co/datasets/andrebadini/repojus/resolve/main/assets/decisoes-por-ano.png" alt="Decisões por ano" width="88%"></p>

<p align="center"><img src="https://huggingface.co/datasets/andrebadini/repojus/resolve/main/assets/decisoes-por-tipo.png" alt="Decisões por tipo" width="70%"></p>

A distribuição exata por tribunal, segmento e ano está em [`counts.csv`](counts.csv); a quantidade de linhas, bytes e o SHA-256 de cada shard estão em [`snapshot-manifest.json`](snapshot-manifest.json).

## 📜 Legislação

A configuração `legislacao` traz **469.175 normas** com o **texto integral da versão vigente consolidada** coletada das fontes oficiais (Planalto, Normas.leg, DOU, BACEN, CNJ, CVM, STF, ALESP, ALMT e portais legislativos estaduais de PR, SC, GO, ES e CE), de 1824 a 2026. São 394.448 vigentes, 73.289 revogadas por inteiro e 1.438 com situação não informada pela fonte ou com quase todo o texto riscado sem nota de revogação integral — ao todo, 1574 milhões de caracteres.

**Revogação total × revogação de dispositivos.** `situacao = revogada` só é usada quando a própria norma foi revogada por inteiro (nota oficial no topo da norma, situação do portal de origem ou todos os artigos de conteúdo revogados, sem contar a cláusula de vigência). Quando apenas artigos, parágrafos ou incisos foram revogados — inclusive por uma norma cuja ementa diz “revoga dispositivos da Lei …” —, a norma segue `vigente` e recebe `revogacao_parcial = true` e a contagem `dispositivos_revogados` — apurado nos textos em que a revogação vem anotada artigo a artigo (Planalto, ALMT e portais estaduais): 3.291 normas nesta versão.

<p align="center"><img src="https://huggingface.co/datasets/andrebadini/repojus/resolve/main/assets/legislacao-por-orgao.png" alt="Legislação por órgão emissor" width="88%"></p>

| Tipo de norma | Normas |
| :--- | ---: |
| Decreto | 282.230 |
| Lei | 147.980 |
| Resolução | 18.911 |
| Lei Complementar | 5.505 |
| Circular | 3.966 |
| Carta Circular | 1.961 |
| Decreto legislativo | 1.927 |
| Medida Provisória | 1.798 |
| Instrução Normativa | 1.016 |
| Emenda Constitucional | 885 |
| Decreto-Lei | 866 |
| Súmula | 736 |
| Ato Declaratório | 367 |
| Instrução | 277 |
| Outros tipos | 750 |

A configuração `legislacao-alteracoes` publica o grafo **norma alteradora → norma alterada** (94.193 relações: 58.375 confirmadas e 35.818 prováveis). Relações descartadas na revisão não são publicadas. O campo `alterada_por` de cada norma lista apenas as alterações confirmadas.

Para navegar sem baixar os textos, use o índice leve [`legislacao/normas-indice.csv`](legislacao/normas-indice.csv) (uma linha por norma, sem o texto).

## 🚀 Como usar

### `datasets` (streaming, sem baixar tudo)

```python
from datasets import load_dataset

# Um tribunal
stf = load_dataset("andrebadini/repojus", "tribunal-stf", split="train", streaming=True)
for d in stf.take(2):
    print(d["processo"], d["data_julgamento"], d["texto_integral"][:200])

# Um segmento inteiro
trabalho = load_dataset("andrebadini/repojus", "justica-do-trabalho", split="train", streaming=True)

# Legislação
normas = load_dataset("andrebadini/repojus", "legislacao", split="train")
cf88 = normas.filter(lambda r: r["norm_id"] == "br:federal:constituicao:_:1988")
```

### DuckDB direto no Hub (só lê as colunas e partições necessárias)

```sql
-- Quantas decisões por tribunal e ano
SELECT tribunal, ano, count(*) AS decisoes
FROM 'hf://datasets/andrebadini/repojus/data/v3/**/*.parquet'
GROUP BY ALL ORDER BY tribunal, ano;

-- Acórdãos do STJ de 2025 que citam o Tema 1.076
SELECT doc_id, processo, relator, data_julgamento, url
FROM 'hf://datasets/andrebadini/repojus/data/v3/p_tribunal=STJ/p_ano=2025/*.parquet'
WHERE tipo_decisao = 'acordao' AND texto_integral ILIKE '%tema 1.076%';
```

### Polars / pandas

```python
import polars as pl

df = (pl.scan_parquet("hf://datasets/andrebadini/repojus/data/v3/p_tribunal=TJMT/**/*.parquet")
        .filter(pl.col("ano") >= 2024)
        .select("doc_id", "processo", "relator", "orgao_julgador", "data_julgamento", "texto_integral")
        .collect())
```

### Reprodutibilidade

Fixe a revisão (commit) ao publicar resultados: `load_dataset(..., revision="<commit>")` ou `hf://datasets/andrebadini/repojus@<commit>/...`. Cada shard tem SHA-256 em `snapshot-manifest.json`, e o `logical_digest` resume o snapshot inteiro.

## 🗂️ Arquivos e configurações

```text
data/v3/
  p_tribunal=<SIGLA>/            # STF, STJ, TJSP, TRT5, TCE-SP, CARF...
    p_ano=<AAAA | sem-data>/     # ano do julgamento (ou da publicação, na falta dele)
      part-00000.parquet         # zstd; row groups de ~32 MB de texto
legislacao/
  normas.parquet                 # normas com texto integral vigente
  normas-indice.csv              # índice leve, sem texto
  alteracoes.parquet             # grafo de alterações entre normas
counts.csv                       # decisões por tribunal, segmento e ano
snapshot-manifest.json           # caminho, linhas, bytes e SHA-256 de cada shard
schema.json                      # esquema Arrow 3.0.0
assets/                          # banner e gráficos deste card
```

| Configuração | Conteúdo |
| :--- | :--- |
| `default` | todas as decisões |
| `tribunais-superiores` | Tribunais Superiores (STF, STJ, STM, TST) |
| `justica-estadual` | Justiça Estadual (TJAC, TJAL, TJAM, TJAP, TJBA, TJCE, TJDFT, TJES, TJGO, TJMG, TJMS, TJMT, TJPA, TJPE, TJPI, TJPR, TJRN, TJRO, TJRR, TJRS, TJSC, TJSP) |
| `justica-federal` | Justiça Federal (TRF2, TRF3, TRF4, TRF6) |
| `justica-do-trabalho` | Justiça do Trabalho (TRT1, TRT10, TRT11, TRT14, TRT16, TRT17, TRT18, TRT2, TRT20, TRT21, TRT22, TRT5, TRT7) |
| `justica-eleitoral` | Justiça Eleitoral (TRE-PR) |
| `justica-militar-estadual` | Justiça Militar Estadual (TJMMG, TJMRS) |
| `tribunais-de-contas` | Tribunais de Contas (TCE-MT, TCE-SP, TCU) |
| `orgaos-administrativos` | Órgãos administrativos (ANEEL, CARF, CVM) |
| `tribunal-<sigla>` | um tribunal ou órgão (ex.: `tribunal-stf`, `tribunal-tjsp`, `tribunal-trt5`, `tribunal-tce-sp`) |
| `legislacao` | normas com texto integral |
| `legislacao-alteracoes` | relações de alteração entre normas |

> A pasta `lance/` é uma cópia de segurança operacional do índice vetorial do JusAgora e **não faz parte do dataset**; nenhuma configuração aponta para ela.

## 🧬 Esquema

### Decisões (`schema_version = 3.0.0`)

Todos os campos de texto são não nulos; ausência é a string vazia.

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `doc_id` | string | Identificador estável do julgado no JusAgora (chave de deduplicação). |
| `normalized_hash` | string | Hash de conteúdo normalizado da coleta (quando existe); liga ao snapshot v2. |
| `tribunal` | string | Sigla do tribunal ou órgão (`STF`, `TJSP`, `TRT5`, `TCE-SP`, `CARF`…). |
| `segmento` | string | Segmento: Tribunais Superiores, Justiça Estadual, Federal, do Trabalho, Eleitoral, Militar Estadual, Tribunais de Contas, Órgãos administrativos. |
| `tipo_decisao` | string | `acordao`, `monocratica`, `sumula`, `informativo`… ou `nao_informado`. |
| `tipo` | string | Classe/tipo como publicado pela fonte (ex.: `Apelação Cível`, `ARE`, `Recurso Ordinário Trabalhista`). |
| `processo` | string | Número do processo (CNJ quando disponível). |
| `relator` | string | Relator(a). |
| `orgao_julgador` | string | Órgão julgador (câmara, turma, seção, plenário). |
| `ramo_direito` | string | Ramo/assuntos informados pela fonte. |
| `data_julgamento` | string | Data oficial de julgamento (`AAAA-MM-DD`); vazia quando a fonte não informa. |
| `data_julgamento_complementar` | string | Data oficial obtida de outra fonte oficial para o mesmo julgado. |
| `data_julgamento_provavel` | string | Data inferida (publicação, fecho do texto) com precisão medida; nunca substitui a oficial. |
| `data_publicacao` | string | Data de publicação/disponibilização, quando informada. |
| `ano` | int16 | Ano usado na partição (0 = sem data). |
| `ano_fonte` | string | De onde veio o ano: `julgamento`, `julgamento_complementar`, `publicacao` ou `desconhecido`. |
| `texto_integral` | large_string | Inteiro teor normalizado (texto da decisão); nos registros marcados como só ementa, o texto da ementa. |
| `texto_busca` | large_string | Ementa publicada pela fonte, usada na indexação **quando difere** do início do texto; vazio quando seria só um trecho repetido. |
| `texto_chars` | int32 | Tamanho do inteiro teor em caracteres. |
| `texto_sha256` | string | SHA-256 do inteiro teor (útil para deduplicar por conteúdo). |
| `url` | string | Endereço público de origem, quando disponível. |
| `captured_at` | string | Momento da captura na fonte (UTC). |
| `fonte_tabela` | string | `stream` (coleta contínua) ou `legado` (acervo importado). |
| `metadata_extra_json` | large_string | Metadados de origem e proveniência em JSON (campos específicos de cada tribunal). Registros com só a ementa trazem `tipo_texto` = `so_ementa` e `texto_completo` = `false`. |
| `schema_version` | string | Versão do esquema (`3.0.0`). |

### Legislação (`legislacao/normas.parquet`)

| Campo(s) | Descrição |
| :--- | :--- |
| `norm_id` | Identificador estável (ex.: `br:federal:lei:8078:1990`). |
| `orgao / orgao_nome / esfera` | Órgão emissor e esfera (federal/estadual). |
| `tipo, numero, ano` | Espécie normativa, número e ano. |
| `data_norma, data_publicacao` | Datas de assinatura e publicação. |
| `titulo, apelido, ementa` | Título oficial, nome popular (ex.: *Código de Defesa do Consumidor*) e ementa. |
| `situacao` | `vigente`, `revogada` (por inteiro) ou `desconhecida`. |
| `revogacao_parcial, dispositivos_revogados` | Norma vigente com dispositivos revogados e quantos artigos estão revogados. |
| `fonte, url_oficial` | Portal de origem e endereço oficial. |
| `texto, texto_chars, texto_sha256` | Texto integral da versão vigente consolidada. |
| `versao_coletada_em, versoes_armazenadas` | Quando a versão foi coletada e quantas versões o acervo guarda. |
| `alterada_por` | Normas alteradoras confirmadas. |
| `metadata_json` | Metadados adicionais da fonte. |

`legislacao/alteracoes.parquet`: `norma_alvo`, `norma_alteradora`, `relacao` (`altera`/`regulamenta`), `status` (`confirmada`/`provavel`), `origem`, `confianca`, `detectada_em`.

## 🔬 Construção e qualidade

1. **Fonte única de verdade.** A exportação lê, somente leitura, exatamente as tabelas que a busca do JusAgora consulta (coleta contínua + acervos importados), na mesma ordem usada pela estatística pública do site.
2. **Deduplicação.** Uma decisão presente em mais de uma tabela entra uma única vez, pela primeira ocorrência do `doc_id`. Para deduplicar também por conteúdo, use `texto_sha256`.
3. **Normalização leve.** Datas em ISO 8601, siglas de tribunal padronizadas, `tipo_decisao` normalizado; o texto não é reescrito.
4. **Integridade.** Cada shard tem linhas, bytes e SHA-256 no manifesto; o `logical_digest` resume o snapshot.
5. **Nada é descartado por falta de data.** Julgados sem data entram na partição `p_ano=sem-data`.

### Datas

**92,0% das decisões trazem o inteiro teor, e é nele que a data do julgamento fica registrada; 1.082.040 registros trazem apenas a ementa (marcados em `metadata_extra_json`); 63 vieram da fonte sem texto.** Os percentuais abaixo medem apenas o que cada fonte publica em **campos estruturados de metadados**; quando a data de julgamento não vem nesses campos, ela continua disponível no próprio texto da decisão (em regra no cabeçalho, na certidão de julgamento, no fecho — “Brasília, 12 de março de 2025” — ou na assinatura eletrônica) e pode ser extraída dele.

| Data em metadado | Decisões | % |
| :--- | ---: | ---: |
| Data de julgamento (`data_julgamento` ou `data_julgamento_complementar`) | 9.887.856 | 73,3% |
| Só data de publicação (`data_publicacao`) | 3.334.013 | 24,7% |
| **Alguma data em metadado** | **13.221.869** | **98,1%** |
| Data apenas no inteiro teor | 261.558 | 1,9% |

- `data_julgamento` guarda somente a data **oficial** publicada em metadado pela fonte; nunca é preenchida por inferência. Isso preserva a rastreabilidade: quem precisa da data de cada julgado pode extraí-la do `texto_integral`.
- Fontes como o DJEN (decisões monocráticas do STJ) e parte dos TRTs publicam a decisão com a data de **publicação** nos metadados, não a de julgamento. Esses julgados ficam particionados pelo ano de publicação (`ano_fonte = publicacao`), o que explica a concentração de decisões do STJ em 2025–2026.
- `data_julgamento_provavel` é uma estimativa extraída do texto, com precisão medida por tribunal e regra; serve para recortes aproximados.

### Limitações

- Cobertura não é completude: a quantidade de cada tribunal reflete o que já foi coletado, e a coleta continua.
- Metadados (relator, órgão, classe) dependem da qualidade de cada fonte e podem vir vazios.
- 1.082.040 registros trazem apenas a ementa, sem o inteiro teor; eles vêm marcados em `metadata_extra_json` com `"tipo_texto": "so_ementa"` e `"texto_completo": false`. Filtre por esses campos se precisar de inteiro teor.
- O texto normalizado não substitui a publicação oficial. Confira sempre a `url` antes de uso jurídico sensível.

## ⚖️ Privacidade, ética e licença

Todas as decisões e normas foram obtidas em fontes públicas oficiais. Ainda assim, textos judiciais podem conter nomes de partes, advogados e testemunhas tal como publicados. Não use o dataset para perfilamento de pessoas, assédio, discriminação ou decisões automatizadas de alto impacto sem revisão humana e base legal adequada (LGPD). Pedidos de remoção podem ser feitos nas [Discussões](https://huggingface.co/datasets/andrebadini/repojus/discussions).

Atos oficiais (leis, decisões judiciais e atos administrativos) não são objeto de proteção autoral (Lei 9.610/1998, art. 8º, IV). A seleção, organização, normalização, metadados e documentação do RepoJus são licenciados sob **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br)**: cite o dataset e o commit utilizado.

## 🕰️ Versões

| Snapshot | Data | Decisões | Órgãos | Formato | Revisão |
| :--- | :--- | ---: | ---: | :--- | :--- |
| **v3** (atual) | 2026-12-05 | 13.483.427 | 52 | Parquet, esquema 3.0.0 + legislação | `main` |
| v2 | 2026-07-29 | 4.106.391 | 15 | Parquet, esquema 2.0.0 | [`5791ee7`](https://huggingface.co/datasets/andrebadini/repojus/tree/5791ee745a5f63a9280bcf7e94e0242eaae88911) |
| v1 | 2026-06-12 | 3.129.257 | — | JSONL.gz | [`b0b750e`](https://huggingface.co/datasets/andrebadini/repojus/tree/b0b750e45bdf51f378bc57e25a5c15f92b51c900) |

As pastas `history/` e `evidence/` preservam a proveniência dos snapshots anteriores.

## 📝 Citação

```bibtex
@misc{badini_repojus_2026,
  author    = {Badini, Andr{\'e} Carvalho Rondon},
  title     = {RepoJus: Jurisprud{\^e}ncia e Legisla{\c{c}}{\~a}o Brasileiras de Inteiro Teor},
  year      = {2026},
  publisher = {Hugging Face},
  howpublished = {\url{https://huggingface.co/datasets/andrebadini/repojus}},
  note      = {Snapshot v3, 2026-12-05}
}
```

## 🤝 Contato

- Discussões e relatos de problema: [Hugging Face Community](https://huggingface.co/datasets/andrebadini/repojus/discussions) — informe `doc_id`, configuração, caminho do shard e commit.
- Busca e análise sobre este acervo: [JusAgora](https://jusagora.com)
- GitHub: [@andrebadini](https://github.com/andrebadini) · X: [@_Andre_Badini](https://x.com/_Andre_Badini) · Instagram: [@andrebadini](https://www.instagram.com/andrebadini/)
- Site pessoal: [andrebadini.com](https://andrebadini.com)
- Artigos: [Migalhas — André Carvalho Rondon Badini](https://www.migalhas.com.br/autor/andre-carvalho-rondon-badini)
