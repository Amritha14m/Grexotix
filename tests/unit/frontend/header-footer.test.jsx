import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from '../../../frontend/src/components/Header';
import Footer from '../../../frontend/src/components/Footer';
import { api } from '../../../frontend/src/services/api';

function renderWithRouter(ui, initialEntry = '/') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('Header component', () => {
  test('renders enlarged official Grexotix logo preserving link to home', () => {
    renderWithRouter(<Header />);
    const homeLink = screen.getByRole('link', { name: /grexotix edutech llp home/i });
    expect(homeLink).toHaveAttribute('href', '/');
    const logo = within(homeLink).getByRole('img', { name: /grexotix/i });
    expect(logo.className).toMatch(/h-11/);
    expect(logo.className).toMatch(/sm:h-\[48px\]/);
    expect(logo.className).toMatch(/object-contain/);
  });

  test('renders all required navigation items in order without Get a Quote', () => {
    renderWithRouter(<Header />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    const expectedLabels = [
      'About Us',
      'Services',
      'Education & Training',
      'Innovation Lab',
      'Our Products',
      'Skill Hub',
      'Careers & Internships',
      'Our Network',
      'Contact Us',
      'Register for Events',
    ];
    const items = expectedLabels.map((lbl) => within(nav).getByText(lbl));
    items.forEach((el) => expect(el).toBeVisible());
    expect(within(nav).queryByText(/get a quote/i)).not.toBeInTheDocument();

    // Verify Our Products sits after Innovation Lab and before Skill Hub
    const textOrder = nav.textContent;
    expect(textOrder.indexOf('Innovation Lab')).toBeLessThan(textOrder.indexOf('Our Products'));
    expect(textOrder.indexOf('Our Products')).toBeLessThan(textOrder.indexOf('Skill Hub'));
  });

  test('opens Services dropdown on click and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);
    const btn = screen.getByRole('button', { name: /services/i });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: /web development/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('opens mobile navigation drawer and expands Education dropdown', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    expect(within(mobileNav).getByRole('link', { name: /our products/i })).toHaveAttribute('href', '/our-products');
    await user.click(within(mobileNav).getByRole('button', { name: /education & training/i }));
    expect(within(mobileNav).getByRole('link', { name: /campus to corporate/i })).toHaveAttribute(
      'href',
      '/campus-to-corporate',
    );
  });
});

describe('Footer component', () => {
  test('renders key links, legal links, contact details, and omits Get a Quote', () => {
    renderWithRouter(<Footer />);
    expect(screen.getByRole('link', { name: /our products/i })).toHaveAttribute('href', '/our-products');
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('href', '/privacy-policy');
    expect(screen.getByRole('link', { name: /terms of use/i })).toHaveAttribute('href', '/terms-conditions');
    expect(screen.queryByRole('link', { name: /get a quote/i })).not.toBeInTheDocument();
    expect(screen.getByText(/info@grexotix\.com/i)).toBeInTheDocument();
  });

  test('handles newsletter subscription success and error honestly', async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(api, 'submitNewsletter').mockResolvedValueOnce({
      message: 'You are subscribed to Grexotix updates.',
    });
    renderWithRouter(<Footer />);
    const input = screen.getByPlaceholderText(/enter your email address/i);
    await user.type(input, 'visitor@example.com');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(await screen.findByText(/you are subscribed/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'visitor@example.com', source: 'footer' }),
    );

    spy.mockRejectedValueOnce(new Error('Service temporarily unavailable.'));
    await user.type(input, 'fail@example.com');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/temporarily unavailable/i);
  });
});
