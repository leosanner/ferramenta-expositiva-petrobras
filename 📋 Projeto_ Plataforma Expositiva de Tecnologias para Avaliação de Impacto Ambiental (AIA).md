# 📋 Projeto: Plataforma Expositiva de Tecnologias para Avaliação de Impacto Ambiental (AIA)

## 🎯 Objetivo do Projeto

Desenvolver uma **plataforma web expositiva** que apresente um conjunto estruturado de tecnologias, artigos científicos e áreas de aplicação relacionadas à **Avaliação de Impacto Ambiental (AIA)**. A plataforma deve permitir navegação intuitiva através de uma hierarquia clara de informações.

## 📐 Arquitetura de Informação

A plataforma segue uma **hierarquia de navegação em três níveis**:

```
TECNOLOGIA ESPECÍFICA
    ↓
ARTIGOS RELACIONADOS
    ↓
ÁREAS DE AIA
```

### Estrutura Detalhada:

1. **Tecnologia Específica**
   - Descrição técnica da tecnologia
   - Explicação para web (linguagem acessível)
   - Lista de artigos que utilizam essa tecnologia
   - Áreas de AIA onde é aplicável

2. **Artigo Específico**
   - Título e referência bibliográfica
   - Descrição do estudo
   - Explicação da aplicação prática
   - Tecnologias utilizadas
   - Contexto geográfico e aplicação
   - Áreas de AIA relacionadas

3. **Área de AIA**
   - Descrição da área temática
   - Explicação de sua importância
   - Tecnologias utilizadas nessa área
   - Artigos que cobrem essa área

## 📊 Componentes do Dataset

### 1. Tecnologias (76 itens)

**Definição**: Tecnologias granulares mencionadas nos artigos de referência.

**Exemplos**:
- Random Forest
- LSTM (Long Short-Term Memory)
- GIS (Geographic Information System)
- Machine Learning
- Processamento de Linguagem Natural (PLN)
- Sensoriamento Remoto
- Transformers
- Redes Neurais Convolucionais

**Campos de cada tecnologia**:
- `id`: Identificador único
- `nome`: Nome da tecnologia
- `descricao`: Explicação técnica detalhada
- `explicacao_web`: Versão simplificada para público geral
- `artigos_relacionados`: Lista de IDs dos artigos que usam essa tecnologia
- `quantidade_artigos`: Número de artigos relacionados
- `areas_aia`: Áreas de AIA onde é aplicável
- `quantidade_areas`: Número de áreas

### 2. Artigos (32 itens)

**Definição**: Artigos científicos que demonstram aplicações de tecnologias em AIA.

**Exemplos**:
- "Multi-modal Stacked VAR-LSTM" (Ayasrah et al., 2024)
- "Ensemble Machine Learning (RF-ANN) e GIS" (Ahmed et al., 2021)
- "PLN com Redes Neurais Profundas (DNNs)" (Tsirmpas et al., 2024)

**Campos de cada artigo**:
- `id`: Identificador único (1-32)
- `titulo`: Título do artigo/tecnologia
- `referencia`: Autores e ano (ex: "Ayasrah et al., 2024")
- `tecnologias`: Lista de tecnologias utilizadas
- `quantidade_tecnologias`: Número de tecnologias
- `aplicacao`: Caso de uso específico
- `contexto`: Localização geográfica e contexto
- `area_aia`: Área de AIA principal
- `descricao`: Resumo detalhado do estudo
- `explicacao_web`: Explicação acessível da importância

### 3. Áreas de AIA (5 itens)

**Definição**: Grandes categorias temáticas de aplicação em Avaliação de Impacto Ambiental.

**Áreas**:

| Área | Artigos | Tecnologias | Descrição |
|------|---------|-------------|-----------|
| **Análise Preditiva** | 15 | 39 | Uso de modelos e algoritmos para prever impactos ambientais futuros |
| **Coleta de Dados** | 4 | 12 | Tecnologias para coleta e monitoramento de dados ambientais |
| **Gestão de Dados** | 7 | 18 | Sistemas e ferramentas para organizar e processar dados ambientais |
| **Interpretação de Dados** | 3 | 7 | Técnicas para extrair significado e insights de dados ambientais |
| **Participação Pública** | 3 | 5 | Ferramentas para engajar stakeholders e comunicar resultados |

