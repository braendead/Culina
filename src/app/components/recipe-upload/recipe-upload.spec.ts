import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeUpload } from './recipe-upload';

describe('RecipeUpload', () => {
  let component: RecipeUpload;
  let fixture: ComponentFixture<RecipeUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeUpload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
