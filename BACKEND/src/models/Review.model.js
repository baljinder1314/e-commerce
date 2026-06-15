import mongoose, { mongo } from 'mongoose';
import { Schema } from 'mongoose';

const reviewSchema = new Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
      minlength: 10,
      maxlength: 500,
    },
  },
  { timestamps: true },
);

const Review = mongoose.model('Review', reviewSchema);

export default Review;
