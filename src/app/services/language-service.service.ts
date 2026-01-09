import {Injectable, makeStateKey, TransferState} from '@angular/core';

const LANG_KEY = makeStateKey<string>('lang');


@Injectable({
  providedIn: 'root'
})


export class LanguageServiceService {

  constructor(private transferState: TransferState) {}

  setLanguage(lang: string): void {
    this.transferState.set(LANG_KEY, lang);
  }

  getLanguage(): string {
    return this.transferState.get(LANG_KEY, 'en');  // 'en' como valor por defecto
  }
}
