import { canModify } from "../src/utils/permissions.js";

describe("canModify", () => {
  it("permite modificar al dueño del recurso", () => {
    const usuario = { id: "abc", rol: "user" };
    expect(canModify(usuario, "abc")).toBe(true);
  });

  it("no permite modificar a otro usuario", () => {
    const usuario = { id: "abc", rol: "user" };
    expect(canModify(usuario, "xyz")).toBe(false);
  });

  it("permite al admin modificar recursos ajenos", () => {
    const usuario = { id: "abc", rol: "admin" };
    expect(canModify(usuario, "xyz")).toBe(true);
  });

  it("no permite modificar sin usuario", () => {
    expect(canModify(null, "abc")).toBe(false);
  });

  it("funciona con un ObjectId, que no es un string", () => {
    const usuario = { id: "abc", rol: "user" };
    const objectId = { toString: () => "abc" };
    expect(canModify(usuario, objectId)).toBe(true);
  });
});