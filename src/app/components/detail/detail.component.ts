import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import {HousinLocation} from '@app/components/housin-location';
import {HousingService} from '@app/components/housing.service';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-detail',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailComponent {
  route: ActivatedRoute = inject(ActivatedRoute)
  housingServices = inject(HousingService);
  housingLocation: HousinLocation | undefined;

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params['id']);
    this.housingLocation = this.housingServices.getHouseLocationById(housingLocationId);
  }

  formAngular = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),
  });

  onSubmit() {
  this.housingServices.submitApplication(
      this.formAngular.value.firstName ?? '', //operador de qualicencia nula
      this.formAngular.value.lastName ?? '',
      this.formAngular.value.email ?? ''
  )
  }



}
