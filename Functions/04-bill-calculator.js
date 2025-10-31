// 🎯 Task: Build a function that calculates the total amount after adding tax.

// Formula:
// total = amount + (amount * taxPercent / 100)


function calculateTotalBill(amount  , taxPercent){
    const tax = amount * (taxPercent / 100);
    return amount + tax ;
}
console.log(calculateTotalBill(500, 10));