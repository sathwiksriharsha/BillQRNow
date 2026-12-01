type ToolGuide = {
  headline: string;
  description: string;
  steps: string[];
  example: string;
  check: string;
  next: [slug: string, label: string];
};

export const toolGuides: Partial<Record<string, ToolGuide>> = {
  'upi-qr-code-generator': {
    headline: 'Dynamic UPI QR Code Generator',
    description: 'Create a UPI QR code with a fixed rupee amount. Download a printable standee PNG or copy the payment link to share with a customer. No login.',
    steps: [
      'Enter your payee name and full UPI ID. A handle button only changes the suffix, so check it against the ID in your UPI app.',
      'Enter the amount and optionally add an invoice reference. Leave the open amount option unchecked for a fixed amount request.',
      'Download the standee PNG for print or copy the payment link to share in a message.'
    ],
    example: 'For a ₹2,499 order, enter 2499 and add the reference INV-402. The QR encodes ₹2,499.00. For a reusable counter sign where customers enter their own amounts, choose the open amount option.',
    check: 'After replacing the sample values, scan your exported PNG with a UPI app and verify the recipient and amount before sharing. A QR code requests payment. Confirm receipt in your UPI app or bank account.',
    next: ['shop-upi-standee-qr-maker', 'Make a UPI counter standee']
  },
  'gst-invoice-generator': {
    headline: 'GST Invoice Generator with UPI QR',
    description: 'Create an Indian GST invoice PDF with HSN or SAC, CGST and SGST or IGST, rupees in words, and an optional UPI QR for the invoice total.',
    steps: [
      'Enter the supplier and customer details, invoice number and date. The tool compares the first two digits of the GSTINs to suggest the tax split.',
      'Add one line per item in the order shown in the form: description, HSN or SAC, quantity, unit price and GST rate.',
      'Add a UPI ID if you want a payment QR for the resulting total, then download the invoice PDF.'
    ],
    example: 'At an illustrative rate of 18%, two units at ₹1,000 each give a taxable value of ₹2,000 and a total of ₹2,360. The ₹360 tax appears as ₹180 CGST plus ₹180 SGST in the intrastate example, or ₹360 IGST in the interstate example.',
    check: 'Verify the applicable place of supply and tax rate before issuing the invoice. GSTIN prefixes are a shortcut in the tool and do not determine the treatment of every transaction.',
    next: ['gst-state-code-hsn-lookup', 'Look up GST state codes and common HSN or SAC codes']
  },
  'hra-rent-receipt-generator': {
    headline: 'HRA Rent Receipt Generator for 12 Months',
    description: 'Generate monthly HRA rent receipts in one PDF. Enter your rental period, tenant and landlord details, and download A4 pages with three receipts per page.',
    steps: [
      'Enter the tenant, landlord, property address and monthly rent.',
      'Set the first and last rental months, select the payment method, and add landlord PAN if needed for your submission.',
      'Download the PDF and have the landlord sign the applicable receipts.'
    ],
    example: 'Choose April through the following March for a full 12-month period. At ₹18,500 a month, the receipts cover ₹2,22,000 in total and fit on four A4 pages.',
    check: 'Use the months and amounts you actually paid. If your rent changed during the year, generate a separate batch for each period with the same monthly amount.',
    next: ['salary-slip-generator', 'Create a monthly salary slip']
  },
  'salary-slip-generator': {
    headline: 'Monthly Salary Slip PDF Generator',
    description: 'Create an Indian salary slip PDF with employee and employer details, pay period, basic salary, HRA, allowances, deductions and net pay.',
    steps: [
      'Enter the company, employee and pay period you want the slip to cover.',
      'Enter basic salary, HRA, other allowances and the total deductions for that period.',
      'Check the net pay against your payroll records, then download the salary slip PDF.'
    ],
    example: 'A basic salary of ₹30,000 plus ₹12,000 in HRA and ₹8,000 in allowances gives gross pay of ₹50,000. Enter ₹3,000 in deductions to show net pay of ₹47,000.',
    check: 'Work out deductions in your payroll records first. The tool subtracts the deductions you enter and does not calculate payroll contributions or withholding.',
    next: ['hra-rent-receipt-generator', 'Generate HRA rent receipts']
  },
  'us/commercial-invoice-generator': {
    headline: 'Commercial Invoice Generator for Customs',
    description: 'Create a commercial invoice PDF with HS tariff codes, country of origin, declared item values and Incoterms. Export a matching packing list from the same entries.',
    steps: [
      'Add the exporter, consignee, carrier and agreed Incoterm.',
      'Enter each item’s description, HS tariff code, country of origin, quantity, unit price and weights.',
      'Download the commercial invoice. Use the packing list or combined export if the shipment needs both documents.'
    ],
    example: 'For 20 units at $15 each, the line value is $300. Keep the same item description and quantity on the packing list so the warehouse and broker can match both documents.',
    check: 'Confirm the tariff classification, origin and declared value with your shipment records or broker. The tool prints the codes and values you enter.',
    next: ['us/packing-list-generator', 'Create a matching export packing list']
  },
  'us/packing-list-generator': {
    headline: 'Export Packing List PDF Generator',
    description: 'Create a packing list PDF with shipment contents, quantities, dimensions, and net and gross weights. Export a separate sheet that omits unit prices.',
    steps: [
      'Enter the sender, recipient, carrier and package dimensions.',
      'Add shipment items with their quantities and net and gross weights. Select the weight unit that matches your entries.',
      'Choose Packing list PDF for a copy without prices, or Combined 2-page PDF to export it with the invoice.'
    ],
    example: 'If the goods weigh 8 kg before packaging and the sealed carton weighs 9 kg, enter 8 kg as net weight and 9 kg as gross weight.',
    check: 'Check quantities against what is physically packed and confirm packaging is included in gross weight. Match item descriptions to those on the commercial invoice.',
    next: ['us/commercial-invoice-generator', 'Create the commercial invoice for customs']
  }
};
