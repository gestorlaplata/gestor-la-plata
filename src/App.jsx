import { useState, useEffect, useRef } from "react";
import { CreditCard, ChevronRight, ChevronDown, Menu, X, ArrowUpRight, Mail, MapPin, Clock, Shield, Zap, MessageCircle, FileText, Building2, Landmark, ScrollText, Store, Megaphone, ArrowRight, CheckCircle2, AlertTriangle, ChevronLeft, Star, Users, Globe, Smartphone, ArrowDown, Send, Search, Upload, CircleDollarSign, BadgeCheck, ShieldAlert, Timer, Truck, Lock, XCircle, Ban, Scale, Gavel, FileWarning, Receipt, Siren, Package, Eye } from "lucide-react";
import ResenasPage from "./ResenasPage";
import { META_RESENAS } from "./data/resenas-seed";

const WA = "https://wa.me/5492214886197";
const wl = (m) => `${WA}?text=${encodeURIComponent(m)}`;

// ─── DATA WITH HUMAN QUESTIONS + SEO TERMS ──────────────────────────────────

const SERVICES = [
  { id: "registrales", icon: Landmark, title: "Servicios Registrales", scope: "PBA", desc: "Estudio de título, informes de dominio, cesión, inhibición e índice de titulares", color: "#3B6B8A",
    subs: [
      { id: "informes", title: "Informes Registrales", desc: "Informes oficiales ante el RPBA sobre la situación jurídica de personas e inmuebles",
        landings: [
          { id: "dominio", title: "Informe de Dominio",
            seoTitle: "Informe de Dominio en La Plata y PBA | Gestor La Plata",
            pregunta: "¿Quién es el dueño y cuál es la situación del inmueble?",
            tagline: "Informe de Dominio",
            intro: "Gestionamos tu informe de dominio en toda la Provincia de Buenos Aires. Confirmá quién es el titular real y si existen embargos, hipotecas o restricciones antes de comprar, vender o iniciar una sucesión.",
            wa: "Hola, quiero presupuesto para un Informe de Dominio.", waDatos: "Hola, quiero solicitar un Informe de Dominio. Les envío los datos.", waAsesor: "Hola, estoy evaluando solicitar un Informe de Dominio. ¿Podrían asesorarme?",
            datosGroups: [{ label: "Inmueble matriculado (Folio Real)", icon: "🏢", items: ["Titular registral / Partido", "Matrícula / Designación del bien", "Nomenclatura catastral"] }, { label: "Inmueble no matriculado (Folio antiguo)", icon: "📚", items: ["Folio y año / Partido / Titular", "Designación del bien / Nomenclatura catastral", "Medidas y linderos"] }],
            plazos: [{ tipo: "Simple", tiempo: "7 a 10 días hábiles", icon: Clock }, { tipo: "Urgente", tiempo: "2 a 5 días hábiles", icon: Zap }],
            entrega: ["Titular/es actuales y porcentaje de titularidad", "Embargos, medidas cautelares e hipotecas vigentes", "Datos completos de inscripción", "Informe detallado de la situación del inmueble", "Documentación oficial"],
            riesgos: [{ text: "Comprar un inmueble con un embargo activo.", icon: Lock }, { text: "Asumir una hipoteca o deuda desconocida.", icon: CircleDollarSign }, { text: "Vendedor sin el 100% de la titularidad.", icon: ShieldAlert }, { text: "Fracasar en la escritura, perdiendo señas en dólares.", icon: XCircle }],
            review: { text: "El trabajo de Santiago es impecable. Consiguió un acta que buscaba hace más de 6 meses en 2 días. 100% recomendable.", author: "Dolores Zapatel", rubro: "Particular" },
            faq: [
              { q: "¿Qué es un Informe de Dominio y para qué sirve?", a: "El Informe de Dominio es un documento oficial emitido por el Registro de la Propiedad Inmueble de la Provincia de Buenos Aires (RPBA) que acredita quién es el titular registral de un inmueble, si tiene inscripta alguna hipoteca, embargo, medida cautelar u otra restricción. Es la herramienta fundamental para verificar la situación jurídica real de una propiedad antes de comprar, vender, iniciar una sucesión, aceptarla como garantía o realizar cualquier operación inmobiliaria." },
              { q: "¿En qué se diferencia del Informe de Anotaciones Personales?", a: "El Informe de Dominio recae sobre el inmueble: muestra todo lo inscripto sobre esa propiedad (titulares, hipotecas, embargos). El Informe de Anotaciones Personales recae sobre la persona: muestra si esa persona tiene inhibiciones o cesiones de herencia inscriptas. En operaciones inmobiliarias se suelen pedir los dos, porque incluso si el inmueble está impecable, si el titular está inhibido no puede vender." },
              { q: "¿Cuál es la vigencia del Informe de Dominio?", a: "El Informe de Dominio tiene una vigencia de 90 días corridos desde la fecha de solicitud. Pasado ese plazo, la información deja de considerarse actualizada y para la mayoría de las operaciones (escrituración, presentación judicial, aceptación de garantías) hay que solicitar un informe nuevo. Si tu operación se va a concretar cerca del vencimiento, lo ideal es pedir el informe unos días antes de la firma." },
              { q: "¿Puedo pedir un Informe de Dominio aunque no sea el titular?", a: "Sí. El Informe de Dominio es información pública de acceso libre. Cualquier persona puede solicitarlo sin necesidad de acreditar interés legítimo ni vínculo con la propiedad. Solo necesitás los datos del inmueble que figuran en la escritura (titularidad, partido, matricula, nomenclatura catastral, designación del bien." },
              { q: "¿Qué pasa si el inmueble no está matriculado?", a: "Los inmuebles antiguos (anteriores a 1979 en la mayoría de los casos) se rigen por el sistema de Folio Cronológico (Folio antiguo), no por Folio Real. Para estos casos necesitamos otros datos: folio, año, partido, titular, designación del bien, superficie, medidas y linderos. Lo gestionamos igual, solo cambia el procedimiento de búsqueda." },
              { q: "¿Qué diferencia hay entre Informe de Dominio Simple y Urgente?", a: "La diferencia es solo el tiempo de entrega. El trámite Simple demora entre 7 y 10 días hábiles. El Urgente entre 2 y 5 días hábiles. El contenido del informe es idéntico: ambos son emitidos por el RPBA con la misma validez oficial. La diferencia de costo se justifica por la prioridad de procesamiento que le asigna el Registro." },
              { q: "¿El Informe de Dominio sirve para escriturar?", a: "Sí, es uno de los documentos obligatorios en toda escritura traslativa de dominio. El escribano actuante necesita el informe vigente para verificar la situación del inmueble al momento de la firma. Generalmente el escribano solicita también el Certificado de Dominio (que tiene reserva de prioridad por 15 días), pero el Informe previo se usa para la negociación y el boleto." },
              { q: "¿El informe incluye los planos del inmueble?", a: "No. El Informe de Dominio es un documento registral que muestra información jurídica (titularidad, gravámenes, inscripciones). Los planos son catastrales y se tramitan ante ARBA (plancheta catastral, cédula parcelaria, copia de plano). Si necesitás ambos tipos de documentación, podemos gestionarlos en paralelo." },
              { q: "¿Qué hago si el Informe muestra embargos o hipotecas?", a: "Depende del tipo de operación y de la situación. Una hipoteca puede cancelarse al momento de la escritura con parte del precio de venta. Un embargo suele requerir gestión judicial para su levantamiento. Nuestra recomendación siempre es no firmar boleto ni entregar señas sin antes haber visto el informe y consultado con un escribano o abogado sobre cómo resolver las inscripciones activas." },
              { q: "¿El trámite es 100% online?", a: "Sí. No necesitás ir a ninguna oficina ni mandar documentación física. Nos pasás los datos del inmueble por WhatsApp, coordinamos el pago, gestionamos el informe ante el RPBA y te lo enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires desde La Plata." },
            ],
          },
          { id: "titularidad", title: "Índice de Titularidad",
            seoTitle: "Índice de Titularidad en La Plata y PBA | Gestor La Plata",
            pregunta: "¿Tiene propiedades a su nombre?",
            tagline: "Índice de Titularidad",
            intro: "Verificá si una persona tiene inmuebles inscriptos a su nombre en toda la Provincia de Buenos Aires. Búsqueda de inmuebles por persona, ideal para sucesiones, divorcios, juicios o verificación de garantías.",
            wa: "Hola, quiero presupuesto para Índice de Titularidad.", waDatos: "Hola, quiero solicitar Índice de Titularidad. Les envío datos.", waAsesor: "Hola, quiero consultar sobre un Índice de Titularidad.",
            datos: ["Personas Físicas: Nombre completo y DNI", "Personas Jurídicas: Denominación social y CUIT", "Indicar si búsqueda provincial o por partido"],
            plazos: [{ tipo: "Simple", tiempo: "7 a 10 días hábiles", icon: Clock }, { tipo: "Urgente", tiempo: "2 a 5 días hábiles", icon: Zap }, { tipo: "Express", tiempo: "24 hs", icon: Timer }],
            entrega: ["Si registra bienes a su nombre", "Datos de las partidas encontradas", "Jurisdicción de inscripción", "Resultado negativo si no posee titularidades", "Documentación oficial"],
            riesgos: [{ text: "Omitir bienes en una sucesión.", icon: FileWarning }, { text: "Aceptar garantías falsas en alquileres.", icon: ShieldAlert }, { text: "Desconocer el patrimonio real de una persona.", icon: Eye }, { text: "Errores en liquidaciones de bienes o divorcios.", icon: Scale }],
            review: { text: "Me solucionó un trámite de hace meses en 1 hora. Un genio total.", author: "Valentina Mazzucchelli", rubro: "Particular" },
            faq: [
              { q: "¿Qué es el Índice de Titularidad y para qué sirve?", a: "El Índice de Titularidad es una búsqueda oficial ante el Registro de la Propiedad Inmueble de la Provincia de Buenos Aires que revela si una persona física o jurídica tiene inmuebles inscriptos a su nombre. Se usa en sucesiones para identificar el patrimonio del causante, en divorcios para la liquidación de bienes, en juicios laborales o comerciales para verificar solvencia, y en alquileres para validar garantías propietarias. A diferencia del Informe de Dominio (que parte del inmueble), el Índice parte de la persona y devuelve todas las propiedades asociadas." },
              { q: "¿La búsqueda es en toda la Provincia o solo en un partido?", a: "Se puede pedir provincial (abarca los 135 partidos de la Provincia de Buenos Aires) o acotada a un partido específico. La búsqueda provincial es la más completa y es la que recomendamos en sucesiones, juicios de divorcio y verificaciones patrimoniales serias. La búsqueda por partido sirve cuando ya sabés que los bienes están en una jurisdicción determinada. Si tenés dudas, conviene ir por la provincial." },
              { q: "¿Qué datos necesito aportar?", a: "Para personas físicas: nombre y apellido completos, DNI y fecha de nacimiento. Para personas jurídicas: denominación social y CUIT. Cuanta más precisión en los datos, más confiable es el resultado. Nombres con variantes ortográficas, casos de homonimia o personas con nombres muy comunes pueden generar resultados parciales: en esos casos ampliamos la búsqueda con DNI + fecha de nacimiento para filtrar." },
              { q: "¿Qué información me entrega el informe?", a: "El informe oficial del RPBA devuelve el listado de inmuebles inscriptos a nombre de la persona buscada, con los datos de cada partida: partido, matrícula o designación, nomenclatura catastral y porcentaje de titularidad (cuando es compartida). Si la persona no tiene bienes a su nombre, el informe devuelve resultado negativo, lo cual también es un documento oficial válido para presentar en juicios o sucesiones como prueba de ausencia de patrimonio." },
              { q: "¿Sirve para una sucesión?", a: "Sí, es uno de los documentos más usados en sucesiones. Los abogados sucesorios lo piden al inicio del trámite para identificar qué inmuebles del causante van a formar parte del acervo hereditario. También se usa cuando los herederos sospechan que el causante tenía bienes no declarados en vida. Un resultado provincial da tranquilidad de haber identificado todo el patrimonio inmobiliario en PBA." },
              { q: "¿Cuál es la diferencia entre Simple, Urgente y Express?", a: "Solo cambia el plazo de entrega, no el contenido. El Simple demora 7 a 10 días hábiles. El Urgente, 2 a 5. El Express, 24 horas. Todos son informes oficiales del RPBA con la misma validez jurídica. Elegís según la urgencia de la operación: para juicios con plazos procesales ajustados o audiencias inminentes conviene el Express; para planificación tranquila, el Simple alcanza." },
              { q: "¿Cuál es la vigencia del informe?", a: "90 días corridos desde la fecha de solicitud. Pasado ese plazo, la información deja de considerarse actualizada para la mayoría de los usos procesales y hay que pedir un informe nuevo. Si tu audiencia o escritura se va a concretar cerca del vencimiento, lo ideal es pedirlo unos días antes de la fecha clave para que llegue vigente." },
              { q: "¿Qué diferencia hay con el Informe de Anotaciones Personales?", a: "Son complementarios. El Índice de Titularidad te dice qué bienes tiene la persona. El Informe de Anotaciones Personales te dice si esa persona está inhibida o si cedió derechos hereditarios (restricciones que impiden vender o disponer). En operaciones inmobiliarias y verificaciones patrimoniales serias se piden los dos: con el Índice sabés qué tiene, con Anotaciones sabés si puede disponer de lo que tiene." },
              { q: "¿Puedo pedirlo sobre cualquier persona?", a: "Sí. La información registral es pública y no se requiere acreditar interés legítimo ni vínculo con la persona buscada. Cualquiera puede solicitar el informe aportando los datos. Esto es lo que permite usar el Índice como herramienta de verificación patrimonial en contextos comerciales (previo a una operación), laborales (garantías de alquiler) o judiciales (embargos preventivos)." },
              { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás los datos de la persona por WhatsApp, coordinamos el pago, gestionamos el informe ante el RPBA y te lo enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires desde La Plata sin que tengas que moverte de tu casa u oficina. Si necesitás lote grande (ej: estudios jurídicos con varias búsquedas por mes), trabajamos con tarifas diferenciadas." },
            ],
          },
          { id: "anotaciones", title: "Anotaciones Personales",
            seoTitle: "Informe de Anotaciones Personales en PBA | Gestor La Plata",
            pregunta: "¿Puede vender o tiene alguna traba legal?",
            tagline: "Informe de Anotaciones Personales",
            intro: "Verificá si una persona tiene inhibiciones o cesiones de herencia que le impidan vender, comprar o escriturar. Fundamental antes de firmar cualquier contrato, boleto o escritura.",
            wa: "Hola, quiero presupuesto para Anotaciones Personales.", waDatos: "Hola, quiero solicitar Anotaciones Personales. Les envío datos.", waAsesor: "Hola, quiero consultar sobre Anotaciones Personales.",
            datosGroups: [{ label: "Variante INHIBICIÓN", icon: "🔒", items: ["Verifica prohibición judicial de vender o gravar bienes"] }, { label: "Variante CESIÓN", icon: "🔄", items: ["Verifica si cedió acciones y derechos hereditarios"] }, { label: "Datos necesarios", icon: "📋", items: ["Persona Física: Nombre, fecha de nacimiento, DNI", "Persona Jurídica: Denominación social, CUIT"] }],
            plazos: [{ tipo: "Simple", tiempo: "7 a 10 días hábiles", icon: Clock }, { tipo: "Urgente", tiempo: "2 a 5 días hábiles", icon: Zap }, { tipo: "Express", tiempo: "24 hs", icon: Timer }],
            entrega: ["Si la persona está Inhibida o tiene Cesiones", "Resultado negativo si no hay anotaciones", "Documentación oficial"],
            riesgos: [{ text: "Boleto o escritura nula por inhibición.", icon: Ban }, { text: "Pérdida de seña con vendedor trabado.", icon: CircleDollarSign }, { text: "Fraude en sucesiones por cesiones ocultas.", icon: Gavel }, { text: "Firmar con personas inhabilitadas legalmente.", icon: XCircle }],
            review: { text: "Todo lo que el sistema me dio negativo, él lo resolvió. Buena onda, responsabilidad y confianza.", author: "Flor Pérez Isackson", rubro: "Particular" },
            faq: [
              { q: "¿Qué es el Informe de Anotaciones Personales?", a: "Es un informe oficial del Registro de la Propiedad Inmueble de la Provincia de Buenos Aires que revela si una persona tiene inhibiciones generales de bienes o cesiones de derechos hereditarios inscriptas a su nombre. Una inhibición es una medida judicial que impide vender, gravar o disponer de los bienes registrables; una cesión hereditaria es cuando alguien cedió su porción sucesoria a un tercero. Cualquiera de las dos invalida o complica cualquier operación inmobiliaria o sucesoria en la que la persona pretenda actuar." },
              { q: "¿Cuándo conviene pedirlo?", a: "Antes de cualquier operación inmobiliaria: compra, venta, boleto, escritura. Antes de aceptar una garantía personal en un alquiler. En sucesiones, para verificar si algún heredero cedió sus derechos antes de iniciar el trámite. En juicios y verificaciones patrimoniales. Básicamente, cada vez que una persona vaya a firmar algo comprometiendo un patrimonio, conviene verificar que no esté inhibida." },
              { q: "¿Qué pasa si firmo con alguien inhibido?", a: "La operación puede ser nula o inoponible. Si comprás un inmueble a alguien inhibido, el Registro puede rechazar la inscripción de la escritura y perdés la seña. Si aceptaste a un inhibido como garante de alquiler, la garantía no sirve. En sucesiones, una cesión no declarada puede generar juicios posteriores de herederos aparentes. Verificar antes de firmar cuesta mucho menos que resolver el problema después." },
              { q: "¿Qué diferencia hay entre Inhibición y Cesión?", a: "La variante Inhibición verifica si hay una prohibición judicial vigente de vender o gravar bienes. La variante Cesión verifica si la persona cedió sus derechos hereditarios a un tercero en alguna sucesión. Ambas inscripciones son independientes y se consultan por separado. En operaciones inmobiliarias se pide la variante Inhibición. En sucesiones donde hay dudas, conviene pedir las dos." },
              { q: "¿Qué datos necesito aportar?", a: "Para personas físicas: nombre completo, fecha de nacimiento y DNI. Para personas jurídicas: denominación social y CUIT. La fecha de nacimiento es clave porque filtra casos de homonimia (personas con el mismo nombre). Si no la tenés, podemos igualmente iniciar la búsqueda pero el resultado puede requerir aclaraciones." },
              { q: "¿Qué me devuelve el informe?", a: "El informe detalla el acto inscripto: fecha, jurisdicción, tipo de medida. Si no tiene anotaciones, devuelve un informe negativo oficial del RPBA, que también sirve como prueba documental de que la persona puede disponer libremente de sus bienes." },
              { q: "¿Cuál es la vigencia del informe?", a: "90 días corridos desde la fecha de solicitud. Para escrituras, lo ideal es pedirlo unos días antes de la firma para que llegue vigente al escribano. Para garantías de alquiler o verificaciones comerciales también conviene renovarlo cada vez que se hace una nueva operación." },
              { q: "¿Sirve para escriturar?", a: "Sí, es uno de los documentos que habitualmente el escribano actuante solicita o pide al gestor. Acompaña al Informe de Dominio para cerrar la verificación: el Dominio acredita cómo está el inmueble, Anotaciones acredita cómo está la persona. Los dos juntos dan el cuadro completo para firmar con seguridad." },
              { q: "¿Cuál es la diferencia entre Simple, Urgente y Express?", a: "Solo el plazo. Simple: 7 a 10 días hábiles. Urgente: 2 a 5. Express: 24 horas. El contenido y la validez son idénticos. La elección depende de la urgencia: operaciones inmobiliarias ya cerradas con fecha de escritura fijada suelen requerir Express; verificaciones preventivas tranquilas aceptan Simple." },
              { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás los datos de la persona por WhatsApp, coordinamos el pago, gestionamos el informe y te lo enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires. Los estudios jurídicos que hacen consultas frecuentes pueden coordinar un sistema de pedidos recurrentes." },
            ],
          },
          { id: "frecuencia", title: "Informe de Frecuencia",
            seoTitle: "Informe de Frecuencia Inmobiliaria en PBA | Gestor La Plata",
            pregunta: "¿Cuánta gente está averiguando por esa propiedad?",
            tagline: "Informe de Frecuencia",
            intro: "Detectá garantías compradas o movimientos sospechosos. Este informe muestra cuántas veces se pidió información sobre un inmueble en los últimos 90 días ante el Registro de la Propiedad.",
            wa: "Hola, quiero presupuesto para Informe de Frecuencia.", waDatos: "Hola, quiero solicitar Informe de Frecuencia.", waAsesor: "Hola, quiero consultar sobre un Informe de Frecuencia.",
            datos: ["Partido donde está inscripto el inmueble", "Número de inscripción de la propiedad", "Unidad funcional/complementaria (si aplica)"],
            plazos: [{ tipo: "Simple", tiempo: "7 a 10 días hábiles", icon: Clock }, { tipo: "Urgente", tiempo: "2 a 5 días hábiles", icon: Zap }],
            entrega: ["Cantidad de informes solicitados en el trimestre", "Fechas de los pedidos realizados", "Documentación oficial"],
            riesgos: [{ text: "Garantías compradas para avalar múltiples contratos.", icon: ShieldAlert }, { text: "Inseguridad en el cobro sin respaldo real.", icon: CircleDollarSign }, { text: "Movimientos sospechosos sobre un inmueble.", icon: Eye }],
            review: { text: "Servicio 10/10. Rapidez, simplicidad y atención diferenciada.", author: "Alexia Rodríguez", rubro: "Particular" },
            faq: [
              { q: "¿Qué es el Informe de Frecuencia Inmobiliaria?", a: "Es un informe oficial del Registro de la Propiedad Inmueble que revela cuántas veces se solicitó información sobre un inmueble determinado en los últimos 90 días, y las fechas de esas consultas. Muestra el movimiento registral de la propiedad: si tuvo muchas consultas en poco tiempo, puede ser señal de garantías compradas, movimientos sospechosos o problemas ocultos." },
              { q: "¿Para qué sirve en una operación inmobiliaria?", a: "Sirve para detectar si el inmueble fue consultado sospechosamente muchas veces, lo cual puede indicar que se está usando para avalar múltiples contratos de alquiler al mismo tiempo (garantías compradas), o que hay interés de varios compradores o acreedores al mismo tiempo. Un número alto de frecuencias en un período corto es una alerta a investigar antes de seguir con la operación." },
              { q: "¿Qué información me devuelve?", a: "Devuelve la cantidad de pedidos de información sobre el inmueble realizados en los últimos 90 días, y las fechas específicas de esas consultas. No informa quiénes pidieron los informes (esa información es confidencial) pero sí el volumen y la distribución temporal, que es lo que permite detectar patrones anómalos." },
              { q: "¿Qué números se consideran normales?", a: "Un inmueble sin operaciones en curso suele tener 0 o 1 consulta en 90 días. Un inmueble en proceso de venta puede tener entre 2 y 5. Más de 5 consultas en poco tiempo, sobre todo si son en fechas muy cercanas entre sí, amerita investigar: puede ser una garantía siendo usada en múltiples contratos, un inmueble con varios interesados simultáneos, o un patrón de fraude." },
              { q: "¿Cuándo es crítico pedirlo?", a: "Cuando recibís un inmueble como garantía de alquiler, sobre todo si el garante tiene varias propiedades y querés verificar que esa no esté respaldando ya otros contratos. Cuando estás por comprar y querés saber si la propiedad está siendo ofrecida a múltiples compradores. En contextos judiciales, cuando hay indicios de fraude o simulación." },
              { q: "¿Qué datos necesito aportar?", a: "Número de partido donde está inscripto el inmueble y número de inscripción de la propiedad. Si es una unidad funcional de PH, también la unidad funcional o complementaria. Los datos son los mismos que usás para un Informe de Dominio: si ya tenés ese informe, con esos datos alcanza." },
              { q: "¿Se puede pedir en toda la Provincia?", a: "Sí, cubrimos toda la Provincia de Buenos Aires desde La Plata. El informe se emite desde el mismo RPBA y tiene validez oficial en cualquier jurisdicción provincial." },
              { q: "¿Cuál es la diferencia entre Simple y Urgente?", a: "Solo el plazo. Simple demora 7 a 10 días hábiles, Urgente 2 a 5. El contenido es idéntico." },
              { q: "¿Qué hago si el informe muestra muchas consultas?", a: "Lo primero es no avanzar con la operación sin investigar. Pedí al titular o a la otra parte una explicación de las consultas recientes. Si es una garantía de alquiler, confirmá que la propiedad no esté garantizando otros contratos vigentes. Si sos comprador, averiguá si hay boletos firmados previamente. En casos de sospecha, conviene sumar un Informe de Dominio actualizado para ver si ya hay inscripciones (embargos, anotaciones de litis) que expliquen las consultas." },
              { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás los datos del inmueble por WhatsApp, coordinamos el pago, gestionamos el informe ante el RPBA y te lo enviamos en PDF oficial. Es un informe menos conocido que el de Dominio pero igualmente disponible y útil para verificaciones patrimoniales serias." },
            ],
          },
        ]
      },
      { id: "copias", title: "Copias Registrales", desc: "Copias oficiales del Registro, declaratorias y antecedentes",
        landings: [{ id: "copias-reg", title: "Copias Registrales",
          seoTitle: "Copias Registrales en PBA | Gestor La Plata",
          pregunta: "¿Necesitás la historia completa de un inmueble?",
          tagline: "Copias Registrales",
          intro: "Accedé a la información registral completa, actual e histórica. Gestionamos copias oficiales del Registro de la Propiedad para inmuebles matriculados, no matriculados y declaratorias de herederos.",
          wa: "Hola, quiero presupuesto para Copia Registral.", waDatos: "Hola, quiero solicitar Copia Registral.", waAsesor: "Hola, consulta sobre Copia Registral.",
          datosGroups: [{ label: "Inmueble matriculado (Folio Real)", icon: "🏢", items: ["Partido / Matrícula", "Designación del bien / Nomenclatura"] }, { label: "Inmueble no matriculado", icon: "📚", items: ["Folio y año / Partido", "Designación / Medidas y linderos"] }, { label: "Declaratoria de Herederos", icon: "📜", items: ["Partido", "Número de Declaratoria y Año"] }],
          plazos: [{ tipo: "Simple", tiempo: "7 a 10 días hábiles", icon: Clock }, { tipo: "Urgente", tiempo: "2 a 5 días hábiles", icon: Zap }],
          entrega: ["Copia oficial emitida por el RPBA", "Informe detallado de la situación"],
          riesgos: [{ text: "Desconocer embargos o hipotecas ocultas.", icon: Lock }, { text: "No detectar antecedentes relevantes.", icon: Eye }, { text: "Comprar sin información histórica completa.", icon: FileWarning }, { text: "Complicaciones legales en operaciones.", icon: Gavel }],
          review: { text: "Excelente atención y profesionalismo. Calidez humana en el trato. Altamente confiable.", author: "Cliente verificado", rubro: "Particular" },
          faq: [
            { q: "¿Qué son las Copias Registrales y para qué sirven?", a: "Son copias oficiales del Registro de la Propiedad Inmueble que reproducen documentos registrales originales: asientos, matrículas, folios antiguos y declaratorias de herederos. Se usan cuando necesitás la historia registral completa de un inmueble o una sucesión: antecedentes para un estudio de títulos profundo, reconstrucción de cadena titular, verificación de actos registrales anteriores." },
            { q: "¿En qué se diferencian del Informe de Dominio?", a: "El Informe de Dominio es una síntesis actualizada de la situación del inmueble a una fecha. La Copia Registral es la reproducción literal del documento que dio origen a esa situación: el asiento completo con toda la información tal como está asentada. En estudios de títulos profundos o ante dudas sobre una inscripción puntual, la copia oficial es la fuente primaria de verdad." },
            { q: "¿Cuándo conviene pedir una Copia Registral?", a: "Cuando el Informe de Dominio deja dudas sobre un acto inscripto. Cuando un escribano pide verificar los antecedentes de una operación. Cuando se trabaja sobre inmuebles no matriculados (con Folio Cronológico antiguo) donde la información está dispersa. En sucesiones complejas, para acceder a declaratorias de herederos anteriores que no están en el Folio Real actual." },
            { q: "¿Qué datos necesito si el inmueble está matriculado?", a: "Si es un inmueble con Folio Real (matriculado): partido y matrícula. También sirve la designación del bien o la nomenclatura catastral. Con esos datos accedemos al Folio Real actual y pedimos la copia del asiento que te interese." },
            { q: "¿Y si el inmueble no está matriculado?", a: "Los inmuebles anteriores a 1979 (en la mayoría de los partidos) tienen Folio Cronológico antiguo. Ahí necesitamos: folio y año, partido, designación del bien o medidas y linderos. Reconstruir la cadena de un inmueble no matriculado requiere más trabajo de búsqueda y por eso suele tomarnos más tiempo." },
            { q: "¿Se puede pedir copia de una declaratoria de herederos?", a: "Sí. La declaratoria de herederos se inscribe en el RPBA cuando hay inmuebles en la sucesión, y podemos obtener copia oficial aportando el partido, número de declaratoria y año. Esto es útil para sucesiones nuevas sobre herederos que ya tramitaron declaratorias anteriores, o para reconstruir cadenas sucesorias." },
            { q: "¿Cuál es la vigencia de la Copia Registral?", a: "A diferencia del Informe de Dominio que caduca a los 90 días, una Copia Registral es un documento histórico: reproduce un acto pasado y no pierde validez como reproducción del documento original. Sí, si lo necesitás para verificar la situación actual, tenés que complementarlo con un Informe de Dominio vigente." },
            { q: "¿Qué diferencia hay entre Simple y Urgente?", a: "Solo el plazo. Simple: 7 a 10 días hábiles. Urgente: 2 a 5 días. En la práctica, para copias de documentos antiguos el plazo real puede ser mayor porque requieren búsqueda en archivo físico, cosa que el RPBA nos avisa al tomar el pedido." },
            { q: "¿Sirve para escriturar?", a: "Las copias registrales no reemplazan al Informe o Certificado de Dominio que el escribano requiere para escriturar. Sí complementan el trabajo de estudio de título cuando hace falta profundizar en antecedentes o verificar inscripciones no claras. Tu escribano te va a indicar si necesita copias específicas según la complejidad del título." },
            { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás los datos por WhatsApp, coordinamos el pago, gestionamos la copia ante el RPBA y te la enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires. Para trámites donde el RPBA entrega documentación física, coordinamos el envío por mensajería a tu dirección." },
          ],
        }]
      },
      { id: "investigacion", title: "Investigación y Estudio de Títulos", desc: "Rastreo de antecedentes desde cero",
        landings: [{ id: "estudio-titulo", title: "Estudio de Títulos",
          seoTitle: "Estudio de Títulos Inmobiliarios en PBA | Gestor La Plata",
          pregunta: "¿Datos incompletos? Nosotros rastreamos todo.",
          tagline: "Investigación y Estudio de Títulos Registrales",
          intro: "¿No tenés escritura o la información está incompleta? Nos especializamos en rastrear antecedentes desde cero para reconstruir la historia legal de la propiedad y darte certeza jurídica.",
          wa: "Hola, quiero investigar antecedentes de un inmueble.", waDatos: "Hola, envío datos mínimos para investigación.", waAsesor: "Hola, tengo un caso difícil de estudio de título.",
          datos: ["Dirección exacta del inmueble", "Algún impuesto (ARBA) o partida", "Datos de papeles viejos o informes antiguos", "Cualquier referencia que tengas"],
          plazos: [{ tipo: "Variable", tiempo: "Según cada caso", icon: Clock }],
          entrega: ["Legajo PDF con diagnóstico inmobiliario completo", "Identificación actual del inmueble", "Copias de respaldo encontradas", "Conclusión profesional sobre aptitud para operar"],
          riesgos: [{ text: "Informes negativos por datos incorrectos.", icon: FileWarning }, { text: "Frenos en la escritura por inscripciones pendientes.", icon: Ban }, { text: "Base incompleta para juicio de Usucapión.", icon: Gavel }],
          review: { text: "Si existieran más estrellas así lo haría. Rápido, eficaz y buena onda ante todo.", author: "Camila Sicco", rubro: "Particular" },
          faq: [
            { q: "¿Qué es el Estudio de Títulos?", a: "Es una investigación profunda de la historia registral de un inmueble para determinar si el título es perfecto, observable o con defectos. A diferencia del Informe de Dominio (que muestra la situación actual), el Estudio de Títulos reconstruye la cadena completa de actos desde hace décadas: quiénes fueron los titulares, qué actos se inscribieron, si hay cesiones, donaciones, sucesiones intermedias, y si todo el recorrido es jurídicamente sólido." },
            { q: "¿Cuándo conviene hacer un Estudio de Títulos?", a: "Antes de comprar una propiedad, sobre todo si hay indicios de complejidad: inmuebles heredados con varios causantes, propiedades con boletos antiguos, inmuebles sin escritura, casos donde el vendedor no tiene toda la documentación en orden. También es clave en juicios de usucapión, donde hay que reconstruir la historia del inmueble desde el origen." },
            { q: "¿Qué datos mínimos necesito aportar?", a: "Sirve cualquier referencia: dirección exacta, partida de ARBA, algún impuesto, informes antiguos, papeles viejos del inmueble. Nos especializamos en casos con datos fragmentarios: cuanto menos tengas, más valor agrega el trabajo de investigación." },
            { q: "¿Qué me entrega al finalizar?", a: "Un legajo PDF con diagnóstico inmobiliario completo: identificación actualizada del inmueble, cadena de titularidad reconstruida, copias de respaldo de los actos encontrados, análisis de inscripciones pendientes o irregulares, y conclusión profesional sobre la aptitud del título para operar. Si hay problemas, te indicamos qué pasos dar para subsanarlos." },
            { q: "¿Cuánto tarda?", a: "Depende de la complejidad del caso. Un estudio sobre un inmueble matriculado con documentación completa puede resolverse en 10-15 días hábiles. Un caso de inmueble no matriculado con datos fragmentarios, o una cadena con varias sucesiones, puede llevar 30 días o más. Al recibir los datos te damos un plazo estimado específico para tu caso." },
            { q: "¿Sirve para un juicio de usucapión?", a: "Sí. El Estudio de Títulos es uno de los pilares para iniciar un juicio de usucapión: permite identificar al titular registral actual (demandado), reconstruir si hubo sucesiones intermedias que complican la legitimación pasiva, y documentar la ausencia de actos del titular sobre el inmueble durante el período de prescripción. Tu abogado de usucapión va a necesitar este trabajo como base." },
            { q: "¿Qué pasa si el título tiene defectos?", a: "El estudio los identifica y te damos un diagnóstico. Algunos defectos son subsanables con trámites administrativos (completar inscripciones pendientes, rectificar medidas, inscribir declaratorias atrasadas). Otros son más complejos y requieren acción judicial. Tener el diagnóstico antes de comprar te permite negociar la baja de precio, pedir al vendedor que subsane, o directamente no avanzar." },
            { q: "¿Se puede hacer a distancia?", a: "Sí, cubrimos toda la Provincia de Buenos Aires desde La Plata. Coordinamos por WhatsApp, vos nos pasás toda la documentación que tengas, y el trabajo de investigación lo hacemos nosotros con los contactos y accesos al RPBA y archivos provinciales. La entrega final es un legajo PDF." },
            { q: "¿Por qué no me alcanza con el Informe de Dominio?", a: "El Informe de Dominio es una foto actual: te dice quién figura hoy como titular y qué gravámenes hay inscriptos. Pero no te dice si los actos anteriores son sólidos. Un inmueble puede tener Informe de Dominio \"limpio\" pero una cadena con defectos subyacentes que expliquen por qué el vendedor vende barato o por qué el inmueble no se pudo operar antes. El Estudio de Títulos va más profundo." },
            { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás los datos por WhatsApp, coordinamos el pago, gestionamos la copia ante el RPBA y te la enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires. Para trámites donde el RPBA entrega documentación física, coordinamos el envío por mensajería a tu dirección." },
          ],
        }]
      },
    ]
  },
  { id: "arba", icon: Building2, title: "ARBA y Catastro", scope: "PBA", desc: "Antecedentes catastrales, copias de plano, valuaciones y mesa de entrada", color: "#3B6B8A",
    subs: [
      { id: "plancheta", title: "Plancheta Catastral y Cédulas", desc: "Documentación gráfica y administrativa ante ARBA", landings: [{ id: "plancheta-l", title: "Plancheta Catastral",
        seoTitle: "Plancheta Catastral ARBA | Gestor La Plata",
        pregunta: "¿Cuánto mide tu lote y cuáles son sus límites?",
        tagline: "Plancheta Catastral y Cédulas",
        intro: "Obtené la información técnica oficial de tu inmueble: croquis del lote, superficies declaradas y antecedentes catastrales. Gestionamos la documentación ante ARBA de forma rápida y digital.",
        wa: "Hola, quiero solicitar Plancheta Catastral.", waDatos: "Hola, envío datos para Plancheta Catastral.", waAsesor: "Hola, consulta sobre documentación catastral.",
        datos: ["Número de Partida Inmobiliaria", "Nomenclatura Catastral completa", "O dirección exacta (nosotros localizamos)"],
        plazos: [{ tipo: "Estándar", tiempo: "24 a 96 hs hábiles", icon: Clock }],
        entrega: ["Plancheta Catastral: croquis oficial del lote", "Cédula Parcelaria: ubicación y superficies", "Informe de Antecedente Catastral"],
        riesgos: [], review: null,
        faq: [
          { q: "¿Qué es la Plancheta Catastral?", a: "La Plancheta Catastral es un documento oficial emitido por ARBA (Agencia de Recaudación de la Provincia de Buenos Aires) que contiene el croquis oficial del lote con sus medidas lineales, superficies declaradas, linderos y nomenclatura catastral. Es la información técnica básica del inmueble según el registro catastral provincial, distinta de la información registral del RPBA." },
          { q: "¿Para qué sirve la Plancheta?", a: "Para cualquier trámite donde necesites conocer las medidas y linderos oficiales del lote: trabajos de arquitectura y construcción, estudios de factibilidad para subdivisiones o unificaciones, trámites de habilitación comercial que requieren superficie del local, operaciones inmobiliarias donde hay que verificar si la superficie declarada coincide con la realidad. Es la base gráfica de cualquier trabajo profesional sobre el inmueble." },
          { q: "¿Qué diferencia hay entre Plancheta y Cédula Parcelaria?", a: "La Plancheta es el croquis gráfico del lote con medidas. La Cédula Parcelaria es un documento complementario que incluye ubicación, superficies declaradas y datos identificatorios. Las dos se piden juntas habitualmente porque se complementan: la Plancheta para ver las medidas, la Cédula para tener los datos registrados. Según el trámite, puede pedirte una o ambas." },
          { q: "¿Qué es el Antecedente Catastral?", a: "Es el informe histórico de los movimientos catastrales del inmueble: subdivisiones, unificaciones, modificaciones de superficie, cambios de nomenclatura. Es útil cuando trabajás sobre un inmueble que tuvo historia catastral (loteos, subdivisiones de PH) y querés entender cómo llegó a su configuración actual." },
          { q: "¿Qué datos necesito aportar?", a: "El óptimo es Partida Inmobiliaria (PBA) o Nomenclatura Catastral completa. Si no tenés esos datos, con la dirección exacta del inmueble podemos localizarlo en los sistemas de ARBA. Los profesionales (arquitectos, agrimensores) habitualmente ya tienen la nomenclatura; los particulares suelen traer solo la partida." },
          { q: "¿Cuánto tarda?", a: "El trámite estándar lo resolvemos en 24 a 96 horas hábiles. ARBA emite la documentación digitalmente y la entrega es rápida. Si hay antecedentes catastrales complejos o datos fragmentarios que requieren investigación previa, puede extenderse, pero te avisamos desde el primer contacto si vemos que el caso requiere más tiempo." },
          { q: "¿La información de la Plancheta es igual a la del Título de Propiedad?", a: "Puede haber diferencias. El título refleja lo que se escrituró. La Plancheta refleja lo que está en el catastro de ARBA. Cuando hubo modificaciones en el inmueble (ampliaciones no declaradas, subdivisiones, mensuras nuevas) la información puede divergir. Detectar estas diferencias antes de operar es importante para evitar problemas en la escritura." },
          { q: "¿Puedo pedir Plancheta de un inmueble que no es mío?", a: "Sí, la información catastral es pública. Podés pedir Plancheta de cualquier inmueble aportando los datos mínimos (partida o nomenclatura). Esto habilita el uso del documento en contextos de due diligence antes de comprar, estudios profesionales sobre linderos, verificación de medidas en operaciones inmobiliarias." },
          { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás la partida inmobiliaria o dirección por WhatsApp, coordinamos el pago, gestionamos la documentación ante ARBA y te la enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires desde La Plata. Si sos agrimensor o arquitecto con trabajo recurrente, trabajamos con tarifas diferenciadas." },
        ],
        }] },
      { id: "plano", title: "Copia de Plano de Mensura / PH", desc: "Lámina certificada en formato papel", landings: [{ id: "plano-l", title: "Copia de Plano",
        seoTitle: "Copia de Plano de Mensura y PH | Gestor La Plata",
        pregunta: "¿Necesitás el plano oficial de tu propiedad?",
        tagline: "Copia de Plano de Mensura y PH (Certificada)",
        intro: "Accedé al antecedente legal y técnico de tu lote o edificio. Gestionamos láminas certificadas por ARBA en formato papel, tanto planos de mensura como de propiedad horizontal.",
        wa: "Hola, necesito copia de plano.", waDatos: "Hola, envío datos para copia de plano.", waAsesor: "Hola, consulta sobre plano de mi propiedad.",
        datos: ["Número de Plano (ej: 45-12-82)", "Nomenclatura Catastral / Partida Inmobiliaria", "Si no tenés el número, investigamos por vos"],
        plazos: [{ tipo: "Estándar", tiempo: "7 a 15 días hábiles", icon: Clock }],
        entrega: ["Plano de Mensura (Tierra) / PH", "Lámina certificada en formato papel", "Envío por mensajería"],
        riesgos: [], review: null,
        faq: [
          { q: "¿Qué es la Copia de Plano de Mensura?", a: "Es la reproducción certificada por ARBA del plano de mensura registrado sobre un inmueble. El plano de mensura es el documento técnico firmado por un agrimensor matriculado que define oficialmente las medidas, superficies y linderos del lote. La copia de plano es la lámina oficial con valor legal en formato papel, usada para trámites profesionales, operaciones inmobiliarias y procesos judiciales." },
          { q: "¿Y la Copia de Plano de PH?", a: "Es la misma idea pero aplicada a propiedades horizontales (edificios, condominios, lotes en block de PH). El plano de PH define la división del edificio en unidades funcionales y complementarias, con los porcentuales de cada unidad sobre el total. Se usa para operaciones sobre unidades de PH, modificaciones del reglamento, o verificación de la configuración registrada." },
          { q: "¿Para qué sirve tener la Copia?", a: "Para trabajos profesionales (arquitectos, agrimensores, ingenieros) que necesitan la base técnica oficial. Para operaciones inmobiliarias donde hay dudas sobre medidas. Para juicios donde se discute superficie o linderos. Para trámites ante municipios o ARBA que requieren el plano certificado como respaldo técnico." },
          { q: "¿Qué datos necesito aportar?", a: "Lo ideal es el número de plano, que tiene formato partido-número-año (ejemplo: 45-12-82). Si no lo tenés, podemos investigar a partir de la nomenclatura catastral o la partida inmobiliaria. En algunos casos antiguos, localizar el plano requiere búsqueda adicional en los archivos de ARBA, lo cual extiende el plazo." },
          { q: "¿En qué formato se entrega?", a: "Se entrega como lámina certificada en formato papel, con el sello oficial de ARBA. Por la naturaleza del documento (plano de gran tamaño) la entrega no es digital sino física: te lo enviamos por mensajería a tu domicilio en La Plata o coordinamos envío al interior de PBA. Cuando el trámite lo permite, también entregamos copia digital complementaria." },
          { q: "¿Cuánto tarda?", a: "El plazo estándar es de 7 a 15 días hábiles. Depende de si ARBA tiene el plano digitalizado (más rápido) o requiere búsqueda en archivo físico (más tiempo). Planos de décadas recientes suelen estar digitalizados; planos antiguos (pre-años 90) requieren búsqueda manual." },
          { q: "¿Qué diferencia hay entre Plano de Mensura y Plancheta?", a: "La Plancheta es un croquis informativo con las medidas actuales del lote según el catastro. El Plano de Mensura es el documento técnico profesional firmado por el agrimensor que originó esas medidas. El plano es la fuente (documento profesional con firma técnica), la plancheta es el derivado informativo. Para trabajos profesionales se usa el plano; para trámites administrativos básicos, la plancheta alcanza." },
          { q: "¿Sirve para modificaciones posteriores del inmueble?", a: "Sí, es la base técnica para cualquier modificación: subdivisiones, unificaciones, ampliaciones, mensuras actualizadas. Los agrimensores que van a trabajar sobre el inmueble necesitan la copia de plano vigente como punto de partida de su trabajo. Gestionarla antes de contratar al profesional le ahorra tiempo al trabajo técnico." },
          { q: "¿Puedo pedirla de un inmueble que no es mío?", a: "Sí. Los planos registrados en ARBA son información pública accesible con los datos del inmueble. Se puede usar en due diligence previa a compra, análisis de linderos en conflictos vecinales, o cualquier verificación técnica profesional." },
          { q: "¿Cubren toda la Provincia de Buenos Aires?", a: "Sí, trabajamos con planos de los 135 partidos de PBA desde nuestra oficina en La Plata. Nos pasás los datos por WhatsApp, coordinamos el pago, gestionamos ante ARBA y te enviamos la lámina certificada. Si sos agrimensor o arquitecto con trabajo recurrente, trabajamos con tarifas diferenciadas." },
        ],
        }] },
      { id: "valuacion", title: "Certificado de Valuación Fiscal", desc: "Valor impositivo para sucesiones y escrituración", landings: [{ id: "valuacion-l", title: "Valuación Fiscal",
        seoTitle: "Certificado de Valuación Fiscal ARBA | Gestor La Plata",
        pregunta: "¿Cuánto vale tu propiedad para el Estado?",
        tagline: "Certificado de Valuación Fiscal",
        intro: "Acreditá el valor impositivo oficial de tu propiedad ante ARBA. Indispensable para sucesiones, divorcios, escrituraciones y trámites jubilatorios. Lo gestionamos en 24 a 48 horas.",
        wa: "Hola, quiero Valuación Fiscal.", waDatos: "Hola, envío partida para Valuación Fiscal.", waAsesor: "Hola, consulta sobre valuación fiscal.",
        datos: ["Número de Partida Inmobiliaria (PBA)", "Nomenclatura Catastral completa"],
        plazos: [{ tipo: "Estándar", tiempo: "24 a 48 hs hábiles", icon: Clock }],
        entrega: ["Documentación oficial"],
        riesgos: [], review: null,
        faq: [
          { q: "¿Qué es el Certificado de Valuación Fiscal?", a: "Es un documento oficial emitido por ARBA que acredita el valor fiscal de un inmueble: el valor impositivo asignado por el Estado provincial a esa propiedad. Es un dato clave para trámites donde hay que computar el valor del inmueble: sucesiones, divorcios, escrituraciones con escala fiscal, trámites jubilatorios o de pensiones, declaraciones juradas patrimoniales." },
          { q: "¿Es el mismo valor que el valor de mercado?", a: "No. El valor fiscal suele ser inferior al valor de mercado (a veces significativamente). Es una valuación administrativa que ARBA usa para calcular impuestos inmobiliarios. El valor de mercado es lo que se pagaría por el inmueble en una operación real y depende de oferta, demanda, estado, zona. Para trámites se usa el valor fiscal; para operaciones comerciales, el valor de mercado." },
          { q: "¿Para qué sirve en una sucesión?", a: "Es uno de los documentos base para calcular el impuesto a la transmisión gratuita de bienes (cuando aplica) y para el inventario sucesorio. Los abogados sucesorios lo piden al inicio para que los escribanos puedan trabajar con el valor oficial. En algunas jurisdicciones es lo que permite avanzar con la declaratoria de herederos o con la inscripción de la declaratoria sobre los inmuebles." },
          { q: "¿Para qué sirve en un divorcio?", a: "En la liquidación de la sociedad conyugal, para establecer el valor de los bienes inmuebles que forman parte del acervo común. Si bien las partes pueden acordar tasaciones de mercado, la valuación fiscal es el piso oficial y lo que habitualmente se usa en convenios para evitar discusiones." },
          { q: "¿Para qué sirve en una escrituración?", a: "Algunos gravámenes vinculados a la escritura (como impuestos provinciales o municipales) se calculan sobre el valor fiscal. Los escribanos piden el certificado para liquidar correctamente los tributos al momento de escriturar. En operaciones donde el valor de venta es menor al valor fiscal, es la valuación fiscal la que se toma como base imponible." },
          { q: "¿Cuánto tarda?", a: "El trámite estándar lo resolvemos en 24 a 48 horas hábiles. Es uno de los trámites más rápidos de ARBA. Una vez pedido, el certificado se emite digitalmente y te lo enviamos en PDF oficial." },
          { q: "¿Qué datos necesito aportar?", a: "Partida Inmobiliaria de PBA o Nomenclatura Catastral completa. Con cualquiera de los dos accedemos al sistema de ARBA y pedimos el certificado. Si solo tenés la dirección, podemos localizar la partida a partir de ahí, lo que agrega un día hábil al trámite." },
          { q: "¿Cuál es la vigencia del certificado?", a: "Depende del trámite para el cual lo usás. Para escrituraciones, suele requerirse actualizado al año en curso. Para sucesiones o juicios, el juez o escribano te va a indicar si acepta un certificado de un año anterior o si necesita actualizado. Lo recomendable es pedirlo cerca de la fecha de uso." },
          { q: "¿Puedo pedirlo de un inmueble que no es mío?", a: "Sí, los datos de valuación fiscal son públicos. Es útil para due diligence antes de comprar, análisis comparativos, o verificaciones en contextos legales o comerciales." },
          { q: "¿El trámite es 100% digital?", a: "Sí. Nos pasás la partida por WhatsApp, coordinamos el pago, gestionamos el certificado ante ARBA y te lo enviamos en PDF oficial. Cubrimos toda la Provincia de Buenos Aires desde La Plata. Para escribanos y profesionales con uso recurrente, trabajamos con tarifas diferenciadas." },
        ],
        }] },
      { id: "agrimensores", title: "Mesa de Entrada para Agrimensores", desc: "Ingreso, seguimiento y retiro", landings: [{ id: "agrimensores-l", title: "Gestión para Agrimensores",
        seoTitle: "Gestoría para Agrimensores en La Plata | Gestor La Plata",
        pregunta: "¿Sos agrimensor y necesitás delegar la oficina?",
        tagline: "Mesa de Entrada para Agrimensores",
        intro: "Delegá la logística y ganá tiempo de campo. Somos tu nexo profesional ante la Dirección de Catastro: ingresamos, seguimos y retiramos tus trámites por vos.",
        wa: "Hola, soy Agrimensor y quiero delegar trámites.", waDatos: "Hola, soy Agrimensor. Necesito ingresar un trámite.", waAsesor: "Hola, soy profesional. Consulta por gestión.",
        datos: ["Documentación a ingresar", "Datos del expediente (si existe)", "Tipo de trámite y urgencia"],
        plazos: [{ tipo: "Variable", tiempo: "Según complejidad", icon: Clock }],
        entrega: ["Ingreso de documentación en mesa de entrada", "Seguimiento activo del expediente", "Diligenciamiento de reingresos", "Retiro de trámites finalizados"],
        riesgos: [], review: null,
        faq: [],
        }] },
    ]
  },
  { id: "actas", icon: ScrollText, title: "Actas e Inscripciones", scope: "PBA", desc: "Nacimiento, matrimonio, defunción, apostilla y Ley 22.172", color: "#3B6B8A",
    subs: [
      { id: "actas-sub", title: "Actas de Registro Civil", desc: "Partidas en toda la Provincia", landings: [{ id: "actas-l", title: "Búsqueda de Actas",
        seoTitle: "Actas de Nacimiento, Matrimonio y Defunción en PBA | Gestor La Plata",
        pregunta: "¿Necesitás un acta y el sistema online no te la da?",
        tagline: "Búsqueda de Actas en Toda la Provincia",
        intro: "Gestionamos la obtención y búsqueda presencial de actas de nacimiento, matrimonio y defunción en la Casa Central del Registro en La Plata, donde están los libros físicos de toda la provincia.",
        wa: "Hola, necesito un acta de la Provincia.", waDatos: "Hola, envío datos para solicitar un acta.", waAsesor: "Hola, consulta sobre un acta.",
        datosGroups: [{ label: "Con datos precisos (Urgencias)", icon: "🚀", items: ["Foto de acta anterior, o;", "Tomo, Folio, Año y Delegación", "Fecha exacta del hecho"] }, { label: "Sin datos (Servicio de Búsqueda)", icon: "🔍", items: ["Nombre y Apellido completo", "Rango de años aproximado", "Localidad o Partido", "DNI, nombres de padres o referencia útil"] }],
        plazos: [{ tipo: "Simple (con datos)", tiempo: "3 a 5 días hábiles", icon: Clock }, { tipo: "Exprés (con datos)", tiempo: "24 hs", icon: Zap }, { tipo: "Búsqueda (sin datos)", tiempo: "3 a 5 días hábiles", icon: Search }],
        entrega: ["Acta original digitalizada", "Apta para apostillar o presentar en consulados"],
        riesgos: [], review: { text: "Rapidísimo, en 2 días tenía actas que buscaba hace más de 6 meses. De confianza absoluta!", author: "Erci Mungiardo", rubro: "Particular" },
        faq: [
          { q: "¿Qué actas del Registro Civil gestionan?", a: "Actas de nacimiento, matrimonio y defunción de cualquier partido de la Provincia de Buenos Aires. Trabajamos con la Casa Central del Registro de las Personas en La Plata, donde están los libros físicos originales de toda la provincia, lo que nos permite obtener actas que el sistema online no devuelve o que requieren búsqueda manual." },
          { q: "¿En qué casos el sistema online no da el acta?", a: "Casos típicos: libros antiguos no digitalizados, inscripciones con datos incorrectos en el sistema (nombre mal cargado, fecha errónea), delegaciones locales sin conexión digital completa, inscripciones parciales o con enmiendas, actas con daños o tachaduras que el sistema no puede procesar automáticamente. En todos estos casos la búsqueda presencial en los libros originales es la solución." },
          { q: "¿Qué diferencia hay entre \"con datos\" y \"sin datos\"?", a: "Con datos: conocés tomo, folio, año y delegación del acta, o tenés foto de un acta anterior. Es el caso más rápido. Sin datos: solo conocés el nombre, una fecha aproximada y una localidad. En este caso hacemos búsqueda presencial en los libros hasta localizar el acta. Es un servicio específico (Búsqueda de Actas) con tarifa distinta al acta directa." },
          { q: "¿Qué plazos manejan?", a: "Con datos: Simple 3 a 5 días hábiles, Exprés 24 horas. Sin datos (búsqueda): 3 a 5 días hábiles desde que arrancamos la búsqueda presencial. Los plazos pueden extenderse si el acta está en un libro con problemas (daños, archivado irregular, dudas de identificación) lo que avisamos al momento." },
          { q: "¿El acta que entregan es original u oficial?", a: "Es un acta original digitalizada: el Registro emite el acta oficial con firma y sello, y nosotros te la entregamos en PDF. Tiene la misma validez legal que si la retirás presencialmente. Si necesitás una copia física, también la coordinamos por mensajería." },
          { q: "¿Sirve para apostillar?", a: "Sí. El acta oficial del Registro es apta para apostillarse o legalizarse para uso en el exterior. De hecho, si necesitás apostillar un acta, podemos hacer los dos trámites encadenados (primero obtener el acta, después apostillarla) como un paquete." },
          { q: "¿Sirven para trámites consulares?", a: "Sí. Las actas oficiales del Registro de las Personas de PBA son aptas para presentar en consulados extranjeros, en trámites de ciudadanía italiana, española, portuguesa, francesa, etc. Si el consulado requiere apostilla, lo coordinamos." },
          { q: "¿Qué datos ayudan en una búsqueda sin datos precisos?", a: "Nombre y apellido completos, rango aproximado de años (mientras más acotado, mejor), localidad o partido donde ocurrió el hecho. Datos adicionales que ayudan mucho: DNI de la persona, nombres de padres (para actas de nacimiento), nombre del cónyuge (para matrimonio), profesión, cualquier referencia documental que tengas. Cuanto más información, más rápida y certera la búsqueda." },
          { q: "¿Hacen búsquedas en partidos del interior de PBA?", a: "Sí. La Casa Central del Registro en La Plata centraliza libros de los 135 partidos de la Provincia. Por eso podemos buscar actas que originalmente se inscribieron en Mar del Plata, Bahía Blanca, Junín, Pergamino o cualquier otro partido, sin necesidad de que te traslades." },
          { q: "¿El trámite es 100% digital?", a: "Sí. Coordinamos por WhatsApp, nos mandás los datos del acta o de la persona a buscar, coordinamos el pago, hacemos la gestión presencial en La Plata y te enviamos el acta digitalizada en PDF oficial. Si necesitás copia física o apostilla, también lo coordinamos." },
        ],
      }] },
      { id: "divorcio", title: "Inscripción de Divorcio (Ley 22.172)", desc: "Sentencias de otras provincias", landings: [{ id: "divorcio-l", title: "Inscripción de Divorcio",
        seoTitle: "Inscripción de Divorcio Ley 22.172 en PBA | Gestor La Plata",
        pregunta: "¿Te divorciaste en otra provincia pero te casaste acá?",
        tagline: "Inscripción de Divorcio – Ley 22.172",
        intro: "Si te divorciaste en CABA o cualquier otra provincia pero te casaste en territorio bonaerense, inscribimos tu sentencia ante el Registro de las Personas de La Plata para que sea legalmente válida.",
        wa: "Hola, necesito inscribir divorcio por Ley 22.172.", waDatos: "Hola, envío documentación para inscripción de divorcio.", waAsesor: "Hola, consulta sobre inscripción de divorcio.",
        datos: ["Testimonio de Sentencia con sello legalizado", "Nota de Abogado matriculado en PBA (Art. 8)", "JUS Previsional (Ley 10.268)", "Si no tenés abogado en PBA, nosotros proveemos firma y JUS"],
        plazos: [{ tipo: "Express", tiempo: "7 días hábiles", icon: Zap }, { tipo: "Urgente", tiempo: "15 días hábiles", icon: Timer }, { tipo: "Simple", tiempo: "30 días hábiles", icon: Clock }],
        entrega: ["Inscripción registrada", "Partida de Matrimonio con Nota Marginal de Divorcio"],
        riesgos: [], review: null,
        faq: [
          { q: "¿Qué es la inscripción de divorcio por Ley 22.172?", a: "Es el trámite mediante el cual una sentencia de divorcio dictada en una jurisdicción distinta (CABA u otra provincia) se inscribe en el Registro de las Personas de la Provincia de Buenos Aires, para que tenga efectos legales sobre el acta de matrimonio originalmente inscripta en PBA. La Ley 22.172 es la normativa nacional que regula la comunicación de actos jurisdiccionales entre jurisdicciones." },
          { q: "¿Cuándo necesito hacer este trámite?", a: "Si te casaste en territorio bonaerense (tu acta de matrimonio está inscripta en PBA) pero te divorciaste en otra provincia o en CABA. Sin la inscripción del divorcio sobre el acta original, en los registros de PBA seguís figurando casado, lo que afecta trámites como nuevo matrimonio, escrituraciones, ciudadanías y cualquier gestión donde se consulte tu estado civil en PBA." },
          { q: "¿Qué pasa si no inscribo el divorcio en PBA?", a: "Para los registros provinciales seguís figurando casado con la persona anterior. Eso impide volver a casarte en PBA (porque figurás casado), puede generar problemas en escrituras donde se requiere acreditar estado civil, y en trámites de ciudadanía (italiana, española) donde se verifica el acta de matrimonio, puede frenar el expediente." },
          { q: "¿Qué documentación necesito?", a: "Testimonio de sentencia de divorcio con sello de legalización (lo emite el juzgado que dictó el divorcio), nota de abogado matriculado en PBA en los términos del Art. 8 de la Ley 22.172, y JUS previsional (Ley 10.268). Si no tenés abogado matriculado en PBA, nosotros coordinamos la firma y el JUS, así no tenés que contratar un profesional adicional." },
          { q: "¿Cuánto tarda?", a: "Depende de la modalidad elegida. Express: 7 días hábiles. Urgente: 15 días. Simple: 30 días. El contenido del trámite es el mismo, solo cambia la prioridad. Si tenés una nueva boda programada, un trámite de ciudadanía en curso o una escritura con fecha, conviene ir por el Express. Si no hay urgencia, el Simple alcanza." },
          { q: "¿Qué recibo al finalizar?", a: "La inscripción del divorcio queda registrada sobre tu acta de matrimonio de PBA, y te entregamos la partida de matrimonio con la nota marginal de divorcio. A partir de ese momento, cualquier consulta sobre tu estado civil en PBA va a reflejar correctamente que estás divorciado." },
          { q: "¿Sirve para volver a casarme?", a: "Sí. Una vez inscripto el divorcio, podés volver a casarte en PBA o en cualquier otra jurisdicción sin impedimentos. Si ya tenés fecha de matrimonio programada, coordinamos el trámite con el plazo adecuado para que llegue inscripto antes de la fecha." },
          { q: "¿Sirve para ciudadanía italiana/española/europea?", a: "Sí. Los consulados verifican tu estado civil a través del acta de matrimonio. Si te divorciaste en otra provincia y no inscribiste en PBA, el consulado va a encontrar el acta sin la nota marginal y puede frenar el expediente. Inscribir el divorcio antes de presentar el trámite de ciudadanía evita ese bloqueo." },
          { q: "¿Puedo hacer el trámite si estoy en el exterior?", a: "Sí. La coordinación es 100% digital por WhatsApp. Nos mandás la sentencia escaneada, coordinamos el pago, tramitamos la firma del abogado matriculado (si no tenés), presentamos en el Registro y te enviamos la partida con nota marginal en PDF. Muchos clientes hacen este trámite desde España, Italia o EE.UU. durante su proceso de ciudadanía." },
          { q: "¿El trámite es 100% digital?", a: "Sí, salvo el testimonio original de sentencia que tiene que llegar físicamente al Registro al momento de inscribir. Podés enviarlo por mensajería o coordinarlo con nosotros. El resto del trámite (abogado, JUS, presentación, seguimiento, recepción del acta con nota marginal) es digital." },
        ],
        }] },
      { id: "apostilla", title: "Apostilla de la Haya", desc: "Validación para el exterior", landings: [{ id: "apostilla-l", title: "Apostilla de la Haya",
        seoTitle: "Apostilla de la Haya y Legalizaciones | Gestor La Plata",
        pregunta: "¿Tus documentos necesitan validez internacional?",
        tagline: "Legalizaciones y Apostilla de la Haya",
        intro: "Hacé que tus documentos sean válidos en todo el mundo. Gestionamos la Apostilla de la Haya y legalizaciones para actas, títulos educativos y documentos notariales. Indispensable para ciudadanías, estudios o trabajo en el exterior.",
        wa: "Hola, necesito apostillar un documento.", waDatos: "Hola, envío documento para apostillar.", waAsesor: "Hola, duda sobre si mi documento está listo para apostillar.",
        datos: ["Actas de Registro Civil (nacimiento, matrimonio, defunción)", "Títulos y certificaciones educativas", "Sentencias y actas judiciales", "Documentos notariales (poderes, escrituras)"],
        plazos: [{ tipo: "Express", tiempo: "24 hs", icon: Zap }, { tipo: "Estándar", tiempo: "10 a 15 días hábiles", icon: Clock }],
        entrega: ["Documentación oficial"],
        riesgos: [], review: null,
        faq: [
          { q: "¿Qué es la Apostilla de la Haya?", a: "Es una certificación que valida la firma y sello del funcionario que emitió un documento público, para que ese documento tenga validez legal en cualquier país firmante del Convenio de la Haya de 1961. Argentina es firmante, por lo que cualquier documento argentino apostillado es reconocido directamente en más de 120 países sin necesidad de legalizaciones adicionales en consulados." },
          { q: "¿Para qué se usa habitualmente?", a: "Ciudadanías europeas (italiana, española, portuguesa, francesa), estudios en el exterior (títulos educativos apostillados), trabajo afuera (diplomas y certificados laborales), trámites migratorios, validación de poderes y escrituras notariales para operar en otros países, presentación de sentencias judiciales argentinas en el exterior." },
          { q: "¿Qué documentos se pueden apostillar?", a: "Actas del Registro Civil (nacimiento, matrimonio, defunción), títulos y certificaciones educativas (primarios, secundarios, universitarios, analíticos), sentencias y actas judiciales, documentos notariales (poderes, escrituras, certificaciones de firma). En general cualquier documento público argentino con firma de funcionario registrado." },
          { q: "¿Cuál es la diferencia entre apostilla y legalización?", a: "La apostilla es el sistema simplificado del Convenio de la Haya y sirve para los más de 120 países firmantes. La legalización tradicional (más compleja) se usa para países no firmantes: requiere certificaciones en cancillería argentina y luego en el consulado del país de destino. Para países Haya, la apostilla reemplaza todo ese proceso con un solo sello." },
          { q: "¿Cuánto tarda?", a: "Express: 24 horas. Estándar: 10 a 15 días hábiles. Si tenés pasaje sacado o turno en consulado, pasanos las fechas y te armamos el cronograma para que llegue a tiempo. Para trámites con plazos ajustados trabajamos habitualmente con el Express." },
          { q: "¿Qué pasa si el país de destino no está en el Convenio de la Haya?", a: "Hay que ir por legalización consular tradicional, que es un circuito distinto y más largo. Países como EAU, Vietnam o algunos países africanos no son firmantes Haya. En esos casos, el documento se legaliza primero en Cancillería argentina y después en el consulado del país de destino. Consultanos el país específico y te indicamos el circuito correcto." },
          { q: "¿Sirve la apostilla para siempre?", a: "Sí, la apostilla no caduca. Una vez apostillado el documento, la validez es permanente para uso en el extranjero. Lo que puede caducar es el documento subyacente (por ejemplo, un poder con vigencia limitada por el acto que autoriza)." },
          { q: "¿Puedo coordinar el trámite desde el exterior?", a: "Sí. Si ya vivís afuera y necesitás apostillar un documento argentino (típico caso de ciudadanías que piden actas del país de origen), coordinamos todo por WhatsApp. Nos enviás los documentos por mensajería o coordinamos que los retire un familiar, hacemos la apostilla y te los enviamos apostillados por courier internacional al país donde estés." },
        ],
        }] },
    ]
  },
  { id: "habilitaciones", icon: Store, title: "Habilitaciones Comerciales", scope: "LP", desc: "Altas, bajas, transferencias, cambios de rubro y regularización", color: "#F4A261", derivaA: "https://habilitacioneslaplata.com/",
    subs: [
      { id: "alta", title: "Alta de Habilitación y Factibilidad", desc: "Gestión completa para nuevos comercios", landings: [{ id: "alta-l", title: "Alta de Habilitación",
        seoTitle: "Habilitación Comercial en La Plata | Gestor La Plata",
        derivaA: "https://habilitacioneslaplata.com/",
        pregunta: "¿Vas a abrir un local? No firmes sin consultarnos.",
        tagline: "Alta de Habilitación y Factibilidad",
        intro: "Asegurá tu inversión desde el primer día. Gestionamos la habilitación comercial integral en La Plata: análisis de zonificación, factibilidad en 24 hs, armado de legajo y seguimiento hasta el cartón final.",
        wa: "Hola, presupuesto para Habilitación Comercial.", waDatos: "Hola, envío datos del local para habilitación.", waAsesor: "Hola, consulta técnica sobre habilitación de local.",
        datosGroups: [{ label: "Datos del Inmueble", icon: "🏢", items: ["Dirección exacta (Calle y número)", "Partida Inmobiliaria"] }, { label: "Datos de la Actividad", icon: "💼", items: ["Rubro principal y anexos", "Superficie aproximada del local"] }, { label: "Documentación base", icon: "📄", items: ["¿Tiene planos de obra aprobados?", "¿Contrato de alquiler o propietario?"] }],
        plazos: [{ tipo: "Factibilidad", tiempo: "24 horas", icon: Zap }, { tipo: "Gestión de Alta", tiempo: "Según inspección municipal", icon: Clock }],
        entrega: ["Cartón de Habilitación oficial", "Informe CERPROSA", "Libro de actas", "Asesoramiento post-habilitación"],
        riesgos: [{ text: "Clausura inmediata del local.", icon: Ban }, { text: "Multas que superan el costo del trámite.", icon: CircleDollarSign }, { text: "Sin cobertura de seguro ante siniestros.", icon: ShieldAlert }, { text: "Responsabilidad civil con patrimonio personal.", icon: Gavel }],
        review: { text: "Superó ampliamente nuestras expectativas. Confiable, eficiente, empático y profesional.", author: "Keila Moreno", rubro: "Particular" },
        faq: [
          { q: "¿Qué es una habilitación comercial y por qué es obligatoria?", a: "La habilitación comercial es el permiso que otorga el municipio para que un local pueda funcionar legalmente. En el Partido de La Plata la emite la Dirección de Habilitaciones de la Municipalidad y se materializa en el cartón de habilitación que debe exhibirse en el local. Es obligatoria para todo comercio, oficina, consultorio, depósito o actividad económica que funcione en un inmueble. Abrir sin habilitación expone al titular a clausura inmediata, multas que suelen superar el costo del trámite, y responsabilidad civil ilimitada ante siniestros (incendio, accidentes de clientes o empleados) porque el seguro no cubre si el local no tiene habilitación vigente." },
          { q: "¿Cuánto tarda una habilitación comercial en La Plata?", a: "El plazo depende del rubro, la superficie y el estado del inmueble. Una factibilidad inicial (consulta de zonificación para saber si tu actividad está permitida en esa dirección) la resolvemos en 24 horas. La gestión completa del alta, desde la presentación del legajo hasta la entrega del cartón, varía según la categoría del comercio y la agilidad de las inspecciones municipales. Los rubros de bajo riesgo (kioscos, oficinas, comercios minoristas chicos) son más rápidos. Los rubros con riesgo sanitario, ambiental o de incendio (gastronomía, depósitos, industrias) demandan más pasos y por eso llevan más tiempo. Pasanos los datos del local por WhatsApp y te damos un plazo estimado para tu caso puntual." },
          { q: "¿Qué pasa si abro el local sin la habilitación?", a: "El riesgo es alto y concreto. Control Urbano realiza inspecciones periódicas y ante la detección de un comercio sin habilitación puede labrar acta de infracción, aplicar multa y ordenar clausura preventiva hasta regularizar. Más grave aún: en caso de siniestro (incendio, accidente de un cliente, daño a terceros) el seguro comercial no responde porque el local opera en infracción, y la responsabilidad recae en el patrimonio personal del titular. Además, sin habilitación no podés facturar formalmente ni inscribirte en la mayoría de plataformas de pago, delivery o proveedores mayoristas que exigen el cartón." },
          { q: "¿Puedo habilitar cualquier local en cualquier zona de La Plata?", a: "No. El Código de Ordenamiento Urbano de La Plata divide el partido en zonas y cada zona tiene un listado de rubros permitidos, condicionales y prohibidos. Por ejemplo, no podés instalar un depósito industrial en una zona residencial, ni un boliche bailable en una calle comercial sin cumplir requisitos específicos de insonorización y salidas de emergencia. Antes de firmar contrato de alquiler o comprar un inmueble para un comercio, conviene pedir una factibilidad de zonificación. En 24 horas te decimos si el rubro que querés instalar está permitido en esa dirección específica." },
          { q: "¿Qué documentación necesito para iniciar el trámite?", a: "Lo básico: dirección exacta del local, partida inmobiliaria, rubro o rubros a habilitar, superficie aproximada, contrato de alquiler (o escritura si sos propietario), y planos de obra aprobados si los hay. Según el rubro pueden pedirse documentos adicionales: libre deuda de ARBA, libre deuda municipal, planos de electricidad firmados por matriculado, certificado de desinfección, habilitación sanitaria de bromatología, informe de Defensa Civil, entre otros. Nosotros armamos el legajo completo, coordinamos con los profesionales matriculados que se necesiten e iniciamos la gestión ante la Municipalidad." },
          { q: "¿Qué es la factibilidad y para qué sirve?", a: "La factibilidad es un informe previo que verifica si el rubro que querés instalar está permitido en esa dirección específica según el Código de Ordenamiento Urbano. Es el paso que te evita firmar contrato de alquiler por un local donde después no vas a poder habilitar tu actividad. Tarda 24 horas y es la consulta más importante que podés hacer antes de tomar un local. Incluye la verificación de zonificación, restricciones de superficie mínima/máxima, requisitos de estacionamiento si aplica, y condicionamientos específicos del rubro. Recomendamos siempre pedirla antes de señar o firmar contrato." },
          { q: "¿La habilitación es a nombre del local o del titular?", a: "Es a nombre del titular de la actividad (persona física o jurídica) para ese local específico. Si cambia el titular (venta del fondo de comercio, cambio de sociedad) hay que hacer una transferencia de habilitación. Si cambia el rubro o se anexa uno nuevo, se tramita una modificación. Si el titular se muda a otro local, la habilitación no viaja con él: hay que iniciar una nueva en la dirección nueva. Este es un punto importante al comprar un fondo de comercio: verificá que la habilitación esté vigente y a nombre del vendedor antes de señar." },
          { q: "¿Qué es el cartón de habilitación y por qué es importante?", a: "El cartón de habilitación es el documento oficial que emite la Municipalidad y acredita que el local está habilitado para funcionar. Se entrega al finalizar el trámite y debe exhibirse en un lugar visible del local. Contiene el número de expediente, razón social del titular, dirección del local, rubros autorizados y superficie habilitada. En una inspección municipal es lo primero que piden. También lo piden compañías de seguros para emitir póliza comercial, bancos para abrir cuenta comercial, y la mayoría de las plataformas de delivery (PedidosYa, Rappi) para dar de alta un comercio." },
          { q: "¿Habilitan en Berisso y Ensenada también?", a: "No. Nos especializamos exclusivamente en el Partido de La Plata (Casco urbano, City Bell, Gonnet, Tolosa, Los Hornos, Villa Elisa, Melchor Romero, Etcheverry, San Carlos, Arturo Seguí, José Hernández, Savoia, Lisandro Olmos, Abasto, Parque Sicardi y las demás localidades que integran el partido). Berisso y Ensenada son partidos separados con su propia normativa municipal y nosotros no gestionamos en esas jurisdicciones. Si tu local está en Berisso o Ensenada, te recomendamos contactar una gestoría local especializada en esos partidos." },
          { q: "¿El trámite es 100% digital?", a: "Sí. No necesitás ir a ninguna oficina. Coordinamos toda la documentación por WhatsApp, armamos el legajo digitalmente, presentamos online donde el municipio lo permite y coordinamos las visitas al local cuando la Municipalidad las exige (inspecciones obligatorias según rubro). Recibís todas las actualizaciones del expediente por WhatsApp y el cartón de habilitación te lo entregamos al finalizar el trámite. Trabajamos con comercios de toda La Plata y tenemos +510 reseñas 5.0 en Google avalando el servicio." },
        ],
      }] },
      { id: "transferencia", title: "Transferencias y Modificaciones", desc: "Traspaso de titularidad o cambios", landings: [{ id: "transferencia-l", title: "Transferencias",
        seoTitle: "Transferencia de Habilitación Comercial La Plata | Gestor La Plata",
        derivaA: "https://habilitacioneslaplata.com/transferencia-comercial",
        pregunta: "¿Cambiás de dueño, rubro o superficie?",
        tagline: "Transferencias y Modificaciones – La Plata",
        intro: "Actualizá la situación legal de tu comercio en La Plata. Gestionamos transferencias por venta de fondo de comercio, anexos de rubros, cambios de superficie y denominación social.",
        wa: "Hola, presupuesto para Transferencia de habilitación.", waDatos: "Hola, envío datos para transferencia.", waAsesor: "Hola, consulta sobre transferencia de comercio.",
        datosGroups: [{ label: "Tipo de Modificación", icon: "🔄", items: ["Transferencia de Titularidad", "Anexo o Cambio de Rubro", "Ampliación o Reducción de Superficie", "Cambio de Denominación Social"] }, { label: "Documentación", icon: "📄", items: ["Cartón de habilitación actual", "Contrato de transferencia o nuevo contrato"] }],
        plazos: [{ tipo: "Análisis", tiempo: "24 a 72 hs hábiles", icon: Timer }, { tipo: "Gestión", tiempo: "Según complejidad", icon: Clock }],
        entrega: ["Certificado actualizado", "Baja del titular anterior", "Actualización en APR", "Asesoramiento legal"],
        riesgos: [{ text: "Multas por rubro no declarado.", icon: Receipt }, { text: "Responsabilidad legal del antiguo dueño.", icon: Gavel }, { text: "Invalidez del seguro comercial.", icon: ShieldAlert }, { text: "Acta de infracción por discrepancia.", icon: FileWarning }],
        review: { text: "Excelente la atención y la rapidez. Lo recomiendo 100%.", author: "Silvana Roman", rubro: "Particular" },
        faq: [
          { q: "¿Qué es una transferencia de habilitación?", a: "Es el trámite por el cual se cambia la titularidad del cartón de habilitación comercial: el comercio sigue funcionando en el mismo local con el mismo rubro, pero pasa a estar a nombre de un nuevo titular (persona física o jurídica). Se usa habitualmente en ventas de fondo de comercio, cambios societarios o transferencias entre familiares." },
          { q: "¿Cuándo se transfiere y cuándo conviene dar de baja y abrir nuevo?", a: "Si el local sigue funcionando con el mismo rubro y solo cambia el dueño, conviene la transferencia: es más rápida, aprovecha el cartón existente y mantiene el historial. Si cambia el rubro principal, si el local sufrió modificaciones significativas (ampliaciones, cambio de estructura), o si la habilitación original tiene defectos graves, a veces es mejor dar de baja e iniciar un alta nueva." },
          { q: "¿Qué pasa si compro un fondo de comercio sin transferir la habilitación?", a: "La habilitación sigue a nombre del vendedor. Eso te deja expuesto a varios problemas: el vendedor figura como responsable ante cualquier inspección o reclamo, el seguro del local puede rechazar siniestros por falta de titularidad, no podés facturar ni inscribirte en plataformas con esos datos, y las deudas municipales del local se mezclan con las del vendedor. Transferir en tiempo es parte del cierre correcto de una compra de fondo de comercio." },
          { q: "¿Qué tipos de modificación gestionan además de titularidad?", a: "Anexo o cambio de rubro (agregar una actividad al comercio o cambiarla), ampliación o reducción de superficie habilitada, cambio de denominación social (típico cuando una SRL cambia de nombre o hay cambio societario sin venta total del fondo). Cualquier modificación sobre el cartón vigente pasa por este circuito." },
          { q: "¿Cuánto tarda?", a: "El análisis inicial lo hacemos en 24 a 72 horas hábiles: revisamos la documentación existente, identificamos qué modificaciones son viables y cuáles requieren trámites adicionales. La gestión efectiva varía según la complejidad y la agilidad de la Municipalidad de La Plata. Te damos un plazo estimado tras el análisis inicial." },
          { q: "¿Qué documentación necesito?", a: "Cartón de habilitación actual (foto o copia), contrato de transferencia de fondo de comercio o documentación que acredite el cambio que estás haciendo (nuevo contrato de alquiler si cambió, acta societaria si cambió la razón social). Datos del nuevo titular: CUIT, datos personales o societarios. Coordinamos los detalles por WhatsApp." },
          { q: "¿Qué riesgos corro si no transfiero?", a: "Multas por rubro no declarado si cambiaste la actividad sin informar. Responsabilidad legal del dueño anterior (que te puede venir a reclamar si pasa algo). Invalidez del seguro comercial porque no coincide titular con operador. Actas de infracción por discrepancia entre lo declarado y lo real. Ante una inspección, todas estas discrepancias salen a la luz." },
          { q: "¿Qué entregables recibo al finalizar?", a: "Certificado de habilitación actualizado a nombre del nuevo titular, baja registrada del titular anterior, actualización en la APR (Agencia Platense de Recaudación) con la nueva titularidad, asesoramiento legal sobre los pasos post-transferencia (seguros, libros contables, notificación a proveedores y plataformas)." },
          { q: "¿Se puede transferir si el local tiene deudas municipales?", a: "Sí, pero las deudas vigentes se van a identificar en el trámite y deben regularizarse. Según el acuerdo que tengas con el vendedor, las deudas pre-transferencia las paga él; las posteriores, el nuevo titular. Conviene tener esto claro antes de firmar el contrato de transferencia de fondo de comercio para no tener sorpresas." },
          { q: "¿El trámite es 100% digital?", a: "La documentación y coordinación se maneja por WhatsApp. Las presentaciones ante la Municipalidad las hacemos nosotros. Si la Municipalidad requiere inspección previa al nuevo titular, coordinamos la visita. Cubrimos habilitaciones solo en Partido de La Plata (no Berisso ni Ensenada)." },
        ],
      }] },
      { id: "baja", title: "Bajas y Regularización", desc: "Cese formal o normalización", landings: [{ id: "baja-l", title: "Bajas y Regularización",
        seoTitle: "Baja de Habilitación Comercial La Plata | Gestor La Plata",
        derivaA: "https://habilitacioneslaplata.com/baja-comercial",
        pregunta: "¿Cerraste pero nunca diste de baja?",
        tagline: "Bajas y Regularización – La Plata",
        intro: "Cerrar las persianas no significa cerrar el comercio ante la ley. Gestionamos el cese formal de tu actividad ante la Municipalidad de La Plata, o normalizamos trámites que quedaron frenados. Evitá deudas y sanciones futuras.",
        wa: "Hola, presupuesto para Baja o Regularización.", waDatos: "Hola, envío datos para baja comercial.", waAsesor: "Hola, cerré mi local y nunca hice la baja.",
        datosGroups: [{ label: "Situación del Trámite", icon: "📋", items: ["Baja definitiva por cese de actividad", "Regularización de habilitación incompleta"] }, { label: "Datos del Comercio", icon: "🏢", items: ["Número de Legajo o Expediente", "CUIT del titular", "Dirección donde funcionaba"] }, { label: "Documentación", icon: "📄", items: ["¿Tiene certificado de habilitación a dar de baja?", "¿Posee notificaciones de la Municipalidad/APR?"] }],
        plazos: [{ tipo: "Análisis", tiempo: "24 a 96 hs hábiles", icon: Timer }, { tipo: "Gestión", tiempo: "Según mesa de entradas", icon: Clock }],
        entrega: ["Certificado de Baja Comercial", "Resolución de Regularización", "Libre Deuda de Tasas Municipales", "Cierre de expediente administrativo"],
        riesgos: [{ text: "Acumulación de Tasas de Seguridad e Higiene.", icon: Receipt }, { text: "Responsabilidad civil continua.", icon: Gavel }, { text: "Inhibiciones y juicios de apremio.", icon: Ban }, { text: "Multas retroactivas por trámite inconcluso.", icon: CircleDollarSign }],
        review: null,
        faq: [
          { q: "¿Qué pasa si cierro el local pero no doy de baja la habilitación?", a: "La habilitación sigue vigente en los registros municipales. Eso genera: acumulación de Tasa de Seguridad e Higiene que sigue corriendo mes a mes, posibles inspecciones al local cerrado, responsabilidad civil continua como si el comercio siguiera operando, y eventualmente juicios de apremio por las tasas impagas. Cerrar las persianas no cierra el trámite: hay que dar de baja formalmente." },
          { q: "¿Cuánto tiempo puedo dejar pasar antes de dar de baja?", a: "Cuanto antes mejor. Cada mes que pasa suma Tasa de Seguridad e Higiene. Si dejás pasar años, podés llegar a tener deudas retroactivas importantes, con intereses punitorios y gastos administrativos. La baja tardía es más cara que la baja oportuna. Si ya cerraste hace tiempo, el primer paso es hacer el diagnóstico para saber qué hay acumulado." },
          { q: "¿Qué es la regularización cuando la habilitación está incompleta?", a: "Es el caso donde la habilitación se inició pero nunca se terminó: expediente en trámite, documentación faltante, inspecciones no realizadas, o cartón nunca retirado. El comercio operó pero formalmente la habilitación nunca quedó cerrada. La regularización consiste en normalizar esa situación: presentar lo faltante, pagar lo pendiente, y llegar a una situación legal clara (habilitado o dado de baja)." },
          { q: "¿Qué entregables recibo al cerrar la baja?", a: "Certificado de Baja Comercial emitido por la Municipalidad, Resolución de Regularización si hubo trámites pendientes, Libre Deuda de Tasas Municipales al momento del cierre, cierre del expediente administrativo. Con estos documentos te queda cerrada la historia comercial del local a tu nombre." },
          { q: "¿Qué pasa con las deudas acumuladas durante el tiempo sin baja?", a: "Se identifican en el trámite y hay que regularizarlas. Según la situación, podés acogerte a planes de pago municipales o moratorias vigentes. La APR (Agencia Platense de Recaudación) es la que gestiona estas cobranzas. Hasta que no se regulariza la deuda, el trámite de baja no avanza. Por eso conviene no postergar." },
          { q: "¿Cuánto tarda el trámite?", a: "El análisis inicial: 24 a 96 horas hábiles. Ahí identificamos en qué estado está la habilitación, qué deudas hay, y qué documentación se necesita. La gestión efectiva de la baja depende de la Municipalidad y del volumen de documentación a presentar: casos simples, semanas; casos complejos con deudas significativas o regularización de expedientes viejos, pueden tomar meses." },
          { q: "¿Qué documentación necesito?", a: "Número de legajo o expediente de habilitación si lo tenés, CUIT del titular, dirección donde funcionaba el local, certificado de habilitación (si lo tenés a mano), cualquier notificación municipal o de la APR que hayas recibido. Si no tenés nada de documentación, igual podemos arrancar con los datos del titular y la dirección: la información se reconstruye en el análisis inicial." },
          { q: "¿Qué pasa si el local pasó a otro dueño sin transferencia formal?", a: "Este es un caso frecuente. Si vendiste el fondo de comercio sin transferir la habilitación, la responsabilidad sigue a tu nombre hasta que formalices la baja. Si el comprador sigue operando el local con tu habilitación, no solo vos tenés riesgo: el comprador también, porque el seguro y la responsabilidad no coinciden con el operador real. Se resuelve con una transferencia o baja + nueva habilitación, según lo que acuerden las partes." },
          { q: "¿Qué riesgos corro si dejo todo como está y no regularizo?", a: "Acumulación sostenida de Tasa de Seguridad e Higiene, inhibiciones por juicios de apremio de la APR, afectación del patrimonio personal si las deudas escalan, multas retroactivas por trámites inconclusos, complicaciones si querés abrir un nuevo comercio (porque tu CUIT figura con antecedentes no regularizados)." },
          { q: "¿El trámite es 100% digital?", a: "La coordinación y documentación se maneja por WhatsApp. Las presentaciones ante la Municipalidad y la APR las hacemos nosotros. Cubrimos solo Partido de La Plata (no Berisso ni Ensenada). Si te mudaste de La Plata y tenés un expediente abierto acá, podemos cerrarlo sin que vuelvas." },
        ],
      }] },
    ]
  },
  { id: "permisos", icon: Megaphone, title: "Permisos y Publicidad", scope: "LP", desc: "Licencias ReBA y publicidad en vía pública", color: "#F4A261", derivaA: "https://habilitacioneslaplata.com/publicidad-propaganda-la-plata", derivaTitle: "Publicidad y Mesas",
    subs: [
      { id: "publicidad", title: "Publicidad y Mesas y Sillas", desc: "Cartelería y ocupación de vereda", landings: [{ id: "publicidad-l", title: "Publicidad y Mesas",
        seoTitle: "Publicidad y Mesas y Sillas La Plata | Gestor La Plata",
        derivaA: "https://habilitacioneslaplata.com/publicidad-propaganda-la-plata",
        pregunta: "¿Tenés carteles o mesas en la vereda sin declarar?",
        tagline: "Publicidad, Propaganda y Mesas y Sillas – La Plata",
        intro: "Tu marca legalmente visible y tu espacio optimizado. Gestionamos la declaración de cartelería y el permiso de ocupación de vereda ante la Municipalidad y la APR de La Plata.",
        wa: "Hola, presupuesto para publicidad o mesas y sillas.", waDatos: "Hola, envío fotos y medidas del cartel/mesas.", waAsesor: "Hola, consulta sobre declaración de publicidad.",
        datosGroups: [{ label: "Elementos Publicitarios", icon: "📢", items: ["Tipo: Cartel frontal, marquesina, vinilos, letrero", "Medidas aproximadas (Ancho x Alto)", "¿Iluminado o pantallas LED?"] }, { label: "Ocupación de Vía Pública", icon: "🪑", items: ["Cantidad de mesas y sillas", "¿Maceteros, sombrillas o cerramientos?", "Metros lineales de frente del local"] }],
        plazos: [{ tipo: "Liquidación", tiempo: "5 a 10 días hábiles", icon: Clock }, { tipo: "Mesas y Sillas", tiempo: "Sujeto a inspección", icon: Timer }],
        entrega: ["Certificado de Publicidad y Propaganda", "Oblea/Permiso de Ocupación", "Liquidación anual/trimestral de derechos"],
        riesgos: [{ text: "Multas por publicidad no declarada.", icon: Receipt }, { text: "Decomiso de mobiliario en la vía pública.", icon: Package }, { text: "Responsabilidad legal por obstrucción de paso.", icon: Gavel }, { text: "Deudas retroactivas con intereses punitorios.", icon: CircleDollarSign }],
        review: null,
        faq: [
          { q: "¿Qué publicidad hay que declarar ante la Municipalidad?", a: "Carteles frontales del local, marquesinas, vinilos sobre vidrieras, letreros luminosos, pantallas LED, carteles salientes. Cualquier elemento publicitario visible desde la vía pública requiere declaración y pago del derecho correspondiente. El tributo se calcula sobre la superficie total de los elementos y si son iluminados o no." },
          { q: "¿Y las mesas y sillas en la vereda?", a: "El uso del espacio público (vereda) para ocupación con mesas, sillas, maceteros, sombrillas o cerramientos requiere permiso específico de ocupación de vía pública. Se tramita ante la Municipalidad y se renueva periódicamente. Sin el permiso, el mobiliario puede ser decomisado por Control Urbano." },
          { q: "¿Qué pasa si no declaro mi publicidad?", a: "Multas por publicidad no declarada, con el agregado de que se liquidan retroactivamente con intereses punitorios desde el momento en que se instaló el elemento. Si la Municipalidad detecta en una inspección carteles no declarados, la deuda puede acumularse por meses o años hacia atrás." },
          { q: "¿Y si tengo mesas en la vereda sin permiso?", a: "Riesgo de decomiso del mobiliario por parte de Control Urbano, responsabilidad legal por obstrucción del paso peatonal si alguien se accidenta, deudas retroactivas por ocupación no declarada. Además, eventos o inspecciones pueden terminar en clausura si la irregularidad es significativa." },
          { q: "¿Qué datos necesito para la gestión de publicidad?", a: "Tipo de elementos publicitarios (cartel frontal, marquesina, vinilos, letrero, pantalla LED), medidas aproximadas (ancho x alto), si son iluminados o tienen pantalla electrónica. Fotos del local son muy útiles para calcular bien los derechos." },
          { q: "¿Y para mesas y sillas?", a: "Cantidad de mesas y sillas a colocar, si vas a usar maceteros, sombrillas o cerramientos (paravientos, divisorios), metros lineales del frente del local sobre la vereda. La Municipalidad evalúa si el ancho de vereda permite la ocupación sin obstruir el paso peatonal." },
          { q: "¿Cuánto tarda la liquidación?", a: "La liquidación del derecho de publicidad la resolvemos en 5 a 10 días hábiles. Para mesas y sillas, el permiso está sujeto a inspección previa (Control Urbano verifica medidas y condiciones del lugar) lo cual agrega tiempo según la agenda de inspecciones." },
          { q: "¿Qué entregables recibo?", a: "Certificado de Publicidad y Propaganda, oblea o permiso de ocupación para mesas y sillas, liquidación anual o trimestral de derechos (según la categoría). Con estos documentos el local queda en regla ante cualquier inspección municipal." },
          { q: "¿Cada cuánto se renueva?", a: "Los derechos de publicidad son anuales o trimestrales según la categoría y hay que pagarlos periódicamente para mantener la declaración vigente. El permiso de ocupación de vía pública tiene su propia vigencia y se renueva en los plazos que indique la Municipalidad. Te avisamos cuando corresponde renovar si sos cliente recurrente." },
          { q: "¿Gestionan también publicidad en rutas o vía pública?", a: "Lo que gestionamos es publicidad vinculada al frente del local comercial y uso de vereda. Publicidad en rutas provinciales, vallas urbanas independientes o cartelería fuera del frente del local tiene normativas específicas (provinciales o municipales distintas) que no siempre cubrimos. Consultanos el caso puntual y te decimos si entra en nuestro alcance." },
        ],
      }] },
      { id: "reba", title: "Licencia ReBA (Alcohol)", desc: "Inscripción y renovación anual", landings: [{ id: "reba-l", title: "Licencia ReBA",
        seoTitle: "Licencia ReBA Venta de Alcohol La Plata | Gestor La Plata",
        derivaA: "https://habilitacioneslaplata.com/licencia-reba-la-plata",
        pregunta: "¿Vendés alcohol y no tenés la licencia al día?",
        tagline: "Licencia ReBA – Venta de Bebidas Alcohólicas – La Plata",
        intro: "Comercializá legalmente bebidas alcohólicas en La Plata. Gestionamos tu inscripción y renovación anual en el Registro Provincial de Bebidas Alcohólicas (ReBA) a través de la Municipalidad.",
        wa: "Hola, presupuesto para Licencia ReBA.", waDatos: "Hola, envío datos de habilitación para ReBA.", waAsesor: "Hola, mi licencia venció. ¿Cómo la recupero?",
        datosGroups: [{ label: "Datos del Comercio", icon: "🏢", items: ["Categoría: Distribuidora, Almacén, Bar, Evento", "CUIT del titular", "Legajo de Habilitación Municipal (excluyente)"] }, { label: "Ubicación", icon: "📍", items: ["Dirección exacta del local", "Localidad (dentro del partido de La Plata)"] }],
        plazos: [{ tipo: "Emisión", tiempo: "2 a 5 días hábiles", icon: Clock }, { tipo: "Vigencia", tiempo: "1 año (renovamos hasta 7 días antes)", icon: Timer }],
        entrega: ["Credencial ReBA oficial con código QR", "Comprobante de pago de tasa provincial", "Guía sobre horarios y prohibiciones vigentes"],
        riesgos: [{ text: "Clausura inmediata del local (10 a 30 días).", icon: Ban }, { text: "Decomiso de todo el stock de bebidas.", icon: Package }, { text: "Multas millonarias del Ministerio de Seguridad.", icon: Siren }, { text: "Antecedentes que dificultan futuras renovaciones.", icon: FileWarning }],
        review: { text: "Le pedí un acta con datos mínimos y a los pocos días me la entregó firmada. Un crack!", author: "Paola Añaños", rubro: "Particular" },
        faq: [
          { q: "¿Qué es la Licencia ReBA?", a: "ReBA es el Registro Provincial de Bebidas Alcohólicas. La Licencia ReBA es el permiso obligatorio para comercializar bebidas alcohólicas en la Provincia de Buenos Aires: desde almacenes y supermercados que venden vino y cerveza, hasta bares, restaurantes, distribuidoras y boliches. Sin ReBA vigente, la venta de alcohol es ilegal." },
          { q: "¿Para quién es obligatoria?", a: "Para cualquier comercio que venda bebidas alcohólicas al público: distribuidoras, almacenes, supermercados, minimercados, kioscos que venden cerveza, vinerías, bares, pubs, restaurantes, cervecerías, boliches. También para eventos donde se sirva alcohol (ReBA Eventual). La licencia es por local y por titular: cada punto de venta requiere su licencia." },
          { q: "¿Qué categorías de licencia hay?", a: "Las principales: Distribuidora (venta mayorista), Almacén/Supermercado (venta minorista envasada), Bar/Restaurante (consumo en local), Evento (temporal para fiestas o espectáculos). Según la categoría cambian los requisitos, la tasa y algunas restricciones horarias. Te asesoramos qué categoría corresponde a tu actividad." },
          { q: "¿Cuánto tarda la emisión de la licencia?", a: "La emisión de la credencial ReBA la resolvemos en 2 a 5 días hábiles, siempre que tengas la habilitación municipal vigente (requisito excluyente). Si el comercio no tiene habilitación, primero hay que gestionarla (o regularizarla) y después va el ReBA." },
          { q: "¿Cuánto dura la licencia?", a: "La vigencia es anual. Nosotros coordinamos la renovación hasta 7 días antes del vencimiento para evitar que el local quede sin licencia vigente. La renovación no es automática: hay que gestionarla activamente. Si sos cliente recurrente, te avisamos cuando corresponde renovar." },
          { q: "¿Qué pasa si vendo alcohol sin ReBA o con la licencia vencida?", a: "Riesgos serios. Clausura inmediata del local entre 10 y 30 días según la gravedad. Decomiso de todo el stock de bebidas alcohólicas (no se devuelve). Multas millonarias del Ministerio de Seguridad. Antecedentes que dificultan renovaciones futuras: un local con historial de venta sin licencia tiene el proceso mucho más trabado para obtener ReBA en el futuro." },
          { q: "¿La habilitación municipal me habilita automáticamente a vender alcohol?", a: "No. Son dos trámites distintos. La habilitación municipal te permite operar el rubro en general. La licencia ReBA es específica para venta de alcohol y la emite la Provincia, no el Municipio. Podés tener habilitación perfecta y aun así necesitás ReBA si vendés bebidas alcohólicas. Es un error frecuente que genera clausuras." },
          { q: "¿Qué documentación necesito?", a: "Legajo de habilitación municipal vigente (excluyente), CUIT del titular, categoría de licencia que corresponde a tu actividad, dirección exacta del local dentro del Partido de La Plata. Si tenés habilitación municipal en gestión nuestra, ya tenemos todos los datos." },
          { q: "¿Qué entregables recibo?", a: "Credencial ReBA oficial con código QR (se exhibe en el local), comprobante de pago de la tasa provincial, guía informativa sobre horarios permitidos y prohibiciones vigentes para tu categoría. La credencial es la que piden en cualquier inspección." },
          { q: "¿Cubren ReBA solo en La Plata?", a: "Sí. Tramitamos ReBA para locales dentro del Partido de La Plata. Para Berisso, Ensenada u otros partidos, cada Municipalidad tiene el circuito propio y nosotros no gestionamos ahí. Para eventos específicos (ReBA Eventual) también cubrimos solo los que se realizan dentro del Partido de La Plata." },
        ],
      }] },
    ]
  },
];

// Servicios visibles en el menu/home. "permisos" se oculta: publicidad, mesas y sillas
// y ReBA son parte de Habilitaciones y se gestionan en habilitacioneslaplata.com.
// La data del bloque se conserva; /permisos-y-publicidad redirige (301) a HAB via vercel.json.
// Orden del menu (izq->der): ARBA y Catastro, Actas e Inscripciones, Habilitaciones, Registrales.
const MENU_ORDEN = ["arba", "actas", "registrales", "habilitaciones"];
const MENU_SERVICES = MENU_ORDEN.map(id => SERVICES.find(s => s.id === id)).filter(Boolean);

const GOOGLE_REVIEWS_URL = "https://search.google.com/local/reviews?placeid=ChIJC_1VIJTnopURA3KooOBAkiE";
// Matrícula → padrón del Colegio de Gestores. Toda aparición visible pasa por MatLink.
// Hereda color y tipografía; "footer-link" da el hover naranja que ya usa el sitio.
// No usar en <head>, JSON-LD ni atributos (alt/title).
const MATRICULA_URL = "https://padron.colegiodegestores.com.ar/padron";
const MatLink = ({ children, style }) => <a href={MATRICULA_URL} target="_blank" rel="noopener" className="footer-link" style={{ color: "inherit", textDecoration: "none", ...style }}>{children}</a>;
const REVIEWS = [
  { text: "Excelente servicio! Lo contacté a través de un teléfono que me brindó el Colegio de Abogados de Trelew. Respondió enseguida. Cumplió con lo acordado y, ante un inconveniente en el registro, lo resolvió sin problemas.", author: "Dra. Gabriela Ferrari", rubro: "Abogada", stars: 5 },
  { text: "Muy buen servicio. Me ayudaron con inscripciones de divorcios de otras jurisdicciones. Informes de dominio que en 7 días los tuve en mano. Excelente servicio. Muy recomendable.", author: "Dr. Néstor Reyna", rubro: "Profesional", stars: 5 },
  { text: "Excelente servicio. Desde Santa Fe, inscribir en Mar del Plata un divorcio no es fácil. Lo resolvieron en tres días y a un costo inigualable. Gracias infinitas!", author: "Dra. Graciela Vizcay Gómez", rubro: "Profesional", stars: 5 },
  { text: "Soy de la provincia de San Luis. Me comuniqué con esta gestoría y no tengo palabras de agradecimiento: excelente atención, rapidez y da mucha confianza. Recomendable.", author: "Vanesa Lorena Torres", rubro: "Desde San Luis", stars: 5 },
  { text: "He usado el servicio de Gestor La Plata varias veces en los últimos años, siempre me resolvieron en menos de 1 semana todos los casos. Algunas partidas en menos de 24hs. Servicio, comunicación y profesionalismo siempre impecables. 100% recomendable.", author: "Marisol Morresi", rubro: "Particular", stars: 5 },
  { text: "Santiago es un gestor rápido, eficaz, atento y educado. Lo súper recomiendo, más para los que no entendemos nada de estas cuestiones y necesitamos estar seguros y tranquilos. Gracias por todo!", author: "Veronica Tamplin", rubro: "Particular", stars: 5 },
  { text: "Servicio 100% recomendado. Gestión rápida, clara y efectiva. Conseguí mi partida en menos de una hora desde el extranjero. Muy profesionales.", author: "Karen Torrico Escobar", rubro: "Desde el exterior", stars: 5 },
  { text: "Le pedí un acta y en lugar de datos, lo que le di fue una leve pista. A los pocos días, me entrega el acta firmada. Un crack! Totalmente recomendable!", author: "Paola Añaños", rubro: "Particular", stars: 5 },
  { text: "Santiago estamos más que agradecidos. Superó ampliamente nuestras expectativas: confiable, eficiente, empático y profesional. El mejor gestor de La Plata!", author: "Keila Moreno", rubro: "Habilitación comercial", stars: 5 },
];

const FAQ = [
  { q: "¿Cómo puedo abonar?", a: "En efectivo (en la oficina, Calle 49 N° 1295, La Plata), por transferencia bancaria o con tarjeta de crédito, en 1 pago o en cuotas, con un link de pago de Mercado Pago que te mandamos por WhatsApp. En gestiones largas, pagos por etapas." },
  { q: "¿Incluye las tasas y timbrados?", a: "Sí, el precio es final e incluye todos los honorarios y timbrados." },
  { q: "¿Los documentos son oficiales?", a: "Sí. Documentación emitida por los organismos con firma digital y código QR." },
  { q: "¿Cómo recibo el trámite?", a: "PDF por WhatsApp o e-mail. Si el organismo exige papel, coordinamos entrega en mano o mensajería." },
  { q: "¿Qué pasa si sale observado?", a: "Control riguroso previo para buscar el cero rechazo. Si es error nuestro: lo corregimos y reingresamos sin costo. Si es error del organismo: gestionamos hasta destrabarlo. Si hay datos incorrectos: te asesoramos en los pasos a seguir. Importante: cualquier observación extiende los plazos, incluso en urgentes." },
  { q: "¿Solo trabajan en La Plata?", a: "Gestionamos en toda la Provincia de Buenos Aires." },
];

// ─── UI ─────────────────────────────────────────────────────────────────────

const WAFloat = () => <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000, width: 60, height: 60, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", transition: "transform 0.2s" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>;

function CookieBanner({ onPrivacy }) {
  const SEIS_MESES_MS = 1000 * 60 * 60 * 24 * 30 * 6;
  const [visible, setVisible] = useState(() => {
    try {
      const raw = localStorage.getItem("glp_cookies_consent");
      if (!raw) return true;
      let ts = 0;
      try { ts = JSON.parse(raw).ts || 0; } catch { ts = 0; }
      return !ts || Date.now() - ts > SEIS_MESES_MS;
    } catch { return true; }
  });
  if (!visible) return null;
  const guardar = (valor) => {
    try { localStorage.setItem("glp_cookies_consent", JSON.stringify({ valor, ts: Date.now() })); } catch {}
    setVisible(false);
  };
  const accept = () => guardar("aceptado");
  const reject = () => guardar("rechazado");
  return <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1100, background: "rgba(45,55,72,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(255,255,255,0.1)", padding: "18px 24px", animation: "cookieSlide 0.4s ease-out" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "rgba(241,243,245,0.85)", margin: 0, flex: 1, minWidth: 280, lineHeight: 1.45 }}>
        Usamos cookies para asegurar que te damos la mejor experiencia en nuestra web. Si continuás usando este sitio, asumiremos que estás de acuerdo con ello.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0, flexWrap: "wrap" }}>
        <button onClick={accept} style={{ background: "#F4A261", color: "#1D3557", border: "none", borderRadius: 6, padding: "7px 16px", fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = "#E08A48"} onMouseLeave={e => e.currentTarget.style.background = "#F4A261"}>Aceptar</button>
        <button onClick={reject} style={{ background: "transparent", color: "rgba(241,243,245,0.6)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, padding: "7px 16px", fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#F1F3F5"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(241,243,245,0.6)"; }}>Rechazar</button>
        <button onClick={onPrivacy} style={{ background: "none", border: "none", color: "#F4A261", fontFamily: "'Inter',sans-serif", fontSize: 12, cursor: "pointer", textDecoration: "underline", padding: "7px 4px" }}>Política de privacidad</button>
      </div>
    </div>
  </div>;
}
const Bdg = ({ children, c = "#3B6B8A", lg }) => <span style={{ display: "inline-block", padding: lg ? "5px 14px" : "3px 10px", borderRadius: lg ? 6 : 4, background: c + "18", color: c, fontSize: lg ? 13 : 11, fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", fontFamily: "'Poppins',sans-serif" }}>{children}</span>;

const PillAsesoria = () => <span style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 16px", borderRadius: 999, background: "linear-gradient(145deg, #F8B57E 0%, #F4A261 55%, #E89150 100%)", boxShadow: "0 4px 12px rgba(244,162,97,0.2)", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: "#1D3557", minHeight: 32, boxSizing: "border-box" }}><MessageCircle size={15} strokeWidth={2.5} aria-hidden="true" />Asesoría personalizada</span>;

function Btn({ children, v = "primary", href, onClick, style: s = {}, sm, full }) {
  const b = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, border: "none", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: sm ? 13 : 15, letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none", borderRadius: 8, padding: sm ? "10px 18px" : "15px 30px", transition: "all 0.25s", width: full ? "100%" : "auto", ...s };
  const vs = { primary: { background: "#F4A261", color: "#1D3557", boxShadow: "0 4px 16px rgba(244,162,97,0.35)" }, outline: { background: "transparent", color: "#1D3557", border: "2px solid #1D3557" }, outlineW: { background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.4)" }, ghost: { background: "transparent", color: "#3B6B8A" }, green: { background: "#25D366", color: "#fff", boxShadow: "0 4px 16px rgba(37,211,102,0.35)" } };
  const hc = { primary: "#E08A48", green: "#1fb855" };
  const p = { style: { ...b, ...vs[v] }, onClick, onMouseEnter: e => { if (hc[v]) e.currentTarget.style.background = hc[v]; e.currentTarget.style.transform = "translateY(-1px)"; }, onMouseLeave: e => { if (vs[v]?.background && hc[v]) e.currentTarget.style.background = vs[v].background; e.currentTarget.style.transform = "translateY(0)"; } };
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a> : <button {...p}>{children}</button>;
}

function Card({ children, style: s = {}, onClick, hover = true }) { const [h, sh] = useState(false); return <div onClick={onClick} onMouseEnter={() => sh(true)} onMouseLeave={() => sh(false)} style={{ background: "#fff", borderRadius: 12, padding: 28, boxShadow: h && hover ? "0 12px 40px rgba(29,53,87,0.12)" : "0 2px 12px rgba(29,53,87,0.06)", transition: "all 0.25s", cursor: onClick ? "pointer" : "default", transform: h && hover && onClick ? "translateY(-3px)" : "none", ...s, outline: h && hover ? "1px solid #1D3557" : "1px solid transparent", outlineOffset: "-1px" }}>{children}</div>; }
const ST = ({ badge, title, sub, light, center, badgeColor, num }) => { const kc = badgeColor || (light ? "#F4A261" : "#1D3557"); return <div style={{ marginBottom: 64, maxWidth: center ? 900 : 700, textAlign: center ? "center" : "left", margin: center ? "0 auto 48px" : undefined }}>{badge && <p style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: kc, margin: "0 0 18px", justifyContent: center ? "center" : "flex-start" }}>{num && <span>{num}</span>}{num && <span style={{ opacity: 0.6 }}>—</span>}<span>{badge}</span><span style={{ flexGrow: 1, height: 1, background: kc, opacity: 0.25, maxWidth: 240 }} /></p>}<h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(30px,4vw,42px)", color: light ? "#fff" : "#1D3557", margin: "0 0 12px", lineHeight: 1.15 }}>{title}</h2>{sub && <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: light ? "rgba(255,255,255,0.75)" : "#3B6B8A", lineHeight: 1.6, margin: 0 }}>{sub}</p>}</div>; };
function Acc({ label, icon, children, open: dflt }) { const [o, so] = useState(dflt || false); return <div style={{ border: "1px solid #E9ECEF", borderRadius: 10, overflow: "hidden", marginBottom: 8, background: o ? "#FAFBFC" : "#fff" }}><div onClick={() => so(!o)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", cursor: "pointer" }}><span style={{ fontSize: 20 }}>{icon}</span><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, color: "#1D3557", flex: 1 }}>{label}</span><ChevronDown size={18} color="#3B6B8A" style={{ transform: o ? "rotate(180deg)" : "", transition: "0.3s" }} /></div>{o && <div style={{ padding: "0 20px 20px 52px" }}>{children}</div>}</div>; }
function FI({ q, a }) { const [o, so] = useState(false); return <div style={{ borderBottom: "1px solid #E9ECEF", padding: "20px 0" }}><div onClick={() => so(!o)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", gap: 16 }}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: 16, color: "#1D3557", margin: 0 }}>{q}</h3><ChevronDown size={20} color="#3B6B8A" style={{ transform: o ? "rotate(180deg)" : "", transition: "0.3s", flexShrink: 0 }} /></div>{o && <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#3B6B8A", lineHeight: 1.6, margin: "12px 0 0" }}>{a}</p>}</div>; }
const scopeLabel = (s) => s === "LP" ? "Exclusivo La Plata" : "Alcance Provincial";
const scopeColor = (s) => s === "LP" ? "#F4A261" : "#3B6B8A";

// ─── DERIVADOR A HABILITACIONES LA PLATA ───────────────────────────────────
// Para servicios de habilitaciones: en vez de contenido completo (que canibaliza
// el SEO de habilitacioneslaplata.com), mostramos un bloque que deriva a la web
// especializada. Setea canonical hacia la URL de HAB. Reversible: se activa solo
// si la landing tiene el campo `derivaA`.

function DerivadorHAB({ landing: L, nav }) {
  useEffect(() => {
    document.title = L.seoTitle || `${L.title} | Gestor La Plata`;
    // Canonical hacia HAB: le dice a Google cual es la pagina canonica del tema
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    const prev = link.getAttribute('href');
    link.setAttribute('href', L.derivaA);
    return () => { if (prev) link.setAttribute('href', prev); };
  }, [L]);

  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 80px", minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 28, padding: 0 }}><ChevronLeft size={16} /> Inicio</button>
        <div style={{ marginBottom: 18 }}><Bdg c="#F4A261" lg>Unidad especializada</Bdg></div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,42px)", color: "#F1F3F5", margin: "0 0 18px", lineHeight: 1.2 }}>{L.title} en La Plata</h1>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 18, color: "rgba(241,243,245,0.82)", lineHeight: 1.65, margin: "0 0 14px", maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
          Las habilitaciones comerciales del Partido de La Plata las gestiona <strong style={{ color: "#fff" }}>Habilitaciones La Plata</strong>, nuestra unidad especializada. Con un sitio dedicado exclusivamente a este servicio.
        </p>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "rgba(241,243,245,0.6)", lineHeight: 1.6, margin: "0 0 36px" }}>
          Te llevamos al lugar correcto para resolver tu trámite más rápido.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a href={L.derivaA} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#F4A261", color: "#1D3557", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, padding: "15px 28px", borderRadius: 8, textDecoration: "none", boxShadow: "0 4px 16px rgba(244,162,97,0.35)" }}>
            Ir a Habilitaciones La Plata <ChevronRight size={18} />
          </a>
          <Btn v="outlineW" href={wl(L.wa || "Hola, necesito asesoramiento sobre una habilitación comercial en La Plata.")}><MessageCircle size={16} /> Consultar por WhatsApp</Btn>
        </div>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(241,243,245,0.45)", margin: "32px 0 0" }}>
          habilitacioneslaplata.com · Un servicio de Gestor La Plata
        </p>
      </div>
    </section>
  </div>;
}

// ─── ENHANCED LANDING (UNIVERSAL) with PREGUNTA H1 + TAGLINE H2 ────────────

function EnhancedLanding({ service, sub, landing: L, nav }) {
  // Si la landing deriva a Habilitaciones La Plata, mostramos el derivador.
  const hasRisks = L.riesgos && L.riesgos.length > 0;
  const hasDatosGroups = L.datosGroups && L.datosGroups.length > 0;
  const plazosArr = L.plazos || [];
  const firstPlazo = plazosArr[0];
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 900);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  useEffect(() => { if (!L.derivaA) document.title = L.seoTitle || `${L.title} | Gestor La Plata`; }, [L]);

  // Si la landing deriva a Habilitaciones La Plata, mostramos el derivador
  // (hooks ya ejecutados arriba para respetar las reglas de React).
  if (L.derivaA) return <DerivadorHAB landing={L} nav={nav} />;

  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "130px 24px 80px", position: "relative", zIndex: 1 }}>
        <button onClick={() => sub.landings.length > 1 ? nav("sub", service.id, sub.id) : nav("block", service.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> {sub.landings.length > 1 ? sub.title : service.title}</button>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
          <Bdg c={scopeColor(service.scope)} lg>{scopeLabel(service.scope)}</Bdg>
          <PillAsesoria />
        </div>
        {/* H1: Pregunta humana */}
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4.5vw,46px)", color: "#F1F3F5", margin: "18px 0 12px", lineHeight: 1.1, maxWidth: 700 }}>{L.pregunta}</h1>
        {/* H2: Término técnico SEO */}
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: "clamp(16px,2vw,20px)", color: "#F4A261", margin: "0 0 16px", letterSpacing: "0.5px" }}>{L.tagline}</h2>
        {/* Bajada en lenguaje simple */}
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: "rgba(241,243,245,0.75)", lineHeight: 1.7, maxWidth: 600 }}>{L.intro}</p>
        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <Btn href={wl(L.wa)}><MessageCircle size={18} /> Pedí tu presupuesto</Btn>
          {hasRisks && <Btn v="outlineW" onClick={() => document.getElementById("riesgos")?.scrollIntoView({ behavior: "smooth" })}><AlertTriangle size={16} /> ¿Qué riesgos corrés?</Btn>}
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 32, flexWrap: "wrap" }}>
          {plazosArr.slice(0, 3).map((pl, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}><Timer size={16} color="#F4A261" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(241,243,245,0.55)" }}>{pl.tipo}: {pl.tiempo}</span></div>)}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><FileText size={16} color="#F4A261" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(241,243,245,0.55)" }}>Documentación oficial</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Shield size={16} color="#F4A261" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(241,243,245,0.55)" }}>Seguimiento incluido</span></div>
        </div>
      </div>
    </section>

    {hasRisks && <section id="riesgos" style={{ background: "linear-gradient(135deg, #7f1d1d, #991b1b, #b91c1c)", padding: "56px 24px", position: "relative", overflow: "hidden", scrollMarginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}><div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><AlertTriangle size={28} color="#FCA5A5" /></div><div><h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(22px,3vw,30px)", color: "#fff", margin: 0 }}>¡No arriesgues tu inversión!</h2><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", margin: 0 }}>Riesgos de no gestionar este trámite a tiempo:</p></div></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 28 }}>{L.riesgos.map((r, i) => { const Ic = r.icon; return <div key={i} style={{ background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: 22, border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 14, alignItems: "flex-start" }}><div style={{ width: 40, height: 40, borderRadius: 8, background: "rgba(252,165,165,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Ic size={20} color="#FCA5A5" /></div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.9)", lineHeight: 1.5, margin: 0 }}>{r.text}</p></div>; })}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 32, padding: "20px 24px", background: "rgba(0,0,0,0.25)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", flexWrap: "wrap" }}><p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 16, color: "#fff", margin: 0, flex: 1, minWidth: 200 }}>Gestioná a tiempo y evitá problemas costosos.</p><Btn href={wl(L.wa)}><MessageCircle size={18} /> Consultá ahora</Btn></div>
      </div>
    </section>}

    <section style={{ padding: "64px 24px", background: "#F1F3F5" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 380px", gap: 32, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {(hasDatosGroups || (L.datos && L.datos.length > 0)) && <Card hover={false} style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "28px 28px 4px" }}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#1D3557", margin: "0 0 6px", display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 36, height: 36, borderRadius: 8, background: "#3B6B8A14", display: "flex", alignItems: "center", justifyContent: "center" }}><FileText size={18} color="#3B6B8A" /></div>{L.id === "apostilla-l" ? "¿Qué documentación necesitás Apostillar?" : "¿Qué datos necesitás?"}</h3>{L.id !== "apostilla-l" && <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", margin: "0 0 16px" }}>Si tenés dudas, envianos lo que tengas y nosotros nos ocupamos.</p>}</div>
            {hasDatosGroups ? <div style={{ padding: "0 20px 8px" }}>{L.datosGroups.map((g, i) => <Acc key={i} label={g.label} icon={g.icon} open={i === 0}>{g.items.map((item, j) => <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}><CheckCircle2 size={15} color="#3B6B8A" style={{ flexShrink: 0 }} /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#212529" }}>{item}</span></div>)}</Acc>)}</div>
            : <div style={{ padding: "0 28px 16px" }}>{L.datos.map((d, i) => <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}><CheckCircle2 size={15} color="#3B6B8A" style={{ marginTop: 2, flexShrink: 0 }} /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#212529" }}>{d}</span></div>)}</div>}
            {L.id !== "apostilla-l" && <div style={{ padding: "16px 28px 24px", background: "#F8F9FA", borderTop: "1px solid #E9ECEF" }}><div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}><Upload size={16} color="#F4A261" /><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: "#1D3557" }}>¿No tenés todos los datos? No importa.</span></div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", margin: "0 0 14px" }}>Envianos la documentación que tengas y nosotros nos encargamos.</p><Btn sm full href={wl(L.waDatos)} v="green"><MessageCircle size={14} /> Enviar datos por WhatsApp</Btn></div>}
          </Card>}
          <Card hover={false}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#1D3557", margin: "0 0 20px", display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 36, height: 36, borderRadius: 8, background: "#3B6B8A14", display: "flex", alignItems: "center", justifyContent: "center" }}><Clock size={18} color="#3B6B8A" /></div>Plazos de gestión</h3><div style={{ display: "grid", gridTemplateColumns: isMobile ? (plazosArr.length > 1 ? "repeat(2, 1fr)" : "1fr") : (plazosArr.length > 2 ? "repeat(3, 1fr)" : `repeat(${plazosArr.length}, 1fr)`), gap: 12 }}>{plazosArr.map((p, i) => { const Ic = p.icon; const isU = p.tipo.toLowerCase().includes("urgente") || p.tipo.toLowerCase().includes("express") || p.tipo.toLowerCase().includes("exprés"); return <div key={i} style={{ padding: 20, borderRadius: 10, background: isU ? "#FFF8F0" : "#F8F9FA", border: `1px solid ${isU ? "#F4A26130" : "#E9ECEF"}` }}><div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><Ic size={18} color={isU ? "#F4A261" : "#3B6B8A"} /><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: "#1D3557" }}>{p.tipo}</span></div><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 18, fontWeight: 700, color: isU ? "#F4A261" : "#3B6B8A" }}>{p.tiempo}</span></div>; })}</div></Card>
          {L.entrega && L.entrega.length > 0 && <Card hover={false}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#1D3557", margin: "0 0 20px", display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 36, height: 36, borderRadius: 8, background: "#25D36614", display: "flex", alignItems: "center", justifyContent: "center" }}><BadgeCheck size={18} color="#25D366" /></div>¿Qué recibís al finalizar?</h3>{L.entrega.map((e, i) => <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}><CheckCircle2 size={16} color="#25D366" style={{ marginTop: 2, flexShrink: 0 }} /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#212529", lineHeight: 1.5 }}>{e}</span></div>)}</Card>}
          <div style={{ background: "#1D3557", borderRadius: 14, padding: 36, textAlign: "center" }}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, color: "#F1F3F5", margin: "0 0 10px" }}>¿Listo para avanzar?</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "rgba(241,243,245,0.65)", margin: "0 0 24px" }}>Presupuesto sin cargo. Respondemos en minutos.</p><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}><Btn href={wl(L.wa)}><MessageCircle size={18} /> Pedí tu presupuesto</Btn><Btn sm href={wl(L.waAsesor)} v="outlineW"><MessageCircle size={14} /> Duda técnica</Btn></div></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, position: isMobile ? "static" : "sticky", top: 88 }}>
          <div style={{ background: "#fff", borderRadius: 14, padding: 28, boxShadow: "0 4px 20px rgba(29,53,87,0.08)", border: "2px solid #F4A261" }}><div style={{ textAlign: "center", marginBottom: 20 }}><div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#1D3557" }}>Solicitá tu trámite</div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A", margin: "4px 0 0" }}>Presupuesto sin cargo · Respuesta inmediata</p></div><Btn full href={wl(L.wa)} style={{ marginBottom: 10 }}><MessageCircle size={18} /> Pedir presupuesto</Btn><Btn full sm href={wl(L.waDatos)} v="outline"><Upload size={14} /> Enviar datos / foto</Btn><div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>{plazosArr.slice(0, 3).map((p, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}><Timer size={14} color="#3B6B8A" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A" }}>{p.tipo}: {p.tiempo}</span></div>)}<div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}><BadgeCheck size={14} color="#3B6B8A" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A" }}>Documentación oficial</span></div><div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}><Shield size={14} color="#3B6B8A" /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A" }}>Asesoramiento incluido</span></div></div></div>
          {L.review && <div style={{ background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}><div style={{ display: "flex", gap: 2, marginBottom: 10 }}>{[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#F4A261" color="#F4A261" />)}</div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#212529", lineHeight: 1.6, margin: "0 0 12px", fontStyle: "italic" }}>"{L.review.text}"</p><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13, color: "#1D3557" }}>{L.review.author} · {L.review.rubro}</span></div>}
          <div style={{ background: "#F8F9FA", borderRadius: 14, padding: 24, border: "1px solid #E9ECEF", textAlign: "center" }}><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", margin: "0 0 12px" }}>¿Precisás asesoramiento antes de pedirlo?</p><Btn sm full href={wl(L.waAsesor)} v="ghost"><MessageCircle size={14} /> Consultá con un Asesor</Btn></div>
        </div>
      </div>
    </section>

    {L.faq && L.faq.length > 0 && <section style={{ background: "#fff", padding: "64px 24px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(24px,3.5vw,34px)", color: "#1D3557", margin: "0 0 10px" }}>Preguntas frecuentes</h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#3B6B8A", margin: 0 }}>Todo lo que necesitás saber sobre {L.tagline}.</p>
        </div>
        <div>{L.faq.map((f, i) => <FI key={i} q={f.q} a={f.a} />)}</div>
        <div style={{ marginTop: 36, padding: "28px 24px", background: "#F8F9FA", borderRadius: 12, border: "1px solid #E9ECEF", textAlign: "center" }}>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#3B6B8A", margin: "0 0 14px" }}>¿Tu pregunta no está acá? Consultanos sin compromiso.</p>
          <Btn sm href={wl(L.waAsesor)} v="green"><MessageCircle size={14} /> Hacé tu consulta por WhatsApp</Btn>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": L.faq.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        }) }} />
      </div>
    </section>}
  </div>;
}

// ─── HOME ───────────────────────────────────────────────────────────────────

function HomePage({ nav }) {
  useEffect(() => { document.title = "Gestor La Plata | Gestoría Profesional en La Plata y PBA"; }, []);
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 30% 55%, rgba(59,107,138,0.55) 0%, rgba(43,70,107,0.25) 35%, rgba(29,53,87,0) 70%), #1D3557", position: "relative", overflow: "hidden" }}>
      {/* Hero a una columna (estilo HAB): contenido centrado a la izquierda, ancho contenido */}
      <div className="glp-hero-inner" style={{ maxWidth: 1140, margin: "0 auto", padding: "168px 40px 96px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 760 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 16px", borderRadius: 999, background: "linear-gradient(145deg, #F8B57E 0%, #F4A261 55%, #E89150 100%)", boxShadow: "0 4px 12px rgba(244,162,97,0.2)", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 700, color: "#1D3557", minHeight: 32, boxSizing: "border-box" }}><MessageCircle size={15} strokeWidth={2.5} aria-hidden="true" />Asesoría personalizada</span>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(244,162,97,0.12)", borderRadius: 30, padding: "8px 16px", minHeight: 32 }}><div style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", animation: "pulse 2s infinite" }} /><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#F4A261", fontWeight: 500 }}>Respondemos en minutos</span></div>
        </div>
        <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(36px,5vw,58px)", color: "#F1F3F5", margin: "0 0 20px", lineHeight: 1.08 }}>La burocracia<br /><span style={{ color: "#F4A261" }}>no tiene por qué</span> frenarte.</h1>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "rgba(241,243,245,0.7)", lineHeight: 1.65, maxWidth: 540, margin: "0 0 36px" }}>Resolvemos tus trámites registrales, municipales y habilitaciones comerciales en La Plata y toda la Provincia. Sin vueltas, sin moverte de tu casa.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><Btn sm href={wl("Hola! Quiero hacer una consulta.")} style={{ fontSize: 12, padding: "9px 16px" }}><MessageCircle size={15} /> Consultar</Btn><Btn sm v="outlineW" onClick={() => document.getElementById("srv")?.scrollIntoView({ behavior: "smooth" })} style={{ fontSize: 12, padding: "9px 16px" }}>Ver servicios <ArrowDown size={14} /></Btn></div>
        </div>
      </div>
    </section>
    {/* Barra de confianza separada (estilo HAB): 4 métricas + gestor, ancho amplio 1400 */}
    <section style={{ background: "#132437", padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 28, alignItems: "center" }}>
        {[{ icon: Star, n: "+510 reseñas", l: "5.0 ★ Google", href: "https://www.google.com/search?q=gestor+la+plata#mpd=~16740334214186789196/customers/reviews" }, { icon: BadgeCheck, n: "Mat. 10001", l: "Gestores PBA", href: MATRICULA_URL }, { icon: Shield, n: "+3.000", l: "Trámites gestionados" }, { icon: MapPin, n: "Provincia de Bs. As.", l: "Cobertura" }].map((s, i) => { const I = s.icon; const inner = <><span style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(244,162,97,0.10)", border: "1px solid rgba(244,162,97,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><I size={20} color="#F4A261" /></span><span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: "#F1F3F5" }}>{s.n}</span><span style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, color: "rgba(241,243,245,0.55)", marginTop: 2 }}>{s.l}</span></span></>; return s.href ? <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none" }}>{inner}</a> : <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>{inner}</div>; })}
      </div>
    </section>
    {/* Seguimiento de tramites. El que entra acá muchas veces ya es cliente y
        solo quiere saber cómo viene lo suyo: si no encuentra dónde mirarlo,
        escribe por WhatsApp. Vive en una página aparte, por eso va como <a>
        normal y no por nav(). */}
    <section style={{ background: "#fff", padding: "40px 24px", borderBottom: "1px solid #E9ECEF" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(20px,3vw,26px)", color: "#1D3557", margin: "0 0 6px", textAlign: "center" }}>Tu trámite, desde el celular</h2>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14.5, color: "#3B6B8A", margin: "0 auto 24px", textAlign: "center", maxWidth: 640 }}>Sin ir a ninguna oficina y sin tener que preguntarnos cómo va.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          {/* Seguimiento online: link privado por cliente (vive en /seguimiento) */}
          <div style={{ border: "1px solid #E9ECEF", borderTop: "4px solid #3B6B8A", borderRadius: 14, padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ width: 44, height: 44, borderRadius: 11, background: "rgba(29,53,87,0.07)", display: "flex", alignItems: "center", justifyContent: "center" }}><Search size={21} color="#1D3557" aria-hidden="true" /></span>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#1D3557", margin: 0 }}>Seguimiento online en tiempo real</h3>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.6, margin: 0 }}>Cuando nos encargás el trámite te damos un link privado: ves cada paso (solicitud recibida, ingresada en el Registro, informe emitido, informe disponible) y descargás el informe ahí mismo. Todos tus trámites quedan guardados en tu carpeta personal.</p>
            <a href="/seguimiento" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none", borderRadius: 8, padding: "10px 18px", color: "#1D3557", border: "2px solid #1D3557" }}>Seguí tu trámite <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
          {/* Escaneo desde el celu: app.gestorlaplata.com/fotos arma un PDF y lo manda por WhatsApp */}
          <div style={{ border: "1px solid #E9ECEF", borderTop: "4px solid #F4A261", borderRadius: 14, padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ width: 44, height: 44, borderRadius: 11, background: "rgba(244,162,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><Smartphone size={21} color="#E07A2E" aria-hidden="true" /></span>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#1D3557", margin: 0 }}>Escaneá tu documentación desde el celu</h3>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.6, margin: 0 }}>Abrís el link, sacás las fotos y se escanean solas: nos llegan en un solo PDF por WhatsApp. Gratis, sin instalar nada y sin registrarte.</p>
            <a href="https://app.gestorlaplata.com/fotos" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none", borderRadius: 8, padding: "10px 18px", color: "#fff", background: "#F4A261", border: "2px solid #F4A261" }}>Escanear ahora <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
    <section id="srv" style={{ padding: "80px 40px", background: "#F1F3F5" }}><div style={{ maxWidth: 1140, margin: "0 auto" }}><ST num="01" badge="Servicios" title={<>Encontrá la solución <span style={{ color: "#F4A261" }}>para tu trámite</span></>} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 24 }}>{MENU_SERVICES.map(s => { const I = s.icon; return <Card key={s.id} onClick={() => nav("block", s.id)} style={{ borderTop: `4px solid #1D3557`, padding: 0, overflow: "hidden", flex: "0 0 calc((100% - 20px) / 2)", minWidth: 280, maxWidth: 520 }}><div style={{ padding: "22px 22px 0" }}><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}><div style={{ width: 46, height: 46, borderRadius: 11, background: "#1D355712", display: "flex", alignItems: "center", justifyContent: "center" }}><I size={22} color="#1D3557" /></div><Bdg c={scopeColor(s.scope)}>{scopeLabel(s.scope)}</Bdg></div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17, color: "#1D3557", margin: "0 0 6px" }}>{s.title}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13.5, color: "#3B6B8A", lineHeight: 1.55, margin: 0 }}>{s.desc}</p></div>
        <div style={{ padding: "0 28px 20px", display: "flex", alignItems: "center", gap: 6, color: "#F4A261", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600 }}>VER TODOS <ArrowRight size={16} /></div></Card>; })}</div>
      <div style={{ background: "#fff", borderRadius: 14, padding: 32, marginTop: 32, maxWidth: 1060, marginLeft: "auto", marginRight: "auto", border: "1px solid #E9ECEF", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}><div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#1D3557", margin: "0 0 4px" }}>¿No sabés qué trámite necesitás?</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", margin: 0 }}>Escribinos y te orientamos sin cargo.</p></div><Btn sm href={wl("Hola! No estoy seguro qué trámite necesito. ¿Podrían orientarme?")}><MessageCircle size={14} /> Consultá ahora</Btn></div>
    </div></section>
    <section style={{ padding: "80px 40px", background: "#fff" }}><div style={{ maxWidth: 1140, margin: "0 auto" }}><ST num="02" badge="Confianza y transparencia" title={<>¿Por qué contratarnos<br /><span style={{ color: "#F4A261" }}>sin conocernos?</span></>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 , marginTop: 24 }}>{[
        { icon: Shield, t: <MatLink>Matrícula N° 10001</MatLink>, d: "Gestor Administrativo y Judicial habilitado ante los organismos de la Provincia de Bs. As." },
        { icon: Users, t: "+3.000 trámites gestionados", d: "Más de 3.000 gestiones completadas para particulares, escribanías, estudios jurídicos y comerciantes de toda la Provincia." },
        { icon: Star, t: "+510 reseñas 5 estrellas en Google", d: "Podés leerlas antes de iniciar la gestión." },
        { icon: Smartphone, t: "Documentación 100% oficial", d: "Todos los documentos son emitidos directamente por los organismos. Tienen firma digital y código QR." },
        { icon: MessageCircle, t: "Seguimiento activo por WhatsApp", d: "Informamos el estado de cada gestión y respondemos durante todo el proceso." },
        { icon: Shield, t: "Precio final", d: "El presupuesto incluye honorarios y timbrados. No hay costos ocultos." }
      ].map((d, i) => { const I = d.icon; return <div key={i} style={{ background: "#F8F9FA", borderRadius: 14, padding: 28, border: "1px solid #E9ECEF", display: "flex", gap: 16, alignItems: "flex-start" }}><div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(29,53,87,0.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><I size={22} color="#1D3557" /></div><div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: "#1D3557", margin: "0 0 8px" }}>{d.t}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.6, margin: 0 }}>{d.d}</p></div></div>; })}</div>
      <div style={{ background: "#1D3557", borderRadius: 14, padding: "24px 32px", marginTop: 32, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}><div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "#F1F3F5", margin: "0 0 4px" }}>¿Querés verificar nuestra identidad?</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(241,243,245,0.6)", margin: 0 }}>Calle 49 N° 1295, La Plata, Buenos Aires</p></div><Btn sm href={GOOGLE_REVIEWS_URL}><Star size={14} /> Ver reseñas en Google</Btn></div>
    </div></section>
    <section style={{ padding: "80px 40px", background: "#F1F3F5" }}><div style={{ maxWidth: 1140, margin: "0 auto" }}><ST num="03" badge="Nuestro compromiso" title={<>Garantías escritas,<br /><span style={{ color: "#F4A261" }}>no promesas vacías</span></>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, maxWidth: 1000, margin: "0 auto" , marginTop: 24 }}>{[
        { n: "01", c: "#1D3557", t: "Si el error es nuestro, lo corregimos sin costo", d: "Antes de presentar, revisamos cada dato y requisito. Si hay un error imputable a nuestra gestión, lo corregimos y reingresamos sin costo adicional." },
        { n: "02", c: "#1D3557", t: "Presupuesto cerrado antes de empezar", d: "Acordamos el precio total por adelantado. El monto que cotizamos incluye honorarios y timbrados." },
        { n: "03", c: "#1D3557", t: "Documentación oficial", d: "Todo lo que entregamos es documentación emitida por el organismo correspondiente, con firma digital y/o código QR verificable." }
      ].map((g, i) => <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 24, position: "relative", border: "1px solid #E9ECEF", borderTop: `4px solid ${g.c}` }}><div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 36, color: g.c, opacity: 0.25, lineHeight: 1, marginBottom: 12 }}>{g.n}</div><div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10 }}><CheckCircle2 size={18} color={g.c} style={{ flexShrink: 0, marginTop: 2 }} /><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: "#1D3557", margin: 0, lineHeight: 1.3 }}>{g.t}</h3></div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A", lineHeight: 1.65, margin: 0 }}>{g.d}</p></div>)}</div>
    </div></section>
    <section style={{ padding: "80px 40px", background: "#fff" }}><div style={{ maxWidth: 1140, margin: "0 auto" }}><ST num="04" badge="Testimonios" title={<>Lo que dicen quienes <span style={{ color: "#F4A261" }}>ya confiaron en nosotros</span></>} /><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>{REVIEWS.map((r, i) => <div key={i} style={{ background: "#F8F9FA", borderRadius: 14, padding: 32, position: "relative", border: "1px solid #E9ECEF" }}><div style={{ position: "absolute", top: 16, right: 20, fontFamily: "Georgia,serif", fontSize: 72, color: "#3B6B8A", opacity: 0.08, lineHeight: 1 }}>"</div><div style={{ display: "flex", gap: 2, marginBottom: 16 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={16} fill="#F4A261" color="#F4A261" />)}</div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#212529", lineHeight: 1.7, margin: "0 0 20px", position: "relative", zIndex: 1 }}>{r.text}</p><div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1D3557", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#F1F3F5" }}>{r.author[0]}</span></div><div><div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: "#1D3557" }}>{r.author}</div><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: "#3B6B8A" }}>{r.rubro}</div></div></div></div>)}</div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Btn sm onClick={() => nav("resenas")} v="outline"><Star size={14} /> Ver las {META_RESENAS.total} reseñas, con nuestras respuestas</Btn>
          </div>
        </div></section>
    <section style={{ padding: "80px 40px", background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: "linear-gradient(135deg, rgba(69,123,157,0.1), transparent)" }} /><div style={{ maxWidth: 1140, margin: "0 auto", position: "relative", zIndex: 1 }}><ST num="05" badge="Diferenciales" title={<>¿Por qué <span style={{ color: "#F4A261" }}>elegirnos?</span></>} light /><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>{[{ icon: MapPin, t: "Enfoque 100% Local", d: "Dominamos cada dependencia de La Plata y PBA." }, { icon: Zap, t: "Agilidad Real", d: "Presencia diaria en mesas de entrada. Respuesta rápida garantizada." }, { icon: Shield, t: "Rigurosidad Técnica", d: "Revisamos todo antes de presentar. Cero rechazos." }, { icon: Smartphone, t: "100% Digital", d: "Todo por WhatsApp. Seguimiento en tiempo real." }].map((d, i) => { const I = d.icon; return <div key={i} style={{ padding: 32, borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}><div style={{ width: 48, height: 48, borderRadius: 10, background: "rgba(244,162,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}><I size={24} color="#F4A261" /></div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#F1F3F5", margin: "0 0 8px" }}>{d.t}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(241,243,245,0.6)", lineHeight: 1.7, margin: 0 }}>{d.d}</p></div>; })}</div></div></section>
    <section style={{ padding: "80px 40px", background: "#F1F3F5" }}><div style={{ maxWidth: 1000, margin: "0 auto" }}><ST num="06" badge="Proceso" title={<>Cómo <span style={{ color: "#F4A261" }}>Trabajamos</span></>} sub="4 pasos. Sin moverte de tu casa." /><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>{[{ n: "01", t: "Consulta", d: "Escribinos por WhatsApp. Te pasamos presupuesto sin cargo.", icon: Send, c: "#1D3557" }, { n: "02", t: "Confirmación", d: "Abonás por transferencia o Mercado Pago.", icon: CircleDollarSign, c: "#3B6B8A" }, { n: "03", t: "Gestión", d: "Ingresamos y hacemos seguimiento activo.", icon: Search, c: "#1D3557" }, { n: "04", t: "Entrega", d: "Vía WhatsApp o Correo electrónico.", icon: BadgeCheck, c: "#3B6B8A" }].map((s, i) => { const I = s.icon; return <div key={i} style={{ textAlign: "center", padding: "20px 24px" }}><div style={{ width: 70, height: 70, borderRadius: "50%", background: s.c, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: `0 8px 24px ${s.c}33`, position: "relative" }}><I size={28} color="#fff" /><div style={{ position: "absolute", top: -6, right: -6, width: 26, height: 26, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 11, color: s.c, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>{s.n}</div></div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17, color: "#1D3557", margin: "0 0 8px" }}>{s.t}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.6, margin: 0 }}>{s.d}</p></div>; })}</div><div style={{ textAlign: "center", marginTop: 40 }}><Btn href={wl("Hola! Quiero iniciar un trámite.")} v="primary"><MessageCircle size={18} /> Empezá tu trámite ahora</Btn></div></div></section>
    <section style={{ padding: "80px 40px", background: "#fff" }}><div style={{ maxWidth: 800, margin: "0 auto" }}><ST num="07" badge="FAQ" title={<>Preguntas <span style={{ color: "#F4A261" }}>Frecuentes</span></>} />{FAQ.map((f, i) => <FI key={i} q={f.q} a={f.a} />)}<div style={{ textAlign: "center", marginTop: 32 }}><Btn sm href={wl("Hola! Tengo una duda.")} v="outline"><MessageCircle size={14} /> Consultá con un Asesor</Btn></div></div></section>
    <section style={{ padding: "60px 24px", background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)" }}><div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}><img src="/isotipo-glp.png" alt="Gestor La Plata" width="120" height="120" style={{ width: 120, height: 120, objectFit: "contain", display: "block", margin: "0 auto 10px" }} /><h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(24px,3.5vw,34px)", color: "#F1F3F5", margin: "0 0 12px" }}>¿Listo para <span style={{ color: "#F4A261" }}>resolver</span> tu trámite?</h2><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "rgba(241,243,245,0.65)", margin: "0 0 32px" }}>Presupuesto sin cargo. Respondemos en minutos.</p><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}><Btn sm href={wl("Hola, necesito habilitar un local en La Plata.\n¿Me podés asesorar sobre qué necesito?")} style={{ fontSize: 12, padding: "10px 18px" }}><MessageCircle size={15} /> Escribinos por WhatsApp →</Btn></div></div></section>
  </div>;
}

// ─── BLOCK / SUB / ABOUT ────────────────────────────────────────────────────

function BlockPage({ service: s, nav }) {
  // Si la categoria deriva a Habilitaciones La Plata, mostramos el derivador
  // (el title lo setea DerivadorHAB). El useEffect solo aplica al hub normal.
  useEffect(() => { if (!s.derivaA) document.title = `${s.title} | Gestor La Plata`; }, [s]);
  if (s.derivaA) return <DerivadorHAB landing={{ title: s.derivaTitle || s.title, seoTitle: `${s.title} | Gestor La Plata`, derivaA: s.derivaA, wa: "Hola, necesito asesoramiento sobre una habilitación comercial en La Plata." }} nav={nav} />;
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 70px" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> Inicio</button><div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}><Bdg c={scopeColor(s.scope)} lg>{scopeLabel(s.scope)}</Bdg><PillAsesoria /></div><h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", color: "#F1F3F5", margin: "16px 0 8px" }}>{s.title}</h1><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: "rgba(241,243,245,0.7)", maxWidth: 600 }}>{s.desc}</p></div></section>
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><ST badge="Servicios" title="Elegí el que necesitás" />
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>{s.subs.map(sub => <Card key={sub.id} onClick={() => nav("sub", s.id, sub.id)} style={{ borderLeft: `4px solid ${s.color}` }}>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#1D3557", margin: "0 0 8px" }}>{sub.title}</h3>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.6, margin: "0 0 12px" }}>{sub.desc}</p>
        {/* Show human questions */}
        {sub.landings.length > 1 && <div style={{ marginBottom: 12 }}>{sub.landings.map((l, i) => <div key={i} style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#212529", marginBottom: 4, fontStyle: "italic" }}>{l.pregunta}</div>)}</div>}
        {sub.landings.length === 1 && <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#212529", margin: "0 0 12px", fontStyle: "italic" }}>{sub.landings[0].pregunta}</p>}
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#F4A261", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600 }}>{"VER DETALLE"} <ChevronRight size={16} /></div>
      </Card>)}</div>
      <div style={{ background: "#fff", borderRadius: 14, padding: 32, marginTop: 32, border: "1px solid #E9ECEF", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}><div><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#1D3557", margin: "0 0 4px" }}>¿No sabés qué trámite necesitás?</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", margin: 0 }}>Escribinos y te orientamos sin cargo.</p></div><Btn sm href={wl("Hola! No estoy seguro qué trámite necesito. ¿Podrían orientarme?")}><MessageCircle size={14} /> Consultá ahora</Btn></div>
    </div></section>
  </div>;
}

function SubPage({ service: s, sub, nav }) {
  useEffect(() => { document.title = `${sub.title} | Gestor La Plata`; }, [sub]);
  if (sub.landings.length === 1) return <EnhancedLanding service={s} sub={sub} landing={sub.landings[0]} nav={nav} />;
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 70px" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><button onClick={() => nav("block", s.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> {s.title}</button><div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}><PillAsesoria /></div><h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(26px,4vw,40px)", color: "#F1F3F5", margin: "8px 0" }}>{sub.title}</h1><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "rgba(241,243,245,0.7)", maxWidth: 600 }}>{sub.desc}</p></div></section>
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><ST badge="Trámites" title="Identificá tu situación" />
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>{sub.landings.map(l => <Card key={l.id} onClick={() => nav("landing", s.id, sub.id, l.id)} style={{ borderLeft: "4px solid #F4A261" }}>
        {/* Pregunta como título de tarjeta */}
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 17, color: "#1D3557", margin: "0 0 4px" }}>{l.pregunta}</h3>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: 13, color: "#F4A261", margin: "0 0 10px" }}>{l.title}</p>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#3B6B8A", lineHeight: 1.5, margin: "0 0 12px" }}>{l.intro.substring(0, 120)}...</p>
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#F4A261", fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600 }}>VER DETALLE <ChevronRight size={16} /></div>
      </Card>)}</div>
    </div></section>
  </div>;
}

