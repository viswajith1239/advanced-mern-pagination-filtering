import mongoose, { Schema, Document as MDoc } from 'mongoose';

export interface IDocument extends MDoc {
  title: string;
  content?: string;
  tags: string[];
  amount?: number;
  createdAt?: Date;
}

const DocumentSchema = new Schema<IDocument>({
  title: { type: String, index: true, required: true },
  content: { type: String },
  tags: [{ type: String, index: true }],
  amount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, index: true }
});


DocumentSchema.index({ title: 'text', content: 'text' });

export default mongoose.model<IDocument>('Document', DocumentSchema);
