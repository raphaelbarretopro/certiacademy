// ==========================================
// Arquivo: questoes_sc2.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 2)
// ==========================================

export const questoes = [
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O Azure DDoS Protection Standard protege contra ataques man-in-the-middle (MITM).",
      "O Azure DDoS Protection Standard é habilitado por padrão em uma assinatura do Azure.",
      "O Azure DDoS Protection Standard protege contra ataques de protocolo."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "❌ O Azure DDoS Protection Standard não protege contra ataques man-in-the-middle (MITM). Ele foca na proteção contra ataques de DDoS, não MITM. ❌ O Azure DDoS Protection Standard não é habilitado por padrão. O serviço deve ser ativado manualmente em uma assinatura do Azure. ✔️ O Azure DDoS Protection Standard é eficaz contra ataques de protocolo, como TCP SYN flood e UDP reflection.",
    "link": "https://learn.microsoft.com/pt-br/azure/ddos-protection/ddos-protection-overview"
  },
  {
    "tipo": "unica",
    "texto": "O que você deve usar para associar a mesma identidade a mais de uma máquina virtual do Azure?",
    "opcoes": [
      "Uma conta de usuário do Microsoft Entra ID",
      "Uma identidade gerenciada atribuída pelo usuário",
      "Uma identidade gerenciada atribuída pelo sistema",
      "Um grupo de segurança do Microsoft Entra ID"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ Uma identidade gerenciada atribuída pelo usuário pode ser associada a várias máquinas virtuais do Azure. ❌ Uma conta de usuário do Microsoft Entra ID não é adequada para esse tipo de associação em várias VMs. ❌ A identidade gerenciada atribuída pelo sistema é associada a uma única máquina virtual. ❌ Um grupo de segurança do Microsoft Entra ID não é utilizado para associar identidades a VMs.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual é um caso de uso para implementar políticas de barreira de informação no Microsoft 365?",
    "opcoes": [
      "Para restringir o acesso não autenticado ao Microsoft 365",
      "Para restringir os chats do Microsoft Teams entre determinados grupos dentro de uma organização",
      "Para restringir o e-mail do Microsoft Exchange Online entre determinados grupos dentro de uma organização",
      "Para restringir o compartilhamento de dados a destinatários de e-mail externos"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "O caso de uso para políticas de barreira de informação no Microsoft 365 é para restringir o e-mail do Microsoft Exchange Online entre determinados grupos dentro de uma organização, visando controlar a troca de informações sensíveis.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/information-barriers-policies?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "No portal de conformidade do Microsoft Purview, você pode usar para remover recursos do painel de navegação <combobox>",
    "opcoes": [
      "Gerenciador de Conformidade",
      "Personalizar navegação",
      "Políticas",
      "Configurações"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Personalizar navegação permite remover recursos do painel de navegação no portal de conformidade do Microsoft Purview, proporcionando uma interface personalizada para o usuário. ❌ Gerenciador de Conformidade é utilizado para gerenciar a conformidade de sua organização com políticas e controles. ❌ Políticas refere-se à criação e implementação de políticas de conformidade no portal. ❌ Configurações permite a configuração de opções gerais do portal, mas não remove recursos do painel de navegação.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/microsoft-365-compliance-center?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a instrução for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Microsoft Secure Score no centro de segurança do Microsoft 365 pode fornecer recomendações para o Microsoft Cloud App Security.",
      "No portal do Microsoft 365 Defender, você pode ver como sua pontuação do Microsoft Secure se compara à pontuação de organizações como a sua.",
      "Microsoft Secure Score no centro de segurança do Microsoft 365 oferece pontos se você abordar a ação de melhoria usando um aplicativo ou software de terceiros."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "O Microsoft Secure Score é uma ferramenta que ajuda as organizações a avaliar sua postura de segurança e fornecer recomendações para melhorar sua segurança.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender/microsoft-secure-score"
  },
  {
    "tipo": "unica",
    "texto": "Qual pontuação mede o progresso de uma organização na conclusão de ações que ajudam a reduzir os riscos associados à proteção de dados e aos padrões regulatórios?",
    "opcoes": [
      "Pontuação segura da Microsoft",
      "Pontuação de Produtividade",
      "Pontuação segura na Central de Segurança do Azure",
      "Pontuação de conformidade"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "A Pontuação de conformidade (Compliance Score) mede o progresso de uma organização na execução de ações recomendadas que ajudam a reduzir riscos relacionados à proteção de dados e ao atendimento a padrões regulatórios. Essa pontuação é fornecida pelo Microsoft Purview Compliance Manager, que avalia controles, políticas e a eficácia da implementação das medidas de conformidade.Ela não deve ser confundida com a Pontuação segura (Secure Score), que está focada em segurança técnica.🔐 Compliance Score = foco em proteção de dados + normas legais🛡️ Secure Score = foco em segurança técnica e postura de defesa",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/compliance/compliance-manager?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das seguintes declarações, selecione Sim, se a instrução for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Você pode criar funções personalizadas no Microsoft Entra ID.",
      "Administrador global é uma função no Microsoft Entra ID.",
      "Um usuário do Microsoft Entra ID pode receber apenas uma função."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ Afirmativa 1: Sim — O Microsoft Entra ID (antigo Azure AD) permite a criação de funções personalizadas com permissões específicas. ✔️ Afirmativa 2: Sim — A função de Administrador Global fornece acesso a todos os recursos administrativos do Microsoft Entra ID. ❌ Afirmativa 3: Não — Um único usuário pode ser atribuído a várias funções simultaneamente no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/permissions-reference"
  },
  {
    "tipo": "unica",
    "texto": "Qual é uma função dos controles de sessão de Acesso Condicional?",
    "opcoes": [
      "Impor a conformidade do dispositivo",
      "Impor a conformidade do aplicativo cliente",
      "Habilitar experiências limitadas, como bloquear o download de informações sensíveis",
      "Solicitar autenticação multifatorial (MFA)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ Os controles de sessão do Acesso Condicional permitem habilitar experiências limitadas, como bloquear o download de informações sensíveis. ❌ Impor conformidade de dispositivos, aplicativos cliente e autenticação multifatorial são funções relacionadas a outras configurações do Acesso Condicional, mas não aos controles de sessão.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/concept-conditional-access-session"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "A autorização é usada para identificar o nível de acesso a um recurso.",
      "A autenticação é a prova de que os usuários são quem dizem ser.",
      "A autenticação identifica se você pode ler e gravar em um arquivo."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-2",
    "explicacao": "✔️ A autorização determina os níveis de acesso de um usuário a recursos. ✔️ A autenticação serve para garantir que os usuários são realmente quem dizem ser. ❌ A autenticação não define permissões de leitura ou gravação, isso é responsabilidade da autorização.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/active-directory-whatis"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O Microsoft Entra ID Identity Protection gera detecções de risco assim que um usuário é autenticado.",
      "O Microsoft Entra ID Identity Protection atribui um nível de risco de Baixo, Médio ou Alto a cada evento de risco.",
      "O risco de usuário no Microsoft Entra ID Identity Protection representa a probabilidade de que uma identidade ou conta específica esteja comprometida."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Entra ID Identity Protection gera detecções de risco após a autenticação do usuário. <br> ✔️ O Microsoft Entra ID Identity Protection atribui um nível de risco para cada evento de risco, como Baixo, Médio ou Alto. <br> ✔️ O risco de usuário no Microsoft Entra ID Identity Protection representa a probabilidade de que uma identidade ou conta esteja comprometida.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/identity-protection/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "O Microsoft Purview fornece classificação de dados sensíveis.",
      "O Microsoft Sentinel é uma solução de gerenciamento de ciclo de vida de dados.",
      "O Microsoft Purview só pode descobrir dados armazenados no Azure."
    ],
    "respostas": [
      true,
      false,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Purview fornece classificação de dados sensíveis, permitindo que as organizações identifiquem, classifiquem e protejam dados sensíveis em sua infraestrutura, independentemente do local onde estejam armazenados. Essa funcionalidade é parte do Microsoft Purview Information Protection. ❌ O Microsoft Sentinel não é uma solução de gerenciamento de ciclo de vida de dados. Ele é uma solução de gerenciamento de eventos e informações de segurança (SIEM) usada para coletar, analisar e responder a ameaças de segurança em tempo real. ❌ O Microsoft Purview pode descobrir dados além do Azure, incluindo dados armazenados em sistemas locais e em outros serviços de nuvem, proporcionando uma visão mais abrangente da conformidade e governança de dados da organização. ",
    "link": "https://learn.microsoft.com/pt-br/purview/concept-best-practices-classification"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode usar barreiras de informação com o Microsoft Exchange.",
      "Você pode usar barreiras de informação com o Microsoft SharePoint.",
      "Você pode usar barreiras de informação com o Microsoft Teams."
    ],
    "respostas": [
      true,
      false,
      false
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Exchange suporta barreiras de informação para proteger dados sensíveis e separar diferentes grupos de usuários. ❌ O Microsoft SharePoint não é suportado diretamente para barreiras de informação, pois ele está mais focado em permissões de acesso a dados. ❌ O Microsoft Teams também não possui suporte nativo para barreiras de informação, embora você possa controlar o acesso de maneira diferente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/information-barriers"
  },
  {
    "tipo": "unica",
    "texto": "O que o Microsoft Defender para Cloud oferece como principal funcionalidade?",
    "opcoes": [
      "Proteção de identidade e acesso",
      "Proteção de dados em trânsito",
      "Gestão de postura de segurança em nuvem",
      "Proteção contra ameaças internas"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Defender para Cloud oferece gestão de postura de segurança em nuvem, ajudando a identificar riscos e vulnerabilidades. \n❌ As outras opções estão relacionadas a diferentes áreas de segurança e não especificamente à postura de segurança em nuvem.",
    "link": "https://learn.microsoft.com/pt-br/azure/security-center/"
  },
  {
    "tipo": "unica",
    "texto": "Qual portal contém o catálogo de soluções?",
    "opcoes": [
      "Portal de conformidade do Microsoft Purview",
      "Portal do Microsoft 365 Defender",
      "Centro de administração do Microsoft 365",
      "Centro de administração de aplicativos do Microsoft 365"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O portal de conformidade do Microsoft Purview contém o catálogo de soluções, que oferece uma coleção de soluções para proteger dados, gerenciar riscos e conformidade. ❌ O portal do Microsoft 365 Defender está focado em soluções de segurança e proteção contra ameaças, não no catálogo de soluções. ❌ O centro de administração do Microsoft 365 é voltado para a gestão de usuários e serviços no ambiente do Microsoft 365. ❌ O centro de administração de aplicativos do Microsoft 365 é voltado para a configuração e gerenciamento de aplicativos no Microsoft 365.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/microsoft-365-compliance-center?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Você precisa se conectar a uma máquina virtual do Azure usando o Azure Bastion. O que você deve usar?",
    "opcoes": [
      "Remotação PowerShell",
      "O Portal do Azure",
      "O cliente Remote Desktop Connection",
      "Um cliente SSH"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "Para se conectar a uma máquina virtual do Azure usando o Azure Bastion, você deve usar o portal do Azure, pois ele fornece uma maneira segura e simplificada de acessar a máquina virtual diretamente do navegador, sem a necessidade de configurar um cliente de área de trabalho remota.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-overview"
  },
  {
    "tipo": "unica",
    "texto": "O que pode ser criado no Active Directory Domain Services (AD DS)?",
    "opcoes": [
      "Aplicações de linha de negócios (LOB) que exigem autenticação moderna",
      "Contas de computador",
      "Aplicações de software como serviço (SaaS) que exigem autenticação moderna",
      "Dispositivos móveis"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ No Active Directory Domain Services (AD DS), podem ser criadas contas de computador para autenticação e gerenciamento de dispositivos dentro de uma rede. ❌ As aplicações de linha de negócios e SaaS geralmente requerem outros serviços de identidade, como o Microsoft Entra ID. ❌ O AD DS não é focado em gerenciamento de dispositivos móveis.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/active-directory-domain-services"
  },
  {
    "tipo": "multipla",
    "texto": "Quais dois tipos de dispositivos podem ser gerenciados usando a prevenção de perda de dados no endpoint (Endpoint DLP)? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Windows 11",
      "Linux",
      "iOS",
      "macOS",
      "Android"
    ],
    "respostas": [
      0,
      3
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Windows 11 e o macOS são compatíveis com a prevenção de perda de dados no Endpoint DLP. O Endpoint DLP é projetado para proteger dados confidenciais em dispositivos Windows e macOS, impedindo sua perda ou exposição acidental. \n❌ Linux e iOS não são suportados para proteção de dados com Endpoint DLP devido a limitações na integração com as plataformas móveis e o sistema operacional baseado em código aberto. \n❌ O Android não oferece o mesmo nível de proteção via Endpoint DLP no contexto da plataforma de segurança da Microsoft.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/endpoint-dlp-learn-about?view=o365-worldwide"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são os três métodos de autenticação compatíveis com o Windows Hello for Business?  NOTA: Cada seleção correta apresenta uma solução completa.",
    "opcoes": [
      "impressão digital",
      "reconhecimento facial",
      "PIN",
      "verificação de e-mail",
      "pergunta de segurança"
    ],
    "respostas": [
      0,
      1,
      2
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ O Windows Hello for Business é compatível com métodos biométricos e pessoais como impressão digital, reconhecimento facial e PIN. ❌ Verificação por e-mail e perguntas de segurança não são considerados métodos compatíveis com o Windows Hello.",
    "link": "https://learn.microsoft.com/pt-br/windows/security/identity-protection/hello-for-business/hello-how-it-works-authentication"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Entra ID fornece controle de acesso baseado em funções (RBAC) para gerenciar permissões de usuários.",
      "O Microsoft Entra ID permite a implementação de políticas de acesso baseadas em riscos.",
      "O Microsoft Entra ID não suporta autenticação multifatorial (MFA)."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Entra ID oferece RBAC, que permite controlar e gerenciar permissões de acesso de usuários e recursos dentro do ambiente Azure. \n✔️ O Microsoft Entra ID também permite criar políticas de acesso baseadas em riscos, como a localização e o comportamento do usuário. \n❌ O Microsoft Entra ID suporta autenticação multifatorial (MFA) como uma medida de segurança adicional para proteger os acessos.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe os pilares do Zero Trust aos requisitos apropriados, arrastando até sua descrição abaixo:",
    "itens": [
      {
        "label": "Dados"
      },
      {
        "label": "Identidades"
      },
      {
        "label": "Redes"
      }
    ],
    "grupos": [
      "Deve ser segmentado",
      "Deve ser verificado usando autenticação forte",
      "Deve ser classificado, rotulado e criptografado com base em seus atributos"
    ],
    "respostas": {
      "Deve ser segmentado": [
        "Redes"
      ],
      "Deve ser verificado usando autenticação forte": [
        "Identidades"
      ],
      "Deve ser classificado, rotulado e criptografado com base em seus atributos": [
        "Dados"
      ]
    },
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-2",
    "explicacao": "✔️ Redes precisam ser segmentadas para evitar movimentos laterais e limitar o acesso. ✔️ As identidades devem ser verificadas com autenticação forte para garantir que apenas usuários autenticados tenham acesso. ✔️ Os dados precisam ser classificados, rotulados e criptografados com base em seus atributos para garantir sua segurança.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust"
  },
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa corretamente a frase. Um recurso do Azure pode usar uma identidade atribuída automaticamente para acessar os serviços do Azure <combobox>",
    "opcoes": [
      "Dispositivo Microsoft Entra ID conectado",
      "Identidade gerenciada",
      "Principal de serviço",
      "Identidade do usuário"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "Uma identidade gerenciada atribuída pelo sistema é criada automaticamente junto com o recurso do Azure e é excluída com ele. O próprio Azure cuida das credenciais, então o recurso se autentica em qualquer serviço que aceite o Microsoft Entra ID sem guardar segredos no código. O principal de serviço também é uma identidade de aplicativo, mas precisa ser criado e ter suas credenciais gerenciadas por você — não é atribuído automaticamente. Um dispositivo conectado ao Microsoft Entra ID é um computador ingressado no diretório, e não uma identidade que um recurso do Azure usa para acessar serviços.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Usuários podem aplicar rótulos de sensibilidade manualmente.",
      "Vários rótulos de sensibilidade podem ser aplicados ao mesmo arquivo.",
      "Um rótulo de sensibilidade pode aplicar uma marca d'água a um documento do Microsoft Word."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ Os usuários podem aplicar rótulos de sensibilidade manualmente.<br>❌ Vários rótulos de sensibilidade não podem ser aplicados ao mesmo arquivo.<br>✔️ Um rótulo de sensibilidade pode aplicar uma marca d'água a um documento do Microsoft Word.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/sensitivity-labels"
  },
  {
    "tipo": "dragdrop",
    "texto": "Você está avaliando a pontuação de conformidade no Gerenciador de Conformidade. Correlacione as subcategorias de ação de pontuação de conformidade com as ações apropriadas, arrastando e soltando no serviço correto:",
    "itens": [
      {
        "label": "Corretiva"
      },
      {
        "label": "Detecção"
      },
      {
        "label": "Preventiva"
      }
    ],
    "grupos": [
      "Criptografe dados em repouso.",
      "Realize uma auditoria de acesso ao sistema.",
      "Faça alterações de configuração em resposta a um incidente de segurança."
    ],
    "respostas": {
      "Criptografe dados em repouso.": [
        "Preventiva"
      ],
      "Realize uma auditoria de acesso ao sistema.": [
        "Detecção"
      ],
      "Faça alterações de configuração em resposta a um incidente de segurança.": [
        "Corretiva"
      ]
    },
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ Preventiva — Criptografar dados em repouso é uma ação preventiva contra ataques e violações. ✔️ Detecção — Auditoria de acesso permite identificar comportamentos suspeitos. ✔️ Corretiva — Alterações em resposta a incidentes reduzem ou revertem os danos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/compliance-score-calculation"
  },
  {
    "tipo": "unica",
    "texto": "Qual declaração representa um princípio de privacidade da Microsoft?",
    "opcoes": [
      "A Microsoft gerencia as configurações de privacidade para seus clientes.",
      "A Microsoft respeita as leis de privacidade locais que são aplicáveis aos seus clientes.",
      "A Microsoft usa dados de e-mail e bate-papo hospedados de clientes para publicidade direcionada.",
      "A Microsoft não coleta nenhum dado de cliente."
    ],
    "resposta": 1,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-2",
    "explicacao": "✔️ A Microsoft respeita as leis locais de privacidade aplicáveis aos seus clientes. Isso garante que a privacidade dos clientes seja tratada conforme as regulamentações locais.<br>❌ A Microsoft não gerencia diretamente as configurações de privacidade de seus clientes, mas respeita as leis aplicáveis.<br>❌ A Microsoft não utiliza dados de clientes para publicidade direcionada.<br>❌ A Microsoft coleta dados de clientes para garantir a segurança e fornecer serviços, conforme acordado nos termos e condições.",
    "link": "https://www.microsoft.com/pt-br/privacy/privacystatement"
  },
  {
    "tipo": "combobox",
    "texto": "você pode <combobox> as regras de segurança padrão de um grupo de segurança de rede (NSG).",
    "opcoes": [
      "Copiar (copy)",
      "Deletar (delete)",
      "Substituir (override)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ Você pode substituir (override) as regras de segurança padrão de um grupo de segurança de rede, mas não pode copiá-las ou deletá-las diretamente. ❌ Não é possível copiar nem deletar as regras padrão.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/network-security-groups-overview"
  },
  {
    "tipo": "combobox",
    "texto": "É utilizado quando os aplicativos da web do Azure precisam usar a mesma identidade <combobox>",
    "opcoes": [
      "Um certificado",
      "Um principal de serviço",
      "Uma identidade gerenciada atribuída ao sistema",
      "Uma identidade gerenciada atribuída pelo usuário"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ Uma identidade gerenciada atribuída pelo usuário é usada quando os aplicativos da web do Azure precisam compartilhar a mesma identidade. ❌ Um certificado é uma forma de autenticação, mas não garante a mesma identidade para aplicativos. ❌ Um principal de serviço também é utilizado para autenticação, mas não é especificamente destinado a garantir a mesma identidade entre aplicativos. ❌ Uma identidade gerenciada atribuída ao sistema é vinculada ao ciclo de vida de um recurso específico, não sendo reutilizável entre aplicativos.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Defender for Cloud integra com o Microsoft Entra ID para gerenciamento de identidades e acessos.",
      "O Microsoft Defender for Cloud oferece visibilidade e controle sobre a segurança apenas em recursos na nuvem.",
      "O Microsoft Defender for Cloud fornece ferramentas para proteger tanto a infraestrutura local quanto a em nuvem."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Defender for Cloud pode ser integrado com o AMicrosoft Entra ID para oferecer controle de acesso e identidade, além de gerenciar as permissões. \n❌ O Microsoft Defender for Cloud oferece visibilidade tanto para recursos locais quanto na nuvem, proporcionando uma proteção abrangente. \n✔️ O Microsoft Defender for Cloud oferece visibilidade e controle sobre a segurança em recursos locais e em nuvem.",
    "link": "https://learn.microsoft.com/pt-br/azure/security-center/"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> você pode usar no centro de segurança do Microsoft 365 para identificar os dispositivos afetados por um alerta.",
    "opcoes": [
      "Classificações",
      "Incidentes",
      "Políticas",
      "Pontuação segura"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ A resposta correta é 'incidentes', pois no centro de segurança do Microsoft 365 você pode usar os incidentes para acompanhar alertas e identificar rapidamente quais dispositivos foram impactados por ameaças.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender/incidents-overview?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Quando você habilita a Autenticação Multifatorial (MFA) no Microsoft Entra ID, quantos fatores são necessários para autenticação?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ A autenticação multifatorial (MFA) exige dois fatores de autenticação para garantir maior segurança. ❌ Um único fator não é suficiente, pois a MFA visa adicionar uma camada extra de segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/concept-mfa-howitworks"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando usar o serviço Microsoft Defender para Ponto de Extremidade. Você pode usar o Microsoft Defender for Endpoint para proteger computadores com Windows 10?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "Sim, os dispositivos com Windows 10 são compatíveis com o Microsoft Defender para Ponto de Extremidade e podem ser protegidos por esse serviço.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/microsoft-defender-endpoint?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não. NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O Microsoft Intune pode ser usado para gerenciar dispositivos Android.",
      "O Microsoft Intune pode ser usado para provisionar assinaturas do Azure.",
      "O Microsoft Intune pode ser usado para gerenciar dispositivos de propriedade da organização e dispositivos pessoais."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Intune é uma solução de gerenciamento de dispositivos móveis e aplicativos. Ele permite gerenciar dispositivos Android e iOS, incluindo dispositivos pessoais e corporativos. ❌ Intune não é usado para provisionar assinaturas do Azure, essa função pertence ao gerenciamento de licenças e subscrições da plataforma Azure.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/fundamentals/what-is-intune"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode usar para proteger contra links maliciosos enviados em mensagens de e-mail, mensagens de chat e canais?",
    "opcoes": [
      "Microsoft Defender para Aplicativos em Nuvem",
      "Microsoft Defender para Office 365",
      "Microsoft Defender para Endpoint",
      "Microsoft Defender para Identidade"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Defender para Office 365 protege contra links maliciosos em e-mails, mensagens de chat e canais, oferecendo proteção contra phishing e outros ataques. ❌ O Microsoft Defender para Aplicativos em Nuvem foca na proteção de aplicativos em nuvem, não especificamente contra links maliciosos em e-mails. ❌ O Microsoft Defender para Endpoint protege dispositivos contra ameaças, mas não é focado na proteção de links em mensagens. ❌ O Microsoft Defender para Identidade foca na proteção de identidades, não em links maliciosos.",
    "link": "https://learn.microsoft.com/pt-br/office365/servicedescriptions/office-365-advanced-threat-protection-service-description"
  },
  {
    "tipo": "combobox",
    "texto": "Informações no Microsoft cloud security benchmark (MCSB) de como criar uma rede virtual, faz parte <combobox>",
    "opcoes": [
      "Do Mapeamento para recomendações de frameworks da indústria",
      "Das Orientações do Azure",
      "Do Princípio de Segurança"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ A Orientação do Azure fornece melhores práticas e recomendações de implementação para proteger ambientes do Azure, incluindo a criação de redes virtuais e configuração de recursos de segurança relacionados. \n❌ O Mapeamento para recomendações de frameworks da indústria foca em alinhar-se com frameworks de segurança externos, mas não oferece orientações específicas para a implementação no Azure. \n❌ O Princípio de Segurança refere-se a conceitos e princípios de segurança de alto nível, que não oferecem etapas específicas e acionáveis para criação de rede.",
    "link": "https://learn.microsoft.com/pt-br/security/benchmark/"
  },
  {
    "tipo": "combobox",
    "texto": "As políticas de Acesso Condicional são aplicadas a autenticação de primeiro fator <combobox>",
    "opcoes": [
      "Depois",
      "Antes",
      "Durante",
      "Em vez de"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "✔️ As políticas de Acesso Condicional são aplicadas após a autenticação de primeiro fator para garantir que o acesso esteja conforme as condições definidas. ❌ Antes ou durante a autenticação, não se aplica corretamente, pois a autenticação precisa ser validada antes de aplicar as políticas. ❌ 'Em vez de' também está incorreto, pois as políticas não substituem a autenticação de primeiro fator, mas sim agem após essa etapa.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "combobox",
    "texto": "O Microsoft Sentinel usa para correlacionar alertas em incidentes <combobox>",
    "opcoes": [
      "Caça (hunting)",
      "Blocos de notas (notebooks)",
      "Análise (analytics)",
      "Livros de trabalho (workbooks)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Sentinel usa 'análise' para correlacionar alertas em incidentes, pois ele utiliza regras de análise e modelos para agrupar alertas relacionados a possíveis incidentes. \n❌ 'Caça' é usado para investigar manualmente dados e procurar por possíveis ameaças, mas não é a ferramenta para correlacionar alertas. \n❌ 'Blocos de notas' são usados para realizar análises e experimentos mais aprofundados com dados, mas não têm como objetivo a correlação de alertas. \n❌ 'Livros de trabalho' são usados para visualização de dados e criação de relatórios, mas não para correlação de alertas.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/"
  },
  {
    "tipo": "unica",
    "texto": "Qual serviço inclui o recurso de treinamento de simulação de ataque?",
    "opcoes": [
      "Microsoft Defender para Cloud Apps",
      "Microsoft Defender para Identidade",
      "Microsoft Defender para SQL",
      "Microsoft Defender para Office 365"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-2",
    "explicacao": "O Microsoft Defender para Office 365 inclui a funcionalidade de treinamento de simulação de ataque, permitindo que as organizações treinem usuários para reconhecer e responder a ataques de phishing e outras ameaças.",
    "link": "https://learn.microsoft.com/pt-br/defender-office-365/attack-simulation-training-faq"
  },
  {
    "tipo": "combobox",
    "texto": "Quando os usuários fazem login, o recurso <combobox> verifica as credenciais deles para provar sua identidade.",
    "opcoes": [
      "Administração",
      "Auditoria",
      "Autenticação",
      "Autorização"
    ],
    "resposta": 2,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-2",
    "explicacao": "✔️ A autenticação é o processo que verifica as credenciais do usuário para garantir que ele seja quem diz ser. ❌ A administração está relacionada à gestão de recursos. ❌ A auditoria é usada para monitorar e registrar atividades, não para verificar credenciais. ❌ A autorização ocorre após a autenticação, decidindo os recursos aos quais o usuário terá acesso.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/active-directory-whatis"
  },
  {
    "tipo": "unica",
    "texto": "Qual é o número máximo de recursos que o Azure DDoS Protection Standard pode proteger sem custos adicionais?",
    "opcoes": [
      "50",
      "100",
      "500",
      "1000"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Azure DDoS Protection Standard pode proteger até 100 recursos sem custos adicionais. ❌ 50, 500 e 1000 são valores incorretos, pois o limite sem custos adicionais é 100.",
    "link": "https://learn.microsoft.com/pt-br/azure/ddos-protection/ddos-protection-overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual das opções a seguir ajuda a garantir a conformidade regulatória em um ambiente de trabalho?",
    "opcoes": [
      "Microsoft Purview",
      "Microsoft Defender for Endpoint",
      "Azure Key Vault",
      "Azure Security Center"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "✔️ O Microsoft Purview ajuda na governança de dados e conformidade regulatória. \n❌ As outras opções são focadas em segurança e proteção, não diretamente na conformidade regulatória.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando usar os serviços de Nuvem do Azure. Qual das seguintes opções pode ser usada para garantir que os dados possam ser lidos somente por usuários autorizados?",
    "opcoes": [
      "Criptografia",
      "Deduplicação",
      "Arquivamento",
      "Compressão"
    ],
    "resposta": 0,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-2",
    "explicacao": "Você pode garantir que os dados sejam criptografados. Assim, somente usuários autorizados teriam a chave de criptografia. A chave pode ser usada para descriptografar e ler os dados. Deduplicação elimina dados repetidos; arquivamento armazena dados que não são usados com frequência; compressão reduz o tamanho do armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/encryption-overview"
  },
  {
    "tipo": "unica",
    "texto": "Você tem que decidir sobre o serviço certo para usar com base no requisito. Qual das seguintes opções você usaria para o requisito abaixo? “Fornecer uma maneira segura de RDP/SSH em máquinas virtuais do Azure”",
    "opcoes": [
      "Azure Bastion",
      "Azure Firewall",
      "Network Security Groups",
      "Azure DDoS Protection"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-2",
    "explicacao": "O Azure Bastion permite conexões RDP e SSH seguras diretamente do portal do Azure sem expor as máquinas virtuais a redes públicas. Isso melhora a postura de segurança ao eliminar a necessidade de IPs públicos nas VMs.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-overview"
  },
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E3. Você planeja auditar a atividade do usuário usando o log de auditoria unificado e a auditoria básica. Por quanto tempo os registros de auditoria serão retidos?",
    "opcoes": [
      "15 dias",
      "30 dias",
      "90 dias",
      "180 dias"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-2",
    "explicacao": "A retenção padrão dos registros de auditoria para a Auditoria Básica no Microsoft 365 foi alterada de 90 dias para 180 dias a partir de 17 de outubro de 2023. Portanto, para uma assinatura Microsoft 365 E3, os registros de auditoria são retidos por 180 dias",
    "link": "https://learn.microsoft.com/pt-br/purview/audit-log-retention-policies"
  }
];