function AboutPage({ nav }) {
  useEffect(() => { document.title = "Quiénes Somos | Gestor La Plata"; }, []);
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 70px" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> Inicio</button><Bdg c="#F4A261" lg>Nosotros</Bdg><h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", color: "#F1F3F5", margin: "16px 0 12px" }}>Quiénes Somos</h1><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: "rgba(241,243,245,0.75)", maxWidth: 640 }}>Especialistas en Gestión Registral y Municipal.</p></div></section>
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><ST badge="Nosotros" title="Quiénes Somos" /><Card hover={false} style={{ marginBottom: 24, borderLeft: "4px solid #3B6B8A" }}><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#212529", lineHeight: 1.7 }}>Somos un equipo de profesionales dedicados a destrabar y agilizar trámites complejos ante organismos provinciales (RPBA, ARBA, Registro de las Personas) y municipales (Municipalidad de La Plata / APR).</p><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#212529", lineHeight: 1.7, marginTop: 16 }}>Nuestra misión es simple: absorber tu estrés administrativo para que la burocracia no detenga tus proyectos. Brindamos seguridad jurídica a particulares, comerciantes, escribanías y estudios jurídicos, garantizando que cada documento y habilitación cumpla con la normativa vigente.</p><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "#212529", lineHeight: 1.7, marginTop: 16 }}>Gestor La Plata está a cargo de Santiago Adrián Ippolito, Gestor Administrativo y Judicial <MatLink>Matricula 10001</MatLink>. Con sede en Calle 49 N° 1295, La Plata, Provincia de Buenos Aires. Contacto: contacto@gestorlaplata.com</p></Card><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>{[{ icon: MapPin, t: "Enfoque Local", d: "Dominamos los criterios de cada dependencia de La Plata y PBA." }, { icon: Zap, t: "Tiempos Optimizados", d: "Impulsamos tus trámites de forma constante. Resultados rápidos." }, { icon: Shield, t: "Rigurosidad", d: "Controlamos cada detalle y exigencia legal antes de presentar. Objetivo: cero rechazos." }, { icon: Users, t: "Atención Humana", d: "Un asesor asignado que conoce tu caso de principio a fin." }].map((d, i) => { const I = d.icon; return <Card key={i} hover={false} style={{ borderLeft: "4px solid #F4A261" }}><I size={24} color="#F4A261" style={{ marginBottom: 12 }} /><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, color: "#1D3557", margin: "0 0 6px" }}>{d.t}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A", margin: 0 }}>{d.d}</p></Card>; })}</div></div></section>
    {/* Números */}
    <section style={{ padding: "60px 24px", background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>{[{ n: "+3.000", l: "Trámites gestionados", icon: BadgeCheck }, { n: "+360", l: "Reseñas 5 estrellas", icon: Star }, { n: "4", l: "Áreas de gestión", icon: FileText }, { n: "PBA", l: "Toda la Provincia", icon: Globe }].map((s, i) => { const I = s.icon; return <div key={i} style={{ textAlign: "center", padding: 28, borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}><div style={{ width: 48, height: 48, borderRadius: 10, background: "rgba(244,162,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><I size={24} color="#F4A261" /></div><div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 32, color: "#F1F3F5", lineHeight: 1 }}>{s.n}</div><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(241,243,245,0.6)", marginTop: 8 }}>{s.l}</div></div>; })}</div></div></section>
    {/* Organismos */}
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><ST badge="Alcance" title="Organismos donde operamos" /><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>{[{ icon: Landmark, t: "RPBA", d: "Registro de la Propiedad Inmueble de la Provincia de Buenos Aires" }, { icon: Building2, t: "ARBA / Catastro", d: "Agencia de Recaudación de Buenos Aires y Dirección de Catastro" }, { icon: ScrollText, t: "Registro de las Personas", d: "Casa Central en La Plata – Actas de toda la Provincia" }, { icon: Store, t: "Municipalidad de La Plata", d: "Habilitaciones comerciales, permisos y publicidad – APR" }].map((o, i) => { const I = o.icon; return <Card key={i} hover={false} style={{ borderLeft: "4px solid #3B6B8A" }}><I size={24} color="#3B6B8A" style={{ marginBottom: 12 }} /><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, color: "#1D3557", margin: "0 0 6px" }}>{o.t}</h3><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "#3B6B8A", margin: 0 }}>{o.d}</p></Card>; })}</div></div></section>
    {/* Testimonios */}
    <section style={{ padding: "60px 24px", background: "#fff" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><ST badge="Testimonios" title="Lo que dicen nuestros clientes" /><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>{REVIEWS.slice(0, 3).map((r, i) => <div key={i} style={{ background: "#F8F9FA", borderRadius: 14, padding: 32, position: "relative", border: "1px solid #E9ECEF" }}><div style={{ position: "absolute", top: 16, right: 20, fontFamily: "Georgia,serif", fontSize: 72, color: "#3B6B8A", opacity: 0.08, lineHeight: 1 }}>"</div><div style={{ display: "flex", gap: 2, marginBottom: 16 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={16} fill="#F4A261" color="#F4A261" />)}</div><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#212529", lineHeight: 1.7, margin: "0 0 20px", position: "relative", zIndex: 1 }}>{r.text}</p><div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1D3557", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 16, color: "#F1F3F5" }}>{r.author[0]}</span></div><div><div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, color: "#1D3557" }}>{r.author}</div><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: "#3B6B8A" }}>{r.rubro}</div></div></div></div>)}</div><div style={{ textAlign: "center", marginTop: 32 }}><Btn sm onClick={() => nav("resenas")} v="outline"><Star size={14} /> Ver las {META_RESENAS.total} reseñas, con nuestras respuestas</Btn></div></div></section>
    {/* CTA final */}
    <section style={{ padding: "60px 24px", background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)" }}><div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}><img src="/isotipo-glp.png" alt="Gestor La Plata" width="120" height="120" style={{ width: 120, height: 120, objectFit: "contain", display: "block", margin: "0 auto 10px" }} /><h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(24px,3.5vw,34px)", color: "#F1F3F5", margin: "0 0 12px" }}>¿Listo para <span style={{ color: "#F4A261" }}>resolver</span> tu trámite?</h2><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "rgba(241,243,245,0.65)", margin: "0 0 32px" }}>Presupuesto sin cargo. Respondemos en minutos.</p><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}><Btn href={wl("Hola! Quiero hacer una consulta.")}><MessageCircle size={18} /> Consultá ahora</Btn><Btn v="outlineW" onClick={() => nav("home")}>Ver servicios <ArrowRight size={16} /></Btn></div></div></section>
  </div>;
}

// ─── PRIVACY ────────────────────────────────────────────────────────────────

function PrivacyPage({ nav }) {
  useEffect(() => { document.title = "Política de Privacidad | Gestor La Plata"; }, []);
  const S = ({ t, children }) => <div style={{ marginBottom: 28 }}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#1D3557", margin: "0 0 10px" }}>{t}</h3><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#212529", lineHeight: 1.7 }}>{children}</div></div>;
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 70px" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> Inicio</button><h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", color: "#F1F3F5", margin: "8px 0 12px" }}>Política de Privacidad</h1><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: "rgba(241,243,245,0.75)", maxWidth: 640 }}>Última actualización: Abril 2026</p></div></section>
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 800, margin: "0 auto" }}>
      <Card hover={false} style={{ marginBottom: 24 }}>
        <div style={{ background: "#E9ECEF", borderRadius: 8, padding: "16px 20px", marginBottom: 24, borderLeft: "4px solid #3B6B8A" }}><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#212529", lineHeight: 1.7, margin: 0 }}><strong>Responsable del sitio:</strong> Santiago Adrian Ippolito — CUIT 20-32584955-0 — Calle 49 N° 1295, La Plata, Buenos Aires, Argentina — gestorlaplata.ok@gmail.com / contacto@gestorlaplata.com</p></div>
        <S t="1. Responsable del tratamiento">
          <p style={{ margin: "0 0 8px" }}><strong>Gestor La Plata</strong> (en adelante, "el Estudio"), con domicilio operativo en la ciudad de La Plata, Provincia de Buenos Aires, República Argentina, es el responsable del tratamiento de los datos personales recolectados a través de este sitio web y sus canales de comunicación.</p>
          <p style={{ margin: 0 }}>Contacto: <strong>contacto@gestorlaplata.com</strong> · WhatsApp: <strong>221-488-6197</strong></p>
        </S>
        <S t="2. Datos que recopilamos">
          <p style={{ margin: "0 0 8px" }}>Recopilamos únicamente la información que vos nos proporcionás de forma voluntaria al contactarnos por WhatsApp, e-mail o formularios de consulta:</p>
          <p style={{ margin: "0 0 4px" }}>· Nombre y apellido</p>
          <p style={{ margin: "0 0 4px" }}>· Número de teléfono y/o dirección de correo electrónico</p>
          <p style={{ margin: "0 0 4px" }}>· Datos vinculados al trámite solicitado (partidas, matrículas, CUIT, direcciones de inmuebles, etc.)</p>
          <p style={{ margin: 0 }}>· Documentación que nos envíes para gestionar tu trámite</p>
        </S>
        <S t="3. Finalidad del tratamiento">
          <p style={{ margin: "0 0 4px" }}>Usamos tus datos exclusivamente para:</p>
          <p style={{ margin: "0 0 4px" }}>· Responder tus consultas y brindarte presupuestos</p>
          <p style={{ margin: "0 0 4px" }}>· Gestionar los trámites que nos encomendás ante organismos públicos</p>
          <p style={{ margin: "0 0 4px" }}>· Mantenerte informado sobre el estado de tus gestiones</p>
          <p style={{ margin: 0 }}>· Enviarte comunicaciones relevantes vinculadas a tu trámite (vencimientos, novedades normativas)</p>
        </S>
        <S t="4. Cookies y tecnologías similares">
          <p style={{ margin: "0 0 8px" }}>Este sitio web utiliza cookies propias y de terceros para:</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Cookies técnicas:</strong> necesarias para el correcto funcionamiento del sitio (sesión, preferencias de navegación).</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Cookies analíticas:</strong> recopilan información anónima sobre cómo usás el sitio para mejorar nuestro servicio (Google Analytics u otras herramientas de medición).</p>
          <p style={{ margin: 0 }}>Podés aceptar o rechazar las cookies desde el banner que aparece al ingresar al sitio. También podés configurar tu navegador para bloquear o eliminar cookies en cualquier momento.</p>
        </S>
        <S t="5. Compartición de datos">
          <p style={{ margin: "0 0 8px" }}>Tus datos personales no se venden, alquilan ni ceden a terceros con fines comerciales. Solo compartimos información cuando es estrictamente necesario para:</p>
          <p style={{ margin: "0 0 4px" }}>· Presentar documentación ante organismos públicos en tu nombre (RPBA, ARBA, Registro de las Personas, Municipalidad de La Plata, entre otros)</p>
          <p style={{ margin: 0 }}>· Cumplir con obligaciones legales o requerimientos judiciales</p>
        </S>
        <S t="6. Conservación de datos">
          <p style={{ margin: 0 }}>Conservamos tus datos durante el tiempo necesario para cumplir con la finalidad para la cual fueron recolectados y, posteriormente, durante los plazos de prescripción legal aplicables. Una vez cumplido el plazo, los datos se eliminan o anonimizan.</p>
        </S>
        <S t="7. Tus derechos">
          <p style={{ margin: "0 0 8px" }}>En virtud de la Ley 25.326 de Protección de Datos Personales de la República Argentina, tenés derecho a:</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Acceso:</strong> conocer qué datos tenemos sobre vos</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Rectificación:</strong> solicitar la corrección de datos inexactos</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Supresión:</strong> pedir la eliminación de tus datos cuando ya no sean necesarios</p>
          <p style={{ margin: "0 0 8px" }}>· <strong>Oposición:</strong> oponerte al tratamiento de tus datos en determinadas circunstancias</p>
          <p style={{ margin: 0 }}>Para ejercer estos derechos, escribinos a <strong>contacto@gestorlaplata.com</strong> o por WhatsApp al <strong>221-488-6197</strong>.</p>
        </S>
        <S t="8. Seguridad">
          <p style={{ margin: 0 }}>Implementamos medidas técnicas y organizativas razonables para proteger tus datos personales contra el acceso no autorizado, la pérdida, destrucción o alteración. Sin embargo, ningún sistema de transmisión o almacenamiento digital es 100% seguro.</p>
        </S>
        <S t="9. Modificaciones a esta política">
          <p style={{ margin: 0 }}>Nos reservamos el derecho de actualizar esta Política de Privacidad en cualquier momento. Cualquier cambio será publicado en esta misma página con la fecha de última actualización. Te recomendamos revisarla periódicamente.</p>
        </S>
        <S t="10. Contacto">
          <p style={{ margin: 0 }}>Si tenés dudas o consultas sobre esta Política de Privacidad, podés comunicarte con nosotros a través de <strong>contacto@gestorlaplata.com</strong> o por WhatsApp al <strong>221-488-6197</strong>.</p>
        </S>
      </Card>
      <div style={{ textAlign: "center", marginTop: 24 }}><Btn sm onClick={() => nav("home")} v="outline"><ChevronLeft size={14} /> Volver al inicio</Btn></div>
    </div></section>
  </div>;
}

