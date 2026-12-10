export const excelLessons = [
  {
    "id": "data-entry",
    "title": "Enter and format data",
    "skill": "Cells, headings, and number formats",
    "steps": [
      "Open the Practice sheet. The first expense is already in row 4.",
      "In A5:C5 enter Lunch, Food, and 8.75. In A6:C6 enter Notebook, Supplies, and 4.20.",
      "Select C4:C6 and apply the Currency number format. Check that you can still edit the amounts as numbers."
    ],
    "check": "Rows 5 and 6 should show Lunch and Notebook with amounts of 8.75 and 4.20.",
    "stage": "Beginner foundations"
  },
  {
    "id": "formulas",
    "title": "Calculate totals and averages",
    "skill": "SUM, AVERAGE, and ranges",
    "steps": [
      "Use cell B8 to add the three amounts with =SUM(B4:B6).",
      "In B9, enter =AVERAGE(B4:B6). Format both results as Currency.",
      "Change B4 to 15 and confirm the total updates to 27.95. Restore B4 to 12.50 before comparing the solutions."
    ],
    "check": "The original total is 25.45 and the average displays as 8.48.",
    "stage": "Beginner foundations"
  },
  {
    "id": "references",
    "title": "Copy formulas with cell references",
    "skill": "Relative and absolute references",
    "steps": [
      "In C4, enter =B4*$B$8. The dollar signs keep the reference to the fee rate fixed.",
      "Fill C4 down through C6. Select C5 and check that the price reference moved to B5 while $B$8 stayed fixed.",
      "Change the fee rate to 20% and check the three fees. Restore it to 10% before comparing with the solution."
    ],
    "check": "At 10%, the fees are 2.00, 1.00, and 0.50. At 20%, the fees double.",
    "stage": "Beginner foundations"
  },
  {
    "id": "expense-challenge",
    "title": "Build a weekly expense tracker",
    "skill": "Independent challenge",
    "steps": [
      "Use the five expenses in the workbook. Format the amounts and summary values as Currency.",
      "Use formulas to calculate total spending, average expense, and the amount remaining from the 90 budget.",
      "Change one expense and confirm all three results update. Restore the original amount, then compare your workbook with the solution."
    ],
    "check": "Total spending is 78.00, the average is 15.60, and the budget remaining is 12.00.",
    "stage": "Beginner foundations"
  },
  {
    "id": "stock-table",
    "stage": "Office workflows",
    "title": "Build an inventory table",
    "skill": "Tables, filters, and sorting",
    "steps": [
      "Select A3:E8 and use Insert → Table. Confirm the table has headers. Save a copy as .xlsx to keep the table.",
      "Filter Stock to values below 10, then sort the filtered rows from smallest to largest."
    ],
    "check": "Tape, Folders, and Notebooks appear in that order.",
    "workbook": {
      "headers": [
        "SKU",
        "Item",
        "Stock",
        "Reorder at",
        "Unit cost"
      ],
      "rows": [
        [
          "A01",
          "Pens",
          14,
          10,
          1.25
        ],
        [
          "A02",
          "Folders",
          6,
          12,
          2.5
        ],
        [
          "A03",
          "Labels",
          20,
          15,
          3
        ],
        [
          "A04",
          "Tape",
          4,
          4,
          2
        ],
        [
          "A05",
          "Notebooks",
          8,
          10,
          4.5
        ]
      ],
      "labels": [],
      "formulas": [],
      "solutionLabels": [
        [
          "G3",
          "Filter"
        ],
        [
          "H3",
          "Stock below 10"
        ],
        [
          "G4",
          "Sorted SKUs"
        ],
        [
          "H4",
          "A04, A02, A05"
        ]
      ]
    }
  },
  {
    "id": "stock-value",
    "stage": "Office workflows",
    "title": "Calculate inventory value",
    "skill": "Multiplication and totals",
    "steps": [
      "In F4 multiply stock by unit cost. Fill down through F8.",
      "Sum the five line values in F10 and format the column as Currency."
    ],
    "check": "Total inventory value is 136.50.",
    "workbook": {
      "headers": [
        "SKU",
        "Item",
        "Stock",
        "Reorder at",
        "Unit cost"
      ],
      "rows": [
        [
          "A01",
          "Pens",
          14,
          10,
          1.25
        ],
        [
          "A02",
          "Folders",
          6,
          12,
          2.5
        ],
        [
          "A03",
          "Labels",
          20,
          15,
          3
        ],
        [
          "A04",
          "Tape",
          4,
          4,
          2
        ],
        [
          "A05",
          "Notebooks",
          8,
          10,
          4.5
        ]
      ],
      "labels": [
        [
          "F3",
          "Stock value"
        ],
        [
          "E10",
          "Total"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=C4*E4"
        ],
        [
          "F5",
          "=C5*E5"
        ],
        [
          "F6",
          "=C6*E6"
        ],
        [
          "F7",
          "=C7*E7"
        ],
        [
          "F8",
          "=C8*E8"
        ],
        [
          "F10",
          "=SUM(F4:F8)"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "stock-alerts",
    "stage": "Office workflows",
    "title": "Flag items for reorder",
    "skill": "IF and conditional formatting",
    "steps": [
      "In F4 use IF to return Reorder when C4 is less than or equal to D4, or OK otherwise. Fill down.",
      "Use Home → Conditional Formatting → Text that Contains to highlight Reorder cells."
    ],
    "check": "Folders, Tape, and Notebooks need reordering. Tape is exactly at its threshold.",
    "workbook": {
      "headers": [
        "SKU",
        "Item",
        "Stock",
        "Reorder at",
        "Unit cost"
      ],
      "rows": [
        [
          "A01",
          "Pens",
          14,
          10,
          1.25
        ],
        [
          "A02",
          "Folders",
          6,
          12,
          2.5
        ],
        [
          "A03",
          "Labels",
          20,
          15,
          3
        ],
        [
          "A04",
          "Tape",
          4,
          4,
          2
        ],
        [
          "A05",
          "Notebooks",
          8,
          10,
          4.5
        ]
      ],
      "labels": [
        [
          "F3",
          "Status"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=IF(C4<=D4,\"Reorder\",\"OK\")"
        ],
        [
          "F5",
          "=IF(C5<=D5,\"Reorder\",\"OK\")"
        ],
        [
          "F6",
          "=IF(C6<=D6,\"Reorder\",\"OK\")"
        ],
        [
          "F7",
          "=IF(C7<=D7,\"Reorder\",\"OK\")"
        ],
        [
          "F8",
          "=IF(C8<=D8,\"Reorder\",\"OK\")"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "stock-challenge",
    "stage": "Office workflows",
    "title": "Prepare a purchase list",
    "skill": "Independent inventory exercise",
    "steps": [
      "In F4 calculate how many units are needed to reach the reorder threshold. Use MAX to keep the result at zero when stock is sufficient. Fill down.",
      "Calculate the total units to order in F10."
    ],
    "check": "Order 6 Folders and 2 Notebooks, for 8 units total. Tape is at its threshold and needs zero units to reach it.",
    "workbook": {
      "headers": [
        "SKU",
        "Item",
        "Stock",
        "Reorder at",
        "Unit cost"
      ],
      "rows": [
        [
          "A01",
          "Pens",
          14,
          10,
          1.25
        ],
        [
          "A02",
          "Folders",
          6,
          12,
          2.5
        ],
        [
          "A03",
          "Labels",
          20,
          15,
          3
        ],
        [
          "A04",
          "Tape",
          4,
          4,
          2
        ],
        [
          "A05",
          "Notebooks",
          8,
          10,
          4.5
        ]
      ],
      "labels": [
        [
          "F3",
          "Units to order"
        ],
        [
          "E10",
          "Total units"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=MAX(0,D4-C4)"
        ],
        [
          "F5",
          "=MAX(0,D5-C5)"
        ],
        [
          "F6",
          "=MAX(0,D6-C6)"
        ],
        [
          "F7",
          "=MAX(0,D7-C7)"
        ],
        [
          "F8",
          "=MAX(0,D8-C8)"
        ],
        [
          "F10",
          "=SUM(F4:F8)"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "count-orders",
    "stage": "Formulas and reporting",
    "title": "Count orders by region",
    "skill": "COUNTIF and COUNTIFS",
    "steps": [
      "Count North orders in H4 with COUNTIF.",
      "In H5 count orders where Region is South and Product is Pens with COUNTIFS."
    ],
    "check": "North has 2 orders. South has 1 order for Pens.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O101",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O102",
          "South",
          "Folders",
          5,
          20
        ],
        [
          "O103",
          "North",
          "Folders",
          8,
          32
        ],
        [
          "O104",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O105",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "G4",
          "North orders"
        ],
        [
          "G5",
          "South Pens orders"
        ]
      ],
      "formulas": [
        [
          "H4",
          "=COUNTIF(B4:B8,\"North\")"
        ],
        [
          "H5",
          "=COUNTIFS(B4:B8,\"South\",C4:C8,\"Pens\")"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "regional-revenue",
    "stage": "Formulas and reporting",
    "title": "Summarize revenue by region",
    "skill": "SUMIF and SUMIFS",
    "steps": [
      "Use SUMIF to total North revenue in H4.",
      "Use SUMIFS to total North revenue for Folders in H5."
    ],
    "check": "North revenue is 57. North Folders revenue is 32.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O101",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O102",
          "South",
          "Folders",
          5,
          20
        ],
        [
          "O103",
          "North",
          "Folders",
          8,
          32
        ],
        [
          "O104",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O105",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "G4",
          "North revenue"
        ],
        [
          "G5",
          "North Folders revenue"
        ]
      ],
      "formulas": [
        [
          "H4",
          "=SUMIF(B4:B8,\"North\",E4:E8)"
        ],
        [
          "H5",
          "=SUMIFS(E4:E8,B4:B8,\"North\",C4:C8,\"Folders\")"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "lookup-order",
    "stage": "Formulas and reporting",
    "title": "Look up an order by ID",
    "skill": "XLOOKUP and INDEX/MATCH",
    "steps": [
      "Enter an XLOOKUP in H5 to find H4 in A4:A8 and return revenue from E4:E8. Supply Not found for missing IDs.",
      "For older Excel, use =IFERROR(INDEX(E4:E8,MATCH(H4,A4:A8,0)),\"Not found\"). Check O999, then restore O103."
    ],
    "check": "O103 returns 32. O999 returns Not found. The solution sheet uses the INDEX/MATCH version.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O101",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O102",
          "South",
          "Folders",
          5,
          20
        ],
        [
          "O103",
          "North",
          "Folders",
          8,
          32
        ],
        [
          "O104",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O105",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "G4",
          "Order ID"
        ],
        [
          "H4",
          "O103"
        ],
        [
          "G5",
          "Revenue"
        ]
      ],
      "formulas": [
        [
          "H5",
          "=IFERROR(INDEX(E4:E8,MATCH(H4,A4:A8,0)),\"Not found\")"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "sales-summary",
    "stage": "Formulas and reporting",
    "title": "Build a sales summary",
    "skill": "Independent reporting exercise",
    "steps": [
      "In H4:H6 calculate revenue for each region listed in G4:G6. Add a total in H7.",
      "In I4:I6 divide each region's revenue by the fixed total in H7. Format the results as percentages."
    ],
    "check": "North, South, and West contribute 57, 35, and 30. The total is 122.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O101",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O102",
          "South",
          "Folders",
          5,
          20
        ],
        [
          "O103",
          "North",
          "Folders",
          8,
          32
        ],
        [
          "O104",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O105",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "G4",
          "North"
        ],
        [
          "G5",
          "South"
        ],
        [
          "G6",
          "West"
        ],
        [
          "G7",
          "Total"
        ],
        [
          "H3",
          "Revenue"
        ],
        [
          "I3",
          "Revenue share"
        ]
      ],
      "formulas": [
        [
          "H4",
          "=SUMIF(B4:B8,G4,E4:E8)"
        ],
        [
          "H5",
          "=SUMIF(B4:B8,G5,E4:E8)"
        ],
        [
          "H6",
          "=SUMIF(B4:B8,G6,E4:E8)"
        ],
        [
          "H7",
          "=SUM(H4:H6)"
        ],
        [
          "I4",
          "=H4/$H$7"
        ],
        [
          "I5",
          "=H5/$H$7"
        ],
        [
          "I6",
          "=H6/$H$7"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "clean-region",
    "stage": "Advanced analysis",
    "title": "Clean inconsistent labels",
    "skill": "TRIM and PROPER",
    "steps": [
      "Use TRIM and PROPER in F4 to standardize the region name. Fill through F8.",
      "Check that the extra spaces disappear and uppercase names match the rest."
    ],
    "check": "The cleaned labels are North, South, North, West, and South.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O201",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O202",
          " south ",
          "Folders",
          5,
          20
        ],
        [
          "O203",
          "NORTH",
          "Folders",
          8,
          32
        ],
        [
          "O204",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O205",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "F3",
          "Clean region"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=PROPER(TRIM(B4))"
        ],
        [
          "F5",
          "=PROPER(TRIM(B5))"
        ],
        [
          "F6",
          "=PROPER(TRIM(B6))"
        ],
        [
          "F7",
          "=PROPER(TRIM(B7))"
        ],
        [
          "F8",
          "=PROPER(TRIM(B8))"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "pivot-revenue",
    "stage": "Advanced analysis",
    "title": "Build a revenue PivotTable",
    "skill": "PivotTable rows and values",
    "steps": [
      "Create a Clean Region column in F3:F8 using PROPER(TRIM()).",
      "Select A3:F8, then Insert → PivotTable. Put Clean Region in Rows and Revenue in Values, summarized by Sum."
    ],
    "check": "North 57, South 35, West 30, grand total 122. The solution sheet contains a formula-based cross-check for your PivotTable.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O201",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O202",
          " south ",
          "Folders",
          5,
          20
        ],
        [
          "O203",
          "NORTH",
          "Folders",
          8,
          32
        ],
        [
          "O204",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O205",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "F3",
          "Clean region"
        ],
        [
          "H3",
          "Region check"
        ],
        [
          "I3",
          "Revenue"
        ],
        [
          "H4",
          "North"
        ],
        [
          "H5",
          "South"
        ],
        [
          "H6",
          "West"
        ],
        [
          "H7",
          "Total"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=PROPER(TRIM(B4))"
        ],
        [
          "F5",
          "=PROPER(TRIM(B5))"
        ],
        [
          "F6",
          "=PROPER(TRIM(B6))"
        ],
        [
          "F7",
          "=PROPER(TRIM(B7))"
        ],
        [
          "F8",
          "=PROPER(TRIM(B8))"
        ],
        [
          "I4",
          "=SUMIF(F4:F8,H4,E4:E8)"
        ],
        [
          "I5",
          "=SUMIF(F4:F8,H5,E4:E8)"
        ],
        [
          "I6",
          "=SUMIF(F4:F8,H6,E4:E8)"
        ],
        [
          "I7",
          "=SUM(I4:I6)"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "sales-chart",
    "stage": "Advanced analysis",
    "title": "Chart regional sales",
    "skill": "Column charts and labels",
    "steps": [
      "Use the region summary in H3:I6 to insert a clustered column chart.",
      "Title it Revenue by Region and add data labels. Check that the vertical axis starts at zero."
    ],
    "check": "The tallest column should be North at 57. South is 35 and West is 30.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O201",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O202",
          " south ",
          "Folders",
          5,
          20
        ],
        [
          "O203",
          "NORTH",
          "Folders",
          8,
          32
        ],
        [
          "O204",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O205",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "H3",
          "Region"
        ],
        [
          "I3",
          "Revenue"
        ],
        [
          "H4",
          "North"
        ],
        [
          "I4",
          57
        ],
        [
          "H5",
          "South"
        ],
        [
          "I5",
          35
        ],
        [
          "H6",
          "West"
        ],
        [
          "I6",
          30
        ]
      ],
      "formulas": [],
      "solutionLabels": []
    }
  },
  {
    "id": "dashboard-challenge",
    "stage": "Advanced analysis",
    "title": "Create a sales dashboard",
    "skill": "KPIs, regional totals, and a chart",
    "steps": [
      "Calculate total revenue and total units in I4:I5. Create a cleaned region column in F.",
      "Summarize revenue by cleaned region in I8:I10. Chart the summary and label it Revenue by Region."
    ],
    "check": "Revenue is 122 and units total 41. Regional revenue is 57, 35, and 30.",
    "workbook": {
      "headers": [
        "Order",
        "Region",
        "Product",
        "Units",
        "Revenue"
      ],
      "rows": [
        [
          "O201",
          "North",
          "Pens",
          10,
          25
        ],
        [
          "O202",
          " south ",
          "Folders",
          5,
          20
        ],
        [
          "O203",
          "NORTH",
          "Folders",
          8,
          32
        ],
        [
          "O204",
          "West",
          "Pens",
          12,
          30
        ],
        [
          "O205",
          "South",
          "Pens",
          6,
          15
        ]
      ],
      "labels": [
        [
          "F3",
          "Clean region"
        ],
        [
          "H4",
          "Total revenue"
        ],
        [
          "H5",
          "Total units"
        ],
        [
          "H7",
          "Region"
        ],
        [
          "I7",
          "Revenue"
        ],
        [
          "H8",
          "North"
        ],
        [
          "H9",
          "South"
        ],
        [
          "H10",
          "West"
        ]
      ],
      "formulas": [
        [
          "F4",
          "=PROPER(TRIM(B4))"
        ],
        [
          "F5",
          "=PROPER(TRIM(B5))"
        ],
        [
          "F6",
          "=PROPER(TRIM(B6))"
        ],
        [
          "F7",
          "=PROPER(TRIM(B7))"
        ],
        [
          "F8",
          "=PROPER(TRIM(B8))"
        ],
        [
          "I4",
          "=SUM(E4:E8)"
        ],
        [
          "I5",
          "=SUM(D4:D8)"
        ],
        [
          "I8",
          "=SUMIF(F4:F8,H8,E4:E8)"
        ],
        [
          "I9",
          "=SUMIF(F4:F8,H9,E4:E8)"
        ],
        [
          "I10",
          "=SUMIF(F4:F8,H10,E4:E8)"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "reconcile-invoices",
    "stage": "Job practice",
    "title": "Reconcile invoice balances",
    "skill": "Job drill · 8 minutes",
    "steps": [
      "Set an 8-minute timer. Calculate Billed minus Paid in E4:E8 and total the balances in E10.",
      "Keep negative balances visible so you can spot overpayments."
    ],
    "check": "INV102 owes 25, INV103 owes 200, and INV105 has a 5 credit. Net balance is 220.",
    "workbook": {
      "headers": [
        "Invoice",
        "Customer",
        "Billed",
        "Paid"
      ],
      "rows": [
        [
          "INV101",
          "Oak",
          120,
          120
        ],
        [
          "INV102",
          "Pine",
          85,
          60
        ],
        [
          "INV103",
          "Maple",
          200,
          0
        ],
        [
          "INV104",
          "Oak",
          45,
          45
        ],
        [
          "INV105",
          "Pine",
          90,
          95
        ]
      ],
      "labels": [
        [
          "E3",
          "Balance"
        ],
        [
          "D10",
          "Net balance"
        ]
      ],
      "formulas": [
        [
          "E4",
          "=C4-D4"
        ],
        [
          "E5",
          "=C5-D5"
        ],
        [
          "E6",
          "=C6-D6"
        ],
        [
          "E7",
          "=C7-D7"
        ],
        [
          "E8",
          "=C8-D8"
        ],
        [
          "E10",
          "=SUM(E4:E8)"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "payment-status",
    "stage": "Job practice",
    "title": "Classify payment status",
    "skill": "Job drill · 10 minutes",
    "steps": [
      "Set a 10-minute timer. In E4:E8 classify each row as Outstanding, Paid, or Overpaid using nested IF.",
      "Count outstanding invoices in E10."
    ],
    "check": "Two invoices are outstanding, two are paid, and INV105 is overpaid.",
    "workbook": {
      "headers": [
        "Invoice",
        "Customer",
        "Billed",
        "Paid"
      ],
      "rows": [
        [
          "INV101",
          "Oak",
          120,
          120
        ],
        [
          "INV102",
          "Pine",
          85,
          60
        ],
        [
          "INV103",
          "Maple",
          200,
          0
        ],
        [
          "INV104",
          "Oak",
          45,
          45
        ],
        [
          "INV105",
          "Pine",
          90,
          95
        ]
      ],
      "labels": [
        [
          "E3",
          "Status"
        ],
        [
          "D10",
          "Outstanding count"
        ]
      ],
      "formulas": [
        [
          "E4",
          "=IF(C4>D4,\"Outstanding\",IF(C4=D4,\"Paid\",\"Overpaid\"))"
        ],
        [
          "E5",
          "=IF(C5>D5,\"Outstanding\",IF(C5=D5,\"Paid\",\"Overpaid\"))"
        ],
        [
          "E6",
          "=IF(C6>D6,\"Outstanding\",IF(C6=D6,\"Paid\",\"Overpaid\"))"
        ],
        [
          "E7",
          "=IF(C7>D7,\"Outstanding\",IF(C7=D7,\"Paid\",\"Overpaid\"))"
        ],
        [
          "E8",
          "=IF(C8>D8,\"Outstanding\",IF(C8=D8,\"Paid\",\"Overpaid\"))"
        ],
        [
          "E10",
          "=COUNTIF(E4:E8,\"Outstanding\")"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "customer-summary",
    "stage": "Job practice",
    "title": "Summarize billed and paid by customer",
    "skill": "Job drill · 12 minutes",
    "steps": [
      "Set a 12-minute timer. Use SUMIF to calculate billed and paid totals for Oak, Pine, and Maple in H4:I6.",
      "Calculate each customer's net balance in J4:J6."
    ],
    "check": "Oak balance 0, Pine 20, Maple 200.",
    "workbook": {
      "headers": [
        "Invoice",
        "Customer",
        "Billed",
        "Paid"
      ],
      "rows": [
        [
          "INV101",
          "Oak",
          120,
          120
        ],
        [
          "INV102",
          "Pine",
          85,
          60
        ],
        [
          "INV103",
          "Maple",
          200,
          0
        ],
        [
          "INV104",
          "Oak",
          45,
          45
        ],
        [
          "INV105",
          "Pine",
          90,
          95
        ]
      ],
      "labels": [
        [
          "G3",
          "Customer"
        ],
        [
          "H3",
          "Billed"
        ],
        [
          "I3",
          "Paid"
        ],
        [
          "J3",
          "Balance"
        ],
        [
          "G4",
          "Oak"
        ],
        [
          "G5",
          "Pine"
        ],
        [
          "G6",
          "Maple"
        ]
      ],
      "formulas": [
        [
          "H4",
          "=SUMIF(B4:B8,G4,C4:C8)"
        ],
        [
          "I4",
          "=SUMIF(B4:B8,G4,D4:D8)"
        ],
        [
          "J4",
          "=H4-I4"
        ],
        [
          "H5",
          "=SUMIF(B4:B8,G5,C4:C8)"
        ],
        [
          "I5",
          "=SUMIF(B4:B8,G5,D4:D8)"
        ],
        [
          "J5",
          "=H5-I5"
        ],
        [
          "H6",
          "=SUMIF(B4:B8,G6,C4:C8)"
        ],
        [
          "I6",
          "=SUMIF(B4:B8,G6,D4:D8)"
        ],
        [
          "J6",
          "=H6-I6"
        ]
      ],
      "solutionLabels": []
    }
  },
  {
    "id": "collections-report",
    "stage": "Job practice",
    "title": "Prepare a collections report",
    "skill": "Job drill · 15 minutes",
    "steps": [
      "Set a 15-minute timer. Calculate each invoice balance in E4:E8.",
      "In E10 total positive balances only. In E11 show the absolute value of credits. In E12 show the net balance and reconcile it to the two totals."
    ],
    "check": "Outstanding is 225, credits are 5, and net balance is 220.",
    "workbook": {
      "headers": [
        "Invoice",
        "Customer",
        "Billed",
        "Paid"
      ],
      "rows": [
        [
          "INV101",
          "Oak",
          120,
          120
        ],
        [
          "INV102",
          "Pine",
          85,
          60
        ],
        [
          "INV103",
          "Maple",
          200,
          0
        ],
        [
          "INV104",
          "Oak",
          45,
          45
        ],
        [
          "INV105",
          "Pine",
          90,
          95
        ]
      ],
      "labels": [
        [
          "E3",
          "Balance"
        ],
        [
          "D10",
          "Outstanding"
        ],
        [
          "D11",
          "Credits"
        ],
        [
          "D12",
          "Net balance"
        ]
      ],
      "formulas": [
        [
          "E4",
          "=C4-D4"
        ],
        [
          "E5",
          "=C5-D5"
        ],
        [
          "E6",
          "=C6-D6"
        ],
        [
          "E7",
          "=C7-D7"
        ],
        [
          "E8",
          "=C8-D8"
        ],
        [
          "E10",
          "=SUMIF(E4:E8,\">0\")"
        ],
        [
          "E11",
          "=-SUMIF(E4:E8,\"<0\")"
        ],
        [
          "E12",
          "=SUM(E4:E8)"
        ]
      ],
      "solutionLabels": []
    }
  }
];
