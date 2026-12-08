abstract class Identity {
  abstract name: string;

  abstract getTotalEmployees(): number;
}

class Employee extends Identity {
  name: string;

  constructor(name: string) {
    super();
    this.name = name;
  }

  getTotalEmployees(): number {
    return 1; // Self count
  }
}

class Manager extends Identity {
  reportees: Identity[] = [];

  name: string;

  constructor(name: string) {
    super();
    this.name = name;
  }

  addReportee(reportee: Identity): void {
    this.reportees.push(reportee);
  }

  getTotalEmployees(): number {
    const result =
      1 + // Self count
      this.reportees.reduce( // Additional reportees
        (total, reportee) => total + reportee.getTotalEmployees(),
        0,
      );
    return result;
  }
}

// Build hierarchy
const employee1 = new Employee("John");
const employee2 = new Employee("Alice");

const manager = new Manager("Bob");
manager.addReportee(employee1);
manager.addReportee(employee2);

const seniorManager = new Manager("Eve");
seniorManager.addReportee(manager);
seniorManager.addReportee(new Employee("Frank"));

console.log(seniorManager.getTotalEmployees());