// ─── COOKIES POLICY ─────────────────────────────────────────────────────────

function CookiesPolicyPage({ nav }) {
  useEffect(() => { document.title = "Política de Cookies | Gestor La Plata"; }, []);
  const S = ({ t, children }) => <div style={{ marginBottom: 28 }}><h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 18, color: "#1D3557", margin: "0 0 10px" }}>{t}</h3><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "#212529", lineHeight: 1.7 }}>{children}</div></div>;
  return <div>
    <section style={{ background: "radial-gradient(ellipse at 28% 25%, #2B466B 0%, rgba(43,70,107,0) 55%), linear-gradient(150deg, #24395B 0%, #1D3557 50%, #15223A 100%)", padding: "130px 24px 70px" }}><div style={{ maxWidth: 1200, margin: "0 auto" }}><button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter',sans-serif", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, padding: 0 }}><ChevronLeft size={16} /> Inicio</button><h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", color: "#F1F3F5", margin: "8px 0 12px" }}>Política de Cookies</h1><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: "rgba(241,243,245,0.75)", maxWidth: 640 }}>Última actualización: Abril 2026</p></div></section>
    <section style={{ padding: "60px 24px", background: "#F1F3F5" }}><div style={{ maxWidth: 800, margin: "0 auto" }}>
      <Card hover={false} style={{ marginBottom: 24 }}>
        <S t="1. ¿Qué son las cookies?">
          <p style={{ margin: 0 }}>Las cookies son pequeños archivos de texto que los sitios web almacenan en tu dispositivo (computadora, celular o tablet) cuando los visitás. Sirven para que el sitio recuerde información sobre tu visita, como tus preferencias de navegación, lo que hace que tu experiencia sea más eficiente y personalizada.</p>
        </S>
        <S t="2. ¿Qué tipos de cookies usamos?">
          <p style={{ margin: "0 0 12px" }}>En <strong>gestorlaplata.com</strong> utilizamos los siguientes tipos de cookies:</p>
          <div style={{ background: "#F8F9FA", borderRadius: 10, padding: 20, marginBottom: 12, border: "1px solid #E9ECEF" }}>
            <p style={{ margin: "0 0 4px" }}><strong style={{ color: "#1D3557" }}>Cookies técnicas (necesarias)</strong></p>
            <p style={{ margin: "0 0 4px", fontSize: 14, color: "#3B6B8A" }}>Son imprescindibles para que el sitio funcione correctamente.</p>
            <p style={{ margin: "0 0 4px" }}>· Recordar tu elección sobre el banner de cookies</p>
            <p style={{ margin: "0 0 4px" }}>· Mantener la sesión de navegación activa</p>
            <p style={{ margin: 0 }}>· Garantizar la seguridad del sitio</p>
          </div>
          <div style={{ background: "#F8F9FA", borderRadius: 10, padding: 20, marginBottom: 12, border: "1px solid #E9ECEF" }}>
            <p style={{ margin: "0 0 4px" }}><strong style={{ color: "#1D3557" }}>Cookies analíticas</strong></p>
            <p style={{ margin: "0 0 4px", fontSize: 14, color: "#3B6B8A" }}>Nos ayudan a entender cómo interactúan los visitantes con el sitio.</p>
            <p style={{ margin: "0 0 4px" }}>· Páginas visitadas y tiempo de permanencia</p>
            <p style={{ margin: "0 0 4px" }}>· Origen del tráfico (buscador, redes sociales, directo)</p>
            <p style={{ margin: 0 }}>· Dispositivo y navegador utilizado</p>
          </div>
          <div style={{ background: "#F8F9FA", borderRadius: 10, padding: 20, border: "1px solid #E9ECEF" }}>
            <p style={{ margin: "0 0 4px" }}><strong style={{ color: "#1D3557" }}>Cookies de terceros</strong></p>
            <p style={{ margin: "0 0 4px", fontSize: 14, color: "#3B6B8A" }}>Provienen de servicios externos integrados en nuestro sitio.</p>
            <p style={{ margin: "0 0 4px" }}>· <strong>Google Analytics:</strong> medición de tráfico y comportamiento de navegación (datos anonimizados)</p>
            <p style={{ margin: 0 }}>· <strong>WhatsApp:</strong> botón de contacto directo</p>
          </div>
        </S>
        <S t="3. ¿Para qué usamos las cookies?">
          <p style={{ margin: "0 0 4px" }}>· Garantizar el funcionamiento técnico del sitio web</p>
          <p style={{ margin: "0 0 4px" }}>· Analizar de forma anónima el uso del sitio para mejorar nuestro servicio</p>
          <p style={{ margin: "0 0 4px" }}>· Recordar tus preferencias de navegación</p>
          <p style={{ margin: 0 }}>· Medir la efectividad de nuestras comunicaciones</p>
        </S>
        <S t="4. Duración de las cookies">
          <p style={{ margin: "0 0 4px" }}>· <strong>Cookies de sesión:</strong> se eliminan automáticamente al cerrar el navegador.</p>
          <p style={{ margin: 0 }}>· <strong>Cookies persistentes:</strong> permanecen en tu dispositivo durante un período determinado (generalmente entre 30 días y 2 años) o hasta que las elimines manualmente.</p>
        </S>
        <S t="5. ¿Cómo gestionar las cookies?">
          <p style={{ margin: "0 0 8px" }}>Podés controlar y gestionar las cookies de varias formas:</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Desde nuestro banner:</strong> al ingresar al sitio podés aceptar o rechazar las cookies no esenciales.</p>
          <p style={{ margin: "0 0 8px" }}>· <strong>Desde tu navegador:</strong> todos los navegadores permiten configurar, bloquear o eliminar cookies desde su panel de ajustes.</p>
          <p style={{ margin: "0 0 4px", fontSize: 14, color: "#3B6B8A" }}>Configuración por navegador:</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</p>
          <p style={{ margin: "0 0 4px" }}>· <strong>Safari:</strong> Preferencias → Privacidad → Cookies</p>
          <p style={{ margin: "0 0 8px" }}>· <strong>Edge:</strong> Configuración → Privacidad → Cookies</p>
          <p style={{ margin: 0, fontSize: 14, color: "#3B6B8A" }}>Tené en cuenta que bloquear todas las cookies puede afectar el funcionamiento de algunos elementos del sitio.</p>
        </S>
        <S t="6. Base legal">
          <p style={{ margin: 0 }}>El tratamiento de datos a través de cookies se realiza conforme a la Ley 25.326 de Protección de Datos Personales de la República Argentina y la normativa complementaria aplicable. Las cookies técnicas se procesan por interés legítimo; las cookies analíticas y de terceros se procesan con tu consentimiento previo.</p>
        </S>
        <S t="7. Actualizaciones">
          <p style={{ margin: 0 }}>Esta Política de Cookies puede actualizarse periódicamente. Cualquier cambio será publicado en esta misma página con la fecha de última actualización.</p>
        </S>
        <S t="8. Contacto">
          <p style={{ margin: 0 }}>Si tenés consultas sobre nuestra Política de Cookies, escribinos a <strong>contacto@gestorlaplata.com</strong> o por WhatsApp al <strong>221-488-6197</strong>.</p>
        </S>
      </Card>
      <div style={{ textAlign: "center", marginTop: 24 }}><Btn sm onClick={() => nav("home")} v="outline"><ChevronLeft size={14} /> Volver al inicio</Btn></div>
    </div></section>
  </div>;
}

