// ==========================================
// Arquivo: questoes_sc6.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 6)
// ==========================================

export const questoes = [
  {
    "tipo": "unica",
    "texto": "Para que o Azure Key Vault é utilizado?",
    "opcoes": [
      "Implantar um serviço de segurança de rede baseado em nuvem que protege os recursos de rede virtual do Azure",
      "Proteger aplicativos baseados na nuvem contra ameaças cibernéticas e vulnerabilidades",
      "Proteger chaves criptográficas e outros segredos usados por aplicativos e serviços em nuvem",
      "Fornecer conectividade RDP/SSH segura e sem interrupções para máquinas virtuais do Azure via TLS do portal do Azure"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Azure Key Vault é usado para proteger chaves criptográficas e outros segredos críticos utilizados por aplicativos e serviços em nuvem. ❌ O serviço de segurança de rede e a conectividade RDP/SSH são relacionados a outros serviços, como o Azure Firewall e o Azure Bastion.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "As políticas de acesso condicional podem usar o estado do dispositivo como um sinal.",
      "As políticas de acesso condicional se aplicam antes que a autenticação de primeiro fator seja concluída.",
      "As políticas de acesso condicional podem acionar a autenticação multifator (MFA) se um usuário tentar acessar um aplicativo específico."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ Afirmativa 1: Sim — As políticas de acesso condicional podem considerar o estado do dispositivo (por exemplo, se está ou não em conformidade) como parte do processo de decisão. ❌ Afirmativa 2: Não — Elas são aplicadas **após** a conclusão da autenticação de primeiro fator. ✔️ Afirmativa 3: Sim — É possível configurar políticas que exijam MFA ao acessar determinados aplicativos.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais dois tipos de recursos podem ser protegidos pelo uso do Azure Firewall? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Máquinas virtuais do Azure",
      "Usuários do Azure Active Directory (Azure AD)",
      "Caixas de entrada do Microsoft Exchange Online",
      "Redes virtuais do Azure",
      "Sites do Microsoft SharePoint Online"
    ],
    "respostas": [
      0,
      3
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "O Azure Firewall pode ser usado para proteger máquinas virtuais do Azure e redes virtuais do Azure, permitindo o controle e monitoramento do tráfego de rede.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/"
  },
  {
    "tipo": "combobox",
    "texto": "O Microsoft Defender para Nuvem avalia os recursos do Azure para problemas de segurança <combobox>",
    "opcoes": [
      "Diariamente",
      "Continuamente",
      "A cada 15 minutos",
      "A cada hora"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Defender para Nuvem avalia continuamente os recursos do Azure para problemas de segurança, garantindo proteção em tempo real. ❌ Avaliações diárias, a cada 15 minutos ou a cada hora não são suficientes para garantir uma proteção contínua e imediata.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "A Política do Azure dá suporte à correção automática.",
      "A Política do Azure pode ser usada para garantir que novos recursos cumpram os padrões corporativos.",
      "A avaliação de conformidade na Política do Azure ocorre apenas quando um recurso de destino é criado ou modificado."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️Afirmação 01: Sim — A Política do Azure dá suporte à correção automática. ✔️ Afirmação 02: Sim — A Política do Azure pode ser usada para garantir que novos recursos cumpram os padrões corporativos. ❌ Afirmação 03: Não — A avaliação de conformidade ocorre durante a criação ou modificação de recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/overview"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe os tipos de ações de pontuação de conformidade às tarefas apropriadas, arrastando até a descrição abaixo:",
    "itens": [
      {
        "label": "Corretiva"
      },
      {
        "label": "Detectiva"
      },
      {
        "label": "Preventiva"
      }
    ],
    "grupos": [
      "Use criptografia para proteger dados em repouso",
      "Monitore ativamente os sistemas para identificar irregularidades que possam representar riscos"
    ],
    "respostas": {
      "Use criptografia para proteger dados em repouso": [
        "Preventiva"
      ],
      "Monitore ativamente os sistemas para identificar irregularidades que possam representar riscos": [
        "Detectiva"
      ]
    },
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ A ação preventiva é usada para proteger dados de forma proativa, como criptografá-los para garantir a segurança. ✔️ A ação detectiva envolve o monitoramento ativo dos sistemas para identificar potenciais riscos ou falhas que possam ser exploradas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/insider-risk-management"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim ou Não:",
    "afirmacoes": [
      "O Microsoft Entra ID Connect pode ser usado para implementar a identidade híbrida.",
      "A identidade híbrida requer a implementação de dois locatários do Microsoft 365.",
      "A identidade híbrida refere-se à sincronização do Active Directory Domain Services (AD DS) e do Microsoft Entra ID."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ Afirmação 01 - Sim, o Microsoft Entra ID Connect (antigo Azure AD Connect) é a ferramenta usada para implementar a identidade híbrida. ❌ Afirmação 02 - Não, a identidade híbrida não exige dois locatários do Microsoft 365; ela normalmente integra um único domínio local com a nuvem. ✔️ Afirmação 03 - Sim, a identidade híbrida refere-se à sincronização entre o Active Directory Domain Services (AD DS) e o Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/whatis-hybrid-identity"
  },
  {
    "tipo": "combobox",
    "texto": "Quando os usuários entram no portal do Azure, eles primeiro são <combobox>",
    "opcoes": [
      "Atribuídos permissões.",
      "Autenticados.",
      "Autorizados.",
      "Resolvidos."
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "A resposta correta é 'autenticados'. Quando um usuário acessa o portal do Azure, o primeiro passo é a autenticação, que garante que o usuário é quem afirma ser. Esse processo é essencial antes que qualquer permissão seja atribuída ou recurso acessado.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/overview-authentication"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Verificar explicitamente é um dos princípios norteadores da Confiança Zero.",
      "Assumir que a violação é um dos princípios orientadores da Confiança Zero.",
      "O modelo de segurança Confiança Zero assume que um firewall protege a rede interna contra ameaças externas."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-6",
    "explicacao": "✔️ Afirmação 01 - Sim, verificar explicitamente é um princípio essencial da Confiança Zero, garantindo que cada acesso seja validado independentemente da localização. ✔️ Afirmação 02 - Sim, assumir que a violação pode ocorrer é um dos pilares da Confiança Zero, promovendo monitoramento contínuo. ❌ Afirmação 03 - Não, o modelo de Confiança Zero não depende apenas de firewalls; ele adota uma abordagem abrangente baseada em identidade, dispositivo e contexto para proteger recursos.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/copilots/apply-zero-trust-copilots-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Acesso Condicional é implementado usando políticas no Microsoft Entra ID.",
      "Uma política de Acesso Condicional pode bloquear ou permitir conexões do Microsoft Entra ID com base na plataforma específica do dispositivo do usuário.",
      "Uma política de Acesso Condicional pode ser aplicada a um grupo do Microsoft 365."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ O Acesso Condicional é implementado com políticas no Microsoft Entra ID para gerenciar o acesso aos recursos da organização. ✔️ A política de Acesso Condicional pode bloquear ou permitir conexões dependendo da plataforma do dispositivo (Windows, iOS, Android, etc.). ✔️ As políticas de Acesso Condicional podem ser aplicadas a grupos do Microsoft 365 para controlar o acesso dos membros do grupo.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "unica",
    "texto": "Microsoft 365 Endpoint data loss prevention (Endpoint DLP) pode ser usado em quais sistemas operacionais?",
    "opcoes": [
      "Apenas Windows 10 e versões mais recentes",
      "Windows 10 e versões mais recentes e Android apenas",
      "Windows 10 e versões mais recentes e iOS apenas",
      "Windows 10 e versões mais recentes, Android e iOS"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Endpoint DLP do Microsoft 365 é compatível com Windows 10 e versões mais recentes e iOS. ❌ Não é compatível com outras versões ou sistemas operacionais como Android na configuração básica.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/endpoint-dlp-learn-about?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Você precisa garantir a repetibilidade ao criar novos recursos em uma assinatura do Azure. O que você deve usar?",
    "opcoes": [
      "Microsoft Sentinel",
      "Azure Policy",
      "Azure Batch",
      "Azure Blueprints"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Azure Blueprints permite criar e gerenciar ambientes consistentes ao criar novos recursos, garantindo que padrões e práticas recomendadas sejam seguidos. ❌ O Microsoft Sentinel é focado em segurança e monitoramento. ❌ O Azure Policy aplica políticas em recursos, mas não se destina a criar ou garantir a repetibilidade. ❌ O Azure Batch é usado para execução em larga escala, mas não garante repetibilidade na criação de recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/blueprints/overview"
  },
  {
    "tipo": "unica",
    "texto": "Pode usar políticas de acesso condicional para controlar sessões em tempo real:",
    "opcoes": [
      "Microsoft Entra ID Privileged Identity Management (PIM)",
      "Azure Defender",
      "Azure Sentinel",
      "Microsoft Cloud App Security"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "Microsoft Cloud App Security é a solução correta, pois permite o uso de políticas de acesso condicional para controlar sessões em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/proxy-intro-aad"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox>, é um site público utilizado para publicar relatórios de auditoria e outras informações relacionadas à conformidade associadas aos serviços de nuvem da Microsoft.",
    "opcoes": [
      "Azure EA portal",
      "Microsoft Purview compliance portal",
      "Microsoft Purview governance portal",
      "Microsoft Service Trust Portal"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Service Trust Portal é o portal público que fornece relatórios de auditoria e outras informações relacionadas à conformidade dos serviços de nuvem da Microsoft. ❌ Os outros portais não são especificamente voltados para auditoria e conformidade pública relacionada aos serviços de nuvem.",
    "link": "https://learn.microsoft.com/pt-br/purview/get-started-with-service-trust-portal"
  },
  {
    "tipo": "multipla",
    "texto": "Sua empresa está planejando usar o Microsoft Entra ID para o armazenamento de identidades. Eles querem fazer uso do recurso de redefinição de senha de autoatendimento. Quais dos seguintes métodos de autenticação estão disponíveis para redefinição de senha de autoatendimento? Escolha 3 respostas entre as opções abaixo.",
    "opcoes": [
      "Email",
      "Um número de identificação de passaporte",
      "Uma mensagem de imagem",
      "Notificação de aplicativo móvel",
      "Código do aplicativo móvel"
    ],
    "respostas": [
      0,
      3,
      4
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "Os métodos de autenticação disponíveis para redefinição de senha de autoatendimento incluem: Email, Notificação de aplicativo móvel e Código do aplicativo móvel. Outras opções como número de passaporte ou imagem não fazem parte dos métodos válidos.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-sspr-howitworks"
  },
  {
    "tipo": "unica",
    "texto": "Qual das seguintes técnicas de criptografia é utilizada para 'Criptografar informações que residem em armazenamento persistente em mídia física'?",
    "opcoes": [
      "Criptografia em trânsito",
      "Criptografia em repouso",
      "Criptografia na memória",
      "Criptografia SSL"
    ],
    "resposta": 1,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-6",
    "explicacao": "✔️ Criptografia em repouso é usada para proteger dados armazenados em dispositivos físicos, como discos rígidos ou SSDs. Ela garante que as informações estejam protegidas mesmo quando não estão em uso.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/encryption-overview"
  },
  {
    "tipo": "unica",
    "texto": "Em relação ao gerenciamento de risco de identidade no Microsoft Entra ID, qual das opções é considerada uma ação preventiva?",
    "opcoes": [
      "Autenticação multifatorial (MFA)",
      "Monitoramento de atividades suspeitas",
      "Relatórios de acesso não autorizado",
      "Armazenamento seguro de credenciais"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ A autenticação multifatorial (MFA) é uma medida preventiva que ajuda a proteger identidades contra acesso não autorizado. \n❌ As outras opções são ações reativas, não preventivas.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso fornece a capacidade estendida de detecção e resposta (XDR) do Azure Sentinel?",
    "opcoes": [
      "integração com o centro de conformidade Microsoft 365",
      "suporte para proteção contra ameaças",
      "integração com o Microsoft 365 Defender",
      "suporte para pastas de trabalho do Azure Monitor"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "O Microsoft 365 Defender é a solução integrada que fornece a capacidade estendida de detecção e resposta (XDR) no Azure Sentinel.",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/security/defender/eval-overview?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> é uma solução baseada em nuvem que aproveita os sinais do Active Directory local para identificar, detectar e investigar ameaças avançadas.",
    "opcoes": [
      "Segurança de aplicativos em nuvem da Microsoft",
      "Microsoft Defender para Ponto de Extremidade",
      "Microsoft Defender para Identidade",
      "Microsoft Defender para Office 365"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ Microsoft Defender para Identidade é a solução baseada em nuvem que aproveita sinais do Active Directory local para identificar e investigar ameaças avançadas. As demais opções não realizam esse tipo de monitoramento em ambientes de identidade local.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/what-is"
  },
  {
    "tipo": "combobox",
    "texto": "Quando você habilita os padrões de segurança no Microsoft Entra ID, ativa <combobox>",
    "opcoes": [
      "Proteção de identidade do Azure AD",
      "Azure AD Privileged Identity Management (PIM)",
      "Autenticação multifator (MFA)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "Quando os padrões de segurança são habilitados no Azure AD, a autenticação multifator (MFA) é ativada por padrão para todos os usuários como medida essencial de segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/concept-fundamentals-security-defaults"
  },
  {
    "tipo": "combobox",
    "texto": "Microsoft Defender para Identidade pode identificar ameaças avançadas no(s) <combobox>",
    "opcoes": [
      "Azure Active Directory (Azure AD)",
      "Azure AD Connect",
      "Serviços de Domínio do Active Directory (AD DS) local"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ Microsoft Defender para Identidade identifica ameaças avançadas com base nos sinais dos Serviços de Domínio do Active Directory (AD DS) local. Ele não usa sinais do Azure AD ou do AD Connect, pois é voltado especificamente para ambientes locais.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/what-is"
  },
  {
    "tipo": "simnao",
    "texto": "Selecione as opções em que as afirmações são verdadeiras.",
    "afirmacoes": [
      "Os conectores de dados do Microsoft Sentinel suportam apenas serviços da Microsoft.",
      "Você pode usar os workbooks do Azure Monitor para monitorar dados coletados pelo Microsoft Sentinel.",
      "Hunting fornece a capacidade de identificar ameaças de segurança antes que um alerta seja acionado."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "Os conectores de dados do Microsoft Sentinel podem suportar uma variedade de serviços, incluindo serviços de terceiros, e não são limitados apenas a serviços da Microsoft. No entanto, os workbooks do Azure Monitor podem ser usados para visualizar dados coletados pelo Sentinel, e o Hunting é uma técnica que permite identificar ameaças antes que um alerta seja acionado.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/hunting"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando fazer uso do Azure Blueprints. O Azure Blueprints pode ser usado para criar atribuições de função para uma assinatura do Azure?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "Ao criar um Azure Blueprints, você pode criar vários artefatos como parte do Blueprint. Uma delas são as atribuições de funções, o que permite controlar permissões dentro da assinatura do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/blueprints/overview"
  },
  {
    "tipo": "unica",
    "texto": "Para qual tipo de recurso o Azure Bastion pode fornecer acesso seguro?",
    "opcoes": [
      "Arquivos do Azure",
      "Instâncias gerenciadas do Azure SQL",
      "Máquinas virtuais do Azure",
      "Serviço de Aplicativos do Azure"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "O Azure Bastion fornece conectividade RDP/SSH segura e contínua para suas máquinas virtuais diretamente do portal do Azure por TLS.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual funcionalidade do Microsoft Entra ID permite automatizar o processo de revisão de acessos em sua organização?",
    "opcoes": [
      "Análise de risco de identidade",
      "Revisão de acesso",
      "Gerenciamento de acessos condicional",
      "Controle de atividades de login"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ A Revisão de Acesso no Microsoft Entra ID permite automatizar o processo de revisão de permissões e acessos de usuários. \n❌ As outras funcionalidades não automatizam o processo de revisão de acessos.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/access-reviews-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "A assinatura digital de um documento requer uma chave privada.",
      "A verificação da autenticidade de um documento assinado digitalmente requer a chave pública do signatário.",
      "A verificação da autenticidade de um documento assinado digitalmente requer a chave privada do signatário."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ Afirmação 01 - Sim, a assinatura digital requer uma chave privada, que é usada exclusivamente pelo signatário para garantir a autenticidade do documento. ✔️ Afirmação 02 - Sim, a chave pública do signatário é utilizada para validar a assinatura digital e confirmar que o documento não foi alterado. ❌ Afirmação 03 - Não, a verificação da autenticidade de uma assinatura digital não depende da chave privada, mas sim da chave pública correspondente.",
    "link": "https://support.microsoft.com/pt-br/office/obter-um-certificado-digital-e-criar-uma-assinatura-digital-e3d9d813-3305-4164-a820-2e063d86e512"
  },
  {
    "tipo": "unica",
    "texto": "O que é uma avaliação no Compliance Manager?",
    "opcoes": [
      "Uma iniciativa de política que inclui várias políticas.",
      "Um dicionário de palavras que não são permitidas em documentos da empresa.",
      "Um agrupamento de controles de uma regulamentação, norma ou política específica.",
      "Uma orientação recomendada para ajudar as organizações a se alinharem aos seus padrões corporativos."
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ Uma avaliação no Compliance Manager é um agrupamento de controles provenientes de uma regulamentação, norma ou política específica.<br>❌ Uma iniciativa de política envolve múltiplas políticas, mas não é uma avaliação.<br>❌ Um dicionário de palavras é utilizado em políticas de DLP, mas não caracteriza uma avaliação.<br>❌ A orientação recomendada ajuda no alinhamento com os padrões, mas não é uma avaliação propriamente dita.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/compliance-manager-overview"
  },
  {
    "tipo": "unica",
    "texto": "Quando um usuário se autentica usando o login sem senha, o que o usuário deve selecionar no aplicativo Microsoft Authenticator?",
    "opcoes": [
      "Uma resposta para uma pergunta de segurança",
      "Um número",
      "Uma chave alfanumérica",
      "Uma senha secreta"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ O usuário deve selecionar um número para autenticação sem senha no Microsoft Authenticator. ❌ As outras opções não são usadas para login sem senha, que se baseia em números ou métodos alternativos de autenticação.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/howto-mfa-userstates"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O controle é um princípio fundamental de privacidade da Microsoft.",
      "A transparência é um princípio fundamental de privacidade da Microsoft.",
      "A responsabilidade compartilhada é um princípio fundamental de privacidade da Microsoft."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ Afirmação 01 - Sim, o controle é um princípio fundamental da privacidade da Microsoft, pois garante que os usuários tenham poder sobre seus dados pessoais. ✔️ Afirmação 02 - Sim, a transparência também é um princípio essencial, pois reforça o compromisso da Microsoft em informar claramente como os dados são utilizados. ❌ Afirmação 03 - Não, a responsabilidade compartilhada é um conceito aplicado à segurança em nuvem, não um princípio de privacidade da Microsoft.",
    "link": "https://learn.microsoft.com/pt-br/compliance/assurance/assurance-privacy"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Defender for Endpoint oferece proteção avançada contra ameaças nos endpoints.",
      "O Microsoft Defender for Endpoint é focado apenas em dispositivos móveis.",
      "O Microsoft Defender for Endpoint pode ser integrado ao Microsoft 365 Defender para ampliar a proteção."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Defender for Endpoint é uma solução avançada de segurança que protege endpoints contra ameaças e ataques. \n❌ O Defender for Endpoint não é focado apenas em dispositivos móveis, mas em endpoints em geral, incluindo servidores, dispositivos de desktop e móveis. \n✔️ O Microsoft Defender for Endpoint pode ser integrado com o Microsoft 365 Defender para fornecer uma abordagem de segurança unificada e aprimorada.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/"
  },
  {
    "tipo": "combobox",
    "texto": " A federação é usada para estabelecer <combobox>",
    "opcoes": [
      "Autenticação multifator (MFA)",
      "Uma relação de confiança",
      "Sincronização de conta de usuário",
      "Uma conexão VPN"
    ],
    "resposta": 1,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-6",
    "explicacao": "Federação é uma coleção de domínios que estabeleceram confiança, permitindo que usuários em uma organização acessem recursos em outra.",
    "link": "https://docs.microsoft.com/pt-br/azure/active-directory/hybrid/whatis-fed"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A identidade do dispositivo pode ser armazenada no Microsoft Entra ID.",
      "Uma identidade gerenciada atribuída ao sistema pode ser usada por múltiplos recursos do Azure.",
      "Se você excluir um recurso do Azure que tem uma identidade gerenciada atribuída ao usuário, a identidade gerenciada é excluída automaticamente."
    ],
    "respostas": [
      true,
      false,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ A identidade do dispositivo pode ser armazenada no Microsoft Entra ID para autenticação e controle de acesso. ❌ Uma identidade gerenciada atribuída ao sistema não pode ser usada por múltiplos recursos, ela está atrelada ao recurso que a usa. ❌ Se você excluir um recurso que tem uma identidade gerenciada atribuída ao usuário, a identidade não será excluída automaticamente, pois ela é gerenciada separadamente do recurso.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para fornecer a um usuário uma janela de duas horas para concluir uma tarefa administrativa no Azure?",
    "opcoes": [
      "Microsoft Entra ID - Gerenciamento privilegiado de identidade (PIM)",
      "Autenticação multifator do Azure (MFA)",
      "Microsoft Entra ID Identity Protection - Proteção de Identidade",
      "Políticas de acesso condicional"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ O Gerenciamento de Identidade com Privilégios (PIM) do Microsoft Entra permite conceder acesso temporário e com restrições de tempo, como uma janela de duas horas, a funções administrativas, reduzindo os riscos associados ao acesso permanente.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/privileged-identity-management/pim-configure"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são os dois recursos do Microsoft Defender para Ponto de Extremidade?  Cada seleção correta apresenta uma solução completa. NOTA: Cada seleção correta vale ponto.",
    "opcoes": [
      "investigação e correção automatizadas",
      "criptografia de transporte",
      "detecção de TI de sombra",
      "redução da superfície de ataque"
    ],
    "respostas": [
      0,
      3
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ 'investigação e correção automatizadas' é um recurso do Microsoft Defender para Ponto de Extremidade que agiliza a resposta a incidentes, reduzindo o tempo de exposição a ameaças. ✔️ 'redução da superfície de ataque' ajuda a minimizar os caminhos pelos quais os dispositivos podem ser comprometidos. ❌ 'criptografia de transporte' não é um foco direto do Defender para Endpoint. ❌ 'detecção de TI de sombra' refere-se a outras soluções como Defender for Cloud Apps.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/microsoft-defender-endpoint?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para visualizar o Microsoft Secure Score para dispositivos?",
    "opcoes": [
      "Microsoft Defender for Cloud Apps",
      "Microsoft Defender for Endpoint",
      "Microsoft Defender for Identity",
      "Microsoft Defender for Office 365"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Defender for Endpoint é a ferramenta usada para visualizar o Microsoft Secure Score para dispositivos, permitindo avaliar a postura de segurança dos endpoints.<br>❌ O Microsoft Defender for Cloud Apps é usado para proteger aplicativos em nuvem.<br>❌ O Microsoft Defender for Identity foca na proteção das identidades.<br>❌ O Microsoft Defender for Office 365 é usado para proteger aplicativos do Office 365.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/microsoft-secure-score"
  },
  {
    "tipo": "combobox",
    "texto": "Usando as credenciais da sua empresa para acessar os recursos de uma empresa parceira requer uma solução <combobox>",
    "opcoes": [
      "De Federação",
      "Híbrida",
      "Com Autenticação multifatorial (MFA)",
      "Com Autenticação pass-through"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ A solução de federação permite que os usuários usem suas credenciais da empresa para acessar recursos da empresa parceira com segurança. \n❌ Soluções híbridas ou de autenticação pass-through não são as mais apropriadas para este tipo de integração. \n❌ A autenticação multifatorial (MFA) é uma camada adicional de segurança, mas não substitui a necessidade de uma solução de federação para esse tipo de acesso.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/ad-fs/ad-fs-overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft 365 você pode usar para restringir usuários de enviar mensagens de e-mail que contenham listas de clientes e seus números de cartão de crédito?",
    "opcoes": [
      "políticas de retenção",
      "políticas de prevenção contra perda de dados (DLP)",
      "políticas de acesso condicional",
      "barreiras de informações"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "As políticas de prevenção contra perda de dados (DLP) permitem que você configure regras que impedem o envio de informações confidenciais, como números de cartões de crédito, em e-mails.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/data-loss-prevention-policies?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Qual portal da Microsoft fornece informações sobre como a Microsoft gerencia privacidade, conformidade e segurança?",
    "opcoes": [
      "Microsoft Service Trust Portal",
      "Compliance Manager",
      "Microsoft 365 compliance center",
      "Microsoft Support"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Service Trust Portal fornece informações detalhadas sobre como a Microsoft gerencia privacidade, conformidade e segurança em seus serviços.<br>❌ O Compliance Manager ajuda a avaliar e melhorar o compliance, mas não foca em gestão de segurança e privacidade de forma ampla.<br>❌ O Microsoft 365 compliance center foca na conformidade organizacional, mas não fornece informações gerais sobre segurança e privacidade.<br>❌ O Microsoft Support oferece suporte técnico, mas não é o portal de gestão de conformidade.",
    "link": "https://servicetrust.microsoft.com/"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe os tipos de sinal de Acesso Condicional arrastando até as definições apropriadas:",
    "itens": [
      {
        "label": "Dispositivo"
      },
      {
        "label": "Localização"
      },
      {
        "label": "Risco de entrada"
      },
      {
        "label": "Risco de usuário"
      }
    ],
    "grupos": [
      "A probabilidade de que uma identidade ou conta esteja comprometida",
      "A probabilidade de que uma solicitação de autenticação não seja autorizada pelo proprietário da identidade"
    ],
    "respostas": {
      "A probabilidade de que uma identidade ou conta esteja comprometida": [
        "Risco de usuário"
      ],
      "A probabilidade de que uma solicitação de autenticação não seja autorizada pelo proprietário da identidade": [
        "Risco de entrada"
      ]
    },
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-6",
    "explicacao": "✔️ O risco de usuário avalia a probabilidade de que uma identidade ou conta esteja comprometida. ✔️ O risco de entrada avalia a probabilidade de que uma solicitação de autenticação não seja autorizada pelo proprietário da identidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "unica",
    "texto": "O que os clientes são responsáveis ao avaliar a segurança em um modelo de serviços de software como serviço (SaaS)?",
    "opcoes": [
      "Sistemas operacionais",
      "Controles de rede",
      "Aplicações",
      "Contas e identidades"
    ],
    "resposta": 3,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-6",
    "explicacao": "✔️ No modelo SaaS, os clientes são responsáveis pela segurança das contas e identidades, garantindo o gerenciamento adequado de usuários e autenticação. <br> ❌ Sistemas operacionais e controles de rede são responsabilidade do provedor de SaaS, enquanto as aplicações são geralmente gerenciadas pelo fornecedor de SaaS. <br> ❌ Aplicações e sistemas operacionais são responsabilidades do fornecedor do serviço, não do cliente.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual serviço você deve usar para visualizar sua pontuação segura do Azure?",
    "opcoes": [
      "Advisor",
      "Azure Policy",
      "Microsoft Defender",
      "Monitor"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-6",
    "explicacao": "✔️ O Microsoft Defender para Nuvem fornece a pontuação segura do Azure, que mede a postura de segurança dos seus recursos e recomenda melhorias. ❌ Advisor oferece apenas recomendações de boas práticas, mas não apresenta pontuação de segurança. ❌ Azure Policy é usado para aplicar políticas e garantir conformidade, mas não exibe a pontuação segura. ❌ Monitor é uma ferramenta para observabilidade (logs, métricas e alertas), sem função direta de exibição da pontuação de segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/secure-score-access-and-track"
  }
];