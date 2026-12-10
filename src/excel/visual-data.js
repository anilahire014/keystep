export const walkthroughs = {
  "data-entry": [
    [
      "A4:C4",
      "Read the existing expense."
    ],
    [
      "A5:C6",
      "Enter two additional rows.",
      {
        "A5": "Lunch",
        "B5": "Food",
        "C5": 8.75,
        "A6": "Notebook",
        "B6": "Supplies",
        "C6": 4.2
      }
    ],
    [
      "C4:C6",
      "Currency changes the display of these numbers.",
      {
        "C4": "$12.50",
        "C5": "$8.75",
        "C6": "$4.20"
      }
    ]
  ],
  "formulas": [
    [
      "B8",
      "SUM adds all three values.",
      {
        "B8": 25.45
      }
    ],
    [
      "B9",
      "AVERAGE divides the total by the number of amounts.",
      {
        "B9": "8.48"
      }
    ],
    [
      "B4",
      "Change one number and watch both formulas update.",
      {
        "B4": 15,
        "B8": 27.95,
        "B9": "9.32"
      }
    ]
  ],
  "references": [
    [
      "C4",
      "The price reference moves when copied. $B$8 stays fixed.",
      {
        "C4": 2
      }
    ],
    [
      "C5:C6",
      "Fill down to use the price in each row.",
      {
        "C5": 1,
        "C6": 0.5
      }
    ],
    [
      "B8",
      "At 20%, the fees double.",
      {
        "B8": "20%",
        "C4": 4,
        "C5": 2,
        "C6": 1
      }
    ]
  ],
  "expense-challenge": [
    [
      "C4:C8",
      "These are the five input amounts."
    ],
    [
      "C10:C13",
      "Subtract total spending from the budget to get the remaining amount.",
      {
        "C10": 78,
        "C11": 15.6,
        "C13": 12
      }
    ],
    [
      "C4",
      "If the bus fare rises by $5, the remaining budget falls by $5.",
      {
        "C4": 23.5,
        "C10": 83,
        "C11": 16.6,
        "C13": 7
      }
    ]
  ],
  "stock-table": [
    [
      "A3:E8",
      "Use the entire range to keep each item’s fields together."
    ],
    [
      "A3:E6",
      "Only rows below 10 remain, sorted by stock.",
      null,
      [
        3,
        1,
        4
      ]
    ]
  ],
  "stock-value": [
    [
      "F4:F8",
      "Stock value is quantity multiplied by unit cost.",
      {
        "F4": 17.5,
        "F5": 15,
        "F6": 60,
        "F7": 8,
        "F8": 36
      }
    ],
    [
      "F10",
      "Add the line values to get the inventory total.",
      {
        "F10": 136.5
      }
    ]
  ],
  "stock-alerts": [
    [
      "F4:F8",
      "Three rows meet the reorder rule. Tape is exactly at the threshold.",
      {
        "F4": "OK",
        "F5": "Reorder",
        "F6": "OK",
        "F7": "Reorder",
        "F8": "Reorder"
      }
    ],
    [
      "F4:F8",
      "Highlight the three Reorder cells so they stand out."
    ]
  ],
  "stock-challenge": [
    [
      "F4:F8",
      "MAX keeps the order quantity at zero when no additional stock is needed.",
      {
        "F4": 0,
        "F5": 6,
        "F6": 0,
        "F7": 0,
        "F8": 2
      }
    ],
    [
      "F10",
      "Add the individual quantities to get 8 units.",
      {
        "F10": 8
      }
    ]
  ],
  "count-orders": [
    [
      "H4",
      "Two rows match North.",
      {
        "H4": 2
      }
    ],
    [
      "H5",
      "Only one row matches both South and Pens.",
      {
        "H5": 1
      }
    ]
  ],
  "regional-revenue": [
    [
      "H4",
      "Add revenue for both North rows.",
      {
        "H4": 57
      }
    ],
    [
      "H5",
      "Adding a Folders condition narrows the result to one row.",
      {
        "H5": 32
      }
    ]
  ],
  "lookup-order": [
    [
      "H5",
      "Match O103 in the Order column and return Revenue from the same row.",
      {
        "H5": 32
      }
    ],
    [
      "H5",
      "INDEX/MATCH returns the same result."
    ]
  ],
  "sales-summary": [
    [
      "H4:H7",
      "Summarize each region and add a grand total.",
      {
        "H4": 57,
        "H5": 35,
        "H6": 30,
        "H7": 122
      }
    ],
    [
      "I4:I6",
      "Each share uses the same fixed denominator.",
      {
        "I4": "46.72%",
        "I5": "28.69%",
        "I6": "24.59%"
      }
    ]
  ],
  "clean-region": [
    [
      "F4:F8",
      "TRIM removes the extra spaces. PROPER standardizes capitalization.",
      {
        "F4": "North",
        "F5": "South",
        "F6": "North",
        "F7": "West",
        "F8": "South"
      }
    ],
    [
      "B4:F8",
      "Compare the original Region column with the cleaned one."
    ]
  ],
  "pivot-revenue": [
    [
      "F4:F8",
      "Clean labels first so each region appears as one group.",
      {
        "F4": "North",
        "F5": "South",
        "F6": "North",
        "F7": "West",
        "F8": "South"
      }
    ],
    [
      "I4:I7",
      "Rows are regions, Values are the sum of Revenue.",
      {
        "I4": 57,
        "I5": 35,
        "I6": 30,
        "I7": 122
      },
      null,
      true
    ]
  ],
  "sales-chart": [
    [
      "H3:I6",
      "The left column supplies chart labels and the right column supplies values.",
      null,
      null,
      true
    ],
    [
      "H3:I6",
      "Start at zero so the bar lengths accurately compare the three regions.",
      null,
      null,
      true
    ]
  ],
  "dashboard-challenge": [
    [
      "I4:I5",
      "Summarize revenue and units, then clean the region names.",
      {
        "F4": "North",
        "F5": "South",
        "F6": "North",
        "F7": "West",
        "F8": "South",
        "I4": 122,
        "I5": 41
      }
    ],
    [
      "I8:I10",
      "Show regional revenue alongside the two totals.",
      {
        "I8": 57,
        "I9": 35,
        "I10": 30
      },
      null,
      true
    ]
  ],
  "reconcile-invoices": [
    [
      "E4:E10",
      "Subtract paid from billed, then add the balances.",
      {
        "E4": 0,
        "E5": 25,
        "E6": 200,
        "E7": 0,
        "E8": -5,
        "E10": 220
      }
    ],
    [
      "E8",
      "A negative balance means the customer has a credit."
    ]
  ],
  "payment-status": [
    [
      "E4:E8",
      "Compare billed and paid to choose each status.",
      {
        "E4": "Paid",
        "E5": "Outstanding",
        "E6": "Outstanding",
        "E7": "Paid",
        "E8": "Overpaid"
      }
    ],
    [
      "E10",
      "COUNTIF counts the two Outstanding rows.",
      {
        "E10": 2
      }
    ]
  ],
  "customer-summary": [
    [
      "H4:I6",
      "Group the billed and paid amounts by customer.",
      {
        "H4": 165,
        "I4": 165,
        "H5": 175,
        "I5": 155,
        "H6": 200,
        "I6": 0
      }
    ],
    [
      "J4:J6",
      "Subtract total paid from total billed for each customer.",
      {
        "J4": 0,
        "J5": 20,
        "J6": 200
      }
    ]
  ],
  "collections-report": [
    [
      "E4:E8",
      "Keep positive balances and negative credits in the same column.",
      {
        "E4": 0,
        "E5": 25,
        "E6": 200,
        "E7": 0,
        "E8": -5
      }
    ],
    [
      "E10:E12",
      "Outstanding minus credits reconciles to the net balance.",
      {
        "E10": 225,
        "E11": 5,
        "E12": 220
      }
    ]
  ]
};

