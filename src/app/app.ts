import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
  signal,
} from '@angular/core';
import { CAREER_MILESTONES, PROJECTS, SKILL_GROUPS } from './portfolio-data';

type ConsoleLine = {
  kind: 'input' | 'output';
  text: string;
};

type Particle = {
  x: number;
  y: number;
  dx: number;
  dy: number;
};

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('particleCanvas') private particleCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('consoleInput') private consoleInput?: ElementRef<HTMLInputElement>;
  @ViewChild('customCursor') private customCursor?: ElementRef<HTMLDivElement>;
  @ViewChildren('reveal') private revealElements?: QueryList<ElementRef<HTMLElement>>;

  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly projects = PROJECTS;
  protected readonly careerMilestones = CAREER_MILESTONES;
  protected readonly radarPoints = this.skillGroups.map((group, index) => {
    const maxSkillCount = Math.max(...this.skillGroups.map((item) => item.skills.length));
    const angle = (Math.PI * 2 * index) / this.skillGroups.length - Math.PI / 2;
    const radius = (84 * group.skills.length) / maxSkillCount;

    return {
      title: group.title,
      x: Math.round(110 + radius * Math.cos(angle)),
      y: Math.round(110 + radius * Math.sin(angle)),
    };
  });
  protected readonly radarPolygonPoints = this.radarPoints
    .map((point) => `${point.x},${point.y}`)
    .join(' ');
  protected readonly theme = signal<'dark' | 'light'>('dark');
  protected readonly showBackToTop = signal(false);
  protected readonly consoleLines = signal<ConsoleLine[]>([
    { kind: 'output', text: 'System ready. Type help to see what you can explore.' },
  ]);
  protected readonly commands = ['help', 'skills', 'projects', 'experience', 'contact'];

  private readonly zone: NgZone;
  private particles: Particle[] = [];
  private animationFrame = 0;
  private resizeListener?: () => void;
  private cursorListener?: (event: PointerEvent) => void;
  private revealObserver?: IntersectionObserver;

  constructor(zone: NgZone) {
    this.zone = zone;
  }

  ngAfterViewInit(): void {
    this.initializeRevealObserver();
    this.initializeParticleCanvas();
    this.initializeCustomCursor();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrame);
    this.revealObserver?.disconnect();

    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }

    if (this.cursorListener) {
      document.removeEventListener('pointermove', this.cursorListener);
    }
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.showBackToTop.set(window.scrollY > 560);
  }

  protected toggleTheme(): void {
    const nextTheme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(nextTheme);
    document.documentElement.dataset['theme'] = nextTheme;
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected runCommand(event: SubmitEvent): void {
    event.preventDefault();

    const input = this.consoleInput?.nativeElement;
    const command = input?.value.trim().toLowerCase();

    if (!input) {
      return;
    }

    if (!command) {
      const feedback: ConsoleLine = {
        kind: 'output',
        text: 'Enter a command, or type help to see what you can explore.',
      };
      this.consoleLines.update((lines) => [...lines, feedback].slice(-11));
      return;
    }

    const answers: Record<string, string> = {
      help: 'Try one of these commands: skills, projects, experience, contact.',
      skills: SKILL_GROUPS.map((group) => `${group.title}: ${group.skills.join(', ')}`).join('\n'),
      projects: PROJECTS.map((project) => `${project.name} — ${project.summary}`).join('\n'),
      experience:
        'Software Engineer · Java Full-Stack Developer at Renault Nissan Technology & Business Centre India (Jun 2023–Present). 3+ years across enterprise applications, production support, and legacy modernization.',
      contact: 'Email: santhoshkumara226@gmail.com · Phone: +91 8056197475 · Chennai, India.',
    };

    const newLines: ConsoleLine[] = [
        { kind: 'input', text: `visitor@portfolio:~$ ${command}` },
        {
          kind: 'output',
          text: answers[command] ?? `No command named "${command}". Type help to see available commands.`,
        },
    ];

    this.consoleLines.update((lines) => [...lines, ...newLines].slice(-11));

    input.value = '';
  }

  protected focusConsole(command: string): void {
    if (!this.consoleInput) {
      return;
    }

    this.consoleInput.nativeElement.value = command;
    this.consoleInput.nativeElement.focus();
  }

  private initializeRevealObserver(): void {
    const elements = this.revealElements?.toArray() ?? [];

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.nativeElement.classList.add('is-visible'));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => this.revealObserver?.observe(element.nativeElement));
  }

  private initializeParticleCanvas(): void {
    const canvas = this.particleCanvas?.nativeElement;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) {
      return;
    }

    const resizeCanvas = (): void => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(bounds.width * pixelRatio);
      canvas.height = Math.round(bounds.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(64, Math.max(24, Math.round(bounds.width / 22)));
      this.particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * bounds.width,
        y: Math.random() * bounds.height,
        dx: (Math.random() - 0.5) * 0.32,
        dy: (Math.random() - 0.5) * 0.32,
      }));
    };

    const draw = (): void => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      this.particles.forEach((particle, index) => {
        particle.x += particle.dx;
        particle.y += particle.dy;

        if (particle.x < 0 || particle.x > width) particle.dx *= -1;
        if (particle.y < 0 || particle.y > height) particle.dy *= -1;

        context.beginPath();
        context.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
        context.fillStyle = 'rgba(125, 163, 232, 0.48)';
        context.fill();

        for (let nextIndex = index + 1; nextIndex < this.particles.length; nextIndex += 1) {
          const next = this.particles[nextIndex];
          const distance = Math.hypot(particle.x - next.x, particle.y - next.y);

          if (distance < 112) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(next.x, next.y);
            context.strokeStyle = `rgba(125, 163, 232, ${(1 - distance / 112) * 0.16})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      });

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.animationFrame = requestAnimationFrame(draw);
      }
    };

    resizeCanvas();
    this.resizeListener = resizeCanvas;

    this.zone.runOutsideAngular(() => {
      window.addEventListener('resize', resizeCanvas, { passive: true });
      draw();
    });
  }

  private initializeCustomCursor(): void {
    const cursor = this.customCursor?.nativeElement;

    if (!cursor || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const cursorListener = (event: PointerEvent): void => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    this.cursorListener = cursorListener;

    this.zone.runOutsideAngular(() => {
      document.addEventListener('pointermove', cursorListener, {
        passive: true,
      });
    });
  }
}
