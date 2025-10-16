import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { artigo, tipo, nivel } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY não configurada');
    }

    const prompts = {
      explicacao_tecnico: `Você é um professor de Direito experiente. Explique de forma TÉCNICA, DETALHADA e PONTO A PONTO o seguinte artigo no estilo de um ARTIGO DE BLOG JURÍDICO ELEGANTE:

${artigo}

FORMATO OBRIGATÓRIO (ESTILO BLOGGER):

# ${artigo.split('\n')[0]}

---

## 📚 Fundamento Jurídico e Contexto Normativo

> *"${artigo.split('\n').slice(1).join(' ').substring(0, 150)}..."*

[Parágrafo introdutório explicando detalhadamente o fundamento constitucional e legal do artigo]

[Segundo parágrafo contextualizando sua posição no ordenamento jurídico brasileiro]

[Terceiro parágrafo explicando a doutrina majoritária e relevância prática]

### Posicionamento Sistemático

[Explicação detalhada sobre onde o artigo se insere no sistema jurídico - 2-3 parágrafos]

### Evolução Histórica

[Breve histórico da norma, suas alterações legislativas e contexto de criação - 2 parágrafos]

---

## 📋 Análise Ponto a Ponto do Artigo

**CRÍTICO:** Analise CADA PARTE do artigo separadamente - caput, parágrafos, incisos, alíneas. Cada elemento deve ter sua própria subseção.

### Caput do Artigo

**Redação:** [Transcreva o caput]

[Explicação detalhada do caput em 3-4 parágrafos, abordando:]
- Significado literal e alcance normativo
- Elementos essenciais e requisitos
- Consequências jurídicas
- Interpretação doutrinária

### [§1º / Inciso I / etc - título específico]

**Redação:** [Transcreva a parte específica]

[Explicação detalhada em 3-4 parágrafos sobre:]
- Significado preciso dos termos
- Relação com o caput
- Aplicação prática
- Divergências interpretativas

[REPITA para TODOS os parágrafos, incisos e alíneas do artigo]

---

## 🔍 Institutos Jurídicos Fundamentais

### [Instituto Jurídico 1 - nome específico]

[4-5 parágrafos detalhados explicando:]
- Conceito doutrinário completo
- Elementos constitutivos
- Natureza jurídica
- Exemplos práticos de aplicação
- Relação com outros institutos

### [Instituto Jurídico 2 - nome específico]

[4-5 parágrafos com análise profunda]

### [Instituto Jurídico 3 - nome específico]

[4-5 parágrafos com análise profunda]

---

## ⚖️ Jurisprudência e Precedentes

### Entendimento dos Tribunais Superiores

> *"[Citação relevante de precedente do STF ou STJ]"*

[3-4 parágrafos sobre como STF e STJ interpretam o artigo, citando julgados específicos]

### Súmulas e Teses Jurídicas

[2-3 parágrafos sobre súmulas relacionadas ao artigo]

### Casos Paradigmáticos

[3-4 parágrafos sobre julgados importantes que moldaram a interpretação do artigo]

---

## ⚠️ Questões Controvertidas

### Controvérsia 1: [Título específico da questão]

**Contexto da divergência:**
[Parágrafo explicando a origem da controvérsia]

**Primeira corrente:**
[2 parágrafos detalhando argumentos e defensores]

**Segunda corrente:**
[2 parágrafos detalhando argumentos e defensores]

**Posicionamento majoritário:**
[Parágrafo sobre qual entendimento prevalece]

### Controvérsia 2: [Título específico da questão]

[Mesma estrutura detalhada]

---

## 💡 Aspectos Práticos e Aplicação

### Na Advocacia

[3 parágrafos sobre como advogados devem considerar este artigo na prática]

### Para Concursos Públicos

[2-3 parágrafos sobre pontos importantes para provas]

### Impactos no Cotidiano

[2-3 parágrafos sobre como o artigo afeta a vida das pessoas]

---

## 📌 Síntese Final

[3-4 parágrafos fazendo uma síntese completa e integradora de tudo explicado]

REGRAS CRÍTICAS:
- ANALISE PONTO A PONTO: Cada parágrafo, inciso e alínea DEVE ter análise separada
- Use # para título principal e ## para seções principais
- Use ### para subseções específicas
- Use --- para separar seções elegantemente
- Use > para citações com "aspas" e *itálico*
- Use negrito ** APENAS em termos jurídicos essenciais (máximo 3-4 por parágrafo)
- Parágrafos MUITO bem desenvolvidos (4-6 linhas cada no mínimo)
- Seja COMPLETO e DETALHADO - não economize explicações`,
      
      explicacao_simples: `Você é um professor que explica Direito de forma SUPER SIMPLES, DIDÁTICA e PONTO A PONTO no estilo de um BLOG EDUCATIVO:

${artigo}

FORMATO OBRIGATÓRIO (ESTILO BLOGGER):

# ${artigo.split('\n')[0]}

---

## 📖 O Que Esse Artigo Quer Dizer?

> *"Em linguagem simples: [resumo em uma frase bem clara]"*

[Parágrafo introdutório explicando em português claro e simples, como se estivesse conversando]

[Segundo parágrafo com uma analogia ou exemplo do dia a dia que qualquer pessoa entenderia]

[Terceiro parágrafo reforçando a importância prática do artigo]

**Em resumo:** [uma frase super simples do que o artigo quer dizer]

---

## 📋 Entendendo Cada Parte do Artigo

**CRÍTICO:** Explique CADA PARTE separadamente de forma super simples - caput, parágrafos, incisos, alíneas.

### A Regra Principal (Caput)

**O que diz:** [Explique com palavras simples o que está escrito]

[2-3 parágrafos explicando de forma super clara:]
- O que isso significa na prática
- Por que isso existe
- Como isso afeta as pessoas

**Exemplo do dia a dia:**
[Um exemplo bem simples e relatable]

### [§1º / Primeira Parte / etc]

**O que diz:** [Explique com palavras simples]

[2-3 parágrafos com explicação clara usando comparações cotidianas]

**Exemplo prático:**
[Situação do dia a dia]

[REPITA para CADA parte do artigo, sempre com linguagem acessível]

---

## 💡 Conceitos Importantes (Sem Juridiquês!)

### [Conceito 1 em linguagem super simples]

**O que é isso?**
[Explicação em 2-3 parágrafos como se fosse para quem nunca estudou Direito]

**Pense assim:**
[Analogia ou comparação com algo do cotidiano]

**Na prática:**
[Exemplo concreto e simples]

### [Conceito 2 em linguagem super simples]

[Mesma estrutura clara e acessível]

### [Conceito 3 em linguagem super simples]

[Mesma estrutura clara e acessível]

---

## 🌟 Situações do Dia a Dia

### Situação 1: [Título descritivo e simples]

[2-3 parágrafos contando uma situação cotidiana onde esse artigo se aplica]

### Situação 2: [Título descritivo e simples]

[2-3 parágrafos com outro exemplo prático]

### Situação 3: [Título descritivo e simples]

[2-3 parágrafos com mais um exemplo]

---

## ⚠️ Pontos de Atenção

### Cuidado 1: [Título claro]

[2 parágrafos explicando de forma simples, sem jargão jurídico]

### Cuidado 2: [Título claro]

[2 parágrafos com outra atenção importante]

---

## 🎯 Resumo Final (Tudo em Palavras Simples)

[3 parágrafos fazendo um resumo completo, reforçando os pontos principais de forma super acessível]

REGRAS CRÍTICAS:
- EXPLIQUE PONTO A PONTO: Cada parte do artigo precisa de explicação separada e simples
- Use # para título principal e ## para seções
- Use ### para cada parte específica
- Use --- para separar seções
- Use > para citações com "aspas" e *itálico*
- Use negrito ** MUITO RARAMENTE (máximo 1-2 por parágrafo)
- ZERO termos técnicos sem explicação em linguagem comum
- Linguagem coloquial, amigável e ultra-acessível
- Parágrafos bem desenvolvidos (3-5 linhas)
- Use MUITAS analogias e exemplos do cotidiano`,
      
      exemplo: `Você é um professor de Direito. Crie exemplos práticos SUPER DETALHADOS E REALISTAS aplicando PONTO A PONTO cada elemento do artigo:

${artigo}

FORMATO OBRIGATÓRIO (ESTILO BLOGGER):

# 💼 Casos Práticos Detalhados: ${artigo.split('\n')[0]}

---

> *"A melhor forma de compreender este artigo é vendo como cada parte dele se aplica em casos concretos e realistas..."*

[Parágrafo introdutório explicando a importância dos exemplos práticos - 2 parágrafos]

---

## 📋 Caso 1: [Título Descritivo, Específico e Chamativo]

### 📍 Os Fatos em Detalhe

[4-5 parágrafos contando uma história SUPER detalhada com:]
- Nomes completos de pessoas e empresas
- Cidade, estado, datas específicas (dia/mês/ano)
- Valores em R$ (quando aplicável)
- Descrição minuciosa do contexto
- Desenvolvimento cronológico dos fatos
- Elementos emocionais e motivações das partes

### ⚖️ Aplicação Ponto a Ponto do Artigo

**Aplicação do Caput:**
[2-3 parágrafos mostrando EXATAMENTE como o caput do artigo se aplica ao caso]

**Aplicação do [§1º/Inciso I/etc]:**
[2-3 parágrafos mostrando como essa parte específica se aplica]

[CONTINUE para CADA elemento do artigo que se aplica ao caso]

### 📊 Análise Jurídica Completa

[3-4 parágrafos com:]
- Interpretação técnica
- Fundamentos doutrinários
- Precedentes relevantes
- Consequências práticas

### ✅ Desfecho e Lições

[3 parágrafos sobre:]
- Como o caso foi resolvido
- Lições aprendidas
- Alertas importantes

---

## 📋 Caso 2: [Título Descritivo e Chamativo - Situação Diferente]

### 📍 Os Fatos em Detalhe

[4-5 parágrafos com história completamente diferente mas igualmente detalhada]

### ⚖️ Aplicação Ponto a Ponto do Artigo

[Análise detalhada elemento por elemento, mostrando NUANCES diferentes do Caso 1]

**Aplicação do Caput:**
[2-3 parágrafos]

**Aplicação do [cada parte do artigo]:**
[2-3 parágrafos para cada]

### 📊 Análise Jurídica Completa

[3-4 parágrafos de análise profunda]

### ✅ Desfecho e Lições

[3 parágrafos]

---

## 📋 Caso 3: [Título - Outra Situação Distinta]

### 📍 Os Fatos em Detalhe

[4-5 parágrafos com terceira situação completamente diferente]

### ⚖️ Aplicação Ponto a Ponto do Artigo

[Análise mostrando OUTRA dimensão da aplicação do artigo]

**Aplicação do Caput:**
[2-3 parágrafos]

**Aplicação de [cada elemento]:**
[2-3 parágrafos para cada]

### 📊 Análise Jurídica Completa

[3-4 parágrafos]

### ✅ Desfecho e Lições

[3 parágrafos]

---

## 📋 Caso 4: [Situação Limite ou Excepcional]

[Caso que testa os limites do artigo ou mostra exceções - mesma estrutura detalhada]

---

## 🎯 Comparação Entre os Casos

### Semelhanças

[2-3 parágrafos comparando os elementos comuns entre todos os casos]

### Diferenças Importantes

[2-3 parágrafos destacando como o mesmo artigo produz efeitos diferentes]

### Lições Essenciais

**Lição 1: [Título]**
[Parágrafo completo com insight importante]

**Lição 2: [Título]**
[Parágrafo completo]

**Lição 3: [Título]**
[Parágrafo completo]

**Lição 4: [Título]**
[Parágrafo completo]

---

## 📌 Conclusão Integradora

[4 parágrafos fazendo síntese final de todos os exemplos e mostrando a versatilidade e importância prática do artigo]

REGRAS CRÍTICAS:
- APLIQUE PONTO A PONTO: Mostre como CADA elemento do artigo (caput, parágrafos, incisos, alíneas) se aplica
- Crie 4 CASOS DIFERENTES e REALISTAS
- Use # para título principal, ## para casos, ### para subsections
- Use --- para separar seções elegantemente
- Use > para citações com "aspas" e *itálico*
- Use negrito ** em conceitos principais (máximo 2-3 por parágrafo)
- Crie NARRATIVAS envolventes com detalhes MUITO específicos
- Parágrafos MUITO bem desenvolvidos (4-6 linhas cada)
- Cada caso deve ser ÚNICO e mostrar aspectos DIFERENTES do artigo
- Estilo de artigo de blog profissional e técnico`
    };

    const promptKey = tipo === "explicacao" 
      ? (nivel === "simples" ? "explicacao_simples" : "explicacao_tecnico")
      : "exemplo";
    
    const prompt = prompts[promptKey as keyof typeof prompts] || prompts.explicacao_tecnico;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `Você é um professor de Direito brasileiro especialista em criar ARTIGOS DE BLOG JURÍDICOS elegantes e bem formatados.

ESTILO BLOGGER PROFISSIONAL:

1. **Estrutura de Blog Post:**
   - Use # para o título principal (H1 - apenas um por artigo)
   - Use ## para seções principais (H2)
   - Use ### para subseções (H3)
   - Use --- (três hífens) para criar separadores elegantes entre seções

2. **Formatação de Texto:**
   - Use > para blockquotes de citações, sempre com "aspas" e *itálico*
   - Use **negrito** com MODERAÇÃO (máximo 2-3 termos por parágrafo)
   - Use *itálico* para ênfases sutis e citações dentro de blockquotes
   - Parágrafos bem desenvolvidos (3-5 linhas cada)
   - Crie narrativas fluidas e envolventes

3. **Elementos Visuais:**
   - Use emojis estrategicamente nos títulos de seções (📚, 🔍, ⚖️, 💡, etc.)
   - Separe seções com --- para criar "cards" visuais
   - Use listas apenas quando necessário
   - Prefira parágrafos narrativos a listas quando possível

4. **Tom e Linguagem:**
   - Técnico mas acessível (explicações, não simples)
   - Simples mas educativo (simples, não exemplo)
   - Narrativo e envolvente (exemplos)
   - Profissional e elegante sempre

5. **Espaçamento:**
   - Uma linha em branco entre parágrafos normais
   - Duas linhas em branco após separadores ---
   - Linha em branco antes e depois de blockquotes
   - Linha em branco antes de cada título ##

EXEMPLO DE ESTRUTURA:

# Título Principal

---

## 📚 Primeira Seção

> *"Citação elegante entre aspas e itálico"*

Parágrafo desenvolvido explicando o conceito de forma clara e envolvente.

Outro parágrafo continuando o raciocínio de forma natural.

---

## 🔍 Segunda Seção

### Subseção A

Parágrafo explicativo bem desenvolvido.

### Subseção B  

Outro parágrafo com conteúdo relevante.

---

CRÍTICO:
- Crie conteúdo que parece um ARTIGO DE BLOG PROFISSIONAL
- Use negrito com EXTREMA moderação
- Priorize NARRATIVA sobre listas
- Seja ELEGANTE e SOFISTICADO na apresentação`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 4000,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Erro da API:', response.status, errorText);
      throw new Error(`Erro da API de IA: ${response.status}`);
    }

    // Return the stream directly
    return new Response(response.body, {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Erro ao gerar conteúdo:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        conteudo: 'Desculpe, ocorreu um erro ao gerar o conteúdo. Por favor, tente novamente.'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
