import { User } from "./types";

class IdGenerator {
  private currentId: number;

  constructor() {
    this.currentId = 0;
  }

  generate(): string {
    return (this.currentId++).toString();
  }
}

const idGenerator = new IdGenerator();
const users: Map<string, User> = new Map();
const idTokens: Map<string, string> = new Map();

export { users, idTokens, idGenerator };