**Campos de cada área**:
- `id`: Identificador único
- `area`: Nome da área
- `descricao`: Explicação detalhada da área
- `explicacao_web`: Importância e aplicações práticas
- `artigos_relacionados`: Lista de IDs dos artigos
- `quantidade_artigos`: Número de artigos
- `tecnologias_relacionadas`: Lista de tecnologias
- `quantidade_tecnologias`: Número de tecnologias

## 📁 Arquivos de Dados

### Arquivo Principal: `Dataset_AIA_Completo.xlsx`

Planilha Excel com **3 abas independentes**:

1. **Aba "Tecnologias"**: Tabela de 76 tecnologias com seus relacionamentos
2. **Aba "Artigos"**: Tabela de 32 artigos com informações completas
3. **Aba "Areas AIA"**: Tabela de 5 áreas temáticas

**Uso**: Ideal para revisão, edição manual e preenchimento de descrições.

### Arquivo Secundário: `Dataset_AIA_Estruturado.json`

Arquivo JSON com **estrutura hierárquica** pronta para integração web:

```json
{
  "tecnologias": [
    {
      "id": 1,
      "nome": "AAE",
      "descricao": "",
      "explicacao_web": "",
      "artigos": [
        {
          "id": 29,
          "titulo": "Ferramentas Tecnológicas para Desenvolvimento Sustentável",
          "referencia": "Omwoma et al., 2017",
          "aplicacao": "...",
          "contexto": "...",
          "descricao": "",
          "explicacao_web": "",
          "areas": [
            {
              "id": 1,
              "nome": "Análise Preditiva",
              "descricao": "",
              "explicacao_web": ""
            }
          ]
        }
      ]
    }
  ]
}
```

**Uso**: Integração direta em aplicações web (React, Vue, Angular, etc.)

## 🔄 Fluxo de Trabalho para Preenchimento de Conteúdo

### Fase 1: Descrições Técnicas
1. Preencher campo `descricao` em cada tecnologia
2. Preencher campo `descricao` em cada artigo
3. Preencher campo `descricao` em cada área

**Critério**: Linguagem técnica, precisa, seguindo normas ABNT

### Fase 2: Explicações para Web
1. Preencher campo `explicacao_web` em cada tecnologia
2. Preencher campo `explicacao_web` em cada artigo
3. Preencher campo `explicacao_web` em cada área

**Critério**: Linguagem acessível, clara, para público não técnico

### Fase 3: Validação e Ajustes
1. Revisar relacionamentos entre tecnologias, artigos e áreas
2. Consolidar tecnologias duplicadas ou muito similares
3. Adicionar novas tecnologias se necessário
4. Validar referências bibliográficas

## 🤖 Instruções para Agente de IA

### Tarefas Principais

O agente de IA deve ser capaz de:

1. **Gerar Descrições Técnicas**
   - Pesquisar informações sobre cada tecnologia
   - Escrever descrições técnicas detalhadas (200-300 palavras)
   - Incluir exemplos práticos de aplicação em AIA
   - Seguir norma ABNT para citações

2. **Gerar Explicações para Web**
   - Simplificar conceitos técnicos
   - Usar linguagem acessível (Flesch Reading Ease > 60)
   - Incluir analogias e exemplos do dia a dia
   - Manter precisão técnica

3. **Validar Dados**
   - Verificar consistência de relacionamentos
   - Confirmar referências bibliográficas
   - Identificar tecnologias duplicadas
   - Sugerir consolidações

4. **Enriquecer Conteúdo**
   - Adicionar links para recursos externos
   - Sugerir artigos complementares
   - Identificar lacunas de conteúdo
   - Propor novas tecnologias relevantes

### Formato de Saída

Todas as descrições devem seguir:

- **Tamanho**: 200-300 palavras para descrições técnicas, 150-200 para web
- **Estrutura**: Introdução, desenvolvimento, aplicação em AIA, conclusão
- **Citações**: Formato ABNT (Autor, Ano)
- **Linguagem**: Português brasileiro, Apto 11 (conforme norma do projeto)
- **Tom**: Profissional e informativo

### Exemplo de Descrição Técnica

**Tecnologia**: Random Forest

