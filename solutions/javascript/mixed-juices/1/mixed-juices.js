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
    let time = 0;

    switch (name){
        case "Pure Strawberry Joy":
            time = 0.5;
            break
        case "Energizer":
            time = 1.5;
            break;
        case "Green Garden":
            time = 1.5;
            break;
        case "Tropical Island":
            time = 3;
            break;
        case "All or Nothing":
            time = 5;
            break;
        default:
            time = 2.5;
    }
    return time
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
    let limesArr = [];
    limes.map(el => el === "small" ? limesArr.push(6) : el === "medium" ? limesArr.push(8) : limesArr.push(10))
    
    let numOfLimes = 0;
    let count = 0;
    while(numOfLimes <= wedgesNeeded) {
        numOfLimes += limesArr[count];
        count++; 
    }
    if(wedgesNeeded === 0)
        return 0
    if(numOfLimes - wedgesNeeded > 0)
        return count;
    return count-1;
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
