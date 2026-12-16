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

  test('renders required navigation items and omits Get a Quote and mobile Register button', () => {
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
    expectedLabels.forEach((lbl) => expect(within(nav).getByText(lbl)).toBeVisible());
    expect(within(nav).queryByText(/get a quote/i)).not.toBeInTheDocument();

    // Mobile header bar must NOT contain standalone "Register" button
    const header = screen.getByRole('banner');
    expect(within(header).queryByRole('link', { name: /^Register$/ })).not.toBeInTheDocument();

    const textOrder = nav.textContent;
    expect(textOrder.indexOf('Innovation Lab')).toBeLessThan(textOrder.indexOf('Our Products'));
    expect(textOrder.indexOf('Our Products')).toBeLessThan(textOrder.indexOf('Skill Hub'));
  });

  test('opens Services and About Us dropdowns on click and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);

    const servicesBtn = screen.getByRole('button', { name: /services/i });
    await user.click(servicesBtn);
    expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: /web development/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');

    const aboutBtn = screen.getByRole('button', { name: /about us/i });
    await user.click(aboutBtn);
    expect(screen.getByRole('menuitem', { name: /our achievement/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /vsr/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /client testimonials/i })).toBeInTheDocument();
  });

  test('opens mobile navigation drawer and expands Education dropdown with K-12 naming', async () => {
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
    expect(within(mobileNav).getByRole('link', { name: /k-12 skill development/i })).toHaveAttribute('href', '/schools');
  });
});

describe('Footer component', () => {
  test('renders Our Core Services, icon social links without WhatsApp, and separate WhatsApp contact link', () => {
    renderWithRouter(<Footer />);
    expect(screen.getByRole('heading', { name: /our core services/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /^our services$/i })).not.toBeInTheDocument();

    const socialGroup = screen.getByLabelText(/social media links/i);
    expect(within(socialGroup).getByRole('link', { name: 'Facebook' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(within(socialGroup).queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();

    // Separate WhatsApp link still exists under contact info
    expect(screen.getByRole('link', { name: /whatsapp/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /our achievement/i })).toHaveAttribute('href', '/our-achievement');
    expect(screen.getByRole('link', { name: /vsr/i })).toHaveAttribute('href', '/vsr');
    expect(screen.getByRole('link', { name: /client testimonials/i })).toHaveAttribute('href', '/client-testimonials');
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
