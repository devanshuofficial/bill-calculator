const menu = [
  {
    id: 1,
    itemName: "Classic Burger",
    rate: 12.99,
    taxes: [
      { rate: 10, isInPercent: true }, 
      { rate: 2, isInPercent: false }  
    ]
  },
  {
    id: 2,
    itemName: "Margherita Pizza",
    rate: 18.50,
    taxes: [
      { rate: 8, isInPercent: true }       ]
  },
  {
    id: 3,
    itemName: "Caesar Salad",
    rate: 9.75,
    taxes: [
      { rate: 5, isInPercent: true },  
      { rate: 1.5, isInPercent: false }
    ]
  },
  {
    id: 4,
    itemName: "Chocolate Cake",
    rate: 6.25,
    taxes: [
      { rate: 12, isInPercent: true } 
    ]
  }
];
const bill1 = {
  billItems: [
    {
      id: 1,
      quantity: 2,
      discount: { rate: 10, isInPercent: true } 
    },
    {
      id: 2,
      quantity: 1,
      discount: { rate: 0, isInPercent: true } 
    }
  ]
};

const bill2 = {
  billItems: [
    {
      id: 3,
      quantity: 3,
      discount: { rate: 5, isInPercent: false } // $5 fixed discount
    },
    {
      id: 4,
      quantity: 2,
      discount: { rate: 15, isInPercent: true } // 15% discount
    }
  ]
};

const bill3 = {
  billItems: [
    {
      id: 1,
      quantity: 4,
      discount: { rate: 20, isInPercent: true } // 20% bulk discount
    },
    {
      id: 2,
      quantity: 2,
      discount: { rate: 10, isInPercent: false } // $10 fixed discount
    },
    {
      id: 3,
      quantity: 5,
      discount: { rate: 0, isInPercent: true } // No discount
    },
    {
      id: 4,
      quantity: 1,
      discount: { rate: 25, isInPercent: true } // 25% dessert discount
    }
  ]
};

function runExamples() {
  console.log("=== Bill Calculator Examples ===\n");

  console.log("Example 1: Simple Order");
  const [total1, items1] = calculateBill(bill1);
  console.log("Items ordered:");
  items1.forEach(item => console.log(`  ${item}`));
  console.log(`Total: $${total1}\n`);

  console.log("Example 2: Fixed Discounts");
  const [total2, items2] = calculateBill(bill2);
  console.log("Items ordered:");
  items2.forEach(item => console.log(`  ${item}`));
  console.log(`Total: $${total2}\n`);

  console.log("Example 3: Large Mixed Order");
  const [total3, items3] = calculateBill(bill3);
  console.log("Items ordered:");
  items3.forEach(item => console.log(`  ${item}`));
  console.log(`Total: $${total3}\n`);
}

if (typeof window !== 'undefined') {
  console.log("Bill Calculator loaded. Open browser console and run 'runExamples()' to see examples.");
} else if (typeof module !== 'undefined' && require.main === module) {
  const calculateBill = require('./calculateBill');
  runExamples();
}