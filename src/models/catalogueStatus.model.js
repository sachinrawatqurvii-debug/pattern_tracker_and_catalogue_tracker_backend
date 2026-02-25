import mongoose from 'mongoose';
const progressSchema = new mongoose.Schema(
  {
    step: {
      type: String,
      enum: [
        'stylewise',
        'image_generated',
        'image_renamed_and_uploaded',
        'webp_image_uploaded',
        'listing_uploaded',
        'style_mapped',
        'inventory_uploaded',
        'style_live',
      ],
      required: true,
    },
    processBy: {
      name: {
        type: String,
        required: true,
      },
    },
    processDate: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const catalogueStatusSchema = new mongoose.Schema({
  style_number: {
    type: Number,
    required: true,
    unique: true,
  },

  //  history array
  progress: [progressSchema],

  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'inactive',
  },

  style_inventory_status: {
    type: String,
    enum: ['zero', 'live'],
    default: 'zero',
  },
});

const Catalogue = mongoose.model('Catalog', catalogueStatusSchema);
export { Catalogue };
