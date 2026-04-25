const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';  // локальный MongoDB, без аутентификации
const client = new MongoClient(uri);

async function run() {
  try {
    // Подключаемся
    await client.connect();
    console.log('Успешно подключились');

    const db = client.db('block01db');  // база создастся автоматически

    // Коллекция 1: users
    const usersCollection = db.collection('users');
    const usersResult = await usersCollection.insertMany([
      { name: 'Alice', email: 'alice@example.com', age: 28 },
      { name: 'Bob', email: 'bob@example.com', age: 32 },
      { name: 'Charlie', email: 'charlie@example.com', age: 25 }
    ]);
    console.log(`Вставлено ${usersResult.insertedCount} пользователей`);

    // Коллекция 2: products
    const productsCollection = db.collection('products');
    const productsResult = await productsCollection.insertMany([
      { name: 'Smartphone', price: 799, category: 'Electronics' },
      { name: 'Laptop', price: 1299, category: 'Electronics' },
      { name: 'Coffee Maker', price: 89, category: 'Home' }
    ]);
    console.log(`Вставлено ${productsResult.insertedCount} продуктов`);

    // Коллекция 3: orders (опционально, для третьей)
    const ordersCollection = db.collection('orders');
    const ordersResult = await ordersCollection.insertMany([
      { user: 'Alice', product: 'Smartphone', quantity: 1, total: 799 },
      { user: 'Bob', product: 'Laptop', quantity: 1, total: 1299 }
    ]);
    console.log(`Вставлено ${ordersResult.insertedCount} заказов`);

    // Проверка данных (верификация)
    console.log('\nСодержимое:');

    console.log('\nUsers:');
    const users = await usersCollection.find({}).toArray();
    console.dir(users, { depth: null, colors: true });

    console.log('\nProducts:');
    const products = await productsCollection.find({}).toArray();
    console.dir(products, { depth: null, colors: true });

    console.log('\nOrders:');
    const orders = await ordersCollection.find({}).toArray();
    console.dir(orders, { depth: null, colors: true });

  } catch (error) {
    console.error('Ошибка:', error);
  } finally {
    await client.close();
    console.log('Соединение закрыто');
  }
}

run();