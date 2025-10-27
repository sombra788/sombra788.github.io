document.getElementById('questionnaire').addEventListener('submit', function(event) {
            event.preventDefault(); // Evita que se recargue la página
            
            // Obtener las respuestas
            const name = document.getElementById('name').value;
            const animal = document.getElementById('animal').value;
            const serie = document.getElementById('serie').value;
            const musica = document.getElementById('musica').value;
            const comida = document.getElementById('comida').value;
            const eleccion = document.getElementById('eleccion').value;
            const juguete = document.getElementById('juguete').value;
            
            // Mostrar un mensaje simple con las respuestas
            alert(`¡Gracias por responder, ${name}!\n\nTu animal favorito es: ${animal}\nSerie que marcó tu infancia: ${serie}\nGénero de música a eliminar: ${musica}\nComida diaria: ${comida}\nElección sabia: ${eleccion}\nJuguete deseado: ${juguete}\n\n¡Qué respuestas tan geniales! 😄`);
        });