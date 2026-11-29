import { Review, Game } from "../models/index.js";
import { canModify } from "../utils/permissions.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getByGame = async (gameId) => {
  const game = await Game.findById(gameId);
  if (!game) throw createError("Juego no encontrado", 404);

  return Review.find({ game: gameId })
    .populate("author", "username")
    .sort({ createdAt: -1 });
};

const create = async (gameId, data, usuario) => {
  const game = await Game.findById(gameId);
  if (!game) throw createError("Juego no encontrado", 404);

  // Solo se aceptan estos campos: game y author los pone el servidor
  const { rating, comment, hoursPlayed } = data;

  return Review.create({
    game: gameId,
    author: usuario.id,
    rating,
    comment,
    hoursPlayed,
  });
};

const remove = async (id, usuario) => {
  const review = await Review.findById(id);
  if (!review) throw createError("Reseña no encontrada", 404);

  if (!canModify(usuario, review.author)) {
    throw createError("No puedes borrar una reseña que no es tuya", 403);
  }

  await review.deleteOne();
};

export default { getByGame, create, remove };