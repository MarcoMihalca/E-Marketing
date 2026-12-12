import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { assetUrl } from '../data/campaign';

describe('PS Vita Editorial Showcase', () => {
  it('resolves asset URLs cleanly relative to BASE_URL', () => {
    expect(assetUrl('images/ps-vita-1101-oled.png')).toMatch(
      /\/images\/ps-vita-1101-oled\.png$/
    );
  });

  it('renders the hero headline, OLED showcase image, and primary partner CTA', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /PlayStation Vita/i })
    ).toBeInTheDocument();

    const heroImg = screen.getByRole('img', {
      name: /PlayStation Vita PCH-1101 OLED/i,
    });
    expect(heroImg).toHaveAttribute(
      'src',
      expect.stringContaining('images/ps-vita-1101-oled.png')
    );

    expect(
      screen.getByRole('link', { name: /Cumpără de la parteneri/i })
    ).toHaveAttribute('href', '#parteneri');
  });

  it('switches between all 4 Public Domain hardware views interactively', async () => {
    const user = userEvent.setup();
    render(<App />);

    const rearButton = screen.getByRole('tab', { name: /Rear Touch Pad/i });
    await user.click(rearButton);

    expect(rearButton).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('img', { name: /panoul tactil dorsal/i })
    ).toHaveAttribute(
      'src',
      expect.stringContaining('images/ps-vita-2001-rear.jpg')
    );
  });

  it('filters the iconic game library by genre', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Persona 4 Golden')).toBeInTheDocument();
    expect(screen.getByText('Gravity Rush')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'RPG' }));

    expect(screen.getByText('Persona 4 Golden')).toBeInTheDocument();
    expect(screen.queryByText('Gravity Rush')).not.toBeInTheDocument();
  });

  it('lists all 4 Romanian retail partners with safe external links', () => {
    render(<App />);

    for (const partner of ['Altex', 'eMAG', 'Flanco', 'Media Galaxy']) {
      const link = screen.getByRole('link', {
        name: new RegExp(`Verifică pe ${partner}`, 'i'),
      });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('displays Instagram, Facebook, and TikTok community links', () => {
    render(<App />);

    for (const network of ['Instagram', 'Facebook', 'TikTok']) {
      const links = screen.getAllByRole('link', {
        name: new RegExp(network, 'i'),
      });
      expect(links.length).toBeGreaterThanOrEqual(1);
      expect(links[0]).toHaveAttribute('target', '_blank');
      expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('credits Public Domain Evan-Amos photography in the footer', () => {
    render(<App />);

    expect(screen.getByText(/Evan-Amos/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Domeniu Public/i).length).toBeGreaterThanOrEqual(1);
  });
});
