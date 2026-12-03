'use strict';

// Banco editable de preguntas. La lógica del juego vive en script.js.
// Preguntas originales al estilo del programa: respuestas de mayor a menor puntaje.
// Como en la TV, los puntos no siempre suman 100 (no todas las respuestas entran al tablero).
window.QUESTION_BANK = {
    "normal": [
        {
            "text": "Menciona algo que no puede faltar en una fiesta mexicana.",
            "answers": [
                {
                    "text": "Música",
                    "points": 30
                },
                {
                    "text": "Comida",
                    "points": 22
                },
                {
                    "text": "Tequila",
                    "points": 15
                },
                {
                    "text": "Piñata",
                    "points": 12
                },
                {
                    "text": "Pastel",
                    "points": 9
                },
                {
                    "text": "Amigos",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que le pones a los tacos.",
            "answers": [
                {
                    "text": "Salsa",
                    "points": 38
                },
                {
                    "text": "Limón",
                    "points": 24
                },
                {
                    "text": "Cebolla",
                    "points": 15
                },
                {
                    "text": "Cilantro",
                    "points": 12
                },
                {
                    "text": "Sal",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona un lugar donde la gente se duerme sin querer.",
            "answers": [
                {
                    "text": "Cine",
                    "points": 28
                },
                {
                    "text": "Camión",
                    "points": 25
                },
                {
                    "text": "Clase",
                    "points": 18
                },
                {
                    "text": "Misa",
                    "points": 12
                },
                {
                    "text": "Sillón",
                    "points": 9
                },
                {
                    "text": "Trabajo",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona algo que haces antes de salir de tu casa.",
            "answers": [
                {
                    "text": "Bañarme",
                    "points": 30
                },
                {
                    "text": "Peinarme",
                    "points": 20
                },
                {
                    "text": "Desayunar",
                    "points": 18
                },
                {
                    "text": "Buscar las llaves",
                    "points": 14
                },
                {
                    "text": "Apagar las luces",
                    "points": 9
                },
                {
                    "text": "Lavarme los dientes",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que hace una mamá cuando se enoja.",
            "answers": [
                {
                    "text": "Gritar",
                    "points": 32
                },
                {
                    "text": "Aventar la chancla",
                    "points": 26
                },
                {
                    "text": "Decir tu nombre completo",
                    "points": 18
                },
                {
                    "text": "Dejar de hablarte",
                    "points": 12
                },
                {
                    "text": "Castigarte",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona un antojito mexicano.",
            "answers": [
                {
                    "text": "Tacos",
                    "points": 34
                },
                {
                    "text": "Tamales",
                    "points": 20
                },
                {
                    "text": "Quesadillas",
                    "points": 16
                },
                {
                    "text": "Sopes",
                    "points": 12
                },
                {
                    "text": "Elotes",
                    "points": 8
                },
                {
                    "text": "Gorditas",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que se pierde fácilmente.",
            "answers": [
                {
                    "text": "Llaves",
                    "points": 38
                },
                {
                    "text": "Celular",
                    "points": 20
                },
                {
                    "text": "Calcetines",
                    "points": 14
                },
                {
                    "text": "Control de la tele",
                    "points": 12
                },
                {
                    "text": "Dinero",
                    "points": 8
                },
                {
                    "text": "Lentes",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona un pretexto para no ir a trabajar.",
            "answers": [
                {
                    "text": "Estoy enfermo",
                    "points": 40
                },
                {
                    "text": "Se murió un familiar",
                    "points": 20
                },
                {
                    "text": "Mucho tráfico",
                    "points": 14
                },
                {
                    "text": "Se descompuso el carro",
                    "points": 12
                },
                {
                    "text": "Me quedé dormido",
                    "points": 9
                }
            ]
        },
        {
            "text": "Menciona algo que llevas a la playa.",
            "answers": [
                {
                    "text": "Traje de baño",
                    "points": 30
                },
                {
                    "text": "Bloqueador",
                    "points": 25
                },
                {
                    "text": "Toalla",
                    "points": 18
                },
                {
                    "text": "Lentes de sol",
                    "points": 12
                },
                {
                    "text": "Sombrero",
                    "points": 8
                },
                {
                    "text": "Hielera",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona algo que haces el domingo.",
            "answers": [
                {
                    "text": "Descansar",
                    "points": 30
                },
                {
                    "text": "Ir a misa",
                    "points": 22
                },
                {
                    "text": "Comer en familia",
                    "points": 18
                },
                {
                    "text": "Ver futbol",
                    "points": 14
                },
                {
                    "text": "Salir de paseo",
                    "points": 10
                }
            ]
        },
        {
            "text": "Menciona algo que compras en el mercado.",
            "answers": [
                {
                    "text": "Fruta",
                    "points": 32
                },
                {
                    "text": "Verdura",
                    "points": 26
                },
                {
                    "text": "Carne",
                    "points": 18
                },
                {
                    "text": "Tortillas",
                    "points": 12
                },
                {
                    "text": "Flores",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que asusta a los niños.",
            "answers": [
                {
                    "text": "La oscuridad",
                    "points": 35
                },
                {
                    "text": "El coco",
                    "points": 22
                },
                {
                    "text": "Los payasos",
                    "points": 15
                },
                {
                    "text": "Los perros",
                    "points": 12
                },
                {
                    "text": "El doctor",
                    "points": 9
                },
                {
                    "text": "Las inyecciones",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona algo que hay en una cocina.",
            "answers": [
                {
                    "text": "Estufa",
                    "points": 30
                },
                {
                    "text": "Refrigerador",
                    "points": 25
                },
                {
                    "text": "Platos",
                    "points": 16
                },
                {
                    "text": "Licuadora",
                    "points": 12
                },
                {
                    "text": "Microondas",
                    "points": 10
                }
            ]
        },
        {
            "text": "Menciona un animal de cuatro patas.",
            "answers": [
                {
                    "text": "Perro",
                    "points": 36
                },
                {
                    "text": "Gato",
                    "points": 25
                },
                {
                    "text": "Caballo",
                    "points": 15
                },
                {
                    "text": "Vaca",
                    "points": 12
                },
                {
                    "text": "León",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que haces cuando se va la luz.",
            "answers": [
                {
                    "text": "Prender velas",
                    "points": 40
                },
                {
                    "text": "Dormirme",
                    "points": 22
                },
                {
                    "text": "Usar el celular",
                    "points": 14
                },
                {
                    "text": "Platicar",
                    "points": 10
                },
                {
                    "text": "Jugar cartas",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo típico de la Navidad.",
            "answers": [
                {
                    "text": "Árbol",
                    "points": 30
                },
                {
                    "text": "Regalos",
                    "points": 25
                },
                {
                    "text": "Posadas",
                    "points": 16
                },
                {
                    "text": "Ponche",
                    "points": 12
                },
                {
                    "text": "Nacimiento",
                    "points": 9
                },
                {
                    "text": "Santa Claus",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona una razón por la que la gente llega tarde.",
            "answers": [
                {
                    "text": "Tráfico",
                    "points": 42
                },
                {
                    "text": "Se quedó dormida",
                    "points": 25
                },
                {
                    "text": "No encontraba las llaves",
                    "points": 12
                },
                {
                    "text": "No pasaba el camión",
                    "points": 10
                },
                {
                    "text": "Se arregló mucho",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que le pones al café.",
            "answers": [
                {
                    "text": "Azúcar",
                    "points": 45
                },
                {
                    "text": "Leche",
                    "points": 25
                },
                {
                    "text": "Crema",
                    "points": 12
                },
                {
                    "text": "Canela",
                    "points": 8
                },
                {
                    "text": "Pan",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona un deporte que se juega con pelota.",
            "answers": [
                {
                    "text": "Futbol",
                    "points": 45
                },
                {
                    "text": "Basquetbol",
                    "points": 20
                },
                {
                    "text": "Beisbol",
                    "points": 14
                },
                {
                    "text": "Voleibol",
                    "points": 10
                },
                {
                    "text": "Tenis",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que hacen los novios en el parque.",
            "answers": [
                {
                    "text": "Besarse",
                    "points": 38
                },
                {
                    "text": "Agarrarse de la mano",
                    "points": 24
                },
                {
                    "text": "Comer helado",
                    "points": 14
                },
                {
                    "text": "Platicar",
                    "points": 12
                },
                {
                    "text": "Tomarse fotos",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que se hace en Día de Muertos.",
            "answers": [
                {
                    "text": "Poner el altar",
                    "points": 40
                },
                {
                    "text": "Ir al panteón",
                    "points": 22
                },
                {
                    "text": "Comer pan de muerto",
                    "points": 15
                },
                {
                    "text": "Poner cempasúchil",
                    "points": 10
                },
                {
                    "text": "Disfrazarse",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que te da sueño.",
            "answers": [
                {
                    "text": "Comer mucho",
                    "points": 30
                },
                {
                    "text": "Una clase aburrida",
                    "points": 25
                },
                {
                    "text": "Desvelarte",
                    "points": 18
                },
                {
                    "text": "El calor",
                    "points": 12
                },
                {
                    "text": "Leer",
                    "points": 9
                }
            ]
        },
        {
            "text": "Menciona algo que tiene botones.",
            "answers": [
                {
                    "text": "Camisa",
                    "points": 32
                },
                {
                    "text": "Control remoto",
                    "points": 28
                },
                {
                    "text": "Elevador",
                    "points": 14
                },
                {
                    "text": "Teclado",
                    "points": 12
                },
                {
                    "text": "Celular",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que se hace en una boda.",
            "answers": [
                {
                    "text": "Bailar",
                    "points": 35
                },
                {
                    "text": "Comer",
                    "points": 22
                },
                {
                    "text": "Brindar",
                    "points": 15
                },
                {
                    "text": "Aventar el ramo",
                    "points": 13
                },
                {
                    "text": "Llorar",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que lleva un niño a la escuela.",
            "answers": [
                {
                    "text": "Mochila",
                    "points": 34
                },
                {
                    "text": "Lonche",
                    "points": 26
                },
                {
                    "text": "Cuadernos",
                    "points": 18
                },
                {
                    "text": "Lápices",
                    "points": 12
                },
                {
                    "text": "Uniforme",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que revisas en el celular al despertar.",
            "answers": [
                {
                    "text": "La hora",
                    "points": 35
                },
                {
                    "text": "WhatsApp",
                    "points": 28
                },
                {
                    "text": "Redes sociales",
                    "points": 18
                },
                {
                    "text": "Correo",
                    "points": 8
                },
                {
                    "text": "El clima",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que tiene alas.",
            "answers": [
                {
                    "text": "Pájaro",
                    "points": 40
                },
                {
                    "text": "Avión",
                    "points": 25
                },
                {
                    "text": "Mariposa",
                    "points": 15
                },
                {
                    "text": "Ángel",
                    "points": 10
                },
                {
                    "text": "Mosca",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona una fruta amarilla.",
            "answers": [
                {
                    "text": "Plátano",
                    "points": 45
                },
                {
                    "text": "Piña",
                    "points": 20
                },
                {
                    "text": "Mango",
                    "points": 16
                },
                {
                    "text": "Guayaba",
                    "points": 8
                },
                {
                    "text": "Melón",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que hace la gente en el tráfico.",
            "answers": [
                {
                    "text": "Tocar el claxon",
                    "points": 35
                },
                {
                    "text": "Escuchar música",
                    "points": 22
                },
                {
                    "text": "Usar el celular",
                    "points": 18
                },
                {
                    "text": "Enojarse",
                    "points": 12
                },
                {
                    "text": "Cantar",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que se rompe fácilmente.",
            "answers": [
                {
                    "text": "Vidrio",
                    "points": 38
                },
                {
                    "text": "Huevo",
                    "points": 22
                },
                {
                    "text": "Platos",
                    "points": 16
                },
                {
                    "text": "Celular",
                    "points": 12
                },
                {
                    "text": "Corazón",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona un lugar donde hay que hacer fila.",
            "answers": [
                {
                    "text": "Banco",
                    "points": 40
                },
                {
                    "text": "Tortillería",
                    "points": 20
                },
                {
                    "text": "Supermercado",
                    "points": 15
                },
                {
                    "text": "Cine",
                    "points": 10
                },
                {
                    "text": "Baño",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que pides en una fonda.",
            "answers": [
                {
                    "text": "Comida corrida",
                    "points": 30
                },
                {
                    "text": "Agua fresca",
                    "points": 22
                },
                {
                    "text": "Sopa",
                    "points": 18
                },
                {
                    "text": "Tortillas",
                    "points": 12
                },
                {
                    "text": "Postre",
                    "points": 8
                },
                {
                    "text": "La cuenta",
                    "points": 5
                }
            ]
        },
        {
            "text": "Menciona algo que haces en vacaciones.",
            "answers": [
                {
                    "text": "Viajar",
                    "points": 38
                },
                {
                    "text": "Dormir",
                    "points": 22
                },
                {
                    "text": "Ir a la playa",
                    "points": 18
                },
                {
                    "text": "Ver películas",
                    "points": 10
                },
                {
                    "text": "Visitar a la familia",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que guardas en tu cartera.",
            "answers": [
                {
                    "text": "Dinero",
                    "points": 45
                },
                {
                    "text": "Credencial",
                    "points": 22
                },
                {
                    "text": "Tarjetas",
                    "points": 16
                },
                {
                    "text": "Fotos",
                    "points": 8
                },
                {
                    "text": "Recibos",
                    "points": 4
                }
            ]
        },
        {
            "text": "Menciona algo que hace un perro.",
            "answers": [
                {
                    "text": "Ladrar",
                    "points": 42
                },
                {
                    "text": "Morder",
                    "points": 18
                },
                {
                    "text": "Mover la cola",
                    "points": 16
                },
                {
                    "text": "Jugar",
                    "points": 10
                },
                {
                    "text": "Comer",
                    "points": 8
                }
            ]
        },
        {
            "text": "Menciona algo que se hace en un cumpleaños.",
            "answers": [
                {
                    "text": "Cantar las mañanitas",
                    "points": 35
                },
                {
                    "text": "Partir el pastel",
                    "points": 26
                },
                {
                    "text": "Abrir regalos",
                    "points": 16
                },
                {
                    "text": "Soplar las velitas",
                    "points": 12
                },
                {
                    "text": "Romper la piñata",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que es frío.",
            "answers": [
                {
                    "text": "Hielo",
                    "points": 40
                },
                {
                    "text": "Nieve",
                    "points": 22
                },
                {
                    "text": "Refresco",
                    "points": 14
                },
                {
                    "text": "Helado",
                    "points": 12
                },
                {
                    "text": "Refrigerador",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que haces cuando estás aburrido.",
            "answers": [
                {
                    "text": "Ver la tele",
                    "points": 32
                },
                {
                    "text": "Dormir",
                    "points": 22
                },
                {
                    "text": "Ver el celular",
                    "points": 20
                },
                {
                    "text": "Comer",
                    "points": 12
                },
                {
                    "text": "Salir",
                    "points": 7
                }
            ]
        },
        {
            "text": "Menciona algo que te pones cuando hace frío.",
            "answers": [
                {
                    "text": "Chamarra",
                    "points": 45
                },
                {
                    "text": "Suéter",
                    "points": 22
                },
                {
                    "text": "Bufanda",
                    "points": 12
                },
                {
                    "text": "Gorro",
                    "points": 10
                },
                {
                    "text": "Guantes",
                    "points": 6
                }
            ]
        },
        {
            "text": "Menciona algo que se vende en la calle.",
            "answers": [
                {
                    "text": "Tamales",
                    "points": 30
                },
                {
                    "text": "Elotes",
                    "points": 25
                },
                {
                    "text": "Tacos",
                    "points": 18
                },
                {
                    "text": "Dulces",
                    "points": 12
                },
                {
                    "text": "Fruta picada",
                    "points": 8
                },
                {
                    "text": "Periódico",
                    "points": 4
                }
            ]
        }
    ]
};
