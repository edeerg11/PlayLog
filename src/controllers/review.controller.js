import reviewService from "../services/review.service.js";

async function getByGame(req, res, next) {
  try {
    const result = await reviewService.getByGame(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const result = await reviewService.create(req.params.id, req.body, req.usuario);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await reviewService.remove(req.params.id, req.usuario);
    res.json({ mensaje: "Reseña eliminada" });
  } catch (error) {
    next(error);
  }
}

export default { getByGame, create, remove };