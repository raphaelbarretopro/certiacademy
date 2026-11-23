// ==========================================
// Arquivo: questoes_sc4.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 4)
// ==========================================

export const questoes = [
  {
    "tipo": "combobox",
    "texto": "<combobox> requer verificação adicional, como um código de verificação enviado para um telefone celular.",
    "opcoes": [
      "Autenticação multifator (MFA)",
      "Autenticação de passagem",
      "Writeback de senha",
      "Logon único (SSO)"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ A autenticação multifator (MFA) é um processo que exige do usuário uma forma adicional de verificação além da senha, como um código enviado por SMS ou um reconhecimento biométrico, aumentando significativamente a segurança do acesso.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/concept-mfa-howitworks"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando fazer uso de Grupos de Segurança de Rede. Você pode fazer uso de grupos de segurança de rede para filtrar o tráfego com base no endereço IP, protocolo e número da porta?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "Sim. Com grupos de segurança de rede (NSG), você pode criar regras para permitir ou negar tráfego com base em critérios como endereço IP de origem ou destino, número da porta e protocolo. Essas regras ajudam a controlar o acesso aos recursos em uma rede virtual do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/network-security-groups-overview"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> pode ser atribuída a um recurso do Azure para que ele acesse outros serviços com segurança.",
    "opcoes": [
      "identidade do usuário",
      "identidade gerenciada",
      "entidade de serviço",
      "conta de convidado"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ Identidade gerenciada — Uma identidade gerenciada permite que um recurso do Azure acesse com segurança outros recursos protegidos pelo Microsoft Entra ID (Azure AD), sem necessidade de armazenar credenciais no código.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "combobox",
    "texto": "O Gerente de Conformidade avalia os dados de conformidade para uma organização <combobox>",
    "opcoes": [
      "continuamente",
      "mensalmente",
      "sob demanda",
      "trimestralmente"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "O Gerente de Conformidade avalia os dados de conformidade de forma contínua. Essa avaliação constante permite acompanhar e pontuar a conformidade da organização em tempo real, com base nos controles implementados.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/compliance-score-calculation?view=o365-worldwide#como-o-gerente-de-conformidade-avalia-continuamente-os-controles"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está analisando as diferentes opções disponíveis quando se trata de soluções de segurança para o Microsoft 365. Um dos requisitos é: Fornecer acesso a um engenheiro de suporte da Microsoft aos dados do Exchange Online de um usuário. Qual das seguintes opções pode ser usada para esse requisito?",
    "opcoes": [
      "Barreiras de informação",
      "Ferramenta de pesquisa de conteúdo",
      "Bloqueador de clientes",
      "Gerenciamento de acesso privilegiado"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Bloqueador de clientes (Customer Lockbox) permite que engenheiros da Microsoft solicitem acesso aos dados de um usuário em situações específicas de suporte. O cliente pode aprovar ou negar a solicitação, garantindo controle total sobre o acesso aos dados. ❌ Barreiras de informação são usadas para evitar a colaboração entre grupos em conflito. ❌ Ferramenta de pesquisa de conteúdo permite localizar informações em caixas de correio e sites do SharePoint. ❌ Gerenciamento de acesso privilegiado é voltado para controle just-in-time sobre funções administrativas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/customer-lockbox-requests"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "Em software como serviço (SaaS), aplicar pacotes de serviços a aplicações é responsabilidade da organização.",
      "Em infraestrutura como serviço (IaaS), gerenciar a rede física é responsabilidade do provedor de nuvem.",
      "Em todos os tipos de implantação de nuvem do Azure, gerenciar a segurança de informações e dados é responsabilidade da organização."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-4",
    "explicacao": "❌ Afirmação 01 - Não, em SaaS a responsabilidade pela infraestrutura, rede e plataforma é do provedor de serviços; a organização apenas gerencia dados e configurações da aplicação. ✔️ Afirmação 02 - Sim, no modelo IaaS, a rede física é responsabilidade do provedor de nuvem, enquanto a organização administra o sistema operacional e as aplicações. ✔️ Afirmação 03 - Sim, a segurança das informações e dados é sempre responsabilidade da organização, independentemente do modelo de nuvem adotado.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Com a Auditoria Avançada no Microsoft 365, você pode identificar quando os itens de email foram acessados.",
      "A auditoria avançada no Microsoft 365 dá suporte ao mesmo período de retenção de logs de auditoria que a auditoria principal.",
      "A auditoria avançada no Microsoft 365 aloca largura de banda dedicada ao cliente para acessar dados de auditoria."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Afirmativa 1: Sim — A Auditoria Avançada permite identificar quando os itens de email foram acessados por meio do evento 'Itens de Emails Acessados'. ❌ Afirmativa 2: Não — A Auditoria Básica retém registros por 90 dias, enquanto a Auditoria Avançada mantém por 1 ano. ✔️ Afirmativa 3: Sim — A Auditoria Avançada aloca largura de banda dedicada para clientes acessarem os dados com mais eficiência.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/advanced-audit"
  },
  {
    "tipo": "unica",
    "texto": "Você tem um conjunto de recursos no Azure. Você pode adicionar um bloqueio de exclusão a um recurso que já tenha um bloqueio somente leitura?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Sim. É possível aplicar múltiplos tipos de bloqueios a um recurso no Azure. Um recurso pode ter tanto um bloqueio de somente leitura quanto um bloqueio de exclusão, o que oferece proteção adicional contra alterações e remoções acidentais.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/management/lock-resources"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando usar o Microsoft Entra ID Protection. Você pode usar a proteção de identidade para fornecer acesso a recursos no Azure?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "A Proteção de Identidade do Azure AD é usada para identificar e detectar riscos com base no comportamento de autenticação do usuário. Ela não concede acesso a recursos do Azure, mas ajuda a proteger contas com base em políticas de risco.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/identity-protection/overview-identity-protection"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim ou Não:",
    "afirmacoes": [
      "Microsoft Defender para Ponto de Extremidade pode proteger dispositivos Android.",
      "Microsoft Defender para Ponto de Extremidade pode proteger as máquinas virtuais do Azure que executam o Windows 10.",
      "Microsoft Defender para Ponto de Extremidade pode proteger sites e conteúdo do Microsoft SharePoint Online contra vírus."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️Afirmação 01 -  Sim, o Microsoft Defender para Ponto de Extremidade protege dispositivos Android. ✔️ Afirmação 02 -  Sim, ele também protege máquinas virtuais do Azure com Windows 10. ❌ Afirmação 03 -  Não, a proteção contra vírus no SharePoint Online é feita pelo Defender para Office 365.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/microsoft-defender-endpoint?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode criar um Azure Bastion por rede virtual.",
      "O Azure Bastion fornece conexões de usuário seguras usando RDP.",
      "O Azure Bastion fornece uma conexão segura com uma máquina virtual do Azure usando o portal do Azure."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ O Azure Bastion é implantado por rede virtual. ✔️ Ele permite conexões seguras por RDP e SSH sem necessidade de IP público. ✔️ O acesso é feito diretamente do portal do Azure, garantindo segurança e praticidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são as três declarações que descrevem com precisão os princípios norteadores do Confiança Zero?",
    "opcoes": [
      "Defina o perímetro por locais físicos.",
      "Use a identidade como o limite de segurança principal.",
      "Sempre verifique explicitamente as permissões de um usuário.",
      "Sempre assuma que o sistema do usuário pode ser violado.",
      "Use a rede como o principal limite de segurança."
    ],
    "respostas": [
      1,
      2,
      3
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-4",
    "explicacao": "❌ Não — Definir o perímetro por locais físicos é uma prática ultrapassada e não representa os princípios do modelo Confiança Zero. ✔️ A identidade é o novo perímetro no modelo de Confiança Zero, protegendo o acesso com base em quem você é. ✔️ Verificar explicitamente é essencial para garantir que cada solicitação seja autenticada, autorizada e inspecionada. ✔️ Assumir que o sistema do usuário pode ser violado é um princípio-chave, promovendo a postura de segurança contínua. ❌ Usar a rede como limite principal é uma abordagem tradicional, enquanto o modelo Zero Trust considera que a rede por si só não é confiável.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A autenticação multifatorial (MFA) é uma prática recomendada no Microsoft Entra ID para proteger identidades.",
      "A autenticação baseada em senha é a única opção de segurança no Microsoft Entra ID.",
      "A autenticação multifatorial (MFA) ajuda a prevenir o acesso não autorizado em sistemas corporativos."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ A MFA é uma prática recomendada no Microsoft Entra ID, fornecendo uma camada extra de segurança para proteger identidades. \n❌ A MFA não é a única opção de segurança; o Microsoft Entra ID oferece várias opções, incluindo a autenticação baseada em senha e outras medidas de segurança. \n✔️ A MFA ajuda a prevenir acessos não autorizados, exigindo múltiplas formas de autenticação antes de permitir o acesso.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/multi-factor-authentication"
  },
  {
    "tipo": "unica",
    "texto": "Qual solução do Microsoft Purview pode ser usada para identificar vazamento de dados?",
    "opcoes": [
      "Gestão de risco de insiders (Insider risk management)",
      "Compliance Manager",
      "Compliance de comunicação (Communication compliance)",
      "eDiscovery"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ A Gestão de risco de insiders é uma solução do Microsoft Purview que pode ser usada para identificar vazamento de dados ao monitorar comportamentos de risco dentro da organização. ❌ O Compliance Manager é uma ferramenta para gerenciar a conformidade, mas não é especificamente voltada para identificar vazamentos de dados. ❌ O Compliance de comunicação é utilizado para monitorar e gerenciar comunicações internas, mas não para vazamentos de dados. ❌ O eDiscovery é utilizado para buscas legais e investigação, mas não para identificar vazamentos de dados.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/insider-risk-management"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft 365 você pode usar para restringir a comunicação e o compartilhamento de informações entre membros de dois departamentos da sua organização?",
    "opcoes": [
      "Políticas de rótulo de sensibilidade",
      "Bloqueador de clientes",
      "Barreiras de informação",
      "Gerenciamento de Acesso Privilegiado (PAM)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Barreiras de informação: são usadas para restringir comunicações e colaborações entre grupos específicos dentro da organização, como entre departamentos jurídicos e financeiros, garantindo conformidade com regulamentações.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/information-barriers"
  },
  {
    "tipo": "dragdrop",
    "texto": "Correlacione o recurso do Microsoft Defender para Office 365 à descrição apropriada, arrastando o item equivalente a opção abaixo:",
    "itens": [
      {
        "label": "Explorador de Ameaças"
      },
      {
        "label": "Rastreadores de Ameaças"
      },
      {
        "label": "Proteção contra Phishing"
      }
    ],
    "grupos": [
      "Fornece inteligência sobre questões cibernéticas prevalentes.",
      "Fornece relatórios em tempo real para identificar e analisar ameaças recentes.",
      "Detecta tentativas de personificação."
    ],
    "respostas": {
      "Fornece inteligência sobre questões cibernéticas prevalentes.": [
        "Rastreadores de Ameaças"
      ],
      "Fornece relatórios em tempo real para identificar e analisar ameaças recentes.": [
        "Explorador de Ameaças"
      ],
      "Detecta tentativas de personificação.": [
        "Proteção contra Phishing"
      ]
    },
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Rastreadores de Ameaças — Fornece inteligência sobre questões cibernéticas prevalentes.<br>✔️ Explorador de Ameaças — Fornece relatórios em tempo real para identificar e analisar ameaças recentes.<br>✔️ Proteção contra Phishing — Detecta tentativas de personificação.",
    "link": "https://learn.microsoft.com/pt-br/training/defender/"
  },
  {
    "tipo": "combobox",
    "texto": "Microsoft Sentinel fornece insights rápidos sobre dados usando <combobox>",
    "opcoes": [
      "Azure Logic Apps",
      "Azure Monitor workbook templates",
      "Azure Resource Graph Explorer",
      "playbooks"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Azure Monitor workbook templates é a solução correta para obter insights rápidos sobre dados no Microsoft Sentinel. ❌ Azure Logic Apps, Azure Resource Graph Explorer e playbooks não são usados especificamente para esse propósito.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/visualize/workbooks-overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são as três tarefas que podem ser executadas usando a Proteção de Identidade do Microsoft Entra ID?",
    "opcoes": [
      "Configurar o acesso externo para organizações parceiras.",
      "Exportar a detecção de risco para utilitários de terceiros.",
      "Automatizar a detecção e a correção de riscos baseados em identidade.",
      "Investigar os riscos relacionados à autenticação do usuário.",
      "Criar e atribuir automaticamente rótulos de confidencialidade aos dados."
    ],
    "respostas": [
      1,
      2,
      3
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ A Proteção de Identidade do Microsoft Entra ID permite exportar detecções de risco para soluções de terceiros, automatizar respostas a riscos e investigar riscos relacionados à autenticação. ❌ Ela não é usada para configurar acesso externo ou aplicar rótulos de sensibilidade a dados.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-protection/overview-identity-protection"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso de segurança está disponível no modo gratuito do Microsoft Defender for Cloud?",
    "opcoes": [
      "Alertas de proteção contra ameaças",
      "Acesso JIT (just-in-time) a máquinas virtuais do Azure",
      "Escaneamento de vulnerabilidades em máquinas virtuais",
      "Pontuação de segurança"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ A pontuação de segurança está disponível no modo gratuito do Microsoft Defender for Cloud, fornecendo uma visão geral da postura de segurança da sua organização. ❌ Alertas de proteção contra ameaças, acesso JIT a máquinas virtuais e escaneamento de vulnerabilidades estão disponíveis apenas nas camadas pagas do serviço.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-cloud-introduction"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.\nNOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "A aplicação de atualizações do sistema aumenta a pontuação segura de uma organização na Central de Segurança do Azure.",
      "A pontuação segura na Central de Segurança do Azure pode avaliar recursos em várias assinaturas do Azure.",
      "Habilitar a autenticação multifator (MFA) aumenta a pontuação segura de uma organização na Central de Segurança do Azure."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Afirmação 1: Sim — Aplicar atualizações do sistema é essencial para corrigir vulnerabilidades conhecidas. Isso fortalece a postura de segurança da organização, e o Azure Secure Score reconhece essa ação como uma melhoria, contribuindo positivamente na pontuação geral. ✔️ Afirmação 2: Sim — O Azure Secure Score pode ser configurado para avaliar múltiplas assinaturas e fornecer uma visão centralizada da segurança em toda a organização, o que é ideal para grandes ambientes corporativos. ✔️ Afirmação 3: Sim — A ativação da autenticação multifator (MFA) é uma prática recomendada crítica para segurança. Ao exigir uma segunda forma de autenticação (como aplicativo de verificação ou token SMS), reduz-se significativamente o risco de acesso não autorizado. O Secure Score reconhece isso e atribui pontos por sua ativação.",
    "link": "https://docs.microsoft.com/pt-br/azure/security-center/secure-score-security-controls"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft Entra ID você pode usar para fornecer acesso Just-in-time (JIT) para gerenciar recursos do Azure?",
    "opcoes": [
      "Políticas de acesso condicional",
      "Proteção de Identidade do Microsoft Entra ID",
      "Microsoft Entra ID Privileged Identity Management (PIM)",
      "Políticas de método de autenticação"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ Microsoft Entra ID Privileged Identity Management (PIM) permite fornecer acesso Just-in-time (JIT), ou seja, acesso temporário e controlado a recursos privilegiados no Azure e Microsoft Entra ID, melhorando a segurança e a governança.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/privileged-identity-management/pim-configure"
  },
  {
    "tipo": "unica",
    "texto": "Qual dos seguintes recursos do Microsoft Entra ajuda a proteger identidades e dados de usuários?",
    "opcoes": [
      "Microsoft Defender for Endpoint",
      "Microsoft Defender for Identity",
      "Microsoft Defender for Office 365",
      "Microsoft Defender for Cloud"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ O Microsoft Defender for Identity protege identidades contra ataques e ameaça com foco na segurança de identidade e na proteção contra riscos. \n❌ Os outros recursos são focados na proteção de endpoints, aplicativos e dados em nuvem, não diretamente em identidades.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/what-is"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa quer começar a usar o Azure. Eles estão analisando diferentes aspectos de segurança quando se trata de usar o Azure. Qual das seguintes opções pode ser usada para o seguinte requisito? “Ser capaz de sincronizar usuários do Active Directory local para o Microsoft Entra ID”",
    "opcoes": [
      "Azure AD Identity Management",
      "Azure Conditional Access",
      "Azure AD Roles",
      "Microsoft Entra Connect"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ Microsoft Entra Connect é usado para sincronizar identidades do Active Directory local com o Azure Active Directory, permitindo uma integração híbrida de identidades entre ambientes on-premises e a nuvem. ❌ Azure AD Identity Management está relacionado à proteção de identidades, não à sincronização. ❌ Azure Conditional Access aplica políticas de acesso com base em condições, como localização e risco. ❌ Azure AD Roles serve para atribuição de funções administrativas e não para sincronização.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/hybrid/whatis-azure-ad-connect"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para fornecer detecção de ameaças para Azure SQL Managed Instance?",
    "opcoes": [
      "Microsoft Secure Score",
      "Grupos de segurança de aplicativos",
      "Microsoft Defender",
      "Azure Bastion"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "O Microsoft Defender para a Nuvem oferece detecção de ameaças para o Azure SQL Managed Instance, ajudando a identificar atividades suspeitas e proteger os dados.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-sql-introduction"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Os administradores globais estão isentos de políticas de acesso condicional.",
      "Uma política de acesso condicional pode adicionar usuários às funções do Microsoft Entra ID.",
      "As políticas de acesso condicional podem forçar o uso de autenticação multifator (MFA) para acessar aplicativos em nuvem."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "❌ Afirmativa 1: Falsa — Administradores globais **não estão isentos** de políticas de acesso condicional. Elas devem ser aplicadas com cuidado. ❌ Afirmativa 2: Falsa — Políticas de acesso condicional **não atribuem funções**, apenas controlam o acesso com base em condições. ✔️ Afirmativa 3: Verdadeira — Políticas de acesso condicional **podem exigir MFA** ao acessar aplicativos em nuvem.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> fornece um local centralizado para gerenciar políticas de proteção de informações, governança de informações e prevenção contra perda de dados (DLP).",
    "opcoes": [
      "Azure Defender",
      "O centro de conformidade do Microsoft 365",
      "O portal Microsoft Defender",
      "Microsoft Endpoint Manager"
    ],
    "resposta": 1,
    "explicacao": "A opção correta é O centro de conformidade do Microsoft 365, que oferece um local central para gerenciar as políticas de proteção de dados e DLP.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/microsoft-365-compliance-center?view=o365-worldwide",
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> fornece proteção de carga de trabalho em nuvem para recursos do Azure e nuvem híbrida:",
    "opcoes": [
      "Microsoft Defender for Cloud",
      "Azure Monitor",
      "Azure Security Benchmark",
      "Microsoft Secure Score"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ O Microsoft Defender for Cloud oferece proteção de carga de trabalho em nuvem para recursos do Azure e híbridos. ❌ O Azure Monitor é uma plataforma de monitoramento, mas não oferece proteção direta de carga de trabalho. ❌ O Azure Security Benchmark fornece diretrizes de segurança, mas não proteção de carga de trabalho. ❌ O Microsoft Secure Score avalia a segurança, mas não é um serviço de proteção de carga de trabalho.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-cloud-introduction"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para verificar anexos de e-mail e encaminhá-los para os destinatários somente se os anexos estiverem livres de malware?",
    "opcoes": [
      "Microsoft Defender para Office 365",
      "Microsoft Defender Antivirus",
      "Microsoft Defender para Identidade",
      "Microsoft Defender para Ponto de Extremidade"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "Microsoft Defender para Office 365 analisa anexos de e-mails e garante que os arquivos estejam livres de ameaças antes de serem entregues aos destinatários.",
    "link": "https://docs.microsoft.com/pt-br/office365/servicedescriptions/office-365-advanced-threat-protection-service-description"
  },
  {
    "tipo": "combobox",
    "texto": "Você pode atribuir a uma função do Microsoft Entra ID <combobox>",
    "opcoes": [
      "Um grupo de gerenciamento",
      "Um grupo de recursos",
      "Um principal de segurança",
      "Uma unidade administrativa"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ Um principal de segurança pode ser atribuído a funções no Microsoft Entra ID, permitindo que os usuários ou serviços sejam gerenciados com permissões específicas. ❌ Um grupo de gerenciamento ou grupo de recursos não pode ser atribuído diretamente a funções no Microsoft Entra ID. ❌ A unidade administrativa não é um tipo de objeto atribuído a funções no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/overview"
  },
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure. Você precisa implementar a ativação de função com limite de tempo e baseada em aprovação. O que você deve usar?",
    "opcoes": [
      "Windows Hello for Business",
      "Microsoft Entra ID Identity Protection",
      "Access reviews in Microsoft Entra ID",
      "Microsoft Entra ID Privileged Identity Management (PIM)"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "Microsoft Entra ID Privileged Identity Management (PIM) permite a ativação de funções com base em tempo limitado e aprovação, ideal para controle de acesso privilegiado temporário.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/privileged-identity-management/pim-configure"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando usar os serviços de Nuvem do Azure. Eles estão olhando para o conceito do princípio Zero Trust. Verificar explicitamente é um princípio de Confiança Zero?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-4",
    "explicacao": "Verificar explicitamente é um dos três princípios fundamentais do modelo de segurança Zero Trust, junto com o uso de acesso com privilégios mínimos e a suposição de violação. Isso significa que nenhuma entidade é confiável por padrão, sendo sempre necessário autenticar e autorizar com base em todos os dados disponíveis.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-overview"
  },
  {
    "tipo": "combobox",
    "texto": "Com o Windows Hello for Business, os dados biométricos de um usuário usados para autenticação <combobox>",
    "opcoes": [
      "São armazenados em um dispositivo externo.",
      "São armazenados apenas em um dispositivo local.",
      "São armazenados no Microsoft Entra ID.",
      "São replicados para todos os dispositivos designados pelo usuário."
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Os dados biométricos utilizados pelo Windows Hello for Business são armazenados somente no dispositivo local do usuário, garantindo maior segurança e privacidade. ❌ Armazenar em dispositivos externos ou na nuvem não é prática do Windows Hello for Business. ❌ Os dados também não são replicados entre dispositivos.",
    "link": "https://learn.microsoft.com/pt-br/windows/security/identity-protection/hello-for-business/hello-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "As políticas de retenção atribuem as mesmas configurações de retenção a todos os arquivos em uma biblioteca do Microsoft SharePoint Online.",
      "Os rótulos de retenção podem ser atribuídos a arquivos individuais e mensagens de e-mail.",
      "Você pode atribuir vários rótulos de retenção a uma mensagem de e-mail ou a um documento."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ As políticas de retenção podem ser configuradas para aplicar configurações de retenção a todos os arquivos em uma biblioteca do SharePoint Online. ✔️ Rótulos de retenção podem ser atribuídos a arquivos e mensagens de e-mail para controle de retenção. ❌ Não é possível atribuir múltiplos rótulos de retenção a um único item de e-mail ou documento.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/retention"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "Você pode usar o Advanced Audit no Microsoft 365 para visualizar detalhes de faturamento.",
      "Você pode usar o Advanced Audit no Microsoft 365 para visualizar o conteúdo de uma mensagem de e-mail.",
      "Você pode usar o Advanced Audit no Microsoft 365 para identificar quando um usuário usa a barra de pesquisa no Outlook na web para pesquisar itens em uma caixa de correio."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "A auditoria avançada no Microsoft 365 não permite visualizar detalhes de faturamento nem o conteúdo de mensagens de e-mail. Porém, permite identificar quando um usuário usa a barra de pesquisa no Outlook na web para procurar itens em sua caixa de correio.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/advanced-audit"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando fazer uso do Privileged Identity Management. O Gerenciamento de Identidades Privilegiadas pode ser usado para fornecer atribuições com limite de tempo para recursos do Azure?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "✔️ Sim. O Privileged Identity Management permite conceder acesso com limite de tempo aos recursos do Azure, garantindo maior controle e segurança sobre atribuições de funções privilegiadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/privileged-identity-management/pim-resource-roles-assign-roles"
  },
  {
    "tipo": "combobox",
    "texto": "Garantir que os dados que você recupera sejam os mesmos dados que você armazenou é um exemplo de manutenção de <combobox>",
    "opcoes": [
      "Disponibilidade",
      "Confidencialidade",
      "Integridade",
      "Transparência"
    ],
    "resposta": 2,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-4",
    "explicacao": "✔️ A integridade dos dados garante que os dados recuperados sejam os mesmos que os dados armazenados, ou seja, sem alterações ou corrompimento. ❌ Disponibilidade se refere ao acesso a dados quando necessário. ❌ Confidencialidade garante que os dados sejam acessados apenas por pessoas autorizadas. ❌ Transparência envolve a clareza e a visibilidade no processamento e no acesso aos dados, mas não está relacionada diretamente à comparação entre dados armazenados e recuperados.",
    "link": "https://azure.microsoft.com/en-us/blog/data-integrity-in-azure-sql-database/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "O Microsoft Entra ID é implantado em um ambiente local.",
      "O Microsoft Entra ID é fornecido como parte de uma assinatura do Microsoft 365.",
      "O Microsoft Entra ID é um serviço de gerenciamento de identidade e acesso."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "❌ Afirmativa 1: Não — O Microsoft Entra ID é um serviço de identidade baseado em nuvem, não implantado localmente. ✔️ Afirmativa 2: Sim — O Microsoft Entra ID é incluído nas assinaturas do Microsoft 365 para gerenciar identidade e acesso. ✔️ Afirmativa 3: Sim — O Microsoft Entra ID é um serviço de gerenciamento de identidade e acesso baseado em nuvem.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/enterprise/about-microsoft-365-identity?view=o365-worldwide"
  },
  {
    "tipo": "multipla",
    "texto": "Quais dois recursos do Azure podem ser associados a um grupo de segurança de rede (NSG)?",
    "opcoes": [
      "uma sub-rede de rede virtual",
      "uma interface de rede",
      "um grupo de recursos",
      "uma rede virtual",
      "um aplicativo web do Azure App Service"
    ],
    "respostas": [
      0,
      1
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-4",
    "explicacao": "Os grupos de segurança de rede (NSG) podem ser associados a sub-redes de redes virtuais e interfaces de rede. Eles não podem ser diretamente associados a grupos de recursos, redes virtuais ou aplicativos web do Azure App Service.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/security-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Todas as edições de licença do Microsoft Entra ID incluem os mesmos recursos.",
      "Você pode gerenciar um locatário do Microsoft Entra ID usando o portal do Azure.",
      "Você deve implantar máquinas virtuais do Azure para hospedar um locatário do Microsoft Entra ID."
    ],
    "respostas": [
      false,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "❌ Afirmação 01 - A primeira afirmação está incorreta, pois nem todas as edições do Microsoft Entra ID incluem os mesmos recursos. ✔️ Afirmação 02 - A segunda afirmação está correta, você pode gerenciar o locatário do Azure AD através do portal do Azure. ❌ Afirmação 03 - A terceira afirmação está incorreta, pois não é necessário implantar máquinas virtuais do Azure para hospedar um locatário do Azure AD.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/active-directory-whatis"
  },
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa corretamente a frase. No portal Microsoft 365 Defender, um incidente é uma coleção correlacionada de <combobox>",
    "opcoes": [
      "Alertas",
      "Eventos",
      "Vulnerabilidades",
      "Ações de melhoria do Microsoft Secure Score"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-4",
    "explicacao": "No portal Microsoft 365 Defender, um incidente é composto por alertas relacionados, ou seja, uma coleção de alertas que foram identificados e agrupados devido a uma possível ameaça ou problema.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/alert-policies"
  },
  {
    "tipo": "unica",
    "texto": "Em um fluxo de trabalho Core eDiscovery, o que você deve fazer antes de procurar por conteúdo?",
    "opcoes": [
      "Criar uma retenção de eDiscovery.",
      "Executar a Análise Express.",
      "Configurar a detecção de privilégio advogado-cliente.",
      "Exportar e baixar os resultados."
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-4",
    "explicacao": "✔️ Criar uma retenção de eDiscovery é o primeiro passo para garantir que os dados relevantes não sejam alterados ou excluídos antes que a pesquisa seja realizada.<br>❌ Executar a Análise Express é uma etapa que pode ocorrer após a retenção de eDiscovery.<br>❌ A detecção de privilégio advogado-cliente é uma etapa posterior, focada em proteger informações confidenciais durante a pesquisa.<br>❌ Exportar e baixar os resultados ocorre após a pesquisa e análise dos dados.",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-create-holds"
  }
];