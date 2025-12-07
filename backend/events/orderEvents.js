import EventEmitter from 'events';

class OrderEventEmitter extends EventEmitter {}
const orderEvents = new OrderEventEmitter();

// Event listeners
orderEvents.on('order:created', async (orderData) => {
    console.log('Order created event:', orderData._id);
    // Send confirmation email
    // Update inventory
    // Notify admin
});

orderEvents.on('order:paid', async (orderData) => {
    console.log('Order paid event:', orderData._id);
    // Process payment
    // Generate invoice
    // Update order status
});

orderEvents.on('order:shipped', async (orderData) => {
    console.log('Order shipped event:', orderData._id);
    // Send shipping notification
    // Update tracking info
});

orderEvents.on('order:delivered', async (orderData) => {
    console.log('Order delivered event:', orderData._id);
    // Send delivery confirmation
    // Request review
});

orderEvents.on('order:cancelled', async (orderData) => {
    console.log('Order cancelled event:', orderData._id);
    // Refund payment
    // Restore inventory
    // Send cancellation email
});

orderEvents.on('order:failed', async (orderData) => {
    console.log('Order failed event:', orderData._id);
    // Log error
    // Notify admin
    // Send notification to user
});

// Helper function to emit events
export const emitOrderEvent = (eventName, orderData) => {
    orderEvents.emit(eventName, orderData);
};

export default orderEvents;
