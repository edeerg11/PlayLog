import { jest } from "@jest/globals";
import { requireRole } from "../src/middlewares/auth.middleware.js";

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("requireRole", () => {
  it("deja pasar a un admin en una ruta de admin", () => {
    const req = { usuario: { id: "1", rol: "admin" } };
    const res = mockRes();
    const next = jest.fn();

    requireRole("admin")(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it("devuelve 403 a un usuario normal en una ruta de admin", () => {
    const req = { usuario: { id: "2", rol: "user" } };
    const res = mockRes();
    const next = jest.fn();

    requireRole("admin")(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  it("devuelve 401 si no hay usuario autenticado", () => {
    const req = {};
    const res = mockRes();
    const next = jest.fn();

    requireRole("admin")(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("acepta varios roles permitidos", () => {
    const req = { usuario: { id: "2", rol: "user" } };
    const res = mockRes();
    const next = jest.fn();

    requireRole("admin", "user")(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
  });
});