const refTime = Date.now();

function createOrder(eventName, eventType, delay) {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: eventName,
eventType: eventType,
scheduledTime: refTime + delay,
realTime: Date.now(),
});
}, delay);
});
}

async function runEdgeCase() {
const register = [];

const orderOne = createOrder('David', 'Burger Combo', 500);
const orderTwo = createOrder('Emma', 'Chicken Pasta', 530);
const orderThree = createOrder('Michael', 'Caesar Salad', 700);
const orderFour = createOrder('Sophia', 'Margherita Pizza', 900);
const orderFive = createOrder('Daniel', 'Grilled Salmon', 1100);
const orderSix = createOrder('Olivia', 'Beef Tacos', 1300);

// Edge case: two orders with the same scheduled time
const orderSeven = createOrder('James', 'Steak Dinner', 1500);
const orderEight = createOrder('Isabella', 'Chocolate Cake', 1500);

const orders = [
    orderOne,
    orderTwo,
    orderThree,
    orderFour,
    orderFive,
    orderSix,
    orderSeven,
    orderEight
];

for (const order of orders) {
    register.push(await order);
}

console.log('\n--- Edge Case: Final Order Log ---');
console.log(register);

const totalLatency = register.reduce((accum, current) => {
    return accum + (current.realTime - current.scheduledTime);
}, 0);

const averageLatency = totalLatency / register.length;

console.log(`\nAverage latency: ${averageLatency} ms`);

const threshold = 100;

const delayedOrders = register
    .filter((order) => (order.realTime - order.scheduledTime) > threshold)
    .map((order) => order.eventName);

console.log('\n--- Orders with deviation greater than 100 ms ---');
console.log(delayedOrders);

let maxScheduledSoFar = -Infinity;

const outOfOrderOrder = register.find((order) => {
    if (order.scheduledTime < maxScheduledSoFar) {
        return true;
    }

    maxScheduledSoFar = Math.max(maxScheduledSoFar, order.scheduledTime);
    return false;
});

console.log('\n--- First order processed out of order ---');
console.log(outOfOrderOrder);

}

runEdgeCase();