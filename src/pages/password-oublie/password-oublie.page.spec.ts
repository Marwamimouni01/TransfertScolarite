import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PasswordOubliePage } from './password-oublie.page';

describe('PasswordOubliePage', () => {
  let component: PasswordOubliePage;
  let fixture: ComponentFixture<PasswordOubliePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PasswordOubliePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
