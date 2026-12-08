
interface Checkbox {
  select(): string;
  unselect(): string;
}

interface Button {
  click(): string;
  doubleClick(): string;
}

// ==================== Windows Products ====================

class WindowsButton implements Button {
  click(): string {
    return "Windows button clicked";
  }

  doubleClick(): string {
    return "Windows button double-clicked";
  }
}

class WindowsCheckbox implements Checkbox {
  select(): string {
    return "Windows checkbox selected";
  }

  unselect(): string {
    return "Windows checkbox unselected";
  }
}

// ==================== Mac Products ====================

class MacButton implements Button {
  click(): string {
    return "Mac button clicked";
  }

  doubleClick(): string {
    return "Mac button double-clicked";
  }
}

class MacCheckbox implements Checkbox {
  select(): string {
    return "Mac checkbox selected";
  }

  unselect(): string {
    return "Mac checkbox unselected";
  }
}

// ==================== Linux Products ====================

class LinuxButton implements Button {
  click(): string {
    return "Linux button clicked";
  }

  doubleClick(): string {
    return "Linux button double-clicked";
  }
}

class LinuxCheckbox implements Checkbox {
  select(): string {
    return "Linux checkbox selected";
  }

  unselect(): string {
    return "Linux checkbox unselected";
  }
}

// ==================== Abstract Factory ====================

interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

// ==================== Concrete Factories ====================

class WindowsFactory implements GUIFactory {
  createButton(): Button {
    return new WindowsButton();
  }

  createCheckbox(): Checkbox {
    return new WindowsCheckbox();
  }
}

class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }

  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}

class LinuxFactory implements GUIFactory {
  createButton(): Button {
    return new LinuxButton();
  }

  createCheckbox(): Checkbox {
    return new LinuxCheckbox();
  }
}

// ==================== Client ====================

class Application {
  constructor(private factory: GUIFactory) {}

  renderUI(): void {
    const button = this.factory.createButton();
    const checkbox = this.factory.createCheckbox();

    console.log(button.click());
    console.log(button.doubleClick());

    console.log(checkbox.select());
    console.log(checkbox.unselect());
  }
}

// ==================== Usage ====================

const factory: GUIFactory = new WindowsFactory();
// const factory: GUIFactory = new MacFactory();
// const factory: GUIFactory = new LinuxFactory();

const app = new Application(factory);

app.renderUI();
