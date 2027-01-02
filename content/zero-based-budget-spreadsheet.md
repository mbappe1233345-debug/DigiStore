# Zero-Based Budget Spreadsheet: How to Give Every Rand a Job (With a January Example)

A zero-based budget spreadsheet plans your month so that your income minus everything you have assigned equals zero. Every rand, dollar or pound gets a job before the month starts: a bill, groceries, a debt payment, savings, or a sinking fund for a bill that comes later. When the "left to assign" figure reaches zero, nothing is left sitting in the account waiting to be spent without a plan.

This guide shows how to set up the spreadsheet, the order to assign money in, the formulas you need, and a full worked example for January using sample figures.

## What "zero-based" means in practice

The name confuses some people. It does not mean spending everything or ending the month with nothing. It means every unit of income is **assigned** somewhere, and savings count as an assignment. If you put 1,500 into an emergency fund, that money is still yours, but it has a job, so it is no longer "left over".

The method works because unassigned money tends to disappear. A balance of 2,000 that has no job looks like spare cash. The same 2,000 labelled as "car service in April" and "groceries for week 4" is much harder to spend by accident.

## The columns your spreadsheet needs

One sheet for the month is enough to start. Use these columns:

| Column | What goes in it |
|---|---|
| Group | Income, Fixed bills, Variable essentials, Wants, Savings and sinking funds, Debt |
| Category | The specific line, such as Rent, Groceries, Emergency fund |
| Planned | What you assign to that line for the month |
| Actual | What you really received or spent |
| Difference | Planned minus Actual |

Above the table, add three summary cells:

- **Total income** = SUM of the Planned amounts in the Income group
- **Total assigned** = SUM of the Planned amounts in every other group
- **Left to assign** = Total income minus Total assigned

The goal is for Left to assign to equal 0.00 before the month begins.

## Step 1: Enter only income you expect to receive

List your take-home pay after tax and deductions, plus any side income you are confident will arrive. Leave out money that is only possible, such as a bonus that has not been confirmed or an invoice a client has not promised to pay. If extra money does arrive, you can assign it later. Building a budget on money that may not come leaves bills uncovered.

## Step 2: List your fixed bills first

Fixed bills are the amounts that stay roughly the same each month: rent or bond, electricity and water, internet and mobile, insurance, medical aid, school fees, and essential subscriptions. Put the due date next to each one. If you already keep a debit order tracker, copy the amounts from it so the two lists agree.

## Step 3: Add minimum debt payments

Enter the minimum payment for every credit card, store account, loan and instalment plan, including buy now, pay later payments. These are commitments, so they belong with the bills rather than with optional spending.

## Step 4: Estimate variable essentials

