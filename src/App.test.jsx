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

  it('copies email, phone, and local Maven command to clipboard', async () => {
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

    fireEvent.click(screen.getByRole('button', { name: /copy maven build and run command/i }));
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith('mvn clean install && mvn spring-boot:run'),
    );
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
