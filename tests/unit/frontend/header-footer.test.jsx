import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from '../../../frontend/src/components/Header';
import Footer from '../../../frontend/src/components/Footer';
import FloatingWhatsApp from '../../../frontend/src/components/FloatingWhatsApp';
import { api } from '../../../frontend/src/services/api';

function renderWithRouter(ui, initialEntry = '/') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('Header component', () => {
  test('renders unchanged enlarged official Grexotix logo preserving link to home', () => {
    renderWithRouter(<Header />);
    const homeLink = screen.getByRole('link', { name: /grexotix edutech llp home/i });
    expect(homeLink).toHaveAttribute('href', '/');
    const logo = within(homeLink).getByRole('img', { name: /grexotix/i });
    expect(logo.className).toMatch(/h-11/);
    expect(logo.className).toMatch(/sm:h-\[48px\]/);
    expect(logo.className).toMatch(/object-contain/);
  });

  test('renders About Us as a direct link (no dropdown) and exact 10-item navigation order without top-level Education & Training', () => {
    renderWithRouter(<Header />);
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    const expectedLabels = [
      'About Us',
      'Services',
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
    expect(within(nav).queryByText(/education & training/i)).not.toBeInTheDocument();
    expect(within(nav).queryByText(/register for events/i)).not.toBeInTheDocument();
    expect(within(nav).queryByText(/get a quote/i)).not.toBeInTheDocument();

    // About Us must be a direct link with NO dropdown button
    expect(within(nav).getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/about-us');
    expect(within(nav).queryByRole('button', { name: /about us/i })).not.toBeInTheDocument();

    // Direct links for Our Network, VSR, Testimonials
    expect(within(nav).getByRole('link', { name: 'Our Network' })).toHaveAttribute('href', '/our-network');
    expect(within(nav).getByRole('link', { name: 'VSR' })).toHaveAttribute('href', '/vsr');
    expect(within(nav).getByRole('link', { name: 'Testimonials' })).toHaveAttribute('href', '/client-testimonials');
  });

  test('opens Services and Innovation Lab dropdowns cleanly and closes on Escape', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);

    const servicesBtn = screen.getByRole('button', { name: /services/i });
    await user.click(servicesBtn);
    expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: /^it services$/i })).toHaveAttribute('href', '/services/it-services');
    expect(screen.getByRole('menuitem', { name: /^education & training$/i })).toHaveAttribute('href', '/education');
    expect(screen.getByRole('menuitem', { name: /^consulting$/i })).toHaveAttribute('href', '/consulting');
    await user.keyboard('{Escape}');
    expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');

    const labBtn = screen.getByRole('button', { name: /innovation lab/i });
    await user.click(labBtn);
    expect(screen.getByRole('menuitem', { name: /education research/i })).toHaveAttribute('href', '/education-research');
    expect(screen.getByRole('menuitem', { name: /technology research/i })).toHaveAttribute('href', '/technology-research');
  });

  test('opens mobile navigation drawer with direct About Us link and Education & Training nested under Services', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    expect(within(mobileNav).getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/about-us');
    expect(within(mobileNav).getByRole('link', { name: /our products/i })).toHaveAttribute('href', '/our-products');
    expect(within(mobileNav).queryByRole('button', { name: /^education & training$/i })).not.toBeInTheDocument();
    await user.click(within(mobileNav).getByRole('button', { name: /^services$/i }));
    expect(within(mobileNav).getByRole('link', { name: /^education & training$/i })).toHaveAttribute(
      'href',
      '/education',
    );
    await user.click(within(mobileNav).getByRole('button', { name: /toggle education & training items/i }));
    expect(within(mobileNav).getByRole('link', { name: /campus to corporate/i })).toHaveAttribute(
      'href',
      '/campus-to-corporate',
    );
  });
});

describe('Footer component', () => {
  test('renders Quick Links with exact 7 links in order, prominent main logo, compact Refrens badge, and social icons without WhatsApp', () => {
    renderWithRouter(<Footer />);

    // Prominent larger footer Grexotix logo (h-12 sm:h-14, preserving aspect ratio)
    const footerHome = screen.getByRole('link', { name: /^grexotix home$/i });
    const footerLogo = within(footerHome).getByRole('img', { name: /grexotix/i });
    expect(footerLogo.className).toMatch(/h-12/);
    expect(footerLogo.className).toMatch(/sm:h-14/);
    expect(footerLogo.className).toMatch(/object-contain/);

    // Compact secondary Refrens badge (w-[128px])
    const refrensImg = screen.getByAltText(/refrens/i);
    expect(refrensImg.className).toMatch(/w-\[128px\]/);

    // Quick Links heading and exact 7 links in exact order
    const quickHeading = screen.getByRole('heading', { name: /^quick links$/i });
    expect(quickHeading).toBeInTheDocument();
    const quickList = quickHeading.nextElementSibling;
    const links = within(quickList).getAllByRole('link');
    expect(links.map((l) => [l.textContent.trim(), l.getAttribute('href')])).toEqual([
      ['Home', '/'],
      ['About Us', '/about-us'],
      ['Services', '/services'],
      ['Education & Training', '/education'],
      ['Innovation Lab', '/innovation-lab'],
      ['Opportunities', '/opportunities'],
      ['Our Network', '/our-network'],
    ]);

    const supportHeading = screen.getByRole('heading', { name: /^support$/i });
    expect(supportHeading).toBeInTheDocument();
    const supportLinks = within(supportHeading.nextElementSibling).getAllByRole('link');
    expect(supportLinks.map((l) => [l.textContent.trim(), l.getAttribute('href')])).toEqual([
      ['Terms & Conditions', '/terms-conditions'],
      ['Privacy Policy', '/privacy-policy'],
      ['FAQ', '/faqs'],
      ['Blog', '/blog'],
      ['Contact Us', '/contact-us'],
    ]);
    expect(screen.queryByRole('heading', { name: /^our core services$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^education & contact$/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/subscribe for updates/i)).toBeInTheDocument();
    expect(screen.getByText(/across india and 10 countries/i)).toBeInTheDocument();

    const socialGroup = screen.getByLabelText(/social media links/i);
    expect(within(socialGroup).getByRole('link', { name: 'Facebook' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(within(socialGroup).getByRole('link', { name: 'Instagram' })).toBeInTheDocument();
    expect(within(socialGroup).queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();

    expect(screen.queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /info@grexotix\.com/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\+91-9345 389 135/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /refrens/i })).toHaveAttribute(
      'href',
      'https://www.refrens.com/free-online-invoicing-software',
    );
    expect(screen.queryByRole('link', { name: /^our achievement$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^campus to corporate$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^our products$/i })).not.toBeInTheDocument();
  });

  test('FloatingWhatsApp renders official bottom-left green icon with correct accessible label and href', () => {
    renderWithRouter(<FloatingWhatsApp />);
    const waLink = screen.getByRole('link', { name: 'Chat with Grexotix on WhatsApp' });
    expect(waLink).toHaveAttribute('href', expect.stringContaining('phone=919345389135'));
    expect(waLink.className).toMatch(/left-4/);
    expect(waLink.className).toMatch(/bg-\[#25D366\]/);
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
