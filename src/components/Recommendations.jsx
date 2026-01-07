export const getInsight = (chartKey) => {
  const insights = {
    // BANDWIDTH REPORT
    bandwidth_trend: {
      title: "Tendencia de Ancho de Banda",
      desc: "Seguimiento del consumo de datos a lo largo del tiempo",
      meaning: "cuántos bytes de datos se han transmitido en cada período de tiempo. Un aumento rápido indica mayor uso de la red.",
      suggestion: "Si observa picos anormales, investigue qué aplicaciones o usuarios están generando tráfico inusual. Considere implementar límites de ancho de banda si es necesario."
    },
    bandwidth_by_user: {
      title: "Ancho de Banda por Usuario",
      desc: "Consumo de datos distribuido entre usuarios",
      meaning: "qué usuario consume más datos. Valores muy altos podrían indicar descargas ilegítimas o actividades sospechosas.",
      suggestion: "Revise los usuarios con mayor consumo y valide que sus actividades sean legítimas según su rol."
    },
    top_destinations: {
      title: "Destinos Principales",
      desc: "Direcciones IP más consultadas desde su red",
      meaning: "hacia dónde se dirige la mayoría del tráfico de datos. IPs desconocidas podrían indicar conexiones no autorizadas.",
      suggestion: "Verifique que estas IPs sean servidores legítimos (proveedores de servicios, servidores corporativos, etc). Bloquee las que sean sospechosas."
    },
    top_sources: {
      title: "Fuentes Principales de Tráfico",
      desc: "Direcciones IP internas con mayor actividad",
      meaning: "qué dispositivos o equipos en su red son los que más datos transmiten.",
      suggestion: "Valide que estos dispositivos sean autorizados y estén siendo utilizados legítimamente."
    },

    // FORTIGATE 360 PROTECTION
    device_models: {
      title: "Modelos de Dispositivos",
      desc: "Distribución de dispositivos por modelo de hardware",
      meaning: "qué modelos de firewall tiene en su infraestructura. Todos del mismo modelo facilita el mantenimiento.",
      suggestion: "Verifique que todos los dispositivos estén en versiones de firmware actualizadas y compatibles."
    },
    cpu_by_device: {
      title: "Uso de CPU por Dispositivo",
      desc: "Porcentaje de procesamiento utilizado en cada firewall",
      meaning: "cuán intensivos son los procesos en cada dispositivo. Un uso alto (>80%) indica posible cuello de botella.",
      suggestion: "Si algún dispositivo tiene CPU alta, considere balancear la carga de tráfico o actualizar el hardware. Investigar procesos anómalos."
    },
    memory_by_device: {
      title: "Uso de Memoria por Dispositivo",
      desc: "Porcentaje de RAM utilizado en cada firewall",
      meaning: "cuánta memoria está en uso. Un valor alto (>80%) puede causar ralentización o pérdida de paquetes.",
      suggestion: "Si la memoria está al límite, revise qué conexiones/sesiones activas se están manteniendo. Puede requerir reinicio controlado."
    },
    sessions_by_device: {
      title: "Sesiones Activas por Dispositivo",
      desc: "Número de conexiones simultáneas en cada firewall",
      meaning: "cuántas conexiones están activas en cada dispositivo. Un número muy alto indica alto volumen de tráfico.",
      suggestion: "Monitoree picos inusuales de sesiones que podrían indicar ataques DoS o actividad sospechosa."
    },
    top_interfaces_sent: {
      title: "Interfaces con Mayor Tráfico Enviado",
      desc: "Puertos de red con mayor volumen de datos salientes",
      meaning: "cuáles son las interfaces que transmiten más datos. Identifica rutas principales de tráfico.",
      suggestion: "Valide que estas interfaces no estén saturadas (cercanas a su capacidad máxima). Revise si el tráfico es esperado."
    },
    top_interfaces_received: {
      title: "Interfaces con Mayor Tráfico Recibido",
      desc: "Puertos de red con mayor volumen de datos entrantes",
      meaning: "cuáles son las interfaces que reciben más datos. Importante para detectar ataques o flujos no esperados.",
      suggestion: "Si hay interfaces con tráfico muy alto, investigue la fuente de ese tráfico y valide que sea legítimo."
    },
    faults_by_device: {
      title: "Fallos de Disponibilidad por Dispositivo",
      desc: "Número de veces que el dispositivo ha perdido disponibilidad",
      meaning: "cuántas veces el firewall ha estado fuera de servicio o no disponible. Indica problemas de confiabilidad.",
      suggestion: "Investigue los motivos de los fallos (reinicios, caídas de red, etc). Considere redundancia si es crítico."
    },
    interfaces_down_by_device: {
      title: "Interfaces Inactivas por Dispositivo",
      desc: "Número de puertos en estado DOWN",
      meaning: "cuántas interfaces están desconectadas o inactivas. Puede indicar cables desconectados o configuraciones incorrectas.",
      suggestion: "Revise físicamente las conexiones y la configuración de las interfaces inactivas. Pueden ser reservas o puertos desactivados intencionalmente."
    },

    // WEB CATEGORIES
    web_categories: {
      title: "Categorías de Sitios Web",
      desc: "Análisis de hacia dónde se va el tiempo y el internet",
      meaning: "cuáles son los tipos de páginas que más consultan sus usuarios. Un número alto indica mayor consumo de recursos.",
      suggestion: "Si 'Games' o 'Social Media' son muy altos, considere aplicar filtros por horario para mejorar la productividad."
    },

    // THREATS
    threat_categories: {
      title: "Resumen de Ciber-Amenazas",
      desc: "Listado de ataques que el sistema detuvo",
      meaning: "el tipo de peligros que intentaron entrar a su red. Casi siempre son intentos automáticos desde internet.",
      suggestion: "Refuerce la seguridad de las contraseñas de los usuarios si nota muchos intentos de Phishing."
    },
    top_users_connections: {
      title: "Actividad de Usuarios (VPN)",
      desc: "Control de acceso remoto institucional",
      meaning: "quiénes son las personas que más se conectan desde fuera de la oficina.",
      suggestion: "Valide con los jefes de área si el volumen de conexión de estos usuarios coincide con su carga de trabajo asignada."
    },
    data_exfiltration: {
      title: "Alerta de Exfiltración de Datos",
      desc: "Detección de intentos de transferencia sospechosa",
      meaning: "cantidad de datos que intentan salir de su red hacia destinos externos desconocidos.",
      suggestion: "Investigue inmediatamente cualquier transferencia anormal. Implemente DLP (Data Loss Prevention) para prevenirlo."
    },
    application_usage: {
      title: "Uso de Aplicaciones",
      desc: "Distribución del tráfico por aplicaciones/protocolos",
      meaning: "qué aplicaciones o servicios generan más tráfico en su red.",
      suggestion: "Asegúrese de que las aplicaciones populares estén autorizadas. Bloquee las que sean no productivas durante horario laboral."
    },
    geographic_distribution: {
      title: "Distribución Geográfica del Tráfico",
      desc: "Países/regiones desde donde proviene el tráfico",
      meaning: "de dónde provienen las conexiones hacia su red. Conexiones desde países inesperados podrían ser indicador de compromiso.",
      suggestion: "Implemente geobloqueo para países desde donde no espera recibir tráfico legítimo."
    }
  };
  
  return insights[chartKey] || { 
    title: "Métrica General", 
    desc: "Datos de actividad de red",
    meaning: "información sobre el uso y comportamiento de su red.",
    suggestion: "Monitorear cambios inusuales y comparar con tendencias históricas."
  };
};