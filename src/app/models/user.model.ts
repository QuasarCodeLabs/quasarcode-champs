export interface User {
  username: string,
  email: string,
  password: string,
  apps: App[];
}

export interface App {
  id: number;
}


