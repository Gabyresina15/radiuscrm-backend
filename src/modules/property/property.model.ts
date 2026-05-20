import mongoose, { Schema, Document } from 'mongoose';

export interface IProperty extends Document {
  title: string;
  price: number;
  propertyType: string;
  location: {
    type: string;
    coordinates: number[]; // [longitud, latitud] - El orden estricto de MongoDB
  };
}

const PropertySchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    propertyType: { 
      type: String, 
      required: true, 
      enum: ['apartment', 'house', 'commercial', 'land'] 
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point'
      },
      coordinates: {
        type: [Number],
        required: true
      }
    }
  },
  { timestamps: true }
);

// EL NÚCLEO DEL PROYECTO: Índice Geoespacial
PropertySchema.index({ location: '2dsphere' });

export default mongoose.model<IProperty>('Property', PropertySchema);