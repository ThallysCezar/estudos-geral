# Estudos · Backend & AI Engineering em Profundidade

Documentos de estudo e bancada prática organizados em trilhas especializadas, cadernos de fundamentos e laboratório. As trilhas principais combinam mapa visual interativo e conteúdo aprofundado; os cadernos complementam o estudo com referências, navegação por assunto e exemplos aplicados.

**→ [thallyscezar.github.io/estudos-geral](https://thallyscezar.github.io/estudos-geral/)**

---

## 🗺️ Mapa de Conteúdo Modular

### 🚀 Trilhas Principais (`trilhas/`)
| # | Documento | Trilha | Conteúdo | Foco Central |
|---|---|---|---|---|
| 01 | [Java Completo](trilhas/java.html) | 134 nós | 49 tópicos | Java 21, JMM, concorrência, Virtual Threads e HikariCP |
| 02 | [Spring Boot 3](trilhas/spring.html) | 85 nós | 52 tópicos | IoC, ciclo de vida do bean, AOP, CGLIB, transações e MVC |
| 03 | [Arquitetura de Software](trilhas/arquitetura.html) | 101 nós | 51 tópicos | SOLID, Conway, DDD, Circuit Breaker, Saga e ADRs |
| 04 | [Docker & Kubernetes](trilhas/docker-kubernetes.html) | 74 nós | 36 tópicos | Namespaces, cgroups, PID 1, probes, rollout e HPA |
| 05 | [Nuvem Multicloud](trilhas/nuvem.html) | 51 nós | 48 tópicos | Nuvem agnóstica (AWS/Azure/GCP), VPC/CIDR, IAM e FinOps |
| 06 | [Mensageria & RabbitMQ](trilhas/mensageria.html) | 76 nós | 35 tópicos | AMQP, ack manual, DLQ, Outbox Pattern e Kafka |
| 07 | [System Design](trilhas/system-design.html) | 67 nós | 45 tópicos | 17 Sistemas reais (YouTube, Spotify, Uber, etc.), sharding e LLM serving |
| 08 | [Inteligência Artificial & AI Eng](trilhas/ia.html) | 51 nós | 51 tópicos | Transformers, Reasoning Models, Speculative Decoding, GraphRAG, MCP e Evals |

### 📚 Cadernos de Apoio & Fundamentos (`cadernos/`)
| # | Documento | Foco |
|---|---|---|
| 09 | [Conceitos de Backend](cadernos/conceitos-backend.html) | O caderno de dúvidas: locks, JWT, race conditions, índices e War Room |
| 10 | [Biblioteca Clássica](cadernos/biblioteca.html) | 5 livros clássicos (Khononov, Richards, Ford, Xu, Bhargava) e divergências |
| 11 | [Linux & Terminal](cadernos/linux.html) | O térreo: processos, sinais, pipes, descritores e systemd |
| 12 | [Git em Profundidade](cadernos/git.html) | Grafo DAG de snapshots imutáveis, reflog, rebase e recuperação |
| 13 | [Inglês Técnico](cadernos/ingles.html) | Input compreensível, shadowing e code review sem atrito |
| 14 | [Oratória & Comunicação](cadernos/oratoria.html) | Defesa técnica de decisões, postmortems blameless e modelo SBI |
| — | [Governança e Segurança de TI](cadernos/governanca-seguranca.html) | Governança, risco, controles, IAM, privacidade, desenvolvimento seguro, incidentes e continuidade |
| — | [Finanças e investimentos](cadernos/financas-investimentos.html) | Orçamento, objetivos, reserva, renda fixa e variável, plano educacional em três fases, aportes, custos e fontes oficiais; sem carteira recomendada |
| — | [Python para quem vem de Java](cadernos/python-para-java.html) | Transição prática: ambiente, tipagem, Pydantic, FastAPI, pytest e a ponte para IA e agentes |
| — | [Micro Frontends & Native Federation](cadernos/micro-frontends.html) | Quando dividir, estratégias de composição, Native Federation, shell resiliente, login no shell, eventos, design system, performance, testes e deploy |

### 🛠️ Laboratório & Prática (`lab/`)
| # | Documento | Foco |
|---|---|---|
| — | [Plano de prática](lab/plano-de-pratica.html) | O caminho principal: OrderFlow em três fases e doze marcos, cada um ligado a uma habilidade |
| — | [Simulados](lab/simulados.html) | Banco de questões originais das certificações: treino com correção, simulado cronometrado e caderno de erros |
| — | [Certificações](lab/certificacoes.html) | A ordem das provas de nuvem e IA, trilha de 12 semanas, método de estudo e certificações fora de AWS e Azure |
| — | [Laboratório de Projetos](lab/projetos.html) | Missões e aquecimentos: OrderFlow, Saga, Outbox, Toxiproxy e K8s |

### 🧰 Ferramentas de Produtividade & IA (`ferramentas/`)
| Ferramenta | Descrição |
|---|---|
| [Prompt Studio](ferramentas/prompt-studio.html) | Engenharia de prompt em 5 princípios e compactação de contexto para LLMs |
| [Formatador de Texto](ferramentas/refinador.html) | Refinador multi-provedor (Gemini, Groq, OpenRouter) para tasks, PRs e e-mails |
| [Técnica Pomodoro](ferramentas/pomodoro.html) | Configuração de etapas para o timer flutuante compartilhado pelo site |
| [Guia de APIs](ferramentas/tutorial-api.html) | Passo a passo para obter chaves gratuitas sem necessidade de cartão de crédito |
| [Documentações IA (docs-md)](https://thallyscezar.github.io/docs-md/) | Repositório de documentações Markdown, modelos de Context e regras de IA |

---

## ⚡ Recursos & Inovações da Plataforma

- **Mão na massa**: a tela inicial mostra a próxima etapa do projeto OrderFlow, o que fazer e como saber que ficou pronta, com o que ler se travar e o que revisar no dia.
- **Revisão espaçada**: cada exercício respondido volta depois de 1, 3, 7, 21 e 60 dias.
- **Busca (Ctrl+K)** em todos os tópicos do acervo.
- **Desafio de 3 minutos** na tela inicial, com contador de dias seguidos.
- **Pomodoro Flutuante**: Timer recolhível nas páginas ativas com ciclos de foco e pausas salvos localmente.
- **📱 Responsividade Mobile-First com Drawer Navigation**: Menu off-canvas deslizante (`☰ Tópicos`), tabelas adaptativas e rolagem horizontal suave em snippets de código para celulares e tablets.
- **🏠 Botão Flutuante 'Voltar ao Início'**: Botão elegante com estética Dracula Glassmorphism fixado no canto inferior direito em todas as páginas para navegação direta ao dashboard principal.
- **🎯 Fixação Ativa & Exercícios**:
  - *Pontos Críticos & Recapitulando*: Síntese com pegadinhas de entrevista e modelos mentais de produção.
  - *Quizzes Interativos*: Perguntas situacionais com feedback explicativo imediato (verde/vermelho).
  - *Flashcards 3D*: Active Recall com giro de cartas para autoverificação.
- **✨ 100% Autocontido e Offline**: Funciona sem necessidade de servidor local ou backend; progresso e respostas persistidos privadamente no `localStorage`.
- **🎨 Tema Dracula Unificado**: Cores oficiais Dracula em todos os componentes, diagramas e mapas mentais.

---

Escrito e mantido por [Thallys Cézar](https://github.com/ThallysCezar).
