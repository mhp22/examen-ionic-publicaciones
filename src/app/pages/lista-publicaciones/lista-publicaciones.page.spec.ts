import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaPublicacionesPage } from './lista-publicaciones.page';

describe('ListaPublicacionesPage', () => {
  let component: ListaPublicacionesPage;
  let fixture: ComponentFixture<ListaPublicacionesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaPublicacionesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
