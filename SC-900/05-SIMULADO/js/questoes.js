// ==========================================
// Arquivo: questoes_sc5.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 5)
// ==========================================

export const questoes = [
  {
    "tipo": "combobox",
    "texto": "O Microsoft Sentinel usa o Azure Logic Apps para automatizar e orquestrar respostas a alertas <combobox>",
    "opcoes": [
      "Regras analíticas",
      "Consultas de hunting",
      "Playbooks",
      "Workbooks"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Os Playbooks no Microsoft Sentinel são usados para automatizar e orquestrar respostas a alertas.<br>❌ Regras analíticas são usadas para detectar anomalias, mas não para orquestrar respostas a alertas.<br>❌ Consultas de hunting são usadas para procurar ameaças, mas não para orquestrar respostas.<br>❌ Workbooks são usados para visualizar dados, mas não para automatizar respostas a alertas.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automation/create-playbooks?tabs=azure-portal%2Cconsumption"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Tokens de software são um exemplo de autenticação sem senha.",
      "O Windows Hello é um exemplo de autenticação sem senha.",
      "Chaves de segurança FIDO2 são um exemplo de autenticação sem senha."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Os tokens de software permitem autenticação sem a necessidade de senha, usando métodos alternativos como biometria ou PIN. ✔️ O Windows Hello também oferece autenticação sem senha, utilizando biometria ou PIN para verificar a identidade do usuário. ✔️ As chaves de segurança FIDO2 são um exemplo de autenticação sem senha, fornecendo uma maneira segura e sem senha de autenticar o usuário.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-authentication-passwordless"
  },
  {
    "tipo": "unica",
    "texto": "Você está procurando usar as Revisões de Acesso do Microsoft Entra ID. Você pode usar esse serviço para revisar as associações de grupo para usuários?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ Sim, as revisões de acesso do Azure AD podem ser usadas para revisar as associações de grupos e equipes para usuários. Isso ajuda a garantir que apenas os usuários apropriados mantenham acesso a recursos no Azure AD.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/governance/access-reviews-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Os rótulos de confidencialidade podem ser usados para criptografar documentos.",
      "Os rótulos de confidencialidade podem adicionar cabeçalhos e rodapés aos documentos.",
      "Os rótulos de confidencialidade podem aplicar marcas d'água a e-mails."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Afirmação 1: Sim — Os rótulos de sensibilidade podem ser configurados para aplicar criptografia a documentos e e-mails, impedindo acesso não autorizado. ✔️ Afirmação 2: Sim — Esses rótulos podem adicionar cabeçalhos e rodapés em documentos para reforçar a classificação de conteúdo. ✔️ Afirmação 3: Sim — Também é possível aplicar marcas d'água para indicar visualmente a sensibilidade do conteúdo nos documentos e e-mails.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/sensitivity-labels?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém um espaço de trabalho Log Analytics. Você precisa integrar o Microsoft Sentinel. O que você deve fazer primeiro?",
    "opcoes": [
      "Criar uma consulta de caça (hunting query).",
      "Correlacionar alertas em incidentes.",
      "Conectar aos seus fontes de segurança.",
      "Criar uma regra de detecção personalizada."
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ O primeiro passo para integrar o Microsoft Sentinel é conectar seus fontes de segurança, para que ele possa começar a coletar dados e gerar alertas. ❌ Criar consultas de caça, correlacionar alertas ou criar regras de detecção são etapas que ocorrem depois de conectar suas fontes de segurança. Essas são ações complementares após o processo inicial de integração.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/connect-data-sources"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> é uma solução de gerenciamento de eventos e informações de segurança nativa da nuvem (SIEM) e resposta automatizada de orquestração de segurança (SOAR) usada para fornecer uma solução única para detecção de alertas, visibilidade de ameaças, busca proativa e resposta a ameaças.",
    "opcoes": [
      "Azure Advisor",
      "Azure Bastion",
      "Azure Monitor",
      "Azure Sentinel"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Azure Sentinel é a resposta correta, pois é a solução SIEM nativa da nuvem da Microsoft, combinando gerenciamento de eventos com resposta automatizada (SOAR). As demais opções não oferecem esse tipo de gerenciamento de segurança e resposta.",
    "link": "https://docs.microsoft.com/pt-br/azure/sentinel/overview"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está atualmente procurando usar o serviço de Política do Azure. O serviço de Política do Azure pode ser usado para corrigir problemas detectados por meio de suas verificações de conformidade?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "Algumas das políticas na Política do Azure (Azure Policy) têm uma seção de Correção. Isso pode ser usado para corrigir problemas se os recursos não estiverem em conformidade com a política.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/overview"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> fornece recomendações de referência e orientação para proteger os serviços do Azure:",
    "opcoes": [
      "Azure Application Insights",
      "Observador de Rede do Azure",
      "Espaços de trabalho do Log Analytics",
      "Linhas de base de segurança para o Azure"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ As Linhas de base de segurança para o Azure fornecem recomendações com base em padrões e práticas recomendadas para proteger os serviços do Azure. ❌ As demais opções — Azure Application Insights, Observador de Rede do Azure e Espaços de trabalho do Log Analytics — são voltadas para monitoramento e análise, não para definição de diretrizes de segurança.",
    "link": "https://learn.microsoft.com/pt-br/security/benchmark/azure/baselines/cloud-services-security-baseline"
  },
  {
    "tipo": "dragdrop",
    "texto": "Correlacione o serviço de rede do Azure com a descrição apropriada, arrastando o item equivalente a opção abaixo:",
    "itens": [
      {
        "label": "Azure Firewall"
      },
      {
        "label": "Azure Bastion"
      },
      {
        "label": "Grupo de Segurança de Rede (NSG)"
      }
    ],
    "grupos": [
      "Fornece serviços de tradução de endereços de rede (NAT)",
      "Fornece conectividade de Área de Trabalho Remota sem expor a máquina virtual",
      "Efetua filtragem de tráfego de entrada e saída em interfaces de rede de uma máquina virtual"
    ],
    "respostas": {
      "Fornece serviços de tradução de endereços de rede (NAT)": [
        "Azure Firewall"
      ],
      "Fornece conectividade de Área de Trabalho Remota sem expor a máquina virtual": [
        "Azure Bastion"
      ],
      "Efetua filtragem de tráfego de entrada e saída em interfaces de rede de uma máquina virtual": [
        "Grupo de Segurança de Rede (NSG)"
      ]
    },
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Azure Firewall — NAT e filtragem. ✔️ Azure Bastion — Acesso remoto seguro. ✔️ Grupo de Segurança de Rede (NSG) — Controle de tráfego de rede.",
    "link": "https://learn.microsoft.com/pt-br/azure/networking/networking-overview"
  },
  {
    "tipo": "unica",
    "texto": "Em um modelo de identidade híbrido, o que você pode usar para sincronizar identidades entre os Serviços de Domínio do Active Directory (AD DS) e o Microsoft Entra ID?",
    "opcoes": [
      "Serviços de Federação do Active Directory (AD FS)",
      "Azure Sentinel",
      "Microsoft Entra ID Connect",
      "Microsoft Entra ID Privileged Identity Management (PIM)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ O Microsoft Entra ID Connect é a ferramenta usada para sincronizar identidades entre o Active Directory local (AD DS) e o Microsoft Entra ID, permitindo um modelo de identidade híbrido. ❌ Os Serviços de Federação do Active Directory (AD FS) são usados para autenticação federada, não sincronização de identidades. ❌ O Azure Sentinel é uma solução de SIEM e SOAR, voltada para análise e resposta a ameaças, sem relação com sincronização de identidades. ❌ O Privileged Identity Management (PIM) do Microsoft Entra ID gerencia o acesso just-in-time a funções privilegiadas, mas não faz sincronização de identidades.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/hybrid/whatis-azure-ad-connect"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Grupos de segurança de rede (NSGs) podem negar o tráfego de entrada da Internet.",
      "Grupos de segurança de rede (NSGs) podem negar o tráfego de saída para a Internet.",
      "Grupos de segurança de rede (NSGs) podem filtrar o tráfego com base no endereço IP, protocolo e porta."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ NSGs permitem criar regras para negar tráfego de entrada e saída. ✔️ Essas regras podem ser baseadas em IP, protocolo e porta, ajudando no controle de acesso aos recursos do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/network-security-groups-overview"
  },
  {
    "tipo": "unica",
    "texto": "O que você deve criar para pesquisar e exportar conteúdo preservado em um bloqueio de eDiscovery?",
    "opcoes": [
      "Um site do Microsoft SharePoint Online.",
      "Um caso.",
      "Uma pasta pública do Microsoft Exchange Online.",
      "Azure Files."
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Um caso é necessário para pesquisar e exportar conteúdo preservado no eDiscovery hold. \n❌ O site do Microsoft SharePoint Online, a pasta pública do Exchange e o Azure Files não são usados diretamente para realizar pesquisas ou exportação no eDiscovery.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/ediscovery-cases"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Windows Hello para Empresas pode usar o aplicativo Microsoft Authenticator como um método de autenticação.",
      "O Windows Hello para Empresas pode usar um código PIN como método de autenticação.",
      "As informações de autenticação do Windows Hello para Empresas são sincronizadas em todos os dispositivos registrados por um usuário."
    ],
    "respostas": [
      false,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "❌ Afirmativa 1: Não — O Microsoft Authenticator é utilizado para autenticação multifator, mas não é um método do Windows Hello para Empresas. ✅ Afirmativa 2: Sim — O Windows Hello usa PIN como uma das formas de autenticação forte vinculada ao dispositivo. ❌ Afirmativa 3: Não — As credenciais do Windows Hello não são sincronizadas entre dispositivos, pois são vinculadas ao próprio dispositivo.",
    "link": "https://learn.microsoft.com/pt-br/windows/security/identity-protection/hello-for-business/hello-overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais duas ações você pode realizar usando o Azure Key Vault? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Armazenar segredos.",
      "Armazenar modelos do Azure Resource Manager (ARM).",
      "Implementar grupos de segurança de rede (NSGs).",
      "Implementar proteção contra DDoS do Azure.",
      "Armazenar chaves."
    ],
    "respostas": [
      0,
      4
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ O Azure Key Vault pode armazenar segredos, como senhas, certificados e strings de conexão, além de chaves criptográficas usadas para proteger dados. \n✔️ O Azure Key Vault também é projetado para armazenar chaves criptográficas de forma segura. \n❌ O Key Vault não armazena templates do Azure Resource Manager (ARM) nem implementa grupos de segurança de rede ou proteção contra DDoS.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual tipo de classificação de dados do Microsoft Purview suporta o uso de expressões regulares?",
    "opcoes": [
      "Correspondência exata de dados (EDM)",
      "Classificador de impressões digitais",
      "Tipos de informações sensíveis (SITs)",
      "Classificador treinável"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Os Tipos de Informações Sensíveis (SITs) do Microsoft Purview suportam o uso de expressões regulares para a classificação de dados. \n❌ A correspondência exata de dados (EDM) é usada para encontrar correspondências exatas de dados, mas não utiliza expressões regulares. \n❌ O classificador de impressões digitais e o classificador treinável não são projetados para usar expressões regulares.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-sensitive-information-type-learn-about"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> é o processo de identificar se um usuário conectado pode acessar um recurso específico.",
    "opcoes": [
      "Autenticação",
      "Autorização",
      "Federação",
      "Logon único (SSO)"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "A resposta correta é 'Autorização'. A autorização é o processo de permitir ou negar o acesso a um recurso após a autenticação do usuário. Após um usuário ser autenticado, a autorização verifica se ele tem permissão para acessar um recurso específico.",
    "link": "https://docs.microsoft.com/pt-br/azure/app-service/overview-authentication-authorization"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe os tipos de autenticação multifatorial (MFA) com suas características abaixo:",
    "itens": [
      {
        "label": "Aplicativo de autenticação"
      },
      {
        "label": "Autenticação baseada em SMS"
      },
      {
        "label": "Chave de segurança"
      },
      {
        "label": "Autenticação biométrica"
      }
    ],
    "grupos": [
      "Requer um código enviado via mensagem de texto para o dispositivo do usuário.",
      "Requer um aplicativo para gerar códigos temporários de autenticação no dispositivo do usuário.",
      "Requer uma verificação baseada em características físicas, como impressões digitais ou reconhecimento facial.",
      "Requer um dispositivo físico que gera ou transmite um código único para autenticação."
    ],
    "respostas": {
      "Requer um código enviado via mensagem de texto para o dispositivo do usuário.": [
        "Autenticação baseada em SMS"
      ],
      "Requer um aplicativo para gerar códigos temporários de autenticação no dispositivo do usuário.": [
        "Aplicativo de autenticação"
      ],
      "Requer uma verificação baseada em características físicas, como impressões digitais ou reconhecimento facial.": [
        "Autenticação biométrica"
      ],
      "Requer um dispositivo físico que gera ou transmite um código único para autenticação.": [
        "Chave de segurança"
      ]
    },
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ A autenticação baseada em SMS exige que um código seja enviado via mensagem de texto para o dispositivo do usuário. \n✔️ O aplicativo de autenticação, como o Microsoft Authenticator, gera códigos temporários para a verificação do usuário. \n✔️ A autenticação biométrica usa características físicas do usuário, como impressões digitais ou reconhecimento facial, para garantir a identidade. \n✔️ A chave de segurança é um dispositivo físico que gera ou transmite um código único de autenticação.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/multi-factor-authentication"
  },
  {
    "tipo": "combobox",
    "texto": "No Microsoft Sentinel, você pode automatizar tarefas comuns usando <combobox>",
    "opcoes": [
      "Ferramentas de investigação profunda",
      "Procurando ferramentas de pesquisa e consulta",
      "Playbooks",
      "PSastas de trabalho"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "No Microsoft Sentinel, os playbooks permitem automatizar respostas a incidentes e tarefas rotineiras. Eles são fluxos de trabalho baseados no Azure Logic Apps que podem ser acionados automaticamente por alertas, incidentes ou manualmente.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale  ponto.",
    "afirmacoes": [
      "A Proteção de Identidade do Microsoft Entra ID pode adicionar usuários a grupos com base no nível de risco do usuário.",
      "A Proteção de Identidade do Microsoft Entra ID pode detectar se as credenciais do usuário vazaram para o público.",
      "A Proteção de Identidade do Microsoft Entra ID pode ser usada para invocar a autenticação multifator com base no nível de risco de um usuário."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "❌ Afirmativa 1: Não — A Proteção de Identidade não adiciona usuários automaticamente a grupos com base no risco. ✔️ Afirmativa 2: Sim — A Proteção de Identidade pode detectar se as credenciais de um usuário foram vazadas. ✔️ Afirmativa 3: Sim — A autenticação multifator pode ser exigida com base no risco do usuário.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/identity-protection/overview-identity-protection"
  },
  {
    "tipo": "unica",
    "texto": "Você planeja implementar uma estratégia de segurança e colocar várias camadas de defesa em uma infraestrutura de rede. Qual metodologia de segurança isso representa?",
    "opcoes": [
      "Modelagem de ameaças",
      "Identidade como o perímetro de segurança",
      "Defesa em profundidade",
      "Modelo de responsabilidade compartilhada"
    ],
    "resposta": 2,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-5",
    "explicacao": " A defesa em profundidade consiste em usar múltiplas camadas de segurança (como firewalls, autenticação, segmentação de rede, etc. Para proteger os recursos de forma redundante, dificultando a ação de invasores.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/solution-ideas/articles/azure-security-build-first-layer-defense"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando fazer uso do Microsoft Entra ID. Todas as versões do Microsoft Entra ID fornecem o mesmo conjunto de recursos?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "Nem todas as versões do Microsoft Entra ID oferecem o mesmo conjunto de recursos. Por exemplo, a versão gratuita não inclui recursos como redefinição de senha de autoatendimento para usuários da nuvem, gerenciamento de acesso a grupos e contrato de nível de serviço.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/compare"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O Azure Defender pode detectar vulnerabilidades e ameaças para o Armazenamento do Azure.",
      "O Cloud Security Posture Management (CSPM) está disponível para todas as assinaturas do Azure.",
      "A Central de Segurança do Azure pode avaliar a segurança das cargas de trabalho implantadas no Azure ou no local."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Afirmativa 1: Sim — O Azure Defender fornece alertas de segurança e proteção avançada contra ameaças para máquinas virtuais, bancos de dados SQL, contêineres, aplicativos web, rede e armazenamento, incluindo o Armazenamento do Azure. ✔️ Afirmativa 2: Sim — O CSPM está disponível gratuitamente para todos os usuários do Azure, oferecendo postura de segurança baseada em políticas. ✔️ Afirmativa 3: Sim — A Central de Segurança do Azure pode avaliar cargas de trabalho tanto no Azure quanto em ambientes locais.",
    "link": "https://docs.microsoft.com/en-us/azure/security-center/security-center-introduction"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Gerenciador de Conformidade rastreia apenas os controles gerenciados pelo cliente.",
      "Gerenciador de Conformidade fornece modelos predefinidos para a criação de avaliações.",
      "Gerenciador de Conformidade pode ajudá-lo a avaliar se os dados seguem padrões específicos de proteção de dados."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "❌ Afirmativa 1: Não — O Gerenciador de Conformidade rastreia controles gerenciados pela Microsoft, pelo cliente e também os compartilhados. ✔️ Afirmativa 2: Sim — Ele fornece modelos predefinidos que ajudam na criação de avaliações de conformidade. ✔️ Afirmativa 3: Sim — Ele auxilia na verificação de conformidade com padrões específicos de proteção de dados.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/compliance-manager?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Qual solução realiza avaliações de segurança e gera alertas automaticamente quando uma vulnerabilidade é encontrada?",
    "opcoes": [
      "Gerenciamento de postura de segurança na nuvem (CSPM)",
      "DevSecOps",
      "Plataforma de proteção de carga de trabalho na nuvem (CWPP)",
      "Gerenciamento de informações e eventos de segurança (SIEM)"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ O Gerenciamento de postura de segurança na nuvem (CSPM) realiza avaliações de segurança e gera alertas automaticamente quando vulnerabilidades são encontradas no ambiente de nuvem. ❌ O DevSecOps foca na integração da segurança no ciclo de vida do desenvolvimento, mas não gera alertas sobre vulnerabilidades por si só. ❌ A CWPP foca na segurança das cargas de trabalho na nuvem, mas o CSPM é a solução para avaliação de vulnerabilidades e geração de alertas. ❌ As soluções SIEM coletam, analisam e relatam eventos de segurança, mas não são especializadas em escaneamento de vulnerabilidades e geração de alertas.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-cloud-security-posture-management"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> fornece capacidades de login único (SSO) através de vários provedores de identidade.",
    "opcoes": [
      "Um controlador de domínio",
      "Serviços de domínio do Active Directory (AD DS)",
      "Gerenciamento de Identidade Privilegiada do Microsoft Entra ID (PIM)",
      "Federação"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ A Federação fornece capacidades de SSO entre diferentes provedores de identidade. <br> ❌ Um controlador de domínio e AD DS estão mais relacionados ao gerenciamento de identidades locais, enquanto PIM está mais focado em gerenciar acesso privilegiado.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/whatis-fed"
  },
  {
    "tipo": "unica",
    "texto": "Qual das seguintes opções é uma solução de resposta automatizada escalável, nativa da nuvem, de gerenciamento de eventos de informações de segurança e orquestração de segurança?",
    "opcoes": [
      "Azure Sentinel",
      "Azure Security Center",
      "Microsoft Entra ID",
      "Azure AD Identity Protection"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "O Azure Sentinel é uma solução nativa da nuvem, escalável, usada para orquestração e automação de respostas a eventos de segurança. Ele permite ingerir dados de várias fontes, identificar ameaças e responder a elas com ações automatizadas. Azure Security Center fornece recomendações de segurança, mas não orquestração completa. Microsoft Entra ID é voltado para identidade. Azure AD Identity Protection é usado para proteção baseada em risco e não para orquestração.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual das seguintes opções pode ser usada para o seguinte requisito: \"Ser capaz de implantar um conjunto de recursos, grupos de recursos, atribuições de funções a um conjunto de assinaturas.\"",
    "opcoes": [
      "Azure Policy",
      "Azure Blueprints",
      "Azure AD Identity Protection",
      "Azure Resource locks"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "Você pode usar o Azure Blueprints para implantar um conjunto de artefatos. Esses artefatos podem incluir modelos ARM, grupos de recursos e atribuições de função, permitindo a configuração padronizada de ambientes em várias assinaturas do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/blueprints/overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais três formas de verificação podem ser usadas com a autenticação multifatorial do Microsoft Entra ID (MFA)? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Questões de segurança",
      "O aplicativo Microsoft Authenticator",
      "Mensagens SMS",
      "Cartão inteligente",
      "Windows Hello for Business"
    ],
    "respostas": [
      1,
      2,
      4
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ O aplicativo Microsoft Authenticator é um método popular para autenticação multifatorial. ✔️ As mensagens SMS são frequentemente usadas como uma segunda camada de verificação. ✔️ O Windows Hello for Business é uma opção de verificação biométrica que também pode ser usada como parte da MFA.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks"
  },
  {
    "tipo": "multipla",
    "texto": "No Microsoft Cloud Adoption Framework para o Azure, quais duas fases são abordadas antes da fase Ready? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Planejar",
      "Gerenciar",
      "Adotar",
      "Governar",
      "Definir estratégia"
    ],
    "respostas": [
      0,
      4
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-5",
    "explicacao": "As fases de 'Planejar' e 'Definir estratégia' são abordadas antes da fase 'Ready', ajudando na preparação e planejamento da adoção da nuvem no Microsoft Cloud Adoption Framework.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft Entra ID você pode usar para avaliar a associação ao grupo e remover automaticamente os usuários que não exigem mais associação a um grupo?",
    "opcoes": [
      "Revisões de acesso",
      "Identidades gerenciadas",
      "Políticas de acesso condicional",
      "Proteção de Identidade do Microsoft Entra ID"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ As revisões de acesso do Microsoft Entra ID permitem que as organizações gerenciem eficientemente as associações de grupos, o acesso a aplicativos corporativos e as atribuições de função, incluindo a remoção automática de acessos desnecessários.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/governance/access-reviews-overview"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para provisionar recursos do Azure em várias assinaturas de forma consistente?",
    "opcoes": [
      "Azure Defender",
      "Azure Blueprints",
      "Azure Sentinel",
      "Azure Policy"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Azure Blueprints permite que você defina um conjunto repetível de recursos do Azure que implementa e adere aos padrões, políticas e requisitos da organização em várias assinaturas de forma consistente.",
    "link": "https://docs.microsoft.com/pt-br/azure/governance/blueprints/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Os padrões de segurança exigem uma licença Microsoft Entra ID Premium.",
      "Os padrões de segurança podem ser ativados para um único usuário do Microsoft Entra ID.",
      "Quando os padrões de segurança são ativados, todos os administradores devem usar autenticação multifatorial (MFA)."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "❌ Os padrões de segurança não exigem uma licença Microsoft Entra ID Premium. Eles estão disponíveis com a licença gratuita do Azure AD. ❌ Os padrões de segurança não podem ser habilitados para um único usuário do Microsoft Entra ID. ✔️ Quando os padrões de segurança estão ativados, todos os administradores precisam usar autenticação multifatorial (MFA).",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/security/azure-ad-security-defaults"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft Defender for Endpoint fornece a primeira linha de defesa contra ameaças cibernéticas, reduzindo a superfície de ataque?",
    "opcoes": [
      "correção automatizada",
      "investigação automatizada",
      "busca avançada",
      "proteção de rede"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-5",
    "explicacao": "A proteção de rede é um recurso do Microsoft Defender for Endpoint que ajuda a proteger os dispositivos contra ameaças baseadas em rede, reduzindo a superfície de ataque logo na primeira linha de defesa.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/network-protection"
  },
  {
    "tipo": "unica",
    "texto": "Qual pilar de identidade está relacionado ao rastreamento dos recursos acessados por um usuário?",
    "opcoes": [
      "Autorização",
      "Auditoria",
      "Administração",
      "Autenticação"
    ],
    "resposta": 1,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-5",
    "explicacao": "✔️ O pilar de Auditoria é responsável por monitorar e registrar os recursos acessados por um usuário, ajudando a identificar acessos não autorizados ou atividades suspeitas. ❌ O pilar de Autorização trata da concessão de permissões, não do monitoramento de acessos. ❌ Administração é relacionado à gestão de identidades, mas não especificamente ao rastreamento de acessos. ❌ Autenticação está associada à verificação da identidade do usuário, não ao rastreamento de seus acessos.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/introduction-identity-access-management"
  },
  {
    "tipo": "unica",
    "texto": "Qual é uma característica de um rótulo de sensibilidade no Microsoft 365?",
    "opcoes": [
      "Criptografado",
      "Restrito a categorias predefinidas",
      "Persistente"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ Os rótulos de sensibilidade no Microsoft 365 são persistentes, o que significa que as classificações aplicadas permanecem com o documento ou e-mail, independentemente do seu local ou movimentação. ❌ A criptografia é uma característica que pode ser configurada, mas não é a principal característica de um rótulo de sensibilidade. ❌ Os rótulos de sensibilidade não estão restritos a categorias predefinidas, pois os administradores podem criar suas próprias categorias e políticas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/sensitivity-labels"
  },
  {
    "tipo": "combobox",
    "texto": "O gerenciamento de risco interno é configurado a partir do <combobox>",
    "opcoes": [
      "Centro de administração do Microsoft 365.",
      "Centro de conformidade do Microsoft 365.",
      "Portal do Microsoft 365 Defender.",
      "Portal do Microsoft Defender para aplicativos na nuvem."
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ O gerenciamento de risco interno é configurado no Centro de Conformidade do Microsoft 365. ❌ O Centro de administração do Microsoft 365 é utilizado para configurações gerais e administrativas, mas não para o gerenciamento de riscos internos. ❌ O Portal do Microsoft 365 Defender e o Portal do Microsoft Defender para aplicativos na nuvem são voltados para segurança, não para gerenciamento de risco interno.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/insider-risk-management"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Os resultados da pesquisa do eDiscovery (Padrão) podem ser exportados.",
      "O eDiscovery (Padrão) pode ser integrado com gerenciamento de riscos internos.",
      "O eDiscovery (Padrão) pode ser usado para pesquisar pastas públicas do Microsoft Exchange Online."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-5",
    "explicacao": "✔️ O eDiscovery (Padrão) permite a exportação dos resultados de pesquisa, permitindo que dados relevantes sejam extraídos e analisados fora da plataforma para cumprir com os requisitos legais ou de conformidade. ❌ O eDiscovery (Padrão) não oferece integração direta com o gerenciamento de riscos internos, que é uma funcionalidade fornecida por outras ferramentas como o Microsoft Purview Insider Risk Management. ✔️ O eDiscovery (Padrão) oferece a capacidade de pesquisar pastas públicas do Exchange Online, permitindo que os dados corporativos armazenados nas pastas públicas sejam acessados e analisados conforme necessário para investigações legais ou de conformidade.",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-standard-get-started"
  },
  {
    "tipo": "combobox",
    "texto": "Quando os usuários tentam acessar uma aplicação ou serviço, <combobox> controla seu nível de acesso.",
    "opcoes": [
      "Administração",
      "Auditoria",
      "Autenticação",
      "Autorização"
    ],
    "resposta": 3,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-5",
    "explicacao": "✔️ A autorização é o processo que determina o nível de acesso do usuário a uma aplicação ou serviço após a autenticação ser realizada. <br> ❌ Administração refere-se ao controle e gerenciamento de usuários e serviços. <br> ❌ Auditoria refere-se ao processo de monitoramento e registro das atividades dos usuários. <br> ❌ Autenticação é o processo de verificação da identidade de um usuário.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/active-directory-whatis"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para garantir que todos os usuários de um grupo específico precisem usar autenticação multifatorial (MFA) para acessar o Microsoft Entra ID?",
    "opcoes": [
      "Azure Policy",
      "Uma política de conformidade de comunicação",
      "Uma política de Acesso Condicional",
      "Uma política de risco de usuário"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ A política de Acesso Condicional no Microsoft Entra ID pode ser configurada para exigir MFA para os membros de um grupo específico. ❌ O Azure Policy é utilizado para gerenciar recursos, mas não configura MFA diretamente. ❌ A política de conformidade de comunicação gerencia a conformidade de e-mails e mensagens, não a autenticação. ❌ A política de risco de usuário é usada para gerenciar riscos, mas não configura MFA diretamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> permite a colaboração com parceiros de negócios de organizações externas como fornecedores, parceiros e vendedores. Os usuários externos aparecem como usuários convidados no diretório.",
    "opcoes": [
      "Serviços de Domínio Active Directory (AD DS)",
      "Confianças de florestas do Microsoft Entra ID",
      "Microsoft Entra ID business-to-business (B2B)",
      "Microsoft Entra ID business-to-consumer B2C (Azure AD B2C)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "O Azure Microsoft Entra ID business-to-business (B2B) permite a colaboração com parceiros de negócios de organizações externas como fornecedores, parceiros e vendedores. Os usuários externos aparecem como usuários convidados no diretório.",
    "link": "https://docs.microsoft.com/pt-br/azure/active-directory/external-identities/what-is-b2b"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode criar uma identidade híbrida em um Active Directory local que se sincronize com o Microsoft Entra ID.",
      "Contas de usuário criadas no Microsoft Entra ID são sincronizadas automaticamente para um Active Directory local.",
      "Ao usar um modelo híbrido, a autenticação pode ser feita pelo Microsoft Entra ID ou por outro provedor de identidade."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-5",
    "explicacao": "✔️ Você pode criar uma identidade híbrida que se sincronize com o Microsoft Entra ID. ❌ Contas criadas no Microsoft Entra ID não são sincronizadas automaticamente para o Active Directory local, mas o contrário é possível. ✔️ Ao usar o modelo híbrido, a autenticação pode ser feita pelo Microsoft Entra ID ou por outro provedor de identidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/hybrid/whatis-hybrid-identity"
  }
];