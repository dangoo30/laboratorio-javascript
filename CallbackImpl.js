const refTime = Date.now();

function orderOne(callback) {
setTimeout(() => {
callback({
eventName: 'David',
eventType: 'Burger Combo',
scheduledTime: refTime + 500,
realTime: Date.now(),
});
}, 500);
}

function orderTwo(callback) {
setTimeout(() => {
callback({
eventName: 'Emma',
eventType: 'Chicken Pasta',
scheduledTime: refTime + 530,
realTime: Date.now(),
});
}, 530);
}

function orderThree(callback) {
setTimeout(() => {
callback({
eventName: 'Michael',
eventType: 'Caesar Salad',
scheduledTime: refTime + 700,
realTime: Date.now(),
});
}, 700);
}

function orderFour(callback) {
setTimeout(() => {
callback({
eventName: 'Sophia',
eventType: 'Margherita Pizza',
scheduledTime: refTime + 900,
realTime: Date.now(),
});
}, 900);
}

function orderFive(callback) {
setTimeout(() => {
callback({
eventName: 'Daniel',
eventType: 'Grilled Salmon',
scheduledTime: refTime + 1100,
realTime: Date.now(),
});
}, 1100);
}

function orderSix(callback) {
setTimeout(() => {
callback({
eventName: 'Olivia',
eventType: 'Beef Tacos',
scheduledTime: refTime + 1300,
realTime: Date.now(),
});
}, 1300);
}

function orderSeven(callback) {
setTimeout(() => {
callback({
eventName: 'James',
eventType: 'Steak Dinner',
scheduledTime: refTime + 1500,
realTime: Date.now(),
});
}, 1500);
}

function orderEight(callback) {
setTimeout(() => {
callback({
eventName: 'Isabella',
eventType: 'Chocolate Cake',
scheduledTime: refTime + 1700,
realTime: Date.now(),
});
}, 1700);
}

const register = [];

orderOne((e1) => {
register.push(e1);

orderTwo((e2) => {
    register.push(e2);

    orderThree((e3) => {
        register.push(e3);

        orderFour((e4) => {
            register.push(e4);

            orderFive((e5) => {
                register.push(e5);

                orderSix((e6) => {
                    register.push(e6);

                    orderSeven((e7) => {
                        register.push(e7);

                        orderEight((e8) => {
                            register.push(e8);

                            console.log('\n--- Final Order Log ---');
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

                            const outOfOrderOrder = register.find((order, index) => {
                                if (index === 0) return false;

                                return order.scheduledTime < register[index - 1].scheduledTime;
                            });

                            console.log('\n--- First order processed out of order ---');
                            console.log(outOfOrderOrder);

                        });
                    });
                });
            });
        });
    });
});

});