// ─── SEO ROUTING ────────────────────────────────────────────────────────────

const SLUGS = {
  // Pagina de reseñas
  resenas: "resenas",
  // Bloques de servicio
  registrales: "servicios-registrales",
  arba: "arba-y-catastro",
  actas: "actas-e-inscripciones",
  habilitaciones: "habilitaciones-comerciales",
  permisos: "permisos-y-publicidad",
  // Subs (solo las que tienen más de 1 landing)
  informes: "informes-registrales",
  // Landings individuales
  dominio: "informe-de-dominio",
  titularidad: "indice-de-titularidad",
  anotaciones: "anotaciones-personales",
  frecuencia: "informe-de-frecuencia",
  "copias-reg": "copia-de-asiento",
  "estudio-titulo": "estudio-de-titulo",
  "plancheta-l": "antecedentes-catastrales",
  "plano-l": "copia-de-plano",
  "valuacion-l": "valuacion-fiscal",
  "agrimensores-l": "servicio-agrimensores",
  "actas-l": "actas-registro-civil",
  "divorcio-l": "inscripcion-divorcio",
  "apostilla-l": "apostilla-de-la-haya",
  "alta-l": "alta-comercial",
  "transferencia-l": "transferencia-comercial",
  "baja-l": "baja-comercial",
  "publicidad-l": "publicidad-la-plata",
  "reba-l": "reba-la-plata",
  // Páginas estáticas
  about: "quienes-somos",
  privacy: "politica-de-privacidad",
  cookies: "politica-de-cookies",
};

