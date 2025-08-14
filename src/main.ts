// Interfaz del grupo musical
interface GrupoMusical {
  nombre: string;
  anoFundacion: number;
  activo: boolean;
  genero: string;
}

// Variables por género
const popRock = "🎵 Pop Rock";
const rock = "🎸 Rock";
const hardRock = "🤘 Hard Rock";
const clasica = "🎼 Clásica";

// Objetos de los grupos
const grupos: GrupoMusical[] = [
  { nombre: "The Beatles", anoFundacion: 1960, activo: true, genero: popRock },
  { nombre: "Queen", anoFundacion: 1970, activo: false, genero: rock },
  { nombre: "AC DC", anoFundacion: 1973, activo: true, genero: hardRock },
  { nombre: "Ludwig van Beethoven", anoFundacion: 1770, activo: false, genero: clasica },
  { nombre: "The Rolling Stones", anoFundacion: 1962, activo: true, genero: rock },
];

grupos.forEach(grupo => {
  console.log(
    `%c${grupo.nombre}`, 
    "font-weight: bold; font-size: 16px; background-color: green; color: white; padding: 2px 5px;"
  );
  console.log(`Año de fundación: ${grupo.anoFundacion}`);
  console.log(`Activo: ${grupo.activo}`);
  console.log(`Género: ${grupo.genero}`);
  console.log("--------------");
});
