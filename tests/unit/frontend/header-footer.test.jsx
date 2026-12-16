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

  test('renders exact 11-item navigation order and omits Register for Events & Get a Quote', () => {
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
      'VSR',
      'Testimonials',
      'Contact Us',
    ];
    expectedLabels.forEach((lbl) => expect(within(nav).getByText(lbl)).toBeVisible());
    expect(within(nav).queryByText(/register for events/i)).not.toBeInTheDocument();
    expect(within(nav).queryByText(/get a quote/i)).not.toBeInTheDocument();

    // Direct links (no dropdowns) for Our Network, VSR, Testimonials
    expect(within(nav).getByRole('link', { name: 'Our Network' })).toHaveAttribute('href', '/our-network');
    expect(within(nav).getByRole('link', { name: 'VSR' })).toHaveAttribute('href', '/vsr');
    expect(within(nav).getByRole('link', { name: 'Testimonials' })).toHaveAttribute('href', '/client-testimonials');

    const textOrder = nav.textContent;
    expect(textOrder.indexOf('Innovation Lab')).toBeLessThan(textOrder.indexOf('Our Products'));
    expect(textOrder.indexOf('Our Products')).toBeLessThan(textOrder.indexOf('Skill Hub'));
    expect(textOrder.indexOf('Our Network')).toBeLessThan(textOrder.indexOf('VSR'));
    expect(textOrder.indexOf('VSR')).toBeLessThan(textOrder.indexOf('Testimonials'));
    expect(textOrder.indexOf('Testimonials')).toBeLessThan(textOrder.indexOf('Contact Us'));
  });

  test('opens About Us (2 items), Services, and Innovation Lab dropdowns cleanly and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);

    const aboutBtn = screen.getByRole('button', { name: /about us/i });
    await user.click(aboutBtn);
    const aboutItems = screen.getAllByRole('menuitem');
    expect(aboutItems).toHaveLength(2);
    expect(screen.getByRole('menuitem', { name: /about grexotix/i })).toHaveAttribute('href', '/about-us');
    expect(screen.getByRole('menuitem', { name: /our achievement/i })).toHaveAttribute('href', '/our-achievement');
    await user.keyboard('{Escape}');
    expect(aboutBtn).toHaveAttribute('aria-expanded', 'false');

    const servicesBtn = screen.getByRole('button', { name: /services/i });
    await user.click(servicesBtn);
    expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: /^it services$/i })).toHaveAttribute('href', '/services/it-services');
    expect(screen.getByRole('menuitem', { name: /^education & training$/i })).toHaveAttribute('href', '/education');
    expect(screen.getByRole('menuitem', { name: /^consulting$/i })).toHaveAttribute('href', '/consulting');
    await user.keyboard('{Escape}');

    const labBtn = screen.getByRole('button', { name: /innovation lab/i });
    await user.click(labBtn);
    expect(screen.getByRole('menuitem', { name: /education research/i })).toHaveAttribute('href', '/education-research');
    expect(screen.getByRole('menuitem', { name: /technology research/i })).toHaveAttribute('href', '/technology-research');
  });

  test('opens mobile navigation drawer and expands Education dropdown', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    expect(within(mobileNav).getByRole('link', { name: /our products/i })).toHaveAttribute('href', '/our-products');
    expect(within(mobileNav).getByRole('link', { name: /vsr/i })).toHaveAttribute('href', '/vsr');
    expect(within(mobileNav).getByRole('link', { name: /testimonials/i })).toHaveAttribute('href', '/client-testimonials');
    await user.click(within(mobileNav).getByRole('button', { name: /education & training/i }));
    expect(within(mobileNav).getByRole('link', { name: /campus to corporate/i })).toHaveAttribute(
      'href',
      '/campus-to-corporate',
    );
    expect(within(mobileNav).getByRole('link', { name: /schools/i })).toHaveAttribute('href', '/schools');
  });
});

describe('Footer component', () => {
  test('renders LINKS, SUPPORT, newsletter, Refrens badge, social icons without WhatsApp, and separate WhatsApp link', () => {
    renderWithRouter(<Footer />);
    expect(screen.getByRole('heading', { name: /^links$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^support$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /subscribe to our newsletter/i })).toBeInTheDocument();

    const socialGroup = screen.getByLabelText(/social media links/i);
    expect(within(socialGroup).getByRole('link', { name: 'Facebook' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(within(socialGroup).queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();

    // Separate WhatsApp contact link + Refrens badge
    expect(screen.getByRole('link', { name: /whatsapp/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /refrens/i })).toHaveAttribute(
      'href',
      'https://www.refrens.com/free-online-invoicing-software',
    );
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
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByText(/you are subscribed/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'visitor@example.com', source: 'footer' }),
    );

    spy.mockRejectedValueOnce(new Error('Service temporarily unavailable.'));
    await user.type(input, 'fail@example.com');
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/temporarily unavailable/i);
  });
});
