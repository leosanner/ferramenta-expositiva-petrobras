export type RawArea = {
  id: number;
  nome: string;
  descricao: string;
  explicacao_web: string;
};

export type RawArtigo = {
  id: number;
  titulo: string;
  referencia: string;
  aplicacao: string;
  contexto: string;
  descricao: string;
  explicacao_web: string;
  areas: RawArea[];
};

export type RawTecnologia = {
  id: number;
  nome: string;
  descricao: string;
  explicacao_web: string;
  artigos: RawArtigo[];
};

export type RawDataset = { tecnologias: RawTecnologia[] };

export type TecnologiaRef = { id: number; nome: string };
export type ArtigoRef = { id: number; titulo: string; referencia: string };
export type AreaRef = { slug: string; nome: string };

export type Tecnologia = {
  id: number;
  nome: string;
  descricao: string;
  explicacao_web: string;
  artigos: ArtigoRef[];
  areas: AreaRef[];
};

export type Artigo = {
  id: number;
  titulo: string;
  referencia: string;
  aplicacao: string;
  contexto: string;
  descricao: string;
  explicacao_web: string;
  tecnologias: TecnologiaRef[];
  areas: AreaRef[];
};

export type Area = {
  slug: string;
  nome: string;
  descricao: string;
  explicacao_web: string;
  tecnologias: TecnologiaRef[];
  artigos: ArtigoRef[];
};
