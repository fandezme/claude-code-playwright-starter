# Tiny Invoice: business rules
1. Line total = price x quantity. Subtotal = sum of line totals.
2. Discount codes: SAVE10 = 10%, WELCOME20 = 20%. Codes are not case-sensitive ("save10" works).
3. The discount is applied to the subtotal, BEFORE VAT.
4. VAT is 12% of (subtotal - discount).
5. Total = subtotal - discount + VAT, shown with 2 decimals.
6. An unknown code shows "Invalid code" and changes nothing.
