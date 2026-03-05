const { test, expect } = require('@playwright/test')

const petId = Date.now()   

test('Add new pet', async ({ request }) => {

const response = await request.post('https://petstore.swagger.io/v2/pet', {
  data: {
    id: petId,
    name: "Doggy",
    status: "available"
  }
})

expect(response.status()).toBe(200)

})

test('Find pet by id', async ({ request }) => {

const response = await request.get(
`https://petstore.swagger.io/v2/pet/${petId}`
)

expect(response.status()).toBe(200)

})

test('Update pet', async ({ request }) => {

const pet = {
  id: petId,
  name: "UpdatedDog",
  status: "sold"
}

const response = await request.put(
'https://petstore.swagger.io/v2/pet',
{
  data: pet
})

expect(response.status()).toBe(200)

})

test('Delete pet', async ({ request }) => {

const petId1 = petId;

const response = await request.delete(
`https://petstore.swagger.io/v2/pet/${petId1}`
)

expect(response.status()).toBe(200)

})


// STORE ENDPOINTS

const orderId = Date.now()

test('Place an order for a pet', async ({ request }) => {

const response = await request.post(
'https://petstore.swagger.io/v2/store/order',
{
  data: {
    id: orderId,
    petId: petId,
    quantity: 1,
    shipDate: new Date().toISOString(),
    status: "placed",
    complete: true
  }
})

expect(response.status()).toBe(200)

})

test('Find purchase order by ID', async ({ request }) => {

const response = await request.get(
`https://petstore.swagger.io/v2/store/order/${orderId}`
)

expect(response.status()).toBe(200)

})

test('Delete purchase order', async ({ request }) => {

const response = await request.delete(
`https://petstore.swagger.io/v2/store/order/${orderId}`
)

expect(response.status()).toBe(200)

})