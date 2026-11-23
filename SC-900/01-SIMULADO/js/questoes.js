// ==========================================
// Arquivo: questoes_sc1.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 1)
// ==========================================

export const questoes = [
  {
    "tipo": "combobox",
    "texto": "Microsoft Entra Permissions Management é uma solução de <combobox>",
    "opcoes": [
      "Gestão de postura de segurança em nuvem (CSPM)",
      "Gestão de informações e eventos de segurança (SIEM)",
      "Gestão de infraestrutura de direitos em nuvem (CIEM)",
      "Detecção e resposta estendidas (XDR)"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsoft Entra Permissions Management é uma solução de Gestão de Infraestrutura de Direitos em Nuvem (CIEM), focada na governança e controle de permissões em ambientes de nuvem. ❌ O CSPM foca na postura de segurança em nuvem, não em gestão de permissões. ❌ O SIEM lida com coleta e análise de dados de segurança, enquanto o XDR foca em detectar e responder a ameaças avançadas.",
    "link": "https://learn.microsoft.com/pt-br/entra/permissions-management/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale um ponto.",
    "afirmacoes": [
      "A criptografia assimétrica usa um par de chaves pública e privada.",
      "A criptografia simétrica usa um par de chaves pública e privada.",
      "Você pode usar a descriptografia para recuperar o conteúdo original de um hash de conteúdo."
    ],
    "respostas": [
      true,
      false,
      false
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-1",
    "explicacao": "✔️ A criptografia assimétrica utiliza um par de chaves pública e privada para encriptar e descriptografar dados. ❌ A criptografia simétrica usa a mesma chave para criptografar e descriptografar os dados, não um par de chaves pública e privada. ❌ A descriptografia não pode ser usada para recuperar o conteúdo original de um hash de conteúdo, já que o hash é uma função unidirecional e irreversível.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/encryption-at-rest"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são duas razões para implantar várias redes virtuais em vez de usar apenas uma rede virtual? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Atender às políticas de governança",
      "Conectar vários tipos de recursos",
      "Separar os recursos para orçamentação",
      "Isolar os recursos"
    ],
    "respostas": [
      0,
      3
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Atender às políticas de governança e isolar os recursos são razões válidas para a implantação de várias redes virtuais. ❌ Conectar vários tipos de recursos e separar recursos para orçamentação não são razões diretamente associadas à decisão de usar várias redes virtuais.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-networks-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Entra ID oferece soluções para gerenciamento de acessos em ambientes híbridos.",
      "O Microsoft Entra ID oferece proteção contra ameaças internas e externas.",
      "O Microsoft Entra ID não suporta integração com serviços externos de identidade."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsoft Entra ID oferece soluções robustas para o gerenciamento de acessos tanto em nuvem quanto em ambientes híbridos. \n✔️ O Microsoft Entra ID proporciona a proteção de identidades contra ameaças internas e externas, incluindo ataques de phishing e comprometimento de contas. \n❌ O Microsoft Entra ID suporta integração com serviços externos de identidade, como o Google e outros provedores de identidade baseados em SAML ou OpenID.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/"
  },
  {
    "tipo": "combobox",
    "texto": "O Azure DDoS Protection Standard pode ser usado para proteger <combobox>",
    "opcoes": [
      "Aplicativos do Microsoft Entra ID",
      "Usuários do Microsoft Entra ID",
      "Grupo de recursos",
      "Redes virtuais"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "O Azure DDoS Protection Standard é utilizado para proteger redes virtuais contra ataques de negação de serviço distribuído (DDoS).",
    "link": "https://docs.microsoft.com/pt-br/azure/ddos-protection/ddos-protection-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a instrução for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "As políticas de acesso condicional sempre impõem o uso da autenticação multifator (MFA).",
      "As políticas de acesso condicional podem ser usadas para bloquear o acesso a um aplicativo com base na localização do usuário.",
      "As políticas de acesso condicional afetam apenas os usuários que têm dispositivos ingressados no Microsoft Entra ID."
    ],
    "respostas": [
      false,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "❌ Afirmativa 1: Nem todas as políticas de acesso condicional impõem o uso de MFA. Elas podem impor diversos controles, como bloqueios ou requisitos específicos, dependendo das condições definidas. ✔️ Afirmativa 2: É possível configurar políticas de acesso condicional com base em localizações, restringindo ou permitindo acessos conforme o local de acesso do usuário. ❌ Afirmativa 3: As políticas de acesso condicional aplicam-se a todos os usuários conforme as condições, independentemente do tipo de dispositivo.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso de conformidade do Microsoft 365 você pode usar para criptografar conteúdo automaticamente com base em condições específicas?",
    "opcoes": [
      "Pesquisa de conteúdo",
      "Rótulos de confidencialidade",
      "Políticas de retenção",
      "Descoberta Eletrônica (eDiscovery)"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Os rótulos de confidencialidade podem aplicar criptografia automaticamente a documentos e e-mails com base em condições específicas, como o tipo de dado sensível detectado. Eles ajudam a proteger informações confidenciais sem exigir ações manuais do usuário.",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/compliance/information-protection?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Habilitar a autenticação multifator (MFA) aumenta o Microsoft Secure Score.",
      "Um Microsoft Secure Score mais alto significa um nível de risco identificado mais baixo no locatário do Microsoft 365.",
      "O Microsoft Secure Score mede o progresso na conclusão de ações com base em controles que incluem regulamentos e padrões importantes para proteção e governança de dados."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Afirmativa 1: Sim — Habilitar MFA é uma das ações de melhoria recomendadas pelo Secure Score, aumentando a pontuação da organização. ✔️ Afirmativa 2: Sim — Quanto maior o Secure Score, menor o risco identificado no ambiente Microsoft 365. ✔️ Afirmativa 3: Sim — O Secure Score mede a implementação de controles baseados em padrões e regulamentações de segurança.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender/microsoft-secure-score"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode especificar nas etiquetas de sensibilidade do Microsoft 365?",
    "opcoes": [
      "Quanto tempo os arquivos devem ser preservados",
      "Quando arquivar uma mensagem de e-mail",
      "Qual marca d'água adicionar aos arquivos",
      "Onde armazenar os arquivos"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ As etiquetas de sensibilidade do Microsoft 365 permitem que você defina qual marca d'água deve ser adicionada aos arquivos, garantindo que informações sensíveis sejam protegidas e identificadas visualmente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/sensitivity-labels"
  },
  {
    "tipo": "combobox",
    "texto": "Torna os dados no arquivo legíveis e utilizáveis apenas para os visualizadores que possuem a chave apropriada <combobox>",
    "opcoes": [
      "Arquivar",
      "Comprimir",
      "Deduplicar",
      "Criptografar"
    ],
    "resposta": 3,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-1",
    "explicacao": "A resposta correta é 'Criptografar', pois criptografar um arquivo torna os dados no arquivo legíveis e utilizáveis somente por visualizadores que possuem a chave apropriada.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/encryption-overview"
  },
  {
    "tipo": "combobox",
    "texto": "A feature do Microsoft Defender for Cloud que bloqueia malware e outras aplicações indesejadas, reduzindo a superfície de ataque da rede em máquinas virtuais do Azure é <combobox>",
    "opcoes": [
      "Controle de acesso e aplicativo",
      "Cloud Security Posture Management (CSPM)",
      "Segurança de contêiner",
      "Avaliação de vulnerabilidades"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ O controle de acesso e aplicativo bloqueia malware e outras aplicações indesejadas enquanto reduz a superfície de ataque na rede. ❌ O Cloud Security Posture Management (CSPM) gerencia as políticas de segurança, mas não se concentra no bloqueio de malware. ❌ A segurança de contêiner se aplica à proteção de contêineres, mas não é a funcionalidade correta para bloqueio de malware em máquinas virtuais. ❌ A avaliação de vulnerabilidades ajuda a identificar falhas de segurança, mas não bloqueia malware ou aplicações indesejadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/"
  },
  {
    "tipo": "unica",
    "texto": "Qual é a finalidade da Proteção de Senha do Microsoft Entra ID?",
    "opcoes": [
      "Para controlar a frequência com que os usuários devem alterar suas senhas.",
      "Para identificar dispositivos nos quais os usuários podem fazer login sem usar a autenticação multifator (MFA).",
      "Para criptografar uma senha usando padrões de criptografia reconhecidos globalmente.",
      "Para impedir que os usuários usem palavras específicas em suas senhas."
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ A Proteção de Senha do Microsoft Entra ID detecta e bloqueia senhas fracas conhecidas e suas variantes. Além disso, permite bloquear termos adicionais específicos para sua organização. Essas listas são aplicadas automaticamente a todos os usuários de um locatário, aumentando a segurança das senhas.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/concept-password-ban-bad-on-premises"
  },
  {
    "tipo": "unica",
    "texto": "Os rótulos de confidencialidade no Microsoft 365 adicionam um cabeçalho e rodapé ao documento subjacente do Office 365 ao qual o rótulo é aplicado?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "Quando você aplica um rótulo de confidencialidade a um documento, ele também adicionará automaticamente um cabeçalho e rodapé ao conteúdo do Microsoft 365, como parte da proteção visual do documento.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/sensitivity-labels?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> fornece as melhores práticas de funcionários, parceiros e clientes da Microsoft, incluindo ferramentas e orientações para auxiliar na implantação do Azure.",
    "opcoes": [
      "Azure Blueprints",
      "Azure Policy",
      "Microsoft Cloud Adoption Framework para Azure",
      "Um bloqueio de recursos"
    ],
    "resposta": 2,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-1",
    "explicacao": "O Microsoft Cloud Adoption Framework para Azure fornece as melhores práticas de funcionários, parceiros e clientes da Microsoft, incluindo ferramentas e orientações para auxiliar na implantação do Azure.",
    "link": "https://docs.microsoft.com/pt-br/azure/cloud-adoption-framework/get-started/"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são três usos do Microsoft Cloud App Security? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Descobrir e controlar o uso de shadow IT",
      "Fornecer conexões seguras para máquinas virtuais do Azure",
      "Proteger informações sensíveis hospedadas em qualquer lugar na nuvem",
      "Fornecer autenticação pass-through para aplicativos on-premises",
      "Evitar vazamento de dados para aplicativos não conformes e limitar o acesso a dados regulados"
    ],
    "respostas": [
      0,
      2,
      4
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "O Microsoft Cloud App Security pode ser utilizado para controlar o uso de shadow IT, proteger informações sensíveis na nuvem e evitar vazamentos de dados para aplicativos não conformes.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/what-is-defender-for-cloud-apps"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> é um serviço de nuvem para armazenar segredos de aplicativos:",
    "opcoes": [
      "Azure Active Directory (Azure AD) Password Protection",
      "Azure Bastion",
      "Azure Information Protection (AIP)",
      "Azure Key Vault"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O Azure Key Vault é um serviço de nuvem para armazenar segredos de aplicativos, como chaves de criptografia, senhas e outros dados sensíveis.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Defender for Identity pode detectar atividades suspeitas e comprometimento de identidades.",
      "O Microsoft Defender for Identity é exclusivamente voltado para proteger dispositivos móveis.",
      "O Microsoft Defender for Identity pode ser integrado com o Microsoft Entra ID para monitoramento de identidades."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsoft Defender for Identity detecta e investiga ameaças relacionadas a identidades, como o comprometimento de contas e práticas de ataques. \n❌ O Microsoft Defender for Identity não é voltado especificamente para dispositivos móveis, mas sim para a proteção de identidades e acessos. \n✔️ O Defender for Identity pode ser integrado ao Microsoft Entra ID, fornecendo monitoramento e proteção contínuos contra ameaças de identidade.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/what-is"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Você pode restringir a comunicação entre usuários no Exchange Online usando Barreiras de Informação.",
      "Você pode restringir o acesso a um site do SharePoint Online usando Barreiras de Informação.",
      "Você pode impedir o compartilhamento de um arquivo com outro usuário no Microsoft Teams usando Barreiras de Informação."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "❌ As Barreiras de Informação no Exchange Online não impedem a comunicação entre todos os usuários, apenas entre usuários de diferentes segmentos ou níveis de segurança. ✔️ No SharePoint Online, é possível restringir o acesso ao conteúdo com Barreiras de Informação, aplicando controle de acesso entre diferentes grupos de usuários. ✔️ No Microsoft Teams, também é possível controlar o compartilhamento de arquivos entre usuários usando Barreiras de Informação, garantindo que informações confidenciais não sejam compartilhadas de maneira inadequada.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/information-barriers?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "O Gerenciador de Conformidade pode ser acessado diretamente a partir do <combobox>",
    "opcoes": [
      "Centro de administração do Microsoft 365",
      "Portal do Microsoft 365 Defender",
      "Centro de Conformidade do Microsoft 365",
      "Portal de suporte da Microsoft"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "O Centro de Conformidade do Microsoft 365 (atualmente chamado Microsoft Purview) é o portal correto para acessar o Gerenciador de Conformidade. A navegação pode ser feita diretamente pelo painel lateral após login com uma conta de administrador.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/compliance-manager-setup"
  },
  {
    "tipo": "unica",
    "texto": "O que o Microsoft Purview ajuda a proteger dentro de um ambiente corporativo?",
    "opcoes": [
      "Dispositivos móveis",
      "Dados sensíveis e informações",
      "Aplicações em nuvem",
      "Infraestruturas de rede"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsoft Purview é projetado para proteger dados sensíveis e informações críticas, com foco em conformidade e governança. \n❌ As outras opções não estão diretamente relacionadas ao foco do Purview, que é governança de dados e conformidade.",
    "link": "https://learn.microsoft.com/pt-br/purview/purview"
  },
  {
    "tipo": "unica",
    "texto": "No modelo de responsabilidade compartilhada para uma implantação do Azure, pelo que a Microsoft é a única responsável pelo gerenciamento?",
    "opcoes": [
      "O gerenciamento de dispositivos móveis",
      "As Permissões para os dados do usuário armazenados no Azure",
      "As criação e gerenciamento de contas de usuário",
      "O gerenciamento do hardware físico"
    ],
    "resposta": 3,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-1",
    "explicacao": "No modelo de responsabilidade compartilhada, a Microsoft é responsável pelo gerenciamento do hardware físico, como servidores, armazenamento e infraestrutura de rede. ❌ A criação e gerenciamento de contas de usuário, permissões e dados armazenados no Azure são responsabilidades do cliente. ❌ O gerenciamento de dispositivos móveis e permissões de dados também ficam a cargo do cliente, não da Microsoft.",
    "link": "https://docs.microsoft.com/pt-br/azure/security/fundamentals/shared-responsibility"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft Purview pode usar algoritmos de aprendizado de máquina para detectar e proteger automaticamente itens sensíveis?",
    "opcoes": [
      "eDiscovery",
      "Prevenção contra perda de dados (DLP)",
      "Riscos de informações",
      "Conformidade de comunicação"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ A Prevenção contra perda de dados (DLP) usa algoritmos de aprendizado de máquina para identificar e proteger automaticamente itens sensíveis. ❌ O eDiscovery é usado para busca e coleta de dados, não para proteção automática. ❌ Riscos de informações e conformidade de comunicação estão mais focados na gestão de dados e comunicação, respectivamente, sem o uso automático de algoritmos para proteção.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/data-loss-prevention-policies"
  },
  {
    "tipo": "combobox",
    "texto": " Você pode gerenciar o Microsoft Intune usando <combobox>",
    "opcoes": [
      "Centro de administração do Microsoft Entra ID.",
      "Centro de conformidade do Microsoft 365.",
      "Portal do Microsoft 365 Defender.",
      "Centro de administração do Microsoft Endpoint Manager."
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "O Microsoft Intune pode ser gerido a partir do Centro de administração do Microsoft Endpoint Manager, que é a plataforma adequada para a gestão de dispositivos e políticas de segurança no Intune.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/fundamentals/what-is-intune"
  },
  {
    "tipo": "unica",
    "texto": "O que você usa para fornecer integração em tempo real entre o Azure Sentinel e outra fonte de segurança?",
    "opcoes": [
      "Azure AD Connect",
      "Um espaço de trabalho Log Analytics",
      "Proteção de informações do Azure",
      "Um conector"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "Para integrar o Azure Sentinel com outras fontes de segurança, você utiliza conectores. Os conectores permitem que o Sentinel colete dados em tempo real de diversas origens, como: Microsoft 365 Defender Azure Active Directory Firewalls de terceiros Soluções SIEM/SOAR externas Com essa integração, é possível monitorar, correlacionar e responder a incidentes com maior eficácia. Conectores = integração contínua + ingestão de logs🚨 Detecção de ameaças + automação de resposta",
    "link": "https://docs.microsoft.com/pt-br/azure/sentinel/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das instruções a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.  NOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "As políticas de acesso condicional podem ser aplicadas a administradores globais.",
      "As políticas de acesso condicional são avaliadas antes que um usuário seja autenticado.",
      "As políticas de acesso condicional podem usar uma plataforma de dispositivo, como Android ou iOS, como um sinal."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ Afirmativa 1: Sim — As políticas de acesso condicional podem ser aplicadas a todos os usuários, incluindo administradores globais. ❌ Afirmativa 2: Não — As políticas de acesso condicional são aplicadas após a conclusão da autenticação do primeiro fator. ✔️ Afirmativa 3: Sim — É possível configurar políticas baseadas em sinais de plataforma, como Android ou iOS.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A conformidade de comunicação é configurada usando o centro de administração do Microsoft 365.",
      "O Microsoft SharePoint Online suporta conformidade de comunicação.",
      "A conformidade de comunicação pode corrigir problemas de conformidade."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "❌ A conformidade de comunicação não é configurada diretamente no centro de administração do Microsoft 365, mas através de políticas de conformidade de comunicação no Microsoft Purview. ❌ O Microsoft SharePoint Online não suporta diretamente a conformidade de comunicação. ✔️ A conformidade de comunicação pode corrigir problemas de conformidade, aplicando políticas para monitorar e auditar comunicações em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/communication-compliance"
  },
  {
    "tipo": "multipla",
    "texto": "Quais três métodos de autenticação os usuários do Microsoft Entra ID podem usar para redefinir sua senha? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "notificação do aplicativo móvel",
      "mensagem de texto para um telefone",
      "perguntas de segurança",
      "certificado",
      "senha de imagem"
    ],
    "respostas": [
      0,
      1,
      2
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O método de notificação do aplicativo móvel envia um alerta para o aplicativo no dispositivo do usuário. ✔️ A mensagem de texto para um telefone envia um código SMS para o número registrado. ✔️ As perguntas de segurança podem ser usadas para validar a identidade do usuário.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-authentication-methods"
  },
  {
    "tipo": "unica",
    "texto": "Uma empresa está planejando usar o Microsoft Entra ID. Qual das seguintes opções é usada para descrever o termo exato para o Microsoft Entra ID?",
    "opcoes": [
      "Servidor de Federação",
      "Provedor de Identidade",
      "Servidor proxy",
      "Firewall"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "O Microsoft Entra ID é o provedor de identidade da Microsoft. Ele é usado para autenticação e autorização de usuários, aplicativos e dispositivos em ambientes em nuvem. Nenhuma das outras opções representa adequadamente esse papel.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/whatis"
  },
  {
    "tipo": "multipla",
    "texto": "Quando os padrões de segurança são habilitados para um locatário do Microsoft Entra ID, quais são os dois requisitos impostos?",
    "opcoes": [
      "Todos os usuários devem se autenticar a partir de um dispositivo registrado.",
      "Os administradores devem sempre usar o Azure Multi-Factor Authentication (MFA).",
      "O registro MFA (Multi-Factor Authentication) do Azure é necessário para todos os usuários.",
      "Todos os usuários devem se autenticar usando a entrada sem senha.",
      "Todos os usuários devem se autenticar usando o Windows Hello."
    ],
    "respostas": [
      1,
      2
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "Os padrões de segurança do Azure impõem requisitos automáticos como o registro dos usuários no Azure Multi-Factor Authentication e a exigência de MFA para administradores. Não é necessário que todos os usuários se autentiquem sem senha, com Windows Hello ou por dispositivos registrados.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/fundamentals/concept-fundamentals-security-defaults"
  },
  {
    "tipo": "unica",
    "texto": "Qual portal da Microsoft fornece informações sobre como os serviços de nuvem da Microsoft estão em conformidade com o padrão regulatório, como a Organização Internacional de Padronização (ISO)?",
    "opcoes": [
      "o centro de administração do Microsoft Endpoint Manager",
      "Gerenciamento de custos + Cobrança do Azure",
      "Portal de Confiança do Serviço da Microsoft",
      "o centro de administração do Microsoft Entra ID"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ O Portal de Confiança de Serviços da Microsoft contém detalhes sobre a implementação de controles e processos que protegem os serviços em nuvem da Microsoft e os dados dos clientes. ❌ O centro de administração do Microsoft Endpoint Manager é voltado à gestão de dispositivos e políticas. ❌ Gerenciamento de custos + Cobrança do Azure lida com uso e faturamento, não conformidade. ❌ O centro de administração do Microsoft Entra ID é usado para gerenciar identidades, não oferece detalhes sobre conformidade com padrões regulatórios.",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/compliance/get-started-with-service-trust-portal?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Qual métrica do Microsoft Defender for Cloud exibe a saúde geral de segurança de uma assinatura do Azure?",
    "opcoes": [
      "Pontuação de segurança",
      "Saúde do recurso",
      "Controles concluídos",
      "Status das recomendações"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ A pontuação de segurança do Microsoft Defender for Cloud exibe a saúde geral de segurança de uma assinatura do Azure, com base nas práticas de segurança implementadas. ❌ A saúde do recurso é mais focada no estado de funcionamento de recursos individuais, mas não fornece a visão geral da segurança. ❌ Controles concluídos e status das recomendações são métricas úteis, mas não representam a saúde geral de segurança.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/microsoft-secure-score"
  },
  {
    "tipo": "unica",
    "texto": "Qual das seguintes opções fornece proteção avançada e inteligente do Azure e recursos e cargas de trabalho híbridos?",
    "opcoes": [
      "Azure Defender",
      "Azure Policies",
      "Azure Blueprints",
      "Azure Active Directory"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Azure Defender é uma solução de segurança que fornece proteção avançada para cargas de trabalho no Azure e ambientes híbridos. Ele faz parte da Central de Segurança do Azure e oferece alertas de segurança, pontuação de segurança e recomendações com base em inteligência de ameaças. ❌ Azure Policies é voltado para governança de recursos. ❌ Azure Blueprints é utilizado para implantar artefatos. ❌ Azure Active Directory é voltado para gerenciamento de identidade e não segurança de carga de trabalho.",
    "link": "https://learn.microsoft.com/pt-br/azure/security-center/azure-defender"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "O Microsofot Entra ID B2C permite que usuários externos façam login usando suas identidades sociais ou de conta corporativa preferidas.",
      "Os usuários externos do Microsofot Entra ID B2C são gerenciados no mesmo diretório que os usuários na organização do Microsofot Entra ID.",
      "A personalização de branding pode ser aplicada à autenticação do Microsofot Entra ID B2C."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsofot Entra ID AD B2C permite que os usuários se autentiquem usando suas identidades preferidas, como redes sociais ou contas corporativas. ❌ Os usuários externos do Azure AD B2C são gerenciados em um diretório separado e não no mesmo diretório da organização do Azure AD. ✔️ A personalização de branding pode ser aplicada à autenticação do Azure AD B2C para fornecer uma experiência de login personalizada.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory-b2c/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual é o principal objetivo do Microsoft Entra ID em um ambiente corporativo?",
    "opcoes": [
      "Gerenciar dispositivos móveis",
      "Gerenciar identidades e acessos",
      "Proteger dados armazenados na nuvem",
      "Configurar ambientes híbridos"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O Microsoft Entra ID gerencia identidades e acessos, oferecendo um sistema robusto de controle de identidade. \n❌ As outras opções estão relacionadas a diferentes aspectos da infraestrutura de TI e não ao gerenciamento de identidades e acessos.",
    "link": "https://learn.microsoft.com/pt-br/entra/architecture/secure-fundamentals"
  },
  {
    "tipo": "unica",
    "texto": "Sua empresa está planejando usar os serviços de Nuvem do Azure. Eles estão analisando os diferentes aspectos de segurança quando se trata de privacidade da Microsoft. A Transparência é uma das principais entidades de segurança da Microsoft?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-1",
    "explicacao": "A Transparência é um dos cinco pilares fundamentais de privacidade da Microsoft, ao lado de controle, segurança, fortes proteções legais e ausência de segmentação baseada em conteúdo. A Microsoft garante que os usuários tenham visibilidade sobre como os dados são coletados e utilizados.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/apply-responsible-ai-principles/"
  },
  {
    "tipo": "combobox",
    "texto": "Os aplicativos registrados no Microsoft Entra ID são associados automaticamente a uma <combobox>",
    "opcoes": [
      "Conta de visitante.",
      "Identidade gerenciada.",
      "Entidade de serviço.",
      "Conta de usuário."
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "Ao registrar um aplicativo no portal do Azure, é criada automaticamente uma entidade de serviço no diretório inicial ou locatário. Essa entidade permite que o aplicativo tenha uma identidade própria para autenticação e autorização.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/develop/howto-create-service-principal-portal"
  },
  {
    "tipo": "unica",
    "texto": "No contexto do Microsoft Defender, o que significa a sigla XDR?",
    "opcoes": [
      "Extensive Data Retention",
      "Extended Detection and Response",
      "Excessive Data Reporting",
      "External Data Request"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ XDR significa 'Extended Detection and Response', um sistema que proporciona detecção e resposta a ameaças de forma extensiva e integrada. \n❌ As outras opções não correspondem à sigla XDR e suas funcionalidades.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/microsoft-365-defender"
  },
  {
    "tipo": "unica",
    "texto": "Que tipo de identidade é criada quando você registra um aplicativo com o Microsoft Entra ID?",
    "opcoes": [
      "uma conta de usuário",
      "uma identidade gerenciada atribuída pelo usuário",
      "uma identidade gerenciada atribuída pelo sistema",
      "uma entidade de serviço"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "Quando você registra um aplicativo por meio do portal do Azure, um objeto de aplicativo e uma entidade de serviço são criados automaticamente em seu diretório inicial ou locatário.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/develop/howto-create-service-principal-portal"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode adicionar um bloqueio de recurso a uma assinatura do Azure.",
      "Você pode adicionar apenas um bloqueio de recurso a um recurso do Azure.",
      "Você pode excluir um grupo de recursos que contém recursos com bloqueios de recurso."
    ],
    "respostas": [
      true,
      false,
      false
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Você pode adicionar um bloqueio de recurso a uma assinatura do Azure. ❌ Você pode adicionar apenas um bloqueio de recurso a um recurso do Azure. ❌ Você não pode excluir um grupo de recursos que contém recursos com bloqueios de recurso.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/management/lock-resources"
  },
  {
    "tipo": "unica",
    "texto": "O que você deve usar no Portal do Microsoft 365 Defender para exibir tendências de segurança e rastrear o status de proteção de identidades?",
    "opcoes": [
      "Simulador de ataque",
      "Relatórios",
      "Proteção contra ameaças",
      "Incidentes"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-1",
    "explicacao": "No Portal do Microsoft 365 Defender, você pode usar a seção Relatórios para exibir tendências de segurança e monitorar o status de proteção de identidades.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/office-365-security/reports-and-insights-in-security-and-compliance?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Você planeja mover recursos para a nuvem.\nVocê está avaliando o uso de Infraestrutura como serviço (IaaS), Plataforma como serviço (PaaS) e Software como serviço (SaaS) modelos de nuvem.\nVocê planeja gerenciar apenas os dados, contas de usuário e dispositivos do usuário para um aplicativo baseado na nuvem.\nQual modelo de nuvem você usará?",
    "opcoes": [
      "SaaS",
      "PaaS",
      "IaaS"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-1",
    "explicacao": "✔️ O modelo SaaS (Software as a Service) permite que você gerencie apenas dados, contas de usuário e dispositivos, enquanto o provedor de nuvem cuida do resto. ❌ O PaaS (Plataforma como serviço) oferece mais controle sobre as configurações do sistema e desenvolvimento, o que não é necessário neste caso. ❌ O IaaS (Infraestrutura como serviço) oferece controle total sobre os recursos de infraestrutura, o que inclui máquinas virtuais e redes, além de ser mais complexo para o que é exigido na questão.",
    "link": "https://azure.microsoft.com/pt-br/resources/cloud-computing-dictionary/types-of-cloud-computing"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe as etapas do fluxo de trabalho de Gerenciamento de Riscos Internos do Microsoft Purview à tarefa apropriada:",
    "itens": [
      {
        "label": "Ação"
      },
      {
        "label": "Investigar"
      },
      {
        "label": "Triagem"
      }
    ],
    "grupos": [
      "Revisar e filtrar alertas",
      "Criar casos no painel de casos",
      "Enviar um lembrete de políticas corporativas para os usuários"
    ],
    "respostas": {
      "Revisar e filtrar alertas": [
        "Triagem"
      ],
      "Criar casos no painel de casos": [
        "Investigar"
      ],
      "Enviar um lembrete de políticas corporativas para os usuários": [
        "Ação"
      ]
    },
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-1",
    "explicacao": "✔️ Triagem é o processo de revisar e filtrar alertas. ✔️ Investigar é a etapa em que os casos são criados no painel de casos. ✔️ Ação refere-se ao envio de lembretes sobre as políticas corporativas aos usuários.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/insider-risk-management"
  }
];