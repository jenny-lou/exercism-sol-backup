// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
    
    switch (name){
        case "Pure Strawberry Joy":
            return 0.5;
        case "Energizer":
            return 1.5;
        case "Green Garden":
            return 1.5;
        case "Tropical Island":
            return 3;
        case "All or Nothing":
            return 5;
        default:
            return 2.5;
    }
    
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
    if(wedgesNeeded === 0)
        return 0
    
    const wedgesFromLime = {
        "small": 6,
        "medium": 8,
        "large": 10
    }
    
    let limesArr = limes.map(el => wedgesFromLime[el])
    
    let totalLimes = 0;
    let count = 0;
    while(totalLimes < wedgesNeeded) {
        if(count >= limes.length) {
            return count
        }
        totalLimes += limesArr[count];
        count++; 
    }

    return count;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
    const timeOfEach = orders.map(order => timeToMixJuice(order));
    
    let orderItem = 0;
    let sumOfTime = 0;
    while(sumOfTime < timeLeft){
        sumOfTime += timeOfEach[orderItem];
        orderItem++;
    }
    
    return orders.slice(orderItem)
}
