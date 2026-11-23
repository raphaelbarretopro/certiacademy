// ==========================================
// Arquivo: questoes_sc3.js
// Descrição: Contém todas as questões do simulado SC-900 (Simulado 3)
// ==========================================

export const questoes = [
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Entra Permissions Management pode ser gerenciado usando o portal de conformidade do Microsoft Purview.",
      "O Microsoft Entra Permissions Management pode ser usado para gerenciar permissões no Amazon Web Services (AWS).",
      "O Microsoft Secure Score pode ser visualizado a partir do Permissions Management no centro de administração do Microsoft Entra."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Entra Permissions Management pode ser gerenciado usando o portal de conformidade do Microsoft Purview. ✔️ O Microsoft Entra Permissions Management também pode ser integrado com a AWS para gerenciar permissões. ❌ O Microsoft Secure Score não está disponível diretamente através do Permissions Management no centro de administração do Microsoft Entra.",
    "link": "https://learn.microsoft.com/pt-br/entra/permissions-management/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Cada regra do grupo de segurança de rede (NSG) deve ter um nome exclusivo.",
      "As regras padrão do grupo de segurança de rede (NSG) podem ser excluídas.",
      "As regras do grupo de segurança de rede (NSG) podem ser configuradas para verificar tipos de protocolos de rede TCP, UDP ou ICMP."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ Cada regra de um NSG deve ter um nome único.<br>❌ As regras padrão de NSG não podem ser excluídas, mas podem ser alteradas.<br>✔️ As regras do NSG podem ser configuradas para filtrar tráfego com base em protocolos de rede como TCP, UDP ou ICMP.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/security-overview"
  },
  {
    "tipo": "unica",
    "texto": "Você precisa criar uma política de prevenção contra perda de dados (DLP). O que você deve usar?",
    "opcoes": [
      "o Microsoft 365 Compliance center",
      "o Microsoft Endpoint Manager admin center",
      "o Microsoft 365 admin center",
      "o Microsoft 365 Defender portal"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft 365 Compliance center é a ferramenta ideal para criar e gerenciar políticas DLP.<br>❌ O Microsoft Endpoint Manager admin center é utilizado para gerenciar dispositivos, não para criar políticas DLP.<br>❌ O Microsoft 365 admin center é utilizado para gerenciar configurações gerais de usuários e serviços, mas não é especializado em políticas DLP.<br>❌ O Microsoft 365 Defender portal é focado em segurança, mas não para criação de políticas DLP.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/data-loss-prevention-policies?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "Habilitar uma identidade gerenciada atribuída ao sistema cria um principal de serviço que <combobox>",
    "opcoes": [
      "Pode ser compartilhado com múltiplos recursos do Azure.",
      "É gerenciado separadamente do recurso que o utiliza.",
      "Está atrelado ao ciclo de vida do recurso que o utiliza.",
      "Deve ser registrado manualmente no Microsoft Entra ID."
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ A identidade gerenciada atribuída ao sistema está atrelada ao ciclo de vida do recurso que a utiliza, ou seja, quando o recurso for excluído, a identidade será removida automaticamente. ❌ A identidade não pode ser compartilhada com múltiplos recursos nem registrada manualmente. ❌ A gestão da identidade não é separada do recurso que a utiliza, ela segue o ciclo de vida do próprio recurso.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/managed-identities-azure-resources/overview"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são os três métodos de autenticação que podem ser usados pela autenticação multifator do Azure (MFA)?  NOTA: Cada seleção correta vale um ponto.",
    "opcoes": [
      "mensagem de texto (SMS)",
      "Aplicativo Microsoft Authenticator",
      "verificação de e-mail",
      "telefonema",
      "pergunta de segurança"
    ],
    "respostas": [
      0,
      1,
      3
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ mensagem de texto (SMS): é um dos métodos permitidos pelo Azure MFA. ✔️ Aplicativo Microsoft Authenticator: é o principal método recomendado de autenticação. ✔️ telefonema: também é aceito como método de autenticação. ❌ verificação de e-mail e pergunta de segurança: não são métodos válidos para MFA no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/concept-authentication-methods"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox>, é uma ferramenta que coleta dados de vários sistemas, identifica correlações ou anomalias e gera alertas e incidentes.",
    "opcoes": [
      "Gerenciamento de Informações e Eventos de Segurança (SIEM)",
      "Resposta Automática Orquestrada de Segurança (SOAR)",
      "Troca Automatizada Confiável de Informações de Indicadores (TAXII)",
      "Redução da Superfície de Ataque (ASR)"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O sistema SIEM é uma ferramenta que coleta dados de vários sistemas, identifica correlações ou anomalias, e gera alertas e incidentes.<br>❌ O SOAR é utilizado para orquestrar e automatizar respostas a incidentes, mas não se foca na coleta de dados.<br>❌ O TAXII é um protocolo utilizado para troca de informações de indicadores de ameaças, não sendo uma solução para coleta e correlação de eventos.<br>❌ O ASR visa a redução da superfície de ataque, mas não realiza a coleta e correlação de eventos.",
    "link": "https://www.microsoft.com/pt-br/security/business/security-101/what-is-siem"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do centro de conformidade do Microsoft 365 você pode usar para identificar todos os documentos em um site do Microsoft SharePoint Online que contém uma palavra-chave específica?",
    "opcoes": [
      "Auditoria",
      "Gerente de Conformidade",
      "Pesquisa de Conteúdo",
      "Alertas"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A 'Pesquisa de Conteúdo' permite localizar rapidamente e-mails e documentos que contenham palavras-chave específicas em locais como SharePoint, OneDrive, Exchange e Skype for Business, sendo ideal para identificar conteúdos sensíveis ou relevantes em investigações.",
    "link": "https://docs.microsoft.com/en-us/microsoft-365/compliance/search-for-content?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Qual a principal função do Microsoft Defender para Office 365?",
    "opcoes": [
      "Proteger contra malware",
      "Proteger e-mails contra phishing e ransomware",
      "Gerenciar acessos de usuários no Office 365",
      "Garantir a conformidade do Office 365"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Defender para Office 365 protege contra ameaças como phishing e ransomware, focando em e-mails e aplicativos do Office. \n❌ As outras opções não abordam as ameaças cibernéticas que o Defender foca, como phishing e malware.",
    "link": "https://learn.microsoft.com/pt-br/office365/servicedescriptions/office-365-advanced-threat-protection-service-description"
  },
  {
    "tipo": "dragdrop",
    "texto": "Arraste e solte o nome do serviço para a descrição correta com base nos serviços do portal Azure:",
    "itens": [
      {
        "label": "Security Center"
      },
      {
        "label": "Connect Health"
      },
      {
        "label": "Application Insights"
      },
      {
        "label": "Advisor"
      }
    ],
    "grupos": [
      "Monitora a integridade dos serviços de identidade do Azure.",
      "Centraliza a postura de segurança e protege cargas de trabalho em nuvem.",
      "Fornece recomendações personalizadas para otimizar seu ambiente do Azure.",
      "Ajuda a detectar e diagnosticar problemas de desempenho de aplicativos."
    ],
    "respostas": {
      "Monitora a integridade dos serviços de identidade do Azure.": [
        "Connect Health"
      ],
      "Centraliza a postura de segurança e protege cargas de trabalho em nuvem.": [
        "Security Center"
      ],
      "Fornece recomendações personalizadas para otimizar seu ambiente do Azure.": [
        "Advisor"
      ],
      "Ajuda a detectar e diagnosticar problemas de desempenho de aplicativos.": [
        "Application Insights"
      ]
    },
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Security Center protege cargas de trabalho na nuvem. ✔️ O Connect Health monitora serviços de identidade. ✔️ O Application Insights ajuda a identificar gargalos em apps. ✔️ O Advisor sugere melhorias de desempenho e segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/security-center/security-center-introduction"
  },
  {
    "tipo": "unica",
    "texto": "O que é um exemplo de criptografia em repouso?",
    "opcoes": [
      "Criptografando comunicações usando uma VPN site-a-site",
      "Criptografando um disco de máquina virtual",
      "Acessando um site usando uma conexão HTTPS criptografada",
      "Enviando um email criptografado"
    ],
    "resposta": 1,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-3",
    "explicacao": "✔️ A resposta correta é 'Criptografar um disco de máquina virtual', pois isso representa criptografia em repouso, já que os dados são protegidos enquanto estão armazenados. ❌ As demais opções referem-se à criptografia em trânsito, como VPN, HTTPS e e-mails criptografados.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/encryption-atrest"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso suporta o e-mail como método de autenticação dos usuários?",
    "opcoes": [
      "Microsoft Entra ID Protection",
      "Microsoft Entra Multi-Factor Authentication (MFA)",
      "Redefinição de senha de autoatendimento (SSPR)",
      "Microsoft Entra Password Protection"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O recurso de redefinição de senha de autoatendimento (SSPR) usa o e-mail como um dos métodos de autenticação para recuperar ou redefinir senhas. ❌ O Microsoft Entra ID Protection e a autenticação multifatorial (MFA) são mais voltados para autenticação adicional e verificação de identidade. ❌ O Microsoft Entra Password Protection é mais voltado para definir políticas de senha seguras.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/tutorial-enable-sspr"
  },
  {
    "tipo": "unica",
    "texto": "Você está planejando usar o serviço de Firewall do Azure. Você pode usar o serviço Firewall do Azure para criptografar o tráfego de rede de entrada para máquinas virtuais do Azure?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "❌ O Firewall do Azure não é responsável por criptografar tráfego. ✔️ Ele é um serviço gerenciado usado para proteger os recursos da rede virtual do Azure, mas não realiza criptografia do tráfego de entrada para VMs.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/overview"
  },
  {
    "tipo": "dragdrop",
    "texto": "Associe os modelos de serviço de nuvem com a responsabilidade do cliente, arrastando até a descrição correta abaixo:",
    "itens": [
      {
        "label": "Infraestrutura como serviço (IaaS)"
      },
      {
        "label": "Datacenter local"
      },
      {
        "label": "Software como serviço (SaaS)"
      },
      {
        "label": "Plataforma como serviço (PaaS)"
      }
    ],
    "grupos": [
      "Tudo relacionado ao hardware, software, rede e segurança é de responsabilidade do cliente",
      "O cliente gerencia o sistema operacional, as aplicações, os dados e a segurança. A responsabilidade pela infraestrutura física, rede e hardware é do provedor.",
      "O cliente gerencia suas aplicações e dados. A responsabilidade pela infraestrutura, rede e sistema operacional é do provedor.",
      "O cliente gerencia apenas os dados. A responsabilidade pela aplicação, sistema operacional, infraestrutura e segurança é do provedor."
    ],
    "respostas": {
      "Tudo relacionado ao hardware, software, rede e segurança é de responsabilidade do cliente": [
        "Datacenter local"
      ],
      "O cliente gerencia o sistema operacional, as aplicações, os dados e a segurança. A responsabilidade pela infraestrutura física, rede e hardware é do provedor.": [
        "Infraestrutura como serviço (IaaS)"
      ],
      "O cliente gerencia suas aplicações e dados. A responsabilidade pela infraestrutura, rede e sistema operacional é do provedor.": [
        "Plataforma como serviço (PaaS)"
      ],
      "O cliente gerencia apenas os dados. A responsabilidade pela aplicação, sistema operacional, infraestrutura e segurança é do provedor.": [
        "Software como serviço (SaaS)"
      ]
    },
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-3",
    "explicacao": "✔️ Datacenter local coloca a maior responsabilidade no cliente, pois ele gerencia toda a infraestrutura e os recursos. ✔️ No modelo IaaS, o cliente gerencia a infraestrutura virtual, mas o provedor cuida da infraestrutura física. ✔️ No modelo PaaS, o provedor gerencia a infraestrutura e a plataforma, enquanto o cliente configura o software. ✔️ No modelo SaaS, o provedor cuida de tudo, desde a infraestrutura até o software, e o cliente usa o serviço sem se preocupar com a gestão.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/adopt/"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso do Microsoft Entra ID você pode usar para impedir que dispositivos gerenciados pelo Microsoft Intune acessem recursos corporativos?",
    "opcoes": [
      "Grupos de segurança de rede (NSGs)",
      "Azure AD Privileged Identity Management (PIM)",
      "Políticas de acesso condicional",
      "Bloqueios de recursos"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "As políticas de acesso condicional permitem que você defina restrições para dispositivos gerenciados pelo Microsoft Intune, garantindo que somente dispositivos compatíveis possam acessar recursos corporativos.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "combobox",
    "texto": "O Microsoft Entra ID é usado para autenticação e autorização como <combobox>",
    "opcoes": [
      "um sistema estendido de detecção e resposta (XDR)",
      "um provedor de identidade",
      "um grupo de gestão",
      "um sistema de gerenciamento de informações e eventos de segurança (SIEM)"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "O Microsoft Entra ID é um serviço de autenticação e identidade de usuário baseado em nuvem, atuando como um provedor de identidade em ambientes corporativos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/enterprise/about-microsoft-365-identity?view=o365-worldwide"
  },
  {
    "tipo": "multipla",
    "texto": "Quais dois cards estão disponíveis no portal Microsoft 365 Defender? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Dispositivos em risco",
      "Pontuação de conformidade",
      "Saúde do serviço",
      "Gerenciamento de usuários",
      "Usuários em risco"
    ],
    "respostas": [
      0,
      4
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O card 'Dispositivos em risco' mostra dispositivos comprometidos no Microsoft 365 Defender. <br> ✔️ O card 'Usuários em risco' exibe usuários que estão sob risco de ataques ou comprometimento.",
    "link": "https://learn.microsoft.com/pt-br/defender-business/mdb-view-tvm-dashboard"
  },
  {
    "tipo": "combobox",
    "texto": "Ao usar a autenticação multifator (MFA), uma senha é considerada algo que você <combobox>",
    "opcoes": [
      "é",
      "tem",
      "sabe",
      "compartilha"
    ],
    "resposta": 2,
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-3",
    "explicacao": "Uma senha é algo que o usuário sabe. Na autenticação multifator (MFA), são combinados fatores distintos como: algo que o usuário sabe (senha), algo que ele tem (token ou dispositivo), e algo que ele é (biometria).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks"
  },
  {
    "tipo": "unica",
    "texto": "Quais são as formas de autenticação que podem ser configuradas no Microsoft Entra ID?",
    "opcoes": [
      "Autenticação multifatorial (MFA) e senha única",
      "Autenticação baseada em token e senha",
      "Autenticação sem senha (Windows Hello, chaves de segurança FIDO2) e aplicativo Microsoft Authenticator",
      "Autenticação por biometria e senha"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Entra ID permite configurar a autenticação sem senha e a autenticação multifatorial para aumentar a segurança. \n❌ As outras opções não refletem corretamente as formas de autenticação disponíveis no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/"
  },
  {
    "tipo": "combobox",
    "texto": "Single sign-on (SSO) configurado entre múltiplos provedores de identidade é um exemplo de <combobox>",
    "opcoes": [
      "Federação",
      "Integração",
      "Sincronização de hash de senha",
      "Autenticação pass-through"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ A federação é o método que permite a autenticação entre diferentes provedores de identidade. ❌ A integração refere-se à conexão de sistemas, mas não necessariamente à autenticação única entre diferentes provedores de identidade. ❌ Sincronização de hash de senha é um método para armazenar senhas, não para autenticação única. ❌ A autenticação pass-through permite que a autenticação ocorra no provedor de identidade original, não diretamente entre os provedores.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/whatis-fed"
  },
  {
    "tipo": "unica",
    "texto": "Você precisa manter uma cópia de todos os arquivos em um site do Microsoft SharePoint por um ano, mesmo que os usuários excluam os arquivos do site. O que você deve aplicar ao site?",
    "opcoes": [
      "Uma política de retenção",
      "Uma política de risco interno",
      "Uma política de prevenção contra perda de dados (DLP)",
      "Uma política de rótulo de sensibilidade"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A política de retenção garante que uma cópia dos arquivos seja mantida por um período de tempo especificado, mesmo que os usuários excluam os arquivos.<br>❌ A política de risco interno não tem como objetivo garantir a retenção de arquivos por um período determinado.<br>❌ A política DLP foca na proteção contra o vazamento de dados sensíveis, não no armazenamento de arquivos por longos períodos.<br>❌ A política de rótulo de sensibilidade é usada para proteger informações sensíveis, mas não para reter arquivos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/retention?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode usar o Microsoft Purview Information Barriers para detectar mensagens que contenham linguagem inadequada.",
      "Você pode usar o Microsoft Purview Communication Compliance para escanear arquivos armazenados no Microsoft SharePoint Online.",
      "Você pode usar o Microsoft Purview Communication Compliance para escanear e-mails internos e externos no Microsoft Exchange Online."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Purview Information Barriers pode ser usado para detectar mensagens com linguagem inadequada. ❌ O Microsoft Purview Communication Compliance não pode ser usado para escanear arquivos armazenados no Microsoft SharePoint Online. ✔️ O Microsoft Purview Communication Compliance pode escanear e-mails internos e externos no Microsoft Exchange Online.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.\nNOTA: Cada seleção correta vale ponto.",
    "afirmacoes": [
      "GitHub é um provedor de identidade baseado na nuvem.",
      "A federação fornece single sign-on (SSO) com múltiplos provedores de serviço.",
      "Um provedor central de identidade gerencia todos os serviços modernos de autenticação, como autenticação, autorização e auditoria."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "❌ O GitHub não é um provedor de identidade baseado na nuvem. ✔️ A federação fornece single sign-on (SSO) com múltiplos provedores de serviço. ✔️ Um provedor central de identidade gerencia todos os serviços modernos de autenticação, como autenticação, autorização e auditoria.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/ad-fs/deployment/how-to-connect-fed-azure-adfs"
  },
  {
    "tipo": "combobox",
    "texto": "Você pode usar grupos dinâmicos no Microsoft Entra ID para automatizar o processo de ciclo de vida de <combobox>",
    "opcoes": [
      "Acesso",
      "Objeto",
      "Acesso privilegiado"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ Grupos dinâmicos no Microsoft Entra ID são usados para automatizar o gerenciamento de acesso com base em atributos específicos de usuário. ❌ Os grupos dinâmicos não são usados para automatizar objetos nem acesso privilegiado, mas sim para a gestão eficiente de usuários e seus acessos.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/users-groups-roles/groups-dynamic-membership"
  },
  {
    "tipo": "combobox",
    "texto": " <combobox> é usado para identificar, manter e exportar informações eletrônicas que possam ser usadas em uma investigação.",
    "opcoes": [
      "Caixa de Segurança do Cliente",
      "Prevenção contra perda de dados (DLP)",
      "Descoberta Eletrônica (eDiscovery)",
      "Um bloqueio de recursos"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "A Descoberta Eletrônica (eDiscovery) é usada para identificar, manter e exportar informações eletrônicas que possam ser usadas em investigações.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/ediscovery?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "O que você pode proteger usando a solução de proteção de informações no Microsoft 365 Compliance Center?",
    "opcoes": [
      "Computadores contra exploits zero-day",
      "Usuários contra tentativas de phishing",
      "Arquivos contra malware e vírus",
      "Dados sensíveis contra exposição a usuários não autorizados"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A solução de proteção de informações no Microsoft 365 Compliance Center é projetada para proteger dados sensíveis, evitando que sejam expostos a usuários não autorizados, garantindo a conformidade e segurança das informações.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/information-protection"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Purview permite a gestão de conformidade para dados corporativos e informações sensíveis.",
      "O Microsoft Purview é focado apenas em dados armazenados na nuvem.",
      "O Microsoft Purview oferece integração com o Microsoft 365 para governança de dados."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Purview é uma plataforma de governança de dados que permite proteger, classificar e governar dados sensíveis em várias fontes de dados. \n❌ O Microsoft Purview pode ser utilizado tanto para dados em nuvem quanto locais, oferecendo uma abordagem abrangente para governança de dados. \n✔️ O Microsoft Purview integra-se com o Microsoft 365 para realizar a governança de dados e a proteção da conformidade de informações armazenadas e compartilhadas.",
    "link": "https://learn.microsoft.com/pt-br/purview/purview"
  },
  {
    "tipo": "unica",
    "texto": "Qual tipo de alerta você pode gerenciar no portal Microsoft 365 Defender?",
    "opcoes": [
      "Microsoft Defender para Armazenamento",
      "Microsoft Defender para SQL",
      "Microsoft Defender para Endpoint",
      "Microsoft Defender para IoT"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "No portal Microsoft 365 Defender, você pode gerenciar alertas do Microsoft Defender para Endpoint, que ajuda a detectar e responder a ameaças nos dispositivos de ponto final da organização, como desktops e dispositivos móveis.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/security/defender-endpoint/manage-alerts?view=o365-worldwide"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso de conformidade você deve usar para identificar documentos que são currículos de funcionários?",
    "opcoes": [
      "Classificadores pré-treinados",
      "Explorador de atividades",
      "eDiscovery",
      "Explorador de conteúdo"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ Os classificadores pré-treinados são usados para identificar documentos específicos, como currículos de funcionários, com base no conteúdo. ❌ O explorador de atividades é usado para monitorar e analisar as atividades dos usuários, mas não para identificar documentos específicos. ❌ eDiscovery é uma ferramenta de descoberta eletrônica de documentos, mas não é especificamente voltada para identificar tipos específicos de documentos. ❌ O explorador de conteúdo ajuda a visualizar dados, mas não é usado para identificar documentos específicos.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Defender for Cloud pode ser usado para gerenciar a segurança de aplicativos locais e em nuvem.",
      "O Microsoft Defender for Cloud oferece proteção exclusiva para máquinas virtuais em nuvem.",
      "O Microsoft Defender for Cloud oferece visibilidade e controle sobre a segurança de recursos em ambientes híbridos."
    ],
    "respostas": [
      true,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Defender for Cloud permite a proteção de aplicativos em nuvem e locais, fornecendo segurança em ambientes híbridos. \n❌ O Defender for Cloud oferece proteção para mais do que apenas máquinas virtuais em nuvem, incluindo outros recursos em nuvem e locais. \n✔️ O Defender for Cloud proporciona visibilidade e controle sobre a segurança de recursos tanto em nuvem quanto em ambientes híbridos.",
    "link": "https://learn.microsoft.com/pt-br/azure/security-center/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Sentinel usa aplicativos de lógica para identificar anomalias em recursos.",
      "O Microsoft Sentinel usa workbooks para correlacionar alertas em incidentes.",
      "As ferramentas de pesquisa e consulta de caça do Microsoft Sentinel são baseadas na estrutura MITRE ATT&CK."
    ],
    "respostas": [
      false,
      false,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "❌ O Microsoft Sentinel utiliza uma combinação de detecção, investigação e resposta automatizada, mas não se baseia exclusivamente em aplicativos de lógica para identificar anomalias. A detecção é realizada através de modelos de análise e de IA. ❌ Workbooks no Microsoft Sentinel são usados para visualização e análise, mas não são responsáveis por correlacionar alertas em incidentes. A correlação é feita por meio de regras de análise e playbooks automatizados. ✔️ As ferramentas de pesquisa e consulta no Microsoft Sentinel são baseadas na framework MITRE ATT&CK, que fornece uma metodologia de detecção de ameaças avançadas e técnicas de ataque utilizadas por adversários.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/"
  },
  {
    "tipo": "multipla",
    "texto": "Quais são as duas tarefas que você pode implementar usando políticas de prevenção de perda de dados (DLP) no Microsoft 365?",
    "opcoes": [
      "Exibir dicas de política para usuários que estão prestes a violar as políticas da sua organização.",
      "Habilitar a criptografia de disco nos terminais.",
      "Proteger documentos no Microsoft OneDrive que contenham informações confidenciais.",
      "Aplicar linhas de base de segurança aos dispositivos."
    ],
    "respostas": [
      0,
      2
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A DLP permite exibir dicas de política em tempo real para educar os usuários quando estão prestes a violar uma política de conformidade. ✔️ Também protege documentos com informações sensíveis armazenados no OneDrive ou em outros serviços, impedindo o compartilhamento inadequado. ❌ A criptografia de disco e ❌ linhas de base de segurança são tratadas por outras ferramentas como Microsoft Intune.",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/compliance/dlp-learn-about-dlp?view=o365-worldwide"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox>, você pode usar no centro de segurança da Microsoft 365 para exibir uma agregação de alertas relacionados ao mesmo ataque:",
    "opcoes": [
      "Relatórios",
      "Busca",
      "Simulador de ataque",
      "Incidentes"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A resposta correta é 'Incidentes'. No centro de segurança do Microsoft 365, a seção Incidentes permite a visualização de uma agregação de alertas relacionados ao mesmo ataque, oferecendo uma visão consolidada e facilitando a análise e a resposta.",
    "link": "https://docs.microsoft.com/pt-br/microsoft-365/security/defender/threat-analytics?view=o365-worldwide"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Defender for Cloud é uma solução de operações de segurança no desenvolvimento (DevSecOps).",
      "O Microsoft Defender for Cloud é uma solução de gerenciamento de postura de segurança em nuvem (CSPM).",
      "O Microsoft Defender for Cloud é uma solução de plataforma de proteção de cargas de trabalho em nuvem (CWPP)."
    ],
    "respostas": [
      true,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Defender for Cloud cobre as três soluções mencionadas, ajudando na proteção de cargas de trabalho em nuvem, gerenciamento de postura de segurança e integrando-se com operações de segurança no desenvolvimento (DevSecOps).",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Entra Access Review avalia permissões de usuários e grupos para recursos do Azure.",
      "Um usuário pode ser removido de um grupo automaticamente após uma avaliação do Microsoft Entra Access Review.",
      "O recurso Microsoft Entra Access Review está disponível em todos os planos de serviço do Microsoft Entra ID."
    ],
    "respostas": [
      true,
      true,
      false
    ],
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O Microsoft Entra Access Review pode avaliar permissões de usuários e grupos para recursos do Azure. \n✔️ Após uma avaliação, o Microsoft Entra Access Review pode automatizar a remoção de usuários de grupos. \n❌ O recurso Microsoft Entra Access Review não está disponível em todos os planos de serviço do Microsoft Entra ID, mas está disponível apenas nos planos específicos que incluem essa funcionalidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/governance/access-reviews-overview"
  },
  {
    "tipo": "unica",
    "texto": "Você tem que decidir sobre o serviço certo para usar com base no requisito. Qual das seguintes opções você usaria para o requisito abaixo? “Fornecer conversão de endereços de rede”",
    "opcoes": [
      "Azure Bastion",
      "Azure Firewall",
      "Network Security Groups",
      "Azure DDoS Protection"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "O Azure Firewall permite a conversão de endereços IP públicos em IPs privados por meio da funcionalidade de tradução de endereços de rede (DNAT), permitindo a comunicação com recursos internos de forma segura. Os outros serviços listados não realizam esse tipo de tradução.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/tutorial-firewall-dnat"
  },
  {
    "tipo": "combobox",
    "texto": "<combobox> pode ser usado para fornecer acesso aos engenheiros de suporte da Microsoft aos dados de uma organização armazenados no Microsoft Exchange Online, SharePoint Online e OneDrive for Business.",
    "opcoes": [
      "Customer Lockbox (Bloqueador de Clientes)",
      "Barreiras de informação",
      "Gerenciamento de Acesso Privilegiado (PAM)",
      "Rótulos de sensibilidade"
    ],
    "resposta": 0,
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ O Customer Lockbox é usado para fornecer acesso controlado e registrado aos engenheiros de suporte da Microsoft para acessar os dados de uma organização no Exchange Online, SharePoint Online e OneDrive for Business, com a permissão explícita do cliente.<br>❌ Barreiras de informação são usadas para restrições de comunicação entre grupos dentro de uma organização.<br>❌ Gerenciamento de Acesso Privilegiado (PAM) é utilizado para gerenciar e controlar o acesso de usuários privilegiados, mas não para fornecer acesso aos engenheiros de suporte da Microsoft.<br>❌ Rótulos de sensibilidade são usados para proteger dados sensíveis, mas não para fornecer acesso a engenheiros de suporte da Microsoft.",
    "link": "https://learn.microsoft.com/pt-br/azure/security/fundamentals/customer-lockbox-overview"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Um endereço de e-mail externo pode ser usado para autenticar a redefinição de senha de autoatendimento (SSPR).",
      "Uma notificação para o aplicativo Microsoft Authenticator pode ser usada para autenticar a redefinição de senha de autoatendimento (SSPR).",
      "Para realizar a redefinição de senha de autoatendimento (SSPR), um usuário já deve estar conectado e autenticado no Microsoft Entra ID."
    ],
    "respostas": [
      false,
      true,
      false
    ],
    "dominio": "Descrever os conceitos de segurança, conformidade e identidade",
    "simulado": "sc-3",
    "explicacao": "❌ Um endereço de e-mail externo não pode ser usado para autenticar a redefinição de senha de autoatendimento (SSPR). Apenas métodos configurados no Microsoft Entra ID, como o número de telefone ou o aplicativo Microsoft Authenticator, são aceitos para autenticação. ✔️ O aplicativo Microsoft Authenticator pode ser usado para autenticar a redefinição de senha. ❌ Para realizar a redefinição de senha de autoatendimento (SSPR), o usuário não precisa estar conectado ao Microsoft Entra ID, mas deve ter a autenticação configurada.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/authentication/tutorial-enable-sspr"
  },
  {
    "tipo": "unica",
    "texto": "O que o Acesso Condicional avalia ao usar o Microsoft Entra ID Identity Protection?",
    "opcoes": [
      "Ações do usuário",
      "Membro de grupo",
      "Conformidade do dispositivo",
      "Risco do usuário"
    ],
    "resposta": 3,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O Acesso Condicional avalia o risco do usuário com base em vários sinais, como comportamento e padrões de login. ❌ Ações do usuário, membro de grupo e conformidade do dispositivo não são os principais critérios avaliados pelo Acesso Condicional com o Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/conditional-access/overview"
  },
  {
    "tipo": "unica",
    "texto": "Qual recurso está incluído no Microsoft Entra ID Governance?",
    "opcoes": [
      "Proteção de Identidade.",
      "Gerenciamento de Identidade Privilegiada (PIM).",
      "Gerenciamento de Permissões.",
      "Credenciais Verificáveis."
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos do Microsoft Entra",
    "simulado": "sc-3",
    "explicacao": "✔️ O Gerenciamento de Identidade Privilegiada (PIM) faz parte do Microsoft Entra ID Governance, permitindo a ativação de funções com base em aprovação e configurações de tempo determinado. \n❌ A Proteção de Identidade, o Gerenciamento de Permissões e as Credenciais Verificáveis são funcionalidades do Microsoft Entra, mas não fazem parte do Microsoft Entra ID Governance.",
    "link": "https://learn.microsoft.com/pt-br/azure/active-directory/privileged-identity-management/"
  },
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a declaração for verdadeira. Caso contrário, selecione Não. Cada seleção correta vale ponto.",
    "afirmacoes": [
      "Você pode usar a solução de gerenciamento de riscos internos para detectar golpes de phishing.",
      "Você pode acessar a solução de gerenciamento de riscos internos a partir do centro de conformidade do Microsoft 365.",
      "Você pode usar a solução de gerenciamento de riscos internos para detectar vazamentos de dados por funcionários insatisfeitos."
    ],
    "respostas": [
      false,
      true,
      true
    ],
    "dominio": "Descrever os recursos das soluções de conformidade da Microsoft",
    "simulado": "sc-3",
    "explicacao": "❌ A solução de gerenciamento de riscos internos não é usada para detectar golpes de phishing. Ela é mais focada em identificar atividades de risco internas, como vazamento de dados.<br>✔️ A solução de gerenciamento de riscos internos pode ser acessada diretamente do centro de conformidade do Microsoft 365.<br>✔️ A solução de gerenciamento de riscos internos pode detectar vazamentos de dados internos, incluindo casos de funcionários insatisfeitos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/compliance/insider-risk-management"
  },
  {
    "tipo": "unica",
    "texto": "Qual das seguintes opções está disponível para o serviço Gateway de Aplicativo do Azure que ajuda a proteger aplicativos Web contra explorações e vulnerabilidades comuns?",
    "opcoes": [
      "Azure Firewall",
      "Azure Web Application Firewall",
      "Azure Policy",
      "Azure Identity Protection"
    ],
    "resposta": 1,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ Azure Web Application Firewall (WAF) é usado com o Gateway de Aplicativo do Azure para proteger aplicativos Web contra explorações e vulnerabilidades comuns, como injeção de SQL e ataques de script entre sites. ❌ Azure Firewall protege recursos na rede virtual. ❌ Azure Policy é voltado à governança. ❌ Azure Identity Protection protege identidades e não aplicativos Web.",
    "link": "https://learn.microsoft.com/pt-br/azure/web-application-firewall/ag/ag-overview"
  },
  {
    "tipo": "combobox",
    "texto": "Em um ambiente que possui recursos locais e recursos na nuvem, deve ser o perímetro de segurança principal <combobox>",
    "opcoes": [
      "A nuvem",
      "Um firewall",
      "Identidade",
      "Microsoft Defender for Cloud"
    ],
    "resposta": 2,
    "dominio": "Descrever os recursos das soluções de segurança da Microsoft",
    "simulado": "sc-3",
    "explicacao": "✔️ A identidade deve ser o perímetro de segurança principal, pois é a primeira linha de defesa contra acessos não autorizados. <br> ❌ A nuvem, o firewall e o Microsoft Defender for Cloud são importantes, mas a identidade é a chave para proteger o acesso aos recursos.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-protection/overview-identity-protection"
  }
];