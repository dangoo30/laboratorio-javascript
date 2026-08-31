const refTime = Date.now();

function orderOne() {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
eventName: "David",
eventType: "Burger Combo",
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
eventName: "Emma",
eventType: "Chicken Pasta",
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
eventName: "Michael",
eventType: "Caesar Salad",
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
eventName: "Sophia",
eventType: "Margherita Pizza",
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
eventName: "Daniel",
eventType: "Grilled Salmon",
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
eventName: "Olivia",
eventType: "Beef Tacos",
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
eventName: "James",
eventType: "Steak Dinner",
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
eventName: "Isabella",
eventType: "Chocolate Cake",
scheduledTime: refTime + 1700,
realTime: Date.now(),
});
}, 1700);
});
}

const register = [];

orderOne()
.then((e1) => {
register.push(e1);
return orderTwo();
})
.then((e2) => {
register.push(e2);
return orderThree();
})
.then((e3) => {
register.push(e3);
return orderFour();
})
.then((e4) => {
register.push(e4);
return orderFive();
})
.then((e5) => {
register.push(e5);
return orderSix();
})
.then((e6) => {
register.push(e6);
return orderSeven();
})
.then((e7) => {
register.push(e7);
return orderEight();
})
.then((e8) => {
register.push(e8);


    console.log("\nFinal Order Log");
    console.log(register);

    const totalLatency = register.reduce((accum, current) => {
        return accum + (current.realTime - current.scheduledTime);
    }, 0);

    const averageLatency = totalLatency / register.length;

    console.log(`\nAverage latency: ${averageLatency} ms`);

    const threshold = 100;

    const delayedOrders = register
        .filter((e) => (e.realTime - e.scheduledTime) > threshold)
        .map((e) => e.eventName);

    console.log("\nOrders with deviation above the threshold:");
    console.log(delayedOrders);

    const outOfOrderOrder = register.find((event, index) => {
        if (index === 0) return false;

        return (
            event.scheduledTime <
            register[index - 1].scheduledTime
        );
    });

    console.log("\nFirst order processed out of order:");
    console.log(outOfOrderOrder);
})
.catch((error) => {
    console.error("Error:", error);
});