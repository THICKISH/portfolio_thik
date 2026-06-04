import mongoose from 'mongoose';

const VisitorSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    default: 'global_counter'
  },
  count: {
    type: Number,
    required: true,
    default: 0
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Visitor || mongoose.model('Visitor', VisitorSchema);
