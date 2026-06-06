import mongoose from 'mongoose';

const poojaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    icon: {
      type: String, // lucide icon name
      default: 'Sparkles',
    },
    image: {
      type: String, // image URL or filename
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Pooja', poojaSchema);