**Descrição Técnica**:
> O Random Forest é um algoritmo de aprendizado de máquina supervisionado que constrói múltiplas árvores de decisão durante o treinamento e utiliza a votação da maioria para classificação ou regressão. Cada árvore é treinada em um subconjunto aleatório dos dados (bootstrap), e em cada nó, um subconjunto aleatório de características é considerado para divisão. Essa abordagem reduz o overfitting e aumenta a robustez do modelo. Em aplicações de AIA, o Random Forest é particularmente útil para classificação de impactos ambientais, previsão de risco de deslizamentos e análise de suscetibilidade a desastres naturais. Sua capacidade de lidar com dados heterogêneos e relações não-lineares o torna especialmente adequado para problemas ambientais complexos (Ahmed et al., 2021; Heo et al., 2025).

**Explicação Web**:
> O Random Forest é como um "conselho de especialistas" que toma decisões. Em vez de um único especialista (árvore de decisão), você tem muitos, cada um analisando o problema de forma ligeiramente diferente. Quando precisam tomar uma decisão, votam juntos. Na Avaliação de Impacto Ambiental, isso ajuda a prever problemas como deslizamentos de terra ou mudanças no terreno com maior precisão.

## 🌐 Integração Web

### Tecnologias Recomendadas

- **Frontend**: React, Vue.js ou Next.js
- **Backend**: Node.js, Python (FastAPI) ou similar
- **Banco de Dados**: MongoDB (JSON nativo) ou PostgreSQL
- **Visualização**: D3.js, Chart.js ou Plotly

### Endpoints Sugeridos

```
GET /api/tecnologias              # Lista todas as tecnologias
GET /api/tecnologias/:id          # Detalhes de uma tecnologia
GET /api/tecnologias/:id/artigos  # Artigos de uma tecnologia
GET /api/artigos                  # Lista todos os artigos
GET /api/artigos/:id              # Detalhes de um artigo
GET /api/areas                    # Lista todas as áreas
GET /api/areas/:id                # Detalhes de uma área
GET /api/areas/:id/tecnologias    # Tecnologias de uma área
```

### Estrutura de Pastas Sugerida

```
projeto-aia/
├── data/
│   ├── Dataset_AIA_Completo.xlsx
│   ├── Dataset_AIA_Estruturado.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── data/
│   └── package.json
├── backend/
│   ├── routes/
│   ├── models/
│   └── app.py
└── docs/
    ├── PROJETO_AIA_INSTRUCOES.md
    └── API.md
```

## 📋 Normas e Padrões

### Norma ABNT
- Seguir NBR 6023 para referências bibliográficas
- Usar fonte Apto 11 para documentação
- Estrutura: Introdução, Desenvolvimento, Conclusão

### Padrões de Nomenclatura
- Tecnologias: PascalCase ou com espaços (ex: "Random Forest", "LSTM")
- IDs: Numéricos sequenciais
- Slugs: kebab-case (ex: "random-forest", "lstm")

### Validação de Dados
- Nenhum campo obrigatório vazio após preenchimento
- Referências bibliográficas verificadas
- Relacionamentos consistentes (se artigo menciona tecnologia, ela deve estar listada)

## 🎓 Contexto de Aplicação

### Áreas de AIA Explicadas

**Análise Preditiva**: Uso de modelos matemáticos e algoritmos para prever impactos ambientais futuros. Inclui machine learning, redes neurais e sistemas de suporte à decisão.

**Coleta de Dados**: Tecnologias para monitoramento e coleta de dados ambientais em tempo real. Inclui sensoriamento remoto, drones, hiperespectrais e LiDAR.

**Gestão de Dados**: Sistemas para organizar, processar e visualizar grandes volumes de dados ambientais. Inclui GIS, bancos de dados e ferramentas web.

**Interpretação de Dados**: Técnicas para extrair significado e insights de dados ambientais brutos. Inclui PLN, transformers e análise estatística.

**Participação Pública**: Ferramentas e plataformas para engajar stakeholders e comunicar resultados de AIA. Inclui relatórios interativos e processos democráticos digitais.

## 🚀 Próximas Fases do Projeto

1. **Fase 1 (Atual)**: Estruturação do dataset
2. **Fase 2**: Preenchimento de descrições e explicações
3. **Fase 3**: Desenvolvimento da plataforma web
4. **Fase 4**: Integração de novas funcionalidades
5. **Fase 5**: Publicação e manutenção

## 📞 Contato e Suporte

Para dúvidas sobre:
- **Estrutura de dados**: Consultar este documento
- **Conteúdo técnico**: Revisar artigos de referência
- **Integração web**: Consultar documentação de APIs

---

**Última atualização**: 2026-04-08  
**Versão**: 1.0  
**Status**: Em desenvolvimento
