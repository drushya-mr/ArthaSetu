# ArthaSetu testing checklist

## Startup
- [ ] Extract the ZIP and open `index.html`.
- [ ] Confirm the five navigation tabs switch without errors.
- [ ] Confirm layout adapts to desktop and mobile widths.

## Transactions
- [ ] Enter `500 sales`; confirm today's sales and profit update.
- [ ] Enter `200 expenses`; confirm expenses and net profit update.
- [ ] Enter a credit command without a customer; confirm the customer-name prompt appears.
- [ ] Record a repayment from a customer with a balance.
- [ ] Delete a ledger record and use Undo after adding a record.

## Inventory
- [ ] Add a custom item and quantity.
- [ ] Increase and decrease stock.
- [ ] Confirm stock cannot be reduced below zero.
- [ ] Confirm low-stock state follows the threshold setting.

## Reports and persistence
- [ ] Switch Today / This Week / This Month.
- [ ] Print or save the report as PDF.
- [ ] Refresh the page and confirm transactions and inventory remain.

## Voice
- [ ] In a supported browser, grant microphone permission and test recognition.
- [ ] If voice is unavailable, verify typed commands still work.
