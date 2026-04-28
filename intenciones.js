const intenciones = [
            {
                tipo: 'saludo',
                palabras: ['hola', 'buenas', 'che', 'que onda'],
                respuestas: [
                    '¡Hola! Soy tu asistente de ubicación',
                    'Buenas, puedo ayudarte con tu ubicación o el mapa.',
                    'Hola, decime qué querés hacer.'
                            ]
            },

            {
                tipo: 'ubicacion',
                palabras: ['ubicacion', 'donde estoy', 'mi ubicacion', 'posicion', 'coordenadas'],
                respuestas: [
                            'Tu ubicación actual se muestra en el mapa con un marcador 📍',
                            'Podés ver tu posición exacta en el mapa de arriba 🗺️',
                            'Tu ubicación ya está representada en el mapa.'
                            ]
            },

            {
                tipo: 'error',
                palabras: ['no funciona', 'error', 'no anda'],
                respuestas: [
                            'Puede que no hayas permitido el acceso a la ubicación.',
                            'Revisá los permisos del navegador para el GPS.'
                            ]
            },
            {
                tipo: 'precision',
                palabras: ['precision', 'que tan exacto', 'es exacto'],
                respuestas: [
                            'La precisión depende del GPS de tu dispositivo. Generalmente es bastante exacta en celulares.',
                            'Puede variar según tu conexión y el dispositivo que estés usando.'
                            ]
            },

            {
                tipo: 'uso_app',
                palabras: ['para que sirve', 'que haces', 'funcion'],
                respuestas: [
                            'Esta aplicación muestra tu ubicación en tiempo real y la representa en un mapa.',
                            'Sirve para obtener tus coordenadas y visualizarlas en el mapa.'
                            ]
            },

            {
                tipo: 'despedida',
                palabras: ['chau', 'adios', 'nos vemos'],
                respuestas: [
                        '¡Hasta luego!',
                        'Nos vemos, cualquier cosa volvé a consultar.',
                        'Chau, que tengas buen día.'
                            ]
            }
];

export {intenciones}


