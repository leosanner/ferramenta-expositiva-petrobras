import rawData from "../../data.json";
import type {
  Area,
  Artigo,
  RawDataset,
  Tecnologia,
} from "./types";

const dataset = rawData as RawDataset;

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type Indexes = {
  tecnologias: Map<number, Tecnologia>;
  artigos: Map<number, Artigo>;
  areas: Map<string, Area>;
};

function buildIndexes(): Indexes {
  const tecnologias = new Map<number, Tecnologia>();
  const artigos = new Map<number, Artigo>();
  const areas = new Map<string, Area>();

  for (const rawTec of dataset.tecnologias) {
    const tec: Tecnologia = {
      id: rawTec.id,
      nome: rawTec.nome,
      descricao: rawTec.descricao,
      explicacao_web: rawTec.explicacao_web,
      artigos: [],
      areas: [],
    };
    tecnologias.set(rawTec.id, tec);
  }

  for (const rawTec of dataset.tecnologias) {
    const tec = tecnologias.get(rawTec.id)!;
    const tecAreaSlugs = new Set<string>();

    for (const rawArt of rawTec.artigos ?? []) {
      let art = artigos.get(rawArt.id);
      if (!art) {
        art = {
          id: rawArt.id,
          titulo: rawArt.titulo,
          referencia: rawArt.referencia,
          aplicacao: rawArt.aplicacao,
          contexto: rawArt.contexto,
          descricao: rawArt.descricao,
          explicacao_web: rawArt.explicacao_web,
          tecnologias: [],
          areas: [],
        };
        artigos.set(rawArt.id, art);
      }

      if (!art.tecnologias.some((t) => t.id === tec.id)) {
        art.tecnologias.push({ id: tec.id, nome: tec.nome });
      }
      if (!tec.artigos.some((a) => a.id === art.id)) {
        tec.artigos.push({
          id: art.id,
          titulo: art.titulo,
          referencia: art.referencia,
        });
      }

      for (const rawArea of rawArt.areas ?? []) {
        const slug = slugify(rawArea.nome);
        let area = areas.get(slug);
        if (!area) {
          area = {
            slug,
            nome: rawArea.nome,
            descricao: rawArea.descricao,
            explicacao_web: rawArea.explicacao_web,
            tecnologias: [],
            artigos: [],
          };
          areas.set(slug, area);
        } else {
          if (!area.descricao && rawArea.descricao) area.descricao = rawArea.descricao;
          if (!area.explicacao_web && rawArea.explicacao_web)
            area.explicacao_web = rawArea.explicacao_web;
        }

        if (!area.artigos.some((a) => a.id === art!.id)) {
          area.artigos.push({
            id: art.id,
            titulo: art.titulo,
            referencia: art.referencia,
          });
        }
        if (!area.tecnologias.some((t) => t.id === tec.id)) {
          area.tecnologias.push({ id: tec.id, nome: tec.nome });
        }
        if (!art.areas.some((a) => a.slug === slug)) {
          art.areas.push({ slug, nome: area.nome });
        }
        tecAreaSlugs.add(slug);
      }
    }

    for (const slug of tecAreaSlugs) {
      const area = areas.get(slug)!;
      tec.areas.push({ slug, nome: area.nome });
    }
  }

  return { tecnologias, artigos, areas };
}

const indexes = buildIndexes();

export function getTecnologias(): Tecnologia[] {
  return [...indexes.tecnologias.values()].sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR"),
  );
}

export function getTecnologiaById(id: number): Tecnologia | undefined {
  return indexes.tecnologias.get(id);
}

export function getArtigos(): Artigo[] {
  return [...indexes.artigos.values()].sort((a, b) =>
    a.titulo.localeCompare(b.titulo, "pt-BR"),
  );
}

export function getArtigoById(id: number): Artigo | undefined {
  return indexes.artigos.get(id);
}

export function getAreas(): Area[] {
  return [...indexes.areas.values()].sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR"),
  );
}

export function getAreaBySlug(slug: string): Area | undefined {
  return indexes.areas.get(slug);
}
