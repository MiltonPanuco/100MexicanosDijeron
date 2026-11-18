'use strict';

// Banco editable de preguntas. La lógica del juego vive en script.js.
// Preguntas normales ordenadas según las diapositivas de la exposición.
window.QUESTION_BANK = {
    "normal": [
        {
            "text": "Menciona una de las preguntas que guían una investigación demográfica.",
            "answers": [
                {
                    "text": "¿Cuántos son?",
                    "points": 35
                },
                {
                    "text": "¿Dónde viven?",
                    "points": 25
                },
                {
                    "text": "¿Quiénes son?",
                    "points": 20
                },
                {
                    "text": "¿Cómo cambian?",
                    "points": 12
                },
                {
                    "text": "¿Qué necesitarán?",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una idea con la que se puede describir a toda población.",
            "answers": [
                {
                    "text": "Tamaño",
                    "points": 35
                },
                {
                    "text": "Composición",
                    "points": 25
                },
                {
                    "text": "Dinámica",
                    "points": 20
                },
                {
                    "text": "Edad",
                    "points": 12
                },
                {
                    "text": "Dónde vive",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué hace que cambie la dinámica de una población?",
            "answers": [
                {
                    "text": "Nacimientos",
                    "points": 35
                },
                {
                    "text": "Defunciones",
                    "points": 25
                },
                {
                    "text": "Llegada de personas",
                    "points": 20
                },
                {
                    "text": "Salida de personas",
                    "points": 12
                },
                {
                    "text": "Crisis o pandemias",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un paso para convertir cambios poblacionales en decisiones.",
            "answers": [
                {
                    "text": "Planear",
                    "points": 35
                },
                {
                    "text": "Conocer",
                    "points": 25
                },
                {
                    "text": "Analizar",
                    "points": 20
                },
                {
                    "text": "Identificar",
                    "points": 12
                },
                {
                    "text": "Recopilar datos",
                    "points": 8
                }
            ]
        },
        {
            "text": "Si aumenta la población infantil de una zona, ¿qué se va a necesitar?",
            "answers": [
                {
                    "text": "Escuelas",
                    "points": 35
                },
                {
                    "text": "Maestros",
                    "points": 25
                },
                {
                    "text": "Guarderías",
                    "points": 20
                },
                {
                    "text": "Clínicas o pediatras",
                    "points": 12
                },
                {
                    "text": "Parques",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿De qué depende la calidad de las conclusiones de una investigación demográfica?",
            "answers": [
                {
                    "text": "Calidad de los datos",
                    "points": 35
                },
                {
                    "text": "Cobertura",
                    "points": 25
                },
                {
                    "text": "Medición",
                    "points": 20
                },
                {
                    "text": "Comparabilidad",
                    "points": 12
                },
                {
                    "text": "Fuente",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que se puede hacer al comparar lugares y periodos.",
            "answers": [
                {
                    "text": "Proyectar cambios",
                    "points": 35
                },
                {
                    "text": "Describir cambios",
                    "points": 25
                },
                {
                    "text": "Explicar cambios",
                    "points": 20
                },
                {
                    "text": "Ver tendencias",
                    "points": 12
                },
                {
                    "text": "Comparar municipios",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una variable que permite leer la dinámica de una población.",
            "answers": [
                {
                    "text": "Natalidad",
                    "points": 35
                },
                {
                    "text": "Migración",
                    "points": 25
                },
                {
                    "text": "Mortalidad",
                    "points": 20
                },
                {
                    "text": "Edad y sexo",
                    "points": 12
                },
                {
                    "text": "Distribución territorial",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que hace que una ciudad gane habitantes.",
            "answers": [
                {
                    "text": "Llegada de migrantes",
                    "points": 35
                },
                {
                    "text": "Nacimientos",
                    "points": 25
                },
                {
                    "text": "Menos defunciones",
                    "points": 20
                },
                {
                    "text": "Oportunidades de trabajo",
                    "points": 12
                },
                {
                    "text": "Universidades",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que hace que una población pierda habitantes.",
            "answers": [
                {
                    "text": "Emigración",
                    "points": 35
                },
                {
                    "text": "Menos nacimientos",
                    "points": 25
                },
                {
                    "text": "Defunciones",
                    "points": 20
                },
                {
                    "text": "Crisis económica",
                    "points": 12
                },
                {
                    "text": "Desastres o pandemias",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una razón por la que una persona se muda a otra ciudad.",
            "answers": [
                {
                    "text": "Trabajo",
                    "points": 35
                },
                {
                    "text": "Estudios",
                    "points": 25
                },
                {
                    "text": "Seguridad",
                    "points": 20
                },
                {
                    "text": "Reunirse con su familia",
                    "points": 12
                },
                {
                    "text": "Costo de vida",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué consecuencias tiene que una ciudad reciba muchos migrantes?",
            "answers": [
                {
                    "text": "Más demanda de vivienda",
                    "points": 35
                },
                {
                    "text": "Más trabajadores",
                    "points": 25
                },
                {
                    "text": "Más uso del transporte",
                    "points": 20
                },
                {
                    "text": "Más demanda escolar",
                    "points": 12
                },
                {
                    "text": "Diversidad cultural",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un tipo de enfoque en la investigación demográfica.",
            "answers": [
                {
                    "text": "Cuantitativo",
                    "points": 35
                },
                {
                    "text": "Cualitativo",
                    "points": 25
                },
                {
                    "text": "Transversal",
                    "points": 20
                },
                {
                    "text": "Longitudinal",
                    "points": 12
                },
                {
                    "text": "Mixto",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué mide un estudio cuantitativo?",
            "answers": [
                {
                    "text": "Cantidades",
                    "points": 35
                },
                {
                    "text": "Porcentajes",
                    "points": 25
                },
                {
                    "text": "Tasas",
                    "points": 20
                },
                {
                    "text": "Relaciones",
                    "points": 12
                },
                {
                    "text": "Qué tan rápido cambia",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué busca entender un estudio cualitativo?",
            "answers": [
                {
                    "text": "Motivos",
                    "points": 35
                },
                {
                    "text": "Experiencias",
                    "points": 25
                },
                {
                    "text": "Significados",
                    "points": 20
                },
                {
                    "text": "Decisiones",
                    "points": 12
                },
                {
                    "text": "Cómo vive la gente",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una fuente de información sobre una población.",
            "answers": [
                {
                    "text": "Censo",
                    "points": 35
                },
                {
                    "text": "Encuesta",
                    "points": 25
                },
                {
                    "text": "Registros",
                    "points": 20
                },
                {
                    "text": "Entrevista",
                    "points": 12
                },
                {
                    "text": "Estadísticas vitales",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que registran las estadísticas vitales.",
            "answers": [
                {
                    "text": "Nacimientos",
                    "points": 35
                },
                {
                    "text": "Defunciones",
                    "points": 25
                },
                {
                    "text": "Matrimonios",
                    "points": 20
                },
                {
                    "text": "Causas de muerte",
                    "points": 12
                },
                {
                    "text": "Divorcios",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un dato que se pregunta en un censo de población.",
            "answers": [
                {
                    "text": "Edad",
                    "points": 35
                },
                {
                    "text": "Sexo",
                    "points": 25
                },
                {
                    "text": "Personas que viven en el hogar",
                    "points": 20
                },
                {
                    "text": "Escolaridad",
                    "points": 12
                },
                {
                    "text": "Cómo es la vivienda",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué ventaja tiene una encuesta frente a un censo?",
            "answers": [
                {
                    "text": "Es más rápida",
                    "points": 35
                },
                {
                    "text": "Pregunta con más detalle",
                    "points": 25
                },
                {
                    "text": "Es más barata",
                    "points": 20
                },
                {
                    "text": "Se repite más seguido",
                    "points": 12
                },
                {
                    "text": "Se entrevista a menos gente",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un paso para diseñar una investigación demográfica.",
            "answers": [
                {
                    "text": "Identificar un problema",
                    "points": 35
                },
                {
                    "text": "Recopilar información",
                    "points": 25
                },
                {
                    "text": "Analizar resultados",
                    "points": 20
                },
                {
                    "text": "Definir objetivos y población",
                    "points": 12
                },
                {
                    "text": "Presentar conclusiones",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué herramienta digital sirve para analizar datos demográficos?",
            "answers": [
                {
                    "text": "Excel",
                    "points": 35
                },
                {
                    "text": "Google Sheets",
                    "points": 25
                },
                {
                    "text": "Python",
                    "points": 20
                },
                {
                    "text": "SPSS",
                    "points": 12
                },
                {
                    "text": "R",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué debe incluir una investigación al presentar sus resultados?",
            "answers": [
                {
                    "text": "Conclusiones",
                    "points": 35
                },
                {
                    "text": "Límites",
                    "points": 25
                },
                {
                    "text": "Fuentes",
                    "points": 20
                },
                {
                    "text": "Gráficas",
                    "points": 12
                },
                {
                    "text": "Lo que no pudo responder",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un indicador demográfico.",
            "answers": [
                {
                    "text": "Pirámide poblacional",
                    "points": 35
                },
                {
                    "text": "Tasa de natalidad",
                    "points": 25
                },
                {
                    "text": "Densidad poblacional",
                    "points": 20
                },
                {
                    "text": "Tasa de mortalidad",
                    "points": 12
                },
                {
                    "text": "Mapa demográfico",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué tipo de gráfica sirve para mostrar información demográfica?",
            "answers": [
                {
                    "text": "Pirámide poblacional",
                    "points": 35
                },
                {
                    "text": "Gráfica de barras",
                    "points": 25
                },
                {
                    "text": "Mapa demográfico",
                    "points": 20
                },
                {
                    "text": "Gráfica de líneas",
                    "points": 12
                },
                {
                    "text": "Gráfica circular",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué se puede saber al ver una pirámide poblacional?",
            "answers": [
                {
                    "text": "Las edades",
                    "points": 35
                },
                {
                    "text": "Cuántos hombres y mujeres",
                    "points": 25
                },
                {
                    "text": "Si es joven o envejece",
                    "points": 20
                },
                {
                    "text": "Cuántos niños hay",
                    "points": 12
                },
                {
                    "text": "Cuántos adultos mayores hay",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué dato consultarías para saber si una población está envejeciendo?",
            "answers": [
                {
                    "text": "Porcentaje de mayores de 65 años",
                    "points": 35
                },
                {
                    "text": "Pirámide de edades",
                    "points": 25
                },
                {
                    "text": "Edad mediana",
                    "points": 20
                },
                {
                    "text": "Índice de envejecimiento",
                    "points": 12
                },
                {
                    "text": "Proporción de jóvenes",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un límite de los resultados de una investigación demográfica.",
            "answers": [
                {
                    "text": "Información desactualizada",
                    "points": 35
                },
                {
                    "text": "Errores de medición",
                    "points": 25
                },
                {
                    "text": "Es costosa y compleja",
                    "points": 20
                },
                {
                    "text": "Sesgos",
                    "points": 12
                },
                {
                    "text": "Problemas de cobertura",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué puede hacer que una proyección de población falle?",
            "answers": [
                {
                    "text": "Migración inesperada",
                    "points": 35
                },
                {
                    "text": "Pandemia",
                    "points": 25
                },
                {
                    "text": "Cambio en la fecundidad",
                    "points": 20
                },
                {
                    "text": "Desastre natural",
                    "points": 12
                },
                {
                    "text": "Cambio en la mortalidad",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un problema que puede ocurrir al levantar un censo.",
            "answers": [
                {
                    "text": "Personas ausentes",
                    "points": 35
                },
                {
                    "text": "Respuestas falsas",
                    "points": 25
                },
                {
                    "text": "Viviendas no localizadas",
                    "points": 20
                },
                {
                    "text": "Zonas de difícil acceso",
                    "points": 12
                },
                {
                    "text": "Errores de captura",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Por qué alguien podría negarse a contestar una encuesta?",
            "answers": [
                {
                    "text": "Desconfianza",
                    "points": 35
                },
                {
                    "text": "Falta de tiempo",
                    "points": 25
                },
                {
                    "text": "Privacidad",
                    "points": 20
                },
                {
                    "text": "Desinterés",
                    "points": 12
                },
                {
                    "text": "Preguntas incómodas",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué pasa si se planea una ciudad con estadísticas desactualizadas?",
            "answers": [
                {
                    "text": "Escuelas insuficientes",
                    "points": 35
                },
                {
                    "text": "Hospitales saturados",
                    "points": 25
                },
                {
                    "text": "Transporte rebasado",
                    "points": 20
                },
                {
                    "text": "Recursos mal repartidos",
                    "points": 12
                },
                {
                    "text": "Falta de agua",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un área donde se usa la evidencia demográfica.",
            "answers": [
                {
                    "text": "Salud pública",
                    "points": 35
                },
                {
                    "text": "Educación",
                    "points": 25
                },
                {
                    "text": "Planeación urbana",
                    "points": 20
                },
                {
                    "text": "Economía",
                    "points": 12
                },
                {
                    "text": "Políticas públicas",
                    "points": 8
                }
            ]
        },
        {
            "text": "¿Qué negocio necesita conocer las edades de una zona antes de abrir?",
            "answers": [
                {
                    "text": "Farmacia",
                    "points": 35
                },
                {
                    "text": "Guardería",
                    "points": 25
                },
                {
                    "text": "Tienda de ropa",
                    "points": 20
                },
                {
                    "text": "Juguetería",
                    "points": 12
                },
                {
                    "text": "Gimnasio",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un problema de una ciudad que crece sin planeación.",
            "answers": [
                {
                    "text": "Tráfico",
                    "points": 35
                },
                {
                    "text": "Falta de vivienda",
                    "points": 25
                },
                {
                    "text": "Escasez de agua",
                    "points": 20
                },
                {
                    "text": "Hospitales saturados",
                    "points": 12
                },
                {
                    "text": "Escuelas insuficientes",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una profesión que trabaje con datos demográficos.",
            "answers": [
                {
                    "text": "Estadístico",
                    "points": 35
                },
                {
                    "text": "Urbanista",
                    "points": 25
                },
                {
                    "text": "Economista",
                    "points": 20
                },
                {
                    "text": "Médico de salud pública",
                    "points": 12
                },
                {
                    "text": "Ingeniero en sistemas",
                    "points": 8
                }
            ]
        },
        {
            "text": "Según la lección del Censo 2020, ¿qué necesita un dato para ser útil?",
            "answers": [
                {
                    "text": "Fuente",
                    "points": 35
                },
                {
                    "text": "Fecha",
                    "points": 25
                },
                {
                    "text": "Cobertura",
                    "points": 20
                },
                {
                    "text": "Población objetivo",
                    "points": 12
                },
                {
                    "text": "Cómo se obtuvo",
                    "points": 8
                }
            ]
        },
        {
            "text": "Tepic creció en más de 45 mil habitantes entre 2010 y 2020. ¿Qué van a necesitar?",
            "answers": [
                {
                    "text": "Vivienda",
                    "points": 35
                },
                {
                    "text": "Agua",
                    "points": 25
                },
                {
                    "text": "Transporte",
                    "points": 20
                },
                {
                    "text": "Escuelas",
                    "points": 12
                },
                {
                    "text": "Clínicas",
                    "points": 8
                }
            ]
        },
        {
            "text": "Además del total de habitantes, ¿qué hay que revisar antes de decidir dónde construir servicios?",
            "answers": [
                {
                    "text": "Edad de la población",
                    "points": 35
                },
                {
                    "text": "Dónde viven",
                    "points": 25
                },
                {
                    "text": "Vivienda",
                    "points": 20
                },
                {
                    "text": "Movilidad",
                    "points": 12
                },
                {
                    "text": "Cuánto crece la zona",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona una ventaja de la investigación demográfica.",
            "answers": [
                {
                    "text": "Planificar servicios",
                    "points": 35
                },
                {
                    "text": "Conocer a la población",
                    "points": 25
                },
                {
                    "text": "Decidir con evidencia",
                    "points": 20
                },
                {
                    "text": "Identificar necesidades",
                    "points": 12
                },
                {
                    "text": "Hacer proyecciones",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un método para investigar a una población.",
            "answers": [
                {
                    "text": "Censos",
                    "points": 35
                },
                {
                    "text": "Encuestas",
                    "points": 25
                },
                {
                    "text": "Entrevistas",
                    "points": 20
                },
                {
                    "text": "Observación",
                    "points": 12
                },
                {
                    "text": "Experimentos",
                    "points": 8
                }
            ]
        }
    ],
    "wildcard": {
        "Viajes": [
            {
                "text": "Menciona algo que nunca debe faltar cuando vas de viaje.",
                "answers": [
                    {
                        "text": "Ropa",
                        "points": 35
                    },
                    {
                        "text": "Artículos de higiene",
                        "points": 25
                    },
                    {
                        "text": "Dinero",
                        "points": 20
                    },
                    {
                        "text": "Documentos (INE, pasaporte, etc.)",
                        "points": 12
                    },
                    {
                        "text": "Celular y cargador",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué es lo primero que haces cuando llegas a un hotel?",
                "answers": [
                    {
                        "text": "Registrarte en recepción",
                        "points": 35
                    },
                    {
                        "text": "Dejar las maletas",
                        "points": 25
                    },
                    {
                        "text": "Buscar la habitación",
                        "points": 20
                    },
                    {
                        "text": "Revisar la cama",
                        "points": 12
                    },
                    {
                        "text": "Conectarte al wifi",
                        "points": 8
                    }
                ]
            }
        ],
        "Internet y redes": [
            {
                "text": "Menciona una aplicación que los jóvenes utilizan para entretenerse.",
                "answers": [
                    {
                        "text": "TikTok",
                        "points": 35
                    },
                    {
                        "text": "YouTube",
                        "points": 25
                    },
                    {
                        "text": "Instagram",
                        "points": 20
                    },
                    {
                        "text": "Facebook",
                        "points": 12
                    },
                    {
                        "text": "Twitch",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué es lo más vergonzoso que podría pasarte durante una videollamada?",
                "answers": [
                    {
                        "text": "Micrófono abierto",
                        "points": 35
                    },
                    {
                        "text": "Cámara encendida sin querer",
                        "points": 25
                    },
                    {
                        "text": "Que alguien aparezca detrás",
                        "points": 20
                    },
                    {
                        "text": "Caerte o hacer el ridículo",
                        "points": 12
                    },
                    {
                        "text": "Compartir pantalla equivocada",
                        "points": 8
                    }
                ]
            }
        ],
        "Comida mexicana": [
            {
                "text": "Menciona algo que le pones a un taco.",
                "answers": [
                    {
                        "text": "Salsa",
                        "points": 35
                    },
                    {
                        "text": "Cilantro",
                        "points": 25
                    },
                    {
                        "text": "Cebolla",
                        "points": 20
                    },
                    {
                        "text": "Guacamole",
                        "points": 12
                    },
                    {
                        "text": "Limón",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué comida comprarías después de salir de una fiesta?",
                "answers": [
                    {
                        "text": "Tacos",
                        "points": 35
                    },
                    {
                        "text": "Hamburguesas / hot dogs",
                        "points": 25
                    },
                    {
                        "text": "Caldos (pozole, menudo, birria, etc.)",
                        "points": 20
                    },
                    {
                        "text": "Aguachile",
                        "points": 12
                    },
                    {
                        "text": "Tortas (ahogadas o normales)",
                        "points": 8
                    }
                ]
            }
        ],
        "Videojuegos": [
            {
                "text": "Menciona un videojuego retro o clásico que casi todo el mundo conozca.",
                "answers": [
                    {
                        "text": "PAC-MAN",
                        "points": 30
                    },
                    {
                        "text": "Super Mario Bros.",
                        "points": 24
                    },
                    {
                        "text": "Tetris",
                        "points": 18
                    },
                    {
                        "text": "Space Invaders",
                        "points": 12
                    },
                    {
                        "text": "Donkey Kong",
                        "points": 9
                    },
                    {
                        "text": "DOOM",
                        "points": 7
                    }
                ]
            },
            {
                "text": "¿Qué es lo que más hace enojar a alguien mientras juega videojuegos?",
                "answers": [
                    {
                        "text": "Perder",
                        "points": 35
                    },
                    {
                        "text": "Lag o internet lento",
                        "points": 25
                    },
                    {
                        "text": "Compañero que juega mal",
                        "points": 20
                    },
                    {
                        "text": "Hacer trampa",
                        "points": 12
                    },
                    {
                        "text": "Que se apague la consola",
                        "points": 8
                    }
                ]
            }
        ],
        "UAN": [
            {
                "text": "Menciona algo que un estudiante de la UAN suele llevar en su mochila.",
                "answers": [
                    {
                        "text": "Cuaderno",
                        "points": 35
                    },
                    {
                        "text": "Laptop",
                        "points": 25
                    },
                    {
                        "text": "Pluma",
                        "points": 20
                    },
                    {
                        "text": "Cargador",
                        "points": 12
                    },
                    {
                        "text": "Botella de agua",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Cuál es la excusa más común que pone un estudiante de la UAN cuando llega tarde a clases?",
                "answers": [
                    {
                        "text": "Había tráfico",
                        "points": 30
                    },
                    {
                        "text": "No pasó el camión",
                        "points": 24
                    },
                    {
                        "text": "Me quedé dormido",
                        "points": 18
                    },
                    {
                        "text": "Sonó mal la alarma",
                        "points": 12
                    },
                    {
                        "text": "Se me hizo tarde por trabajo",
                        "points": 9
                    },
                    {
                        "text": "Se me atravesó el tren",
                        "points": 7
                    }
                ]
            }
        ],
        "Cine": [
            {
                "text": "¿Cuáles fueron las sitcoms juveniles más exitosas de Nickelodeon en los 2000?",
                "answers": [
                    {
                        "text": "Drake & Josh",
                        "points": 30
                    },
                    {
                        "text": "iCarly",
                        "points": 24
                    },
                    {
                        "text": "Victorious",
                        "points": 18
                    },
                    {
                        "text": "Zoey 101",
                        "points": 12
                    },
                    {
                        "text": "Manual de supervivencia escolar de Ned",
                        "points": 9
                    },
                    {
                        "text": "Big Time Rush",
                        "points": 7
                    }
                ]
            },
            {
                "text": "¿Qué cosa molesta hace la gente cuando está en el cine?",
                "answers": [
                    {
                        "text": "Hablar",
                        "points": 35
                    },
                    {
                        "text": "Usar el celular",
                        "points": 25
                    },
                    {
                        "text": "Patear el asiento",
                        "points": 20
                    },
                    {
                        "text": "Hacer ruido al comer",
                        "points": 12
                    },
                    {
                        "text": "Llegar tarde",
                        "points": 8
                    }
                ]
            }
        ],
        "Deportes": [
            {
                "text": "Menciona un deporte que se juegue utilizando una pelota.",
                "answers": [
                    {
                        "text": "Fútbol",
                        "points": 35
                    },
                    {
                        "text": "Básquetbol",
                        "points": 25
                    },
                    {
                        "text": "Béisbol",
                        "points": 20
                    },
                    {
                        "text": "Voleibol",
                        "points": 12
                    },
                    {
                        "text": "Tenis",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué excusa pone alguien cuando pierde un partido?",
                "answers": [
                    {
                        "text": "El árbitro tuvo la culpa",
                        "points": 35
                    },
                    {
                        "text": "Estaba lesionado",
                        "points": 25
                    },
                    {
                        "text": "El rival hizo trampa",
                        "points": 20
                    },
                    {
                        "text": "No calenté",
                        "points": 12
                    },
                    {
                        "text": "Mi equipo no ayudó",
                        "points": 8
                    }
                ]
            }
        ],
        "Vida cotidiana": [
            {
                "text": "¿Qué es lo primero que hace una persona al despertarse?",
                "answers": [
                    {
                        "text": "Abrir los ojos",
                        "points": 30
                    },
                    {
                        "text": "Revisar el celular",
                        "points": 24
                    },
                    {
                        "text": "Ir al baño",
                        "points": 18
                    },
                    {
                        "text": "Apagar la alarma",
                        "points": 12
                    },
                    {
                        "text": "Levantarse de la cama",
                        "points": 9
                    },
                    {
                        "text": "Tomar agua",
                        "points": 7
                    }
                ]
            },
            {
                "text": "Menciona algo que siempre se pierde cuando tienes prisa.",
                "answers": [
                    {
                        "text": "Llaves",
                        "points": 35
                    },
                    {
                        "text": "Celular",
                        "points": 25
                    },
                    {
                        "text": "Cartera",
                        "points": 20
                    },
                    {
                        "text": "Lentes",
                        "points": 12
                    },
                    {
                        "text": "Credencial",
                        "points": 8
                    }
                ]
            }
        ],
        "Programación": [
            {
                "text": "Menciona un lenguaje de programación que conozcas.",
                "answers": [
                    {
                        "text": "Python",
                        "points": 35
                    },
                    {
                        "text": "JavaScript",
                        "points": 25
                    },
                    {
                        "text": "Java",
                        "points": 20
                    },
                    {
                        "text": "C++",
                        "points": 12
                    },
                    {
                        "text": "C#",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué es lo primero que hace un programador cuando su código no funciona?",
                "answers": [
                    {
                        "text": "Revisar errores",
                        "points": 35
                    },
                    {
                        "text": "Buscar en Google",
                        "points": 25
                    },
                    {
                        "text": "Leer la consola",
                        "points": 20
                    },
                    {
                        "text": "Pedir ayuda a IA",
                        "points": 12
                    },
                    {
                        "text": "Reiniciar o volver a ejecutar",
                        "points": 8
                    }
                ]
            }
        ],
        "Música": [
            {
                "text": "Menciona un artista o banda mexicana que casi todos conozcan.",
                "answers": [
                    {
                        "text": "Luis Miguel",
                        "points": 35
                    },
                    {
                        "text": "Juan Gabriel",
                        "points": 25
                    },
                    {
                        "text": "Peso Pluma",
                        "points": 20
                    },
                    {
                        "text": "Maná",
                        "points": 12
                    },
                    {
                        "text": "Natanael Cano",
                        "points": 8
                    }
                ]
            },
            {
                "text": "¿Qué artista o banda mexicana ha recibido más nominaciones a los premios Grammy?",
                "answers": [
                    {
                        "text": "Los Tigres del Norte",
                        "points": 30
                    },
                    {
                        "text": "Luis Miguel",
                        "points": 24
                    },
                    {
                        "text": "Vicente Fernández",
                        "points": 18
                    },
                    {
                        "text": "Natalia Lafourcade",
                        "points": 12
                    },
                    {
                        "text": "Pepe Aguilar",
                        "points": 9
                    },
                    {
                        "text": "Maná",
                        "points": 7
                    }
                ]
            }
        ]
    }
};
