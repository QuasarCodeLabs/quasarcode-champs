import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {HousinLocation} from '@app/components/housin-location';
import {User} from '@app/models';
import {hostname} from 'node:os';
import {RouterLink, RouterModule} from '@angular/router';
@Component({
  selector: 'app-housing-location',
  imports: [
    RouterModule
  ],
  templateUrl: './housing-location.component.html',
  styleUrl: './housing-location.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HousingLocationComponent {

  @Input() housingLocation!: HousinLocation;
  @Input() user!: User;
}
