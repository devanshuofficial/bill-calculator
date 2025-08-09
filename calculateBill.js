/**
 * Calculate bill total with discounts and taxes
 * @param {Object} bill - Bill object containing billItems array
 * @returns {Array} - [totalBillAmount, billItems] where totalBillAmount is string and billItems is array of formatted strings
 */
function calculateBill(bill) {
  let totalBillAmount = 0;
  let billItems = [];

  bill.billItems.forEach(billItem => {
    const menuItem = menu.find(item => item.id === billItem.id);

    if (menuItem) {
      let basePrice = Math.round(menuItem.rate); // Round base price to the nearest whole number
      const quantity = billItem.quantity;
      const discount = billItem.discount;

      const basePriceBeforeDiscount = basePrice;

      let discountedPrice;
      if (discount.isInPercent) {
        discountedPrice = basePrice - (basePrice * (discount.rate / 100));
      } else {
        discountedPrice = basePrice - discount.rate;
      }

      let finalPricePerItem = discountedPrice;
      menuItem.taxes.forEach(tax => {
        if (tax.isInPercent) {
          finalPricePerItem += discountedPrice * (tax.rate / 100);
        } else {
          finalPricePerItem += tax.rate;
        }
      });

      finalPricePerItem = parseFloat(finalPricePerItem.toFixed(2));

      const itemTotal = parseFloat((finalPricePerItem * quantity).toFixed(2));

      totalBillAmount += itemTotal;

      const itemInfo = `${menuItem.itemName}@${basePriceBeforeDiscount} x ${quantity} = ${itemTotal.toFixed(2)}`;
      billItems.push(itemInfo);
    }
  });

  totalBillAmount = totalBillAmount.toFixed(2);

  return [totalBillAmount, billItems];
}


if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculateBill;
}