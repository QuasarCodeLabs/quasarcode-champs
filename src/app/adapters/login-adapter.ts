import {User} from '@app/models';

export const loginAdapter = (usuario: User) => usuario.username.toUpperCase();

