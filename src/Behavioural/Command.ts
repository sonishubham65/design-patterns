// Command interface
interface Command {
  execute(): void;
}

// Receiver
class Television {
  turnOn(): void {
    console.log("TV is ON");
  }

  turnOff(): void {
    console.log("TV is OFF");
  }

  increaseVolume(): void {
    console.log("Volume increased");
  }
}

// Concrete commands
class TurnOnCommand implements Command {
  constructor(private tv: Television) {}

  execute(): void {
    this.tv.turnOn();
  }
}

class TurnOffCommand implements Command {
  constructor(private tv: Television) {}

  execute(): void {
    this.tv.turnOff();
  }
}

class IncreaseVolumeCommand implements Command {
  constructor(private tv: Television) {}

  execute(): void {
    this.tv.increaseVolume();
  }
}

// Invoker
class RemoteControl {
  pressButton(command: Command): void {
    command.execute();
  }
}

// Usage
const tv = new Television();
const remote = new RemoteControl();

remote.pressButton(new TurnOnCommand(tv));
remote.pressButton(new IncreaseVolumeCommand(tv));
remote.pressButton(new TurnOffCommand(tv));