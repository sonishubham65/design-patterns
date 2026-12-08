abstract class Coffee {
  abstract ingredients: Array<{
    ingredient: string;
    cost: number;
  }>;

  abstract cost(): number;
}

class BlackCoffee extends Coffee {
  ingredients = [
    { ingredient: "Coffee", cost: 100 }
  ];

  cost(): number {
    return this.ingredients.reduce(
      (total, item) => total + item.cost,
      0
    );
  }
}

class MilkCoffee extends Coffee {
  private coffee: Coffee;

  ingredients: Array<{ ingredient: string; cost: number }>;

  constructor(coffee: Coffee) {
    super();

    this.coffee = coffee;

    this.ingredients = [
      ...coffee.ingredients,
      { ingredient: "Milk", cost: 20 }
    ];
  }

  cost(): number {
    return this.coffee.cost() + 20;
  }
}

class SugarCoffee extends Coffee {
  private coffee: Coffee;

  ingredients: Array<{ ingredient: string; cost: number }>;

  constructor(coffee: Coffee) {
    super();

    this.coffee = coffee;

    this.ingredients = [
      ...coffee.ingredients,
      { ingredient: "Sugar", cost: 10 }
    ];
  }

  cost(): number {
    return this.coffee.cost() + 10;
  }
}

// Usage
const blackCoffee = new BlackCoffee();
const milkCoffee = new MilkCoffee(blackCoffee);
const milkSugarCoffee = new SugarCoffee(milkCoffee);

console.log(blackCoffee.cost());      // 100
console.log(milkCoffee.cost());       // 120
console.log(milkSugarCoffee.cost());  // 130