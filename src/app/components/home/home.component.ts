import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {HousingLocationComponent} from '@app/components/housing-location/housing-location.component';
import {HousinLocation} from '@app/components/housin-location';
import {User} from '@app/models';
import {HousingService} from '@app/components/housing.service';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [HousingLocationComponent, ReactiveFormsModule,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class HomeComponent {
  housingLocationList: HousinLocation[] = [];
  filterHousingLocationList: HousinLocation[] = [];
  housingService: HousingService = inject(HousingService);

  constructor() {
    this.housingLocationList = this.housingService.getAllHousingLocations();
    this.filterHousingLocationList = this.housingLocationList
  }

filterResult(text: string){
    if (!text) {
      this.filterHousingLocationList = this.housingLocationList;
      return;
    }
    this.filterHousingLocationList = this.housingLocationList.filter((housingLocation) =>
        housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    )
}







}
