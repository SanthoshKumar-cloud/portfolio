import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio hero', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('legacy.');
    expect(compiled.querySelector('#about')?.textContent).toContain('Santhosh Kumar');
  });

  it('should list the resume-backed projects', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#work')?.textContent).toContain('GRID');
    expect(compiled.querySelector('#work')?.textContent).toContain('UNIX');
  });

  it('should answer a developer console command', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const input = compiled.querySelector<HTMLInputElement>('#console-input');

    if (!input) {
      throw new Error('The portfolio console input was not rendered.');
    }

    input.value = 'skills';
    input.closest('form')?.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(compiled.querySelector('.terminal-body')?.textContent).toContain('Backend & APIs');
    expect(compiled.querySelector('.terminal-body')?.textContent).toContain('Spring Boot');
  });
});