const SLUG_REVERSE = Object.fromEntries(Object.entries(SLUGS).map(([k, v]) => [v, k]));

function stateToPath(r) {
  if (r.p === "home") return "/";
  if (r.p === "resenas") return "/" + SLUGS.resenas;
  if (r.p === "about") return "/" + SLUGS.about;
  if (r.p === "privacy") return "/" + SLUGS.privacy;
  if (r.p === "cookies") return "/" + SLUGS.cookies;
  if (r.p === "landing" && r.l) return "/" + (SLUGS[r.l] || r.l);
  if (r.p === "sub" && r.s) return "/" + (SLUGS[r.s] || r.s);
  if (r.p === "block" && r.b) return "/" + (SLUGS[r.b] || r.b);
  return "/";
}

function pathToState(path) {
  const slug = path.replace(/^\//, "").replace(/\/$/, "") || "";
  if (!slug) return { p: "home" };
  const key = SLUG_REVERSE[slug];
  if (!key) return { p: "home" };
  // Static pages
  if (key === "resenas") return { p: "resenas" };
  if (key === "about") return { p: "about" };
  if (key === "privacy") return { p: "privacy" };
  if (key === "cookies") return { p: "cookies" };
  // Block (service category)?
  const blk = SERVICES.find(s => s.id === key);
  if (blk) return { p: "block", b: key };
  // Sub?
  for (const svc of SERVICES) {
    const sub = svc.subs.find(s => s.id === key);
    if (sub) {
      if (sub.landings.length === 1) return { p: "landing", b: svc.id, s: sub.id, l: sub.landings[0].id };
      return { p: "sub", b: svc.id, s: sub.id };
    }
    // Landing?
    for (const sb of svc.subs) {
      const ln = sb.landings.find(l => l.id === key);
      if (ln) return { p: "landing", b: svc.id, s: sb.id, l: ln.id };
    }
  }
  return { p: "home" };
}

function getMetaDescription(r, cs, csub, cl) {
  if (r.p === "landing" && cl) return cl.intro.substring(0, 155) + "...";
  if (r.p === "block" && cs) return `${cs.title} en La Plata y PBA. ${cs.desc}. Gestoría profesional con seguimiento digital.`;
  if (r.p === "sub" && csub) return `${csub.title}: ${csub.desc}. Gestión profesional en La Plata y Provincia de Buenos Aires.`;
  if (r.p === "resenas") return `Las ${META_RESENAS.total} reseñas publicadas en Google de Gestor La Plata, completas y con nuestra respuesta. Promedio 5,0. Buscalas por tramite.`;
  if (r.p === "about") return "Gestor La Plata: especialistas en gestión registral y municipal. Equipo profesional dedicado a destrabar trámites en La Plata y PBA.";
  if (r.p === "privacy") return "Política de Privacidad de Gestor La Plata. Conocé cómo protegemos tus datos personales.";
  if (r.p === "cookies") return "Política de Cookies de Gestor La Plata. Información sobre el uso de cookies en nuestro sitio web.";
  return "Gestoría profesional en La Plata y Provincia de Buenos Aires. Trámites registrales, habilitaciones comerciales, ARBA, actas y más. Respuesta inmediata por WhatsApp.";
}

function getCanonical(path) {
  return "https://www.gestorlaplata.com" + (path === "/" ? "/" : path);
}

// ─── LAZY MAP (IntersectionObserver) ─────────────────────────────────────────

function LazyMap() {
  const [show, setShow] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || show) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setShow(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);
  return <div ref={ref} style={{ marginTop: 8, borderRadius: 10, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", minHeight: 180, background: "rgba(0,0,0,0.2)" }}>
    {show && <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.4058116853685!2d-57.96294992351826!3d-34.921358074344006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e7942055fd0b%3A0x219240e0a0a87203!2sGestor%20La%20Plata!5e0!3m2!1sen!2sar!4v1775383870483!5m2!1sen!2sar" width="100%" height="180" style={{ border: 0, display: "block" }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ubicación Gestor La Plata" />}
  </div>;
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [r, sr] = useState(() => pathToState(window.location.pathname));
  const [mo, smo] = useState(false);
  // Al scrollear hacia abajo ocultamos la topbar fina; el header principal queda sticky arriba.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = (p, b, s, l) => {
    const newR = { p, b, s, l };
    sr(newR);
    smo(false);
    const newPath = stateToPath(newR);
    window.history.pushState(newR, "", newPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onPop = (e) => {
      const st = e.state || pathToState(window.location.pathname);
      sr(st);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    // Replace initial state
    window.history.replaceState(r, "", stateToPath(r));
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const cs = SERVICES.find(s => s.id === r.b);
  const csub = cs?.subs.find(s => s.id === r.s);
  const cl = csub?.landings.find(l => l.id === r.l);

  // SEO: update meta tags
  useEffect(() => {
    const desc = getMetaDescription(r, cs, csub, cl);
    const canonical = getCanonical(stateToPath(r));
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) { metaDesc = document.createElement("meta"); metaDesc.name = "description"; document.head.appendChild(metaDesc); }
    metaDesc.content = desc;
    let metaOgDesc = document.querySelector('meta[property="og:description"]');
    if (!metaOgDesc) { metaOgDesc = document.createElement("meta"); metaOgDesc.setAttribute("property", "og:description"); document.head.appendChild(metaOgDesc); }
    metaOgDesc.content = desc;
    let metaOgUrl = document.querySelector('meta[property="og:url"]');
    if (!metaOgUrl) { metaOgUrl = document.createElement("meta"); metaOgUrl.setAttribute("property", "og:url"); document.head.appendChild(metaOgUrl); }
    metaOgUrl.content = canonical;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = canonical;
    let metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (!metaOgTitle) { metaOgTitle = document.createElement("meta"); metaOgTitle.setAttribute("property", "og:title"); document.head.appendChild(metaOgTitle); }
    metaOgTitle.content = document.title;
    let metaOgType = document.querySelector('meta[property="og:type"]');
    if (!metaOgType) { metaOgType = document.createElement("meta"); metaOgType.setAttribute("property", "og:type"); document.head.appendChild(metaOgType); }
    metaOgType.content = "website";
    let metaOgSite = document.querySelector('meta[property="og:site_name"]');
    if (!metaOgSite) { metaOgSite = document.createElement("meta"); metaOgSite.setAttribute("property", "og:site_name"); document.head.appendChild(metaOgSite); }
    metaOgSite.content = "Gestor La Plata";

    // Preconnect for Google Fonts
    if (!document.querySelector('link[href="https://fonts.googleapis.com"][rel="preconnect"]')) {
      const pc1 = document.createElement("link"); pc1.rel = "preconnect"; pc1.href = "https://fonts.googleapis.com"; document.head.appendChild(pc1);
      const pc2 = document.createElement("link"); pc2.rel = "preconnect"; pc2.href = "https://fonts.gstatic.com"; pc2.crossOrigin = "anonymous"; document.head.appendChild(pc2);
    }

    // Favicon
    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement("link"); fav.rel = "icon"; fav.type = "image/png"; fav.href = "/favicon-glp.png?v=2"; document.head.appendChild(fav);
    }
  }, [r, cs, csub, cl]);

  return <div style={{ fontFamily: "'Inter',sans-serif", background: "#F1F3F5", minHeight: "100vh", color: "#212529", overflowX: "hidden", maxWidth: "100vw" }}>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
    <div className="topbar" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: "#16233A", height: scrolled ? 0 : 32, opacity: scrolled ? 0 : 1, overflow: "hidden", pointerEvents: scrolled ? "none" : "auto", display: "flex", alignItems: "center", transition: "height 0.25s ease, opacity 0.25s ease" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "flex-start", gap: 10, fontFamily: "'Inter',sans-serif", fontSize: 12, color: "#F1F3F5", width: "100%" }}>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#F1F3F5", textDecoration: "none" }}><Star size={12} fill="#F1F3F5" color="#F1F3F5" /> <strong style={{ fontWeight: 600 }}>5.0 Google</strong></a>
        <span style={{ color: "rgba(255,255,255,0.5)" }}>·</span>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", color: "#F1F3F5", textDecoration: "none" }}>+510 reseñas</a>
        <span style={{ color: "rgba(255,255,255,0.5)" }}>·</span>
        <MatLink style={{ display: "inline-flex", alignItems: "center" }}>Mat. 10001</MatLink>
        <span className="seg-top-sep" style={{ color: "rgba(255,255,255,0.5)" }}>·</span>
        <a className="seg-top" href="/seguimiento" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#F4A261", textDecoration: "none", fontWeight: 600, whiteSpace: "nowrap" }}><Search size={12} aria-hidden="true" /> Seguí tu trámite</a>
      </div>
    </div>
    <nav className="mainnav" style={{ position: "fixed", top: scrolled ? 0 : 32, left: 0, right: 0, zIndex: 999, background: "#1D3557", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)", transition: "top 0.25s ease"}}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => nav("home")} role="button" aria-label="Ir al inicio - Gestor La Plata" style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10, marginRight: 32, flexShrink: 0 }}><img src="/isotipo-glp.png" alt="Gestor La Plata" width="52" height="52" style={{ width: 52, height: 52, objectFit: "contain", display: "block" }} /><span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: "0.08em", color: "#F1F3F5", whiteSpace: "nowrap" }}>GESTOR <span style={{ color: "#F4A261", fontWeight: 600 }}>LA PLATA</span></span></div>
        <div className="dn" style={{ display: "flex", alignItems: "center", gap: 2 }}><NB o={() => nav("home")} a={r.p === "home"}>Inicio</NB>{MENU_SERVICES.map(s => <NB key={s.id} o={() => nav("block", s.id)} a={r.b === s.id}>{s.title.replace("Servicios ", "").replace("Comerciales", "")}</NB>)}<NB o={() => nav("resenas")} a={r.p === "resenas"}>Reseñas</NB><NB o={() => nav("about")} a={r.p === "about"}>Nosotros</NB><a className="navbtn" href="/seguimiento" target="_blank" rel="noopener noreferrer" style={{ color: "#F4A261", fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: 10, letterSpacing: "0.07em", textTransform: "uppercase", padding: "6px 9px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap", textDecoration: "none" }}><Search size={12} aria-hidden="true" /> Seguí tu trámite</a><Btn sm href={wl("Hola!")} style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, padding: "8px 14px", letterSpacing: "0.08em", gap: 5 }}>Consultar</Btn></div>
        <button onClick={() => smo(!mo)} className="mb" style={{ background: "none", border: "none", color: "#F1F3F5", cursor: "pointer" }}>{mo ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {mo && <div className="mm" style={{ background: "#1D3557", padding: "16px 24px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}><NB o={() => nav("home")} m>Inicio</NB>{MENU_SERVICES.map(s => <NB key={s.id} o={() => nav("block", s.id)} m>{s.title}</NB>)}<NB o={() => nav("resenas")} m>Reseñas</NB><NB o={() => nav("about")} m>Nosotros</NB><a href="/seguimiento" target="_blank" rel="noopener noreferrer" style={{ color: "#F4A261", fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 14, padding: "10px 0", display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}><Search size={15} aria-hidden="true" /> Seguí tu trámite</a><div style={{ marginTop: 12 }}><Btn sm href={wl("Hola!")}>Consultar</Btn></div></div>}
    </nav>
    <main>
      {r.p === "home" && <HomePage nav={nav} />}
      {r.p === "resenas" && <ResenasPage />}
      {r.p === "about" && <AboutPage nav={nav} />}
      {r.p === "block" && cs && <BlockPage service={cs} nav={nav} />}
      {r.p === "sub" && cs && csub && <SubPage service={cs} sub={csub} nav={nav} />}
      {r.p === "landing" && cs && csub && cl && <EnhancedLanding service={cs} sub={csub} landing={cl} nav={nav} />}
      {r.p === "privacy" && <PrivacyPage nav={nav} />}
      {r.p === "cookies" && <CookiesPolicyPage nav={nav} />}
    </main>
    <footer style={{ background: "#132437", color: "rgba(241,243,245,0.7)" }}><div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr", gap: 40, maxWidth: 1400, margin: "0 auto", padding: "64px 40px 48px" }} className="glp-footer-grid"><div><div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><img src="/isotipo-glp.png" alt="" aria-hidden="true" width="36" height="36" style={{ width: 36, height: 36, objectFit: "contain", display: "block", flexShrink: 0 }} /><span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 17 }}><span style={{ color: "#F1F3F5" }}>Gestor</span><span style={{ color: "#F4A261" }}>La Plata</span></span></div><p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 12, color: "rgba(241,243,245,0.6)", maxWidth: 320 }}>Tu tiempo vale. Dejá la burocracia en nuestras manos. Gestoría integral en La Plata y Provincia de Buenos Aires.</p><p style={{ fontSize: 13, fontWeight: 600, color: "#F4A261", marginBottom: 12 }}>Atención personalizada</p><p style={{ fontSize: 12, color: "rgba(241,243,245,0.45)", lineHeight: 1.5, margin: 0 }}>Santiago Adrián Ippolito · Gestor · <MatLink>Mat. 10001</MatLink> PBA</p><p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 12, color: "#F1F3F5", textTransform: "uppercase", letterSpacing: "0.1em", margin: "24px 0 16px" }}>Nuestras webs</p><ul style={{ display: "flex", flexDirection: "column", gap: 9, listStyle: "none", margin: 0, padding: 0 }}><li><a href="https://www.gestorlaplata.com" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}>gestorlaplata.com <ArrowUpRight size={12} strokeWidth={2.5} aria-hidden="true" /></a></li><li><a href="https://www.habilitacioneslaplata.com" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}>habilitacioneslaplata.com <ArrowUpRight size={12} strokeWidth={2.5} aria-hidden="true" /></a></li><li><a href="https://www.tramitesregistralespba.com" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}>tramitesregistralespba.com <ArrowUpRight size={12} strokeWidth={2.5} aria-hidden="true" /></a></li></ul></div><div><p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 12, color: "#F1F3F5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Servicios</p><ul style={{ display: "flex", flexDirection: "column", gap: 9, listStyle: "none", margin: 0, padding: 0 }}>{MENU_SERVICES.map(sv => <li key={sv.id}><a onClick={() => nav("block", sv.id)} className="footer-link" style={{ display: "inline-flex", alignItems: "center", fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none", cursor: "pointer" }}>{sv.title}</a></li>)}</ul></div><div><p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 12, color: "#F1F3F5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Marcas del grupo</p><ul style={{ display: "flex", flexDirection: "column", gap: 9, listStyle: "none", margin: 0, padding: 0 }}><li><a href="https://www.habilitacioneslaplata.com" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><Store size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> Habilitaciones La Plata</a></li><li><a href="https://www.tramitesregistralespba.com" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><FileText size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> Trámites Registrales PBA</a></li><li style={{ fontSize: 12, color: "rgba(241,243,245,0.4)", lineHeight: 1.5, marginTop: 4 }}>Unidades especializadas de Gestor La Plata.</li></ul></div><div><p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 12, color: "#F1F3F5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Contacto</p><ul style={{ display: "flex", flexDirection: "column", gap: 9, listStyle: "none", margin: 0, padding: 0 }}><li><a href="https://wa.me/5492214886197" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><MessageCircle size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> 221-488-6197 (WhatsApp)</a></li><li><a href="mailto:contacto@gestorlaplata.com" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><Mail size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> contacto@gestorlaplata.com</a></li><li><a href="https://www.google.com/maps/search/?api=1&query=Calle%2049%201295%2C%20La%20Plata%2C%20Buenos%20Aires" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><MapPin size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> Calle 49 N° 1295, La Plata</a></li><li><a href="https://www.instagram.com/gestorlaplata" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F4A261" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> @gestorlaplata</a></li><li><a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><Star size={15} fill="#F4A261" style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> +510 reseñas en Google</a></li><li><a href="/seguimiento" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)", textDecoration: "none" }}><Search size={15} style={{ color: "#F4A261", flexShrink: 0 }} aria-hidden="true" /> Seguí tu trámite</a></li><li style={{ display: "inline-flex", alignItems: "flex-start", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)" }}><CreditCard size={15} style={{ color: "#F4A261", flexShrink: 0, marginTop: 2 }} aria-hidden="true" /><span>Efectivo, transferencia y tarjeta de crédito (en cuotas)</span></li><li style={{ display: "inline-flex", alignItems: "flex-start", gap: 7, fontSize: 13, color: "rgba(241,243,245,0.6)" }}><Clock size={15} style={{ color: "#F4A261", flexShrink: 0, marginTop: 2 }} aria-hidden="true" /><span>Lunes a viernes de 8 a 18 hs<br />Sábados de 9 a 12 hs</span></li></ul><div style={{ marginTop: 18, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", lineHeight: 0 }}><LazyMap /></div></div></div><div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "22px 0", textAlign: "center" }}><div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}><nav aria-label="Enlaces legales" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "6px 10px", marginBottom: 14 }}><button onClick={() => nav("about")} style={{ background: "none", border: "none", fontFamily: "'Inter',sans-serif", fontSize: 12, color: "rgba(241,243,245,0.6)", cursor: "pointer", padding: 0 }}>Quiénes somos</button><span aria-hidden="true" style={{ color: "rgba(255,255,255,0.25)" }}>·</span><button onClick={() => nav("privacy")} style={{ background: "none", border: "none", fontFamily: "'Inter',sans-serif", fontSize: 12, color: "rgba(241,243,245,0.6)", cursor: "pointer", padding: 0 }}>Privacidad</button><span aria-hidden="true" style={{ color: "rgba(255,255,255,0.25)" }}>·</span><button onClick={() => nav("cookies")} style={{ background: "none", border: "none", fontFamily: "'Inter',sans-serif", fontSize: 12, color: "rgba(241,243,245,0.6)", cursor: "pointer", padding: 0 }}>Cookies</button></nav><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: "rgba(241,243,245,0.4)", margin: 0 }}>© 2026 Gestor La Plata · Titular: IPPOLITO SANTIAGO ADRIAN · <MatLink>Mat. 10001</MatLink> PBA · Colegio de Gestores de la Provincia de Buenos Aires</p><p style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, color: "rgba(241,243,245,0.3)", margin: "6px 0 0" }}>Este sitio es informativo. La normativa puede actualizarse. Consultanos para verificar los requisitos vigentes.</p></div></div></footer>
    <WAFloat />
    <CookieBanner onPrivacy={() => nav("cookies")} />
    <style>{`
  .dn{display:flex!important}
  .mb{display:none!important}
  .topbar{display:block}
  .footer-link:hover{color:#F4A261!important}
  .glp-res-clamp{display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
  .glp-res-dist:hover:not(:disabled){background:#fff!important;border-color:#E9ECEF!important}
  .glp-res-mas:hover{background:#1D3557!important;color:#fff!important}
  .navbtn:hover{color:#F4A261!important}
  @media(max-width:1023px){.dn{display:none!important}.mb{display:flex!important}}
  /* El seguimiento no entra en la barrita de un celular: queda apretado y
     parte el renglón. En pantalla chica vive en el menú, que es donde se busca. */
  @media(max-width:640px){.seg-top,.seg-top-sep{display:none!important}}
  @media(min-width:1024px){.mm{display:none!important}}
  /* El menu mobile cuelga de una barra fija: si crece mas que la pantalla
     hay que poder scrollearlo, si no tapa todo y no se sale. */
  .mm{max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
  *{box-sizing:border-box}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  @keyframes cookieSlide{from{transform:translateY(100%)}to{transform:translateY(0)}}
  @media(max-width:900px){
    section>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important}
    section>div[style*="grid-template-columns: 1fr 380px"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(350"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(340"]{grid-template-columns:1fr!important}
    .grid-2{grid-template-columns:1fr!important}
    section>div[style*="minmax(300"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(280"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(260"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(220"]{grid-template-columns:1fr!important}
    section>div[style*="minmax(200"]{grid-template-columns:1fr!important}
    .glp-footer-grid{grid-template-columns:1fr!important;gap:32px!important;padding:48px 24px 36px!important}
    .glp-footer-grid p[style*="max-width: 320"]{max-width:none!important}
    .glp-hero-inner{padding:120px 24px 64px!important}
  }
  @media(min-width:600px) and (max-width:900px){
    .glp-footer-grid{grid-template-columns:1fr 1fr!important}
  }
`}</style>
  </div>;
}

function NB({ children, o, a, m }) { return <button onClick={o} className="navbtn" style={{ background: a ? "rgba(69,123,157,0.15)" : "none", border: "none", color: a ? "#F1F3F5" : "rgba(241,243,245,0.6)", fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: m ? 14 : 10, letterSpacing: m ? "0" : "0.07em", textTransform: m ? "none" : "uppercase", padding: m ? "10px 0" : "6px 9px", borderRadius: 4, cursor: "pointer", display: m ? "block" : "inline-flex", width: m ? "100%" : "auto", textAlign: m ? "left" : "center", whiteSpace: "nowrap", transition: "color 0.2s" }}>{children}</button>; }
