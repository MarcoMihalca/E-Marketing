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
      name: /fotografie de studio, vedere frontală/i,
    });
    expect(heroImg).toHaveAttribute(
      'src',
      expect.stringContaining('images/ps-vita-1101-oled.png')
    );

    expect(
      screen.getByRole('link', { name: /Cumpără de la parteneri/i })
    ).toHaveAttribute('href', '#parteneri');
  });

  it('switches between Public Domain hardware views via click and keyboard arrows', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstTab = screen.getByRole('tab', { name: /PCH-1101 OLED/i });
    firstTab.focus();
    await user.keyboard('{ArrowRight}');

    const secondTab = screen.getByRole('tab', { name: /PCH-2001 Slim/i });
    expect(secondTab).toHaveAttribute('aria-selected', 'true');
    expect(secondTab).toHaveFocus();

    const rearTab = screen.getByRole('tab', { name: /Rear Touch Pad/i });
    await user.click(rearTab);

    expect(rearTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('img', { name: /panoul tactil dorsal/i })
    ).toHaveAttribute(
      'src',
      expect.stringContaining('images/ps-vita-2001-rear.jpg')
    );
  });

  it('filters the iconic game library by genre and announces count', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Persona 4 Golden')).toBeInTheDocument();
    expect(screen.getByText('Gravity Rush')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /RPG/i }));

    expect(screen.getByText('Persona 4 Golden')).toBeInTheDocument();
    expect(screen.queryByText('Gravity Rush')).not.toBeInTheDocument();
    expect(
      screen.getByText(/Se afișează 2 jocuri pentru categoria RPG/i)
    ).toBeInTheDocument();
  });

  it('restores focus to mobile menu button when closed with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Deschide meniul/i });
    await user.click(menuButton);
    expect(screen.getByRole('navigation', { name: /Navigare mobilă/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('navigation', { name: /Navigare mobilă/i })
    ).not.toBeInTheDocument();
    expect(menuButton).toHaveFocus();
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
      expect(links.length).toBeGreaterThanOrEqual(2);
      expect(links[0]).toHaveAttribute('target', '_blank');
      expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('credits Public Domain Evan-Amos photography and discloses AI creation in the footer', () => {
    render(<App />);

    expect(screen.getByText(/Evan-Amos/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Domeniu Public/i).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(/designul, codul și stilizarea acestui site.*inteligenței artificiale/i)
    ).toBeInTheDocument();
  });

  it('opens the PS Vita AI assistant drawer and closes it with Escape restoring focus', async () => {
    const user = userEvent.setup();
    render(<App />);

    const launcher = screen.getByRole('button', {
      name: /Deschide asistentul AI PS Vita/i,
    });
    await user.click(launcher);

    expect(
      screen.getByRole('heading', { level: 2, name: /Asistent PS Vita/i })
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('heading', { level: 2, name: /Asistent PS Vita/i })
    ).not.toBeInTheDocument();
    expect(launcher).toHaveFocus();
  });

  it('renders the Google Form survey section with real responses and keyboard-accessible tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Ce își doresc și ce spun gamerii/i,
      })
    ).toBeInTheDocument();

    const formLinks = screen.getAllByRole('link', {
      name: /Completează formularul/i,
    });
    expect(formLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of formLinks) {
      expect(link).toHaveAttribute('href', 'https://forms.gle/TssjxZkKL66UV55t7');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    expect(screen.getByText('17')).toBeInTheDocument();
    expect(screen.getByText('71%')).toBeInTheDocument();
    expect(screen.getByText('3.41 / 5')).toBeInTheDocument();
    expect(screen.getByText(/port-uri accesibile/i)).toBeInTheDocument();

    const firstSurveyTab = screen.getByRole('tab', { name: /Ce contează/i });
    firstSurveyTab.focus();
    await user.keyboard('{ArrowRight}');

    const secondSurveyTab = screen.getByRole('tab', { name: /Bariere & buget/i });
    expect(secondSurveyTab).toHaveAttribute('aria-selected', 'true');
    expect(secondSurveyTab).toHaveFocus();
    expect(screen.getByText(/600–799 lei/i)).toBeInTheDocument();
    expect(screen.getAllByText('24% (4)').length).toBeGreaterThanOrEqual(1);
  });
});