Groceries, transport, fuel, medication and personal care change from month to month. Use your last two or three months of bank statements to find a realistic average rather than a hopeful number. If January includes school costs or higher prices, adjust the estimate for that. To plan meals and a shopping list around that grocery amount, see our [grocery budget meal planner](https://digistore-blush.vercel.app/grocery-budget-meal-planner/).

## Step 5: Assign savings and sinking funds

Give savings a line of its own. Include an emergency fund and any sinking funds for costs that do not arrive monthly, such as car servicing, annual insurance, school uniforms or December spending. Treat these amounts as bills you pay to yourself.

## Step 6: Assign what is left to wants

Eating out, entertainment, clothing and treats come after the steps above. Whatever remains after bills, minimum debt payments, essentials and savings is what you can assign to wants. If nothing remains, the wants lines are zero this month, and that is useful information.

## Step 7: Adjust until Left to assign is zero

Check the Left to assign cell.

- **Positive number:** some income has no job yet. Assign it to savings, extra debt payments, or a sinking fund that is behind.
- **Negative number:** you have assigned more than you earn. Reduce wants first, then look for fixed bills that can be lowered, such as a subscription you no longer use. Do not fix a negative number by cutting essentials below what you really need, because that plan will fail in week three.
- **Zero:** every unit of income has a job.

## Worked example: January on a take-home income of 24,000

These figures are invented to show the method. Use your own numbers and any currency.

| Group | Category | Planned |
|---|---|---|
| Income | Salary (take-home) | 22,500 |
| Income | Weekend tutoring | 1,500 |
| **Total income** | | **24,000** |
| Fixed bills | Rent | 7,200 |
| Fixed bills | Electricity and water | 1,350 |
| Fixed bills | Internet and mobile | 800 |
| Fixed bills | Car insurance and medical aid | 2,300 |
| Fixed bills | School fees | 1,100 |
| Fixed bills | Subscriptions | 250 |
| Debt | Minimum payments (store account and credit card) | 1,400 |
| Variable essentials | Groceries and household | 3,600 |
| Variable essentials | Transport and fuel | 1,700 |
| Variable essentials | Health, pharmacy and personal care | 700 |
| Variable essentials | Back-to-school costs | 900 |
| Savings and sinking funds | Emergency fund | 800 |
| Savings and sinking funds | December 2027 buffer | 500 |
| Savings and sinking funds | Car service fund | 300 |
| Wants | Eating out and takeaways | 500 |
| Wants | Entertainment and social | 400 |
| Wants | Clothing and misc | 200 |
| **Total assigned** | | **24,000** |
| **Left to assign** | 24,000 minus 24,000 | **0** |

Check the group totals: fixed bills 13,000, minimum debt 1,400, variable essentials 6,900, savings and sinking funds 1,600, wants 1,100. Added together that is 24,000.

Now suppose the tutoring income does not come in, so income is only 22,500. Left to assign becomes minus 1,500. A sensible fix is to remove the wants (1,100), which leaves a gap of 400, and then reduce the emergency fund line from 800 to 400. The budget balances again without touching rent, food or debt minimums.

## Useful formulas

If your income rows are C2 to C3 and your assignment rows are C5 to C22:

- Total income: `=SUM(C2:C3)`
- Total assigned: `=SUM(C5:C22)`
- Left to assign: `=SUM(C2:C3)-SUM(C5:C22)`
- Difference for each line: `=C5-D5`
- Share of income: `=C5/$C$2` if you want to see percentages. Format the cell as a percentage.

To total one group only, use SUMIF on the Group column. If groups are in column A: `=SUMIF(A:A,"Fixed bills",C:C)`.

## Tracking during the month

A plan only helps if you compare it with what happens. Keep a simple transaction list with Date, Amount, Category and Note. Once a week, add up spending by category and fill in the Actual column.

When a category goes over:

1. Look at how much is left in other categories for the rest of the month.
2. Move money from a category that can spare it, usually a wants line.
3. Change the Planned amounts so Left to assign stays at zero.

Moving money between categories is normal. It is how the budget stays realistic instead of being abandoned after the first surprise.

## Common mistakes

- **Planning with gross pay.** Use take-home pay, the amount that actually reaches your account.
- **Forgetting irregular costs.** Annual or quarterly bills need a sinking fund line, or they will break a future month.
- **Setting grocery amounts too low.** Use past statements, not the amount you wish you spent.
- **Leaving savings until the end of the month.** Assign savings at the start, like a bill.
- **Giving up after one bad week.** Adjust the plan and carry on.

## Tools from Payday Ready

- The [2027 Zero-Based Budget & Debt Payoff Spreadsheet](https://paydayready.gumroad.com/l/2027-budget-debt-spreadsheet) has a Monthly Budget tab set up for zero-based budgeting, with a Left to Assign figure, Actual amounts pulled from a transaction log, and separate tabs for debt payoff and sinking funds. It works in Excel and Google Sheets and in any currency, and includes printable budget worksheets.
- If January is already tight, the [Free 48-Hour January Bill Triage & Weekly Envelope Sheet](https://paydayready.gumroad.com/l/free-january-bill-triage?price=0&wanted=true) compares your cash with the bills due before your next payday and works out a weekly spending cap.

*Payday Ready products are educational personal budgeting tools for organisation, not regulated financial, tax or credit advice.*
