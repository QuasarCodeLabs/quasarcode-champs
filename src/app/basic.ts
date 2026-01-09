function suma (a:number,b: number):number{
  return a+b;
}
const a = suma(1,5)
let i: string = 1;
const interfaceUser: IUser = {
  getName(): string {
    return '';
  }, setName(name: string): void {
  },
  name: "Pablo"

}

let user: User = {
  name: 'test',

  getName(): string {
    return 'Pepe';
  },
  setName(name: string) {
  }
}

const userClass:User = new User("Ruben");

userClass.getName();
userClass.setName("Alejandro");

const pi = 3.14;  // 'pi' no puede ser reasignada

pi = 3.1415;  // Error: no se puede reasignar 'pi'

const user1:Alumno ={
  legajo: 'hola',

}



const userAlias: UserType = {
  legajo: '1234',
  name: 'Pepe',
  getName:() => "Pablo",
  setName:(name: string)=> {}

}





