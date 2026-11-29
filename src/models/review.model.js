import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game",
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      required: [true, "La puntuación es obligatoria"],
      min: [1, "La puntuación mínima es 1"],
      max: [5, "La puntuación máxima es 5"],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, "El comentario no puede superar 500 caracteres"],
    },
    hoursPlayed: {
      type: Number,
      min: [0, "Las horas jugadas no pueden ser negativas"],
    },
  },
  { timestamps: true }
);

// Un usuario solo puede reseñar un juego una vez
reviewSchema.index({ game: 1, author: 1 }, { unique: true });

export default mongoose.model("Review", reviewSchema);