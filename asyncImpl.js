const refTime = Date.now();

function orderOne() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'David',
eventType: 'Burger Combo',
scheduledTime: refTime + 500,
realTime: Date.now(),
});
}, 500);
});
}

function orderTwo() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Emma',
eventType: 'Chicken Pasta',
scheduledTime: refTime + 530,
realTime: Date.now(),
});
}, 530);
});
}

function orderThree() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Michael',
eventType: 'Caesar Salad',
scheduledTime: refTime + 700,
realTime: Date.now(),
});
}, 700);
});
}

function orderFour() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Sophia',
eventType: 'Margherita Pizza',
scheduledTime: refTime + 900,
realTime: Date.now(),
});
}, 900);
});
}

function orderFive() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Daniel',
eventType: 'Grilled Salmon',
scheduledTime: refTime + 1100,
realTime: Date.now(),
});
}, 1100);
});
}

function orderSix() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Olivia',
eventType: 'Beef Tacos',
scheduledTime: refTime + 1300,
realTime: Date.now(),
});
}, 1300);
});
}

function orderSeven() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'James',
eventType: 'Steak Dinner',
scheduledTime: refTime + 1500,
realTime: Date.now(),
});
}, 1500);
});
}

function orderEight() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: 'Isabella',
eventType: 'Chocolate Cake',
scheduledTime: refTime + 1700,
realTime: Date.now(),
});
}, 1700);
});
}

async function runOrders() {
const register = [];


register.push(await orderOne());
register.push(await orderTwo());
register.push(await orderThree());
register.push(await orderFour());
register.push(await orderFive());
register.push(await orderSix());
register.push(await orderSeven());
register.push(await orderEight());

console.log('\n--- Final Order Log ---');
console.log(register);

const totalLatency = register.reduce((accum, current) => {
    return accum + (current.realTime - current.scheduledTime);
}, 0);

const averageLatency = totalLatency / register.length;
console.log(`\nAverage latency: ${averageLatency} ms`);

const filteredOrders = register.filter(order => {
    return (order.realTime - order.scheduledTime) > 100;
});

const delayedOrderNames = filteredOrders.map(order => order.eventName);

console.log('\n--- Orders with deviation greater than 100 ms ---');
console.log(delayedOrderNames);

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

runOrders();