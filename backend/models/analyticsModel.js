import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
    date: { type: Date, required: true, index: true },
    metric: { type: String, required: true }, // 'sales', 'users', 'orders', 'revenue'
    value: { type: Number, required: true },
    metadata: { type: Object, default: {} },
    createdAt: { type: Date, default: Date.now }
});

// Compound index for efficient queries
analyticsSchema.index({ date: 1, metric: 1 });

const analyticsModel = mongoose.models.analytics || mongoose.model('analytics', analyticsSchema);

export default analyticsModel;
