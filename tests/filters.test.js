import { buildFilter } from "../src/utils/filters.js";

describe("buildFilter", () => {
  it("devuelve un filtro vacío sin query", () => {
    expect(buildFilter({})).toEqual({});
  });

  it("filtra por genero", () => {
    expect(buildFilter({ genre: "rpg" })).toEqual({ genres: "rpg" });
  });

  it("filtra por plataforma dentro de los subdocumentos", () => {
    expect(buildFilter({ platform: "PC" })).toEqual({ "platforms.name": "PC" });
  });

  it("filtra por año minimo convirtiéndolo a numero", () => {
    expect(buildFilter({ minYear: "2015" })).toEqual({
      releaseYear: { $gte: 2015 },
    });
  });

  it("combina año minimo y maximo en un solo filtro", () => {
    expect(buildFilter({ minYear: "2015", maxYear: "2020" })).toEqual({
      releaseYear: { $gte: 2015, $lte: 2020 },
    });
  });

  it("ignora un año que no es un numero", () => {
    expect(buildFilter({ minYear: "hola" })).toEqual({});
  });

  it("ignora los parametros desconocidos", () => {
    expect(buildFilter({ hack: "1" })).toEqual({});
  });

  it("busca por título sin distinguir mayusculas", () => {
    expect(buildFilter({ search: "elden" })).toEqual({
      title: { $regex: "elden", $options: "i" },
    });
  });
});