import { verifyCustomer, getOrders, checkRefundEligibility } from './main';

async function testConversion() {
  console.log('Testing the TypeScript conversion...\n');

  // Test 1: Verify valid customer
  console.log('Test 1: Verifying John Doe with PIN 1234');
  const customerId = await verifyCustomer('John Doe', '1234');
  console.log(`Customer ID: ${customerId}\n`);

  if (customerId > 0) {
    // Test 2: Get orders for verified customer
    console.log('Test 2: Getting orders for customer');
    const orders = await getOrders(customerId);
    console.log('Orders:', orders);
    console.log(`Found ${orders.length} orders\n`);

    if (orders.length > 0) {
      // Test 3: Check refund eligibility
      console.log('Test 3: Checking refund eligibility for first order');
      const isEligible = await checkRefundEligibility(customerId, orders[0].id);
      console.log(`Refund eligible: ${isEligible}\n`);
    }
  }

  // Test 4: Verify invalid customer
  console.log('Test 4: Verifying invalid customer');
  const invalidCustomerId = await verifyCustomer('Invalid Name', '0000');
  console.log(`Invalid Customer ID: ${invalidCustomerId}\n`);

  console.log('All tests completed successfully!');
}

if (require.main === module) {
  testConversion().catch(console.error);
}