export const beginnerPreviews = {
  "data-entry": {
    "headers": [
      "Item",
      "Category",
      "Amount"
    ],
    "rows": [
      [
        "Train",
        "Travel",
        12.5
      ],
      [
        null,
        null,
        null
      ],
      [
        null,
        null,
        null
      ]
    ],
    "labels": []
  },
  "formulas": {
    "headers": [
      "Item",
      "Amount"
    ],
    "rows": [
      [
        "Train",
        12.5
      ],
      [
        "Lunch",
        8.75
      ],
      [
        "Notebook",
        4.2
      ]
    ],
    "labels": [
      [
        "A8",
        "Total"
      ],
      [
        "A9",
        "Average"
      ]
    ],
    "formulas": [
      [
        "B8",
        "=SUM(B4:B6)"
      ],
      [
        "B9",
        "=AVERAGE(B4:B6)"
      ]
    ]
  },
  "references": {
    "headers": [
      "Item",
      "Price",
      "Fee"
    ],
    "rows": [
      [
        "Train",
        20
      ],
      [
        "Lunch",
        10
      ],
      [
        "Notebook",
        5
      ]
    ],
    "labels": [
      [
        "A8",
        "Fee rate"
      ],
      [
        "B8",
        "10%"
      ]
    ],
    "formulas": [
      [
        "C4",
        "=B4*$B$8"
      ],
      [
        "C5",
        "=B5*$B$8"
      ],
      [
        "C6",
        "=B6*$B$8"
      ]
    ]
  },
  "expense-challenge": {
    "headers": [
      "Item",
      "Category",
      "Amount"
    ],
    "rows": [
      [
        "Bus",
        "Travel",
        18.5
      ],
      [
        "Groceries",
        "Food",
        36.25
      ],
      [
        "Pens",
        "Supplies",
        6.4
      ],
      [
        "Lunch",
        "Food",
        9.85
      ],
      [
        "Parking",
        "Travel",
        7
      ]
    ],
    "labels": [
      [
        "A10",
        "Total"
      ],
      [
        "A11",
        "Average"
      ],
      [
        "A12",
        "Budget"
      ],
      [
        "C12",
        90
      ],
      [
        "A13",
        "Budget remaining"
      ]
    ],
    "formulas": [
      [
        "C10",
        "=SUM(C4:C8)"
      ],
      [
        "C11",
        "=AVERAGE(C4:C8)"
      ],
      [
        "C13",
        "=C12-C10"
      ]
    ]
  }
};
