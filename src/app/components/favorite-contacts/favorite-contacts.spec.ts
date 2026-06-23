import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteContacts } from './favorite-contacts';

describe('FavoriteContacts', () => {
  let component: FavoriteContacts;
  let fixture: ComponentFixture<FavoriteContacts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoriteContacts],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoriteContacts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
