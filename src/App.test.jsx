import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { siteInfo } from './data/portfolio.js';

describe('Portfolio application', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'dark';
    window.localStorage.clear();
  });

  it('renders all main portfolio sections and headings', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: siteInfo.name })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Selected Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Education' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Certifications' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Get in touch' })).toBeInTheDocument();
  });

  it('toggles theme between dark and light mode and persists preference', () => {
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(toggleButton);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument();
  });

  it('opens mobile navigation menu and closes on Escape or outside click', () => {
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveFocus();

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.pointerDown(document.body);
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('displays Cognizant Programmer Analyst promotion in About and Experience', () => {
    render(<App />);

    expect(screen.getByText('Programmer Analyst at Cognizant')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Programmer Analyst' }),
    ).toBeInTheDocument();
    expect(screen.getByText('December 2026 – Present')).toBeInTheDocument();
    expect(screen.getByText('Programmer Analyst Trainee')).toBeInTheDocument();
    expect(screen.getByText('December 2025 – December 2026')).toBeInTheDocument();
  });

  it('keeps core project details while removing walkthrough subsections', () => {
    render(<App />);

    expect(screen.getByText('What I built')).toBeInTheDocument();
    expect(screen.getByText('Problem')).toBeInTheDocument();
    expect(screen.getByText('Technical decision')).toBeInTheDocument();
    expect(screen.getByText('Verification')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Run locally' })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Documented local workflow' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Verification and scope' })).not.toBeInTheDocument();
  });

  it('activates spotlight and blueprint grid on pointer interaction', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 1;
    });
    const { container } = render(<App />);

    const spotlight = container.querySelector('.cursor-spotlight');
    const grid = container.querySelector('.blueprint-grid');

    const touchMove = Object.assign(new Event('pointermove'), {
      clientX: 180,
      clientY: 240,
      pointerType: 'touch',
    });
    window.dispatchEvent(touchMove);

    expect(spotlight).toHaveClass('is-active');
    expect(grid).toHaveClass('is-active');
    expect(spotlight.style.getPropertyValue('--spotlight-x')).toBe('180px');
    expect(spotlight.style.getPropertyValue('--spotlight-y')).toBe('240px');

    const fingerSlide = Object.assign(new Event('touchmove'), {
      touches: [{ clientX: 95, clientY: 310 }],
    });
    window.dispatchEvent(fingerSlide);
    expect(spotlight.style.getPropertyValue('--spotlight-x')).toBe('95px');
    expect(spotlight.style.getPropertyValue('--spotlight-y')).toBe('310px');

    window.dispatchEvent(new Event('touchend'));
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 320 });
    window.dispatchEvent(new Event('scroll'));
    expect(spotlight.style.getPropertyValue('--spotlight-x')).not.toBe('95px');
    rafSpy.mockRestore();
  });

  it('filters certifications by issuer and toggles show all certifications', () => {
    render(<App />);

    expect(screen.getByText('NPTEL - Programming in Java')).toBeInTheDocument();
    expect(screen.queryByText('Java Data Structures')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /show all 7 certifications/i }));
    expect(screen.getByText('Java Data Structures')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /nptel 3/i }));
    expect(screen.getByText('Problem Solving through Programming in C')).toBeInTheDocument();
    expect(screen.queryByText('Java Foundation Certification')).not.toBeInTheDocument();
  });

  it('copies email and phone to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(siteInfo.email));
    expect(screen.getByRole('button', { name: /email address copied/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /copy phone number/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(siteInfo.phone));
  });

  it('has all referenced public assets present on disk', () => {
    const publicDir = resolve('public');
    const expectedAssets = [
      'files/SamarthDeelipKalegaonkarResume.pdf',
      'images/Profile.webp',
      'images/logo-dark.webp',
      'images/logo-light.webp',
      'images/cursor-dark.png',
      'images/cursor-light.png',
      'images/og-portfolio.jpg',
    ];

    expectedAssets.forEach((asset) => {
      expect(existsSync(resolve(publicDir, asset))).toBe(true);
    });
  });
});
