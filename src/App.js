// Importa el archivo de estilos CSS (para aplicar estilos personalizados al componente)
import './App.css';

// Importa React y dos hooks: useEffect (para ejecutar efectos secundarios) y useState (para manejar estados)
import React, { useEffect, useState } from "react";

// Componente principal de la aplicación
function App() {

  // Estado "pokemon" guarda los datos del Pokémon obtenidos de la API
  // Estado "loading" indica si los datos todavía se están cargando
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect se ejecuta una vez cuando el componente se monta
  // Aquí se realiza la petición a la API
  useEffect(() => {

    // Petición a la PokeAPI (Pokémon con ID 100, es "voltorb")
    fetch('https://pokeapi.co/api/v2/pokemon/100/')
      // Convierte la respuesta a formato JSON
      .then(Response => Response.json())

      // Guarda los datos en el estado y cambia el indicador de carga
      .then(data => {
        setPokemon(data);
        setLoading(false);
      })

      // Si ocurre un error, lo muestra en consola y desactiva la carga
      .catch((error) => {
        console.error("Error al obtener el Pokémon:", error);
        setLoading(false);
      });

  // El arreglo vacío [] indica que este efecto se ejecuta solo una vez (al montar el componente)
  }, []);

  // Si aún se están cargando los datos, muestra un mensaje de "Cargando..."
  if (loading) {
    return <div>Cargando...</div>;
  }

  // Si no se pudo obtener ningún Pokémon (por ejemplo, error en la API)
  if (!pokemon) {
    return <div>No se pudo cargar el Pokémon.</div>;
  }

  // Si ya hay datos, renderiza toda la información del Pokémon
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      
      {/* Nombre del Pokémon en mayúsculas */}
      <h1>{pokemon.name.toUpperCase()}</h1>

      {/* Imagen principal del Pokémon */}
      <img src={pokemon.sprites.front_default} alt={pokemon.name} width="150" />

      {/* Datos básicos: altura, peso y experiencia */}
      <h3>🧬 Datos básicos</h3>
      <p>Altura: {pokemon.height}</p>
      <p>Peso: {pokemon.weight}</p>
      <p>Base experiencia: {pokemon.base_experience}</p>

      {/* Tipos (por ejemplo: eléctrico, fuego, etc.) */}
      <h3>⚡ Tipos</h3>
      <ul>
        {pokemon.types.map((t) => (
          <li key={t.type.name}>{t.type.name}</li>
        ))}
      </ul>

      {/* Habilidades (por ejemplo: static, lightning-rod, etc.) */}
      <h3>💪 Habilidades</h3>
      <ul>
        {pokemon.abilities.map((a) => (
          <li key={a.ability.name}>{a.ability.name}</li>
        ))}
      </ul>

      {/* Estadísticas (HP, ataque, defensa, velocidad, etc.) */}
      <h3>📊 Estadísticas</h3>
      <ul>
        {pokemon.stats.map((s) => (
          <li key={s.stat.name}>
            {s.stat.name}: {s.base_stat}
          </li>
        ))}
      </ul>

      {/* Sprites (imágenes desde distintos ángulos y versiones shiny) */}
      <h3>🎨 Sprites</h3>
      <img src={pokemon.sprites.back_default} alt="back" width="100" />
      <img src={pokemon.sprites.front_shiny} alt="front shiny" width="100" />
      <img src={pokemon.sprites.back_shiny} alt="back shiny" width="100" />
    </div>
  );
}

// Exporta el componente para que pueda ser usado en index.js
export default App;


// Resumen general:

// Sección	                             Función
//------------------------------------------------------------------------------------------------------------------
// Importaciones	                       Trae React, hooks y estilos necesarios
// Componente App()	                     Componente principal que maneja la lógica y renderizado
// useState()	                           Guarda los datos del Pokémon y el estado de carga
// useEffect()	                         Hace la petición a la PokeAPI al iniciar el componente
// fetch()	                             Descarga los datos del Pokémon con ID 100
// Renderizado condicional	             Muestra “Cargando…”, error o los datos del Pokémon
// Renderizado dinámico con              .map()	Recorre arrays (tipos, habilidades, stats) para mostrarlos