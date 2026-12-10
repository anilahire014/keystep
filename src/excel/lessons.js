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
    "check": "Rows 5 and 6 should show Lunch and Notebook with amounts of 8.75 and 4.20."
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
    "check": "The original total is 25.45 and the average displays as 8.48."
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
    "check": "At 10%, the fees are 2.00, 1.00, and 0.50. At 20%, the fees double."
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
    "check": "Total spending is 78.00, the average is 15.60, and the budget remaining is 12.00."
  }
];
