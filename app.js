const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const prompt = require("prompt-sync")();
const Customer = require("./models/Customer.js");

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
  await runQueries();
};

const runQueries = async () => {
  console.log("Welcome to the CRM\n");
  let quit = false;

  while (!quit) {
    console.log("What would you like to do?\n");
    console.log("  1. Create a customer");
    console.log("  2. View all customers");
    console.log("  3. Update a customer");
    console.log("  4. Delete a customer");
    console.log("  5. Quit");

    const choice = prompt("Number of action to run: ");

    if (choice === "1") {
      await createCustomer();
    } else if (choice === "2") {
      await viewCustomers();
    } else if (choice === "3") {
      await updateCustomer();
    } else if (choice === "4") {
      await deleteCustomer();
    } else if (choice === "5") {
      quit = true;
    }
  }

  await mongoose.connection.close();
  console.log("Exiting...");
  process.exit();
};


const createCustomer = async () => {
  const name = prompt("What is the customer's name? ");
  const age = prompt("What is the customer's age? ");
  await Customer.create({ name, age });
  console.log("Customer created successfully!\n");
};

const viewCustomers = async () => {
  const customers = await Customer.find({});
  console.log("Below is a list of customers:");
  customers.forEach((c) => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`);
  });
  console.log("\n");
};

const updateCustomer = async () => {
  await viewCustomers();
  const id = prompt(
    "Copy and paste the id of the customer you would like to update: ",
  );
  const newName = prompt("What is the customer's new name? ");
  const newAge = prompt("What is the customer's new age? ");
  await Customer.findByIdAndUpdate(id, { name: newName, age: newAge });
  console.log("Customer updated!\n");
};

const deleteCustomer = async () => {
  await viewCustomers();
  const id = prompt(
    "Copy and paste the id of the customer you would like to delete: ",
  );
  await Customer.findByIdAndDelete(id);
  console.log("Customer deleted!\n");
};

connect();
